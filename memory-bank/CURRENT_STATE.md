# CURRENT STATE — AstroFlow 唯一状态快照

> **会话启动时唯一必须读的状态文件。** 详细历史见 `memory-bank/activeContext.md`（档案）、`memory-bank/progress.md`（任务清单）。
> 本文件每次任务收尾更新；`needs:deep: yes` 时需额外读 `activeContext.md` 顶部 40 行。

- **Last Updated:** 2026-12-16 (IATF-16949-CERT-ROLLOUT 完成并已推送 b4fa1ef4 → origin/main；构建 7/7 exit 0；未部署)
- **needs:deep:** no


---

## 当前 Phase

**IATF-16949-CERT-ROLLOUT — ✅ 已完成并已推送（2026-12-16；commit b4fa1ef4 → origin/main；构建 7/7 exit 0；未部署）**

- **目标**：全站新增 IATF 16949:2016（汽车 QMS）展示 / 信任背书 / 结构化数据。**零新增 URL、零新增路由、零改动既有 href**。
- **Hero / 徽章**：`PremiumHero.astro` 品牌条插入 `IATF 16949` 胶囊（→ AS9100D · IATF 16949 · ISO 9001）；`config/hero.ts` 首页 badge、keyMetric2 label（Aerospace & Automotive-Grade Certified，**不加第 5 项**，避免 4 列栅格留白）、`/standard-parts` / `/standard-parts/fasteners` subtitle+badge+entityChips、`/titanium-cnc-machining-services` 指标 label。
- **Capabilities / 采购决策**：`TechnicalCapabilities.astro` Quality Certification 卡 value → `AS9100D · IATF 16949` + Full Compliance 条补 `IATF 16949:2016`；`JapanTrustDashboard.astro` 右列新增第 6 项 `IATF 16949`（左右各 6 项，无留白）。
- **Certifications**：`CertificationsShowcase.astro` 新增 `06 IATF 16949:2016` 卡（`src:''` → 渲染 Certification Scope 文字面板、无破图；留 `TODO(IATF-CERT-IMAGE)`）；`CertificationsPage.astro` Section 1 3→4 卡（栅格 `md:grid-cols-3` → `md:grid-cols-2 lg:grid-cols-4`）+ Section 2 矩阵新增第 4 行；`pages/capabilities/certifications.astro` title/description。
- **关联强化**：`config/site.ts` Solutions 巨菜单 2 条既有 description（href 未改）；`content/industries/automotive-motorsports.json`；`pages/products/industries/[...slug].astro` industryServiceDescription；`pages/standard-parts/fasteners.astro` QMS 规格行 + pageDescription；`data/parts.ts` 6 处；`config/seo.ts` 12 语言 meta。
- **About**：`BrandAbout.astro` → `AS9100D, IATF 16949 & ISO 9001 certified`；顺带修掉 L61 空 `cred-badge` → `IATF 16949`。`Footer.astro` 无认证字样 → 未改。
- **i18n（12 语言）**：新增 7 键（`cap.certificationspage.{badge_iatf,text_iatf_2016,text_iatf_scope,s1.iatf_status,s2.row4_col2}` + `home.japanTrust.{iatf,iatfVal}`）；更新 `home.tech.cap2.subtext`、`home.hero.subtitle`、`s4.a0`（three→four + 追加）、`s4.a1`（追加）。`ar_backup_4850.json` 未动。
- **Schema**：`lib/schema.ts` buildOrganization 增 `award: 'IATF 16949:2016 — Automotive Quality Management System Certification'`（spread 形式）。**未建完整 Certification 节点**：编号/机构/有效期未提供，禁止编造；留 `TODO(IATF-CERT-METADATA)`。
- **门禁（全绿）**：undefined-slugs 0 · check-encoding 通过 · system-belonging 无跨系统（33 changed：three-path 14 / infra 18 / shared 1）· build 7/7 **exit 0** · keyword-map 0 broken（569 / 529）。
- **产物核对**：`dist/index.html` 命中 IATF 全部落点 + `award` JSON-LD + 0 undefined；de/ja 本地化生效；certifications 页 6 张 cert-card / 4 列栅格 / 矩阵 4 行 / `src=""` 0 / `cert-iatf` 链接 0；fasteners 与 automotive-motorsports 均命中。
- **待人工补充**：① `public/uploads/cert-iatf-16949-2016*.jpg|webp` 扫描件 → 填 TODO 的 src/href；② IATF registrar / 编号 / 签发日 / 到期日 → 建 `buildIATF16949Certification()` 并注册 `hasCertification`。
- **临时文件**：全部 `.tmp_*` + `build*.log` + `build.exitcode.txt` 已删；git status 仅 27 个已改文件。
- **下一门禁**：无（已 commit b4fa1ef4 + push → origin/main；部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（HERO-BORDER-AND-CERTBOX）

**HERO-BORDER-AND-CERTBOX — ✅ 已完成（2026-12-16；构建 7/7 + 浏览器抽检全绿；未 commit、未部署）**

- **PremiumHero**（`src/components/home/PremiumHero.astro`）：L46 `<section>` 加 `border-b border-slate-200/80`；认证框 L76–84 五项文字 `text-sm`/`text-xs` → `text-[11px]` + `whitespace-nowrap`，容器 `gap-x-2` → `gap-x-1.5`（**文案 / 颜色 / 分隔符 / 结构一字未改**）。
- **SubpageHero**（`src/components/ui/SubpageHero.astro`）：L128 外层 `<section>` 由 `relative overflow-x-clip` + inline bg → `relative overflow-x-clip border-b border-slate-200/80 bg-[var(--theme-bg)]`；其余（grid / 卡片 / hideMedia / details 修复 / 20 个 Props / 全部文案）零改动。
- **门禁（全绿）**：`check-undefined-slugs --ci` 0 issue · `npm run build` 7/7（移动变体 Referenced 11 / Generated 11 / Missing 0 / Errors 0；check-html-shell ✅ 2338 文档；check-mill-products-schema ✅ 9 页）· `check-system-belonging --ci` 无跨系统（23 文件：three-path 19 / shared 3 / infra 1）。
- **浏览器抽检（`astro preview` + Chrome DevTools，1440×900 与 390×844）**：`/`、`/services/`、`/mill-products/plates-sheets/`、`/parts/`、`/tools/titanium-weight-calculator/`、`/blog/`、`/de/` 全部 `border-b` 1px 生效、`fog=false`、`glow=false`、hero 图 0 破图；`/parts/` 6 帧 Ken Burns；两个 hideMedia 页无媒体卡；1440 下首页认证框 7 项同一 top（单行）；390 下仅在条目间换行且不溢出（certBox right 374 ≤ 390）；页面级仅 1 条既有 404（`android-chrome-192x192.png`，manifest 图标，postbuild 转 webp 后遗留，非本次引入）。
- **已知既有缺陷（未修，超范围）**：`/de/` 在 390px 存在文档级横向溢出（scrollWidth 481），来源为 Hero 之外区块：装饰光斑 `absolute top-0 left-1/4 w-96 h-96`（right≈482）、德语长词 `gradient-text-accent`（right≈416）、`MaterialMatrix` 表格（right≈436）、页脚母公司行（right≈481）。Hero 自身 right=390 无溢出。
- **临时文件**：`build.log` / `build.err.log` / `preview.log` / `preview.err.log` / `.tmp/ui-audit/*.webp` 已删除；preview 进程已终止。
- **下一门禁**：commit + push（不部署；部署属 Ops）。

### 历史 Phase（HOMEPAGE-CTA-SPLIT-RFQ）

**HOMEPAGE-CTA-SPLIT-RFQ — ✅ 已完成（2026-12-16；`npm run build` 7/7 全绿；未 commit、未部署）**

- **目标**：首页底部 CTA（`PremiumCTA.astro`）改 12 列分栏：左价值主张 + 信任点 + 指标卡 / 右内嵌 RFQ 表单（复用 `/rfq/` 表单逻辑）。**零 URL 变更**。
- **新增共享组件**：`src/components/rfq/RfqFormCard.astro`（`/rfq/` 表单 markup + 客户端脚本唯一真源；Props `idPrefix` / `fieldPrefix` / `titleTag` / `tone` / `source` / `returnTo`；`/rfq/` 用默认值 → DOM id `tm-quote` / `tm-rfq-form` / `tm-form-error` / `rfq-*` 与改动前逐字一致）。脚本改为按 `form[data-rfq-form]` 作用域（不再全局 `getElementById`）。
- **`src/components/landing/HeroRfq.astro`**：右列内联表单卡片 + `<script>` → `<RfqFormCard />`。
- **`src/components/home/PremiumCTA.astro`**：重写为 `lg:grid-cols-12`（左 `lg:col-span-7` / 右 `lg:col-span-5`）；背景改 `/rfq/` 同款渐变（移除 `<Img src={undefined}>` 层）；左列 badge / H2 / 段落（EN 仍 `linkify`）/ 3 条勾选信任点（EN 10204 3.1 MTR · Direct Baoji Mill-to-CNC Supply Chain · NDA Signed Upon Request）/ **仅保留** `Our Services →`（href 原样 `https://cnc.bozemetal.com/services/`；删除 `Request a Quote →`）/ 4 卡 `15+` · `AS9100D` · `24h RFQ Response` · `Global`；右列 `<RfqFormCard idPrefix="hm" fieldPrefix="hm" titleTag="h3" tone="embedded" source="homepage-bottom-cta" returnTo="/" />`。
- **配色决策**：**未使用 `#0284C7`**（`global.css` 明文禁用其作文字/填充，对比度 4.1:1 不达 AA）；全部沿用 `--theme-*` / `--primary-strong` 令牌，6 主题兼容。
- **i18n**：既有文案继续 `t()`；新增元素（3 条信任点、`RFQ Response`、表单 UI）英文硬编码（与 `/[lang]/rfq/` 英文 landing 先例一致）→ 12 个首页同步生效。
- **后端**：未改 `public/submit-rfq.php`（`source` 字段后端不读取，仅作表单标签留存；`return_to="/"` 为既有支持字段，错误回跳首页）。
- **门禁（全绿）**：`check-undefined-slugs --ci` 0 issue · `npm run build` 7/7（2483 HTML / 2338 文档 / 移动变体 Referenced 11 · Missing 0 · Errors 0 / mill-products 9 页通过）· `check-system-belonging --ci` 无跨系统（3 文件全 `three-path`）· dist 核对：`dist/index.html` → `hm-rfq-form` 1、`action="/submit-rfq.php"` 1、`homepage-bottom-cta` 1、`name="return_to"` 1、`tm-rfq-form` 0、`undefined` 0；`dist/rfq/index.html` → `tm-rfq-form` 1、`rfq-name` 2；`dist/de/index.html` → `hm-rfq-form` 1。
- **浏览器抽检（preview + DevTools）**：1440×900 两栏并排（h2 x=105 / 卡片 x=842 w=479）、`docScrollW=docClientW=1425`；390×844 堆叠、指标卡 2 列、`docScrollW=innerW=390` 无溢出；`/rfq/` 表单 id / 字段 / 错误框 id 与改动前一致。
- **临时文件**：`_patch-hero-rfq.mjs` / `_runbuild.cmd` / `_preview.cmd` / `_build-detached.cmd` / `build*.log` / `preview*.log` / 两张截图 已删除；preview 进程已停止。
- **下一门禁**：commit + push（不部署；部署属 Ops）。

### 历史 Phase（SUBPAGE-HERO-NO-FOG）

**SUBPAGE-HERO-NO-FOG — ✅ 已完成（2026-12-16；`npm run build` 7/7 全绿；未 commit、未部署）**

- **目标**：`src/components/ui/SubpageHero.astro` 去掉全屏背景图 + 白雾渐变 + 径向辉光，改为与 `components/home/PremiumHero.astro` 一致的「左文案 / 右圆角媒体卡」；新增 `hideMedia` 纯文本模式（tools / blog / case-studies / author 索引页）；修复 `[lang]/` 首页 `.jpg` 移动源 404；`-750w.webp` 变体通用化。
- **组件重写（`src/components/ui/SubpageHero.astro`）**：新增 `hideMedia` / `mediaAlt` 两个 prop，其余既有 prop 签名与语义不变；`min-h-90 py-20 md:py-28` + `text-center` → `max-w-7xl py-10 lg:py-14` + `text-start`；grid `lg:grid-cols-12`（copy 在 DOM 首位 → RTL 自动镜像）；媒体卡 `aspect-[4/3] rounded-2xl border-slate-200/80`；Ken Burns 叠帧移入卡片内（`/parts/` 6 帧）；`<video>` 分支保留（当前零调用）；副标题加 `:has(details[open])` scoped CSS 真正解除 `line-clamp`。
- **`-750w` 移动源**：仅在 base 为 `.webp` 时输出 `<source media="(max-width:767px)">`，路径由 `replace(/\.webp$/, '-750w.webp')` 派生。
- **`hideMedia={true}` 共 14 个调用点**：`pages/tools/` 9 个（index + 8 个工具页）、`pages/[lang]/tools/index.astro`、`pages/blog/index.astro`、`pages/[lang]/blog/index.astro`、`pages/case-studies/index.astro`、`pages/author/garrett-liu.astro`。零 href / URL 变更。
- **路径修正（已授权 R1）**：`src/pages/[lang]/index.astro:61` `…facility.jpg` → `…facility.webp`（根因：`PremiumHero` 的 `replace(/\.webp$/,'-750w.webp')` 匹配不到 `.jpg` → srcset 变 `…jpg 750w`，而 postbuild 的 `.jpg→.webp` 正则要求扩展名后紧跟引号 → 移动端 404）。`src/pages/index.astro` 与 `src/content/pages/home.md` 经核实已是 `.webp`，无需改。
- **`scripts/postbuild-images.mjs`**：`generateHeroMobileVariant()`（仅硬编码 facility 一张）→ `collectMobileVariantRefs()` + `generateReferencedMobileVariants()`，扫描 dist HTML 中全部 `-750w.webp` 引用并按同名 `.webp` 幂等生成（越界路径拒绝、缺源仅告警）。
- **门禁（全绿）**：`check-undefined-slugs --ci` 0 issue · `npm run build` 7/7（postbuild 移动变体 Referenced 11 / Generated 11 / Missing 0 / Errors 0；check-html-shell ✅ 2338 文档；check-mill-products-schema ✅ 9 页）· `check-system-belonging --ci` 无跨系统（21 文件：three-path 19 / infra 1 / shared 1）。
- **产物核对**：`dist/{services,capabilities,industries/aerospace,mill-products/plates-sheets,de}/index.html` 均含 `aspect-[4/3]` + `lg:grid-cols-12` + 媒体卡 + `-750w.webp 750w`，且无 `radial-gradient(circle at 20% 50%`（辉光已除）；`dist/{tools,blog,case-studies,author/garrett-liu}/index.html` 无 `<picture>`（hideMedia 生效）；`dist/parts/index.html` 6 帧 Ken Burns；dist 共 11 个 `-750w.webp`；`dist/de/index.html` 无 `facility.jpg`。
- **临时文件**：`_apply-hide-media.mjs` / `_upd_state.mjs` / `build.log` / `build.err.log` 已删除。
- **下一门禁**：commit + push（不部署；部署属 Ops）。

### 历史 Phase（RESOURCES-MENU-4COL）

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

1. **✅ PremiumHero 微调** —— `border-b` + 认证框单行。
2. **✅ SubpageHero 外层统一** —— `border-b border-slate-200/80 bg-[var(--theme-bg)]`。
3. **✅ 门禁** —— undefined-slugs 0 · build 7/7 · system-belonging 无跨系统。
4. **✅ 浏览器抽检** —— 7 页 × 1440/390：无白雾/辉光、分割线生效、hero 图零 404。
5. **📌 待办**：commit + push（尚未执行）；`/de/` 390px 既有横向溢出（Hero 之外）未修 —— 待授权。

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
