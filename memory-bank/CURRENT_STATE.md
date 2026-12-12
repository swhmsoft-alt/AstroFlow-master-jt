# CURRENT STATE — AstroFlow 唯一状态快照

> **会话启动时唯一必须读的状态文件。** 详细历史见 `memory-bank/activeContext.md`（档案）、`memory-bank/progress.md`（任务清单）。
> 本文件每次任务收尾更新；`needs:deep: yes` 时需额外读 `activeContext.md` 顶部 40 行。

- **Last Updated:** 2026-12-12 (/parts/ 卡片 09/10 封面图换实拍图 + 六张钛件实拍图替换 + 自建媒体管线下线)
- **needs:deep:** no


---

## 当前 Phase

**MEDIA-PIPELINE-SLIMDOWN — ✅ 已完成（六张图已生成并接入页面，自建管线已删除）**

- **产出（6 张 WebP 实拍级渲染图，`mmx` CLI / MiniMax-H3-Image 官方通道）**：
  - `public/images/titanium-tube-sheets/titanium-tube-sheet-hole-pattern.webp`（1200×900）
  - `public/images/titanium-tube-sheets/titanium-sparger-pipe.webp`（1216×560）
  - `public/images/titanium-tube-sheets/titanium-reactor-impeller-blade.webp`（1216×620）
  - `public/images/titanium-thermowells/titanium-thermowell-body.webp`（1200×900）
  - `public/images/titanium-thermowells/titanium-chlorine-impeller.webp`（1216×560）
  - `public/images/titanium-thermowells/titanium-reactor-vessel-internals.webp`（1216×620）
- **页面替换**：`src/pages/parts/titanium-tube-sheets/index.astro`（3 处）· `src/pages/parts/titanium-thermowells/index.astro`（3 处）—— `src` 由 `.svg` 换 `.webp`；`alt` 由「CAD blueprint of…」改为描述实物特征的文案；`figcaption` 由「Module context — …customer drawing」改为「Illustrative of capability, not a specific customer part」。
- **旧资产删除**：6 个 CAD 蓝图 SVG 已删。
- **2026-12-12 追加**：`/parts/` 分类卡片 09「Titanium Thermowells」与 10「Titanium Tube Sheets」的封面图由线框 SVG 换为实拍 WebP（`src/data/parts.ts` 的 `PARTS_LANDING.categories` `image` / `imageAlt`）：`/images/titanium-thermowells/titanium-thermowell-body.webp` · `/images/titanium-tube-sheets/titanium-tube-sheet-hole-pattern.webp`。URL / href 未改动。
- **自建媒体管线整体下线（删除）**：`scripts/media/generate-media.mjs` · `scripts/media/preflight-image.mjs` · `data/media/`（budget / approvals / jobs / calls.log / completed）· `scripts/generate-ai-images.mjs` · `src/lib/ai-image-provider.mjs` · `data/ai-images/` · `memory-bank/ai-image-generation.md` · 临时 3D CAD 渲染器 `scripts/_tmp-cad-core.mjs` / `scripts/_tmp-cad-scenes.mjs`。
- **规则改写**：`.clinerules/media-generation.md` 重写为「官方 `mmx` CLI 唯一通道」。
- **保留**：`scripts/media/build-video.mjs`（本地 ffmpeg 转码，**零额度消耗**，与生成通道无关）。
- 历史 Phase：**F3-DUPLICATE-ID-FIX（✅ 已完成，待 commit + push 授权）** · **SCHEMA-AUDIT-REMEDIATION（F1/F2/F4/F5/D8–D11 已落地）** · **SCHEMA-ENTITY-AUDIT（只读）** · **SCHEMA-PRODUCT→SERVICE 迁移（G1–G10 全绿）**

## 下一门禁

1. **✅ 六张图生成并验收** —— 逐张 `read_files` 目视核对形体/光影/背景，全部合格；`mmx quota` 显示通用剩余 97%、周剩余 87%。
2. **✅ 页面引用替换** —— 6 处 `src` / `alt` / `figcaption` 全部改为实物文案。
3. **✅ 管线清理** —— 见上方「自建媒体管线整体下线」。
4. **✅ `check-system-belonging --ci`** —— 无跨系统串改（scope-map 的 6 条 `allowFromAnySystem` 已改为 `.webp` 路径）。
5. **✅ `npm run build`** —— exit 0。
6. **✅ UI 审计** —— `scripts/audit-ui.mjs` 对两个页面：正文有效配图 3 张/页、0 破图、无横向溢出。
7. **📌 待授权**：commit + push（部署属 Ops 范畴，不在 Cline 职责内）。
8. **📌 上一轮遗留（非本批）**：`/parts/titanium-pem-electrolyzer-parts/` 2 张用户 JPEG 未接入；Cookie 横幅遮挡 hero CTA；全局 4 处内联 style CTA；`/industries/energy/` PEM 模块 EN-only；部署后 PSI mobile 复测。

## 当前 system 判定提示## 当前 system 判定提示

最近的活跃任务属于 **`three-path`**（页级结构/内链/Schema）。仅当对象是 `src/content/blog/**` 正文才切 `content-quality`；仅当涉及生图/素材台账才切 `media`。

## 已知坑（命中即停，先查再动）

- **写文件一律用 Node `fs.writeFileSync`**；PowerShell `Set-Content -Encoding UTF8` 会写 BOM 并损坏中文。本文件行尾混合（部分 CRLF），用 editor 精确匹配会失败 → 改用「写 `.tmp` 新文件 + Node 覆盖」。
- **大文件勿按行号累加插入** → 用 Node 分片写入 + 拼接。
- **长构建走 `npm run build:detached`**（Task Scheduler）；`Start-Process` 会被终端进程树 teardown 杀掉。
- **路径盘符大小写**：必须用 `npm run build`（`scripts/astro-build.mjs` 归一化根目录），否则全站 CSS 静默丢失。
- **新 URL 必须先授权**（`.clinerules.md` 红线）；所有 URL 以 `/` 结尾。
- **判断「页面显示什么」必须读 `dist/**/index.html`**，不得从源 JSON 字段反推。
- **一次报错 ≠ 一个结论**（如 1004 是 Key 形态问题）→ 先查形态。
- **rehype 自动内链每文本节点只加 1 条且最长优先** → 新关键词必须**各自独占段落**。`linkify()`（main-db→.astro）大小写敏感。
- **schema.org `Brand` 无 `parentBrand`** → 品牌层级走 `Organization.brand` + 业务 KG。
- **跨命名空间（`www.bozemetal.com` vs `cnc.bozemetal.com`）连接实体只能靠 `@id` 指针**，不要内联复制实体。

## 会话自检（动代码前跑）

```bash
node scripts/check-session-context.mjs --check
node scripts/check-system-belonging.mjs --ci
```
