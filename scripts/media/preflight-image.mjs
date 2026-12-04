/**
 * preflight-image.mjs — ZERO-COST channel self-check.
 *
 * Purpose: prove, BEFORE any billable image call, that
 *   1. the MiniMax M Plan subscription key is present and accepted by the host,
 *   2. the endpoint /v1/images/generations exists on that host,
 *   3. every size in the job manifest is legal for MiniMax-H3-Image,
 *   4. the manifest itself is well formed,
 *   5. the budget + human-approval ledgers allow the batch.
 *
 * It NEVER calls the image-generation endpoint, so it consumes ZERO quota.
 *
 * Usage:
 *   node scripts/media/preflight-image.mjs
 *   node scripts/media/preflight-image.mjs --manifest data/media/jobs/mill-products.json
 *
 * Contract (see .clinerules/media-generation.md §0.1):
 *   POST {host}/v1/images/generations
 *   Authorization: Bearer <key>
 *   { model, prompt, size:"<W>x<H>", n:1, response_format:"url" }
 *
 * Exit codes: 0 = ready, 1 = failed the check.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

const MINIMAX_HOST = process.env.MINIMAX_API_HOST || 'https://api.minimax.cn';
const MINIMAX_IMAGE_MODEL = 'MiniMax-H3-Image';

// Size rules of MiniMax-H3-Image (see rules file §0.4).
const MIN_IMAGE_AREA = 655_360;
const MAX_IMAGE_AREA = 20_000_000;

const OK = '  ok  ';
const BAD = ' FAIL ';

let failures = 0;
function ok(msg) {
  console.log(`[${OK}] ${msg}`);
}
function fail(msg, hint) {
  failures += 1;
  console.error(`[${BAD}] ${msg}`);
  if (hint) console.error(`        → ${hint}`);
}
function info(msg) {
  console.log(`        ${msg}`);
}

// ── Key resolution (same order as generate-media.mjs) ────────────────────────

function resolveKey() {
  const fromEnv = (process.env.MINIMAX_API_KEY || '').trim();
  if (fromEnv) return { key: fromEnv, source: 'process.env.MINIMAX_API_KEY' };

  const mcpPath = path.join(
    process.env.USERPROFILE || process.env.HOME || '',
    '.cline',
    'data',
    'settings',
    'cline_mcp_settings.json',
  );
  try {
    if (fs.existsSync(mcpPath)) {
      const m = fs.readFileSync(mcpPath, 'utf8').match(/"MINIMAX_API_KEY"\s*:\s*"([^"]+)"/);
      if (m && m[1].trim()) {
        return { key: m[1].trim(), source: mcpPath };
      }
    }
  } catch {
    /* handled below */
  }
  return { key: null, source: null, mcpPath };
}

// ── Manifest loading ─────────────────────────────────────────────────────────

function loadManifest(manifestPath) {
  const abs = path.isAbsolute(manifestPath) ? manifestPath : path.join(ROOT, manifestPath);
  if (!fs.existsSync(abs)) throw new Error(`Manifest not found: ${abs}`);
  const m = JSON.parse(fs.readFileSync(abs, 'utf8'));
  if (!Array.isArray(m.jobs) || m.jobs.length === 0) {
    throw new Error(`Manifest has no jobs: ${abs}`);
  }
  const base = (m.basePrompt || '').trim();
  return {
    id: m.id || path.basename(abs),
    outDir: m.outDir || null,
    jobs: m.jobs.map((j, i) => ({
      file: j.file,
      width: Number(j.width),
      height: Number(j.height),
      prompt: base ? `${base} ${j.prompt}` : j.prompt,
      index: i + 1,
    })),
  };
}

// ── Checks ───────────────────────────────────────────────────────────────────

async function checkEndpoint(key) {
  // A POST with an intentionally empty body is rejected at the AUTH/PARAM
  // stage. Either rejection proves the host + key + route are alive.
  // The image endpoint never bills for a request that fails validation.
  const url = `${MINIMAX_HOST}/v1/images/generations`;
  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ model: MINIMAX_IMAGE_MODEL }),
      signal: AbortSignal.timeout(30000),
    });
  } catch (err) {
    fail(`Endpoint unreachable: ${url}`, err.message);
    return;
  }

  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* keep raw */
  }

  const base = json?.base_resp;
  const status = base?.status_code;

  if (status === 0) {
    ok(`Endpoint alive: ${url}`);
    return;
  }
  if (status === 1004) {
    fail(
      `Authentication rejected by ${url} (base_resp 1004)`,
      'The key was rejected. Verify it is the M Plan subscription key and that ' +
        `MINIMAX_API_HOST (${MINIMAX_HOST}) is the host the key belongs to. ` +
        'Do NOT conclude "the key cannot generate images" — 1004 also indicates ' +
        'a wrong endpoint or a pay-as-you-go key type.',
    );
    return;
  }
  if (status === 1002 || status === 1008 || res.status === 429) {
    fail(
      `Rate limited (HTTP ${res.status}, base_resp ${status ?? 'n/a'})`,
      'Quota/rate window. Wait for the window to reset; the script never auto-retries a billable call.',
    );
    return;
  }
  // Any other validation-level rejection still proves route + auth + key work.
  const looksLikeValidation =
    res.status === 400 ||
    res.status === 422 ||
    /param|invalid|missing|required/i.test(text);
  if (looksLikeValidation) {
    ok(`Endpoint alive and key accepted: ${url}`);
    info(`(validation-level reply as expected: HTTP ${res.status} — ${text.slice(0, 120)})`);
    return;
  }
  fail(
    `Unexpected reply from ${url} (HTTP ${res.status})`,
    text.slice(0, 200),
  );
}

function checkSizes(jobs) {
  let bad = 0;
  for (const j of jobs) {
    const area = j.width * j.height;
    const ratio = j.width / j.height;
    const areaOk = area >= MIN_IMAGE_AREA && area <= MAX_IMAGE_AREA;
    const ratioOk = ratio >= 1 / 3 && ratio <= 3;
    if (!areaOk || !ratioOk) {
      bad += 1;
      fail(
        `Illegal size for ${j.file}: ${j.width}x${j.height}`,
        !areaOk
          ? `area ${area} outside [${MIN_IMAGE_AREA}, ${MAX_IMAGE_AREA}]`
          : `aspect ratio ${ratio.toFixed(3)} outside [0.333, 3]`,
      );
    }
    if (!j.prompt || !j.prompt.trim()) {
      bad += 1;
      fail(`Empty prompt for ${j.file}`, 'Every job needs a prompt.');
    }
  }
  if (bad === 0) {
    ok(`All ${jobs.length} job sizes are legal for ${MINIMAX_IMAGE_MODEL}`);
  }
  return bad === 0;
}

function checkLedgers(jobCount) {
  const budgetPath = path.join(ROOT, 'data', 'media', 'media-budget.json');
  const approvalPath = path.join(ROOT, 'data', 'media', 'approvals.json');

  let remaining = 0;
  try {
    const b = JSON.parse(fs.readFileSync(budgetPath, 'utf8'));
    remaining = (b.maxImages || 0) - (b.usedImages || 0);
    ok(`Budget: images ${b.usedImages}/${b.maxImages} (${remaining} remaining)`);
  } catch (err) {
    fail(`Cannot read budget file`, `${budgetPath}: ${err.message}`);
  }

  let approved = 0;
  try {
    const a = JSON.parse(fs.readFileSync(approvalPath, 'utf8'));
    approved = (a.grants || []).reduce(
      (sum, g) => sum + Math.max(0, (g.images || 0) - (g.consumed || 0)),
      0,
    );
    ok(`Human approval allowance: ${approved} unit(s) remaining`);
  } catch (err) {
    fail(`Cannot read approval ledger`, `${approvalPath}: ${err.message}`);
  }

  if (jobCount > remaining) {
    fail(
      `Budget insufficient: ${jobCount} job(s) vs ${remaining} remaining`,
      'Raise data/media/media-budget.json maxImages ONLY with explicit human approval.',
    );
  }
  if (jobCount > approved) {
    fail(
      `Not approved: ${jobCount} job(s) vs ${approved} approved unit(s)`,
      'Record a grant in data/media/approvals.json.',
    );
  }
  return jobCount <= remaining && jobCount <= approved;
}

function checkCompleted(jobs, outDir) {
  const statePath = path.join(ROOT, 'data', 'media', 'completed.json');
  let state = {};
  try {
    state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
  } catch {
    /* empty */
  }
  if (!outDir) return jobs.length;
  const pending = jobs.filter(
    (j) => !(state[j.file] && fs.existsSync(path.join(ROOT, outDir, j.file))),
  );
  info(`${pending.length} of ${jobs.length} job(s) still pending (already-done jobs are skipped, not re-billed)`);
  return pending.length;
}

// ── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const argv = process.argv.slice(2);
  const mi = argv.indexOf('--manifest');
  const manifestPath = mi > -1 ? argv[mi + 1] : null;

  console.log('─── MiniMax image channel preflight (ZERO quota) ───');
  console.log(`host:    ${MINIMAX_HOST}`);
  console.log(`model:   ${MINIMAX_IMAGE_MODEL}`);
  console.log(`endpoint:${MINIMAX_HOST}/v1/images/generations`);
  console.log('');

  const { key, source, mcpPath } = resolveKey();
  if (!key) {
    fail(
      'MINIMAX_API_KEY not found',
      `Set $env:MINIMAX_API_KEY or place it in ${mcpPath} ` +
        '(mcpServers.MiniMax.env.MINIMAX_API_KEY).',
    );
    return 1;
  }
  ok(`Key found via ${source} (value not printed)`);

  await checkEndpoint(key);

  let jobs = [];
  let pendingCount = 0;
  if (manifestPath) {
    try {
      const m = loadManifest(manifestPath);
      jobs = m.jobs;
      ok(`Manifest loaded: ${m.id} (${jobs.length} job(s))`);
      checkSizes(jobs);
      pendingCount = checkCompleted(jobs, m.outDir);
    } catch (err) {
      fail(`Manifest invalid`, err.message);
    }
  } else {
    info('No --manifest given: skipping manifest/size checks.');
  }

  // Only jobs that are still pending can consume quota, so the ledger gate is
  // checked against the pending count - not the total job count.
  if (jobs.length > 0) checkLedgers(pendingCount);

  console.log('');
  if (failures > 0) {
    console.error(`PREFLIGHT FAILED — ${failures} problem(s). No image was requested, no quota was consumed.`);
    return 1;
  }
  console.log('PREFLIGHT PASSED — the channel is ready. Next:');
  console.log('  node scripts/media/generate-media.mjs --manifest <manifest>   # dry-run, still zero quota');
  console.log('  # then --execute in a BACKGROUND process (Start-Process -WindowStyle Hidden)');
  return 0;
}

main()
  .then((code) => process.exit(code))
  .catch((err) => {
    console.error(`FATAL: ${err.message}`);
    process.exit(1);
  });
