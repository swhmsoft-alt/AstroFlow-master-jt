#!/usr/bin/env node
/**
 * scripts/check-mill-products-schema.mjs
 * =============================================================
 * 2026-12-03 · 防复发门禁（G1–G4）
 *
 * 校验 dist/mill-products/** 全部 9 个页面的 JSON-LD @graph：
 *   断言 1  不得出现 "Product"（GSC 零售商品增强校验假阳性来源）
 *   断言 2  必须同时含 CollectionPage / ItemList / Service / FAQPage
 *   断言 3  WebPage.mentions 存在且非空，每个 id 都能在
 *           data/entities/entity-registry.json 解析到且带 page_url
 *   断言 4  9 个页面的 @type 集合两两相同
 *
 * 任一断言失败 → 退出码非 0（构建期即报错，而不是等 GSC 报告）。
 * 用法：node scripts/check-mill-products-schema.mjs
 * =============================================================
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist', 'mill-products');
const REGISTRY = join(ROOT, 'data', 'entities', 'entity-registry.json');

const REQUIRED_TYPES = ['CollectionPage', 'ItemList', 'Service', 'FAQPage'];
const errors = [];

// ── 1. 收集 dist/mill-products 下的页面 HTML ──────────────────────────────
if (!existsSync(DIST)) {
  console.error('✗ dist/mill-products 不存在 — 请先执行 npm run build');
  process.exit(1);
}

const pages = [];
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (entry === 'index.html') pages.push(full);
  }
}
walk(DIST);

// ── 2. 加载实体注册表（用于 mentions 可解析性校验）─────────────────────────
// registry shape: { meta, entities: [...] }
let registryIds = new Set();
let registryPages = new Set();
if (existsSync(REGISTRY)) {
  const raw = JSON.parse(readFileSync(REGISTRY, 'utf8'));
  const list = Array.isArray(raw) ? raw : raw.entities ?? raw.items ?? [];
  for (const e of list) {
    if (!e) continue;
    if (e.id) registryIds.add(e.id);
    if (e.page_url) registryPages.add(e.page_url.replace(/\/$/, '') || '/');
  }
} else {
  errors.push('data/entities/entity-registry.json 不存在 — 无法校验 mentions');
}

// ── 3. 逐页解析 JSON-LD @graph ────────────────────────────────────────────
function extractGraph(html) {
  const graphs = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const raw = m[1].trim();
    if (!raw) continue;
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      continue; // 非 JSON 片段忽略
    }
    const nodes = Array.isArray(parsed) ? parsed : parsed['@graph'] ?? [parsed];
    for (const n of nodes) {
      if (n && typeof n === 'object' && n['@type']) graphs.push(n);
    }
  }
  return graphs;
}

function typeSet(nodes) {
  const s = new Set();
  for (const n of nodes) {
    const t = n['@type'];
    if (Array.isArray(t)) t.forEach((x) => s.add(String(x)));
    else s.add(String(t));
  }
  return s;
}

if (pages.length === 0) {
  errors.push('dist/mill-products 下未找到任何 index.html');
}

const perPage = [];
for (const file of pages) {
  const rel = file.replace(join(ROOT, 'dist') + '\\', '').replace(/\\/g, '/');
  const html = readFileSync(file, 'utf8');
  const nodes = extractGraph(html);
  const types = typeSet(nodes);

  // 断言 1 — 无 Product（含 ProductGroup / IndividualProduct / ProductModel）
  // 2026-12-09 — 全站 Product → Service 迁移后加严：任何 Product 家族类型
  // 都不得出现在产物中（GSC 零售商品校验假阳性来源）。
  for (const t of ['Product', 'ProductGroup', 'IndividualProduct', 'ProductModel']) {
    if (types.has(t)) {
      errors.push(`${rel} — 出现 "${t}" 实体（GSC 零售商品校验假阳性）`);
    }
  }
  // 断言 1b — Service 节点不得携带 offers / aggregateRating / review
  // （B2B 询盘模式无公开标价、无真实评分，补齐即等于伪造数据）。
  for (const node of nodes) {
    if (String(node['@type']) !== 'Service') continue;
    if (node['offers'] != null) errors.push(`${rel} — Service 节点携带了 offers（B2B 无公开标价）`);
    if (node['aggregateRating'] != null) errors.push(`${rel} — Service 节点携带了 aggregateRating（无真实评分数据）`);
    if (node['review'] != null) errors.push(`${rel} — Service 节点携带了 review（无真实评价数据）`);
  }

  // 断言 2 — 必含 4 类
  for (const t of REQUIRED_TYPES) {
    if (!types.has(t)) errors.push(`${rel} — 缺少 "@type": "${t}"`);
  }

  // 断言 3 — WebPage.mentions 非空 + 实体可解析
  // mentions 在 JSON-LD 中是 { '@id': 'https://cnc.bozemetal.com/<page_url>/#entity',
  // '@type': ..., name: ... } 形态（见 src/lib/entity-graph.ts refsFromIds），
  // 因此按 page_url 片段回查注册表，而不是按 registry id。
  const webPage = nodes.find((n) => String(n['@type']) === 'WebPage');
  const mentions = webPage?.mentions;
  if (!Array.isArray(mentions) || mentions.length === 0) {
    errors.push(`${rel} — WebPage.mentions 缺失或为空`);
  } else {
    for (const ref of mentions) {
      const id = typeof ref === 'string' ? ref : ref?.['@id'];
      if (!id) {
        errors.push(`${rel} — mentions 中存在无法解析的条目`);
        continue;
      }
      if (registryIds.has(id)) continue;
      let path = null;
      try {
        path = new URL(id).pathname;
      } catch {
        path = null;
      }
      if (!path) {
        errors.push(`${rel} — mentions 条目不是可解析的 URL/registry id: ${id}`);
        continue;
      }
      const norm = path.replace(/\/$/, '') || '/';
      if (!registryPages.has(norm)) {
        errors.push(`${rel} — mentions 指向注册表中不存在的 page_url: ${norm}`);
      }
    }
  }

  perPage.push({ rel, types });
}

// ── 4. 断言 4 — 9 页 @type 集合两两相同 ───────────────────────────────────
if (perPage.length > 0) {
  const ref = perPage[0];
  for (const p of perPage.slice(1)) {
    const missing = [...ref.types].filter((t) => !p.types.has(t));
    const extra = [...p.types].filter((t) => !ref.types.has(t));
    if (missing.length || extra.length) {
      errors.push(
        `${p.rel} — @type 集合与 ${ref.rel} 不一致` +
          (missing.length ? `；缺少: ${missing.join(', ')}` : '') +
          (extra.length ? `；多出: ${extra.join(', ')}` : ''),
      );
    }
  }
}

// ── 5. 报告 ────────────────────────────────────────────────────────────────
if (errors.length) {
  console.error(`✗ check-mill-products-schema: ${errors.length} issue(s)\n`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}

const t = [...perPage[0].types].sort().join(' · ');
console.log(`✓ check-mill-products-schema: ${perPage.length} 页通过`);
console.log(`  @type 集合: ${t}`);
