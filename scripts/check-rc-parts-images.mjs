#!/usr/bin/env node

/**
 * scripts/check-rc-parts-images.mjs
 *
 * Verifies the RC parts photography drop-in for /parts/custom-titanium-rc-parts/.
 *
 * WHY THIS EXISTS
 * ---------------
 * The page currently borrows images from unrelated site pages (one carries a
 * third-party "豆包AI生成" watermark, one carries a corner logo, and the OG
 * image is the same file as capability card 01). Those are to be replaced by
 * real photography supplied by a human, dropped into public/images/rc-parts/
 * under the exact filenames listed below.
 *
 * This script is ZERO-COST and GENERATES NOTHING. It only:
 *   1. checks that every required file exists in public/images/rc-parts/
 *   2. checks the real pixel dimensions with sharp against the spec
 *   3. reports whether the page code still points at the old borrowed assets
 *      or has already been swapped over to the new paths
 *
 * Usage:
 *   node scripts/check-rc-parts-images.mjs
 *
 * Exit codes:
 *   0 — all required files present with correct dimensions
 *   1 — something is missing or has the wrong dimensions
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const IMG_DIR = path.join(ROOT, 'public', 'images', 'rc-parts');
const CONTENT_TS = path.join(ROOT, 'src', 'data', 'rc-parts', 'content.ts');
const LANDING_ASTRO = path.join(ROOT, 'src', 'components', 'parts', 'RCPartsLanding.astro');

/**
 * The delivery contract. `required: false` entries are batch R2 (optional
 * sections that currently render as text only).
 */
const SPEC = [
  { file: 'hero-rc-titanium-parts.webp', width: 1600, height: 900, slot: 'Hero background', required: true },
  { file: 'rc-titanium-screw-kit-bom.webp', width: 1200, height: 900, slot: 'Card 01 — screw kits', required: true },
  { file: 'cnc-titanium-turnbuckle-swiss-turning.webp', width: 1200, height: 900, slot: 'Card 02 — turnbuckles', required: true },
  { file: 'titanium-rc-drivetrain-hardware.webp', width: 1200, height: 900, slot: 'Card 03 — drivetrain', required: true },
  { file: 'fpv-drone-titanium-standoffs.webp', width: 1200, height: 900, slot: 'Card 04 — FPV drone', required: true },
  { file: 'rc-titanium-og-image.webp', width: 1200, height: 630, slot: 'OG / social image', required: true },
  { file: 'private-label-rc-titanium-packaging.webp', width: 1200, height: 900, slot: 'R2 — packaging', required: false },
  { file: 'as9100d-inspection-titanium-rc-parts.webp', width: 1200, height: 900, slot: 'R2 — inspection', required: false },
];

/** Old borrowed assets, used only to report whether the swap already happened. */
const OLD_ASSETS = [
  '/uploads/Golden Hour CNC Workshop.webp',
  '/images/products/titanium-socket-head-cap-screw-iso-4762.webp',
  '/images/products/titanium-linkage-pivot-bolt.webp',
  '/images/products/titanium-main-pivot-axle.webp',
  '/images/products/ti-parts-cat-uav-airframe-panel-bracket_min.webp',
];

async function checkFile(spec) {
  const full = path.join(IMG_DIR, spec.file);
  if (!fs.existsSync(full)) {
    return { ...spec, status: 'missing', actual: null };
  }
  try {
    const meta = await sharp(full).metadata();
    const actual = `${meta.width}x${meta.height}`;
    const ok = meta.width === spec.width && meta.height === spec.height;
    return { ...spec, status: ok ? 'ok' : 'wrong-size', actual };
  } catch (err) {
    return { ...spec, status: 'unreadable', actual: err.message.slice(0, 80) };
  }
}

function readIfExists(p) {
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
}

function reportSwapState() {
  const combined = readIfExists(CONTENT_TS) + '\n' + readIfExists(LANDING_ASTRO);
  const newRefs = SPEC.filter((s) => combined.includes(`/images/rc-parts/${s.file}`)).length;
  const oldRefs = OLD_ASSETS.filter((a) => combined.includes(a)).length;

  if (newRefs === 0 && oldRefs > 0) {
    return {
      state: 'not-swapped',
      note: 'The page still points at the old borrowed assets. The path + alt text swap happens once the photography is delivered.',
    };
  }
  if (newRefs > 0 && oldRefs === 0) {
    return { state: 'swapped', note: `The page points at ${newRefs} new RC image path(s); no old borrowed asset remains.` };
  }
  return { state: 'partial', note: `Mixed state: ${newRefs} new path(s) and ${oldRefs} old borrowed asset(s) still referenced.` };
}

async function main() {
  console.log('─── RC parts image drop-in check ───\n');
  console.log(`directory: ${path.relative(ROOT, IMG_DIR)}\n`);

  const results = [];
  for (const spec of SPEC) results.push(await checkFile(spec));

  let missing = 0;
  let wrong = 0;
  let requiredOk = 0;

  for (const r of results) {
    const tag = r.required ? 'required' : 'optional';
    if (r.status === 'ok') {
      if (r.required) requiredOk++;
      console.log(`  OK  ${r.file.padEnd(48)} ${r.actual.padEnd(10)} ${r.slot}`);
    } else if (r.status === 'missing') {
      if (r.required) missing++;
      console.log(`  XX  ${r.file.padEnd(48)} MISSING    ${r.slot}  [${tag}]`);
    } else {
      if (r.required) wrong++;
      console.log(`  XX  ${r.file.padEnd(48)} ${String(r.actual).padEnd(10)} expected ${r.width}x${r.height}  ${r.slot}  [${tag}]`);
    }
  }

  console.log('');
  const swap = reportSwapState();
  console.log(`  swap state: ${swap.state}`);
  console.log(`  ${swap.note}\n`);
  console.log(`  required: ${requiredOk}/${SPEC.filter((s) => s.required).length} present and correct`);

  if (missing > 0 || wrong > 0) {
    console.log('');
    console.log(`  XX ${missing} required file(s) missing, ${wrong} with wrong dimensions.`);
    console.log('  Deliver the files listed in docs/2026.12.04/rc-parts-photography-delivery-spec.md, then re-run this script.');
    process.exit(1);
  }

  console.log('');
  console.log('  OK All required photography is present with the correct dimensions.');
  console.log('     Next: swap the image paths + alt text in');
  console.log('       src/data/rc-parts/content.ts');
  console.log('       src/components/parts/RCPartsLanding.astro');
  process.exit(0);
}

main().catch((err) => {
  console.error(`FATAL: ${err.message}`);
  process.exit(1);
});
