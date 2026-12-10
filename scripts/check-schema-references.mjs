/**
 * scripts/check-schema-references.mjs
 *
 * Gate 6 — JSON-LD @id reference integrity across the whole build.
 *
 * Scans every HTML file under `dist/`, parses every `application/ld+json`
 * block and verifies that every entity-style reference resolves:
 *   - `mainEntity` / `mainEntityOfPage` MUST exist in the SAME page @graph
 *     (these point at the page's primary entity, so a cross-page target would
 *     be meaningless).
 *   - `mentions` / `about` / `isPartOf` / `provider` / `manufacturer` /
 *     `subjectOf` MUST resolve in the same page @graph, in the global @id set
 *     of the whole build, in the entity-registry namespace
 *     (https://www.bozemetal.com{page_url}#entity) or as a real built page URL.
 *
 * Only @id-style references (values carrying a `#fragment`) are checked; bare
 * URLs under the same keys are navigation links, not entity references.
 *
 * Usage:
 *   node scripts/check-schema-references.mjs       # run the gate
 *
 * Exit code: 0 = no dangling reference, 1 = dangling references found.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');

if (!existsSync(DIST)) {
  console.error('check-schema-references: dist/ not found — run the build first.');
  process.exit(1);
}

const REGISTRY_PATH = join(ROOT, 'data', 'entities', 'entity-registry.json');
const registry = existsSync(REGISTRY_PATH)
  ? JSON.parse(readFileSync(REGISTRY_PATH, 'utf-8'))
  : { entities: [] };
const regIds = new Set((registry.entities || []).map((e) => `https://www.bozemetal.com${e.page_url}#entity`));

const files = [];
(function walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) files.push(p);
  }
})(DIST);

const parse = (html) =>
  [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => m[1])
    .map((raw) => {
      try {
        const j = JSON.parse(raw);
        return j['@graph'] || (Array.isArray(j) ? j : [j]);
      } catch {
        return null;
      }
    })
    .filter(Boolean);

const collectIds = (node, ids) => {
  if (Array.isArray(node)) {
    for (const n of node) collectIds(n, ids);
    return;
  }
  if (!node || typeof node !== 'object') return;
  if (typeof node['@id'] === 'string') ids.add(node['@id']);
  for (const v of Object.values(node)) collectIds(v, ids);
};

// pass 1 — global id universe + real page URLs
const globalIds = new Set();
const pageUrls = new Set();
const graphs = [];
for (const f of files) {
  const rel = relative(DIST, f).replace(/\\/g, '/');
  pageUrls.add('https://cnc.bozemetal.com/' + rel.replace(/index\.html$/, ''));
  const blocks = parse(readFileSync(f, 'utf-8'));
  const ids = new Set();
  for (const g of blocks) collectIds(g, ids);
  for (const id of ids) globalIds.add(id);
  // Top-level DEFINED nodes only (a node's own '@id' at @graph level).
  // `ids` above also collects nested reference objects' '@id' — including the
  // bare URL used inside mainEntityOfPage itself — so it cannot be used to
  // decide whether a bare URL resolves to a real node in this page.
  const defIds = new Set();
  for (const g of blocks) {
    for (const node of g) {
      if (node && typeof node === 'object' && typeof node['@id'] === 'string') defIds.add(node['@id']);
    }
  }
  graphs.push({ file: f, blocks, ids, defIds });
}

// pass 2 — reference checks
const LOCAL_ONLY = new Set(['mainEntity', 'mainEntityOfPage']);
const REF_KEYS = new Set([
  ...LOCAL_ONLY,
  'mentions',
  'about',
  'isPartOf',
  'provider',
  'manufacturer',
  'subjectOf',
]);

const dangling = [];

const resolvable = (id, ids) => {
  if (ids.has(id)) return true;
  if (globalIds.has(id)) return true;
  if (regIds.has(id)) return true;
  if (/^https?:\/\/(www\.)?bozemetal\.com\//.test(id)) {
    const path = id.split('#')[0].replace(/^https?:\/\/[^/]+/, '');
    return pageUrls.has(`https://cnc.bozemetal.com${path}`);
  }
  if (/^https?:\/\/cnc\.bozemetal\.com\//.test(id)) {
    const path = id.split('#')[0].replace(/^https?:\/\/[^/]+/, '');
    return pageUrls.has(`https://cnc.bozemetal.com${path}`);
  }
  return false;
};

const check = (node, ids, defIds, file, out) => {
  if (Array.isArray(node)) {
    for (const n of node) check(n, ids, defIds, file, out);
    return;
  }
  if (!node || typeof node !== 'object') return;
  for (const [k, v] of Object.entries(node)) {
    if (REF_KEYS.has(k)) {
      const refs = Array.isArray(v) ? v : [v];
      for (const r of refs) {
        if (!r) continue;
        const id = typeof r === 'string' ? r : typeof r['@id'] === 'string' ? r['@id'] : null;
        if (!id) continue;
        // Only @id-style references (fragment present) are checked, EXCEPT:
        // an absolute URL without a fragment under mainEntity / mainEntityOfPage.
        // schema.org treats those two keys as *entity* references (they must
        // point at a WebPage / CreativeWork node), not navigation links — a bare
        // URL there resolves to no node inside the page @graph whenever blk0
        // names that node `${url}#webpage`. This blind spot hid 176 dangling
        // references site-wide (F3 audit). Bare URLs under the other keys stay
        // skipped, and non-URL values (e.g. `about: "ISO 9001:2015"`) are never
        // treated as references.
        if (!id.includes('#')) {
          if (!LOCAL_ONLY.has(k)) continue;
          if (!/^https?:\/\//i.test(id)) continue;
          // Must resolve to a node DEFINED in this page (top-level @id).
          if (!defIds.has(id)) out.push({ file, key: k, id, scope: 'bare-url' });
          continue;
        }
        if (LOCAL_ONLY.has(k)) {
          if (!ids.has(id)) out.push({ file, key: k, id, scope: 'page-local' });
        } else if (!resolvable(id, ids)) {
          out.push({ file, key: k, id, scope: 'global' });
        }
      }
    }
    check(v, ids, defIds, file, out);
  }
};

for (const { file, blocks, ids, defIds } of graphs) {
  const out = [];
  for (const g of blocks) check(g, ids, defIds, file, out);
  for (const o of out) dangling.push({ ...o, file: relative(ROOT, o.file).replace(/\\/g, '/') });
}

const uniq = new Map();
for (const d of dangling) uniq.set(`${d.file}|${d.key}|${d.id}`, d);

console.log(`scanned ${files.length} html files, ${globalIds.size} unique @ids`);
console.log(`dangling references: ${uniq.size}`);
for (const d of [...uniq.values()].slice(0, 40)) console.log(`  ${d.file}  ${d.key} -> ${d.id}  [${d.scope}]`);
process.exit(uniq.size === 0 ? 0 : 1);
