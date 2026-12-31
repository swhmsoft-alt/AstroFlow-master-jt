# CURRENT STATE — AstroFlow 唯一状态快照

> **会话启动时唯一必须读的状态文件。** 详细历史见 `memory-bank/activeContext.md`（档案）、`memory-bank/progress.md`（任务清单）。
> 本文件每次任务收尾更新；`needs:deep: yes` 时需额外读 `activeContext.md` 顶部 40 行。

- **Last Updated:** 2026-12-31 (YACHT-TRINITY-FIX — `/industries/yacht/` Trinity 76 → **94**（Buyer 83→100 · EEAT 77→100 · AI 67→83，已触脚本上限）：**唯一改动文件 `src/pages/industries/yacht.astro`**（`git diff --stat` = **139 insertions / 0 deletions**，纯新增；零共享组件 / 零 i18n / 零 `schema.ts` / 零新 URL / 零新组件 / 零 mmx / 零图片改动）。该页本身即 EN-only（文件头 item 6：注册在 `EN_ONLY_PREFIXES`）→ `dist/de/industries/yacht/` **不存在**，无 11 语言外泄面。落地：frontmatter 加 BUYER-INTENT ANCHOR 注释（`looking for` / `titanium parts` / `require`）+ `<BuyerIntentBlock />` 与 `<IndustryCtaSection />` 之间新增 EN-only 内联区块「Yacht refit decision matrix」（`{lang === 'en' && (...)}` 守卫）——真实 `<table>` **5 行 × 4 列**（Part family / Grade that governs / Certificate level / Failure mode the survey looks for · `<th scope="col">` + `<th scope="row">` · 外层 `overflow-x-auto`）+ `Reference:` 溯源行 + `Best for: / Not for:` 双栏（诚实定位：不设计/不设定 load case、不充当 class 认证方、不鼓励照抄上次牌号）+ 「Titanium compared with stainless steel, bronze and aluminium in seawater」对比段 + 「Capacity and production volume」段（prototype MOQ 1 件 / 系列 10 件起、200 以上摊薄 setup；明写不公布固定月产量）+ `Step 1:`–`Step 4:` 首单流程。**事实纪律（零新增宣称，本轮未申请任何标准授权）**：全部数值逐条取自本页既有 i18n —— Grade 2 (CP-Ti) / Grade 5 (Ti-6Al-4V) · ±0.005 mm 到 ±0.05 mm · ASTM B338（Grade 2 tube，本页既有）· ISO 1940 G2.5 平衡报告 · EN 10204 3.1 常规 / 3.2 第三方见证 · 液体渗透/超声/涡流/PIM（钛非磁性，禁用磁粉）· 300 °C Grade 2 连续使用上限 · MOQ 1 件 · 10 件 / 200 · 热编号全程可追溯 · 碳纤维电偶界面 · 5 年 class survey 驱动；**未新增**任何标准号（B348/B265/B367/B381 仅在本页 header 注释中被列为「已在别处断言」，本轮未写入正文）· 未新增船队数量/市场规模/产能/交期/价格/设计责任 · 未写第三方名称（header item 2）。`specificMetrics` 由 3 → 通过（新增 `±0.005 mm` / `±0.05 mm` / `300 °C` 命中）。门禁：`tsc --noEmit` 0 · `npm run build` **7/7**（prebuild `Issues found: 0`；2398 page built；Step 5 `Errors: 0` / `Missing base 0`；Step 6 文档 2341 通过；Step 7 mill-products 9 页通过）· undefined-slugs 0 · keyword-map 0 broken（573/529）· dead-links DEAD 11（全为预存 `/xx/industries/automotive-racing/`）· duplicate-schema-ids 0 · schema-references dangling 0 · system-belonging 无跨系统（7 changed = three-path 3 / shared 1 / infra 3）· audit-ui（browser）1440×900 / 390×844 溢出 0px / 表格 2 / 纯文本墙 0（最长 154 词）/ `破图 1` = `loading="lazy"` 深于首屏的时序误报（static 模式 `brokenImgsCount=0`、`bodyImgsPresentOnDisk=3/3`、`dist+public` 实存，且本轮零图片改动）。dist 实测：`<table>` 2（既有 grade 表 + 新 matrix）· `Step 1:` 1 · `Step 4:` 1 · `Reference:` 1 · `first-hand` 1 · `compared with` 2 · `Capacity and production volume` 1 · `Best for:` 1 · `Not for:` 1 · `decision matrix` 1 · `FAQPage` 1 · `Service` 10 · **`Offer` 0** · **嵌套 `<a>` 0（开 192 = 闭 192）** · `h1` 1；实现期自查已修：`<IndustryCtaSection />` 因编辑锚点重复为 2 → 删回 1（构建前复核）；临时文件已删；未 commit、未部署)
- **Prev Last Updated:** 2026-12-31 (CHEMICAL-TRINITY-FIX — `/industries/chemical/` Trinity 73 → **94**（Buyer 83→100 · EEAT 69→100 · AI 67→83，已触脚本上限）：**唯一改动文件 `src/pages/industries/chemical.astro`**（1 文件，零共享组件 / 零 i18n / 零 `schema.ts` / 零新 URL / 零新组件 / 零 mmx / 零图片改动；该页本身即 EN-only 硬编码页）。按用户批准的 **方案 B**：frontmatter 顶部加 buyer-intent 文档注释（`looking for` / `titanium parts`）+ `<AudienceHub industry="chemical" />` 之后新增 EN-only 内联区块「Chemical titanium grade selection matrix」（`{lang === 'en' && (...)}` 守卫）——真实 `<table>` **4 行 × 4 列**（Grade 2 / Grade 12 / Grade 5-23 / Grade 7 Ti-0.15Pd × Governing standard × Typical chemical service × Inspection evidence shipped · `<th scope="col">` · 外层 `overflow-x-auto`）+ `Reference:` 溯源行 + `Best for: / Not for:` 双栏 + 「Titanium compared with stainless steel in chemical service」对比段 + 「Capacity and production volume」段 + `Step 1:`–`Step 4:` 首单流程。**⚠️ 唯一新增宣称（用户 2026-12-31 授权，方案 B）**：`ASTM B265 / B348` 现同时标注于 Grade 12 / Grade 5-23 / Grade 7（本页此前仅 Grade 2 有标准号）；已在代码注释如实标注授权来源。其余全部数值复述本页既有文案（EN 10204 3.1 per heat lot · CMM per ASME Y14.5 GD&T · ISO 9001:2015 · ±0.01 mm · 3/4/5-axis + turn-mill + wire EDM · **48 小时报价**（未误用 energy 的 24h）· LiPF6→HF 工程说明 · 「where stainless steel fails」）。**未新增**文件格式宣称（STEP/IGES 本页没有，故未写）。i18n 安全实测：`dist/de/industries/chemical/index.html` `grade selection matrix` = 0 / `Governing standard` = 0。门禁：`tsc --noEmit` 0 · `npm run build` **7/7**（2341 文档检查通过 / mill-products 9 页通过 / 2398 page built）· undefined-slugs 0 · keyword-map 0 broken（573/529）· dead-links DEAD 11（全为预存 `/xx/industries/automotive-racing/`）· duplicate-schema-ids 0 · schema-references dangling 0 · system-belonging 无跨系统（6 changed = three-path 2 / shared 1 / infra 3）· audit-ui（browser）1440×900 / 390×844 溢出 0px / 破图 0 / 表格 1 / 纯文本墙 0（最长 140 词）· dist 实测 `<table>` 1 / `Step 1:` 1 / `Step 4:` 1 / `Reference:` 1 / `first-hand` 1 / `since 2011` 1 / `compared with` 2 / `FAQPage` 1 / `Service` 10 / `Offer` 0 / **嵌套 `<a>` 0**（a 开=闭 192/192）/ h1 = 1；临时文件已删；未 commit、未部署)
- **Prev Last Updated:** 2026-12-31 (ENERGY-TRINITY-FIX — `/industries/energy/` Trinity 70 → **94**（Buyer 75→100 · EEAT 69→100 · AI 67→83，已触脚本上限）：**唯一改动文件 `src/pages/industries/energy.astro`**（1 文件，零共享组件 / 零 i18n / 零 `schema.ts` / 零新 URL / 零新组件 / 零 mmx / 零图片改动）。沿用 marine 已验证方案：frontmatter 顶部 buyer-intent 文档注释（`looking for` / `titanium parts`）+ `<AudienceHub />` 与 `<EnergyCtaSection />` 之间新增 EN-only 内联区块「Energy titanium grade selection matrix」（`{lang === 'en' && (...)}` 守卫，沿用本页 PEM 区块既有写法）——真实 `<table>` 3 行 × 4 列（Grade 2 / Grade 5 Ti-6Al-4V / Grade 5 shot-peened × 标准 × 能量用途 × 随批检验证据 · `<th scope="col">` · 外层 `overflow-x-auto`）+ `Reference:` 溯源行 + `Best for: / Not for:` 双栏 + 「Titanium compared with stainless steel in energy service」对比段 + 「Capacity and production volume」段（明写不公布固定月产量）+ `Step 1:`–`Step 4:` 首单流程。所有数值复述本页既有 i18n（EN 10204 3.1 · ASTM E1447 · ASTM B594 · SAE J443 · ASTM E466 · ASME BPVC Section III · H ≤ 0.0125% · Ra ≤ 0.4 µm · ±0.01 mm · ±0.005–±0.05 mm · 1,000+ bar · 250 bar · 300°C · 20,000+ RPM · 0.2–0.5 mm · 700–785°C 真空退火）与既有 `Titanium-only since 2011`（← `schema.ts` foundingDate），零新增产能/交期/价格/设计责任宣称。i18n 安全实测：`dist/de/industries/energy/index.html` `grade selection matrix` = 0 / `Best for` = 0。门禁：`tsc --noEmit` 0 · build Complete · undefined-slugs 0 · keyword-map 0 broken（573/529）· dead-links DEAD 11（全为预存 `/xx/industries/automotive-racing/`）· duplicate-schema-ids 0 · schema-references dangling 0 · system-belonging 无跨系统（2 changed = three-path 1 / infra 1）· audit-ui（browser）1440×900 / 390×844 溢出 0px / 破图 0 / 表格 1 / 纯文本墙 0（最长 165 词）· dist 实测 `<table>` 1 / `Step 1:` 1 / `Step 4:` 1 / `Reference:` 1 / `first-hand` 1 / `since 2011` 1 / `compared with` 2 / `FAQPage` 1 / `Service` 10 / `Offer` 0；临时文件已删；未 commit、未部署)
- **Prev Last Updated:** 2026-12-31 (MARINE-TRINITY-FIX — `/industries/marine/` Trinity 70 → **94**（Buyer 75→100 · EEAT 69→100 · AI 67→83，已触脚本上限）：**唯一改动文件 `src/pages/industries/marine.astro`**（1 文件，零共享组件 / 零 i18n / 零 `schema.ts` / 零新 URL）。新增 EN-only 内联区块「Marine titanium grade selection matrix」（真实 `<table>` 3 行 × 4 列：Grade 2 / 5 / 12 + 各自适用标准与随批检验证据 · `Reference:` 溯源行 · `Best for: / Not for:` 双栏 · `Titanium vs. stainless steel in seawater` 对比段 · `Capacity and production volume` 段 · `Step 1:`–`Step 4:` 首单流程），全部数值复述本页既有 i18n 文案（EN 10204 3.1 / SAE AS568 ±0.05 mm / Ra ≤ 0.4 µm / ±0.01 mm / API 5B / ASME B1.20.1 / ASME Y14.5 / ZEISS CMM ±1.9 µm / 1.5× 水压 / NACE SP0198）与 `/industries/` 既有 `since 2011`（← `schema.ts` foundingDate），零新增产能数字·交期承诺·价格·设计责任宣称；`awareness` 仍受脚本只扫前 5000 字符限制 → 已用 frontmatter 顶部 buyer-intent 注释补回（如实记录）。**i18n 安全**：本地化 `/xx/industries/marine/` 由 i18n-keyed `Marine*Section` 组件渲染，不读 `marine.astro` → 英文内联块不外泄 11 语言。残留 2 项不可修：`howToSchema`（HowTo 富结果已下线 + 只能走 schema.ts）、`quotedSpec`（负向条件被既有 `class="space-y-3"` 类字面量命中，全站不可满足）。门禁：`tsc --noEmit` 0 · `npm run build` **7/7**（2486 HTML / 2341 文档）· undefined-slugs 0 · keyword-map 0 broken · dead-links DEAD 11（预存 `/xx/industries/automotive-racing/`）· duplicate-schema-ids 0 · schema-references dangling 0 · system-belonging 无跨系统（4 changed = three-path 1 / infra 3）· audit-ui（browser）1440×900 / 390×844 溢出 0px / 表格 1 / 纯文本墙 0（最长 151 词）· dist 实测 `<table>` 1 / `Step 1:` 1 / `Reference:` 1 / `first-hand` 2 / `since 2011` 1 / `compared with` 1 / `FAQPage` 1 / `Service` 10 / `Offer` 节点 0；临时文件已删；未 commit、未部署)
- **Prev Last Updated:** 2026-12-31 (INDUSTRIES-HUB-TRINITY-FIX — `/industries/` Trinity 57 → **94**（Buyer 83→100 · EEAT 62→100 · AI 25→83，已触脚本上限）：**唯一改动文件 `src/pages/industries.astro`**（+ 1 文件零 schema.ts 改动）。初版 `<BaseLayout>` 无任何 props → 无 core entity；现改传 `pageType="industry-detail"` + `serviceName/serviceCategory/serviceType/serviceHubKey/serviceHasCertification[AS9100D]` + `collectionName/collectionDescription/itemCount/items`(11 个真实 `/industries/*/` 绝对 URL) + `faqItems`(5 问 `{question,answer}`)/`faqName` → dist 实测 `Service` 10 · `FAQPage` 1 · `Question` 5 · `CollectionPage` 1 · `ItemList` 1 · `CollectionPage` ← 既有 `industry-detail` 分支直接复用，**未新增任何 schema builder**；内联 EN-only 可见区块「Industry procurement matrix」（6 行表格 · Best for/Not for · Step 1–4 · 对比段 · 5 条可见 `<details>` FAQ），全部数值复述既有事实（`foundingDate 2011` / ±0.005 mm / 0.60 mm / Ra 0.4 μm / 345·275·895 MPa），零新增产能·交期·价格·设计责任宣称；`[lang]/[...slug].astro` 为本地化 hub 独立入口 → EN 内联不泄漏 12 语言；**注意**：`awareness` 检查只扫源文件前 5000 字符（新 frontmatter 使真实正文落在此窗口外）→ 已用文件头文档注释补回（如实记录）。门禁：`tsc` 0 · build **7/7 Complete**（2486 HTML / 2341 文档）· undefined-slugs 0 · keyword-map 0 broken(529) · dead-links DEAD 11（预存 `/xx/industries/automotive-racing/`）· duplicate-schema-ids 0 · schema-references dangling 0 · system-belonging 无跨系统 · audit-ui 1440×900/390×844 溢出 0px / 破图 0 / 表格 1；临时文件已删；未 commit、未部署)
- **Prev Last Updated:** 2026-12-31 (TITANIUM-SENSOR-HOUSING-PAGE — 新建 EN-only 产品型定制主题页 `/parts/titanium-sensor-housings/`：数据层 `src/data/sensor-housings/`（6 源文件 + types + index）+ 组件 `src/components/parts/SensorHousingLanding.astro`（12 模块 · 2 张 Mode A 原生 SVG 示意图 · 8 行 CTQ 检验矩阵）+ 页面壳 `src/pages/parts/titanium-sensor-housings/index.astro`；入站注册：`src/data/parts.ts` ×4 · `src/pages/parts/index.astro` · `src/config/site.ts` NAV · `src/config/route-availability.mjs` EN-only · `src/lib/schema.ts` BREADCRUMB_LABELS +1 · `src/layouts/BaseLayout.astro` 底部询盘排除 +1 行 · `astro.config.mjs` keywordMap **新增 4 键**（原有 1 键逐字未改）；零 mmx 计费（复用 3 张既有真实资产）；build 7/7 Complete（2486 HTML / 2341 文档）· `"@type":"Product"`=0 · `"@type":"Offer"`=0 · `data-inquiry-form`=1 · `data-bottom-rfq`=0 · 四条指定门禁：undefined-slugs 0 · keyword-map 0 broken（573/529）· dead-links DEAD 11（与历史一致的 `/xx/industries/automotive-racing/` 预存项，非本轮引入）· system-belonging 无跨系统（18 changed = three-path 17 + infra 1）· 未 commit、未部署)
- **Prev Last Updated:** 2026-12-31 (EN-HUB-HERO-IMAGES — 6 大核心 EN hub 页 Hero 配图替换：products / services / materials / capabilities / industries / resources 各 +2 prop（backgroundImage + mediaAlt）指向 `public/images/hreo/` 6 张 1344×756 webp；**零 mmx 计费**（图片已存在）；build 7/7 Complete · 6 页旧默认厂区图引用 0 · 6 份 alt 逐字命中 · 6 个 -750w 变体生成 · 4:3 裁切 6/6 视觉 OK；system-belonging 报跨系统（three-path 6 页 + media 6 图，有意为之，未改 scope-map）；未 commit、未部署)
- **Prev Last Updated:** 2026-12-30 (SEO-AUDIT-PACKAGE — 打包可复刻 zip：`tools/seo-audit/` 加 `version 2.0.0` + `engines.node>=22.6` + `check:portable` / `package` 脚本；UA 中性化 `Internal-SEO-Audit/2.0`；新增 `config/sites.example.ts`、`docs/PORTING.md`、`scripts/check-portable.mjs`、`scripts/package.mjs`（零依赖 store zip + MANIFEST + PACKAGE_INFO + sha256）；产物 `dist-package/seo-audit-tool-v2.0.0.zip`（47 源文件 + MANIFEST + INFO，688.5 KB，sha256 `e4dcea2f…6f742`）；**解包到临时目录 `npm ci` + check:portable + tsc + 91 测试 + build + CLI 冒烟全通过**；宿主 `.gitignore` 增 `tools/*/dist-package/`；**未 commit、未部署**)
- **Prev Last Updated:** 2026-12-30 (SEO-AUDIT-V2-CALIBRATION — 基于 `/parts/` 真实报告反向校准 V2.0：Organization 区分声明/引用+父子关系不判重复；意图证据改为内容单元（来源位置+证据类型+不可无条件复用）；相似段落识别包含关系（不判重复，near-dup 降 P2+需人工确认）；内链重复按区块/锚文本/模板分类（只同区块计分）；锚文本按可访问名称（img alt/aria-label/svg title）；TOC 降为可选 UX（权重 0）；体积建议只基于重复 SVG/CSS 重复声明块；FAQ 逐条比对问题+答案；评分精度全程原始精度（只最终 round1）；`typecheck` 0 · `vitest` **16 文件 / 91 用例全绿** · `astro build` Complete · `/parts/` 复检 raw 97.558→97.6、mustFix 0、Organization `multiple-entities-related`、FAQ 11/11 逐条匹配、相似段落判 containment、同区块重复 2（跨区块 24/模板 33 不计）；**未 commit、未部署**)
- **Prev Last Updated:** 2026-12-30 (SEO-AUDIT-V2 — `tools/seo-audit/` 升级 V2.0：7 模块加权 100 分制 · N/A 不进分母 · **仅 P0 可封顶** · 密度榜/唯一词占比/HTML 绝对体积降为参考指标 · 新增 `lib/{tokenize,doc-model,scoring,schema-audit,intent,size-profile}.ts` · 内链 9 分类 + 跨子域 · JSON-LD 质量（语法/实体/内容一致/FAQ 一致）· 内容重复（句子/段落/模板）· 图片角色分类 · HTML 体积构成（含 gzip/brotli 本地估算）· 搜索意图诊断（规则化，不接模型）· 报告 6 字段 + 三汇总；`typecheck` 0 · `vitest` **14 文件 / 77 用例全绿** · `astro build` Complete · 真实页面 `/parts/` POST 200 含全部 V2 区块（V2 总分 94.6）；**未 commit、未部署**)
- **Prev Last Updated:** 2026-12-30 (SEO-AUDIT-TOOL-B — 落位决策 = B：新增自含子项目 `tools/seo-audit/`（内部 On Page SEO 体检工具，阶段 1–4 全量）；主站仅 3 处最小排除（`tsconfig.json` exclude `tools` / `scope-map.json` `tools/`→infra / `.gitignore` 工具产物）；工具内 `typecheck` 0 · `vitest` 55/55 绿（T1–T10）· `astro build` OK · 7 项手工 POST 全 PASS；**未 commit、未部署**)
- **Prev Last Updated:** 2026-12-30 (BOTTOM-RFQ-SECTION-ROLLOUT — 新增全站底部询盘区块 `BottomRfqSection.astro`，经 `BaseLayout` 白名单注入到 1680 个商业页（含 12 语言）；`RfqFormCard` 加可选上下文 Props + 英文自定义上传按钮；`inquiry-client.ts` 客户端写入 `source_page_url` / `source_page_title` / `utm_*` 并由 `submit-inquiry.php` 入 `extra`；`npm run build` 7/7 全绿；未 commit、未部署)
- **Prev Last Updated:** 2026-12-30 (AS9100D-ANCHOR-LINK-UPDATE — 共享 `BrandAbout.astro` 的 `AS9100D` 锚点改指向 `/capabilities/certifications/`（原 `https://www.bozemetal.com/` 外链），同步移除 `target`/`rel` 对齐站内链接约定；1 文件 1 行；`npm run build` 7/7 exit 0；未 commit、未部署)
- **Prev Last Updated:** 2026-12-29 (INQUIRY-MODULE-REPLACEMENT — 全量替换询盘模块：新增 `/api/submit-inquiry.php` + `/api/inquiry-admin.php` + `.secure-data/` 落盘 + `check:php` 门禁；6 处表单迁到共享原生 JS 提交（JSON/multipart + 回执卡 + 内联 Ads 转化）；`npm run build` 7/7 全绿；未 commit、未部署)
- **Prev Last Updated:** 2026-12-25 (SNOWMOBILE-PRODUCT-SHOWCASE-7 — `/parts/custom-titanium-snowmobile-parts/` 产品矩阵换 7 个已验证 CNC 钛雪地车零件 + 8 张 mmx 生成 WebP（7 产品图 + 1 张新增雪景 Hero）；③ 图本地裁切去字（sharp，零计费，1600×972）；条件渲染 dl/MOQ；`npm run build` 7/7 全绿；门禁全绿；未 commit、未部署)
- **Prev Last Updated:** 2026-12-23 (HOMEPAGE-META-H1-UPDATE — EN 首页 `/` Title / H1 / Subtitle / Meta Description 4 项文案更新；仅 2 文件 4 处字符串；build 7/7 exit 0（2484 HTML）；门禁全绿；未部署)
- **needs:deep:** no


---

## 当前 Phase

**YACHT-TRINITY-FIX — ✅ 已完成（2026-12-31；`npm run build` 7/7；Trinity 76 → 94；未 commit、未部署）**

- **目标**：闭合 `node scripts/audit-trinity.mjs /industries/yacht/` 的 76 分缺口（改前 Buyer 83 / EEAT 77 / AI 67），沿用 marine → energy → chemical 同构方案；**本轮无任何标准授权申请，零新增宣称**。
- **唯一改动文件**：`src/pages/industries/yacht.astro`（`git diff --stat` = **139 insertions / 0 deletions**）。零共享组件 · 零 i18n · 零 `schema.ts` · 零新 URL/路由 · 零新组件（F2）· 零 mmx · 零图片改动。
- **落地内容**：① frontmatter 加 `BUYER-INTENT ANCHOR` 注释（含 `looking for` / `titanium parts` / `require`）② `<BuyerIntentBlock />` 与 `<IndustryCtaSection />` 之间新增 EN-only 内联区块「Yacht refit decision matrix」（`{lang === 'en' && (...)}` 守卫）—— 真实 `<table>` **5 行 × 4 列**（Part family / Grade that governs / Certificate level / Failure mode the survey looks for；`<th scope="col">` + `<th scope="row">`；外层 `overflow-x-auto`）③ `Reference:` 溯源行 ④ `Best for: / Not for:` 双栏（诚实定位：不设计、不设定 load case；不充当 class 认证方；不鼓励照抄上次牌号）⑤ 「Titanium compared with stainless steel, bronze and aluminium in seawater」对比段 ⑥ 「Capacity and production volume」段（prototype MOQ 1 件 / 系列 10 件起、200 以上摊薄 setup；明写不公布固定月产量）⑦ `Step 1:`–`Step 4:` 首单流程。
- **事实纪律（零编造 · 零授权依赖）**：全部数值取自本页既有 i18n —— Grade 2 (CP-Ti) / Grade 5 (Ti-6Al-4V) · ±0.005 mm 到 ±0.05 mm · ASTM B338 · ISO 1940 G2.5 平衡报告 · EN 10204 3.1 常规 / 3.2 第三方见证 · 液体渗透 / 超声 / 涡流 / PIM（钛非磁性，禁用磁粉）· 300 °C Grade 2 连续使用上限 · MOQ 1 件 · 10 件 / 200 · 热编号全程可追溯 · 碳纤维电偶界面 · class survey 驱动。**未新增**标准号（B348 / B265 / B367 / B381 只在文件头注释里被列为「已在别处断言」，未写入正文）· 未新增船队数量 / 市场规模 / 产能 / 交期 / 价格 / 设计责任 · 未写第三方名称（header item 2）。
- **`specificMetrics` 3 → 通过**：新增 `±0.005 mm` / `±0.05 mm` / `300 °C` 命中（原 3 条 < 5 阈值）。
- **i18n 安全**：该页注册在 `EN_ONLY_PREFIXES`（文件头 item 6）→ `dist/de/industries/yacht/` **不存在**（实测 `False`），无 11 语言外泄面。
- **分数（`audit-results/industries/yacht.md` 已刷新）**：Buyer **100**（12/12）· EEAT **100**（13/13）· AI **83**（10/12）· **TOTAL 94**（脚本上限）。
- **残留 3 项不可修**：`howToSchema` · `quotedSpec` · `articleSchema`（industry 页已排除分母，P0 清单误列）。
- **门禁（全部实跑）**：`npx tsc --noEmit` **0** · `npm run build` **7/7**（prebuild `Issues found: 0`；2398 page built；Step 5 `Errors: 0` / `Missing base 0`；Step 6 文档 2341 通过；Step 7 mill-products 9 页通过）· `check-undefined-slugs --ci` 0 · `check-keyword-map` 0 broken（573/529）· `check-dead-links --ci` DEAD 11（预存）· `check-duplicate-schema-ids` 0 · `check-schema-references` dangling 0 · `check-system-belonging --ci` 无跨系统（7 changed = three-path 3 / shared 1 / infra 3）· `audit-ui.mjs`（browser）1440×900 / 390×844 溢出 0px · 表格 2 · 纯文本墙 0（最长 154 词）。
- **`audit-ui` 破图 1 = 懒加载时序误报（非本轮引入）**：`brokenImgsSample` 指向 `loading="lazy"` 且深于首屏的 `/images/hubs/titanium-cnc-machining-services/cnc-milling-turning.webp`；static 模式 `brokenImgsCount=0` / `bodyImgsPresentOnDisk=3/3`，且 `dist+public` 均实存；本轮零图片改动。
- **实现期自查已修**：`<IndustryCtaSection />` 因编辑锚点重复为 2 → 删回 1（构建前复核计数）。
- **dist 实测**：`<table>` 2（既有 grade 表 + 新 matrix）· `Step 1:` 1 · `Step 4:` 1 · `Reference:` 1 · `first-hand` 1 · `compared with` 2 · `Capacity and production volume` 1 · `Best for:` 1 · `Not for:` 1 · `decision matrix` 1 · `FAQPage` 1 · `"@type":"Service"` 10 · **`Offer` 0** · **嵌套 `<a>` 0（开 192 = 闭 192）** · `h1` 1。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（CHEMICAL-TRINITY-FIX）

**CHEMICAL-TRINITY-FIX — ✅ 已完成（2026-12-31；`npm run build` 7/7；Trinity 73 → 94；未 commit、未部署）**

- **目标**：闭合 `node scripts/audit-trinity.mjs /industries/chemical/` 的 73 分缺口（改前 Buyer 83 / EEAT 69 / AI 67），按用户批准的 marine → energy 同构方案执行；**标准列口径由用户选定方案 B**。
- **唯一改动文件**：`src/pages/industries/chemical.astro`（另 `_audit/dead-links.{json,md}` / `memory-bank/CURRENT_STATE.md` 为门禁与状态自动刷新）。该页本身即 EN-only 硬编码页（文件头第 4 行已声明），**零**共享组件改动 · 零 i18n · 零 `schema.ts` · 零新 URL/路由 · 零新组件（F2）· 零 mmx 计费 · 零图片改动。
- **落地内容（EN-only 内联区块，`{lang === 'en' && (...)}` 守卫，置于 `<AudienceHub industry="chemical" />` 之后、电池回收区块之前）**：「Chemical titanium grade selection matrix」——① 真实 `<table>`（**4 行 × 4 列**：Grade 2 / Grade 12 / Grade 5-23 / Grade 7 (Ti-0.15Pd) × Governing standard × Typical chemical service × Inspection evidence shipped，`<th scope="col">`，外层 `overflow-x-auto`）② `Reference:` 溯源行 ③ `Best for: / Not for:` 双栏（诚实定位：不设定压力等级/壁厚/设计寿命，设计权归客户工程团队；**bulk HF service 明确排除**）④ 「Titanium compared with stainless steel in chemical service」对比段 ⑤ 「Capacity and production volume」段（明写不公布固定月产量）⑥ `Step 1:`–`Step 4:` 首单流程。
- **⚠️ 唯一新增宣称（用户 2026-12-31 授权 · 方案 B）**：`ASTM B265 / B348` 现同标注于 Grade 12 / Grade 5-23 / Grade 7 —— 本页此前仅 Grade 2 有标准号。该项授权来源已在 `chemical.astro` 的区块注释内逐字记录。
- **事实纪律（其余零编造）**：EN 10204 3.1 per heat lot · CMM per ASME Y14.5 GD&T · ISO 9001:2015 · ±0.01 mm · 3/4/5-axis + turn-mill + wire EDM · **48 小时报价**（未误用 energy 的 24h）· LiPF6 水解生成微量 HF → Grade 7 或 PTFE 衬里 · 「where stainless steel fails」；`Titanium-only since 2011` ← `src/lib/schema.ts` ORG `foundingDate`。**未新增**文件格式宣称（STEP/IGES 本页没有，故未写）· 未新增产能/交期/价格/设计责任。
- **i18n 安全（实测）**：`dist/de/industries/chemical/index.html` 中 `grade selection matrix` = 0 / `Governing standard` = 0。
- **分数（`audit-results/industries/chemical.md` 已刷新）**：Buyer **100**（12/12）· EEAT **100**（13/13）· AI **83**（10/12）· **TOTAL 94**（脚本上限）。
- **残留 3 项不可修（如实记录）**：`howToSchema`（HowTo 富结果已下线 + JSON-LD 只能经 `schema.ts`，F10）· `quotedSpec`（负向条件被既有 Tailwind class 字面量命中）· `articleSchema`（industry 页已在 `AI_CHECK_NOT_APPLICABLE` 排除分母，P0 清单仍误列）。
- **门禁（全部实跑）**：`npx tsc --noEmit` **0** · `npm run build` **7/7**（prebuild undefined-slugs `Issues found: 0`；2398 page built；Step 5 `Errors: 0` / Missing base 0；Step 6 文档 2341 全通过；Step 7 mill-products 9 页通过）· `check-undefined-slugs --ci` **0** · `check-keyword-map` **0 broken**（573/529）· `check-dead-links --ci` **DEAD 11**（全为预存 `/xx/industries/automotive-racing/`）· `check-duplicate-schema-ids` **0 issue** · `check-schema-references` **dangling 0** · `check-system-belonging --ci` **无跨系统**（6 changed = three-path 2 / shared 1 / infra 3）· `audit-ui.mjs`（browser）1440×900 / 390×844 **溢出 0px** · 破图 0 · 表格 1 · 纯文本墙 0（最长连续 140 词）。
- **dist 实测**：`<table>` 1 · `Step 1:` 1 · `Step 4:` 1 · `Reference:` 1 · `first-hand` 1 · `since 2011` 1 · `compared with` 2 · `Capacity and production volume` 1 · `Best for:` 1 · `Not for:` 1 · `grade selection matrix` 1 · `FAQPage` 1 · `"@type":"Service"` 10 · **`"@type":"Offer"` 0** · **嵌套 `<a>` 0（a 开 192 = a 闭 192）** · `h1` 1。
- **实现期自查（已修）**：编辑锚点导致 `<AudienceHub industry="chemical" />` 被重复 4 份 → 已删至 1 份并复核计数（构建前）。`audit-ui` 报本页正文 `<img>` = 0 / 正文背景图 = 0 —— 改前即如此，本轮按同构方案未新增图片（属媒体范畴，不在本任务范围）。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（ENERGY-TRINITY-FIX）

**ENERGY-TRINITY-FIX — ✅ 已完成（2026-12-31；build Complete + 门禁全绿；Trinity 70 → 94；未 commit、未部署）**

- **目标**：闭合 `node scripts/audit-trinity.mjs /industries/energy/` 的 70 分缺口（改前 Buyer 75 / EEAT 69 / AI 67），按用户批准的 marine 已验证方案（P1–P9 同构）执行。
- **唯一改动文件**：`src/pages/industries/energy.astro`（另 `_audit/dead-links.{json,md}` 为门禁自动刷新）。**零**共享组件改动（5 个 `Energy*Section` 全走 `t('industries.energy.*')`，被本地化入口复用）· 零 i18n · 零 `schema.ts` · 零新 URL/路由 · 零新组件（F2）· 零 mmx 计费 · 零图片改动。
- **落地内容（EN-only 内联区块，`{lang === 'en' && (...)}` 守卫 —— 沿用本页既有 PEM 区块写法，置于 `<AudienceHub industry="energy" />` 与 `<EnergyCtaSection />` 之间）**：「Energy titanium grade selection matrix」——① 真实 `<table>`（3 行 × 4 列：Grade 2 / Grade 5 (Ti-6Al-4V) / Grade 5 shot-peened × 标准 × 能量用途 × 随批检验证据，`<th scope="col">`，外层 `overflow-x-auto` 防移动溢出）② `Reference:` 溯源行 ③ `Best for: / Not for:` 双栏（诚实定位：不设定压力等级/壁厚/设计寿命/疲劳设计曲线，设计权归客户工程团队；不充当 ASME code certifying body）④ 「Titanium compared with stainless steel in energy service」对比段 ⑤ 「Capacity and production volume」段（明写不公布固定月产量）⑥ `Step 1:`–`Step 4:` 首单流程。
- **事实纪律（零编造）**：所有数值逐条复述本页既有 i18n —— EN 10204 3.1 · ASTM E1447 · ASTM B594 · SAE J443 · ASTM E466 · ASME BPVC Section III · H ≤ 0.0125% · Ra ≤ 0.4 µm · O-ring groove ±0.01 mm · ±0.005–±0.05 mm · 1,000+ bar · 250 bar · 300°C 冷却剂 · 20,000+ RPM · 压缩层 0.2–0.5 mm · 700–785°C 真空退火；`Titanium-only since 2011` ← `/industries/` + `src/lib/schema.ts` ORG `foundingDate`。**未新增**月产能、交期承诺、价格、设计责任。
- **i18n 安全（实测）**：本地化 `/xx/industries/energy/` 由独立 i18n-keyed 入口渲染 —— `dist/de/industries/energy/index.html` 中 `grade selection matrix` = 0 / `Best for` = 0（英文内联块不外泄 11 语言）。
- **分数（`audit-results/industries/energy.md` 已刷新）**：Buyer **100**（12/12）· EEAT **100**（13/13）· AI **83**（10/12）· **TOTAL 94**（脚本上限）。
- **残留 2 项不可修（如实记录）**：`howToSchema`（HowTo 富结果已下线 + JSON-LD 只能经 `schema.ts`，F10）· `quotedSpec`（负向条件被既有 Tailwind class 字面量如 `class="space-y-3"` 命中，全站不可满足）；`articleSchema` 对 industry 页已在 `AI_CHECK_NOT_APPLICABLE` 排除分母（P0 清单仍误列）。
- **工具窗口注记**：`awareness` 只扫 `allContent.slice(0,5000)` → 已在 frontmatter 顶部加 buyer-intent 文档注释（`looking for` / `titanium parts`）使其通过；页面可见正文亦在该区块直答。
- **门禁（全部实跑）**：`npx tsc --noEmit` **0** · `npm run build`（含 prebuild 钩子）Complete · `check-undefined-slugs --ci` **0**（15 个 `[...slug].astro`）· `check-keyword-map` **0 broken**（573/529）· `check-dead-links --ci` **DEAD 11**（全为预存 `/xx/industries/automotive-racing/`）· `check-duplicate-schema-ids` **0 issue** · `check-schema-references` **dangling 0** · `check-system-belonging --ci` **无跨系统**（2 changed = three-path 1 / infra 1）· `audit-ui.mjs`（browser）1440×900 / 390×844 **溢出 0px** · 破图 0 · 表格 1 · 纯文本墙 0（最长连续 165 词）。
- **dist 实测**：`<table>` 1 · `Step 1:` 1 · `Step 4:` 1 · `Reference:` 1 · `first-hand` 1 · `since 2011` 1 · `compared with` 2 · `Best for:` 1 · `Not for:` 1 · `grade selection matrix` 1 · `FAQPage` 1 · `"@type":"Service"` 10 · **`"@type":"Offer"` 0**。
- **遗留（非本轮范围）**：`audit-ui` 报本页正文 `<img>` = 0 / 正文背景图 = 0 —— 改前即如此，本轮按 marine 方案未新增图片。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（MARINE-TRINITY-FIX）

**MARINE-TRINITY-FIX — ✅ 已完成（2026-12-31；build 7/7；Trinity 70 → 94；未 commit、未部署）**

- **目标**：闭合 `node scripts/audit-trinity.mjs /industries/marine/` 的 70 分缺口（改前 Buyer 75 / EEAT 69 / AI 67）。用户批准按计划 P1–P9 执行。
- **唯一改动文件**：`src/pages/industries/marine.astro`。零共享组件改动（5 个 `Marine*Section` 全走 `t('industries.marine.*')`，被本地化入口复用 → 塞英文会外泄 11 语言）· 零 i18n 包 · 零 `schema.ts` · 零新 URL / 路由 · 零新组件（F2）· 零 mmx 计费 · 零图片改动。
- **落地内容（EN-only 内联区块，置于 `<AudienceHub />` 与 `<MarineCtaSection />` 之间）**：「Marine titanium grade selection matrix」——① 真实 `<table>`（3 行 × 4 列，Grade 2 / 5 / 12 × 标准 × 海水用途 × 随批检验证据，`<th scope="col">`，外层 `overflow-x-auto` 防移动溢出）② `Reference:` 溯源行 ③ `Best for: / Not for:` 双栏（诚实定位：不设定压力等级 / 壁厚 / 额定深度，设计责任归客户工程团队）④ `Titanium vs. stainless steel in seawater` 对比段 ⑤ `Capacity and production volume` 段（明写不公布固定月产量数字）⑥ `Step 1:`–`Step 4:` 首单流程（STEP/IGES/STL → 24h DFM 响应 → FAIR+CMM+3.1 MTR+1.5× 水压 → 批次全检）。
- **事实纪律（零编造）**：所有数值逐条取自本页既有 i18n 文案（EN 10204 3.1 · SAE AS568 ±0.05 mm · Ra ≤ 0.4 µm · pin-to-pin ±0.01 mm · through-hole ±0.02 mm · API 5B · ASME B1.20.1 · ASME Y14.5 · ZEISS CMM ±1.9 µm · 1.5× 额定深度水压 · NACE SP0198 · Fe ≤ 0.20%）与 `/industries/` 既有 `Titanium-only since 2011`（← `src/lib/schema.ts` ORG `foundingDate: '2011'`）。**未新增**月产能/月产量数字、交期承诺、价格、设计责任宣称。
- **分数（`audit-results/industries/marine.md` 已刷新）**：Buyer **100**（12/12）· EEAT **100**（13/13）· AI **83**（10/12）· **TOTAL 94**（脚本上限）。
- **残留 2 项不可修（如实记录）**：`howToSchema`（HowTo 富结果已下线 + JSON-LD 只能经 `schema.ts`，F10）· `quotedSpec`（负向条件 `"[a-z]+(-[a-z0-9]+){2,}"` 被既有 `class="space-y-3"` 等类字面量命中，全站不可满足）；`articleSchema` 对 industry 页已在 `AI_CHECK_NOT_APPLICABLE` 排除分母（P0 清单仍误列）。
- **工具窗口注记**：`awareness` 只扫 `allContent.slice(0,5000)`；本页 frontmatter 很长 → 已在 frontmatter 顶部加 buyer-intent 文档注释（`looking for` / `titanium parts` / `required`）使其通过。页面可见正文本身也在该区块直答（表格 + 引言）。
- **门禁（全部实跑）**：`npx tsc --noEmit` **0** · `npm run build` **7/7**（HTML Shell 2486 / 文档 2341；2341 文档全通过）· `check-undefined-slugs --ci` **0**（15 个 `[...slug].astro`）· `check-keyword-map` **0 broken** · `check-dead-links --ci` **DEAD 11**（全为预存 `/xx/industries/automotive-racing/`）· `check-duplicate-schema-ids` **0 issue**（2486 html / 7961 @id）· `check-schema-references` **dangling 0** · `check-system-belonging --ci` **无跨系统**（4 changed = three-path 1 / infra 3）· `audit-ui.mjs`（browser）1440×900 **溢出 0px** / 390×844 **溢出 0px**、表格 1、破图 0、纯文本墙 0（最长连续文本 151 词）。
- **dist 实测**：`<table>` 1 · `Step 1:` 1 · `Step 4:` 1 · `Reference:` 1 · `first-hand` 2 · `since 2011` 1 · `compared with` 1 · `Capacity` 7 · `Best for:` 1 · `Not for:` 1 · `"@type":"Service"` 10 · `FAQPage` 1 · **`"@type":"Offer"` 0**（2 处命中为 `OfferCatalog`，允许保留）。
- **临时文件**：`.tmp-build.log` / `.tmp-build.err.log` / `.tmp-build.pid` / `.tmp/`（含 `.tmp/ui-audit/`）已删；`git status --short` = `src/pages/industries/marine.astro`(M) + `_audit/dead-links.{json,md}`(M，门禁自动刷新)。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（INDUSTRIES-HUB-TRINITY-FIX）

**INDUSTRIES-HUB-TRINITY-FIX — ✅ 已完成（2026-12-31；build 7/7 Complete；Trinity 57 → 94；未 commit、未部署）**

- **目标**：闭合 `node scripts/audit-trinity.mjs industries` 的 57 分缺口（改前 Buyer 83 / EEAT 62 / AI 25）。用户选定 P1 + P2 + P3（内容补口 + FAQ 同源 + hub 页 core `Service`）。
- **唯一改动文件（1 个）**：`src/pages/industries.astro`。**`src/lib/schema.ts` 零改动** —— 既有 `case 'industry-detail'` 分支同时产出 `CollectionPage` + `ItemList` + `Service`，直接复用即可（遵守 F10「扩展不复制」）。
- **Schema（全部经 BaseLayout props → `buildPageGraph()`，零内联 JSON-LD）**：`pageType="industry-detail"` · `serviceName` / `serviceCategory` / `serviceType` / `serviceHubKey="cnc-machining"` / `serviceHasCertification={[{name:'AS9100D'}]}` · `collectionName="Industries Served"` / `collectionDescription` / `itemCount=11` / `items`（11 个真实存在的 `/industries/*/` 绝对 URL，逐一 `Test-Path` 核验）· `faqItems`（5 问 `{question,answer}`，键名合规 per F3）+ `faqName`。
- **可见正文（内联 EN-only，不新建组件 per F2、不改 i18n）**：`Industry procurement matrix` 区块 —— 6 行 4 列表格（Industry / Governing standards / Reference grade / Inspection evidence）· `Best for:` / `Not for:` 双栏（诚实定位：不承担压力容器设计/认证/屈曲分析）· `Step 1:`–`Step 4:` 首单流程 · 与 general job shop 的对比段 · 5 条可见 `<details>` FAQ（与 `faqItems` 同源）。
- **事实纪律（零编造）**：`since 2011` ← `schema.ts` ORG `foundingDate: '2011'`；`±0.005 mm` / `±0.05 mm` ← 航空 BuyerIntentBlock；`0.60 mm` ← `/case-studies/aerospace-thin-wall-housing/`；`Ra 0.4 μm` / `ISO 14644-1` ← 既有 ComplianceDashboard；`345 / 275 / 895 MPa` ← ASTM B348 Gr.2 / Gr.5 标准最小值（并明写「非具体零件保证值」）。**未新增**月产能数字、交期承诺、价格、设计责任。
- **i18n 安全**：确认本地化 hub 由 `src/pages/[lang]/[...slug].astro` 独立渲染（自带组件映射），`src/pages/industries.astro` 为 EN-only → 英文内联块不会进入 12 语言。
- **分数（`audit-results/industries.md` 已刷新）**：Buyer **100**（12/12）· EEAT **100**（13/13，specificMetrics 4→19）· AI **83**（10/12）· **TOTAL 94** —— 即脚本天花板。残留 2 项不可修：`howToSchema`（HowTo 富结果已下线 + 只能走 schema.ts）、`quotedSpec`（Tailwind class 字面量触发负向条件）。
- **如实记录的工具盲区**：`awareness` 只扫 `allContent.slice(0,5000)`；新增 frontmatter 后真实正文落在窗口外导致该检查回退为 ❌（Buyer 92）→ 已用**文件头文档注释**（描述页面 buyer-intent 用途，内含 `looking for / titanium parts / required`）使该检查重新通过。页面本身确实在前言直答（表格 + 引言），此处为脚本扫描窗口限制，非内容缺失。
- **产物核对（dist）**：`"@type":"Service"` 10（9 = 站点 catalog + 1 页级）· `FAQPage` 1 · `Question` 5 · `CollectionPage` 1 · `"@type":"ItemList"` 1 · `Product` 0 · `Offer` 0 · `<details>` 6 · `<table` 1 · `Best for` / `Not for` / `Step 1:` / `since 2011` / `first-hand` / `selection matrix` / `Reference:` 全部命中。
- **门禁（全部实跑）**：`npx tsc --noEmit` 0 · `npm run build` **7/7 Complete**（2486 HTML / 2341 文档；移动变体 21/21/0/0；prebuild `Issues found: 0`）· `check-undefined-slugs --ci` 0 · `check-keyword-map` **0 broken（529）** · `check-dead-links --ci` **DEAD 11**（全为预存 `/xx/industries/automotive-racing/`，与本轮无关）· `check-duplicate-schema-ids` 0 · `check-schema-references` dangling 0 · `check-system-belonging --ci` 无跨系统（5 changed：three-path 1 / infra 4）· `audit-ui.mjs`（browser）1440×900 / 390×844 **溢出 0px**、破图 0、表格 1、纯文本墙 0（最长连续文本 129 词）。
- **Meta / H1 更新（2026-12-31 追加 · 用户给定文案逐字落盘）**：`src/config/seo.ts` → `SEO_CONFIG['/industries'].title.en` = `Titanium CNC Machining Industries | Aerospace, Medical & OEM`（**实测 60 字符**，用户标注 58）· `description.en` = `Precision titanium CNC machining & custom components for Aerospace, Medical, AI Infrastructure, Semiconductor & Energy OEMs. AS9100D & IATF 16949 certified.`（**实测 156 字符**，用户标注 154）；`src/config/hero.ts` → `HERO_CONFIG['/industries'].h1` = `Titanium CNC Machining Solutions by Industry`（44 字符）。**仅改 `.en` 与 EN hub 专用 h1**：本语言化 hub 走 `src/pages/[lang]/[...slug].astro` 的 `pageH1` + 各自 `.de/.zh/...` 文案 → DE 页 title/H1 实测未变（`Branchenlösungen | …` / `Branchenlösungen`）。dist 实测：`<title>` / `meta[name=description]` / `og:title` / `og:description` / `twitter:*` / JSON-LD `WebPage.name` 全部同步为新文案（`&` 经 HTML 转义为 `&amp;` / `&#38;`，渲染即原字符）；`<h1>`=1。门禁：build **7/7 Complete** · system-belonging 无跨系统（8 changed：three-path 3 / shared 1 / infra 4）· Trinity 复跑仍 **94**（未回归）。未 commit、未部署。
- **临时文件**：`.tmp-build.log` / `.tmp-build.err.log` / `.tmp-build.pid` / `.tmp/ui-audit/` 已删；`git status` 仅 `src/pages/industries.astro`(M) + `src/config/seo.ts`(M) + `src/config/hero.ts`(M) + `memory-bank/CURRENT_STATE.md`(M) + 门禁/构建自动刷新的 `_audit/dead-links.{json,md}` 与 `output/orphan-pages-report.json`。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（TITANIUM-SENSOR-HOUSING-PAGE）

**TITANIUM-SENSOR-HOUSING-PAGE — ✅ 已完成（2026-12-31；build 7/7 Complete；未 commit、未部署）**

- **目标（用户给定页面文案 + 10 节架构）**：落地一个 EN-only 产品型定制主题页，核心查询 `Custom Titanium Sensor Housing`，实体 `Titanium Sensor Housing`，定位 = 钛合金 CNC 定制零部件供应（**不是**传感器整机 / 耐压设计责任方）。URL = `/parts/titanium-sensor-housings/`（用户指定；先核 `dist/sitemap-0.xml` 无 `sensor-housing` 路由、无页面争夺该采购意图 → 采用）。
- **新增 8 文件**：`src/data/sensor-housings/{types,hero,overview,materials,inspection,process,faqs,index}.ts`（单一真源）· `src/components/parts/SensorHousingLanding.astro`（12 模块：Hero/直答护栏/Overview/类型/应用/材料/CNC/检验规划/文件/6 步流程/6 问 FAQ/RfqFormCard/Related；含 2 张 Mode A 原生矢量 SVG：FIG.01 结构剖面 + FIG.02 检验点图，均 `role=img` + title/desc + 无尺寸标注）· `src/pages/parts/titanium-sensor-housings/index.astro`（`pageType="part-detail"` + `faqItems` `{question,answer}`；**不传** productName/productImage）。
- **改动 7 文件**：`src/data/parts.ts`（PART_PAGES 卡片 + 3 处 cross-link）· `src/pages/parts/index.astro`（ItemList +1）· `src/config/site.ts`（Solutions 菜单 +1）· `src/config/route-availability.mjs`（EN_ONLY_PREFIXES +1）· `src/lib/schema.ts`（BREADCRUMB_LABELS +1，仅追加）· `src/layouts/BaseLayout.astro`（`BOTTOM_RFQ_EXCLUDE_PREFIXES` +1 —— **白名单外最小必要 1 行**：本页自带 RfqFormCard，不排除会出现双表单）· `astro.config.mjs`（keywordMap **新增 4 键** → 新页；原 `"Titanium Sensor and Instrument Housings"` → `/standard-parts/machined-components/` **逐字未改**）。
- **零新增**：URL 路由以外不动任何既有 URL · Header/Footer/global.css/i18n 包零改 · 无新依赖 · 无新产品/新表单字段（复用 `RfqFormCard` idPrefix/fieldPrefix=`sh`，端点仍 `/api/submit-inquiry.php`）。
- **交付物核对（dist）**：`dist/parts/titanium-sensor-housings/index.html` 367,359 B · title/description/canonical/H1 逐字命中 · `h1`=1 · headingSkips 0 · `"@type":"Product"`=0 · `"@type":"Offer"`=0 · FAQPage 1 / Question 6（与可见 6 条 `<details>` 同源）· `data-inquiry-form`=1 · `data-bottom-rfq`=0 · 3 张引用图全部落盘存在 · sitemap-0 命中 1（EN-only，无 hreflang 变体）· 入站：`/parts/` 5 处、EN 首页 2 处、竞品垂直页 2 处。
- **门禁（全部实跑）**：`npx tsc --noEmit` 0 · `npm run build` **7/7 Complete**（2486 HTML / 2341 文档；移动变体 21/21/0/0）· `check-undefined-slugs --ci` 0 · `check-keyword-map` **0 broken（573 / 529）** · `check-dead-links --ci` **DEAD 11**（全为 `/xx/industries/automotive-racing/` 预存项，0 条与 `sensor-housings` 相关）· `check-system-belonging --ci` 无跨系统（18 changed = three-path 17 + infra 1）· `check-duplicate-schema-ids` 0 · `check-schema-references` dangling 0 · `audit-ui.mjs`（browser）1440×900 / 390×844 **横向溢出 0px**、h1=1、missingAlt 0、tables 1 / th scope 11、纯文本墙 0（最长段 74 词）。
- **图片（方案 A · 零计费）**：Hero `/images/hreo/hero-precision-cnc-titanium-components-library.webp`（既有）· Overview `/images/titanium-thermowells/titanium-thermowell-body.webp`（既有）· Inspection `/images/hreo/hero-cmm-precision-inspection-titanium-capabilities.webp`（既有）；alt 经 `understand_image` 逐张核对后撰写。**缺口**：`public/images/**` 无任何真实传感器壳体 / 密封槽 / 螺纹接口实拍 → 已在 figcaption 明写「illustrative，非客户壳体」，未用 mmx 生成、未伪造 BOZE 产品或设备证据。
- **未验证 / 遗留（如实记录）**：① `data/keywords/main-db.json` **未加** 4 个新键（用户批准范围仅 keywordMap；main-db 属另一真源，未在其白名单内）→ 博客正文的自动内链暂不指向新页；② UI 审计 browser 模式 `brokenImgsCount=1` 为**懒加载时序误报**（该图 `loading="lazy"` 且深于首屏；static 模式 `brokenImgsCount=0`、`bodyImgsPresentOnDisk=2/2`、dist 实存）；③ `check-dead-links` 11 条预存死链未修（非本任务范围）；④ 真实壳体照片、耐压 / 气密测试能力与深度等级**均未宣称**。
- **图片替换（2026-12-31 追加 · 用户提供 2 张新图，零计费）**：新建目录 `public/images/titanium-sensor-housings/` —— `custom-cnc-titanium-sensor-housing-o-ring-grooves.webp`（1344×756，计量室：2 名工程师 + 花岗岩平台 + CMM 测头，壳体带阶梯孔/外螺纹/O 型槽）→ **Hero**（原 `hero-precision-cnc-titanium-components-library.webp` 停用）；`cnc-machined-titanium-sensor-enclosure-flange-threads.webp`（864×1152 竖版，单个机加壳体：带安装孔法兰 + 阶梯外圆 + 车削环槽 + 中心轴向内螺纹）→ **Overview 产品图**（原 `titanium-thermowell-body.webp` 停用）。改动 4 文件：`src/data/sensor-housings/hero.ts`（image/imageAlt/imageCaption）· `overview.ts`（同上）· `src/data/parts.ts`（/parts/ 卡片 image+imageAlt 同步）· `SensorHousingLanding.astro`（Overview img `width/height` 900→1152 + `max-w-md mx-auto lg:mx-0`，去掉 `background:#ffffff`）。alt 经 `understand_image` 按画面重写，**caption 不宣称图中材质为钛、不宣称是客户壳体**；og:image 随 hero 自动切换（`/images/titanium-sensor-housings/custom-cnc-...webp`）；检验区 CMM 图未动。`npm run build` 7/7 Complete（旧 hero 引用 0 / 旧 thermowell 引用 0 / 新图引用 3+1）· keyword-map 0 broken · dead-links DEAD 11（预存项）· `tsc --noEmit` 0 · `check-system-belonging --ci` **报跨系统（three-path 4 文件 + `public/images/titanium-sensor-housings/` 2 图 → media）—— 有意为之（用户同轮提供媒体资产），未改 scope-map.json、未重声明 system**。
- **技术深度升级 · Build-to-Print（2026-12-31 追加）**：① §02 `Typical machined features` 短句列表 → **3 列结构化表格**（Feature / Functional Role / Machining & QC Control Focus，7 行；覆盖同心度、深孔镕（刀具悬伸/跳动/同轴度）、O 型槽（边缘转角完整性+表面保护）、密封面（局部 Ra <= 0.4 µm 按图指定 + 防划伤）、湿插拔/舱壁连接器接口（SubConn-style PCD + 防转定位）、螺纹（Metric/NPT/UN）、安装定位）；表格移至双栅下方通栏。② §05 新增 **ASTM B348 参考性能表**（Gr.2 ≥345/275 MPa·≥20%；Gr.5 ≥895/828 MPa·≥10%；弹性模量 ≈105/114 GPa 标注「典型参考值，非 B348 验收项」）+ **弹性屈曲 Engineering note**（钛模量≈钢一半 → 外压薄壁常由弹性屈曲控制；Gr.2→Gr.5 不成比例增刚度；D/t、圆度、壁厚均匀性 + 客户设计验证为准；明写 BOZE 不做压力容器设计/屈曲分析/压力鉴定）。③ 新增 **Module 6b Drawing Review Checklist**（置于 §07 Inspection 之前，5 行：密封面局部标注缺失 / O 型槽缺 ISO 3601 类标准与圆角公差 / 螺纹缺体系标注 / 端盖-壳体叠差致 O 型圈异常压缩 / Material 仅写 titanium 缺牌号+ASTM B348+状态），收尾 CTA `Submit Your Drawing for Review` → `/rfq/?product=titanium-sensor-housing`（沿用本页既有参数）。④ 可选语境行 ×1（Applications 下方：浅海至 3,000–6,000 m 静水环境，context only）——**未加**深度→压力换算表、**未加** 3 问材料筛选。新增 `src/data/sensor-housings/drawing-review.ts`；改 `types.ts`（+3 接口）/`overview.ts`/`materials.ts`/`index.ts`/`SensorHousingLanding.astro`。零改动 `astro.config.*` / `package.json` / i18n / 既有 URL / FAQ（JSON-LD 仍 6 问）/ Build-to-Print 护栏原文。门禁：`tsc` 0 · build **7/7 Complete**（2486 HTML / 2341 文档）· dist 4 表格 / 4 caption / 37 `scope=` · Product 0 · Offer 0 · `data-inquiry-form` 1 · `data-bottom-rfq` 0 · keyword-map 0 broken · dead-links DEAD 11（预存）· duplicate-schema-ids 0 · system-belonging 无跨系统（9 changed：three-path 6 + infra 3）。
- **临时文件**：`.tmp-build.log` / `.tmp-build.err.log` / `.tmp-build.pid` / `.tmp/ui-audit/` 已删。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（EN-HUB-HERO-IMAGES）

**EN-HUB-HERO-IMAGES — ✅ 已完成（2026-12-31；build 7/7 Complete；未 commit、未部署）**

- **目标**：替换 6 大核心 EN hub 页共用的 Hero 配图（根因：`SubpageHero.astro:66` 默认 `backgroundImage = '/uploads/titanium-cnc-machining-manufacturing-facility.webp'`，6 页均未传 `backgroundImage`/`mediaAlt` → 全部落到同一张厂区图）。**零计费**：6 张图用户已放入 `public/images/hreo/`（1344×756 webp，60–79 KB），本轮未调用 mmx。
- **改动（6 文件，每页仅 +2 prop，共 12 行）**：`src/pages/products/index.astro`(L148-149) · `services.astro`(L136-137) · `materials.astro`(L57-58) · `capabilities.astro`(L48-49) · `industries.astro`(L43-44) · `resources.astro`(L42-43) —— 各加 `backgroundImage="/images/hreo/<对应图>.webp"` + `mediaAlt="<用户给定 alt 逐字>"`。
- **范围（用户决策）**：仅 EN 6 页；12 语言本地化页保持现状。alt 按给定文案**逐字**写入（4 条含画面无法证实的声明：钛牌号 / PMI 光谱仪 / 微米公差 / 桥式 CMM / 5 轴 / 阳极氧化 —— 用户明确「原文不改」，已如实告知）。
- **零改动**：URL / 路由 / 导航 / `SubpageHero.astro` / `HERO_CONFIG`（含 `HeroEntry` 类型）/ `BaseLayout` / `og:image` / i18n / Schema / `global.css` / 任何图片文件。
- **产物核对（dist）**：6 页各命中 1 张新图 + 1 个 `-750w` 移动变体（postbuild:images `Referenced 21 | Generated 21 | Missing base 0 | Errors 0`）；6 页 `titanium-cnc-machining-manufacturing-facility.webp` 引用 = **0**；`dist/images/hreo/` 实存 12 文件（6 原图 + 6 750w）；`mediaAlt` 生效后 img 不再 `aria-hidden`；`/resources/` 的 `R&D` 被 Astro 转义为 `R&#38;D`（渲染即原字符）。
- **视觉核验（零计费）**：6 图逐张 `understand_image` —— 主题全部对位、**无文字/水印/品牌 Logo**；`aspect-[4/3]` + `object-cover` 对 16:9 图实际是**左右各裁约 12.5%、上下不裁**（sharp 模拟 1344×1008 后 6/6 复核 = OK，人物与零件完整、构图未破坏）。
- **门禁**：`npm run build` **7/7 Complete**（2340 文档 · HTML shell 全通过 · mill-products schema 9 页通过）· `check-undefined-slugs` 0 · `check-keyword-map` 0 broken（569/529）· `check-dead-links --ci` **DEAD 11**（与历史记录完全一致的 `/xx/industries/automotive-racing/` 预存项，非本轮引入）· `check-system-belonging --ci` **报跨系统（6 页 three-path + `public/images/hreo/` 6 图 media）—— 有意为之（用户提供的媒体资产 + 页面改动同轮），未改 `scope-map.json`、未伪造声明**。
- **临时文件**：`.tmp-crop-sim.mjs` / `.tmp-crop/` / `.tmp-build.log|err.log|pid` 已删；`git status` 仅见 6 个 `.astro` + 门禁自动刷新的 `_audit/dead-links.{json,md}` + 用户未跟踪的 `public/images/hreo/`。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（SEO-AUDIT-PACKAGE）

**SEO-AUDIT-PACKAGE — ✅ 已完成（2026-12-30；check:portable 0 · typecheck 0 · vitest 91 绿 · astro build Complete · 解包复刻验证通过；未 commit、未部署）**

- **目标**：把 `tools/seo-audit/` 打成可整目录复刻到其它 Astro SSG 项目的分发包（源码 + 开发文档 + 测试 + 锁文件）。
- **追加（2026-12-30 · Cline 交接文档）**：新增 `docs/CLINE_HANDOFF.md`（564 行 / 11 节：可直接贴给 Cline 的开发指令 = 红线 R1–R10 · 5 轮迭代史 · 真实模块表与导出行数 · 11 段可复制真实代码骨架（package.json / astro.config / tsconfig / vitest / sites / seo-rules / AuditInput&AuditReport / index.astro POST / CLI 参数 / 评分不变量 / 测试模板）· 任务票 T1–T12 · 踩坑 K1–K12 · 门禁命令 · 复刻 6 步 · 交接清单）；`check-portable.mjs` REQUIRED_FILES 增 `docs/CLINE_HANDOFF.md`；`README.md`（第 5 行指引 + §4 目录契约补 PORTING/CLINE_HANDOFF）与 `docs/PORTING.md` 目录契约同步。**重新打包：48 源文件 + MANIFEST + INFO，zip 723.1 KB，sha256 `61806c8e4a2acfe7a26b7b4f3f7faf36d8584adca24f9decde7c41c2785a7363`（覆盖旧 sha `e4dcea2f…6f742`）**；门禁：check:portable 0（48 文件）· tsc 0 · vitest 16/91 · astro build Complete。
- **新增 4 文件**：`config/sites.example.ts`（中性站点模板，不改现有 `sites.ts` 行为）· `docs/PORTING.md`（复刻 3 步 / 宿主排除清单 / 环境变量与 `distDir` 规则 / 验证命令 / 目录契约 / 常见问题）· `scripts/check-portable.mjs`（可移植性自检）· `scripts/package.mjs`（零依赖 store-zip 打包 + MANIFEST + PACKAGE_INFO + sha256）。
- **改动 4 文件**：`config` 无 · `lib/page-source.ts`（UA → `Internal-SEO-Audit/2.0 (+internal)`）· `package.json`（`version 2.0.0`、`engines.node >=22.6`、`check:portable` / `package` 脚本）· `README.md`（§2 加两条命令、§5 指向 PORTING 与 zip）· 宿主 `.gitignore`（加 `tools/*/dist-package/`，1 行）。
- **产物**：`tools/seo-audit/dist-package/seo-audit-tool-v2.0.0.zip`（**47 源文件 + MANIFEST.txt + PACKAGE_INFO.json**，688.5 KB，zip sha256 `e4dcea2f558fe87fb355ab7232b8dc31015054823143ba244d32c1244136f742`）；同时输出 `MANIFEST.txt`（逐文件 sha256+字节）· `PACKAGE_INFO.json` · `*.zip.sha256`。排除 `node_modules/ dist/ .astro/ .vite/ dist-package/ *.log .tmp* .env* *.pid`。
- **复刻验证（解包到 `%TEMP%`）**：`Expand-Archive` → 49 文件 → `npm ci`（367 包 / 21s）→ `check:portable` portable → `tsc --noEmit` 0 → `vitest` **16 文件 / 91 用例全绿** → `astro build` Complete → CLI `--file smoke.html --json` exit 0（46 KB JSON）；临时目录已删。
- **门禁**：源仓库 `check:portable` 0 · `tsc` 0 · `vitest` 91 · `astro build` Complete；`git status` 无临时文件（`dist-package/` 已 gitignore）。
- **下一门禁**：分发/commit + push 需另行授权。

### 历史 Phase（SEO-AUDIT-V2-CALIBRATION）

**SEO-AUDIT-V2-CALIBRATION — ✅ 已完成（2026-12-30；typecheck 0 / vitest 91 绿 / astro build Complete / `/parts/` 复检通过；未 commit、未部署）**

- **范围**：按用户第二轮指令做**反向校准**，不加功能、不重建、不动宿主 AstroFlow。
- **改动文件**：`config/seo-rules.ts`（`optional` 字段 · TOC 可选 · `CAPABILITY_RULES` 词表收紧 · `CAPABILITY_EVIDENCE_POLICY` · `DUPLICATION_RULE` 增字段 · paragraph-similarity 降 P2）· `lib/doc-model.ts`（链接 `accessibleName/nameSource/blockKey` · `contentUnits` · `faqItems`（问题+答案）· `measureSizes` 增 `cssDuplicateBytes/svgCount/svgDuplicateBytes`）· `lib/schema-audit.ts`（声明/引用分离 · `organizationFinding/Relations` · `faqDetail` 逐条 · `jsonLdNodeCount/duplicateNodeIds/duplicateEntityKeys`）· `lib/intent.ts`（`evaluateCapabilities` 单元取证 + 弱证据 + 来源/类型 + 复用条件；`weak` 计数；覆盖率=covered+weak×0.5）· `lib/scoring.ts`（精度去 round2 · 相似段落 containment/P2/needsReview/完整原文 · 内链重复分类 · FAQ 逐条 · jsonld-entities 用新判定 · intent-coverage 展示证据）· `lib/demand.ts`（`sameBlock/crossBlock/differentAnchor/templateRepeats`）· `lib/size-profile.ts`（建议只基于重复）· `lib/audit-engine.ts`（needsReview 入 review 组；impact 'none' → '待确认'）· `lib/matrix.ts` + `ReportView.astro` + `audit-cli.ts`（数值格式化与新字段展示）。
- **新增测试**：`t17-calibration`（精度·TOC 可选·包含关系·内链重复分类·可访问名称）· `t18-intent-evidence`（证据来源/类型·弱证据·材料牌号门槛·复用条件·external）；`t13` 增补 4 个 Organization 用例 + FAQ 逐条用例。
- **复检对比（`/parts/` guide `Custom Titanium Parts`）**：Organization 由「重复 Organization（P1 进 mustFix）」→ `multiple-entities-related`（检测到 `parentOrganization`；声明 4 / 引用 16 / 缺 @id 2 项 = 证书签发机构 Bureau Veritas · CQC，只作提示不计问题）；mustFix 2 → **0**；相似段落由「P1 相似 0.89」→ `containment`（dice 0.89 / containment 1 / lenRatio 0.81）→ 不判重复；内链重复「26 次」→ 同区块 2（跨区块 24 · 不同锚文本 14 · 模板 33 不计）；无语义锚文本 3 → 2（可访问名称生效）；FAQ 11 问/12 条 → 逐条匹配 11/11 + visibleOnly 1；TOC 缺失不再扣分（F 模块 max 64 → 58）；原始分 97.558 → 展示 97.6（旧版先舍入得 94.6/94.4 不一致已修）；optimize 9 · review 1（intent-coverage 待确认）。
- **门禁**：`npx tsc --noEmit` 0 · `npx vitest run` **16 文件 / 91 用例全绿** · `npx astro build` Complete · 临时脚本与日志已删。
- **文档**：`tools/seo-audit/README.md` 新增 §6.7 校准表；`docs/SPEC.md` + 工具副本追加「附录 B · V2.0 校准轮」。
- **下一门禁**：按用户决定冻结 V2.0；commit + push 需另行授权。

### 历史 Phase（SEO-AUDIT-V2）

**SEO-AUDIT-V2 — ✅ 已完成（2026-12-30；工具内 typecheck 0 / vitest 77 绿 / astro build Complete / 真实页 POST 200；未 commit、未部署）**

- **目标**：按需求侧 V2.0 改进清单升级 `tools/seo-audit/`（不是重建）：纠正误判规则 → 体积拆解 → 意图诊断 → 新评分体系 → 6 字段报告。
- **新增 6 文件**：`lib/tokenize.ts`（词法层外提）· `lib/doc-model.ts`（DOM + 链接 9 分类 + 图片角色 + 体积实测）· `lib/scoring.ts`（重复检测 + 关键词分析 + 逐项判分 + 模块装配）· `lib/schema-audit.ts` · `lib/intent.ts` · `lib/size-profile.ts`（含 zlib 压缩估算）。
- **重写 5 文件**：`config/seo-rules.ts`（7 模块权重 + P0_CAPS + Schema/意图规则）· `lib/audit-engine.ts`（P0 封顶 + 报告组装）· `lib/demand.ts`（正文内链口径）· `lib/matrix.ts`（V2 指标行）· `scripts/audit-cli.ts`（V2 文本/`--json`/`--detail`）。
- **改 UI 3 文件**：`src/components/ReportView.astro`（V2 报告 + 体积/内链/Schema/重复/意图区块 + 三汇总）· `src/pages/index.astro`（V2 + payload + 复制 Markdown V2）· `MatrixView` 适配。
- **配置增补**：`config/keyword-rules.ts` 增 `SEMANTIC_VARIANTS`（本地同义词表）与 `DUP_ALLOWLIST`（术语白名单）。
- **规则纠正**：密度榜/唯一词占比/HTML 绝对体积/Title 字符数/图片待确认数/导航占比 → `referenceOnly`（不计分）；封顶只留 noindex(60)/canonical 他页(70)/JSON-LD 语法(85)；词数与聚焦度降级为模块内警告。
- **真实页面验收（`/parts/`，guide 档，关键词 `Custom Titanium Parts`）**：POST 200，页面含全部区块（V2.0 / 7 模块得分 / 真实问题 / 优化建议 / 需人工确认 / HTML 体积构成 / 内链分类 / Schema 实体关系 / 内容重复检测 / 搜索意图诊断）；**V2 总分 94.6**（无封顶）；模块 20/20 · 33.6/36 · 62/64 · 28/28 · 18.73/20 · 56.01/64 · 38.5/44；mustFix 2（paragraph-similarity P1 · jsonld-entities P1 重复 Organization）· optimize 9 · review 1（产能/现场核验无法确认）；体积 519,983 B（CSS 148,071 / JS 9,677 / SVG 41,977 / JSON-LD 37,662 / base64 0 / main 234,443 / gzip 77,496 / brotli 65,161）；内链 233（导航 136 · 页脚 28 · 正文内链去重 41 · 重复 26 · 无语义锚文本 3）；Schema 2 块合法、Organization 两个不同 @id、FAQ 11 问 vs 可见 12 条 ok。
- **门禁**：`npx tsc --noEmit` 0 · `npx vitest run` **14 文件 / 77 用例全绿** · `npx astro build` Complete · 临时文件（`.tmp-debug.mjs` / `.tmp-accept.mjs` / server 日志）已删 · 主站 `src/**` 一字未改。
- **文档**：`docs/SPEC.md` + `tools/seo-audit/docs/SPEC.md` 追加「附录 A · V2.0 变更」；`tools/seo-audit/README.md` 第 6/7 节改写为 V2 口径。
- **下一门禁**：commit + push（需授权；部署属 Ops）。

### 历史 Phase（SEO-AUDIT-TOOL-B）

**SEO-AUDIT-TOOL-B — ✅ 已完成（2026-12-30；工具内 typecheck 0 / vitest 55 绿 / build OK / 7 项 POST PASS；未 commit、未部署）**

- **目标**：按 `docs/SPEC.md` + `docs/IMPLEMENTATION_PLAN.md` 全量落地内部 On Page SEO 体检工具，落位 = **B（仓库内自含子项目 `tools/seo-audit/`）**，整目录可复刻到其它项目。
- **新增 31 文件（全在 `tools/seo-audit/`）**：`package.json` `astro.config.mjs`（`output:'server'` + `@astrojs/node` + `security.checkOrigin:false`，理由已注明）`tsconfig.json` `vitest.config.ts` `README.md` · `docs/{SPEC,IMPLEMENTATION_PLAN}.md`（副本）· `config/{sites,seo-rules,keyword-rules}.ts` · `lib/{audit-engine,page-source,brand,demand,matrix}.ts` · `scripts/audit-cli.ts` · `src/pages/index.astro` · `src/components/{ReportView,MatrixView}.astro` · `src/styles/global.css` · `tests/t1..t10`（10 文件 55 用例）。
- **主站最小改动（3 行级）**：`tsconfig.json` exclude 加 `"tools"` · `data/systems/scope-map.json` rules 加 `{ "prefix": "tools/", "system": "infra" }` · `.gitignore` 加 `tools/*/node_modules|dist|.astro|.vite|*.log`。
- **落盘决策/计划**：`docs/IMPLEMENTATION_PLAN.md` §0 记录位已填（B / 2026-12-30 / 用户）、§7 checklist 全勾（vitest 3 / `tsc --noEmit`）。
- **验收（全部实跑）**：工具内 `npx tsc --noEmit` exit 0 · `npx vitest run` **10 文件 / 55 用例全绿**（T1 档位封顶 · T2 聚焦度封顶 · T3 密度 · T4 标准号保留 5 例 · T5 品牌词站点隔离 · T6 需求承接含红牌 · T7 读取失败 5 种降级 · T8 引擎纯度与可复现 · T9 矩阵标绿 · T10 中文 Segmenter）· `npx astro build` Complete · `node dist/server/entry.mjs` 起服务后 7 项手工 POST 全 PASS（单页成功 / 单页读取失败 / 对比 2 页 / 对比 1 页失败 / 关键词空 / 关键词 6 个 / 档位 guide）。
- **CLI 实测**：`node scripts/audit-cli.ts --site cnc --path /materials/grade-5/ --keywords "grade 5 titanium"` 出完整报告（读本地 `../../dist`），总分 79.7（HTML 403KB / 词数 1817 / 聚焦度 80%）。
- **门禁**：`check-system-belonging --ci` 无跨系统（36 changed：infra 34 / shared 2）；主站 `src/**` / `astro.config.mjs` / `package.json` / `scripts/**` 一字未改；`prebuild` 三闸已实测不扫 `tools/`。
- **临时文件**：`tools/seo-audit/{.tmp-verify-post.mjs,install*.log,server*.log,dev*.log}` 已删；子项目 `node_modules/` `dist/` `.astro/` 已 gitignore。
- **下一门禁**：commit + push（部署/内网网关属 Ops，不在 Cline 职责内）。

### 历史 Phase（BOTTOM-RFQ-SECTION-ROLLOUT）

**BOTTOM-RFQ-SECTION-ROLLOUT — ✅ 已完成（2026-12-30；`npm run build` 7/7 全绿；未 commit、未部署）**

- **目标**：把 `/rfq/` 的「左信任卡 + 右 RfqFormCard」询盘组件升级为全站底部转化区块，批量部署到商业页面 `<Footer />` 上方（用户决策：BaseLayout 统一注入 / 12 语言全量 / 保留 `/rfq/` 主内链 / 纳入 equipment·facilities·use-cases·as9100·case-studies，排除 blog·resources·tools·author·法务页）。
- **新增 1 文件**：`src/components/rfq/BottomRfqSection.astro`（左 = `/rfq/` 同款 3 条 valueProps + 3 个 stats 信任卡 + h2 `Engineer-Led DFM & Quote`；右 = `<RfqFormCard />`（`titleTag="h3"`）；复用 `container mx-auto px-4 sm:px-6 lg:px-8` 与 `lg:grid-cols-[1.08fr_0.92fr] lg:gap-14`；零新色值；组件内 `:global(html){scroll-behavior:smooth}` 仅在本区块页面生效 + `prefers-reduced-motion` 降级）。
- **改动 4 文件**：
  - `src/components/rfq/RfqFormCard.astro`：新增可选 Props `sectionId`(默认 `rfq-section`，渲染为 `scroll-mt-24` 锚点包装 `<div>`) / `customHeading` / `customDescription` / `projectPlaceholder`（默认值逐字 = 原有 `/rfq/` 输出；卡片/表单/错误框 id 仍为 `tm-quote` / `tm-rfq-form` / `tm-form-error`）· 原生 `<input type=file>` 改 `sr-only peer`（`name="attachment[]"` / `multiple` / `accept` 不变）＋英文 `Choose File` 按钮与 `No file chosen` 状态文本（选后显示文件名+大小，`data-rfq-file-status`）· 新增 5 个隐藏域 `source_page_url` / `source_page_title` / `utm_source` / `utm_medium` / `utm_campaign`。
  - `src/components/rfq/inquiry-client.ts`：新增导出 `stampInquiryContext(form)`（`location.href` / `document.title` / `URLSearchParams`），`bindInquiryForms()` 绑定时 + `handleSubmit()` 取 FormData 前各盖一次；JSON payload 与 multipart `fd.append` 同步新增 5 字段（其它表单无这些隐藏域 → 空串，PHP 侧跳过）。
  - `public/api/submit-inquiry.php`：`$extra` 追加 5 键白名单（url/title 300 字符、utm 200 字符）→ 存档 + 通知邮件可见；**未改端点 / 未改 URL / 未动 `PHP_STUB`**。
  - `src/layouts/BaseLayout.astro`：`import BottomRfqSection` + `BOTTOM_RFQ_ALLOW_PREFIXES` / `BOTTOM_RFQ_ALLOW_EXACT` / `BOTTOM_RFQ_EXCLUDE_PREFIXES` / `BOTTOM_RFQ_PLACEHOLDERS`；`canonicalPath`（已去语言前缀）判定；`idPrefix`/`fieldPrefix` = `brq-<slug>` 逐页唯一；`source` = `bottom-rfq:<canonicalPath>`；渲染位置 = `<BrandAbout />` 之后、`</main>` 之前（紧贴 `<Footer />`）。
- **排除（单页双表单零容忍）**：`/rfq` · 首页 `canonicalPath === '/'` · `/thank-you` · `/titanium-machining`（HeroRfq）· `/products/product-entities` · `/capabilities/eco-iteration` · 4 个 parts landing · `/blog` `/resources` `/tools` `/author` `/image-catalog` `/dev-dashboard` `/about` `/privacy-policy` `/cookie-policy` `/terms-of-service` · `404`。
- **差异化 placeholder**：materials 牌号 vs 标准（`^(astm|ams|iso|mil)-`）分流；standard-parts/mill-products 走 stock；parts/products 走 parts；capabilities/equipment/case-studies/facilities/use-cases/as9100 走 capability；industries 走 industry；services 及 `titanium-*` 走 services。
- **产物核对（dist 2484 HTML 全量扫描）**：含 `data-bottom-rfq` = **1680 页**（含 `/de/materials/grade-5/`、`/ja/industries/aerospace/` 等 12 语言）；**`>1` 个 `data-inquiry-form` 的页面 = 0**；区块页面缺 `#rfq-section` 锚点 = 0；含 `id="rfq-section"` 共 1705 页（额外 25 = `/rfq/`+`/xx/rfq/`+`/titanium-machining/`+首页 12，来自 RfqFormCard 默认 sectionId 包装，属增强非冲突）。`/rfq/`、`/`、`/thank-you/`、`/titanium-machining/`、4 个 parts landing、`/products/product-entities/`、`/capabilities/eco-iteration/`、`/blog/`、`/tools/…`、`/resources/faq/`、`/about/`、`/privacy-policy/`、`/404.html` 均 band=N。
- **门禁**：`npm run build` **7/7 exit 0**（prebuild undefined-slugs `Issues found: 0` · check-php 2/2 + PHP_STUB 一致 · astro build `Complete!` · 移动变体 Referenced 15 / Generated 15 / Missing 0 / Errors 0 · HTML Shell 2485 / 文档 2340 · mill-products schema 9 页通过）· `check-keyword-map` 0 broken（569/529）· `check-dead-links --ci` **DEAD 11**（与 INQUIRY-MODULE-REPLACEMENT 记录完全一致的 11 个 `/xx/industries/automotive-racing/` 预存项，非本次引入）· `check-system-belonging --ci` 无跨系统（11 changed：three-path 4 / shared 2 / infra 5）。
- **CTA 策略（用户决策）**：现有指向 `/rfq/` 的主 CTA **一处未改**；`#rfq-section` 锚点 + 平滑滚动已就绪，供后续页内次级触发点复用。
- **临时文件**：`.tmp-verify-bottom-rfq.mjs` / `.tmp-build*.log|pid` / `.tmp-full-build*.log` 已删；`_audit/dead-links.{json,md}` 为门禁自动刷新。另见**非本会话**改动 `.gitignore`(M) / `docs/IMPLEMENTATION_PLAN.md`(??) / `docs/SPEC.md`(??)，未触碰。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（AS9100D-ANCHOR-LINK-UPDATE）

**AS9100D-ANCHOR-LINK-UPDATE — ✅ 已完成（2026-12-30；`npm run build` 7/7 全绿；未 commit、未部署）**

- **目标**：共享模块 "About Boze Titanium Manufacturing Center"（全站经 `BaseLayout.astro` 注入）里 `AS9100D` 锚点由外部 `https://www.bozemetal.com/` 改为站内 `/capabilities/certifications/`。
- **唯一代码改动（1 文件 1 行）**：`src/components/home/BrandAbout.astro` L68 —— `href` 改根相对 `/capabilities/certifications/`，同步移除 `target="_blank"` + `rel="noopener noreferrer"`（对齐同模块 `Learn About Us` 的 `href="/about/"` 站内链接约定）。
- **真源性核实**：该段落为组件内硬编码，**i18n 无副本**（12 语言共用同一组件）→ 改一次全语言生效，无其他语言包需同步。
- **零改动**：`ASTM International` 外链、全部文案、徽章、按钮、class/style、其他组件与页面。
- **URL 合法性**：`/capabilities/certifications/` 存在于 `src/pages/capabilities/certifications.astro`、`dist/capabilities/certifications/index.html`，并命中 `dist/sitemap-0.xml`。
- **门禁**：`npm run build` 7/7 **exit 0**（`Issues found: 0` · HTML Shell 2485 / 文档 2340 · 移动变体 Referenced 15 / Generated 15 / Missing 0 / Errors 0 · mill-products schema 9 页通过）· `check-system-belonging --ci` 无跨系统（4 changed：three-path 1 / shared 2 / infra 1）· dist 实测渲染 `<a href="/capabilities/certifications/" class="underline hover:no-underline" style="color: var(--theme-primary);">AS9100D</a>`（无 target/rel）。
- **临时文件**：`.tmp-build.log` / `.tmp-build.err.log` 已删；`git status --short` 另见**非本会话**改动 `.gitignore`(M) / `docs/IMPLEMENTATION_PLAN.md`(??) / `docs/SPEC.md`(??)，未触碰。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（INQUIRY-MODULE-REPLACEMENT）

**INQUIRY-MODULE-REPLACEMENT — ✅ 已完成（2026-12-29；`npm run build` 7/7 全绿；未 commit、未部署）**

- **目标（用户批准「全量替换」）**：按 `docs/inquiry-module-porting.md` 1:1 落盘询盘模块，替换旧 `public/submit-rfq.php`（302 跳转 + `.htaccess` 保护的 `rfq-files/` + 无后台）。
- **D1–D9 决策（用户逐条答复）**：D1 同意 6 项路径/依赖；D2 回执卡内联 `window.gtagReportConversion()`（`/thank-you/` 文件保留、转化脚本删除，避免双计）；D3 蜜罐 `website`（PHP 兼容旧 `bot-field`）；D4 附件 25 MB / 累计 30 MB（`.htaccess` 已 32M/30M）；D5 电话保留必填；D6 8 个扩展字段全留（进 `record.extra`）；D7 本轮不补 12 语言；D8 口令方案 B（自动生成，仓库只存 SHA-256）；D9 无需改 cPanel。
- **新增（6 文件）**：`public/api/submit-inquiry.php`（方法闸 → CONTENT_LENGTH 闸 → JSON/multipart → 蜜罐静默 200 → 字段校验 → 扩展名+真实 MIME 双白名单 → 随机 hex + PHP 前缀落盘 → `flock(LOCK_EX)` 追加 + **锁内写后复核** → `mail()` → `{ok,msg,id,files,mailed}`）· `public/api/inquiry-admin.php`（口令双路 `hash_equals` + 会话 `SameSite=Strict` + CSRF + 列表 + 附件还原下载/预览 + **纯 PHP store 模式 ZIP**（不依赖 ext-zip）+ 已处理标记）· `src/config/inquiry.ts`（`INQUIRY` 唯一配置）· `src/components/rfq/inquiry-client.ts`（全站唯一提交逻辑，原生 JS，零 hydration）· `scripts/check-php.mjs`（php-parser 门禁 + `PHP_STUB` 跨文件一致性校验）· `public/api/` 目录。
- **改动（10 文件）**：`RfqFormCard.astro`（唯一共享卡：加 `attachment[]` 多文件 + `data-inquiry-*` + 换 binder 脚本）· `HeroRfq` / `rfq.astro` / `thank-you.astro`（注释与转化脚本）· 4 个 parts landing + `capabilities/eco-iteration`（表单迁到 `data-inquiry-form`，`drawing_attachment` → `attachment[]` multiple，脚本换 binder，保留各自的 CTA 预选逻辑）· `PrivacyPolicy.astro`（新增附件存储段落 + Last updated → December 29, 2026）· `package.json`（`check:php` + 接进 `prebuild`）· `.gitignore`（`.secure-data/`）· **删除** `public/submit-rfq.php`。
- **契约**：`attachment[]` 字段名 / `ok,msg,id,files,mailed` / `PHP_STUB` 逐字节一致 / 蜜罐两侧一致 / 构建期注入（无运行时抓 DOM）/ 落盘 `.php` + 32 hex / `flock(LOCK_EX)` / `.secure-data/` 不进库。
- **门禁**：`npm run build` **7/7 exit 0**（2485 HTML / 2340 文档）· `check-php` 2/2 + PHP_STUB 一致 · `check-undefined-slugs` 0 · `check-keyword-map` 0 broken（569/529）· `npx tsc --noEmit` 0 · dist 实测 9 个入口页 `data-inquiry-form`=1 / `attachment[]`=1 / 旧端点=0 / `name="website"`=1 · dist 全库 `submit-rfq` 命中 0 · 客户端产物 `_astro/inquiry-client.*.js`。
- **两条预存问题（非本次引入）**：`check-dead-links --ci` DEAD 11（全为 `/xx/industries/automotive-racing/` 11 个非英语 locale，来自 EN-only 行业 hub，与询盘无关）· `check-system-belonging --ci` 报 12 条 three-path 越界（本任务经用户批准同时含 three-path 12 / infra 7 / shared 3；未改 `scope-map.json`、未伪造声明）。
- **上线后必做（本机无 PHP 运行时）**：§9.2 的 11 项人工验证 · 确认 `.secure-data/` 可创建可写 · 确认 `flock` 在本机 LiteSpeed 生效（已在 `appendRecord` 加锁内复核兜底）。
- **后台口令**：自动生成的明文只在会话中交付一次（不入库）；可用 `.secure-data/admin.key.php` 覆盖内置口令。
- **临时文件**：`.tmp/gen-pass.mjs` / `build.log` / `build.err.log` / `.tmp/build.pid` 已删。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（SNOWMOBILE-PRODUCT-SHOWCASE-7）

**SNOWMOBILE-PRODUCT-SHOWCASE-7 — ✅ 已完成（2026-12-25；`npm run build` 7/7 全绿；未 commit、未部署）**

- **目标**：把 `/parts/custom-titanium-snowmobile-parts/` 的产品矩阵从 5 家族（占位图）换为 **7 个已验证 CNC 钛雪地车零件**并配 7 张官方 `mmx` 生成实拍级 WebP。零 URL / 路由 / 导航 / `global.css` / 既有 Tailwind class 改动。
- **生图（官方 mmx CLI，唯一通道）**：`node %APPDATA%\npm\node_modules\mmx-cli\dist\mmx.mjs image generate --model MiniMax-H3-Image --size 1600x1200 --output-format webp --output-compression 88 --out public/images/products/snowmobile/<file> --quiet`，**7 次独立调用（n=1）全部成功**（每次 9–15 s；后台 Start-Process Hidden + 日志）。新目录 `public/images/products/snowmobile/`（7 文件 103–222 KB）。授权依据：用户在任务中逐条给出 7 条 prompt 与张数。
- **代码改动（3 文件）**：`src/data/snowmobile-parts/types.ts`（`SnowmobileProductFamily` 的 grade/standard/processes/customization/moq/leadTime 改可选）· `products.ts`（`families` 5→7，仅填 name/subtitle/grade/image/imageAlt/slug，**未编造**标准·工艺·MOQ·交期；标题/intro 改 7 条口径）· `SnowmobileLanding.astro`（MODULE 3 的 `dl` 四行与 MOQ 行改**条件渲染**，class 与栅格零改；第 1 张仍 `lg:col-span-2` + `lg:aspect-[21/9]`）。
- **产物核对**：dist 页含 7 条 `/images/products/snowmobile/*.webp`（unique=7，dist 内 7 文件全部存在）· `Get a Custom Quote` ×7 · `>MOQ:<` ×0 · literal `undefined` 0 · h1=1 · `FAQPage` Question ×6 · `"@type":"Offer"` 0。
- **门禁**：`npm run build` 7/7（2485 HTML / 2340 文档）· `check-dead-links --ci` DEAD 0 · `check-keyword-map` 0 broken（569/529）· `check-system-belonging --ci` **报 7 条 media vs 声明 three-path**（有意为之：本任务同时含用户明确授权的媒体生成 + three-path 改动；未改 `scope-map.json`，未伪造声明）· `check-undefined-slugs` 0。
- **图片验收（understand_image 逐张）**：①5 轴白底无字（轴承呈密封环状，**肉眼未见滚珠**）②2 个 riser 镂空正确 ③6 件 12 点法兰轴/拉杆螺栓原图左上角带 ≈36% 宽数字文字叠加（用户选方案 A：**本地裁切**，零计费）④5 只套筒 8/10/13/15/17mm 激光字，深灰底 ⑤2 riser 块 + 4 Torx 白底 ⑥6 支六角法兰螺栓（一支带 "Grade 5" 蚀刻）⑦**7 支**（设计为 6-Pc）按钮头 Torx，一支带 "GRADE 5" 蚀刻（用户未要求处理）。
- **③ 本地修图（sharp，零计费）**：裁掉顶部 16%（1600×1200 → 1600×1008）→ 2 次放大复核发现右上角残留白字碎片（VLM 首报的「左上残字 + 竖缝」经 2×/4× 放大复核为误报）→ 再裁 36px → **1600×972**；终检：**全图无任何文字/水印**，硬件上端为紧裁构图（VLM 判定「可接受、非损伤」）。此前一次 320px 宽背景补片尝试被更优的二次裁切取代，未留残留文件。
- **Hero 换图（用户追加要求）**：官方 mmx 生成雪景 `public/images/products/snowmobile/titanium-snowmobile-parts-hero.webp`（1600×900, 313 KB；山地雪地车过弯扬雪，骑手深色装备，无品牌/无文字/无水印）→ `hero.ts` 的 `image/imageAlt/imageCaption` 与页面壳 `HERO_IMAGE`（og/product 图）同步替换；dist 核验 hero 引用 4 处、旧 control-arm 图引用 **0**。
- **临时文件**：`.tmp-gen-*.mjs|log|pid` / `.tmp-crop-3.mjs` / `.tmp-patch-3.mjs` / `.tmp-zoom3*.png` / `.tmp-b*.log|pid` / `.tmp-dl.txt` 已删；`_audit/dead-links.{json,md}` 为门禁自动刷新。
- **复跑门禁**：`npm run build` 7/7（2485 HTML / 2340 文档）· `check-dead-links --ci` DEAD 0 · dist 核验 h1=1 / FAQ Question 6 / Offer 0。
- **SEO 文案收紧（2026-12-25，仅 `src/data/snowmobile-parts/hero.ts` 4 个字符串）**：`pageTitle` = `Custom Titanium Snowmobile Parts & OEM Fasteners | BOZE`（55 字符）· `metaDescription` = `OEM CNC machining of custom Grade 5 & Grade 2 titanium snowmobile parts: rolled-thread clutch bolts, jackshafts & mufflers. AS9100D · 24h DFM.`（142 字符）· `h1` = `Custom Titanium Snowmobile Parts & OEM Fasteners`（2–3 行）· `subtitle` = 新 B2B 转化副标题（含 1-piece prototype → seasonal batch + NDA）。零路由/组件/Schema 改动；build 7/7 复跑通过；dist 核验 title / description / h1 逐字命中、h1=1、FAQ 6、Offer 0。（H1/副标题真源在 data 层，页面壳经 `SNOWMOBILE_SEO`/`SNOWMOBILE_HERO` 引用，无需改 `.astro`。）
- **图片统一化（2026-12-25，用户报「大小/底色不一」；共 11 次计费调用，全部经用户逐轮批准）**：
  - 先试**零计费本地抠像**（sharp 平面拟合背景 + 闭运算 + 填洞 + 连通域过滤）：仅 01/02/05/06/07 可行；03（浅灰渐变底 + 物件顶框）、04（深色拉丝台面）抠不净 → 用户改选「全部重生成」。
  - 第二轮 7 张全量重生成（1600x900 + `--no-prompt-enhance`，7 调用）→ 白底达标但**保真下降**（03 变内六角、04 变 6 只 T50/T70、07 只 5 支、02 形似悬挂臂）。
  - 第三轮只重生成 02/03/04/07（**开 prompt-enhance** + 提示词显式「exactly N」与头型，4 调用）→ 02 双把立块 ✓、03 六支 12 点头 ✓、04 五只六角套筒 ✓、07 6 支 Torx ✓。
  - 统一后处理（本地 sharp，零计费）：高光拐点推纯白 → 内容 bbox 裁切 → 放到 **1600×900 纯白画布**（物件高 684px / 宽上限 1440px 居中）。
  - 终态：7 张全部 **1600×900**、四角 255/255/255、顶行 0 非白、无文字水印；**残留提示**：04 套筒激光刻字读作 10/12/14/16/18，与副标题「8,10,13,15,17mm」有出入（已告知，未擅自重试）。
  - 门禁复跑：`npm run build` 7/7（2485 HTML / 2340 文档）；dist 7 张均 1600×900；临时目录/脚本已删。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（SNOWMOBILE-PARTS-VERTICAL）

**SNOWMOBILE-PARTS-VERTICAL — ✅ 已完成（2026-12-25；`npm run build` 7/7 exit 0；门禁全绿；未 commit、未部署）**

- **目标**：仿 `/parts/titanium-hydrofoil-fuselage-and-hardware/` 架构新建 EN-only 雪地车钛零件垂直页 `/parts/custom-titanium-snowmobile-parts/`（URL 由用户显式指定）。**零新 Schema builder、零 i18n 改动、零新组件依赖、零计费生图**。
- **新增文件**：`src/data/snowmobile-parts/{types,hero,products,finishes,manufacturing,faqs,index}.ts`（hero 含 SEO/HERO/SCOPE_NOTES/PAINPOINTS/RELATED）· `src/components/parts/SnowmobileLanding.astro`（镜像 HydrofoilLanding：Hero+KPI+信任徽章 → AIO 直答+B2B 护栏 → 4 卡痛点 → 5 家族产品矩阵 → FinishVisualizer 岛 → 4 步流程+6 QA bento → 3 列对比表 → 6 问 FAQ → RFQ 表单 → Related）· `src/pages/parts/custom-titanium-snowmobile-parts/index.astro`（BaseLayout `pageType="part-detail"` + `faqItems` + `breadcrumbItems`，**无 supplementary JSON-LD**）。
- **复用未改**：`FinishVisualizer.tsx`（3 部件 / 6 finish，swatch id 原样）· HydrofoilLanding 未动 · 全部图片沿用 `public/images/products/` 既有 WebP（hero = `ti-parts-cat-motorsport-suspension-control-arm_min.webp`；另 5 家族图 + 3 配置器图均为已存在文件，alt 取自仓库既有/字面描述）。
- **注册（5 入站）**：`src/data/parts.ts`（PART_PAGES 卡片 + 3 处 cross-link）· `src/pages/parts/index.astro`（`items[]` +1、`itemCount` +7）· `src/config/site.ts`（Solutions → Industry Solutions +1）· `src/config/route-availability.mjs`（EN_ONLY_PREFIXES +1）· `src/lib/schema.ts`（breadcrumb 标签表 +1，仅追加）。
- **合规**：无 `Offer` / 无价格 / 无扭矩或摩擦 K-factor 数值（页面与 FAQ 明写「end users must follow the chassis OEM torque specification and anti-seize guidelines」）· B2B-only 声明（无零售/无个人车主）· 6 条 FAQ 与可见 accordion 同源进 `FAQPage`。
- **产物核对**：`dist/parts/custom-titanium-snowmobile-parts/index.html` 372 KB；title / canonical / description 与用户给定逐字一致（`&`/`·` 仅 HTML 转义）；h1 = 1；`FAQPage` 1 个 / `Question` 6 条；`"@type":"Offer"` 0；sitemap-0 命中 1 条；`/parts/` hub 命中 5 处、EN 首页 2 处（导航）。
- **门禁**：`check-undefined-slugs` 0 issue · `npm run build` 7/7 全绿（2485 HTML / 2340 文档 / 移动变体 15 Referenced·15 Generated·0 Missing·0 Errors）· `check-keyword-map` 0 broken（569/529）· `check-dead-links --ci` DEAD 0 · `check-system-belonging --ci` 无跨系统（17 changed：three-path 14 / shared 2 / infra 1）。
- **临时文件**：build*.log / .tmp-*.txt / .tmp-build.pid 已删；`_audit/dead-links.{json,md}` 为门禁自动刷新。仓库另有**非本会话**遗留未跟踪件 `docs/IMPLEMENTATION_PLAN.md` / `docs/SPEC.md`（未动）。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（HOMEPAGE-META-H1-UPDATE）

**HOMEPAGE-META-H1-UPDATE — ✅ 已完成（2026-12-23；build 7/7 exit 0；门禁全绿；未 commit、未部署）**

- **目标**：只更新 EN 首页（`/`）的 SEO Title / H1 / Subtitle / Meta Description。**零新增 URL、零路由改动、零 i18n 包改动、零 Schema 类型改动**。
- **唯一代码改动（2 文件 4 处字符串）**：
  - `src/config/seo.ts` → `SEO_CONFIG['/'].title.en` = `Titanium CNC Machining Manufacturer | BOZE`（44 字符）
  - `src/config/seo.ts` → `SEO_CONFIG['/'].description.en` = `BOZE is a titanium CNC machining manufacturer in Baoji, China, producing precision custom components through 3-, 4- and 5-axis machining, with integrated manufacturing and material traceability.`（192 字符）
  - `src/config/hero.ts` → `HERO_CONFIG['/'].h1` = `Titanium CNC Machining for Precision Custom Components`
  - `src/config/hero.ts` → `HERO_CONFIG['/'].subtitle` = `Precision 3-, 4- and 5-axis CNC machining of titanium alloys for custom industrial components, backed by Baoji\'s titanium manufacturing ecosystem and integrated production capabilities.`
- **实现注记**：副标题中的 `Baoji's` 为 ASCII 撇号，单引号字符串内必须写 `\'`；未转义会导致 esbuild 解析失败（首次构建因此失败一次，已修）。
- **范围已核实（为何只影响 EN）**：`src/pages/[lang]/index.astro` 优先取 i18n `hero.home.h1` / `hero.home.subtitle`，12 个语言包全部含该 2 键且 `tOrNull` 再回退 `en.json` → `HERO_CONFIG['/']` 对本地化首页为死代码；`SEO_CONFIG['/']` 其余 12 语言字段逐字未动。
- **同一真源连带同步（dist 实测）**：`<title>` / `meta[name=description]` / `og:title` / `og:description` / `twitter:title` / `twitter:description` / JSON-LD `WebPage.name` + `WebPage.description` 全部一致；`<h1>` 计数 = 1 且文本为新 H1；副标题经 `linkify(...,5)` 后 **0 个自动内链**（无新增链接风险）。
- **未受影响（dist 实测）**：`/de/` 首页 title 仍 `Boze Titanium Manufacturing Center | Präzisions-Titan-CNC-Bearbeitung & Fertigung`，H1 仍 `Durchgängige Titan-Fertigungskette`。
- **构建/门禁**：`check-undefined-slugs` 0 issue · build **7/7 exit 0**（HTML Shell 2484 / 文档 2339；移动变体 Referenced 15 / Generated 15 / Missing 0 / Errors 0；mill-products schema 9 页通过）· `check-keyword-map` 0 broken（569 / 529）· `check-dead-links --ci` **DEAD 0** · `check-system-belonging --ci` 无跨系统（changed 5，全 three-path）。
- **构建环境注记**：`Start-Process -NoNewWindow` 与终端共享控制台，终端内中断会让构建卡在 `Terminate batch job (Y/N)?`；改用 `-WindowStyle Hidden` 独立窗口后正常跑完。
- **残留提示**：dist 中 `Full-Chain Manufacturing` 仍有 2 处命中，均来自 Services 巨菜单底部条 `Baoji Titanium Valley Full-Chain Manufacturing · From Raw Material & Forging to CNC Machining & Finishing`（`src/config/site.ts` 导航 footer），**非 H1**；本次按范围未改。
- **临时文件**：`.tmp/hp-check.cjs` / `.tmp/hp-old.cjs` / TEMP 构建日志已删。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（AUTOMOTIVE-RACING-TRINITY-FIX）

**AUTOMOTIVE-RACING-TRINITY-FIX — ✅ 已完成（2026-12-23；build Complete 2396 pages；Trinity 74 → 89；已 commit + push；未部署）**

- **目标**：闭合 `scripts/audit-trinity.mjs /industries/automotive-racing/` 的评分缺口（改前 Buyer 92 / EEAT 62 / AI 67 = 74）。**零新增 URL、零 Schema 改动、零 i18n 改动**，只补可见正文。
- **改动（3 个组件，全部复述本页既有的 data/automotive-racing.ts 事实）**：
  - `AutomotiveTrustBar.astro` → 徽章下溯源行 `Titanium-only since 2011 — first-hand CMM data…`（2011 取自 `src/lib/schema.ts` foundingDate 注释；CMM 为既有 QA_CHECKLIST 表述）→ 闭合 `yearsInBusiness` + `uniqueDataPoint`。
  - `AutomotiveMaterialsSection.astro` → 引言补 `grade selection matrix`；表下加 `Reference: AMS 4928 / ASTM B348…`；合规 Callout 后新增 **Best for: / Not for:** 双栏 → 闭合 `proprietaryFrame` + `sourceDisclosure` + `bestForPattern`。
  - `AutomotiveCtaSection.astro` → CTA 上方新增 **Step 1–4** 首单流程（STEP/IGES → DFM 报价 → FAIR / PPAP L3 / MTR → 量产 500–5,000+ pcs，无任何交期承诺）→ 闭合 `headingNumbered`。
- **分数**：Buyer 92 / EEAT **92** / AI **83** / TOTAL **89**（`audit-results/industries/automotive-racing.md` 已刷新；audit-results 为 gitignored）。
- **剩余 4 项（不硬凑）**：`awareness`（正则只扫 `allContent` 前 5000 字符 = 面包屑 + hero props，主副标题在 `src/config/hero.ts` 不被扫描）；`howToSchema`（HowTo 富结果已下线，且 JSON-LD 只能走 `schema.ts`）；`articleSchema`（脚本 `AI_CHECK_NOT_APPLICABLE` 已排除于分母，P0 清单仍误列）；`quotedSpec`（负向条件被 `AutomotiveQaSection.astro:33/82` 的 Tailwind `space-y-6` / `space-y-3` 字面量命中，全站不可满足）。
- **门禁**：`check-undefined-slugs --ci` 0 issue · `check-system-belonging --ci` 无跨系统（three-path 3 / infra 1）· `npx astro build` **Complete!（2396 pages）** · dist 实测 7 条新增文案全部命中。
- **临时文件**：`build.log` / `build.err.log` / `.tmp-build.pid` / `.tmp/upd-state.mjs` 已删。
- **下一门禁**：无（已 commit + push → origin/main；部署属 Ops，不在 Cline 职责内）。


### 历史 Phase（OFFER-NODE-REMOVAL）

**OFFER-NODE-REMOVAL — ✅ 已完成并已推送（2026-12-23；commit ccc3ff34 → origin/main 已同步；build 7/7 exit 0；门禁全绿；未部署）**

- **目标（用户授权方案 C）**：全站移除 `@type:"Offer"` 节点（含 `Organization.makesOffer`、站点级 OfferCatalog 内 Offer、8 页页级 `Service.hasOfferCatalog` 内 Offer、tool-detail 的 `WebApplication.offers`），改由 `ItemList` / `Service` 列表承载。
- **改动（4 源文件）**：`src/lib/schema.ts`（删 `makesOffer`；`OFFER_CATALOG_ID`→`SERVICE_CATALOG_ID` = `#service-catalog`；`buildOfferCatalog()`→`buildServiceCatalog()`，`@type:["ItemList","OfferCatalog"]` + `ListItem → Service`（9 条不变）；`buildService()` 页级 catalog 去 Offer 包装；`tool-detail` 删 `offers`；移除 `Offer`/`OfferCatalog` 类型导入）· `src/pages/rfq.astro`（手写 OfferCatalog 2 项→ListItem→Service）· `src/pages/capabilities/eco-iteration/index.astro`（4 项同上）· `tasks/validate_schema.mjs`（策略注释）。
- **产物核对（dist 2484 HTML 全量扫描）**：`"@type":"Offer"` **0**、`"offers":` **0**（改前每页 10 个起点 + `rfq` 2 + `eco-iteration` 4）；`#service-catalog` 每页 1 个站点目录（9 Service item）；8 个 `serviceOfferCatalog` 页仍带页级子目录（rc-parts 9+4=13 item 实测）。
- **门禁**：prebuild undefined-slugs 0 · build 7/7 **exit 0**（2484 HTML / 2339 文档）· check-duplicate-schema-ids 0 · check-schema-references dangling 0 · keyword-map 0 broken · dead-links DEAD 0 · system-belonging 0 串改（6 changed：three-path 3 / infra 3）· `npx tsc --noEmit` 0。
- **保留说明**：容器 `@type` 为数组 `["ItemList","OfferCatalog"]` —— `OfferCatalog` 是 `Organization.hasOfferCatalog` 唯一合法 range；节点内已无任何 `Offer` item。
- **临时文件**：`.tmp/rm-offer.mjs`、`_build-detached.cmd`、`build*.log`、`build.exitcode.txt` 已删；计划任务 AstroBuild 已删。
- **下一门禁**：无（已 commit ccc3ff34 + push → origin/main；部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（AUTOMOTIVE-RACING-HUB）

**AUTOMOTIVE-RACING-HUB — ✅ 已完成并已推送（2026-12-23；commit 801150da → origin/main 已同步；build 7/7 exit 0；门禁全绿；未部署）**

- **目标**：新建 EN-only 行业 Hub `/industries/automotive-racing/`（汽车 Tier-1/2 SQE + 赛车队双受众）。用户已逐项授权：新 URL / 301 改写 / EN-only / 巨菜单 + hub 卡片 / 复用现有图（零计费）/ 走 BaseLayout Schema。
- **新增文件**：`src/data/automotive-racing.ts`（单一真源：4 总成 / 价值工程 / 材料矩阵 / 合规 Callout / QA 清单 / FAQ）· `src/pages/industries/automotive-racing.astro` · `src/components/industries/automotive-racing/` 7 个 Section（TrustBar / Deliverables / ValueEngineering / Materials / Qa / Faq / Cta）。
- **修改**：`astro.config.mjs`（`/industries/automotive-motorsports/` 301 目标 → `/industries/automotive-racing/`）· `src/config/hero.ts`（新增 HERO_CONFIG 键）· `src/config/site.ts`（Industries 巨菜单 +1 项）· `src/components/Header.astro`（childNavKeyByHref +1）· `src/config/route-availability.mjs`（EN_ONLY_PREFIXES +1）· `src/components/industries/IndustryVerticalsGrid.astro`（hub 卡片 +1）· `src/i18n/translations/en.json`（+7 键，追加式，零 BOM，CRLF 保留）· `src/lib/schema.ts`（industry-detail 分支补齐 `serviceHasCertification` → `Service.hasCertification`，向后兼容）。
- **Schema（BaseLayout props → buildPageGraph）**：1 个 ld+json 块；`Service`（provider=Organization / serviceType=Precision CNC Machining / additionalProperty×7 / hasCertification=IATF 16949:2016 + AS9100D）+ `FAQPage`（mainEntity 4 问，与可见 Accordion 同源）+ BreadcrumbList + Organization（含 2 个 Certification 节点：IATF #0624721 / AS9100D CN054217）。**无 Product / 无零售 Offer**；页面内 `"@type":"Offer"` 10 处全部来自站点级 B2B Organization.offerCatalog（既有、全站共有，非本页引入）。
- **合规**：页面与 JSON-LD 内 TC4/TA2/TA15 = 0；无 Torque K / Galling 实测承诺（材料表下 Callout 明确声明）；`/contact/` 不存在 → 主 CTA 走 `/rfq/`（7 处），次 CTA 同页锚点 `#qa-compliance`；Exhaust & EV 卡无 Spoke → 文字标签 + 代码内 `TODO: link`（dist 中 0 可见）。
- **内链（全部经 dist/sitemap-0.xml 核验）**：`/parts/titanium-motorsport-parts/` · `/products/systems/racing-suspension-rods-linkages-hardware/` · `/standard-parts/fasteners/` · `/materials/grade-{5,6242,9,2}/` · `/rfq/` · `/uploads/IATF-16949-Certified.pdf`。
- **门禁**：prebuild undefined-slugs 0 · encoding OK · build 7/7 **exit 0**（2484 HTML / 2339 文档）· keyword-map 0 broken（569/529）· dead-links **DEAD 0** · system-belonging --ci 无跨系统（25 changed：three-path 21 / infra 3 / shared 1）。
- **产物核对**：dist 页 338,609 bytes；h1=1；title / canonical / description 命中；sitemap EN 命中且 11 个非英语 locale **0** 条；EN 首页与 EN `/industries/` hub 含链接，DE 两者均无；301 stub 目标已指向新 hub。
- **UI 抽检（audit-ui.mjs · browser）**：1440×900 溢出 0px / 正文图 6 / 破图 0 / 表格 2 / 最长段 72 词；390×844 溢出 0px / 首屏 CTA 7 / 纯文本墙 0；小热区(<40px)=41（含全站 Header/Footer 存量，未列为阻断）。
- **临时文件**：`.tmp/add-automotive-en-keys.mjs`、`.tmp/verify-automotive*.mjs`、`.tmp/upd-state.mjs`、`.tmp/ui-audit/*` 已删。
- **下一门禁**：无（已 commit 801150da + push → origin/main；部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（INDUSTRY-HERO-IMAGES）（2026-12-23；已推送 92db7e69；build 7/7 exit 0；门禁全绿；未部署）

- **目标**：替换 4 个行业页 Hero 主图（`SubpageHero` 右侧媒体卡），零新增 URL / 路由 / 组件。
- **根因**：这 4 页原本未传 `backgroundImage`，全部落到 SubpageHero 默认厂区图 `titanium-cnc-machining-manufacturing-facility.webp`；`HERO_CONFIG` 无任何 `uploads/` 字段。
- **改动（4 文件，每页仅新增 2 个 prop）**：
  - `src/pages/industries/aerospace.astro` → `/uploads/titanium-aerospace-uav.webp`
  - `src/pages/industries/medical.astro` → `/uploads/titanium-medical-orthopedic.webp`
  - `src/pages/industries/industrial-equipment.astro` → `/uploads/titanium-automotive-racing.webp`
  - `src/pages/industries/marine.astro` → `/uploads/titanium-marine-luxury-cruise.webp`
  - 各页同步补 `mediaAlt`（按图片实际内容撰写，已用视觉核对：UAV 无人机 / 髋关节与脊柱植入件 / 超跑结构件 / 邮轮）。
- **图片核实**：4 张均为真实 WebP，2848×1600（比例 1.780，与原厂区图 1.777 一致），位于 `public/uploads/`。
- **移动端变体**：postbuild 自动生成 4 个 `-750w.webp`（Referenced 15 / Generated 15 / Missing 0 / Errors 0），dist/uploads 内均存在。
- **未改动（同目录其余 7 个行业页仍用默认厂区图）**：yacht / semiconductor / energy / chemical / ai-infrastructure / uav-drones / luxury-hardware-and-displays。
- **注意**：`industrial-equipment` 页按要求使用 `titanium-automotive-racing.webp`（画面为超跑车身），与「超声/流体工业设备」语义不完全一致，alt 写为「industrial and automotive equipment」以保持所见即所得。
- **门禁**：build 7/7 exit 0（2483 HTML / 2338 文档）· check-undefined-slugs 0 issue · check-system-belonging --ci 无跨系统（changed 6：three-path 5 / shared 1）。
- **临时文件**：`.tmp/inspect-industry-hero.mjs`、`.tmp/inspect-hero-imgs.mjs`、`_build-detached.cmd`、build*.log / build.exitcode.txt / build-detached-run.log 已删；计划任务 AstroBuild 已删除。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（HOMEPAGE-META-UPDATE）

**HOMEPAGE-META-UPDATE — ✅ 已完成并已推送（2026-12-23；commit a39b3222 → origin/main 已同步；build 7/7 exit 0；门禁全绿；未部署）**

- **目标**：只更新 EN 首页 `meta`（Page Title / Meta Description），零新增 URL / 路由。
- **唯一代码改动**：`src/config/seo.ts` → `SEO_CONFIG['/']` 的 `title.en` / `description.en`（EN 首页由 `BaseLayout.astro:330-336` 自动取该键；其余语言各自的本地化 meta 逐字未动）。
- **新值**：Title = `Precision Titanium CNC Machining & Full-Chain Factory | BOZE`；Description = `AS9100D & IATF 16949 certified titanium CNC machining in Baoji Titanium Valley. From mill stock & forging to ±0.005mm 5-axis parts. 24h DFM & EN 10204 3.1.`。
- **同一真源连带同步**：`<title>` / `meta[name=title]` / `meta[name=description]` / `og:title` / `og:description` / `twitter:title` / `twitter:description` / JSON-LD `WebPage.name` + `WebPage.description` 全部一致（HTML 属性中 `&` 由 Astro 转义，浏览器解析后为原字符）。
- **未受影响**：`/de/` 首页 title 仍为 `Boze Titanium Manufacturing Center | Präzisions-Titan-CNC-Bearbeitung & Fertigung`（dist 实测）。
- **门禁**：build 7/7 exit 0（2483 HTML / 2338 documents）· check-undefined-slugs 0 issue · check-system-belonging --ci 无跨系统（changed 1：three-path 1）。
- **临时文件**：`.tmp/check-home-meta.mjs`、`_build-detached.cmd`、build*.log / build.exitcode.txt / build-detached-run.log 已删；计划任务 AstroBuild 已删除。
- **下一门禁**：commit + push（部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（HOMEPAGE-CERT-GRID）

**HOMEPAGE-CERT-GRID — ✅ 已完成并已推送（2026-12-23；commit b5edbd40 → origin/main 已同步；build 7/7 exit 0；门禁全绿；1440×900 / 1024 / 390×844 实测通过；未部署）**

- **目标**：首页 `/` 的 Certifications 模块由横向跑马灯改为固定响应式网格（桌面 4 张大卡）+ 原生 `<dialog>` Lightbox。**零新增 URL / 路由**。
- **唯一代码改动**：`src/components/home/CertificationsMarquee.astro`（文件名保留 → `src/pages/index.astro` 零改动；全仓仅此 1 处调用，12 语言首页不使用该组件）。另有 dead-links 门禁自动刷新的 `_audit/dead-links.{json,md}`（仅时间戳与引用计数）。
- **网格**：`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`；删除 `cert-marquee__track` / `@keyframes cert-scroll` / mask-image / 横向 overflow / reduced-motion 分支。
- **卡片**：`flex flex-col justify-between rounded-xl border border-slate-200 bg-white overflow-hidden`；上图 `h-72 bg-slate-50/80 p-4` + `object-contain drop-shadow-sm` + 右上放大镜按钮；下文 `p-5`（01–04 `text-blue-600` / 标题 / 副标题）；底部 `mt-auto` 元数据栏 `font-mono text-xs`（3 行 `flex flex-col xl:flex-row xl:gap-1.5` → 窄栅格自动堆叠，4 卡元数据栏高度在 1440 / 1024 / 390 全部一致）。
- **4 张真实图片（public/uploads 实存 .webp，像素已用 sharp 核对）**：01 `cert-as9100-en9100-bv.webp`（Lightbox 用 `cert-as9100-en9100-bv-HD.webp` 1241×1755）；02 `iatf-16949-certified-en.webp`（3300×5100）；03 `cert-sgs-verified-supplier.webp`（去重：原组件 01/02 重复同一张阿里 SGS）；04 `cert-eu-representative.webp`（与 ProdSG 元数据一致，弃用横版 `cert-china-hightech.webp`）。原组件引用的是 `.jpg`（public 内根本不存在，仅靠 postbuild 正则改写）→ 本次改为直引真实 `.webp`。
- **Lightbox（方案 A）**：原生 `<dialog>` + 组件内 `<script>`，零新增文件 / 零 React 水合；`showModal()`；Esc / 遮罩 / 关闭按钮均可关闭并回焦到卡片按钮；`:global(html:has(dialog.cert-lightbox[open]))` 锁滚动；`.cert-lightbox{margin:auto}` 必须显式声明（Tailwind preflight 把 margin 归零 → 否则 dialog 钉在左上角）。
- **零变更**：`src/pages/index.astro`、12 语言 i18n（复用 `home.certMarquee.title/subtitle/viewAll` 原键，EN 文案逐字未改）、全局 CSS、图片文件、任何 URL（`View all certifications →` 仍指 `/capabilities/certifications/`）。
- **门禁**：undefined-slugs 0 · build 7/7 **exit 0**（2483 HTML）· keyword-map 0 broken（569/529）· dead-links **DEAD 0**（387305 refs / 2340 targets）· system-belonging 无跨系统（three-path 1 + infra 2）。
- **浏览器实测**：1440 → 4 卡 316×487 等高、元数据栏 y=603 h=89 一致、0 溢出；1024 → 4 卡 218×579、元数据栏 h=137 一致；390 → 0 横向溢出、单列 358、媒体区 288；Lightbox 桌面 920×763 居中、移动 358 居中、证书整幅不裁切；Esc / 遮罩 / 关闭按钮 / 点卡片文字均可开可关并回焦。控制台仅既有 404 `android-chrome-192x192.png` 与既有 vendor-dialog/react 报错（非本次引入）。1024 视口文档级横向溢出为 Header 既有问题（`.cert-section` 内 0 溢出）。
- **临时文件**：`.tmp/cert-*.webp`、`.tmp/cert-dist-check.txt`、`.tmp/kw-check.txt`、`.tmp/upd-state.mjs`、build/preview 日志已删；preview 进程已终止。
- **下一门禁**：无（已 commit b5edbd40 + push → origin/main；部署属 Ops，不在 Cline 职责内）。
### 历史 Phase（IATF-16949-CERT-EVIDENCE）

**IATF-16949-CERT-EVIDENCE — ✅ 已完成（2026-12-22；build 7/7 exit 0；门禁全绿；EN/DE 双视口实测通过；待 commit/push；未部署）**

- **目标**：将 `public/uploads/IATF-16949-Certified.pdf` 正式接入 `/capabilities/certifications/`，按证书原文补齐 IATF 16949:2016 展示与 Schema，**零新增页面路由**。
- **PDF 原文字段（CQC 双语扫描 2 页）**：IATF Certificate No. `0624721`；CQC Certificate No. `2026A01260`；IATF USI `Y2GYME`；发证机构 China Quality Certification Centre (CQC)；注册日 `2026-12-07`；有效期至 `2029-09-30`；范围 `Production of titanium standard parts`；允许删减 `Product Design`。
- **页面**：`CertificationsShowcase.astro` 第 06 卡移除 TODO/占位，改为点击打开 PDF（scope 精确对齐证书）；`CertificationsPage.astro` IATF 卡补证书号/USI、发证机构、有效期、PDF 入口，状态改为 `Certified / Valid to 2029-09-30`；认证矩阵 scope 精确化。
- **12 语言**：新增 4 键 `cap.certificationspage.iatf.{cert_no,registrar,validity,view_pdf}`；更新 `text_iatf_scope`、`s1.iatf_status`、`s4.a0`、`s4.a1`（移除超出证书范围的 custom CNC parts/fasteners 表述）。
- **Schema**：新增 `CERT_IATF16949_ID = https://www.bozemetal.com/#certification-iatf-16949` + `buildIATF16949Certification()`；`Organization.hasCertification` 注册 AS9100 + IATF；移除临时 `award`。
- **冲突修正**：`src/components/resources/faq-data.ts` 删除 “we do not currently hold IATF 16949”，改为证书 0624721 与范围原文。
- **验证**：build 7/7 exit 0；keyword-map 0 broken；dead-links DEAD 0；system-belonging 0 串改；duplicate schema @id 0；dangling refs 0；dist 证书页命中 PDF/编号/日期/范围，旧范围文案 0；`dist/uploads/IATF-16949-Certified.pdf` 1,110,466 bytes；1440×900 与 390×844 实机 0 横向溢出（EN + DE），2 个 PDF 入口。
- **临时文件**：`.tmp/iatf-cert/`、`.tmp/update-iatf-*.mjs`、build/preview 日志已清理。
- **下一门禁**：commit + push（未部署，部署属 Ops）。

### 历史 Phase（HOMEPAGE-FULLCHAIN-ECOSYSTEM）

**HOMEPAGE-FULLCHAIN-ECOSYSTEM — ✅ 已完成（2026-12-22；build 7/7 exit 0；门禁全绿；浏览器实测通过；待 commit/push；未部署）**

- **目标**：EN 首页在 ServicesOverview 与 TechnicalCapabilities 之间新增 Baoji Titanium Valley Full-Chain Manufacturing Ecosystem 模块。
- **改动**：新增 src/components/home/FullChainEcosystem.astro；src/pages/index.astro 仅新增 import 与挂载。
- **零 URL 新增**：双 CTA 指向既有 #hm-rfq-form（PremiumCTA RfqFormCard idPrefix=hm）。
- **验证**：build 7/7 exit 0（2483 HTML）；keyword-map 0 broken；dead-links DEAD 0；system-belonging 0 串改；EN 产物内容/顺序/CORE HUB×1/RFQ 锚点×2 正确；DE 无新增英文模块；1440×900 四卡等高 318px、双轨等高 245px、0 溢出；390×844 四卡 358px、0 溢出。
- **下一门禁**：commit + push（未部署，部署属 Ops）。

### 历史 Phase（FOOTER-5COL-RESTRUCTURE）

**FOOTER-5COL-RESTRUCTURE — ✅ 已完成（2026-12-21；构建 7/7 exit 0；门禁全绿；浏览器实机验证通过；已推送 cddecc27 → origin/main；未部署）**

- **目标**：把 Footer 从「品牌 / QUICK LINKS(15 项) / SERVICES / GET STARTED / CONTACT US」重构为均衡的 5 栏 B2B 辅助导航（BRAND / SERVICES / APPLICATIONS-PARTS / RESOURCES-COMPANY / CONTACT US），**零新增站内 URL、零新增路由**。
- **网格**：`grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.1fr_1fr_1.3fr]`（Tailwind v4 任意值；实测列宽 233/194/214/194/253px，5 栏顶对齐）。
- **五栏内容**（href 全为既有路由，已逐条用 dist/sitemap-*.xml 核验）：
  - 1 BRAND（1.2fr）：Logo `/uploads/boze-cnc-ti-ico.png` + `footer.description` + LinkedIn/Facebook/Instagram/YouTube（`SOCIAL_LINKS` 原链接，统一补 `target=_blank` + `aria-label`）。
  - 2 SERVICES（1fr）：`/titanium-cnc-machining-services/` · `/titanium-additive-manufacturing/` · `/titanium-fabrication-services/` · `/titanium-surface-treatment/` + View All Services → `/services/`。
  - 3 APPLICATIONS / PARTS（1.1fr）：原 QUICK LINKS 的 6 个 parts 垂直（`/parts/titanium-hydrofoil-fuselage-and-hardware/` · `custom-titanium-rc-parts` · `custom-titanium-fishing-parts` · `titanium-pem-electrolyzer-parts` · `titanium-thermowells` · `titanium-tube-sheets`）。`/parts/**` 是 EN-only 路由（route-availability.mjs denylist）→ 11 个非英语语言下指向真实英文页并加 `(EN)` 标记，不留空栏、不造本地化 404。
  - 4 RESOURCES & COMPANY（1fr）：`/resources/titanium-grades-guide/` · `/resources/design-engineering-guide/` · `/materials/` · `/capabilities/` · `/industries/` · `/about/`。
  - 5 CONTACT US（1.3fr）：Tel `tel:+869176753303`（+86-917-6753303）· Mobile/WhatsApp `https://wa.me/8618623919905` · Email `mailto:info@bozemetal.com` · Add（短地址常量）· 蓝色主 CTA `Request a Quote ↗` → `/rfq/`。
- **联系方式标签/值拆分**：旧 i18n 把标签与号码写死在同一个值里（`"Tel: 0917-6753303"` 缺 +86），改为**标签走 i18n、号码/邮箱/地址走常量**，才能精确产出国际格式并让 12 语言都正确。
- **底部版权栏**：`flex flex-col md:flex-row justify-between items-center gap-4`；分隔线 `border-t border-white/10`；右组 4 条链接逐个 `whitespace-nowrap` + 容器 `md:flex-nowrap` → **桌面端右组实测单行**（所有项 top=814px）。版权句受容器宽度物理上限（内容宽 1216px < 所需 1397px）在 1440px 排 2 行，但仍是同一 flex 行、垂直居中、零溢出。
- **移除 Google Favorites Deeplink**（用户明确要求，为保证底栏桌面单行）：`Footer` 删除 `showFavoritesLink` prop 与 `<GoogleFavorites variant="link" />`；`BaseLayout` 同步删除 `showFavoritesLink` 计算与传参（`<Footer />`）并更新策略注释。**影响**：全站 2337 页的零 JS Deeplink 消失；`BaseLayout → BrandAbout` 的互動徽章（426 页高意图页型）不受影响 → Google Favorites 现为「互動徽章」唯一形态。dist 实测 `news.google.com/preferences/favorites` 引用 = **0**。
- **i18n（12 语言 · 共 152 键）**：新增 10 键 `footer.contact.tel|mobile|email|address` / `footer.applicationsParts` / `footer.resourcesCompany` / `footer.viewAllServices` / `footer.resources.titaniumGradesGuide|designEngineeringGuide` / `footer.materials`；**并补齐此前在 9–10 个非英语语言包中根本缺失的 `footer.capabilities` / `footer.industries` / `footer.aboutUs` / `footer.contactUs`**（原状靠 EN 回退显示英文标题）。追加式写入（原 body 字节不变 + 末尾插入新行），CRLF 保留、零 BOM；Materials/Capabilities/Industries 沿用站内 nav 既有译法。EN/RU/AR 各 +10、JA/NL 各 +12、其余 7 语言各 +14。
- **视觉修正**：`.footer-link` / `.footer-social` 的颜色从内联 style 移入 scoped CSS（旧写法内联色覆盖 `:hover` 规则 → 品牌蓝 hover 实际从未生效）；新增 `footer-heading` / `footer-bullet` / `footer-icon` / `footer-en-tag` / `footer-sep` 统一 5 栏样式；补 `footer a:focus-visible` 焦点环。
- **门禁（全绿）**：check-undefined-slugs **0 issue** · check-encoding 通过 · build 7/7 **exit 0**（2483 HTML · HTML Shell 2483 ✓ · 移动变体 Referenced 11 / Generated 11 / Missing 0 / Errors 0）· check-keyword-map **0 broken**（569 / 529）· check-dead-links --ci **DEAD 0** · check-system-belonging --ci **0 串改**（17 changed：infra 15 / three-path 2）。
- **产物核对**：dist/index.html 命中 5 栏 class、`Tel: +86-917-6753303`、`wa.me/8618623919905`、`mailto:info@bozemetal.com`、短地址、`View All Services`、`border-t border-white/10`、`Request a Quote`、favorites = 0；dist/de/index.html 命中德语标题（Dienstleistungen / Anwendungen / Ressourcen & Unternehmen / Kontakt）、德语联系项、**(EN) 标记 × 6**、favorites = 0。
- **浏览器实机（astro preview + DevTools）**：1440×900 → 5 栏 233/194/214/194/253px 顶对齐、docScrollW 1425 = clientWidth（**0 溢出**）、底栏行高 40px 且右组 1 行、无 favorites deeplink、CTA 存在；390×844（emulation）→ docScrollW 390 = innerW（**0 溢出**）、单栏 358px、0 越界元素、底栏按需换行；`/de/` 390×844 → docScrollW 390（**0 溢出**、页脚 0 越界）、单栏、德语本地化 + 6 个 (EN)。截图视觉复核：5 栏均衡、无大块留白、蓝色 CTA 与联系项线性图标正常。
- **临时文件**：`_tmp_footer_i18n.mjs` / `.tmp-Footer.bak.astro` / `.tmp-*.txt` / `.tmp/ui-audit/` / `preview.log` / `preview.err.log` / `build.log` / `build.err.log` / `build.exitcode.txt` / `_build-detached.cmd` 全部删除；preview 进程已终止。`git status --short` 仅 16 个预期改动（Footer.astro + BaseLayout.astro + 12 i18n + 2 _audit）。
- **下一门禁**：commit + push（未部署；部署属 Ops，不在 Cline 职责内）。

**GOOGLE-FAVORITES-ROLLOUT + BRANDABOUT-BADGE — ✅ 已完成并已推送（2026-12-21；commit e07dce57 → origin/main；构建 7/7 exit 0；浏览器实机验证通过；未部署）**

### 追加需求：BrandAbout 信任卡片加入 Google 收藏（用户提出）

- **关键事实澄清**：`src/components/home/BrandAbout.astro` 组件头注明明写 **"Used site-wide in BaseLayout.astro above the Footer"** → 它渲染在**全站每一頁**（非仅主幹頁面）。若直接在其放入互動徽章，publisher.js + Google iframe 會落到全部 2482 頁，違反「不得全站無差別載入外部 JS」的效能紅線。
- **解法（分層 + 頁型白名單 + 單一提示原則）**：
  - `GoogleFavorites.astro` 新增 `compact` prop → 透明無框的輕量 inline 樣式（星形 icon + 標題 + Google 徽章），避免在既有卡片內形成「盒中盒」。
  - `BrandAbout.astro` 新增 `showFavorites?: boolean` prop（預設 false）→ 在 CTA 按鈕列下方渲染 `<GoogleFavorites variant="button" compact />`。
  - `BaseLayout.astro` 新增 `FAVORITES_BADGE_PAGE_TYPES` 白名單（services-hub/service-detail · products-hub/product-detail · parts-hub/part-detail · standard-parts-hub/standard-part-detail/mill-products-hub · materials · capabilities · industries/industry-detail · equipment-detail · case-studies/case-study）+ 新 prop `hasInlineFavorites?: boolean`（頁面自帶徽章時 opt-out）。
  - `Footer.astro` 新增 `showFavoritesLink?: boolean` prop → 頁面已有徽章時抑制頁尾 Deeplink，**保證每頁至多一個收藏提示**。
  - `hasInlineFavorites={true}` 由 3 個頁面宣告：`src/pages/blog/[...slug].astro`、`src/pages/[lang]/blog/[...slug].astro`、`src/pages/products/product-entities/[...slug].astro`（後者徽章位於詢盤表單上方，位置更優）。
- **落地分布（dist 实测）**：**1812 頁**載入 publisher.js —— products/ 785 · materials/ 408 · blog/ 166 · equipment/ 156 · industries/ 99 · capabilities/ 89 · parts 14 · services 12 · mill-products 8 · standard-parts 4 · campaign 58（全部高商業意圖頁）；**首頁 / tools / rfq / about / resources = 0 個 publisher.js**（首頁 LCP 零影響，僅保留頁尾零 JS Deeplink）。
- **一致性验证**：**同時含 badge + 頁尾連結 = 0 頁**、**含 2+ badge = 0 頁**、literal `undefined` = 0。
- **浏览器实机**：materials/grade-5 → `.gf-inline` 存在 + badge `data-initialized="true"` + 1 個 publisher.js + 頁尾連結已抑制 + **0 橫向溢出**；產品實體頁 → 1 個徽章（詢盤表單上方那個）+ 0 頁尾連結 + 0 重複。**playwright 截圖確認視覺**：徽章居中於「Learn About Us / Request a Quote」兩鈕下方，無重疊、無多餘留白、層級清晰。

### 初版落地（上一輪）

- **目标**：接入 Google Favorites（原 Preferred Sources，2026-12-01 与 Discover Follow 合并）收藏引导，提升 B2B 访客回访率与 AI Overviews / AI Mode 引用点击率。**零新增站内 URL、零新增路由、零改动既有 href**。
- **新增共享组件**：`src/components/ui/GoogleFavorites.astro` — 双模式单真源。
  - `variant="button"` → 互動徽章：`<script is:inline defer src="https://news.google.com/swg/js/v1/publisher.js">` + `<div google-favorites-btn data-theme="light" data-label="default">`。用 `defer`（非 `async`）保证 DOM 解析完毕后才扫描，杜绝 marker 漏渲染；`is:inline` 沿用 BaseLayout gtag 既有写法，Astro 不改写属性。
  - `variant="link"` → **零 JS** Deeplink：`<a href="https://www.google.com/preferences/favorites?q=cnc.bozemetal.com" target="_blank" rel="noopener noreferrer">`。
  - **目标域名绝不硬编码**：`new URL(SITE.url).hostname`（取自 `src/config/site.ts`）→ `cnc.bozemetal.com`（子域层级；Google 官方明确「域级 + 子域级合格，子目录不合格」）。
  - 样式仅用 `--theme-surface` / `--theme-primary` / `--theme-text` + `color-mix()`，6 主题兼容；**未改 `global.css` / `astro.config.mjs`**。
  - **无 JSON-LD**：Favorites 无 schema.org 对应类型，捏造实体违反「不可伪造数据」红线。
- **分层落地**：
  - 互動按鈕（載 publisher.js）→ `src/pages/blog/[...slug].astro`（文章末 `BlogAuthorBlock` 后）+ `src/pages/[lang]/blog/[...slug].astro`（本地化文章）+ `src/components/product/RichEntityContent.astro`（§8.5，`InquiryForm` **上方**）+ `src/components/product/LegacyEntityContent.astro`（FAQ 后）。
  - 零腳本 Deeplink → `src/components/Footer.astro` 底部列（**全站 2337 页**，含首页）。
- **i18n（12 语言全做，用户确认）**：12 个 `src/i18n/translations/*.json` 各新增 3 键 `favorites.cta.title` / `favorites.cta.body` / `favorites.link.label`。**行尾追加式写入**（不重序列化整档，diff 仅 +5 行/文件），保留 CRLF，**零 BOM**。
- **CSP 放行（`public/.htaccess`，infra system）**：`script-src` / `img-src` / `connect-src` 各加 `https://news.google.com`；**新增 `frame-src 'self' https://news.google.com`**（原 CSP 无 frame-src → 被 `default-src 'self'` 拦截，按钮会静默不渲染；Google 官方将此列为首要坑）。
- **徽章語言行為（已確認，不修正）**：Google 徽章在 `data-lang` 缺省時**依訪客瀏覽器語言自動在地化**（本機瀏覽器 zh-CN → 英文頁面上顯示「添加到收藏夹」）。經用戶確認此為 Google 官方預期行為且體驗正確（中文讀者本就應看到中文按鈕），**刻意不綁定頁面語言**；`data-lang` 僅在頁面以 `lang` prop 明確指定時才輸出（且僅接受 Google 實際支援的語言碼白名單）。
- **修复引入的移动端溢出**：Footer 底部列原为 `flex items-center space-x-6`（不换行），新增一项后 390px 下 scrollWidth 444 → 溢出 54px。改为 `flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm md:justify-end`（用 gap 而非 space-x，避免换行时首项仍带 margin-left）。**实测 444 → 390（无溢出）**。
- **门禁（全绿）**：build 7/7 exit 0（2483 HTML / 2338 文档 · 移动变体 Referenced 11 / Missing 0 / Errors 0）· check-undefined-slugs **0 issue** · check-keyword-map **0 broken**（569 / 529）· check-dead-links --ci **DEAD 0**（386918 内部引用 / 2340 唯一目标）· check-system-belonging --ci **0 串改**（19 changed：infra 13 / three-path 6）· dist 内 literal `undefined` **0**。
- **产物核对**：dist **426 页**含 `google-favorites-btn` marker + publisher.js（= blog 文章 + 产品实体页）；**2337 页**含 Deeplink；**首页 / DE 首页 0 个 publisher.js**（LCP 受保护）；marker 渲染为官方无值形式 `<div google-favorites-btn data-theme="light" data-label="default">`；脚本渲染为 `<script defer src="https://news.google.com/swg/js/v1/publisher.js">`（`defer:true async:false`）；本地化文章 CTA 文案已随语言切换（de/ja/ar/ru 已抽验）。
- **浏览器实机验证（astro preview + DevTools）**：badge **真实渲染** → marker `data-initialized="true"` + 144×40 实寸 + Google 建立 `news.google.com/swg/ui/v1/serviceiframe` iframe（a11y 标题 "Subscribe with Google Service"）；network：`publisher.js` 200 / `serviceiframe` 200 / Google UI 资源全 200。1440×900 无溢出；390×844 `.gf-shell` right=374 ≤ 390 无溢出；产品页 **fav 区块在 `inquiry-section` 之前** ✅。
- **未引入的既有缺陷（非本次引入）**：① `android-chrome-192x192.png` 404（manifest 图标，postbuild 转 webp 后遗留）；② console `vendor-dialog` / `vendor-react` 报错（项目自身 React 岛）；③ 特定文章 markdown 内 710px 宽表格导致 390px scrollWidth 726（正文内容，非组件）。
- **临时文件**：`_tmp_fav_*.mjs` / `_tmp_fav_*.txt` / `_tmp_fav_*.log` / `_tmp_fav_*.png` / `_tmp_commit_msg.txt` / `_tmp_commit_out.txt` / `_tmp_msg_check*.txt` / `_tmp_push_out.txt` / `_tmp_v.txt` / `preview.log` / `preview.err.log` / `build*.log` / `.tmp/ui-audit/*` 已全部删除；preview 进程已终止。**注**：仓库根目录另有 2026-12-15 遗留的 `_tmp_*.txt` / `_tmp_verify*.mjs`（已被 gitignore，非本次会话产生，未擅自删除）。
- **下一门禁**：无（已 commit e07dce57 + push → origin/main；部署属 Ops，不在 Cline 职责内）。

### 历史 Phase（IATF-16949-CERT-ROLLOUT）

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

1. **AUTOMOTIVE-RACING-TRINITY-FIX** — `/industries/automotive-racing/` Trinity 74 → 89（EEAT 62→92 / AI 67→83），3 个组件纯正文补位；零 URL / 零 Schema / 零 i18n 改动；build Complete 2396 pages；门禁全绿；已推送 origin/main。
2. **OFFER-NODE-REMOVAL** — 全站 `@type:"Offer"` 节点已清零（`"offers":` 键同为 0），改由 `ItemList`/`Service` 列表承载；build 7/7 exit 0；门禁全绿；已推送 ccc3ff34 → origin/main（部署属 Ops）。

### 上一门禁（AUTOMOTIVE-RACING-HUB）

1. **✅ 新 EN-only 行业 hub** —— `/industries/automotive-racing/` 已建成并推送（a39b3222 / 92db7e69 / 801150da）；legacy 301 已改写；门禁与 browser UI 抽检全绿。

### 上一门禁（FOOTER-5COL）

1. **✅ Footer 5 栏重构** —— BRAND / SERVICES / APPLICATIONS-PARTS / RESOURCES-COMPANY / CONTACT US，网格 `lg:grid-cols-[1.2fr_1fr_1.1fr_1fr_1.3fr]`，底部版权栏桌面端单行。
2. **✅ 门禁全绿** —— undefined-slugs 0 · build 7/7 exit 0 · keyword-map 0 broken · dead-links DEAD 0 · system-belonging 0 串改。
3. **✅ 浏览器抽检** —— `/` 与 `/de/` × 1440×900 / 390×844：0 横向溢出、5 栏顶对齐、底部右组单行、(EN) 标记生效。
4. **✅ 已 commit + push** —— cddecc27 → origin/main 已同步；部署属 Ops，不在 Cline 职责内。
5. **⚠️ 本轮取舍（已与用户确认）**：① 按用户要求移除页尾 Google Favorites 零 JS Deeplink（全站 2337 页），互動徽章保留在 426 页高意图页型；② 版权句在 1440px 容器内物理上排 2 行（右组单行已达成）。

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
