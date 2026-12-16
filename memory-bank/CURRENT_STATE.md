# CURRENT STATE — AstroFlow 唯一状态快照

> **会话启动时唯一必须读的状态文件。** 详细历史见 `memory-bank/activeContext.md`（档案）、`memory-bank/progress.md`（任务清单）。
> 本文件每次任务收尾更新；`needs:deep: yes` 时需额外读 `activeContext.md` 顶部 40 行。

- **Last Updated:** 2026-12-16 (RESOURCES-MENU-4COL 已 commit 4f9da504 → push origin/main；未部署)
- **needs:deep:** no


---

## 当前 Phase

**RESOURCES-MENU-4COL — ✅ 已完成并已推送（2026-12-16；commit 4f9da504 → origin/main；未部署）**

- **目标**：Resources 巨菜单重构为 4 列，新增独立 Blog 主题列与 `/resources/` hub 入口；只用既有路由，零新增 URL。
- **第 1 列 Company Entity & Proof**：About Us（highlight）/ Case Studies / FAQs。
- **第 2 列 Technical Notes & Guides**：TB 置顶（highlight → `/blog/`）+ 6 条差异化专题：`/blog/problems-solutions/` · `/blog/materials-grades/` · `/blog/design-dfm/` · `/blog/machining-processes/` · `/blog/quality-standards/` · `/blog/procurement-services/`。刻意不列 `/blog/applications-industries/`（避免与 Industries 导航重叠）。
- **第 3 列 Knowledge & Engineering**：Knowledge Base / Grades Guide / Design & Engineering Guides / Manufacturing Insights / Industry Applications。
- **第 4 列 Tools & Downloads**：Engineering Tools (`/tools/`) / Downloads。
- **Footer strip**：说明文案 + `Explore All Resources →` 指向既有 `/resources/`；`hub` 为移动端 All Resources。
- **改动（15 源文件 + 2 审计产物 = 17）**：`src/config/site.ts` · `src/components/Header.astro`（`mm-res-*` 4 列样式 + 3 主题暗色守卫）· `src/config/route-availability.mjs`（`BLOG_CLUSTER_HUBS` 优先识别 6 个 EN-only 集群 hub，避免被当成缺失译文文章）· 12 语言翻译各新增 14 键 · `_audit/dead-links.{json,md}`。
- **门禁（全绿）**：build Complete（2395 页）· undefined-slugs 0 issue · keyword-map 0 broken · system-belonging `--ci` 无跨系统（infra 13 / three-path 3，另 2 audit）· dead-links **DEAD 0**（2382 路由 / 386928 refs / 2340 targets）。
- **产物核对**：EN `dist/index.html` 命中 4 列结构/全部新标签/hub/footer/CTA；DE 命中本地化列标题与 footer，且无本地化 404 blog-hub 链接；6 个 hub 仅存在于 EN sitemap 且 `dist/blog/<hub>/index.html` 均存在。
- **临时文件**：`_update_resources_i18n.mjs` / `_verify_resources_menu.mjs` / `build.log` / `build.err.log` / `build.pid` 已删除。
- **下一门禁**：无（已 commit + push；未部署，部署属 Ops）。

### 历史 Phase（INDUSTRIES-MENU-3COL）

**INDUSTRIES-MENU-3COL — ✅ 已完成并已推送（2026-12-16；commit 1aecd564 → origin/main；未部署）**

- **改动（15 源文件 + 2 审计产物）**：`src/config/site.ts`（Industries 导航重写为 3 列：Precision & High-Tech 4 项 / Energy-Chemical-Marine 4 项 / Medical & Industrial 3 项；新增 `hub`「All Industries」+ `footer` strip/CTA → 既有 `/industries/`）· `src/components/Header.astro`（`mm-panel-wide` 视口锚定 + `mm-ind-grid` 3 列栅格 + `mm-ind-head`/`col`/`list`/`item`/`foot`/`cta` 样式 + `:focus-visible` + 3 套主题色）· 12 语言 `src/i18n/translations/*.json`（新增 6 键 `allIndustries` / `precisionHighTech` / `energyChemicalMarine` / `medicalIndustrial` / `footerStrip` / `footerCta`，旧键 `industriesServed` 被重构孤立但按项目约定保留未删）· `_audit/dead-links.{json,md}` 刷新。
- **11 条行业标签与路由零变更**：Aerospace / UAV & Drones / Semiconductor / AI Infrastructure & Optical Comms / Energy / Chemical / Marine / Yacht & Superyacht / Medical / Industrial Equipment / Custom Hardware & Retail Displays —— 标签与 href 一字未改，仅重新分组。**零新增 URL**。
- **EN-only 路由**：Chemical / Yacht / Custom Hardware 为 EN-only，11 个非英语 locale 由 `filterNavByLang()` 过滤（桌面与移动端均不出现）→ 无死链、无误导残桩，与重构前行为一致。
- **门禁（全绿）**：`npm run build` exit 0（**2395 页**）· `check-undefined-slugs` 0 issue · `check-keyword-map` 0 broken（569 / 529）· `check-system-belonging --ci` exit 0（changed 22：infra 20 / three-path 2，无跨系统）· `check-dead-links` **0 死链**（2382 sitemap 路由 / 377954 内部引用 / 2337 唯一目标）。
- **产物核对**：`dist/index.html` 命中 `mm-ind-panel` + 3 列本地化标题 + 11 条行业链接 + footer + CTA；`dist/de|ja|ar/index.html` 命中对应语言列标题与本地化 href 前缀；React 岛 `MobileMenu` props 反序列化确认三列结构 + hub 入口正确；`dist/industries/index.html` 存在，`dist/sitemap-0.xml` 含 1423 条 industries URL。
- **临时文件清理**：本批 `.tmp_*` 全部删除（含 2 个早于本会话的历史 `.tmp_entity_ids.txt` / `.tmp_ts_check.txt`）→ `git status --short` 仅剩 18 个预期改动文件，无未跟踪临时件。
- **下一门禁**：无（代码已 commit + push；部署属 Ops 范畴，不在 Cline 职责内）。

### 历史 Phase（MATERIALS-MENU-4COL）

**MATERIALS-MENU-4COL — ✅ 已完成并已同步（2026-12-16；commit 961907a1 已推送 origin/main；未部署）**

- **改动（14 源文件 + 2 审计产物）**：`src/config/site.ts`（Materials 导航重构 4 列：Commercial & Core Grades / Specialty Alloys & Comparison / ASTM & ISO Standards / AMS-MIL-Additive；新增 `hub` + `footer` strip/CTA → 既有 `/materials/`；Grade 9 补 Ti-3Al-2.5V）· `src/components/Header.astro`（`mm-mat-grid` 4 列栅格 + `mm-mat-head`/`col`/`list`/`hub`/`item` 样式 + 底部条 + 本地化列标题 + 移动端 hub 入口）· 12 语言 `src/i18n/translations/*.json`（新增 6 键 `nav.materials.allMaterials` / `astmIsoStandards` / `commercialCoreGrades` / `specialtyAlloysComparison` / `footerStrip` / `footerCta`）· `_audit/dead-links.{json,md}` 刷新。
- **修复**：`src/i18n/translations/en.json` 头部 BOM 已剥离（此前写入引入，会导致 JSON.parse 失败）。
- **门禁（全绿）**：`npm run build` 7/7 exit 0（2483 HTML）· `check-undefined-slugs` 0 issue · `check-keyword-map` 0 broken（569 / 529）· `check-system-belonging --ci` exit 0（three-path 2 / infra 12，无跨系统）· `check-dead-links --ci` **0 死链**（375616 内部引用 / 2340 唯一目标）。
- **产物核对**：`dist/index.html` 命中 `mm-mat-grid` 与 4 列标题；`dist/de/index.html` 命中德语本地化列标题（「Handels- & Kernsorten」等）→ 12 语言本地化生效。
- **零新增 URL**：全部 href 指向既有路由（含 `/materials/#comparison` hash 锚点）。
- **下一门禁**：无（部署属 Ops 范畴，不在 Cline 职责内）。

### 历史 Phase（LEGACY-FIX-PLAN）

**LEGACY-FIX-PLAN — ✅ 已完成（2026-12-15；死链 146 → 0；五门禁全绿；已 commit `e1e98b5b`）**

- **目标**：同一轮内修复 遗留 1（本地化下拉子项/列标题显示英文）与 遗留 2（146 条死链 → 0）。
- **批次 1 + 批次 2 全部落地**：B1 / B2 / B3 / B4 / B5 / B6 / B7 / B8 / B9 / B10 → 死链 **146 → 0**。
- **本会话（B7 + B8，剩余 12 条）实际落点**：
  - B7-1 `src/components/resources/FeaturedInsights.astro`：3 张卡片改指 3 篇真实 blog（`/blog/dfm-guide-titanium-parts-design-for-manufacturability/`、`/blog/titanium-grade-23-vs-grade-5-comparison/`、`/blog/why-is-titanium-difficult-to-machine-thermal-dynamics-tool-chatter/`）；删 `pages` 页数徽标；CTA 由「下载白皮书」改 `blog.readMore`（所见即所得）。
  - B7-2 `src/components/resources/EngineeringDownloads.astro`：5 行动作统一指向真实存在的 `/resources/downloads/`；CTA 改「申请获取」语义（12 语言新键 `resources.engineeringdownloads.requestAccess`）。
  - B8-1 新建 EN 材料页 `src/pages/materials/grade-7.astro` / `src/pages/materials/grade-12.astro`（数据全部取自既有 `GRADE_DATA`，零编造）。
  - B8-2 grade-8 唯一引用点改指 `/materials/ams-4943/`（`GRADE_DATA` 无 grade-8 → **不建页**，避免编造牌号数据）。
  - B8-3 `astro.config.mjs`：`/standards/iso-2768/` → `/blog/gdt-titanium-cnc-parts/`；新增 `/documentation/` → `/resources/`。
  - B8-4 `src/pages/products/product-entities/[...slug].astro`：`MATERIAL_SLUG_MAP` 补 `grade-12-ti-03mo-08ni → grade-12`、`grade-7-ti-015pd → grade-7`；新增 `MATERIAL_PAGE_SLUGS = GRADE_DATA ∪ STANDARD_DATA` 白名单校验 —— 无对应页的 KG 牌号回退 `/materials/` 汇总页；`src/components/product/LegacyEntityContent.astro` 同步改用 `materialHref`，杜绝 `/materials//`。
  - B8-5 `/documentation/`：EN 页早在 `abac42f7` 被删（内容为 Astro 模板样板）→ **不重建**，改为 301 → `/resources/`；`src/pages/[lang]/[...slug].astro` 的 11 个本地化 stub 同步 301 → 本地化 `/xx/resources/`，并删除原「English only」薄内容页。
- **门禁（全部通过）**：`npm run build` exit 0（2483 HTML / 2393 路由）· `check-undefined-slugs` 0 issue · `check-keyword-map` 0 broken（keywordMap 569 / main-db 529）· `check-system-belonging --ci` exit 0（`data/systems/scope-map.json` 增补「blog 内链修复」豁免条目）· **`check-dead-links --ci` exit 0（DEAD 0 / 367244 内部引用）**。
- **新增 URL（用户已授权范围内）**：`/materials/grade-7/`、`/materials/grade-12/` 两个 EN 页；`/documentation/` 不再是页面而是 301。
- **下一门禁**：commit + push（不部署；部署属 Ops 范畴）。

---

### 历史 Phase（CAPABILITIES-MENU-3COL）
**CAPABILITIES-MENU-3COL — ✅ 已完成（2026-12-14，已 commit da5ce2ec）**

- **改动（3 文件）**：`src/config/site.ts`（Capabilities 导航重写为 3 列：Machining & Engineering 4 项 / Quality & Compliance 3 项 / Lead Time & Logistics 2 项；每项带 `description`；每列带 `hub`；新增 `footer` = capability spec strip + CTA → `/rfq/`）· `src/config/route-availability.mjs`（`/blog/quality-standards/`、`/blog/procurement-services/` 注册为 EN-only 前缀）· `src/components/Header.astro`（列数 → `Math.min(item.children!.length, 3)`）。
- **全部 href 为既有路由（零新增 URL）**：`/capabilities/`、`/capabilities/manufacturing/`、`/equipment/`、`/capabilities/capacity/`、`/capabilities/engineering/`、`/capabilities/quality/`、`/capabilities/traceability/`、`/capabilities/compliance/`、`/capabilities/lead-time/`、`/capabilities/logistics/`、`/blog/quality-standards/`、`/blog/procurement-services/`、`/rfq/`。
- **死链归因（本轮结论）**：`check-dead-links --ci` exit 1，dead = **146**；与 git HEAD 基线（dead = 146）做 target 集合差分 → **新增 0 / 修复 0**。清单内全部（`/xx/...`、`/xx/author/garrett-liu/`、`/materials/mil-std-810h/` 等）为**改动前既有死链**，与本次重构无因果关系；`site.ts` 117 个导航 href 无一落在死链集合内。
- **产物核对**：`dist/index.html` 命中 3 列标题（`&amp;` 转义后）、`repeat(3, 1fr)` 网格、13 个 href、14 个标签、spec strip、`Request Capability & Quote` CTA —— 全数 OK。
- **门禁**：`npm run build` exit 0（2393 页）· `check-undefined-slugs` 0 issue · `check-keyword-map` 0 broken（mapped 529）· `check-system-belonging --ci` exit 0（changed 5：three-path 3 / infra 2，无跨系统）· `check-dead-links --ci` exit 1（既有死链）。
- **未做**：commit + push（待授权）；未部署。`src/components/react/MobileMenu.tsx` 无需改动（其 `column.hub` / `child.description` 渲染已存在）。
- **遗留**：本地化下拉子项标签仍显示英文（`childNavKeyByHref` 的 key 缺尾斜杠，既有行为，非本次引入）。

### 历史 Phase（PARTS-PROCESS-VIDEO）
**PARTS-PROCESS-VIDEO — ✅ 已完成（2026-12-14，仅 EN `/parts/`）· UI 精修已完成（2026-12-14）**

- 资源：`public/video/custom-titanium-parts-process.mp4`（由 `Custom Titanium Parts Content Scripts.mp4` 重命名，720x1280 / 10.08s / 1.53MB）+ `custom-titanium-parts-process-poster.webp`（30KB，取自 8s 帧）。
- 页面：`src/components/parts/PartsLanding.astro` 新增 `#process-evidence` 节（Intro 之后、Drawing & DFM Review 之前），左文案右竖屏 `video controls muted loop preload=metadata poster`，figcaption = Illustrative of capability。
- 门禁：`npm run build` Complete!；dist 内 video + mp4 + poster 均存在；`check-system-belonging --ci` 无跨系统；`audit-ui` browser 模式 0 溢出 / 0 破图 / 正文 img 14；桌面与 390x844 均无横向溢出。
- 未加 VideoObject schema（避免与可见内容不一致）。**未部署**。
- **2026-12-14 UI 精修（本轮）**：桌面网格改 9 列 4/5（媒体 ≈44–45%）；媒体框 `aspect-[4/5]` + `<video>` `object-cover` 无损中心裁剪（源文件未重剪）；HUD 角标 `bg-slate-900/75 backdrop-blur-md font-mono text-xs`（MAT / TOL）；figcaption 改 `text-xs italic text-slate-400`、无灰框；毛玻璃播放/暂停按钮 + 3px 进度轨；3 张章节卡（左侧指示条 + 柔和高亮）与 `timeupdate` 0–4 / 4–7 / 7–10 s 联动，点击 seek 到 0 / 4 / 7 s；CTA 加右箭头 + 橙色柔光投影 + 信任小字。原生 `<script>`，遵循 `prefers-reduced-motion`。
- **门禁（本轮）**：`npm run build` exit 0（两次，7/7 步骤）；`check-system-belonging --ci` 无跨系统；`audit-ui --static` 正文 img 14 / 破图 0；浏览器实测媒体 514×642（4:5）、列宽 514/654 ≈ 44%:56%、章节联动正确（5.3s→#2、8.3s→#3、点击→7.38s）、暂停按钮 aria 同步、390×844 无横向溢出（HUD 285px 完整落在 358px 媒体框内）。**未部署**。

### 历史 Phase（MEDIA-PIPELINE-SLIMDOWN）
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

1. **✅ Resources 四列巨菜单重构** —— `site.ts` / `Header.astro` / 12 语言翻译已落地。
2. **✅ 路由核验** —— 4 列全部 href 与 6 个 blog 集群 hub 已对照 `dist/` + sitemap，零新增 URL。
3. **✅ 死链核验** —— `check-dead-links --ci` DEAD **0**。
4. **✅ 产物核对** —— EN 4 列 / 新标签 / footer / CTA 命中；DE 本地化生效；非 EN 无 6 个 EN-only hub 的本地化 404 链接。
5. **✅ 门禁** —— undefined-slugs 0 · keyword-map 0 · system-belonging exit 0 · build Complete（2395 页）。
6. **✅ 临时文件清理** —— 临时脚本与构建日志已删除。
7. **✅ 已 commit + push**：commit `4f9da504` → origin/main（不部署；部署属 Ops 范畴）。
8. **📌 历史已推送**：INDUSTRIES-MENU-3COL `1aecd564` · MATERIALS-MENU-4COL `961907a1` · LEGACY-FIX-PLAN `e1e98b5b`。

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
