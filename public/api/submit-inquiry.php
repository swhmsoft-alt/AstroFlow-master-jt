<?php
/**
 * =============================================================================
 * submit-inquiry.php — the ONLY backend target for every inquiry form on the site.
 *
 * Two transports, one endpoint:
 *   • plain text  → POST application/json        (fetch, no attachment)
 *   • attachment  → POST multipart/form-data     (field name MUST be attachment[])
 *
 * Pipeline (the order IS the contract — do not reorder):
 *   1  method gate (POST only → 405)
 *   2  size gate (CONTENT_LENGTH vs post_max_size → 413) — BEFORE parsing the body,
 *      because PHP drops $_POST/$_FILES entirely once post_max_size is exceeded
 *   3  parse (JSON or multipart)
 *   4  honeypot hit → silent 200 (no record, no mail, no hint to bots)
 *   5  field validation (email / requirement)
 *   6  attachments: UPLOAD_ERR → is_uploaded_file → size → extension whitelist →
 *      real MIME whitelist → random hex name → PHP-stub prefix → chmod 0640
 *   7  metadata: flock(LOCK_EX) read-modify-write append to <root>/.secure-data/inquiries.php
 *   8  mail() notification (failure only error_log — the record is already stored)
 *   9  JSON response { ok, msg, id, files, mailed }
 *
 * Storage lives INSIDE the web root on this host (the host requires data to stay
 * on-site). Payload files are therefore written as ".php" with a
 * "<?php __halt_compiler(); ?>" prefix: a web request executes an empty script
 * and returns an empty response, so the original bytes cannot be downloaded.
 * No .htaccess is used — shared-host AllowOverride has caused 500s here before.
 *
 * Response keys ok / msg / id / files / mailed are consumed by the client
 * (src/components/rfq/inquiry-client.ts). Renaming them breaks every form.
 * =============================================================================
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

/** Payload prefix. MUST be byte-identical in submit-inquiry.php and inquiry-admin.php
 *  (scripts/check-php.mjs enforces this at build time). */
const PHP_STUB = "<?php __halt_compiler(); ?>";

/** Single attachment ceiling (bytes) — must equal INQUIRY.maxAttachmentMb on the client. */
const MAX_FILE_BYTES = 25 * 1024 * 1024;

/** Cumulative ceiling for one submission (bytes) — must stay under post_max_size. */
const MAX_TOTAL_BYTES = 30 * 1024 * 1024;

/** Recipient of the notification mail. */
const NOTIFY_TO = 'info@bozemetal.com';

/** Envelope/From address — bozemetal.com carries the SPF that authorises this host.
 *  cnc.bozemetal.com has no SPF record, so mail from it is dropped upstream. */
const NOTIFY_FROM = 'no-reply@bozemetal.com';

/** Brand shown in the From header and the subject line. */
const BRAND_NAME = 'BOZE';

/** Real MIME types accepted for attachments. */
const ALLOWED_MIME = [
    'application/pdf'                                                   => 'pdf',
    'text/csv'                                                          => 'csv',
    'text/plain'                                                        => 'txt',
    'application/vnd.ms-excel'                                          => 'xls',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' => 'xlsx',
    'application/vnd.oasis.opendocument.spreadsheet'                    => 'ods',
    'application/octet-stream'                                          => 'bin',
    'application/zip'                                                   => 'zip',
    'application/step'                                                  => 'step',
    'application/x-step'                                                => 'step',
    'application/iges'                                                  => 'igs',
    'application/acad'                                                  => 'dwg',
    'image/vnd.dwg'                                                     => 'dwg',
    'application/x-dwg'                                                 => 'dwg',
    'image/jpeg'                                                        => 'jpg',
    'image/png'                                                         => 'png',
];

/** Extension whitelist — second gate, matches the client `accept` attribute. */
const ALLOWED_EXT = [
    'pdf', 'csv', 'txt', 'xls', 'xlsx', 'ods', 'step', 'stp', 'iges', 'igs',
    'dwg', 'dxf', 'zip', 'jpg', 'jpeg', 'png',
];

/**
 * Storage paths — plain variables on purpose: a PHP const initialiser cannot
 * call dirname() (compile-time fatal). dirname(__DIR__) is the directory that
 * holds /api, i.e. the site root on the server.
 */
$storageRoot = dirname(__DIR__);
$secureDir   = $storageRoot . '/.secure-data';
$uploadDir   = $secureDir . '/uploads';
$dataFile    = $secureDir . '/inquiries.php';

/** Emit a JSON response and stop. */
function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

/** Strip control characters, trim, and hard-truncate. */
function cleanText($value, int $max = 4000): string
{
    $text = is_string($value) ? $value : '';
    $text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $text) ?? '';
    if (!is_string($text)) {
        $text = '';
    }
    $text = trim($text);
    if (function_exists('mb_substr')) {
        return mb_substr($text, 0, $max, 'UTF-8');
    }
    return substr($text, 0, $max);
}

/** Parse a php.ini shorthand size ("8M", "20K", "1G", "1234") into bytes. 0 = unknown. */
function iniBytes(string $value): int
{
    $value = trim($value);
    if ($value === '') {
        return 0;
    }
    $unit = strtolower(substr($value, -1));
    $num  = (float) $value;
    switch ($unit) {
        case 'g':
            return (int) ($num * 1024 * 1024 * 1024);
        case 'm':
            return (int) ($num * 1024 * 1024);
        case 'k':
            return (int) ($num * 1024);
        default:
            return (int) $num;
    }
}

/** Create a directory if needed and report whether it is usable. */
function ensureDir(string $dir): bool
{
    if (is_dir($dir)) {
        return is_writable($dir);
    }
    if (@mkdir($dir, 0750, true)) {
        return is_writable($dir);
    }
    return is_dir($dir) && is_writable($dir);
}

/** Write a payload file with the PHP stub prefix. */
function writePayload(string $path, string $bytes): bool
{
    $handle = @fopen($path, 'wb');
    if ($handle === false) {
        return false;
    }
    $written = @fwrite($handle, PHP_STUB . "\n" . $bytes);
    $ok      = $written !== false && @fflush($handle);
    @fclose($handle);
    return $ok;
}

/** Remove the PHP stub prefix from raw file contents. */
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

/** Read a payload file and return its original bytes. */
function readPayload(string $path): string
{
    $raw = @file_get_contents($path);
    return is_string($raw) ? readPayloadString($raw) : '';
}

/** Detect the real MIME type of an uploaded temp file (never trust $_FILES['type']). */
function detectMime(string $path): string
{
    if (class_exists('finfo')) {
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime  = (string) $finfo->file($path);
        if ($mime !== '') {
            return $mime;
        }
    }
    return sniffMime($path);
}

/** Magic-byte fallback when ext-fileinfo is unavailable. Unmatched → rejected. */
function sniffMime(string $path): string
{
    $handle = @fopen($path, 'rb');
    if ($handle === false) {
        return 'application/x-unknown';
    }
    $head = (string) @fread($handle, 512);
    @fclose($handle);
    if ($head === '') {
        return 'application/x-unknown';
    }
    if (strncmp($head, '%PDF-', 5) === 0) {
        return 'application/pdf';
    }
    if (strncmp($head, "\x89PNG\r\n", 6) === 0) {
        return 'image/png';
    }
    if (strncmp($head, "\xFF\xD8\xFF", 3) === 0) {
        return 'image/jpeg';
    }
    if (strncmp($head, "PK\x03\x04", 4) === 0) {
        return 'application/zip';
    }
    if (strncmp($head, "\xD0\xCF\x11\xE0", 4) === 0) {
        return 'application/vnd.ms-excel';
    }
    if (stripos($head, 'ISO-10303') !== false || stripos($head, 'IGES') !== false) {
        return 'application/step';
    }
    if (preg_match('/^AC10[0-9]{2}/', $head) === 1) {
        return 'application/acad';
    }
    if (preg_match('/[\x00-\x08\x0E-\x1F]/', $head) !== 1) {
        return 'text/plain';
    }
    return 'application/x-unknown';
}

/** Human-readable message for a PHP upload error code (shown verbatim by the client). */
function uploadErrorMessage(int $code): string
{
    switch ($code) {
        case UPLOAD_ERR_INI_SIZE:
            return 'The file is larger than this server accepts. Please send a smaller file or email it to us.';
        case UPLOAD_ERR_FORM_SIZE:
            return 'The file is larger than the upload form allows. Please send a smaller file or email it to us.';
        case UPLOAD_ERR_PARTIAL:
            return 'The file was only partially uploaded. Please try again or email it to us.';
        case UPLOAD_ERR_NO_TMP_DIR:
            return 'The server has no temporary folder for uploads. Please email the file to us.';
        case UPLOAD_ERR_CANT_WRITE:
            return 'The server could not write the uploaded file to disk. Please email the file to us.';
        case UPLOAD_ERR_EXTENSION:
            return 'A server extension blocked the upload. Please email the file to us.';
        default:
            return 'The file could not be uploaded (code ' . $code . '). Please email it to us.';
    }
}

/**
 * Append one record to the JSON array file.
 *
 * The read-modify-write of a whole array is not atomic: two concurrent visitors
 * would each read the same array and the later write would erase the earlier
 * record. LOCK_EX makes read → append → write a critical section. The write is
 * verified from INSIDE the lock before releasing it, so a silent write failure
 * (observed on this LiteSpeed host) is reported instead of losing the lead.
 */
function appendRecord(string $dataFile, array $record): bool
{
    $handle = @fopen($dataFile, 'c+b');
    if ($handle === false) {
        error_log('inquiry archive open failed: ' . $dataFile);
        return false;
    }
    if (!@flock($handle, LOCK_EX)) {
        @fclose($handle);
        error_log('inquiry archive lock failed: ' . $dataFile);
        return false;
    }

    $raw     = stream_get_contents($handle);
    $records = [];
    if (is_string($raw) && $raw !== '') {
        $decoded = json_decode(readPayloadString($raw), true);
        if (is_array($decoded)) {
            $records = $decoded;
        }
    }
    $before    = count($records);
    $records[] = $record;

    $payload = json_encode(
        $records,
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE
    );
    $ok = false;
    if (is_string($payload)) {
        $ok = @rewind($handle)
            && @ftruncate($handle, 0)
            && @fwrite($handle, PHP_STUB . "\n" . $payload) !== false
            && @fflush($handle);
    }

    $verified = false;
    if ($ok) {
        @rewind($handle);
        $back        = stream_get_contents($handle);
        $decodedBack = is_string($back) ? json_decode(readPayloadString($back), true) : null;
        $verified    = is_array($decodedBack) && count($decodedBack) === $before + 1;
    }

    @flock($handle, LOCK_UN);
    @fclose($handle);

    if (!$ok || !$verified) {
        error_log('inquiry archive write verification failed for record ' . (string) ($record['id'] ?? '?'));
        return false;
    }
    return true;
}

/**
 * Flatten $_FILES entries for one field into a list of single-file descriptors.
 * Handles both the "attachment[]" array shape and a bare single-file shape —
 * PHP silently keeps only the LAST file when the name has no brackets.
 */
function normalizeUploads(array $files, string $field): array
{
    if (!isset($files[$field]) || !is_array($files[$field])) {
        return [];
    }
    $entry = $files[$field];
    $items = [];

    if (isset($entry['name']) && is_array($entry['name'])) {
        foreach (array_keys($entry['name']) as $key) {
            $items[] = [
                'name'     => (string) ($entry['name'][$key] ?? ''),
                'tmp_name' => (string) ($entry['tmp_name'][$key] ?? ''),
                'size'     => (int) ($entry['size'][$key] ?? 0),
                'error'    => (int) ($entry['error'][$key] ?? UPLOAD_ERR_NO_FILE),
            ];
        }
        return $items;
    }

    if (isset($entry['name'])) {
        $items[] = [
            'name'     => (string) $entry['name'],
            'tmp_name' => (string) ($entry['tmp_name'] ?? ''),
            'size'     => (int) ($entry['size'] ?? 0),
            'error'    => (int) ($entry['error'] ?? UPLOAD_ERR_NO_FILE),
        ];
    }
    return $items;
}

/* ── 1. Method gate ─────────────────────────────────────────────────────── */
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'msg' => 'Only POST is accepted.']);
}

/* ── 2. Size gate — MUST run before the body is parsed ──────────────────── */
/* post_max_size constrains the whole POST body. When it is exceeded PHP
 * discards the request body entirely ($_POST and $_FILES both empty) and the
 * script would fall through to "invalid e-mail" — a message unrelated to the
 * real cause. CONTENT_LENGTH is known before PHP throws the body away. */
$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
$postMaxBytes  = iniBytes((string) ini_get('post_max_size'));
if ($postMaxBytes > 0 && $contentLength > $postMaxBytes) {
    respond(413, [
        'ok'  => false,
        'msg' => 'The upload is larger than this server accepts (limit '
            . (int) ($postMaxBytes / 1048576) . ' MB per submission). Please send a smaller file, or email the drawing to us and we will pick it up.',
    ]);
}

/* ── 3. Parse: JSON or multipart ────────────────────────────────────────── */
$contentType = (string) ($_SERVER['CONTENT_TYPE'] ?? ($_SERVER['HTTP_CONTENT_TYPE'] ?? ''));
$fields      = [];
$files       = [];

if (stripos($contentType, 'application/json') !== false) {
    $raw     = file_get_contents('php://input');
    $decoded = json_decode(is_string($raw) ? $raw : '', true);
    if (!is_array($decoded)) {
        respond(400, ['ok' => false, 'msg' => 'Malformed JSON body.']);
    }
    $fields = $decoded;
} else {
    $fields = $_POST;
    $files  = $_FILES;
}

/* ── 4. Honeypot — a hit returns a silent success (no record, no mail) ──── */
$trapValue = cleanText($fields['website'] ?? ($fields['bot-field'] ?? ''), 200);
if ($trapValue !== '') {
    respond(200, [
        'ok'  => true,
        'msg' => 'Inquiry received.',
        'id'  => 'RFQ-' . strtoupper(bin2hex(random_bytes(4))),
    ]);
}

/* ── 5. Field validation ────────────────────────────────────────────────── */
$contact = is_array($fields['contact'] ?? null) ? $fields['contact'] : [];

$email       = cleanText($fields['email'] ?? ($contact['email'] ?? ''), 200);
$name        = cleanText($fields['name'] ?? ($contact['name'] ?? ''), 200);
$phone       = cleanText($fields['phone'] ?? ($contact['phone'] ?? ''), 60);
$company     = cleanText($fields['company'] ?? ($contact['company'] ?? ''), 200);
$country     = cleanText($fields['country'] ?? ($contact['country'] ?? ''), 100);
$requirement = cleanText($fields['requirement'] ?? ($fields['details'] ?? ''), 5000);
$intent      = cleanText($fields['intent'] ?? '', 120);
$source      = cleanText($fields['source'] ?? 'unknown', 120);
$pageUrl     = cleanText($fields['pageUrl'] ?? '', 300);
$quantity    = cleanText($fields['quantity'] ?? '', 120);

/* Product context arrives as a JSON string over multipart, as an object over
 * application/json. Both shapes are accepted. */
$productRaw = $fields['product'] ?? [];
if (is_string($productRaw)) {
    $decodedProduct = json_decode($productRaw, true);
    $productRaw     = is_array($decodedProduct) ? $decodedProduct : [];
}
$product = [];
if (is_array($productRaw)) {
    foreach (['familyId', 'sku', 'name', 'standard', 'material', 'sizeRange', 'thread', 'length', 'pageUrl'] as $key) {
        $product[$key] = cleanText($productRaw[$key] ?? '', 300);
    }
}
if ($pageUrl === '') {
    $pageUrl = $product['pageUrl'];
}

/* Business flags kept from the pre-existing forms (part-category / ECO /
 * anodizing / kitting). Stored verbatim under `extra` so nothing regresses. */
$extra = [];
foreach (['quantity', 'material', 'eco_control', 'anodizing_tolerance', 'kitting', 'business_type', 'part_category', 'intent'] as $key) {
    $value = cleanText($fields[$key] ?? '', 200);
    if ($value !== '') {
        $extra[$key] = $value;
    }
}

/* Page-origin context written by inquiry-client.ts in the browser (real URL,
 * page title, campaign parameters). Stored under `extra` so the archive and
 * the notification mail show which page the inquiry came from. */
foreach ([
    'source_page_url'   => 300,
    'source_page_title' => 300,
    'utm_source'        => 200,
    'utm_medium'        => 200,
    'utm_campaign'      => 200,
] as $key => $maxLength) {
    $value = cleanText($fields[$key] ?? '', $maxLength);
    if ($value !== '') {
        $extra[$key] = $value;
    }
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, ['ok' => false, 'msg' => 'A valid work e-mail address is required.']);
}
if ($requirement === '') {
    respond(400, ['ok' => false, 'msg' => 'A short project brief is required.']);
}

/* ── 6. Attachments ─────────────────────────────────────────────────────── */
/* Both the current field name (attachment[]) and the legacy single-file field
 * (drawing_attachment) are accepted so the migration cannot drop a drawing. */
$attachmentItems = array_merge(
    normalizeUploads($files, 'attachment'),
    normalizeUploads($files, 'drawing_attachment')
);

$selectedTotal = 0;
foreach ($attachmentItems as $item) {
    if ($item['error'] === UPLOAD_ERR_NO_FILE) {
        continue;
    }
    $selectedTotal += max(0, $item['size']);
}
if ($selectedTotal > MAX_TOTAL_BYTES) {
    respond(413, [
        'ok'  => false,
        'msg' => 'The selected attachments total more than ' . (int) (MAX_TOTAL_BYTES / 1048576)
            . ' MB, which is the limit for one submission. Please attach fewer files or email them to us.',
    ]);
}

$storedFiles = [];
foreach ($attachmentItems as $file) {
    $err = $file['error'];
    if ($err === UPLOAD_ERR_NO_FILE) {
        continue;
    }
    if ($err !== UPLOAD_ERR_OK) {
        respond(400, ['ok' => false, 'msg' => uploadErrorMessage($err)]);
    }

    $tmp      = $file['tmp_name'];
    $original = $file['name'];
    $size     = $file['size'];

    if ($tmp === '' || !is_uploaded_file($tmp)) {
        respond(400, ['ok' => false, 'msg' => 'Uploaded file could not be verified.']);
    }
    if ($size <= 0 || $size > MAX_FILE_BYTES) {
        respond(413, [
            'ok'  => false,
            'msg' => 'Each attachment must be between 1 byte and ' . (int) (MAX_FILE_BYTES / 1048576) . ' MB.',
        ]);
    }

    /* Extension gate first (cheaper than finfo, and the whitelist is narrower). */
    $ext = strtolower(pathinfo($original, PATHINFO_EXTENSION));
    if (!in_array($ext, ALLOWED_EXT, true)) {
        respond(415, ['ok' => false, 'msg' => 'Attachment type .' . $ext . ' is not accepted.']);
    }

    /* Real MIME gate — $_FILES['type'] is client-supplied and never trusted. */
    $realMime = detectMime($tmp);
    if (!array_key_exists($realMime, ALLOWED_MIME)) {
        respond(415, ['ok' => false, 'msg' => 'Attachment content type ' . $realMime . ' is not accepted.']);
    }

    if (!ensureDir($secureDir) || !ensureDir($uploadDir)) {
        respond(500, ['ok' => false, 'msg' => 'Upload storage is unavailable.']);
    }

    /* Random name: no fragment of the visitor-supplied name reaches the disk. */
    $storedName  = bin2hex(random_bytes(16)) . '.php';
    $destination = $uploadDir . '/' . $storedName;
    $bytes       = @file_get_contents($tmp);
    if ($bytes === false || !writePayload($destination, $bytes)) {
        respond(500, ['ok' => false, 'msg' => 'Attachment could not be stored.']);
    }
    @chmod($destination, 0640);

    $storedFiles[] = [
        'file_original' => cleanText($original, 200),
        'file_stored'   => $storedName,
        'file_size'     => $size,
        'file_mime'     => $realMime,
        'file_ext'      => $ext,
    ];
}

/* ── 7. Record ──────────────────────────────────────────────────────────── */
if (!ensureDir($secureDir)) {
    respond(500, ['ok' => false, 'msg' => 'Data storage is unavailable. Please email us instead.']);
}

$record = [
    'id'          => bin2hex(random_bytes(8)),
    'time'        => date('Y-m-d H:i:s'),
    'ip'          => (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown'),
    'name'        => $name,
    'email'       => $email,
    'phone'       => $phone,
    'company'     => $company,
    'country'     => $country,
    'intent'      => $intent,
    'source'      => $source,
    'quantity'    => $quantity,
    'pageUrl'     => $pageUrl,
    'product'     => $product,
    'extra'       => $extra,
    'requirement' => $requirement,
    'attachments' => $storedFiles,
];

if (!appendRecord($dataFile, $record)) {
    respond(500, ['ok' => false, 'msg' => 'Inquiry could not be recorded. Please email us instead.']);
}
@chmod($dataFile, 0640);

/* ── 8. Notification mail (attachments are NOT mailed, only listed) ─────── */
$lines   = [];
$lines[] = 'New website inquiry — ' . $record['id'];
$lines[] = 'Time: ' . $record['time'];
$lines[] = '';
$lines[] = 'Name: ' . ($name !== '' ? $name : 'Not provided');
$lines[] = 'Email: ' . $email;
$lines[] = 'Phone: ' . ($phone !== '' ? $phone : 'Not provided');
$lines[] = 'Company: ' . ($company !== '' ? $company : 'Not provided');
if ($country !== '') {
    $lines[] = 'Country: ' . $country;
}
if ($intent !== '') {
    $lines[] = 'Intent: ' . $intent;
}
$lines[] = 'Quantity: ' . ($quantity !== '' ? $quantity : 'Not specified');
foreach ($extra as $key => $value) {
    if ($key === 'quantity' || $key === 'intent') {
        continue;
    }
    $lines[] = ucwords(str_replace('_', ' ', $key)) . ': ' . $value;
}
$lines[] = 'Source: ' . $source;
$lines[] = 'Page: ' . ($pageUrl !== '' ? $pageUrl : 'n/a');
$lines[] = 'Product: ' . (string) json_encode(
    $product,
    JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE
);
$lines[] = '';
$lines[] = 'Requirement:';
$lines[] = $requirement;
$lines[] = '';
$lines[] = 'Attachments (' . count($storedFiles) . ') stored on the server:';
foreach ($storedFiles as $stored) {
    $lines[] = '  - ' . $stored['file_original'] . ' (' . $stored['file_ext'] . ', '
        . $stored['file_size'] . ' bytes, ' . $stored['file_stored'] . ')';
}

$headers = implode("\r\n", [
    'From: ' . BRAND_NAME . ' Website <' . NOTIFY_FROM . '>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);
$subject = 'New titanium inquiry — ' . ($company !== '' ? $company : $email);
$body    = implode("\r\n", $lines);

$mailSent = @mail(NOTIFY_TO, $subject, $body, $headers, '-f ' . NOTIFY_FROM);
if (!$mailSent) {
    $mailSent = @mail(NOTIFY_TO, $subject, $body, $headers);
}
if (!$mailSent) {
    /* Mail is best-effort: the record is already on disk and readable in the
     * admin viewer, so a mail failure must never fail the submission. */
    error_log('inquiry notification email failed; record ' . $record['id'] . ' stored at ' . $dataFile);
}

/* ── 9. Response contract (ok / msg / id / files / mailed) ──────────────── */
respond(200, [
    'ok'     => true,
    'msg'    => 'Inquiry received.',
    'id'     => 'RFQ-' . strtoupper(bin2hex(random_bytes(4))),
    'files'  => count($storedFiles),
    'mailed' => $mailSent ? true : false,
]);





