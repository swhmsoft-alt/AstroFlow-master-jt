# CURRENT STATE — AstroFlow 唯一状态快照

> **读取成本 ≤2KB。这是会话启动时唯一必须读的状态文件。**
> 详细历史：`memory-bank/activeContext.md`（档案）、`memory-bank/progress.md`（任务清单）。
> 本文件由每次任务收尾更新；`needs:deep` 标记表示需额外读 `activeContext.md` 顶部 40 行。

- **Last Updated:** 2026-12-07
- **needs:deep:** no

---

## 当前 Phase

**HOME-METRIC-COPY-UPDATE（首页核心指标文案）已完成，含 JapanTrust 面板口径同步。**

- 首页 hero 指标：`Technical DFM & RFQ Response` `< 48h` → `24h`；`Monthly Titanium Output` `5,000+ pcs` → `50,000+ pcs`。
- 改动 4 文件：`src/pages/index.astro` L67-68 · `src/pages/[lang]/index.astro` L66-67 · `src/pages/[lang]/[...slug].astro` L413-414 · `src/components/react/AnimatedStats.tsx` L13-14。
- 关键发现：这两组数值**不在** i18n JSON 内（`home.stats.rfq` / `home.stats.capacity` 只存 label），而是 3 处 `.astro` 硬编码 fallback 数组 + 1 个 React 组件数组；`src/content/pages/home.md` 的 `stats` 未被首页采用（产物中无 "Global Clients"）。
- **JapanTrust 面板同步（经用户批准）**：`home.japanTrust.monthlyCapacityVal` 在 12 个语言文件（en/de/es/fr/it/ko/nl/pl/pt/ru/ar/ja）由 `5,000+ pcs` → `50,000+ pcs`（ja 为 `50,000+ 個`）；每文件仅 1 行改动，无重复键。
- 构建 **Complete! / exit 0**；产物校验 12 语言首页 + 根首页均含 `24h` + `50,000+ pcs`（JapanTrust 面板与 hero 两处），无残留 `48h`。**未部署**。
- 遗留（有意保留）：`home.japanTrust.minLotVal` = `1 pc (mass production: 500-5,000+ pcs)` 属 MOQ 量产区间，非月产能指标，未同步。

**上一 Phase（已完成）：SESSION-BOOTSTRAP**
- 会话启动入口 + 状态真源 + 两道可执行门禁 + `data/systems/scope-map.json`（纯规则层，无站点代码变更）。

## 下一门禁

1. **JapanTrust "Monthly Capacity" 已同步完成**（用户已批准），12 语言首页 + 根首页产物均验证通过。
2. 用户执行 `npm run deploy:inc`（Cline 不碰 FTP 凭据）。
3. 部署后 PSI mobile 复测：P ≥ 85 / LCP ≤ 2500ms / CLS ≤ 0.1。
4. `memory-bank/progress.md` 「Pending」剩余项：`AXIS-NORM-2026-11-28` 口径规范化收尾（89 M 待提交）、`git push` 状态确认。

## 当前 system 判定提示

最近的活跃任务属于 **`three-path`**（页级结构 / 内链 / Schema）。
仅当任务对象是 `src/content/blog/**` 正文时，才切到 `content-quality`。
仅当任务涉及生图/素材台账时，才切到 `media`。

## 已知坑（命中即停，先查再动）

- **写文件一律用 Node `fs.writeFileSync`**；PowerShell `Set-Content -Encoding UTF8` 会写 BOM 并损坏中文。
- **大文件勿按行号累加插入** → 用 Node 分片写入 + 拼接。
- **长构建走 `npm run build:detached`**（Task Scheduler）；`Start-Process` 会被终端进程树 teardown 杀掉。
- **路径盘符大小写**：必须用 `npm run build`（`scripts/astro-build.mjs` 归一化根目录），否则全站 CSS 静默丢失。
- **新 URL 必须先授权**（`.clinerules.md` 红线）；所有 URL 以 `/` 结尾。
- **判断「页面显示什么」必须读构建产物 `dist/**/index.html`**，不得从源 JSON 字段反推。
- **一次报错 ≠ 一个结论**（如 1004 是 Key 形态问题，不是权限问题）→ 先查形态。

## 会话自检（动代码前跑）

```bash
node scripts/check-session-context.mjs --check
node scripts/check-system-belonging.mjs --ci
```
