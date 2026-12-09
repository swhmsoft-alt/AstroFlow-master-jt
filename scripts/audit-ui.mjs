#!/usr/bin/env node
/**
 * scripts/audit-ui.mjs
 *
 * 独立客观 UI 指标采集脚本（手动抽检工具）
 *
 * 目标：在几秒内算出可复现的 DOM / 布局客观指标，交给 Cline 按
 *       .clinerules/ui-audit.md 打分并输出 P0 / P1 修复清单。
 *
 * 用法：
 *   node scripts/audit-ui.mjs dist/parts/titanium-pem-electrolyzer-parts/index.html
 *   node scripts/audit-ui.mjs http://127.0.0.1:4321/parts/titanium-pem-electrolyzer-parts/
 *   node scripts/audit-ui.mjs dist/index.html --out .tmp/ui-audit/custom.json
 *   node scripts/audit-ui.mjs dist/index.html --static
 *
 * 输出：
 *   .tmp/ui-audit/report.json          本次报告
 *   .tmp/ui-audit/latest-report.json    同上（固定名，便于规则文件引用）
 *   .tmp/ui-audit/<slug>-desktop-1440x900.png / <slug>-mobile-390x844.png（仅浏览器模式）
 *
 * 重要约束：
 *   - 本脚本绝不接入 npm run build / CI；失败只影响本次手工抽检。
 *   - 零硬依赖：playwright 缺失时自动降级为静态 HTML 指标模式，
 *     视口类指标显式输出 null 并在 metricAvailability 注明原因，
 *     避免把「缺依赖」误读成「指标为 0」。
 */

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, '.tmp', 'ui-audit');
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

function usage() {
  console.log([
    '用法: node scripts/audit-ui.mjs <目标> [选项]',
    '',
    '目标: 本地已构建 HTML 文件路径，或本地预览 URL',
    '选项:',
    '  --out <file>   报告输出路径（默认 .tmp/ui-audit/report.json）',
    '  --static       强制静态指标模式（不尝试加载 playwright）',
    '  --no-screens   不生成截图（仅浏览器模式有效）',
    '',
    '示例:',
    '  node scripts/audit-ui.mjs dist/parts/titanium-pem-electrolyzer-parts/index.html',
  ].join('\n'));
}

function parseArgs(argv) {
  const out = { target: null, outFile: null, staticOnly: false, screenshots: true };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out') { out.outFile = argv[i + 1] ?? null; i++; continue; }
    if (a.startsWith('--out=')) { out.outFile = a.slice(6); continue; }
    if (a === '--static') { out.staticOnly = true; continue; }
    if (a === '--no-screens' || a === '--no-screenshots') { out.screenshots = false; continue; }
    if (a === '--help' || a === '-h') { usage(); process.exit(0); }
    if (!out.target && !a.startsWith('-')) out.target = a;
  }
  return out;
}

/** 目标解析：URL 或本地已构建 HTML 文件。 */
function resolveTarget(input) {
  if (!input) {
    console.error('请传入目标 HTML 文件路径或本地 URL，例如：node scripts/audit-ui.mjs dist/index.html');
    process.exit(1);
  }
  if (/^https?:\/\//i.test(input)) {
    return { kind: 'url', input, url: input, htmlPath: null, diskRoot: null, urlPath: '/' };
  }
  const abs = path.resolve(process.cwd(), input);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
    console.error(`找不到文件：${abs}`);
    process.exit(1);
  }
  // 站点根：向上找最近的 dist 目录，使 /images /_astro 等根相对资源可被解析
  let root = path.dirname(abs);
  let dir = path.dirname(abs);
  while (dir && dir !== path.dirname(dir)) {
    if (path.basename(dir) === 'dist') { root = dir; break; }
    dir = path.dirname(dir);
  }
  const rel = path.relative(root, abs).split(path.sep).join('/');
  return { kind: 'file', input, abs, htmlPath: abs, diskRoot: root, urlPath: '/' + rel };
}

/** 零依赖静态服务器：让本地 HTML 以 http:// 打开，根相对资源才能真正加载。 */
function startStaticServer(rootDir) {
  const MIME = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
    '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif',
    '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
    '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  };
  const server = http.createServer((req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    } catch {
      res.writeHead(400).end('bad request');
      return;
    }
    let rel = pathname.replace(/^\/+/, '');
    if (rel === '' || rel.endsWith('/')) rel += 'index.html';
    const filePath = path.resolve(rootDir, rel);
    if (filePath !== rootDir && !filePath.startsWith(rootDir + path.sep)) {
      res.writeHead(403).end('forbidden');
      return;
    }
    fs.readFile(filePath, (err, buf) => {
      if (err) { res.writeHead(404, { 'content-type': 'text/plain' }).end('not found'); return; }
      res.writeHead(200, { 'content-type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
      res.end(buf);
    });
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

// ── 静态 HTML 解析工具（零依赖） ─────────────────────────────────────
const ENTITIES = {
  '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"',
  '&#39;': "'", '&apos;': "'", '&mdash;': '—', '&ndash;': '–',
  '&hellip;': '…', '&times;': '×', '&middot;': '·',
};

function decodeEntities(s) {
  return s.replace(/&[#a-z0-9]+;/gi, (m) => {
    const key = m.toLowerCase();
    if (ENTITIES[key]) return ENTITIES[key];
    const dec = /^&#(\d+);$/.exec(m);
    if (dec) return String.fromCodePoint(Number(dec[1]));
    const hex = /^&#x([0-9a-f]+);$/i.exec(m);
    if (hex) return String.fromCodePoint(parseInt(hex[1], 16));
    return m;
  });
}

function stripTags(html) {
  return decodeEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  ).replace(/\s+/g, ' ').trim();
}

/** 中英混排长度分：中文按字数，英文按词数，取主导文种。 */
function lengthScore(text) {
  const cjk = (text.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
  const latin = text.split(/\s+/).filter(Boolean).length;
  return cjk > latin ? cjk : latin;
}

function tagNameOf(raw) {
  const m = /^<\/?\s*([a-zA-Z][a-zA-Z0-9-]*)/.exec(raw);
  return m ? m[1].toLowerCase() : '';
}

function parseAttrs(tagText) {
  const attrs = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:'([^']*)'|"([^"]*)"|([^\s"'=<>`]+)))?/g;
  let m;
  while ((m = re.exec(tagText))) {
    attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  }
  return attrs;
}

/** 成对标签区间（含 inner）。 */
function findPairs(html, tag) {
  const re = new RegExp('<' + tag + '\\b[^>]*>([\\s\\S]*?)<\\/' + tag + '>', 'gi');
  const out = [];
  let m;
  while ((m = re.exec(html))) {
    out.push({ start: m.index, end: m.index + m[0].length, inner: m[1], raw: m[0] });
  }
  return out;
}

/** 自闭合/void 标签位置。 */
function findSelfClosing(html, tag) {
  const re = new RegExp('<' + tag + '\\b[^>]*>', 'gi');
  const out = [];
  let m;
  while ((m = re.exec(html))) {
    out.push({ start: m.index, end: m.index + m[0].length, raw: m[0], attrs: parseAttrs(m[0]) });
  }
  return out;
}

/**
 * 容器元素区间（正确处理嵌套与自闭合标签）。
 * 用途：结构化判定 Hero —— SubpageHero 渲染的 <section> 不带 hero 类名，
 * 只能靠「包含 h1 的祖先 section/header」定位，否则 Hero 背景图会被误计为正文配图。
 */
function findContainerRanges(html) {
  const VOID = new Set(['img','br','hr','input','meta','link','source','path','circle','rect','line','polyline','polygon','ellipse','use','stop','area','base','col','embed','track','wbr']);
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*?)(\/?)>/g;
  const stack = [];
  const ranges = [];
  let m;
  while ((m = re.exec(html))) {
    const closing = m[1] === '/';
    const tag = m[2].toLowerCase();
    const selfClosing = m[4] === '/' || VOID.has(tag);
    if (closing) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tag === tag) {
          const open = stack[i];
          stack.length = i;
          ranges.push({ tag, start: open.start, end: m.index + m[0].length, attrs: open.attrs });
          break;
        }
      }
    } else if (!selfClosing) {
      stack.push({ tag, start: m.index, attrs: parseAttrs(m[0]) });
    }
  }
  return ranges;
}

/**
 * Hero 区间（结构优先，类名兜底）：
 *  1) 包含 h1 的最外层祖先 <section> / <header> = Hero 容器
 *  2) class 含 hero 的容器
 *  3) <header> 语义区
 * 命中后，其内部背景图不再计入「正文有效配图」。
 */
function findHeroRanges(html) {
  const ranges = [];
  const containers = findContainerRanges(html);
  const h1m = /<h1\b[^>]*>/i.exec(html);
  if (h1m) {
    const idx = h1m.index;
    const ancestors = containers
      .filter((c) => idx > c.start && idx < c.end)
      .sort((a, b) => a.start - b.start);
    const sectionLike = ancestors.filter((c) => c.tag === 'section' || c.tag === 'header');
    if (sectionLike.length) {
      const outer = sectionLike[0];
      ranges.push({ start: outer.start, end: outer.end, reason: 'h1-section' });
    } else if (ancestors.length) {
      const inner = ancestors[ancestors.length - 1];
      ranges.push({ start: inner.start, end: inner.end, reason: 'h1-container' });
    }
  }
  for (const c of containers) {
    if (String(c.attrs.class || '').toLowerCase().includes('hero')) {
      ranges.push({ start: c.start, end: c.end, reason: 'class-hero' });
    }
    if (c.tag === 'header') ranges.push({ start: c.start, end: c.end, reason: 'header-tag' });
  }
  return ranges;
}

/** 未展开的 <details> 区间（内容默认不可见，不应计入可见文本指标）。 */
function findCollapsedDetailsRanges(html) {
  const out = [];
  const re = /<details\b[^>]*>[\s\S]*?<\/details>/gi;
  let m;
  while ((m = re.exec(html))) {
    const openTag = /^<details\b[^>]*>/i.exec(m[0]);
    const isOpen = /\sopen(\s|=|>)/i.test(openTag ? openTag[0] : '');
    if (!isOpen) out.push({ start: m.index, end: m.index + m[0].length });
  }
  return out;
}

/** [data-audit-body] 手动标记的正文区。 */
function findAuditBodyBlocks(html) {
  const out = [];
  const re = /<div\b[^>]*data-audit-body[^>]*>/gi;
  let m;
  while ((m = re.exec(html))) {
    const innerStart = m.index + m[0].length;
    const close = html.toLowerCase().indexOf('</div>', innerStart);
    const end = close > 0 ? close + 6 : html.length;
    out.push({ start: m.index, end, inner: html.slice(innerStart, end) });
  }
  return out;
}

/**
 * 静态指标：只依赖 HTML 源码 + 磁盘文件可达性，不依赖浏览器。
 * 视口相关指标（溢出 / 首屏 CTA / 热区）在静态模式下为 null。
 */
function analyzeHtmlStatic(html, opts) {
  const { diskRoot, htmlPath } = opts;

  const mainBlocks = findPairs(html, 'main');
  const articleBlocks = findPairs(html, 'article');
  const auditBlocks = findAuditBodyBlocks(html);
  let bodyBlocks = mainBlocks.length ? mainBlocks : articleBlocks.length ? articleBlocks : [];
  let bodyRegionSource = mainBlocks.length ? 'main' : articleBlocks.length ? 'article' : 'none';
  if (auditBlocks.length) {
    bodyBlocks = bodyBlocks.concat(auditBlocks);
    bodyRegionSource += '+data-audit-body';
  }
  if (!bodyBlocks.length) {
    bodyBlocks = [{ start: 0, end: html.length, inner: html }];
    bodyRegionSource = 'body(fallback)';
  }

  const inBody = (idx) => bodyBlocks.some((b) => idx >= b.start && idx <= b.end);
  const headerBlocks = findPairs(html, 'header');
  const heroRanges = findHeroRanges(html);
  const inHero = (idx, attrs) => {
    if (headerBlocks.some((b) => idx >= b.start && idx <= b.end)) return true;
    if (heroRanges.some((r) => idx >= r.start && idx <= r.end)) return true;
    if (String(attrs.class || '').toLowerCase().includes('hero')) return true;
    return false;
  };

  // 图片：区分正文图 / Hero 图 / 全站通用图
  const imageRows = findSelfClosing(html, 'img').map((im) => {
    const src = im.attrs.src || im.attrs['data-src'] || '';
    let fileExists = null;
    if (diskRoot && htmlPath && src && !/^(data:|https?:|\/\/)/i.test(src)) {
      const clean = src.split('#')[0].split('?')[0];
      const p = clean.startsWith('/')
        ? path.join(diskRoot, clean)
        : path.resolve(path.dirname(htmlPath), clean);
      fileExists = fs.existsSync(p);
    }
    return {
      src: src.slice(0, 140),
      alt: (im.attrs.alt || '').trim(),
      loading: im.attrs.loading || '',
      hasDimensions: Boolean(im.attrs.width && im.attrs.height),
      inBody: inBody(im.start),
      inHero: inHero(im.start, im.attrs),
      fileExists,
    };
  });
  const bodyImages = imageRows.filter((r) => r.inBody && !r.inHero);
  const brokenImages = imageRows.filter((r) => r.fileExists === false);

  // CSS 背景图（同样是「视觉块」，不计入 <img> 时会漏判正文配图为 0）
  const styleBlockRanges = findPairs(html, 'style');
  const bgRe = /background(?:-image)?\s*:\s*[^;{}"']*url\(\s*(['"]?)([^)'"]+)\1\s*\)/gi;
  const bgRows = [];
  let bm;
  while ((bm = bgRe.exec(html))) {
    const url = bm[2].trim();
    const inStyleBlock = styleBlockRanges.some((b) => bm.index >= b.start && bm.index <= b.end);
    let fileExists = null;
    if (diskRoot && htmlPath && url && !/^(data:|https?:|\/\/)/i.test(url)) {
      const clean = url.split('#')[0].split('?')[0];
      const p = clean.startsWith('/')
        ? path.join(diskRoot, clean)
        : path.resolve(path.dirname(htmlPath), clean);
      fileExists = fs.existsSync(p);
    }
    bgRows.push({
      url: url.slice(0, 140),
      inline: !inStyleBlock,
      inBody: inBody(bm.index),
      inHero: inHero(bm.index, {}),
      fileExists,
    });
  }
  const bodyBackgrounds = bgRows.filter((r) => r.inBody && !r.inHero);

  // 段落 / 纯文本墙（折叠的 <details> 默认不可见 → 不计入可见文本指标）
  const bodyInner = bodyBlocks.map((b) => b.inner).join('\n');
  const collapsed = findCollapsedDetailsRanges(bodyInner);
  const isCollapsed = (idx) => collapsed.some((r) => idx >= r.start && idx <= r.end);
  const paras = [];
  const pre = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let pm;
  let collapsedParagraphs = 0;
  while ((pm = pre.exec(bodyInner))) {
    const text = stripTags(pm[1]);
    if (!text) continue;
    if (isCollapsed(pm.index)) {
      collapsedParagraphs += 1;
      continue;
    }
    paras.push({ lengthScore: lengthScore(text), preview: text.slice(0, 120) });
  }
  const tokens = [];
  const tre = /<(p|img|table|figure|ul|ol|video|iframe|h2|h3|blockquote)\b[^>]*>/gi;
  let tm;
  while ((tm = tre.exec(bodyInner))) tokens.push({ tag: tm[1].toLowerCase(), index: tm.index });
  const runs = [];
  let run = { paragraphs: 0, words: 0, maxParagraph: 0, heading: null, preview: null };
  let lastHeading = null;
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].tag === 'h2' || tokens[i].tag === 'h3') {
      const closeIdx = bodyInner.indexOf('</' + tokens[i].tag, tokens[i].index);
      lastHeading = stripTags(
        bodyInner.slice(tokens[i].index, closeIdx > 0 ? closeIdx : tokens[i].index + 160),
      ).slice(0, 80);
    }
    if (tokens[i].tag !== 'p') {
      if (run.paragraphs) runs.push(run);
      run = { paragraphs: 0, words: 0, maxParagraph: 0, heading: null, preview: null };
      continue;
    }
    if (isCollapsed(tokens[i].index)) continue;
    if (run.paragraphs === 0) run.heading = lastHeading;
    const nextIdx = i + 1 < tokens.length ? tokens[i + 1].index : bodyInner.length;
    const slice = bodyInner.slice(tokens[i].index, nextIdx);
    const score = lengthScore(stripTags(slice));
    run.paragraphs += 1;
    run.words += score;
    run.maxParagraph = Math.max(run.maxParagraph, score);
    if (!run.preview) run.preview = stripTags(slice).slice(0, 100);
  }
  if (run.paragraphs) runs.push(run);

  // 标题层级
  const headings = [];
  const hre = /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  let hm;
  while ((hm = hre.exec(bodyInner))) {
    headings.push({ level: Number(hm[1]), text: stripTags(hm[2]).slice(0, 100) });
  }
  let headingSkips = 0;
  let prevLevel = 0;
  for (const h of headings) {
    if (prevLevel && h.level > prevLevel + 1) headingSkips += 1;
    prevLevel = h.level;
  }

  const tables = findPairs(bodyInner, 'table');
  const videos = findSelfClosing(bodyInner, 'video');
  const iframes = findSelfClosing(bodyInner, 'iframe');
  const anchors = findSelfClosing(bodyInner, 'a');
  const buttons = findSelfClosing(bodyInner, 'button');
  const interactive = anchors.concat(buttons);
  const inlineStyledCta = interactive.filter(
    (el) => /style\s*=/i.test(el.raw) && /background|color/i.test(el.raw),
  ).length;

  return {
    mode: 'static',
    viewportMetricsAvailable: false,
    bodyRegionSource,
    bodyTextLengthScore: lengthScore(stripTags(bodyInner)),
    h1Count: headings.filter((h) => h.level === 1).length,
    h1Text: headings.find((h) => h.level === 1)?.text ?? null,
    h2Count: headings.filter((h) => h.level === 2).length,
    h3Count: headings.filter((h) => h.level === 3).length,
    headingSkips,
    headings: headings.slice(0, 40),
    totalImgs: imageRows.length,
    bodyImgsCount: bodyImages.length,
    bodyImgsLoadedCount: null,
    bodyImgsPresentOnDisk: diskRoot ? bodyImages.filter((r) => r.fileExists === true).length : null,
    bodyBackgroundImages: bodyBackgrounds.length,
    bodyBackgroundImagesPresent:
      diskRoot ? bodyBackgrounds.filter((r) => r.fileExists === true).length : null,
    stylesheetBackgroundImages: bgRows.filter((r) => !r.inline).length,
    bodyVisualAssetCount: bodyImages.length + bodyBackgrounds.length,
    backgroundImageRows: bgRows.slice(0, 12),
    svgCount: findSelfClosing(html, 'svg').length,
    brokenImgsCount: diskRoot ? brokenImages.length : null,
    brokenImgsSample: brokenImages.slice(0, 5),
    missingAltCount: bodyImages.filter((r) => !r.alt).length,
    lazyLoadingCount: bodyImages.filter((r) => r.loading === 'lazy').length,
    imagesWithDimensions: bodyImages.filter((r) => r.hasDimensions).length,
    bodyImages,
    tablesCount: tables.length,
    tablesWithCaption: (bodyInner.match(/<caption\b/gi) || []).length,
    thWithScope: (bodyInner.match(/<th\b[^>]*\bscope\s*=/gi) || []).length,
    paragraphsCount: paras.length,
    collapsedParagraphs,
    maxParagraphLength: paras.reduce((m, p) => Math.max(m, p.lengthScore), 0),
    longParagraphsCount: paras.filter((p) => p.lengthScore > 180).length,
    longParagraphsSample: paras.filter((p) => p.lengthScore > 180).slice(0, 5),
    textWallRuns: runs.filter((r) => r.words >= 250 || r.maxParagraph >= 250),
    maxTextRunWords: runs.reduce((m, r) => Math.max(m, r.words), 0),
    videosCount: videos.length,
    iframesCount: iframes.length,
    videos: videos.map((v) => ({
      tag: 'video',
      poster: Boolean(v.attrs.poster),
      autoplay: /autoplay/i.test(v.raw),
      muted: /\bmuted\b/i.test(v.raw),
      src: (v.attrs.src || v.attrs['data-src'] || '').slice(0, 120),
    })),
    iframes: iframes.map((f) => ({
      tag: 'iframe',
      src: (f.attrs.src || '').slice(0, 140),
      title: (f.attrs.title || '').slice(0, 80),
    })),
    interactiveCount: interactive.length,
    anchorCount: anchors.length,
    buttonCount: buttons.length,
    inlineStyledCtaCount: inlineStyledCta,
    hardcodedColorAttrCount: (html.match(/style\s*=\s*[\x22\x27][^\x22\x27]*(?:#[0-9a-f]{3,8}|rgba?\()/gi) || []).length,
    focusVisibleRulePresent: /:focus-visible/i.test(html),
  };
}

// ── 浏览器模式（playwright 可选依赖） ────────────────────────────────
async function loadPlaywright() {
  for (const pkg of ['playwright', 'playwright-core']) {
    try {
      const mod = await import(pkg);
      const chromium = mod.chromium ?? mod.default?.chromium;
      if (chromium) return chromium;
    } catch {
      /* 尝试下一个候选包 */
    }
  }
  return null;
}

/**
 * 启动通道候选。
 *
 * 优先使用 playwright 自带的 chromium（`npx playwright install chromium`）。
 * 当自带二进制缺失或下载受阻时，回退到本机已安装的 Chrome / Edge
 * （`channel: 'chrome'` / `'msedge'`），避免为一次审计卡在 200 MB 下载上。
 */
const LAUNCH_CANDIDATES = [
  { label: 'playwright-chromium', opts: {} },
  { label: 'system-chrome', opts: { channel: 'chrome' } },
  { label: 'system-edge', opts: { channel: 'msedge' } },
];

async function launchBrowser(chromium) {
  const failures = [];
  for (const candidate of LAUNCH_CANDIDATES) {
    try {
      const browser = await chromium.launch({ headless: true, ...candidate.opts });
      return { browser, label: candidate.label, failures };
    } catch (err) {
      failures.push(`${candidate.label}: ${String(err?.message || err).split('\n')[0].slice(0, 120)}`);
    }
  }
  return { browser: null, label: null, failures };
}

function slugify(input) {
  return String(input)
    .replace(/^https?:\/\//i, '')
    .replace(/[^\w一-龥-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60) || 'page';
}

async function inspectViewport(page, vp, outDir, slug, tag, takeShot) {
  await page.setViewportSize(vp);
  await page.waitForTimeout(300);

  // 滚动全页触发懒加载图片，再回到顶部。
  // 否则 loading="lazy" 的正文图 naturalWidth 恒为 0，会被误判为「破图」。
  try {
    await page.evaluate(async () => {
      const step = Math.max(400, window.innerHeight);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 200));
    });
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
  } catch {
    /* 滚动失败不阻断审计 */
  }

  let screenshot = null;
  if (takeShot) {
    const shotPath = path.join(outDir, `${slug}-${tag}-${vp.width}x${vp.height}.png`);
    try {
      await page.screenshot({ path: shotPath, fullPage: false });
      screenshot = path.relative(ROOT, shotPath).split(path.sep).join('/');
    } catch {
      screenshot = null;
    }
  }

  const metrics = await page.evaluate((foldHeight) => {
    const docEl = document.documentElement;
    const body = document.body;
    const scrollWidth = docEl.scrollWidth;
    const clientWidth = docEl.clientWidth;
    const scrollHeight = body.scrollHeight;
    const overflowX = Math.max(0, scrollWidth - clientWidth);

    const h1 = document.querySelector('h1');
    const h1Rect = h1 ? h1.getBoundingClientRect() : null;
    // Hero 容器 = h1 所在的最外层 section/header（类名启发式会漏判 SubpageHero）
    const heroEl = h1 ? h1.closest('section') || h1.closest('header') : null;
    const headings = Array.from(document.querySelectorAll('h1, h2, h3'));

    const isVisible = (el) => {
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0;
    };
    const interactives = Array.from(
      document.querySelectorAll('a, button, [role="button"], input[type="submit"]'),
    );
    const aboveFoldCtas = interactives.filter(
      (el) => isVisible(el) && el.getBoundingClientRect().top < foldHeight,
    ).length;
    const aboveFoldPrimaryCtas = interactives.filter((el) => {
      if (!isVisible(el)) return false;
      if (el.getBoundingClientRect().top >= foldHeight) return false;
      return /btn|cta|button/i.test(String(el.className || ''));
    }).length;

    const allSmallTargets = interactives
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 40),
          height: Math.round(r.height),
          width: Math.round(r.width),
          href: (el.getAttribute('href') || '').slice(0, 80),
          visible: isVisible(el),
        };
      })
      .filter((x) => x.visible && x.height > 0 && x.height < 40);
    // 样本截断为 20 条，但计数必须是真实总数（否则「20」是上限而非实际值）
    const smallTargets = allSmallTargets.slice(0, 20);

    const imgs = Array.from(document.querySelectorAll('img')).map((img) => {
      const r = img.getBoundingClientRect();
      const inArticleOrMain = Boolean(img.closest('main, article, [data-audit-body]'));
      const inHero =
        Boolean(heroEl && heroEl.contains(img)) ||
        Boolean(img.closest('header, [class*="hero" i]'));
      return {
        src: (img.currentSrc || img.getAttribute('src') || '').slice(0, 140),
        alt: (img.getAttribute('alt') || '').trim(),
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        renderedWidth: Math.round(r.width),
        renderedHeight: Math.round(r.height),
        loading: img.getAttribute('loading') || '',
        hasDimensions: Boolean(img.getAttribute('width') && img.getAttribute('height')),
        inArticleOrMain,
        inHero,
      };
    });

    const brokenImgs = imgs.filter((i) => i.renderedWidth > 0 && i.naturalWidth === 0);
    const bodyImgsLoaded = imgs.filter((i) => i.inArticleOrMain && !i.inHero && i.naturalWidth > 0);
    const missingAltImgs = imgs.filter((i) => i.renderedWidth > 0 && i.naturalWidth > 0 && !i.alt);

    const scope = document.querySelector('main, article, [data-audit-body]') || body;
    const scoreText = (txt) => {
      const words = txt.split(/\s+/).filter(Boolean).length;
      const cjk = (txt.match(/[一-鿿]/g) || []).length;
      return words > 5 ? words : cjk;
    };
    const paras = Array.from(scope.querySelectorAll('p')).filter((p) => {
      const s = getComputedStyle(p);
      return s.display !== 'none' && s.visibility !== 'hidden' && p.getBoundingClientRect().height > 0;
    });
    const scored = paras.map((p) => {
      const txt = (p.innerText || '').trim();
      return { lengthScore: scoreText(txt), preview: txt.slice(0, 120) };
    });

    const blocks = Array.from(
      scope.querySelectorAll('p, img, table, figure, ul, ol, video, iframe, h2, h3'),
    );
    const runs = [];
    let run = { paragraphs: 0, words: 0, maxParagraph: 0 };
    for (const el of blocks) {
      if (el.tagName.toLowerCase() === 'p') {
        const score = scoreText((el.innerText || '').trim());
        run.paragraphs += 1;
        run.words += score;
        run.maxParagraph = Math.max(run.maxParagraph, score);
      } else {
        if (run.paragraphs) runs.push(run);
        run = { paragraphs: 0, words: 0, maxParagraph: 0 };
      }
    }
    if (run.paragraphs) runs.push(run);

    const videos = Array.from(document.querySelectorAll('video, iframe')).map((el) => {
      const r = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        width: Math.round(r.width),
        height: Math.round(r.height),
        poster: el.tagName === 'VIDEO' ? Boolean(el.getAttribute('poster')) : null,
        muted: el.tagName === 'VIDEO' ? el.muted || el.hasAttribute('muted') : null,
        autoplay: el.tagName === 'VIDEO' ? el.hasAttribute('autoplay') : null,
      };
    });

    const inlineStyledCta = Array.from(
      document.querySelectorAll('main a[style], main button[style], article a[style], article button[style]'),
    ).filter((el) => /background|color/i.test(el.getAttribute('style') || '')).length;

    // 计算样式里的背景图（class 命中的视觉块，静态解析抓不到）
    const bgEls = Array.from(scope.querySelectorAll('*')).filter((el) => {
      const bi = getComputedStyle(el).backgroundImage;
      return Boolean(bi) && bi !== 'none' && /url\(/i.test(bi);
    });
    const bodyBackgroundImages = bgEls.filter(
      (el) => !el.closest('header, [class*="hero" i]'),
    ).length;

    return {
      overflowX,
      scrollWidth,
      clientWidth,
      scrollHeight,
      screensApprox: Number((scrollHeight / foldHeight).toFixed(1)),
      h1Text: h1 ? (h1.innerText || '').trim().slice(0, 120) : null,
      h1Top: h1Rect ? Math.round(h1Rect.top) : null,
      h1Count: headings.filter((h) => h.tagName === 'H1').length,
      h2Count: headings.filter((h) => h.tagName === 'H2').length,
      h3Count: headings.filter((h) => h.tagName === 'H3').length,
      aboveFoldCtas,
      aboveFoldPrimaryCtas,
      smallTargetsCount: allSmallTargets.length,
      smallTargetsSample: smallTargets.slice(0, 8),
      totalImgs: imgs.length,
      brokenImgsCount: brokenImgs.length,
      brokenImgsSample: brokenImgs.slice(0, 5),
      bodyImgsLoadedCount: bodyImgsLoaded.length,
      bodyBackgroundImages,
      svgCount: document.querySelectorAll('svg').length,
      missingAltCount: missingAltImgs.length,
      lazyLoadingCount: imgs.filter((i) => i.loading === 'lazy').length,
      imagesWithDimensions: imgs.filter((i) => i.hasDimensions).length,
      tablesCount: document.querySelectorAll('table').length,
      paragraphsCount: scored.length,
      maxParagraphLength: scored.reduce((m, x) => Math.max(m, x.lengthScore), 0),
      longParagraphsCount: scored.filter((x) => x.lengthScore > 180).length,
      longParagraphsSample: scored.filter((x) => x.lengthScore > 180).slice(0, 5),
      textWallRuns: runs.filter((r) => r.words >= 250 || r.maxParagraph >= 250),
      maxTextRunWords: runs.reduce((m, r) => Math.max(m, r.words), 0),
      videosCount: videos.length,
      videos,
      inlineStyledCtaCount: inlineStyledCta,
    };
  }, vp.height);

  return { ...metrics, screenshot };
}

// ── 主流程 ─────────────────────────────────────────────────────────
const BROWSER_ONLY_METRICS = {
  overflowX: '横向溢出像素',
  scrollWidth: '文档宽度',
  clientWidth: '视口宽度',
  scrollHeight: '文档高度',
  screensApprox: '页面屏数',
  aboveFoldCtas: '首屏可交互元素数',
  aboveFoldPrimaryCtas: '首屏主 CTA 数',
  smallTargetsCount: '小于 40px 的热区数',
  smallTargetsSample: '小热区样本',
  bodyImgsLoadedCount: '正文有效配图数（已加载）',
};

function buildAvailability(hasBrowser, hasStatic) {
  const out = {};
  for (const [key, desc] of Object.entries(BROWSER_ONLY_METRICS)) {
    out[key] = hasBrowser ? 'available' : `unavailable: 需 playwright 浏览器模式（${desc}）`;
  }
  out.staticMetrics = hasStatic ? 'available' : 'unavailable: 未能读取 HTML 源码';
  return out;
}

function fmt(v) {
  return v === null || v === undefined ? 'n/a' : String(v);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const target = resolveTarget(args.target);
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const notes = [];
  let html = null;
  if (target.kind === 'file') {
    html = fs.readFileSync(target.htmlPath, 'utf8');
  } else {
    try {
      const res = await fetch(target.url);
      html = await res.text();
    } catch (err) {
      notes.push('静态模式抓取 URL 源码失败：' + err.message);
    }
  }

  let staticMetrics = null;
  if (html) {
    staticMetrics = analyzeHtmlStatic(html, { diskRoot: target.diskRoot, htmlPath: target.htmlPath });
  }

  let chromium = null;
  if (!args.staticOnly) chromium = await loadPlaywright();
  if (!chromium) {
    notes.push('playwright 不可用 → 已降级为静态指标模式；视口类指标为 null，不可当作 0 使用。');
  }

  let desktop = null;
  let mobile = null;
  let browserUrl = target.url;
  if (chromium) {
    let server = null;
    if (target.kind === 'file') {
      server = await startStaticServer(target.diskRoot);
      browserUrl = 'http://127.0.0.1:' + server.port + target.urlPath;
      notes.push('本地文件经内置零依赖静态服务器提供：' + browserUrl);
    }
    const launched = await launchBrowser(chromium);
    if (!launched.browser) {
      notes.push('浏览器启动失败（全部通道均不可用）：' + launched.failures.join(' | '));
      chromium = null;
    } else {
      if (launched.label !== 'playwright-chromium') {
        notes.push(`playwright 自带 chromium 不可用 → 回退到 ${launched.label}（${launched.failures.join(' | ')}）`);
      }
      const browser = launched.browser;
      try {
        const context = await browser.newContext({ ignoreHTTPSErrors: true });
        const page = await context.newPage();
        await page.goto(browserUrl, { waitUntil: 'networkidle', timeout: 30000 });
        const slug = slugify(target.input);
        desktop = await inspectViewport(page, DESKTOP, OUT_DIR, slug, 'desktop', args.screenshots);
        mobile = await inspectViewport(page, MOBILE, OUT_DIR, slug, 'mobile', args.screenshots);
      } finally {
        await browser.close();
        if (server) server.server.close();
      }
    }
  }

  const merge = (vp) => {
    const base = staticMetrics ? { ...staticMetrics } : {};
    if (!vp) return { ...base, viewportMetricsAvailable: false };
    return { ...base, ...vp, viewportMetricsAvailable: true };
  };

  const report = {
    auditedAt: new Date().toISOString(),
    target: target.input,
    targetUrl: browserUrl,
    mode: chromium ? 'browser' : 'static',
    playwrightAvailable: Boolean(chromium),
    notes,
    metricAvailability: buildAvailability(Boolean(chromium), Boolean(staticMetrics)),
    static: staticMetrics,
    desktop: merge(desktop),
    mobile: merge(mobile),
    screenshots: [desktop?.screenshot, mobile?.screenshot].filter(Boolean),
    tmpDir: path.relative(ROOT, OUT_DIR).split(path.sep).join('/'),
  };

  const outFile = path.resolve(ROOT, args.outFile || path.join('.tmp', 'ui-audit', 'report.json'));
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(report, null, 2), 'utf8');
  const latest = path.join(OUT_DIR, 'latest-report.json');
  fs.writeFileSync(latest, JSON.stringify(report, null, 2), 'utf8');

  const d = report.desktop;
  const m = report.mobile;
  const imgValue = d.bodyImgsLoadedCount ?? d.bodyImgsPresentOnDisk;
  const imgNote = d.bodyImgsLoadedCount === null && imgValue !== null ? '(磁盘存在估计)' : '';
  const bgValue = d.bodyBackgroundImages ?? null;
  const visualValue = (d.bodyImgsLoadedCount ?? d.bodyImgsPresentOnDisk ?? 0) + (bgValue ?? 0);
  console.log('=== UI 客观指标采集完成 ===');
  console.log('目标: ' + report.target);
  console.log(
    '模式: ' + report.mode +
      (report.playwrightAvailable ? '' : '（playwright 未安装 → 视口类指标为 n/a，非 0）'),
  );
  console.log(
    '桌面 (1440x900): 溢出=' + fmt(d.overflowX) + 'px, 屏数≈' + fmt(d.screensApprox) +
      ', 正文<img>=' + fmt(imgValue) + imgNote +
      ', 正文背景图=' + fmt(bgValue) +
      ', 正文视觉块合计=' + fmt(visualValue) +
      ', 破图=' + fmt(d.brokenImgsCount) +
      ', 表格=' + fmt(d.tablesCount) +
      ', 最长段落=' + fmt(d.maxParagraphLength) +
      ', H2/H3=' + fmt(d.h2Count) + '/' + fmt(d.h3Count),
  );
  console.log(
    '移动 (390x844):  溢出=' + fmt(m.overflowX) + 'px, 首屏CTA=' + fmt(m.aboveFoldCtas) +
      ', 小热区(<40px)=' + fmt(m.smallTargetsCount) +
      ', 视频/iframe=' + fmt(m.videosCount),
  );
  console.log(
    '纯文本墙: 最长连续文本段=' + fmt(d.maxTextRunWords) +
      ', 墙区块数=' + fmt(Array.isArray(d.textWallRuns) ? d.textWallRuns.length : null),
  );
  console.log('报告已写入: ' + path.relative(ROOT, outFile).split(path.sep).join('/'));
  console.log('固定名副本: ' + path.relative(ROOT, latest).split(path.sep).join('/'));
}

main().catch((err) => {
  console.error('FATAL: ' + (err?.stack || err?.message || String(err)));
  process.exit(1);
});
