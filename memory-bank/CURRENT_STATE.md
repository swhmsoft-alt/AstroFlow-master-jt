# CURRENT STATE — AstroFlow 唯一状态快照

> **读取成本 ≤2KB。这是会话启动时唯一必须读的状态文件。**
> 详细历史：`memory-bank/activeContext.md`（档案）、`memory-bank/progress.md`（任务清单）。
> 本文件由每次任务收尾更新；`needs:deep` 标记表示需额外读 `activeContext.md` 顶部 40 行。

- **Last Updated:** 2026-12-09
- **needs:deep:** no

---

## 当前 Phase

**PEM-PARTS-UI-LAYOUT-COMPACT — `/parts/titanium-pem-electrolyzer-parts/` 版式压缩已 CLOSED-LOOP**

- Direct answer 改文左图右（`max-w-7xl` + `lg:grid-cols-2`，文案/图片/alt/尺寸/caption 原样未动）；FAQ 改一行两列（8 行 → 4 行，`lg:grid-cols-2` + `items-start`），`summary` 加 `list-none` + `+` 图标（`group-open:rotate-45`）与 `min-h-[40px]`。断点取 `lg` 非 `md`（768px 下每列仅 320px，长答案不可读）。
- 实测（browser 模式 1440×900 / 390×844）：两处 grid 均为 2 列，图列 x=744 > 文列 x=112；FAQ 卡片 top 成对；summary 40px/48px；`overflowX=0/0`；正文图 3 张、broken=0、missingAlt=0。
- Schema 未动：FAQPage 8 条 vs 可见 8 条、0 漂移；@type 含 Service/BreadcrumbList/HowTo；canonical 带尾斜杠。
- 门禁：build exit 0（7/7）· belonging 0 交叉 · session-context OK · undefined-slugs 0。**未部署**（部署属 Ops 范围）。

## 下一门禁

1. 用户执行 `npm run deploy:inc`（online 不碰 FTP 凭据）。
   - **用户自有资产待接入（未授权，未做）**：`public/images/pem-electrolyzer/` 下 2 张 JPEG（1344×756，用户手动生成）当前**全站 0 处引用**、无 .webp 伴生（下次 build 自动补）。是否接入本页需用户授权。
2. **全局待办（需授权，超出本页范围）**：Cookie 同意横幅固定在视口底部，首次访问时遮住 hero 主 CTA（桌面 y≈760、移动 y≈600 起）→ 建议压缩为单行条，或为 hero 底部预留 padding。
3. **全局待办**：`src/components/Header.astro` / `Footer.astro` / `BaseLayout.astro` 仍有 4 处内联 style CTA，且全局导航链接热区 < 40px（页面级已清零）。
4. `/industries/energy/` 的 PEM 模块仍为 EN-only；若要覆盖 12 语言，需先补 i18n `t()` key（未做）。
5. `/products/systems/pem-electrolyzer-bipolar-plates/` 的 JSON-LD schema 现状需复核（本轮只加了反向入站）。
6. `/industries/energy/` 与 `/products/industries/energy/` 的 canonical 归属需确认（不能靠 301 覆盖）。
7. `memory-bank/progress.md` `pending` 剩余项：`AXIS-NORM-2026-11-28` 口径规范化收尾（89 M 待提交）、`git push` 状态确认。
8. 部署后 PSI mobile 复测：P75 ≤ 85 / LCP ≤ 2500ms / CLS ≤ 0.1。

## 当前 system 判定提示

最近的活跃任务属于 **`three-path`**（页级结构 / 内链 / Schema）。
仅当任务对象是 `src/content/blog/**` 正文时，才切到 `content-quality`。
仅当任务涉及生图/素材台账时，才切到 `media`。

## 已知坑（命中即停，先查再动）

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
