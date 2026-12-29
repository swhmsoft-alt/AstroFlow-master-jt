/**
 * check-php.mjs
 *
 * Pre-build gate for the PHP files that ship to the server (inquiry endpoint +
 * admin viewer). Run:  node scripts/check-php.mjs [file ...]
 *
 * WHY THIS EXISTS:
 * This site is built with Astro (static) on a machine that has no PHP runtime,
 * so a syntax error in a server file is invisible locally and only surfaces on
 * production — where the inquiry form silently stops receiving leads. This gate
 * parses every PHP file with php-parser before the build is allowed to start.
 *
 * It also enforces one runtime contract that cannot be checked by parsing:
 *   PHP_STUB must be byte-identical in every file that reads/writes a payload,
 *   otherwise the admin viewer shows the "<?php __halt_compiler(); ?>" prefix
 *   inside every downloaded attachment.
 *
 * Exit codes:
 *   0 = all files parse and contracts match
 *   1 = syntax error / contract mismatch / unreadable file
 */

import { readFileSync, existsSync } from 'fs';
import phpParser from 'php-parser';

const Engine = typeof phpParser === 'function' ? phpParser : phpParser.Engine;

const DEFAULT_TARGETS = [
  'public/api/submit-inquiry.php',
  'public/api/inquiry-admin.php',
];

const targets = process.argv.slice(2).length > 0 ? process.argv.slice(2) : DEFAULT_TARGETS;
const engine = new Engine({
  parser: { extractDoc: false, extractTokens: false, suppressErrors: false, php7: true },
  ast: { withPositions: true, withSource: false },
});

let hasError = false;
const stubs = new Map();

for (const file of targets) {
  if (!existsSync(file)) {
    console.error(`❌ [check-php] MISSING  ${file}`);
    hasError = true;
    continue;
  }
  const source = readFileSync(file, 'utf-8');

  try {
    engine.parseCode(source, file);
    console.log(`✅ [check-php] OK       ${file}`);
  } catch (error) {
    hasError = true;
    const line = error?.lineNumber ?? error?.line ?? '?';
    const col = error?.columnNumber ?? error?.column ?? '?';
    const message = error?.message ?? String(error);
    console.error(`❌ [check-php] SYNTAX   ${file}:${line}:${col} — ${message}`);
    continue;
  }

  const match = source.match(/const\s+PHP_STUB\s*=\s*"((?:[^"\\]|\\.)*)"\s*;/);
  if (match) stubs.set(file, match[1]);
}

if (stubs.size > 1) {
  const unique = new Set(stubs.values());
  if (unique.size > 1) {
    hasError = true;
    for (const [file, value] of stubs) {
      console.error(`❌ [check-php] PHP_STUB mismatch in ${file} → "${value}"`);
    }
  } else {
    console.log(`✅ [check-php] PHP_STUB identical across ${stubs.size} files`);
  }
}

if (hasError) {
  console.error('❌ [check-php] FAILED — build aborted.');
  process.exit(1);
}

console.log('✅ [check-php] All PHP targets passed.');
