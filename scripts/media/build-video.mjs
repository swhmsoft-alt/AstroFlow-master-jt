#!/usr/bin/env node

/**
 * ============================================================================
 * scripts/media/build-video.mjs
 *
 * Builds the hydrofoil on-water review loop video + its poster frame.
 *
 * WHY LOCAL TRANSCODE
 * -------------------
 * The source clip already exists on disk (720p, 10s, H.264, no audio). The
 * deliverable requires 1920x1080, <= 3 MB and a poster frame that is the
 * EXACT first frame of the final MP4. Re-encoding locally with ffmpeg:
 *   - costs ZERO API quota
 *   - guarantees poster == frame 0 (poster is extracted FROM the final file)
 *
 * OUTPUTS
 *   public/images/products/hydrofoil/hydrofoil-review-loop.mp4
 *   public/images/products/hydrofoil/hydrofoil-review-timeline-poster.webp
 *
 * USAGE
 *   node scripts/media/build-video.mjs --src <path-to-source.mp4> [--ffmpeg <path>]
 * ============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', '..');
const OUT_DIR = path.join(ROOT, 'public', 'images', 'products', 'hydrofoil');

const VIDEO_OUT = path.join(OUT_DIR, 'hydrofoil-review-loop.mp4');
const POSTER_OUT = path.join(OUT_DIR, 'hydrofoil-review-timeline-poster.webp');
const WORK_DIR = path.join(process.env.TEMP || ROOT, 'media-video');

const TARGET_W = 1920;
const TARGET_H = 1080;
const MAX_BYTES = 3 * 1024 * 1024; // 3 MB hard ceiling (first-paint budget)
const POSTER_W = 1600;
const POSTER_H = 900;
const WEBP_QUALITY = 82;

/**
 * Colour grade applied IDENTICALLY to the video and to the poster, so the
 * poster remains the exact first frame of the final MP4 (no visual seam on
 * first paint). The brief asks for a darker navy/teal grade with headroom for
 * text in the upper area, because the clip sits on a dark page section.
 *
 * - contrast 1.06 / brightness -0.06 : deepen the midtones
 * - saturation 1.12                : push the water toward teal
 * - colorbalance bs +0.07, rs -0.03 : shift the balance toward navy
 */
const GRADE = 'eq=contrast=1.06:brightness=-0.06:saturation=1.12,colorbalance=rs=-0.03:gs=-0.01:bs=0.07';

/**
 * The source clip is 5.64 s. The brief asks for an 8-15 s loop. A forward +
 * reversed concat produces a seamless ping-pong loop of ~11.3 s: the video
 * returns to its first frame, so `loop` playback has no visible jump cut.
 */
const PINGPONG = '[0:v]split[v1][v2];[v1]reverse[rv];[v2][rv]concat=n=2:v=1:a=0[vout]';

function parseArgs(argv) {
  const get = (flag) => {
    const i = argv.indexOf(flag);
    return i > -1 ? argv[i + 1] : undefined;
  };
  return {
    src: get('--src'),
    ffmpeg: get('--ffmpeg'),
    crfStart: Number(get('--crf') || 30),
  };
}

function run(cmd, args, label) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1024 * 1024 * 64 });
  if (r.status !== 0) {
    throw new Error(
      `${label} failed (exit ${r.status})\n${(r.stderr || '').slice(-2000)}`,
    );
  }
  return r;
}

function findFfmpeg(explicit) {
  if (explicit && fs.existsSync(explicit)) return explicit;
  const candidates = [
    path.join(process.env.TEMP || '', 'ffbin.exe'),
    path.join(process.env.TEMP || '', 'ffm', 'node_modules', 'ffmpeg-static', 'ffmpeg.exe'),
  ];
  for (const c of candidates) if (fs.existsSync(c)) return c;
  const r = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' });
  if (r.status === 0) return 'ffmpeg';
  throw new Error(
    'ffmpeg not found. Pass --ffmpeg <path> or install ffmpeg-static.',
  );
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.src || !fs.existsSync(args.src)) {
    throw new Error(`--src <mp4> is required (got: ${args.src})`);
  }
  const ff = findFfmpeg(args.ffmpeg);
  console.log(`ffmpeg : ${ff}`);
  console.log(`source : ${args.src} (${fs.statSync(args.src).size} bytes)`);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(WORK_DIR, { recursive: true });

  // ── Step 1: transcode ───────────────────────────────────────────────────
  // Scale to 1920x1080, strip audio (-an), H.264 baseline-compatible,
  // yuv420p for browser playback, faststart for progressive streaming.
  // CRF is escalated until the file fits under 3 MB.
  let crf = args.crfStart;
  let size = Infinity;
  const attempt = path.join(WORK_DIR, 'attempt.mp4');

  while (crf <= 40) {
    run(
      ff,
      [
        '-hide_banner', '-y',
        '-i', args.src,
        '-an',
        '-filter_complex',
        `${PINGPONG};[vout]scale=${TARGET_W}:${TARGET_H}:flags=lanczos,${GRADE},format=yuv420p[fin]`,
        '-map', '[fin]',
        '-c:v', 'libx264',
        '-profile:v', 'high',
        '-level', '4.0',
        '-preset', 'slow',
        '-crf', String(crf),
        '-g', '60',
        '-movflags', '+faststart',
        attempt,
      ],
      `transcode crf=${crf}`,
    );
    size = fs.statSync(attempt).size;
    console.log(`  crf=${crf} -> ${(size / 1048576).toFixed(2)} MB`);
    if (size <= MAX_BYTES) break;
    crf += 2;
  }

  if (size > MAX_BYTES) {
    throw new Error(
      `Could not reach <=3 MB (best ${(size / 1048576).toFixed(2)} MB at crf=${crf})`,
    );
  }

  fs.copyFileSync(attempt, VIDEO_OUT);
  console.log(`video  : ${path.relative(ROOT, VIDEO_OUT)} (${(size / 1048576).toFixed(2)} MB)`);

  // ── Step 2: poster = EXACT first frame of the final MP4 ────────────────
  const frame = path.join(WORK_DIR, 'frame0.png');
  run(ff, ['-hide_banner', '-y', '-i', VIDEO_OUT, '-frames:v', '1', frame], 'extract frame 0');
  await sharp(frame)
    .resize(POSTER_W, POSTER_H, { fit: 'cover', position: 'centre' })
    .webp({ quality: WEBP_QUALITY })
    .toFile(POSTER_OUT);
  console.log(
    `poster : ${path.relative(ROOT, POSTER_OUT)} (${fs.statSync(POSTER_OUT).size} bytes, ${POSTER_W}x${POSTER_H})`,
  );

  // ── Step 3: report ──────────────────────────────────────────────────────
  const probe = spawnSync(ff, ['-hide_banner', '-i', VIDEO_OUT], { encoding: 'utf8' });
  console.log('--- probe ---');
  console.log((probe.stderr || '').split('\n').filter((l) => /Duration|Stream/.test(l)).join('\n'));
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(`FATAL: ${err.message}`);
    process.exit(1);
  });
