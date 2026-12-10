/**
 * tasks/audit_product_pages.mjs — Phase 0 audit
 *
 * Scans all dist/index.html files and reports every page that declares
 * the schema.org Product type (or any Product-family type).
 * Output: tasks/audit-report.json plus a stdout summary.
 *
 * 2026-12-09 — Product → Service migration:
 *   The site is a B2B export / made-to-order machining business with no
 *   public price, no SKU and no consumer reviews. schema.org `Product` is
 *   therefore semantically wrong and triggers the GSC retail product
 *   enhancement check. All product-like entities were migrated to `Service`.
 *   This script is now a REGRESSION GATE: it must report ZERO Product
 *   entities across the whole build. Any hit = migration residue.
 *
 * Purpose:
 *   1. Assert no page emits Product / ProductGroup / IndividualProduct /
 *      ProductModel any more (expected count: 0).
 *   2. Inventory the `Service` entities that replaced them, capturing:
 *        - url, id, name, category, serviceType
 *        - presence of offers / aggregateRating / review (must all be absent)
 *   3. Report the residual-P offenders so they can be fixed immediately.
 */

import fs from 'fs';
import path from 'path';

const DIST = 'dist';
const REPORT_PATH = 'tasks/audit-report.json';

function parseAllLdJson(html) {
  const graph = [];
  const re = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(m[1]);
      if (parsed['@graph']) graph.push(...parsed['@graph']);
      else if (Array.isArray(parsed)) graph.push(...parsed);
      else graph.push(parsed);
    } catch (e) { /* skip malformed blocks */ }
  }
  return graph;
}

function recWalk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) recWalk(full, files);
    else if (entry.name === 'index.html') files.push(full);
  }
  return files;
}

function classifyPage(relPath) {
  if (relPath === 'services/index.html') return 'services-hub';
  if (relPath === 'products/index.html') return 'products-hub';
  if (relPath === 'products/titanium-cnc-parts/index.html') return 'product-detail-legacy';
  if (relPath.startsWith('products/product-entities/')) return 'product-entity';
  if (relPath.startsWith('products/')) return 'product-other';
  if (relPath.startsWith('industries/')) return 'industry';
  if (relPath.startsWith('blog/')) return 'blog';
  return 'other';
}

const PRODUCT_FAMILY = new Set(['Product', 'ProductGroup', 'IndividualProduct', 'ProductModel']);

function analyzeService(entity) {
  const offers = Array.isArray(entity.offers) ? entity.offers[0] : entity.offers;
  const signals = {
    hasOffer: Boolean(offers),
    availability: offers ? offers.availability : null,
    hasReview: Array.isArray(entity.review) ? entity.review.length > 0 : Boolean(entity.review),
    hasAggregateRating: Boolean(entity.aggregateRating),
    serviceType: entity.serviceType || entity['@type'] || null,
    category: entity.category || null,
    manufacturerId: entity.manufacturer ? entity.manufacturer['@id'] : null,
    brandId: entity.brand ? entity.brand['@id'] : null,
  };
  // B2B make-to-order: a Service must never carry retail-only fields.
  let verdict;
  if (signals.hasOffer) verdict = 'FAIL_OFFERS_ON_SERVICE';
  else if (signals.hasAggregateRating) verdict = 'FAIL_AGGREGATE_RATING';
  else if (signals.hasReview) verdict = 'FAIL_REVIEW';
  else verdict = 'OK_SERVICE';
  return Object.assign({}, signals, { verdict });
}

const files = recWalk(DIST);
const report = {
  generatedAt: new Date().toISOString(),
  totalHtmlPages: files.length,
  pagesWithProduct: 0,
  serviceEntities: 0,
  byVerdict: { OK_SERVICE: 0, FAIL_OFFERS_ON_SERVICE: 0, FAIL_AGGREGATE_RATING: 0, FAIL_REVIEW: 0 },
  byPageType: {},
  details: [],
  residualProduct: [],
};

for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  const graph = parseAllLdJson(html);
  const rel = path.relative(DIST, f).replace(/\\/g, '/');
  const pageUrl = 'https://cnc.bozemetal.com/' + (rel === 'index.html' ? '' : rel.replace('index.html', ''));
  const pageType = classifyPage(rel);

  // 残留 Product 检测（迁移门禁）
  for (const e of graph) {
    const t = e['@type'];
    const types = Array.isArray(t) ? t : [t];
    for (const one of types) {
      if (PRODUCT_FAMILY.has(String(one))) {
        report.pagesWithProduct++;
        report.residualProduct.push({ page: rel, pageType: pageType, '@type': one, '@id': e['@id'] || null, name: e.name || null });
      }
    }
  }

  const services = graph.filter(function (e) { return e['@type'] === 'Service'; });
  if (services.length === 0) continue;

  for (const svc of services) {
    report.serviceEntities++;
    const analysis = analyzeService(svc);
    report.byVerdict[analysis.verdict] = (report.byVerdict[analysis.verdict] || 0) + 1;
    report.byPageType[pageType] = (report.byPageType[pageType] || 0) + 1;
    report.details.push(Object.assign({
      page: rel,
      pageType: pageType,
      pageUrl: pageUrl,
      entityId: svc['@id'] || null,
      entityName: svc.name || null,
    }, analysis));
  }
}

fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2));

console.log('=== Product → Service Migration Audit ===');
console.log('Total HTML pages scanned: ' + report.totalHtmlPages);
console.log('Service entities:         ' + report.serviceEntities);
console.log('Residual Product nodes:   ' + report.pagesWithProduct + (report.pagesWithProduct === 0 ? '  ✓ PASS' : '  ✗ FAIL'));
console.log('');
console.log('By page type:');
const byPageTypeSorted = Object.entries(report.byPageType).sort(function (a, b) { return b[1] - a[1]; });
for (const entry of byPageTypeSorted) {
  console.log('  ' + entry[0].padEnd(28) + ' ' + entry[1]);
}
console.log('');
console.log('By verdict:');
const byVerdictSorted = Object.entries(report.byVerdict).sort(function (a, b) { return b[1] - a[1]; });
for (const entry of byVerdictSorted) {
  console.log('  ' + entry[0].padEnd(28) + ' ' + entry[1]);
}
console.log('');
console.log('Detailed report written to: ' + REPORT_PATH);

const failing = report.details.filter(function (d) { return d.verdict !== 'OK_SERVICE'; });
if (failing.length) {
  console.log('');
  console.log('=== Service nodes carrying retail-only fields (FAIL) ===');
  for (const s of failing) {
    console.log('  [' + s.pageType + '] ' + s.page + ' -> ' + s.entityName + ' (verdict: ' + s.verdict + ')');
  }
}

if (report.pagesWithProduct > 0) {
  console.log('');
  console.log('=== Residual Product entities (must be 0) ===');
  for (const r of report.residualProduct.slice(0, 50)) {
    console.log('  [' + r['@type'] + '] ' + r.page + ' -> ' + (r.name || r['@id']));
  }
  if (report.residualProduct.length > 50) console.log('  ... and ' + (report.residualProduct.length - 50) + ' more');
  console.log('');
  console.log('FAIL: Product → Service migration residue found.');
  process.exit(1);
}
if (failing.length) {
  console.log('');
  console.log('FAIL: Service nodes carry retail-only fields.');
  process.exit(1);
}
console.log('');
console.log('PASS: zero residual Product entities; all Service nodes are B2B-clean.');