#!/usr/bin/env node
/**
 * scripts/check-duplicate-schema-ids.mjs
 * =============================================================
 * F3-DUPLICATE-ID-FIX — JSON-LD @id 唯一性门禁
 * =============================================================
 *
 * 背景（见 docs/schema-audit/f3-duplicate-id-assessment.md）：
 * 全站有两条 schema 通道同时发实体 ——
 *   blk0 = src/lib/schema.ts -> buildPageGraph()（权威）
 *   blk1 = 页面级内联 <script type="application/ld+json">（差异化字段）
 * 二者对同一实体各发一次、同一 @id -> 同页重复定义。
 * 且内联块常把 mainEntityOfPage 指向**裸 URL**（无 #片段），
 * 而 blk0 的 WebPage 节点 @id 是 `${pageUrl}#webpage` -> 引用落到
 * 页内不存在的节点上 = 悬空引用。
 *
 * 本门禁两条检查（口径同 assessment §7）：
 *   检查 1 · 重复定义：同一 @id 在同一 HTML 页的 @graph **顶层节点**
 *            出现 >=2 次 -> issue。
 *            （只算顶层节点定义，不算嵌套引用 —— 引用同一 @id 是正常的）
 *   检查 2 · 裸 URL 悬空：mainEntity / mainEntityOfPage 的值为绝对 URL
 *            且**不含 #片段**时，该 URL 必须等于本页某个顶层节点的 @id；
 *            否则引用指向页内不存在的节点 -> issue。
 *            （只对 URL 形态的值生效；`about` 里的普通文本如 "ISO 9001:2015"
 *              不是实体引用，不受影响）
 *
 * 用法：node scripts/check-duplicate-schema-ids.mjs [--dir=dist] [--max=N]
 * 退出码：0 = 通过；1 = 有 issue
 * =============================================================
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const dirIdx = argv.indexOf('--dir');
const DIST = resolve(ROOT, dirIdx >= 0 ? argv[dirIdx + 1] : 'dist');
const maxIdx = argv.indexOf('--max');
const MAX_SHOW = maxIdx >= 0 ? Number(argv[maxIdx + 1]) : 40;

if (!existsSync(DIST)) {
  console.error(`✗ ${relative(ROOT, DIST)} 不存在 — 请先执行 npm run build`);
  process.exit(1);
}

/** 引用型属性：这些键下的值是「指向另一个实体」的指针。 */
const LOCAL_REF_KEYS = new Set(['mainEntity', 'mainEntityOfPage']);

function collectHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

/** 取出每个 ld+json 块的顶层节点数组（不展开嵌套）。 */
function topLevelNodes(raw) {
  try {
    const j = JSON.parse(raw);
    if (Array.isArray(j)) return j;
    if (j && typeof j === 'object' && Array.isArray(j['@graph'])) return j['@graph'];
    if (j && typeof j === 'object') return [j];
    return [];
  } catch {
    return null; // 无法解析
  }
}

const LD_RE = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;

const dupIssues = [];   // 检查 1
const bareIssues = [];  // 检查 2
const parseFailures = [];
let pageCount = 0;
let blockCount = 0;
let nodeCount = 0;

/** 在节点树中找出指定键下的引用值（字符串或 { '@id' }）。 */
function collectRefValues(node, out) {
  if (Array.isArray(node)) {
    for (const n of node) collectRefValues(n, out);
    return out;
  }
  if (!node || typeof node !== 'object') return out;
  for (const [k, v] of Object.entries(node)) {
    if (LOCAL_REF_KEYS.has(k)) {
      const refs = Array.isArray(v) ? v : [v];
      for (const r of refs) {
        if (!r) continue;
        const id = typeof r === 'string' ? r : typeof r['@id'] === 'string' ? r['@id'] : null;
        if (id) out.push({ key: k, id });
      }
    }
    collectRefValues(v, out);
  }
  return out;
}

for (const file of collectHtml(DIST)) {
  pageCount++;
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  const html = readFileSync(file, 'utf-8');

  // ── 收集本页所有 ld+json 块的顶层节点 ────────────────────────────
  const defIds = new Map();      // @id -> 定义次数
  const defNodes = [];           // 顶层节点数组
  let m;
  LD_RE.lastIndex = 0;
  while ((m = LD_RE.exec(html)) !== null) {
    blockCount++;
    const nodes = topLevelNodes(m[1]);
    if (nodes === null) {
      parseFailures.push(rel);
      continue;
    }
    for (const node of nodes) {
      nodeCount++;
      defNodes.push(node);
      const id = node && typeof node === 'object' && typeof node['@id'] === 'string' ? node['@id'] : null;
      if (id) defIds.set(id, (defIds.get(id) || 0) + 1);
    }
  }

  // ── 检查 1：同页重复定义 ────────────────────────────────────────
  for (const [id, count] of defIds) {
    if (count > 1) dupIssues.push({ file: rel, id, count });
  }

  // ── 检查 2：裸 URL 型 mainEntity / mainEntityOfPage 悬空 ─────────
  // 判定：值为绝对 URL 且无 #片段 -> 必须命中本页某个顶层节点的 @id。
  const defIdSet = new Set(defIds.keys());
  for (const node of defNodes) {
    for (const { key, id } of collectRefValues(node, [])) {
      if (id.includes('#')) continue;                 // 带片段 -> 由 check-schema-references 负责
      if (!/^https?:\/\//i.test(id)) continue;        // 非 URL 形态 -> 不检查
      if (defIdSet.has(id)) continue;                 // 命中本页定义 -> 合法
      bareIssues.push({ file: rel, key, id });
    }
  }
}

const uniqDup = new Map();
for (const d of dupIssues) uniqDup.set(`${d.file}|${d.id}`, d);
const uniqBare = new Map();
for (const b of bareIssues) uniqBare.set(`${b.file}|${b.key}|${b.id}`, b);

const dupList = [...uniqDup.values()];
const bareList = [...uniqBare.values()];

// 按 fragment 归类，便于定位
const byFragment = {};
for (const d of dupList) {
  const frag = d.id.includes('#') ? d.id.slice(d.id.indexOf('#') + 1) : '(no-fragment)';
  byFragment[frag] = (byFragment[frag] || 0) + 1;
}

console.log(`scanned ${pageCount} html files, ${blockCount} ld+json blocks, ${nodeCount} top-level nodes`);
console.log(`检查 1 · 同页重复 @id 定义 : ${dupList.length} issue（${Object.keys(byFragment).length} 种 fragment）`);
console.log(`检查 2 · 裸 URL 悬空引用    : ${bareList.length} issue`);
if (parseFailures.length) console.log(`⚠ 无法解析的 ld+json 块 : ${parseFailures.length}`);

if (dupList.length) {
  console.log('\n--- 检查 1 详情（按 fragment 计数） ---');
  for (const [frag, n] of Object.entries(byFragment).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${frag.padEnd(28)} ${n}`);
  }
  console.log('\n--- 检查 1 样例 ---');
  for (const d of dupList.slice(0, MAX_SHOW)) console.log(`  ${d.file}  ${d.id}  x${d.count}`);
}

if (bareList.length) {
  console.log('\n--- 检查 2 样例 ---');
  for (const b of bareList.slice(0, MAX_SHOW)) console.log(`  ${b.file}  ${b.key} -> ${b.id}`);
}

const total = dupList.length + bareList.length;
if (total > 0) {
  console.log(`\n✗ check-duplicate-schema-ids: ${total} issue(s)`);
  process.exit(1);
}

console.log('\n✓ check-duplicate-schema-ids: 0 issue');
