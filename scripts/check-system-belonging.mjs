/**
 * scripts/check-system-belonging.mjs
 *
 * Gate 2 — Cross-system edit detection.
 *
 * Reads the system declared for the current session
 * (memory-bank/.session-context.json) and the path→system ownership map
 * (data/systems/scope-map.json), then inspects the files changed in the
 * current working tree (staged + unstaged + untracked) and reports any file
 * that belongs to a DIFFERENT system than the declared one.
 *
 * Why: the real failure mode this guards against is applying the
 * content-quality (blog-only) checklist to page/route/schema decisions, or
 * applying the three-path build SOP to blog body copy.
 *
 * Usage:
 *   node scripts/check-system-belonging.mjs            # report only
 *   node scripts/check-system-belonging.mjs --ci       # exit 1 on violation
 *   node scripts/check-system-belonging.mjs --system three-path   # override declared system
 *   node scripts/check-system-belonging.mjs --map        # print the ownership map
 *   node scripts/check-system-belonging.mjs --paths "src/content/blog/x.md,src/pages/y.astro"
 *                                                            # dry-run on an explicit file list
 */
import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(__dirname, '..');
const MAP_FILE = join(ROOT, 'data', 'systems', 'scope-map.json');
const CTX_FILE = join(ROOT, 'memory-bank', '.session-context.json');

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const val = (f) => {
  const i = args.indexOf(f);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : undefined;
};
const isCi = has('--ci');
const overrideSystem = val('--system');

if (has('--map')) {
  console.log(readFileSync(MAP_FILE, 'utf-8'));
  process.exit(0);
}

if (!existsSync(MAP_FILE)) {
  console.error(`❌ Ownership map missing: ${relative(ROOT, MAP_FILE)}`);
  process.exit(1);
}
const map = JSON.parse(readFileSync(MAP_FILE, 'utf-8'));

// ── resolve declared system ────────────────────────────────
let declared = overrideSystem;
if (!declared) {
  if (!existsSync(CTX_FILE)) {
    console.error('❌ No session context found (memory-bank/.session-context.json).');
    console.error('   Run the NEW-TASK bootstrap first:');
    console.error('   node scripts/check-session-context.mjs --write --system <sys> --phase <phase> --next-gate <gate>');
    if (isCi) process.exit(1);
    process.exit(2);
  }
  try {
    declared = JSON.parse(readFileSync(CTX_FILE, 'utf-8')).system;
  } catch (e) {
    console.error(`❌ Session context unreadable: ${e.message}`);
    process.exit(2);
  }
}
if (!declared) {
  console.error('❌ Declared system is empty. Run the NEW-TASK bootstrap first.');
  process.exit(2);
}

// ── ownership resolution (longest prefix wins) ─────────────
function systemOf(relPath) {
  let best = null;
  let bestLen = -1;
  for (const rule of map.rules) {
    if (relPath.startsWith(rule.prefix) && rule.prefix.length > bestLen) {
      best = rule.system;
      bestLen = rule.prefix.length;
    }
  }
  return best || 'infra';
}

// ── collect changed files ──────────────────────────────────
function git(argsArr) {
  try {
    return execSync(`git ${argsArr}`, { cwd: ROOT, encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
}

const changed = new Set();

const explicit = val('--paths');
if (explicit) {
  explicit.split(',').map((s) => s.trim()).filter(Boolean).forEach((f) => changed.add(f));
}

if (!explicit) git('diff --name-only HEAD')
  .split('\n')
  .filter(Boolean)
  .forEach((f) => changed.add(f.trim()));

if (!explicit) git('diff --name-only --cached HEAD')
  .split('\n')
  .filter(Boolean)
  .forEach((f) => changed.add(f.trim()));

if (!explicit) git('ls-files --others --exclude-standard')
  .split('\n')
  .filter(Boolean)
  .forEach((f) => changed.add(f.trim().replace(/^"|"$/g, '')));

// ── evaluate ───────────────────────────────────────────────
const ALWAYS_OK = new Set(['infra', 'shared']);
// Explicit per-file exemptions declared in scope-map.json
// (`allowFromAnySystem`). Used when a file's ownership prefix is narrower
// than the actual system that owns the edit — e.g. a JSON-LD schema repair
// inside a blog markdown file (schema authority = three-path, but the path
// prefix says content-quality).
const ALLOWED_FROM_ANY = new Set(
  (Array.isArray(map.allowFromAnySystem) ? map.allowFromAnySystem : []).map((e) => e.path),
);
const violations = [];
const counts = {};

for (const file of [...changed].sort()) {
  const sys = systemOf(file);
  counts[sys] = (counts[sys] || 0) + 1;
  if (sys === declared) continue;
  if (ALWAYS_OK.has(sys)) continue;
  if (ALLOWED_FROM_ANY.has(file)) continue;
  violations.push({ file, sys });
}

console.log('\n══════════════════════════════════════════════════════════');
console.log('  Cross-System Edit Detection');
console.log('══════════════════════════════════════════════════════════\n');
console.log(`Declared system : ${declared}`);
console.log(`Changed files   : ${changed.size}`);
for (const [s, n] of Object.entries(counts).sort()) console.log(`   ${s.padEnd(18)} ${n}`);
console.log('');

if (violations.length === 0) {
  console.log(`✅ No cross-system edits detected. All changed files belong to "${declared}" (or infra/shared).`);
} else {
  console.log(`❌ Cross-system edits detected (${violations.length}):\n`);
  for (const v of violations) {
    console.log(`   ${v.file}`);
    console.log(`      belongs to "${v.sys}", session declared "${declared}"`);
  }
  console.log('\n💡 If this is intentional, either re-declare the session system');
  console.log('   (node scripts/check-session-context.mjs --write --system <sys> ...)');
  console.log('   or adjust data/systems/scope-map.json.');
}

if (isCi && violations.length > 0) process.exit(1);
