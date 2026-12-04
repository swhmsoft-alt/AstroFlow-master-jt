#!/usr/bin/env node

/**
 * scripts/swap-rc-parts-images.mjs
 *
 * Applies the RC parts photography drop-in: rewrites the image paths and the
 * capability-card alt text from the borrowed placeholder assets to the real
 * photography in public/images/rc-parts/.
 *
 * DESIGN RULES
 * ------------
 * 1. GATED — refuses to touch any code unless every required file is present
 *    in public/images/rc-parts/. A swap without the assets in place would
 *    ship 404 images to production.
 * 2. IDEMPOTENT — every replacement is an exact-string match that is skipped
 *    when the target text is already in place, so re-running is a no-op.
 * 3. EXACT — uses full surrounding context for each replacement so that the
 *    two slots that currently share one borrowed file (the OG image and
 *    capability card 01) are rewritten independently and correctly.
 *
 * Usage:
 *   node scripts/swap-rc-parts-images.mjs            # dry-run: report only
 *   node scripts/swap-rc-parts-images.mjs --apply    # write the changes
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const APPLY = process.argv.includes('--apply');
/**
 * --verify: validate that every replacement still matches its source file
 * exactly once, WITHOUT requiring the photography to be present and WITHOUT
 * writing anything. Useful before the assets are delivered.
 */
const VERIFY = process.argv.includes('--verify');

const CONTENT_TS = path.join(ROOT, 'src', 'data', 'rc-parts', 'content.ts');
const LANDING_ASTRO = path.join(ROOT, 'src', 'components', 'parts', 'RCPartsLanding.astro');

/**
 * Each entry: [file, exact old text, exact new text, human label].
 * `old` must appear exactly once in the file for the replacement to apply.
 */
const REPLACEMENTS = [
  [
    CONTENT_TS,
    "  ogImage: '/images/products/titanium-socket-head-cap-screw-iso-4762.webp',",
    "  ogImage: '/images/rc-parts/rc-titanium-og-image.webp',",
    'OG image (dedicated social card)',
  ],
  [
    CONTENT_TS,
    "    image: '/images/products/titanium-socket-head-cap-screw-iso-4762.webp',\n" +
      "    imageAlt:\n" +
      "      'Grade 5 titanium hex socket head cap screw to ISO 4762, the fastener format used in titanium RC chassis screw kits',",
    "    image: '/images/rc-parts/rc-titanium-screw-kit-bom.webp',\n" +
      "    imageAlt: 'Grade 5 titanium RC screw kit organized by chassis location',",
    'Card 01 image + alt — screw kits',
  ],
  [
    CONTENT_TS,
    "    image: '/images/products/titanium-linkage-pivot-bolt.webp',\n" +
      "    imageAlt:\n" +
      "      'Titanium RC linkage pivot bolt and machined hardware set used across steering and suspension linkages',",
    "    image: '/images/rc-parts/cnc-titanium-turnbuckle-swiss-turning.webp',\n" +
      "    imageAlt: 'CNC titanium turnbuckles for RC steering linkage',",
    'Card 02 image + alt — turnbuckles',
  ],
[
    CONTENT_TS,
    "    image: '/images/products/titanium-main-pivot-axle.webp',\n" +
      "    imageAlt:\n" +
      "      'Machined titanium RC pivot axle from the drivetrain and suspension hardware family',",
    "    image: '/images/rc-parts/titanium-rc-drivetrain-hardware.webp',\n" +
      "    imageAlt: 'Titanium RC drivetrain and suspension hardware set',",
    'Card 03 image + alt — drivetrain',
  ],
  [
    CONTENT_TS,
    "    image: '/images/products/ti-parts-cat-uav-airframe-panel-bracket_min.webp',\n" +
      "    imageAlt:\n" +
      "      'Lightweight titanium UAV airframe bracket with thin walls and stiffening ribs, representative of drone frame hardware',",
    "    image: '/images/rc-parts/fpv-drone-titanium-standoffs.webp',\n" +
      "    imageAlt: 'FPV drone titanium frame screws and standoffs',",
    'Card 04 image + alt — FPV drone',
  ],

  // ── src/components/parts/RCPartsLanding.astro ─────────────────────────
  [
    LANDING_ASTRO,
    '  backgroundImage="/uploads/Golden Hour CNC Workshop.webp"',
    '  backgroundImage="/images/rc-parts/hero-rc-titanium-parts.webp"',
    'Hero background image',
  ],
];

/** Required assets that must exist before any code is touched. */
const REQUIRED_ASSETS = [
  'hero-rc-titanium-parts.webp',
  'rc-titanium-screw-kit-bom.webp',
  'cnc-titanium-turnbuckle-swiss-turning.webp',
  'titanium-rc-drivetrain-hardware.webp',
  'fpv-drone-titanium-standoffs.webp',
  'rc-titanium-og-image.webp',
];

function assetsMissing() {
  const dir = path.join(ROOT, 'public', 'images', 'rc-parts');
  return REQUIRED_ASSETS.filter((f) => !fs.existsSync(path.join(dir, f)));
}

function main() {
  console.log('─── RC parts image swap ───\n');

  const missing = assetsMissing();
  if (missing.length && !VERIFY) {
    console.log('  XX Refusing to swap — required photography is not in place yet:\n');
    for (const f of missing) console.log(`       ${f}`);
    console.log('');
    console.log('  Deliver the files per docs/2026.12.04/rc-parts-photography-delivery-spec.md');
    console.log('  then re-run: node scripts/check-rc-parts-images.mjs');
    process.exit(1);
  }
  if (missing.length) {
    console.log(`  -- ${missing.length} asset(s) not delivered yet — verify mode, no writes.\n`);
  } else {
    console.log('  OK all required photography is present\n');
  }

  // Group replacements per file so each file is read and written once.
  const byFile = new Map();
  for (const [file, oldText, newText, label] of REPLACEMENTS) {
    if (!byFile.has(file)) byFile.set(file, []);
    byFile.get(file).push({ oldText, newText, label });
  }

  let applied = 0;
  let skipped = 0;

  for (const [file, ops] of byFile) {
    if (!fs.existsSync(file)) {
      console.log(`  XX missing source file: ${path.relative(ROOT, file)}`);
      process.exit(1);
    }
    // Normalize CRLF -> LF for matching, then restore the original line ending
    // on write. Without this, multi-line exact matches fail on Windows files.
    const raw = fs.readFileSync(file, 'utf8');
    const usesCRLF = raw.includes('\r\n');
    let text = raw.replace(/\r\n/g, '\n');
    const rel = path.relative(ROOT, file);

    for (const op of ops) {
      if (!text.includes(op.oldText) && text.includes(op.newText)) {
        console.log(`  -- ${op.label} — already applied, skipped`);
        skipped++;
        continue;
      }
      const occurrences = text.split(op.oldText).length - 1;
      if (occurrences !== 1) {
        console.log(`  XX ${op.label} — expected exactly 1 match in ${rel}, found ${occurrences}`);
        process.exit(1);
      }
      text = text.replace(op.oldText, op.newText);
      console.log(`  ${APPLY ? 'OK' : '>>'} ${op.label} — ${rel}`);
      applied++;
    }

    if (APPLY && !VERIFY) {
      const out = usesCRLF ? text.replace(/\n/g, '\r\n') : text;
      fs.writeFileSync(file, out, 'utf8');
    }
  }

  console.log('');
  if (VERIFY) {
    console.log(`  OK verified ${applied} replacement target(s), skipped ${skipped} already-current item(s).`);
    console.log('     No files were written. Re-run with --apply once the photography is delivered.');
  } else if (APPLY) {
    console.log(`  OK applied ${applied} replacement(s), skipped ${skipped} already-current item(s).`);
    console.log('     Next: npx astro build, then inspect dist/parts/custom-titanium-rc-parts/index.html');
  } else {
    console.log(`  >> dry run: ${applied} replacement(s) would be applied, ${skipped} already current.`);
    console.log('     Re-run with --apply to write the changes.');
  }
}

main();
