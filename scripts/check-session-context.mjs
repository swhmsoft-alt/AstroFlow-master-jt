/**
 * scripts/check-session-context.mjs
 *
 * Gate 1 — Session bootstrap enforcement.
 *
 * Verifies that the current session actually performed the NEW-TASK bootstrap:
 *   - a session context file exists
 *   - it declares a system / phase / next gate
 *   - it is not stale (default max age: 12 hours)
 *
 * The session context file is LOCAL STATE (gitignored):
 *   memory-bank/.session-context.json
 *
 * Usage:
 *   node scripts/check-session-context.mjs --write --system three-path --phase "RC-PARTS" --next-gate "deploy"
 *   node scripts/check-session-context.mjs --check
 *   node scripts/check-session-context.mjs --check --max-age 24
 *   node scripts/check-session-context.mjs --ci        # exit 1 on failure
 *   node scripts/check-session-context.mjs --show
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(__dirname, '..');
const CTX_DIR = join(ROOT, 'memory-bank');
const CTX_FILE = join(CTX_DIR, '.session-context.json');

const VALID_SYSTEMS = ['three-path', 'content-quality', 'media', 'infra', 'shared'];

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const val = (f) => {
  const i = args.indexOf(f);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : undefined;
};

const isWrite = has('--write');
const isCheck = has('--check');
const isCi = has('--ci');
const isShow = has('--show');
const maxAgeHours = Number(val('--max-age') || 12);

function fail(msg) {
  console.error(`❌ ${msg}`);
  if (isCi) process.exit(1);
  return false;
}

function ok(msg) {
  console.log(`✅ ${msg}`);
  return true;
}

// ── write mode ─────────────────────────────────────────────
if (isWrite) {
  const system = val('--system');
  const phase = val('--phase');
  const nextGate = val('--next-gate') || val('--nextGate');

  if (!system) {
    console.error('❌ --write requires --system <three-path|content-quality|media|infra>');
    process.exit(2);
  }
  if (!VALID_SYSTEMS.includes(system)) {
    console.error(`❌ Invalid system "${system}". Valid: ${VALID_SYSTEMS.join(', ')}`);
    process.exit(2);
  }
  if (!phase || !nextGate) {
    console.error('❌ --write requires --phase "<phase>" and --next-gate "<gate>"');
    process.exit(2);
  }

  mkdirSync(CTX_DIR, { recursive: true });
  const payload = {
    system,
    phase,
    nextGate,
    startedAt: new Date().toISOString(),
    note: 'Local session state. Written by scripts/check-session-context.mjs --write.'
  };
  writeFileSync(CTX_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf-8');
  console.log(`✅ Session context written → memory-bank/.session-context.json`);
  console.log(`   system   : ${system}`);
  console.log(`   phase    : ${phase}`);
  console.log(`   nextGate : ${nextGate}`);
  console.log(`   startedAt: ${payload.startedAt}`);
  process.exit(0);
}

// ── show mode ──────────────────────────────────────────────
if (isShow) {
  if (!existsSync(CTX_FILE)) {
    console.log('⚠️  No session context file (memory-bank/.session-context.json).');
    console.log('   Run: node scripts/check-session-context.mjs --write --system <sys> --phase <phase> --next-gate <gate>');
    process.exit(0);
  }
  console.log(readFileSync(CTX_FILE, 'utf-8'));
  process.exit(0);
}

// ── check mode (default) ───────────────────────────────────
let healthy = true;

if (!existsSync(CTX_FILE)) {
  healthy = fail(
    'Session context missing. The NEW-TASK bootstrap was not run.\n' +
    '   Read memory-bank/CURRENT_STATE.md, then run:\n' +
    '   node scripts/check-session-context.mjs --write --system <sys> --phase <phase> --next-gate <gate>'
  );
} else {
  let ctx = null;
  try {
    ctx = JSON.parse(readFileSync(CTX_FILE, 'utf-8'));
  } catch (e) {
    healthy = fail(`Session context is not valid JSON: ${e.message}`);
  }

  if (ctx) {
    if (!ctx.system || !VALID_SYSTEMS.includes(ctx.system)) {
      healthy = fail(`Session context system missing/invalid: "${ctx.system}" (valid: ${VALID_SYSTEMS.join(', ')})`);
    } else {
      ok(`system   : ${ctx.system}`);
    }
    if (!ctx.phase) {
      healthy = fail('Session context phase is empty.');
    } else {
      ok(`phase    : ${ctx.phase}`);
    }
    if (!ctx.nextGate) {
      healthy = fail('Session context nextGate is empty.');
    } else {
      ok(`nextGate : ${ctx.nextGate}`);
    }
    const ageH = (Date.now() - new Date(ctx.startedAt).getTime()) / 36e5;
    if (!Number.isFinite(ageH) || ageH > maxAgeHours) {
      healthy = fail(`Session context is stale (age ${ageH.toFixed(1)}h > ${maxAgeHours}h). Re-run the bootstrap.`);
    } else {
      ok(`age      : ${ageH.toFixed(2)}h (max ${maxAgeHours}h)`);
    }
  }
}

if (healthy) {
  console.log('\n✅ Session context OK.');
} else {
  console.log('\n⚠️  Session bootstrap incomplete — resolve before editing code.');
}
if (isCi) process.exit(healthy ? 0 : 1);
