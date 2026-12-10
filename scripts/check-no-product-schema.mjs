#!/usr/bin/env node
/**
 * scripts/check-no-product-schema.mjs
 * =============================================================
 * 2026-12-09 · Product → Service 迁移全站闸门（G3）
 * =============================================================
 *
 * 扫描 dist 目录下所有 html 的三个结构化数据通道，禁止任何 schema.org
 * Product 家族类型：
 *
 *   通道 1  JSON-LD  <script type="application/ld+json"> 内的 @type（递归）
 *   通道 2  Microdata  itemtype="https://schema.org/Product*"
 *   通道 3  RDFa      typeof="https://schema.org/Product*" / "schema:Product"
 *
 * 禁止的类型：Product / ProductGroup / IndividualProduct / ProductModel
 *
 * 误报规避：
 *   - 只解析 <script type="application/ld+json"> 的内容（教学代码块不是
 *     script，不受影响）；
 *   - Microdata / RDFa 只看真实标签属性，<pre>/<code> 内的示例文本因为
 *     是转义文本（&lt;），不会命中属性正则。
 *
 * 用法：node scripts/check-no-product-schema.mjs [--dir=dist]
 * 退出码：0 = 通过；1 = 有违规
 * =============================================================
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const dirArgIdx = argv.indexOf('--dir');
const DIST = resolve(ROOT, dirArgIdx >= 0 ? argv[dirArgIdx + 1] : 'dist');

const FORBIDDEN = ['Product', 'ProductGroup', 'IndividualProduct', 'ProductModel'];
const FORBIDDEN_SET = new Set(FORBIDDEN);

if (!existsSync(DIST)) {
  console.error(`✗ ${relative(ROOT, DIST)} 不存在 — 请先执行 npm run build`);
  process.exit(1);
}

const violations = [];

function collectHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

/** 递归收集 JSON 值中出现的所有 @type 字符串。 */
function collectTypes(node, acc) {
  if (Array.isArray(node)) {
    for (const n of node) collectTypes(n, acc);
    return acc;
  }
  if (!node || typeof node !== 'object') return acc;
  const t = node['@type'];
  if (typeof t === 'string') acc.add(t);
  else if (Array.isArray(t)) for (const x of t) if (typeof x === 'string') acc.add(x);
  for (const v of Object.values(node)) collectTypes(v, acc);
  return acc;
}

const files = collectHtml(DIST);

for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const rel = relative(ROOT, file).replace(/\\/g, '/');

  // ── 通道 1：JSON-LD ────────────────────────────────────────────────
  const ldRe = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = ldRe.exec(html)) !== null) {
    const raw = m[1].trim();
    if (!raw) continue;
    let parsed;
    try { parsed = JSON.parse(raw); }
    catch { violations.push({ file: rel, channel: 'JSON-LD', detail: '无法解析的 ld+json 块' }); continue; }
    const types = collectTypes(parsed, new Set());
    for (const t of types) {
      if (FORBIDDEN_SET.has(t)) {
        violations.push({ file: rel, channel: 'JSON-LD', detail: `"@type": "${t}"` });
      }
    }
  }

  // ── 通道 2：Microdata itemtype ────────────────────────────────────
  const mdRe = /itemtype\s*=\s*["']([^"']+)["']/gi;
  while ((m = mdRe.exec(html)) !== null) {
    const v = m[1];
    const local = v.replace(/^https?:\/\/schema\.org\//i, '').replace(/^schema:/i, '');
    if (FORBIDDEN_SET.has(local)) {
      violations.push({ file: rel, channel: 'Microdata', detail: `itemtype="${v}"` });
    }
  }

  // ── 通道 3：RDFa typeof ───────────────────────────────────────────
  const rdfaRe = /typeof\s*=\s*["']([^"']+)["']/gi;
  while ((m = rdfaRe.exec(html)) !== null) {
    const v = m[1];
    const local = v.replace(/^https?:\/\/schema\.org\//i, '').replace(/^schema:/i, '');
    if (FORBIDDEN_SET.has(local)) {
      violations.push({ file: rel, channel: 'RDFa', detail: `typeof="${v}"` });
    }
  }
}

if (violations.length) {
  console.error(`✗ check-no-product-schema: ${violations.length} violation(s)\n`);
  const seen = new Set();
  for (const v of violations) {
    const key = `${v.file}|${v.detail}`;
    if (seen.has(key)) continue;
    seen.add(key);
    console.error(`  [${v.channel}] ${v.file} — ${v.detail}`);
  }
  console.error('');
  process.exit(1);
}

console.log(`✓ check-no-product-schema: ${files.length} 页扫描，0 个 Product 家族实体残留`);
