<?php
/**
 * =============================================================================
 * inquiry-admin.php — 询盘后台查看器（站长/业务同事使用，自包含单文件）
 *
 * 为什么需要它：附件落盘为「PHP 前缀 + 原始字节」，站长从 cPanel 下载到的是
 * 带前缀的字节流，拿不到干净原件。本脚本补这条缺口：口令鉴权 → 列出全部询盘
 * → 把原始字节流还原（剥掉 PHP 前缀）后回传，文件名用访客上传时的原名。
 *
 * 访问控制全部由脚本自身完成，不使用 .htaccess（共享主机 AllowOverride 曾致 500）。
 *
 * 不可变契约（与 submit-inquiry.php 逐字节一致，check-php.mjs 会校验）：
 *   PHP_STUB   = "<?php __halt_compiler(); ?>"
 *   数据文件   = <站点根>/.secure-data/inquiries.php
 *   附件目录   = <站点根>/.secure-data/uploads/<32位hex>.php
 * =============================================================================
 */

declare(strict_types=1);

header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

/** 与 submit-inquiry.php 逐字节一致 —— 否则下载回来的附件会带着前缀。 */
const PHP_STUB = "<?php __halt_compiler(); ?>";

/** 后台会话名。 */
const SESSION_NAME = 'inquiry_admin';

/** 内置口令的 SHA-256（仓库只存不可逆哈希，明文由站长另行保管）。
 *  生成：node -e "const c=require('crypto');console.log(c.createHash('sha256').update('明文').digest('hex'))"
 *  覆盖：放置 <站点根>/.secure-data/admin.key.php（PHP 前缀 + 换行 + 明文口令）
 *        一旦存在即完全取代本常量 —— 用于收回泄露的内置口令。 */
const ADMIN_PASSWORD_SHA256 = '49fede2291824d7c4d8999d41be79dbad4afdff2b5a51104c7585e4b2459ae82';

$storageRoot   = dirname(__DIR__);
$secureDir     = $storageRoot . '/.secure-data';
$uploadDir     = $secureDir . '/uploads';
$dataFile      = $secureDir . '/inquiries.php';
$processedFile = $secureDir . '/processed.php';
$keyFile       = $secureDir . '/admin.key.php';

/* ── 会话（session_name 必须在 session_start 之前） ─────────────────────── */
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_name(SESSION_NAME);
    session_set_cookie_params([
        'lifetime' => 0,
        'path'     => '/',
        'httponly' => true,
        'samesite' => 'Strict',
        'secure'   => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    ]);
    session_start();
}

if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(16));
}
$csrfToken = (string) $_SESSION['csrf'];
$loggedIn  = !empty($_SESSION[SESSION_NAME . '_ok']);
$self      = basename((string) ($_SERVER['SCRIPT_NAME'] ?? 'inquiry-admin.php'));

/* ── 工具函数 ───────────────────────────────────────────────────────────── */

/** HTML 转义 —— 所有回显到页面的访客数据必须过它。 */
function h($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** 去掉会破坏响应头 / zip 条目的字符。 */
function safeFilename(string $name): string
{
    $clean = str_replace(["\r", "\n", '"', '\\', '/'], '', $name);
    $clean = trim($clean);
    return $clean !== '' ? $clean : 'attachment';
}

/** 剥掉 PHP 前缀，得到原始字节。 */
function readPayloadString(string $raw): string
{
    if (strncmp($raw, PHP_STUB, strlen(PHP_STUB)) !== 0) {
        return $raw;
    }
    $rest = substr($raw, strlen(PHP_STUB));
    if ($rest !== '' && $rest[0] === "\n") {
        $rest = substr($rest, 1);
    }
    return $rest;
}

/** 读取一个 payload 文件的原始字节。 */
function readPayload(string $path): string
{
    $raw = @file_get_contents($path);
    return is_string($raw) ? readPayloadString($raw) : '';
}

/** 只有这几种可在浏览器内直接预览，其余一律强制下载。 */
function isPreviewable(string $ext): bool
{
    return in_array(strtolower($ext), ['pdf', 'png', 'jpg', 'jpeg'], true);
}

/** 预览/下载用的 Content-Type。 */
function mimeForExt(string $ext): string
{
    switch (strtolower($ext)) {
        case 'pdf':
            return 'application/pdf';
        case 'png':
            return 'image/png';
        case 'jpg':
        case 'jpeg':
            return 'image/jpeg';
        default:
            return 'application/octet-stream';
    }
}

/** 规范化后的 32 位 hex 附件名；不匹配返回 null（防路径穿越）。 */
function storedNameOrNull($value): ?string
{
    if (!is_string($value)) {
        return null;
    }
    return preg_match('/^[a-f0-9]{32}\.php$/', $value) === 1 ? $value : null;
}

/** 读取人工覆盖口令文件（存在则返回明文口令，未配置返回 null）。 */
function adminPassword(string $keyFile): ?string
{
    if (!is_file($keyFile)) {
        return null;
    }
    $value = trim(readPayload($keyFile));
    return $value !== '' ? $value : null;
}

/**
 * 口令校验 —— 顺序即契约：
 *   覆盖文件存在 → 完全取代内置口令（不是「两条路任选其一」，否则撤回权限无从做起）
 *   否则          → 比对内置口令的 SHA-256
 * 两条路都用 hash_equals（常数时间比较）。
 */
function verifyPassword(string $given, string $keyFile): bool
{
    if ($given === '') {
        return false;
    }
    $override = adminPassword($keyFile);
    if ($override !== null) {
        return hash_equals($override, $given);
    }
    return hash_equals(ADMIN_PASSWORD_SHA256, hash('sha256', $given));
}

/** 读出全部询盘记录；文件缺失或损坏返回空数组（不抛错）。 */
function loadRecords(string $dataFile): array
{
    if (!is_file($dataFile)) {
        return [];
    }
    $raw = @file_get_contents($dataFile);
    if (!is_string($raw) || $raw === '') {
        return [];
    }
    $decoded = json_decode(readPayloadString($raw), true);
    return is_array($decoded) ? $decoded : [];
}

/** 按记录 id 定位。 */
function findRecord(array $records, string $id): ?array
{
    if ($id === '') {
        return null;
    }
    foreach ($records as $record) {
        if (is_array($record) && (string) ($record['id'] ?? '') === $id) {
            return $record;
        }
    }
    return null;
}

/** 在记录里按 file_stored 定位附件元数据。 */
function findAttachment(array $record, string $stored): ?array
{
    $list = $record['attachments'] ?? [];
    if (!is_array($list)) {
        return null;
    }
    foreach ($list as $item) {
        if (is_array($item) && (string) ($item['file_stored'] ?? '') === $stored) {
            return $item;
        }
    }
    return null;
}

/** 「已处理」标记：记录 id 的数组。 */
function loadProcessed(string $processedFile): array
{
    if (!is_file($processedFile)) {
        return [];
    }
    $decoded = json_decode(readPayload($processedFile), true);
    if (!is_array($decoded)) {
        return [];
    }
    $ids = [];
    foreach ($decoded as $value) {
        if (is_string($value) && $value !== '') {
            $ids[] = $value;
        }
    }
    return $ids;
}

/** 写回「已处理」标记（同样 flock + ftruncate）。 */
function saveProcessed(string $processedFile, array $ids): bool
{
    $handle = @fopen($processedFile, 'c+b');
    if ($handle === false) {
        return false;
    }
    if (!@flock($handle, LOCK_EX)) {
        @fclose($handle);
        return false;
    }
    $payload = json_encode(array_values($ids), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $ok      = false;
    if (is_string($payload)) {
        $ok = @rewind($handle)
            && @ftruncate($handle, 0)
            && @fwrite($handle, PHP_STUB . "\n" . $payload) !== false
            && @fflush($handle);
    }
    @flock($handle, LOCK_UN);
    @fclose($handle);
    return $ok;
}

/**
 * 纯 PHP 打包 ZIP（store 模式，不压缩）—— 不依赖 ext-zip。
 * 共享主机不一定编译了 ZipArchive，而 crc32() 是 PHP 核心函数。
 * 条目逐个写进 tempnam() 临时文件，内存占用与单个附件同量级。
 * 文件名 flag bit 11（0x0800）标记 UTF-8，中文原名不乱码。
 * 返回临时文件路径（失败返回 null），调用方负责 readfile + unlink。
 */
function buildZipFile(array $entries): ?string
{
    if ($entries === []) {
        return null;
    }
    $tmp = @tempnam(sys_get_temp_dir(), 'inqzip');
    if ($tmp === false) {
        return null;
    }
    $out = @fopen($tmp, 'wb');
    if ($out === false) {
        @unlink($tmp);
        return null;
    }

    $central = '';
    $offset  = 0;
    $count   = 0;

    foreach ($entries as $entry) {
        $name = (string) ($entry['name'] ?? 'attachment');
        $data = (string) ($entry['bytes'] ?? '');
        $size = strlen($data);
        $crc  = crc32($data);

        /* Local file header: sig, version, flags(UTF-8), method(store),
         * dosTime, dosDate(1980-01-01), crc, csize, usize, namelen, extralen */
        $local = pack(
            'VvvvvvVVVvv',
            0x04034b50,
            20,
            0x0800,
            0,
            0,
            0x21,
            $crc,
            $size,
            $size,
            strlen($name),
            0
        ) . $name;

        @fwrite($out, $local);
        if ($size > 0) {
            @fwrite($out, $data);
        }

        /* Central directory header (adds made-by, comment/disk/attr fields, local offset). */
        $central .= pack(
            'VvvvvvvVVVvvvvvVV',
            0x02014b50,
            20,
            20,
            0x0800,
            0,
            0,
            0x21,
            $crc,
            $size,
            $size,
            strlen($name),
            0,
            0,
            0,
            0,
            0,
            $offset
        ) . $name;

        $offset += strlen($local) + $size;
        $count += 1;
    }

    $centralSize = strlen($central);
    @fwrite($out, $central);
    /* End of central directory: sig, disk, cd-disk, entries-here, entries-total,
     * cd-size, cd-offset, comment-len */
    @fwrite($out, pack('VvvvvVVv', 0x06054b50, 0, 0, $count, $count, $centralSize, $offset, 0));
    @fflush($out);
    @fclose($out);

    return $tmp;
}

/* ── 请求处理（所有 header 操作都必须在输出 HTML 之前完成） ─────────────── */

$loginError = '';
$flash      = (string) ($_GET['flash'] ?? '');

/* ① 登录 */
if (!$loggedIn && ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && ($_POST['action'] ?? '') === 'login') {
    $given = (string) ($_POST['password'] ?? '');
    if (verifyPassword($given, $keyFile)) {
        session_regenerate_id(true);
        $_SESSION[SESSION_NAME . '_ok'] = true;
        $_SESSION['csrf']               = bin2hex(random_bytes(16));
        header('Location: ' . $self);
        exit;
    }
    $loginError = '口令不正确。';
}

/* ② 未登录 → 只渲染登录页并结束 */
if (!$loggedIn) {
    ?><!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>询盘后台 — 登录</title>
<style>
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;background:#0f172a;color:#e2e8f0;display:flex;min-height:100vh;align-items:center;justify-content:center}
  .box{width:min(360px,92vw);background:#1e293b;border:1px solid #334155;border-radius:12px;padding:28px}
  h1{margin:0 0 6px;font-size:18px}
  p{margin:0 0 18px;font-size:13px;color:#94a3b8}
  input{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#e2e8f0;font-size:14px}
  button{margin-top:14px;width:100%;padding:11px;border:0;border-radius:8px;background:#0369a1;color:#fff;font-size:14px;font-weight:600;cursor:pointer}
  button:hover{background:#075985}
  .err{margin:12px 0 0;font-size:13px;color:#fca5a5}
</style>
</head>
<body>
  <form class="box" method="POST" action="<?= h($self) ?>">
    <h1>询盘后台</h1>
    <p>请输入管理口令</p>
    <input type="password" name="password" autocomplete="current-password" autofocus required>
    <input type="hidden" name="action" value="login">
    <button type="submit">登录</button>
    <?php if ($loginError !== '') : ?>
      <p class="err"><?= h($loginError) ?></p>
    <?php endif; ?>
  </form>
</body>
</html><?php
    exit;
}

/* ③ 登出 */
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && ($_POST['action'] ?? '') === 'logout') {
    if (hash_equals($csrfToken, (string) ($_POST['csrf'] ?? ''))) {
        $_SESSION = [];
        session_destroy();
    }
    header('Location: ' . $self);
    exit;
}

/* ④ 已处理标记（POST + CSRF） */
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && ($_POST['action'] ?? '') === 'mark') {
    if (hash_equals($csrfToken, (string) ($_POST['csrf'] ?? ''))) {
        $markId = (string) ($_POST['id'] ?? '');
        $markOn = (string) ($_POST['value'] ?? '1') === '1';
        if ($markId !== '') {
            $ids = loadProcessed($processedFile);
            if ($markOn) {
                if (!in_array($markId, $ids, true)) {
                    $ids[] = $markId;
                }
            } else {
                $ids = array_values(array_filter($ids, function ($value) use ($markId) {
                    return $value !== $markId;
                }));
            }
            saveProcessed($processedFile, $ids);
        }
    }
    header('Location: ' . $self);
    exit;
}

$records = loadRecords($dataFile);
usort($records, function ($a, $b) {
    return strcmp((string) ($b['time'] ?? ''), (string) ($a['time'] ?? ''));
});
$processed = loadProcessed($processedFile);
$action    = (string) ($_GET['action'] ?? '');

/* ⑤ 单附件下载 / 内联预览（剥掉 PHP 前缀，回传原始字节） */
if ($action === 'download' || $action === 'preview') {
    $record = findRecord($records, (string) ($_GET['id'] ?? ''));
    $stored = storedNameOrNull((string) ($_GET['file'] ?? ''));
    $meta   = ($record !== null && $stored !== null) ? findAttachment($record, $stored) : null;
    $path   = $uploadDir . '/' . (string) $stored;

    if ($record === null || $meta === null || $stored === null || !is_file($path)) {
        http_response_code(404);
        header('Content-Type: text/plain; charset=utf-8');
        echo '附件不存在。';
        exit;
    }

    $bytes     = readPayload($path);
    $ext       = (string) ($meta['file_ext'] ?? '');
    $original  = safeFilename((string) ($meta['file_original'] ?? 'attachment'));
    $asciiName = preg_replace('/[^\x20-\x7E]/', '_', $original);
    if (!is_string($asciiName) || $asciiName === '') {
        $asciiName = 'attachment';
    }
    $inline = $action === 'preview' && isPreviewable($ext);

    header('Content-Type: ' . ($inline ? mimeForExt($ext) : 'application/octet-stream'));
    header('Content-Length: ' . strlen($bytes));
    header('Content-Disposition: ' . ($inline ? 'inline' : 'attachment')
        . '; filename="' . $asciiName . '"; filename*=UTF-8\'\'' . rawurlencode($original));
    echo $bytes;
    exit;
}

/* ⑥ 一条记录的全部附件打包 ZIP（纯 PHP，不依赖 ext-zip） */
if ($action === 'zip') {
    $id     = (string) ($_GET['id'] ?? '');
    $record = findRecord($records, $id);
    if ($record === null) {
        http_response_code(404);
        header('Content-Type: text/plain; charset=utf-8');
        echo '记录不存在。';
        exit;
    }

    $entries     = [];
    $attachments = $record['attachments'] ?? [];
    if (is_array($attachments)) {
        foreach ($attachments as $item) {
            if (!is_array($item)) {
                continue;
            }
            $stored = storedNameOrNull($item['file_stored'] ?? '');
            if ($stored === null) {
                continue;
            }
            $path = $uploadDir . '/' . $stored;
            if (!is_file($path)) {
                continue;
            }
            $entries[] = [
                'name'  => safeFilename((string) ($item['file_original'] ?? 'attachment')),
                'bytes' => readPayload($path),
            ];
        }
    }

    $zipPath = buildZipFile($entries);
    if ($zipPath === null) {
        http_response_code(404);
        header('Content-Type: text/plain; charset=utf-8');
        echo '没有可打包的附件。';
        exit;
    }

    $safeId = preg_replace('/[^a-zA-Z0-9_-]/', '', $id);
    header('Content-Type: application/zip');
    header('Content-Length: ' . (string) filesize($zipPath));
    header('Content-Disposition: attachment; filename="inquiry-' . (string) $safeId . '.zip"');
    readfile($zipPath);
    @unlink($zipPath);
    exit;
}

/* ── 列表页渲染 ─────────────────────────────────────────────────────────── */
$total     = count($records);
$pending   = 0;
foreach ($records as $record) {
    if (!in_array((string) ($record['id'] ?? ''), $processed, true)) {
        $pending += 1;
    }
}
$storageReady = is_dir($secureDir) && is_writable($secureDir);
?><!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>询盘后台 — 共 <?= h($total) ?> 条</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;background:#0f172a;color:#e2e8f0;font-size:14px;line-height:1.6}
  .wrap{max-width:1040px;margin:0 auto;padding:20px 16px 60px}
  header{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:18px}
  h1{margin:0;font-size:19px}
  .meta{font-size:12px;color:#94a3b8}
  .btn{border:0;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;background:#0369a1;color:#fff;text-decoration:none;display:inline-block}
  .btn:hover{background:#075985}
  .btn.ghost{background:#1e293b;color:#cbd5e1;border:1px solid #334155}
  .btn.ghost:hover{background:#273449}
  .btn.small{padding:5px 10px;font-size:12px;border-radius:6px}
  .card{background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px 18px;margin-bottom:14px}
  .card.done{opacity:.62}
  .card-head{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:10px}
  .card-head .left{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .time{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;color:#94a3b8}
  .tag{font-size:11px;padding:2px 8px;border-radius:999px;background:#0f172a;color:#7dd3fc;border:1px solid #1e40af}
  .tag.new{background:#7f1d1d;color:#fecaca;border-color:#991b1b}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:6px 18px;margin:10px 0}
  .kv{font-size:13px}
  .kv b{color:#94a3b8;font-weight:500;margin-right:6px}
  .req{white-space:pre-wrap;background:#0f172a;border:1px solid #334155;border-radius:8px;padding:10px 12px;margin:10px 0;font-size:13px}
  .files{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
  .file{font-size:12px;background:#0f172a;border:1px solid #334155;border-radius:8px;padding:6px 10px;display:flex;gap:8px;align-items:center}
  .file a{color:#7dd3fc;text-decoration:none}
  .file a:hover{text-decoration:underline}
  .actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  .empty{background:#1e293b;border:1px dashed #475569;border-radius:12px;padding:34px;text-align:center;color:#94a3b8}
  .warn{background:#7f1d1d;border:1px solid #991b1b;color:#fecaca;border-radius:8px;padding:10px 12px;margin-bottom:14px;font-size:13px}
  details summary{cursor:pointer;color:#94a3b8;font-size:12px;margin-top:8px}
  .url{word-break:break-all;font-size:12px;color:#94a3b8}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <h1>询盘后台</h1>
      <div class="meta">共 <?= h($total) ?> 条 · 待处理 <?= h($pending) ?> 条</div>
    </div>
    <form method="POST" action="<?= h($self) ?>">
      <input type="hidden" name="action" value="logout">
      <input type="hidden" name="csrf" value="<?= h($csrfToken) ?>">
      <button class="btn ghost" type="submit">退出登录</button>
    </form>
  </header>

  <?php if (!$storageReady) : ?>
    <div class="warn">数据目录不可写：<?= h($secureDir) ?> —— 请检查站点根目录权限。</div>
  <?php endif; ?>

  <?php if ($total === 0) : ?>
    <div class="empty">暂无询盘记录。访客提交表单后会出现在这里。</div>
  <?php endif; ?>

  <?php foreach ($records as $record) : ?>
    <?php
      $recId    = (string) ($record['id'] ?? '');
      $isDone   = in_array($recId, $processed, true);
      $product  = $record['product'] ?? [];
      $extra    = $record['extra'] ?? [];
      $files    = $record['attachments'] ?? [];
      if (!is_array($product)) {
          $product = [];
      }
      if (!is_array($extra)) {
          $extra = [];
      }
      if (!is_array($files)) {
          $files = [];
      }

      $productParts = [];
      foreach (['name', 'sku', 'standard', 'material', 'sizeRange', 'thread', 'length'] as $key) {
          $value = trim((string) ($product[$key] ?? ''));
          if ($value !== '') {
              $productParts[] = $value;
          }
      }
    ?>
    <article class="card<?= $isDone ? ' done' : '' ?>">
      <div class="card-head">
        <div class="left">
          <span class="time"><?= h((string) ($record['time'] ?? '')) ?></span>
          <span class="tag"><?= h((string) ($record['source'] ?? 'unknown')) ?></span>
          <?php if (!$isDone) : ?>
            <span class="tag new">新</span>
          <?php else : ?>
            <span class="tag">已处理</span>
          <?php endif; ?>
        </div>
        <span class="time">id: <?= h($recId) ?></span>
      </div>

      <div class="grid">
        <div class="kv"><b>姓名</b><?= h((string) ($record['name'] ?? '')) ?: '—' ?></div>
        <div class="kv"><b>邮箱</b><a href="mailto:<?= h((string) ($record['email'] ?? '')) ?>" style="color:#7dd3fc"><?= h((string) ($record['email'] ?? '')) ?></a></div>
        <div class="kv"><b>电话</b><?= h((string) ($record['phone'] ?? '')) ?: '—' ?></div>
        <div class="kv"><b>公司</b><?= h((string) ($record['company'] ?? '')) ?: '—' ?></div>
        <div class="kv"><b>国家</b><?= h((string) ($record['country'] ?? '')) ?: '—' ?></div>
        <div class="kv"><b>数量</b><?= h((string) ($record['quantity'] ?? '')) ?: '—' ?></div>
        <?php if ((string) ($record['intent'] ?? '') !== '') : ?>
          <div class="kv"><b>意图</b><?= h((string) $record['intent']) ?></div>
        <?php endif; ?>
        <div class="kv"><b>IP</b><?= h((string) ($record['ip'] ?? '')) ?></div>
      </div>

      <?php if ($productParts !== []) : ?>
        <div class="kv"><b>产品</b><?= h(implode(' · ', $productParts)) ?></div>
      <?php endif; ?>

      <?php foreach ($extra as $extraKey => $extraValue) : ?>
        <?php if ($extraKey === 'quantity' || $extraKey === 'intent') { continue; } ?>
        <div class="kv"><b><?= h((string) $extraKey) ?></b><?= h((string) $extraValue) ?></div>
      <?php endforeach; ?>

      <?php if ((string) ($record['pageUrl'] ?? '') !== '') : ?>
        <div class="url">来源页：<?= h((string) $record['pageUrl']) ?></div>
      <?php endif; ?>

      <div class="req"><?= h((string) ($record['requirement'] ?? '')) ?></div>

      <?php if ($files !== []) : ?>
        <div class="files">
          <?php foreach ($files as $file) : ?>
            <?php
              if (!is_array($file)) {
                  continue;
              }
              $stored = storedNameOrNull($file['file_stored'] ?? '');
              if ($stored === null) {
                  continue;
              }
              $original = (string) ($file['file_original'] ?? 'attachment');
              $fileExt  = (string) ($file['file_ext'] ?? '');
              $fileSize = (int) ($file['file_size'] ?? 0);
              $base     = $self . '?id=' . rawurlencode($recId) . '&file=' . rawurlencode($stored);
            ?>
            <span class="file">
              <?= h($original) ?> <span style="color:#64748b">(<?= h($fileExt) ?>, <?= h(number_format($fileSize / 1024, 1)) ?> KB)</span>
              <?php if (isPreviewable($fileExt)) : ?>
                <a href="<?= h($base . '&action=preview') ?>" target="_blank" rel="noopener noreferrer">预览</a>
              <?php endif; ?>
              <a href="<?= h($base . '&action=download') ?>">下载</a>
            </span>
          <?php endforeach; ?>
        </div>
      <?php endif; ?>

      <div class="actions">
        <?php if ($files !== []) : ?>
          <a class="btn small" href="<?= h($self . '?action=zip&id=' . rawurlencode($recId)) ?>">打包下载 ZIP</a>
        <?php endif; ?>
        <form method="POST" action="<?= h($self) ?>" style="margin:0">
          <input type="hidden" name="action" value="mark">
          <input type="hidden" name="csrf" value="<?= h($csrfToken) ?>">
          <input type="hidden" name="id" value="<?= h($recId) ?>">
          <input type="hidden" name="value" value="<?= $isDone ? '0' : '1' ?>">
          <button class="btn ghost small" type="submit"><?= $isDone ? '撤销已处理' : '标记已处理' ?></button>
        </form>
      </div>
    </article>
  <?php endforeach; ?>
</div>
</body>
</html>





