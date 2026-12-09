# CURRENT STATE — AstroFlow 唯一状态快照

> **读取成本 ≤2KB。这是会话启动时唯一必须读的状态文件。**
> 详细历史：`memory-bank/activeContext.md`（档案）、`memory-bank/progress.md`（任务清单）。
> 本文件由每次任务收尾更新；`needs:deep` 标记表示需额外读 `activeContext.md` 顶部 40 行。

- **Last Updated:** 2026-12-09
- **needs:deep:** no

---

## 当前 Phase

**PEM-PARTS-GREEN-HYDROGEN-KEYWORDS — `/parts/titanium-pem-electrolyzer-parts/` 绿氢/新能源关键词 + 语义模块已 CLOSED-LOOP**

- 新增语义模块 `#green-hydrogen-applications`（绿氢价值链阶段 → 钛件族映射表 + 项目级采购语境 4 问，含「无零件级绿氢认证」诚实边界），置于「诚实定位」与「路线决策」之间。
- Schema：`WebPage.mentions` 6 实体（industry:energy / application:pem-electrolyzer-bipolar-plates / product:titanium-pem-bipolar-plate / 3 项检测能力），全部回溯到 `data/entities/entity-registry.json`。
- 关键词 4 条（green hydrogen electrolyzer parts / green hydrogen titanium parts / renewable energy titanium components / hydrogen production titanium components）双写 `keywordMap` + `main-db.json`，并在 blog md + `/industries/energy/` 真实落地 → **每条至少 2 处链接，非死词**。
- 门禁：build 2391 页 exit 0 · keyword-map Broken 0 · undefined-slugs 0 · belonging 分组 0 violation · 尾部斜杠 0 违规。**未部署**。

## 下一门禁

1. 用户执行 `npm run deploy:inc`（online 不碰 FTP 凭据）。
   - **用户自有资产待接入（未授权，未做）**：`public/images/pem-electrolyzer/` 下 2 张 JPEG（1344×756，用户手动生成）当前**全站 0 处引用**、无 .webp 伴生（下次 build 自动补）。是否接入本页需用户授权。
2. **全局待办（需授权，超出本页范围）**：Cookie 同意横幅固定在视口底部，首次访问时遮住 hero 主 CTA（桌面 y≈760、移动 y≈600 起）→ 建议压缩为单行条，或为 hero 底部预留 padding。
3. **全局待办**：`src/components/Header.astro` / `Footer.astro` / `BaseLayout.astro` 仍有 4 处内联 style CTA，且全局导航链接热区 < 40px（页面级已清零）。
4. `/industries/energy/` 的 PEM 模块仍为 EN-only；若要覆盖 12 语言，需先补 i18n `t()` key（未做）。
5. `/products/systems/pem-electrolyzer-bipolar-plates/` 的 JSON-LD schema 现状需复核（本轮只加了反向入站）。
6. `/industries/energy/` 与 `/products/industries/energy/` 的 canonical 归属需确认（不能靠 301 覆盖）。
7. `memory-bank/progress.md` `pending` 剩余项：`AXIS-NORM-2026-11-28` 口径规范化收尾（89 M 待提交）。
8. 部署后 PSI mobile 复测：P75 ≤ 85 / LCP ≤ 2500ms / CLS ≤ 0.1。

## 当前 system 判定提示

最近的活跃任务属于 **`three-path`**（页级结构 / 内链 / Schema）。
仅当任务对象是 `src/content/blog/**` 正文时，才切到 `content-quality`。
仅当任务涉及生图/素材台账时，才切到 `media`。

## 已知坑（命中即停，先查再动）

- **rehype 自动内链每文本节点只加 1 条，且最长短语优先**（`rehype-auto-internal-links` 源码 `break;` + 按 keyword 长度降序）：同一段落里放多个新锚文本，只有最长的会生效 → 新关键词必须**各自独占段落**。
- **`linkify()`（main-db → .astro）大小写敏感**；rehype（keywordMap → markdown）大小写不敏感但 `usedKeywords` 按小写去重。

- **`CURRENT_STATE.md` 曾被 PowerShell 写入损坏**（中文全变 `?`）：本轮已由 HEAD 干净副本重建；后续改该文件一律用 Node `fs.writeFileSync`（utf8，无 BOM）。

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
