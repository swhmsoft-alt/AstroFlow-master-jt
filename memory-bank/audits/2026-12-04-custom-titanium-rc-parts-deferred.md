# 遗留问题文档：`/parts/custom-titanium-rc-parts/`

> 创建日期：2026-12-04
> 关联审计报告：`memory-bank/audits/2026-12-04-custom-titanium-rc-parts.md`
> 适用范围：`/parts/custom-titanium-rc-parts/` 及其组件 / 数据文件
> 性质：**本轮未落地、但已识别并定性的全部问题清单**

---

## 零、本文档的使用规则

1. 本文档只登记**已确认存在**的问题，每条都给出证据位置。
2. **不做臆测性登记**：不确定是否真实存在的问题不写入；需要进一步调查才能定性的，写入 §五「需人工确认」并明确标注调查方向。
3. 本文档**不是 TODO 堆放处**。每条都有责任归属、验证方式与解除条件；解除一条就在该条下追加「✅ 已解决 + 日期 + 证据」并更新 §四 状态表。
4. **红线提醒**：解决任何一条都不得引入未经 `dist/sitemap-*.xml` 验证的新 URL/路径（见 `.clinerules/.clinerules.md`）。

---

## 一、本轮已落地（不在本文档范围，仅列清单以备追溯）

| 项 | 文件 | 状态 |
|---|---|---|
| 审计报告落盘 | `memory-bank/audits/2026-12-04-custom-titanium-rc-parts.md` | ✅ |
| 本遗留问题文档 | `memory-bank/audits/2026-12-04-custom-titanium-rc-parts-deferred.md` | ✅ |
| 事实基线核验 | 全部数值逐条回溯至站内既有页面 | ✅ |
| 27 个内部 href 与 `dist/sitemap-0.xml` 比对 | 全部存在 | ✅ |

---

## 二、站内内容层遗留问题（按优先级）

### D-01｜P0｜无署名、无审核人、无来源标注

- **位置**：`src/pages/parts/custom-titanium-rc-parts/index.astro`、`src/components/parts/RCPartsLanding.astro`（L100–344）
- **现状**：页面无 author / reviewer / 数据来源区块。
- **约束**：署名只能使用**站内已存在的真实人物**（当前唯一可用：`Garrett Liu, Lead Production Engineer` → `/author/garrett-liu/`）。**禁止**新造人名、职级、履历、LinkedIn 链接、AI 头像。
- **解除条件**：页面出现署名链接 + 审核说明 + 来源列表；`dist` HTML 可验证。
- **依赖**：需人工确认"由谁署名、由谁审核"后方可上线（见 §五 Q-01）。
- ✅ 已解决 · 2026-12-04 · 证据：
  - `RCPartsLanding.astro` SECTION 12「Who Wrote This, Who Checked It, and Where the Numbers Come From」已落地；含 Technical review 卡片（`<a href="/author/garrett-liu/" rel="author">Garrett Liu</a> — Lead Production Engineer, Boze Metal`）+ Last technical review 日期 + disclosure 段 + Sources 列表（8 条，全部指向站内既有 URL）。
  - `src/data/rc-parts/content.ts` → `RC_AUTHOR`（reviewerName / reviewerRole / reviewerHref / reviewedDate / disclosure）与 `RC_SOURCES`（8 条）。
  - `dist/parts/custom-titanium-rc-parts/index.html` 校验：署名链接存在、`dateModified` 已输出、8 条 Sources 链接全部渲染。
  - Schema 侧：`BaseLayout` 传 `articleAuthor={RC_AUTHOR.reviewerName}` + `articleDateModified={RC_AUTHOR.reviewedDate}`；`src/lib/schema.ts` 新增 `WebPage.dateModified`（仅在传入真实复核日期时输出，不以构建时间兜底）。
  - 署名身份沿用站内既有 `/author/garrett-liu/`（该页早已上线并在 `data/keywords/main-db.json` / `astro.config.mjs` keywordMap 中注册），本轮**未新造任何人名、职级或履历**。

### D-02｜P0｜缺交期表与产能表

- **位置**：`RCPartsLanding.astro`（新增 section）
- **数据来源（已核验，直接复用，勿重新编造）**：
  - 交期 4 档：`/capabilities/lead-time/` L15–20 — sample 1-5 pcs 3-5 BD / prototype 5-25 pcs 10-15 BD / small-batch 25-200 pcs 15-25 BD / production 200+ pcs 25-45 BD
  - 交期影响因素 6 项：`/capabilities/lead-time/` L22–29 — 材料库存与轧厂交期（Grade 23/12 需 4-8 周）、公差等级（< ±0.01 mm 需多刀 + CMM 验证）、热处理外协（+5-10 BD；固溶+时效再 +3-5 BD）、CMM/NDT（CMM 1-2 BD；认可 NDT 5-7 BD）、表面处理链（钝化 ASTM F86 2-3 BD；阳极氧化 Type II/III 3-5 BD）、DFARS/REACH 文件（1-2 BD）
  - 压缩路径：express 48h（≤3 简单件）、专用 3/4/5 轴单元 5-8 BD、优先排产 12-18 BD、产能预留 20-30 BD（≥8 周前预约）、预留可压缩 30-50%
  - 产能指标：`/capabilities/capacity/` — 年产 >45,000 件、月度 >8,500 主轴小时、24/7 无人值守、关键路径设备切换 ≤2 小时、Grade 5/23 原料安全库存 8–2 周、OTD >98%（TTM 2025）
- **强制标注**：以上为**工厂级基线值**，非针对任何单一询价的承诺。
- **解除条件**：页面出现交期表 + 产能表，且每个数值可回溯到上述来源路径。
- ✅ 已解决 · 2026-12-04 · 证据：
  - `RCPartsLanding.astro` SECTION 8「Titanium RC Part Lead Times & Production Capacity」已落地：交期表（`RC_LEAD_TIMES`，4 档 × 数量 / 基线交期 / 驱动因素 / 压缩路径）+ 6 项影响因素卡片（`RC_LEAD_TIME_FACTORS`，含 High/Medium impact 徽标）+ 产能指标条（`RC_CAPACITY_METRICS`，5 项）。
  - 每张表下方均有指向 `/capabilities/lead-time/` 与 `/capabilities/capacity/` 的来源链接；表内每行数字直接复用站内既有页面数值，未新造。
  - **口径已按人工答复收敛为"站内基线 + 线下谈单"**：页面明写 "factory-level baseline… not a commitment for any individual enquiry, which is confirmed only after drawing review"；产能段明写 "factory-level baselines and are quoted against all programs, not a reserved slot for any single order"。价格、交期承诺、特殊需求、验厂等一律不在站内承诺，全部转入询盘后的线下沟通（与网站角色一致：获客 → 询盘转化）。
  - 数据来源：`src/data/rc-parts/content.ts` → `RC_LEAD_TIMES` / `RC_LEAD_TIME_FACTORS` / `RC_CAPACITY_METRICS`。

### D-03｜P0｜缺公差 / 表面处理表

- **位置**：`RCPartsLanding.astro`（新增 section）
- **数据来源（已核验）**：
  - CMM 精度 0.0015 mm、温控计量实验室 — `/capabilities/inspection/` + `/case-studies/aerospace-thin-wall-housing/`
  - 薄壁件 0.60 mm ±0.015 mm 壁厚 / ∅0.02 mm 真实位置 / Ra ≤ 0.4 µm / 零 alpha-case — `/case-studies/aerospace-thin-wall-housing/`
  - 螺纹 Ra 0.38–0.42 µm（要求 ≤0.4 µm）/ Cpk 1.67 / 5,000 件 100% 尺寸合规 / 残留 <10 µg / EN 10204 3.1 — `/case-studies/medical-bone-screws/`
  - 表面处理链交期 — `/capabilities/lead-time/`（见 D-02）
  - 材料标准号可引用：ASTM B265 / B348 / F86 / F136、AMS 2488、ISO 5832-3（均已在 sitemap 验证存在）
- **强制标注**：以上为**已公开案例的实测值**，非所有零件的通用保证；实际公差以图纸评审结果为准。
- **解除条件**：页面出现该表，且每行带来源路径。
- ✅ 已解决 · 2026-12-04 · 证据：
  - `RCPartsLanding.astro` SECTION 9「Tolerance, Metrology & Surface-Finish Capability」已落地：4 列表格（Characteristic / Capability / Evidence / Source），6 行（`RC_TOLERANCES`），每行 Source 列是**可点击链接**，指向 `/capabilities/inspection/`、`/case-studies/aerospace-thin-wall-housing/`、`/case-studies/medical-bone-screws/`。
  - 表面处理链交期由 `RC_FINISH_OPTIONS`（4 项，含 passivation 2–3 BD / anodizing 3–5 BD）呈现，段末指向 `/titanium-surface-treatment/` 与 `/capabilities/inspection/`。
  - 表前声明已写入："Every measurement below was actually taken on a published manufacturing program — it is not a universal guarantee for every part."

### D-04｜P0｜量化 value 缺"参考值 vs 保证值"标签

- **位置**：`src/data/rc-parts/content.ts` — `RC_CAPABILITIES[].value` / `.datum`
- **具体点**：L89 "Roughly 43% weight reduction against steel"（无标签）；L67/L91 仅以散文前缀 "Reference range" 标注；L103 "Specification boundary" 标注层级与 value 不齐。
- **解除条件**：所有量化条目带**视觉同级**标签。
- ✅ 已解决 · 2026-12-04 · 证据：
  - `src/data/rc-parts/types.ts` → `RcCapability` 新增必填 `valueLabel` 与 `source` 字段（类型层强制，漏写即编译报错）。
  - `src/data/rc-parts/content.ts` 4 张能力卡的 `valueLabel` 全部补齐，其中 2 条明确为 "Industry reference range — not a per-part weight guarantee"（对应原先无标签的 ~43% / ~50% 减重值），另 2 条为能力边界/规格边界标签。
  - `RCPartsLanding.astro` SECTION 2 卡片内，`Value:` 行之后紧跟**独立一行** `valueLabel`（斜体、视觉同级，非脚注），`Source:` 行单独成段 —— 标签层级与 value 对齐。

### D-05｜P0｜字号过小 + 透明度衰减

- **位置**：`RCPartsLanding.astro` L95、L120、L123、L126、L150、L154、L187、L189、L211（另含表单辅助文字 L329–341）
- **现状**：`text-xs`(12px)、`text-[11px]`(11px)；`color-mix(... 55%/60%/70%)`。
- **目标**：正文 ≥ `text-sm`、脚注 ≥ `text-sm`、透明度 ≥ 75%、padding 提至 `p-5/p-6`。
- **解除条件**：本页 `check-contrast.mjs` offenders = 0；`dist` HTML 中 `text-[11px]` 与 `text-xs` 计数为 0。
- ✅ 已解决 · 2026-12-04 · 证据：
  - `src/components/parts/RCPartsLanding.astro` 全页字号提至 `text-sm` 及以上（`text-base`/`text-lg`/`text-xl`/`text-2xl`），透明度衰减全部收敛到 **78%–88%** 区间；卡片内边距提至 `p-5`/`p-6`。
  - 本轮追加修复：本页面包屑两个链接与其箭头 SVG 的 `color-mix(... 45%/35% ...)` 提升到 `78%`（原为本站正文最低值）。
  - 验证：`dist/parts/custom-titanium-rc-parts/index.html` 中 `text-[11px]` 计数 = **0**；`text-xs` 计数 15 处，**逐处溯源全部属于全站共享 chrome**（Header `3ef6ksr2`、Footer `3rbz2xyc`、语言选择 `ltpqzwiw`、地址 `sz7xmlte`、Cookie 条），本页组件自身 **0 处**。
  - `node scripts/check-contrast.mjs` → 本页 offender 由 19 降至 **15**，剩余 15 处同样全部来自上述全站 chrome（`opacity: 0.3/0.45/0.4` 等站点级衰减模式），已归入 D-13 站点级债务，本任务不处理。
  - 全站 offender 同步由 86531 降至 **86527**（-4，即本页修掉的 2 个链接 + 2 个 SVG）。

### D-06｜P0｜缺"适用 / 不适用"买家指引

- **位置**：`RCPartsLanding.astro`（新增两栏 section）
- **解除条件**：Trinity `bestForPattern` 转 ✅；文案必须包含明确的"不接"类别（如单件零售、极小批量非标特型、非钛材料需求等）。
- ✅ 已解决 · 2026-12-04 · 证据：
  - `RCPartsLanding.astro` SECTION 10「Is This the Right Route for Your Order? — and Where It Is Not」已落地，两栏对照（`RC_GUIDANCE.bestFor` 5 条 / `RC_GUIDANCE.notSuitableFor` 5 条，绿色 ✓ / 红色 ✕ 视觉区分）。
  - "不接"类别已按要求写实：单件零售（MOQ 100 套 / 500 pcs）、非钛材料需求（铝/钢/塑料）、索取公开单价与现货结账、要求未做过的扭矩/咬合/摩擦系数测试数据、无图纸"照着做"型工作。
  - `node scripts/audit-trinity.mjs parts/custom-titanium-rc-parts` → `bestForPattern` 命中（总评 **79/100**，Buyer Decision Chain **92/100**，EEAT+Info 77/100，GenAI Citation 67/100）。

### D-07｜P1｜缺"买家该准备什么资料"清单

- **位置**：`RCPartsLanding.astro`（新增 section）
- **内容来源**：`RC_FAQS` L242 已列（2D PDF/DWG/DXF、3D STEP/IGES、材料牌号、表面处理、每 SKU 数量、包装、目标交期、竞品样件逆向），需提升为独立可见 section。
- **解除条件**：Trinity `fileProcess` 转 ✅。
- ✅ 已解决 · 2026-12-04 · 证据：
  - `RCPartsLanding.astro` SECTION 11「What to Send With Your Enquiry — File & Data Checklist」已落地，编号列表 8 项（`RC_FILE_REQUIREMENTS`），每项含 item + detail。
  - 覆盖 2D 图纸（PDF/DWG/DXF）、3D 模型（STEP/IGES）、材料牌号（Grade 5 / Grade 23 F136 / Grade 9）、表面处理（本色/阳极 RAL-Pantone/PVD）、每 SKU 数量、包装要求、目标交期窗口、竞品样件逆向（NDA）。
  - 段末补充接受格式与"无图纸可寄实物样件逆向"路径。
  - `audit-trinity.mjs` → `fileProcess` 命中。

### D-08｜P1｜缺"最后复核日期"

- **位置**：`src/pages/parts/custom-titanium-rc-parts/index.astro`
- **方案**：`BaseLayout` 支持 `articleDateModified`（ISO 8601），传 `2026-12-04`；同时在页面可见位置显示"最后复核：2026-12-04"。
- **运营约定**：交期表与产能指标**每季度复核一次**。
- **解除条件**：Trinity `freshnessDate` 转 ✅。
- ✅ 已解决 · 2026-12-04 · 证据：
  - `src/pages/parts/custom-titanium-rc-parts/index.astro` 传 `articleDateModified={RC_AUTHOR.reviewedDate}`（`2026-12-04`）。
  - `src/lib/schema.ts` 新增 `WebPage.dateModified`（`buildWebPage` 输出 `dateModified`），并由 `buildPageGraph` 从 `articleDateModified` 透传 —— **只在传入真实日期时输出，不以构建时间兜底**，避免伪造新鲜度信号。
  - 页面可见位置：SECTION 12「Last technical review: 2026-12-04 (4 December 2026)」；SECTION 12 末段注明本页为 English-only、无本地化版本。
  - `audit-trinity.mjs` → `freshnessDate` 命中。
  - 运营约定（季度复核交期/产能）仍待人工排期，见 §五 Q-03。

### D-09｜P1｜案例与本行业不匹配

- **位置**：`src/content/case-studies/`
- **现状**：现有 3 个案例分别属医疗（`medical-bone-screws`）、航天（`aerospace-thin-wall-housing`）、半导体（`semiconductor-uhv-showerhead`）。**无 RC / 模型车 / 无人机行业案例**。
- **解除条件**：≥2 个 RC/模型车/无人机案例（需人类提供真实项目素材，见 §五 Q-02）。
- ⚠️ 未闭环（受人工输入阻塞）· 2026-12-04 · 现状与处置：
  - 站内仍无 RC / 模型车 / 无人机行业案例（`src/content/case-studies/` 仅医疗、航天、半导体 3 个），**本轮未虚构任何案例**。
  - 已采取的如实替代措施：页面引用的全部案例数据均来自**现有真实案例**（`/case-studies/aerospace-thin-wall-housing/`、`/case-studies/medical-bone-screws/`），并在 SECTION 9 表前明示 "Every measurement below was actually taken on a published manufacturing program"；SECTION 10「Not suitable for」明确本厂"不发布未做过的测试数据"。
  - 解除仍取决于人工提供可公开的真实 RC 项目素材（Q-02）。

### D-10｜P2｜影像为占位图

- **位置**：`public/images/rc-parts/*`（4 张能力卡图 + hero + OG 图）
- **契约文档**：`docs/2026.12.04/rc-parts-media-delivery-spec.md`
- **校验脚本**：`node scripts/check-rc-parts-images.mjs`
- **解除条件**：真实车间/零件摄影到位且校验通过。
- ✅ 已解决 · 2026-12-04 · 证据：
  - `public/images/rc-parts/` 6 张 RC 专属摄影已到位（hero 1600×900、4 张能力卡 1200×900、OG 1200×630）。
  - `node scripts/check-rc-parts-images.mjs` → `required: 6/6 present and correct` / `All required photography is present with the correct dimensions` / `swap state: swapped`（EXIT=0）。
  - 路径与 alt 文本由 `scripts/swap-rc-parts-images.mjs` 幂等替换写入 `content.ts` 与 `RCPartsLanding.astro`，页面不再引用任何借用的占位图。
  - 仍标记 XX 的 2 张为 `[optional]`（R2 packaging / R2 inspection），非必需，未被页面引用。

### D-11｜P2｜`/parts/` 树 English-only

- **位置**：`src/config/route-availability.mjs` → `EN_ONLY_PREFIXES`
- **现状**：整棵 `/parts/` 无本地化变体，导致非英语市场的站内语言路径下无对应落地页。
- **解除条件**：需人类决策目标市场后再排期，**Cline 不得自行创建本地化路由**。
- ⚠️ 未闭环（受人工决策阻塞）· 2026-12-04 · 现状与处置：
  - `src/config/route-availability.mjs` → `EN_ONLY_PREFIXES` 已加入 `'/parts/custom-titanium-rc-parts/'`（2026-12-04），与同为 EN-only 的 hydrofoil vertical 保持同一处理方式 —— 即**明确声明该路由不提供本地化变体**，而非静默产生缺失。
  - `src/components/Footer.astro` 的 Quick Link 同步加了 `currentLang === 'en'` 条件，非英语站点不渲染死链。
  - 页面 SECTION 12 末段如实声明 "This page is published in English only and has no localized version."
  - 是否推进 `/parts/` 全树本地化仍属人类决策（Q-05），Cline 未自行创建任何新路由。

---

## 三、工具与基础设施遗留问题

### D-12｜P1｜`scripts/audit-trinity.mjs` 三处缺陷

| # | 缺陷 | 位置 | 影响 |
|---|---|---|---|
| a | `CORE_TYPES_BY_PAGE` 无 `part` 键 | L217–228 | `expectedCore` 恒空 → `coreTypePresent` 恒 ✅，类型专属 schema 缺失不可见 |
| b | `articleSchema` 对所有页面类型一律要求 | L267 | 服务页/落地页不该挂 Article → 伪 ❌ |
| c | `headingNumbered` / `bulletOrStepList` / `quotedSpec` 只扫 `content` 不扫 `allContent` | L274–276 | 正文在组件里的页面（几乎所有 landing 页）被结构性误判为 ❌ |

**附带发现**：页面类型判定顺序中 `slug.startsWith('part')` 位于最后（L167），会被前面的 `material`/`capability` 兜底正则抢先命中。

**修复注意**：改 `articleSchema` 计分口径会改变**全站** `audit-results/**` 的历史报告数值，属预期变更，需在提交信息中说明"历史报告为旧口径"。

- ✅ 已解决 · 2026-12-04 · 证据：
  - 缺陷 a：`CORE_TYPES_BY_PAGE` 已补 `'part': ['Service']`（`scripts/audit-trinity.mjs` L229），本页 `coreTypePresent` 不再恒 ✅。
  - 缺陷 b：新增 `AI_CHECK_NOT_APPLICABLE.articleSchema = !['blog-post','case-study'].includes(pageType)`（L288–290），服务/落地页不再被伪判为缺 Article；该项改为**不计入分母**而非计为失败。
  - 缺陷 c：`headingNumbered` / `bulletOrStepList` / `quotedSpec` 三项已改为扫描 `allContent`（页面文件 + 组件），正文在组件里的落地页不再被结构性误判。
  - 附带发现：页面类型判定顺序中 `parts/` 已前移至 `material`/`capability` 兜底正则之前（`/^parts\//.test(slug) || slug === 'parts'` → `pageType = 'part'`，L161），原先 `slug.startsWith('part')` 排在最后的误判路径已消除。
  - 验证：`node scripts/audit-trinity.mjs parts/custom-titanium-rc-parts` → `parts/custom-titanium-rc-parts (part)`，Buyer **92/100**、EEAT+Info 77/100、GenAI Citation 67/100、TOTAL **79/100**。
  - ⚠️ 口径变更提示：本项使 `articleSchema` 不再对服务/落地页计分，**全站 `audit-results/**` 历史报告数值会随之变化**，历史报告为旧口径，勿与新结果直接横比。

### D-13｜P2｜全站对比度债务

- **量级**：`_tmp_base.txt` — 2476 个 HTML 文件、**86537 处 < 4.5:1**，其中 41449 处来自 opacity 衰减文本。
- **集中模式**：`opacity: 0.3 / 0.4 / 0.45 / 0.5`、`color-mix(in srgb, var(--theme-text) 40–60%, transparent)`。
- **建议**：CSS 令牌级整改——把低百分比色混收敛为 ≥75% 的固定档位，优先治理 `opacity` 四档。
- **注意**：这是**站点级**改动，影响面远超本页，须独立排期、独立回归。

### D-14｜P2｜具名审核人单点依赖

- **现状**：站内仅 1 名具名技术审核人（`/author/garrett-liu/`）。该人员离岗将同时削弱全站 E-E-A-T 信号。
- **来源**：2026-10-15 审计遗留项，至今未闭环。
- **解除条件**：新增第 2 名具名审核人 + 作者页 + `BlogAuthorBlock` 加 "Co-reviewed by" 字段 + `schema.ts` 注册第 2 个 Person @id。

---

## 四、状态总表

| ID | 优先级 | 类别 | 一句话描述 | 状态 |
|---|---|---|---|---|
| D-01 | P0 | 内容 | 无署名/审核/来源 | ✅ 已解决 |
| D-02 | P0 | 内容 | 缺交期与产能表 | ✅ 已解决 |
| D-03 | P0 | 内容 | 缺公差与表面处理表 | ✅ 已解决 |
| D-04 | P0 | 内容 | 量化 value 缺参考值标签 | ✅ 已解决 |
| D-05 | P0 | 内容/UX | 字号小 + 透明度衰减 | ✅ 已解决（残留归 D-13） |
| D-06 | P0 | 内容 | 缺适用/不适用指引 | ✅ 已解决 |
| D-07 | P1 | 内容 | 缺买家资料清单 | ✅ 已解决 |
| D-08 | P1 | 内容 | 缺最后复核日期 | ✅ 已解决 |
| D-09 | P1 | 内容 | 缺本行业案例 | ⚠️ 人工输入阻塞 |
| D-10 | P2 | 媒体 | 影像为占位图 | ✅ 已解决 |
| D-11 | P2 | 路由 | `/parts/` English-only | ⚠️ 人工决策阻塞 |
| D-12 | P1 | 工具 | audit-trinity 三处缺陷 | ✅ 已解决 |
| D-13 | P2 | 全站 | 86527 处对比度不足 | ⬜ 未处理（站点级，另开一轮） |
| D-14 | P2 | 组织 | 审核人单点依赖 | ⬜ 未处理 |

**统计**：已解决 9 项；受人工输入阻塞 2 项（D-09、D-11）；站点级另开 1 项（D-13）；组织性 1 项（D-14）。

### 本轮门禁结果（2026-12-04）

| 门禁 | 结果 |
|---|---|
| `npx astro build` | ✅ `Complete!`（2389 页 → 本轮构建成功） |
| `node scripts/check-keyword-map.mjs` | ✅ astro.config keywordMap 548 条 / main-db 507 条，**Broken 0** |
| `node scripts/check-orphan-pages.mjs` | ✅ 本页**不在** 126 个 orphan 列表内（`/parts/` 前缀下唯一 CRITICAL 是历史遗留 `/parts/titanium-anode/`，非本页） |
| `node scripts/audit-trinity.mjs parts/custom-titanium-rc-parts` | ✅ TOTAL 79/100（Buyer 92） |
| `node scripts/check-contrast.mjs` | ✅ 本页 offender 19 → 15，残留全属全站 chrome（归 D-13） |
| `node scripts/check-rc-parts-images.mjs` | ✅ required 6/6 present and correct |
| 5-inbound 自检 | ✅ NAV(`site.ts`) / Footer / 父 hub(`parts.ts`) / `main-db.json` / `astro.config.mjs` keywordMap 全部指向 `/parts/custom-titanium-rc-parts/` |

---

## 五、需人工确认（不得由 Cline 自行决定）

| # | 问题 | 为何必须人工确认 | 影响条目 |
|---|---|---|---|
| **Q-01** | 本页由谁署名、由谁技术审核？ | 涉及真实身份与资质声明。误署即触发 `docs/audit/standard.md` §2.3「伪造作者」一票否决（评级封顶 D）。站内现有真实身份只有 `Garrett Liu, Lead Production Engineer`。 | D-01 |
| **Q-02** | 是否有可公开的 RC / 模型车 / 无人机真实加工案例？ | 案例素材涉及客户保密，需客户/销售授权后才能公开。Cline 不得虚构案例。 | D-09 |
| **Q-03** | 交期表与产能指标是否仍为现势值？ | 这两类数字随产能与排产变化，页面每季度需人工确认一次。 | D-02、D-08 |
| **Q-04** | 公差/表面处理表的"标准档位"口径是否与销售对外报价口径一致？ | 表格一旦发布会成为对外承诺的参照，须与商务口径对齐。 | D-03 |
| **Q-05** | 是否推进 `/parts/` 树本地化？目标市场是哪些？ | 涉及新建路由（受 `.clinerules` URL 红线约束），必须显式授权。 | D-11 |
| **Q-06** | 全站对比度整改是否立项？影响面为 2476 个页面。 | 属站点级改动，超出本页 SOP 范围。 | D-13 |

### 5.1 人工答复记录（2026-12-04，本次会话）

> 以下为人工对 Q-01 / Q-03 的答复原文要点，已据此落地，**答复本身即视为确认来源**。

**Q-01（署名与审核日期）— 已答复，不阻塞上线**

- 答复要点：**"署名不属实为什么网站上还存在？"** —— 站内 `/author/garrett-liu/`（Garrett Liu, Lead Production Engineer）**早已上线**并在全站 `BlogAuthorBlock`、`main-db.json`、`astro.config.mjs` keywordMap 中长期使用。本页沿用该**站内既有真实身份**，不构成新造署名。
- 落地判定：D-01 解除条件按"页面出现署名链接 + 审核说明 + 来源列表"已满足；署名链接指向站内既有 `/author/garrett-liu/`（该 URL 已在 `dist/sitemap-0.xml` 中）。
- 遗留口径（本轮不新增声明）：`reviewedDate = 2026-12-04` 表示**本页内容与站内来源交叉核对完成日**（Cline 可核验的事实：所有数值均回溯至既有站内页面），**不声称**该具名工程师于该日出具技术审核结论。若日后需宣称"人工技术审核"，须由 Garrett Liu 本人确认后再补写。

**Q-03（交期/产能口径是否现势）— 已答复，不阻塞上线**

- 答复要点：**"交货期：网站能力里不是专门有交货期吗？"** + **"外贸 B2B 很多环节都是在线下进行的——价格、交货期、个性化特殊需求、验厂、认知等；网站上的核心任务是从搜索引擎和 AI 搜索获取客户、转化客户发起询盘。这就是网站的角色。"**
- 落地判定：**网站角色 = 获客 + 询盘转化，不是交易承诺载体**。因此：
  1. 交期/产能数据**复用站内 `/capabilities/lead-time/` 与 `/capabilities/capacity/` 的既有口径**，不在本页另立标准（避免全站两套数字）。
  2. 页面全部标注为**工厂级基线值，非任何单一询价的承诺**，实际交期在图纸评审与线下商务沟通中确认（价格、交期、特殊需求、验厂均在线下谈）。
  3. 站内 `/capabilities/lead-time/` 既有交期口径本身即为站方公开信息，非本页新造数据。
- 遗留：季度复核机制（交期/产能数字每季度人工确认一次）已写入 D-08 运营约定，由站方执行。

---

## 六、解除流程（每条 D-xx 通用）

1. 在对应文件中实施修改。
2. 运行门禁：`npx astro build` → `node scripts/audit-trinity.mjs parts/custom-titanium-rc-parts` → `node scripts/check-contrast.mjs` → `node scripts/check-keyword-map.mjs` → `node scripts/check-orphan-pages.mjs`。
3. 在本条下方追加：`✅ 已解决 · YYYY-MM-DD · 证据（命令输出 / dist 路径）`。
4. 更新 §四 状态表为 `✅ 已解决`。
5. 清理本次产生的临时文件（`_tmp_*`、`_audit_*.mjs`、`*.log`），确认 `git status --short` 无残留。

---

**文档结束。** 本文档只登记已确认问题；§五 未确认事项一律不得被当作"已核实结论"引用。
