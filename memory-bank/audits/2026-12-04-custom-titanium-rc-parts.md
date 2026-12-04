# 内容质量审计报告：`/parts/custom-titanium-rc-parts/`

> 审计日期：2026-12-04
> 审计对象：`src/pages/parts/custom-titanium-rc-parts/index.astro` + `src/components/parts/RCPartsLanding.astro` + `src/data/rc-parts/content.ts`
> 审计标准：`docs/audit/standard.md`（v1.0，基于 Google「以用户为中心」内容规则）
> 辅助工具：`scripts/audit-trinity.mjs`（Trinity 三维评分）、`scripts/check-contrast.mjs`
> 页面类型：`part`（服务/代工落地页，非零售 SKU）
> 审计人：Cline（AI 助手），人工复核待补（见 §五 P0-7）

---

## 一、总览

- **全站总分：56 / 100　评级：D（不足）**
- **是否触发一票否决：否**
  - 未发现采集/抄袭、操纵排名、伪造作者或可验证事实错误。页面所有量化声明均可追溯至站内既有页面或公开标准。
  - 但存在 **D2 专业度与可信度（8/25）** 结构性缺口：页面无署名、无审核人、无来源标注、无实测数据，直接压低整体评级至 D。
- **页面路径合规性**：URL 存在于 `dist/sitemap-0.xml`，由 `src/pages/parts/custom-titanium-rc-parts/index.astro` 静态生成，**未新增任何未经授权的 URL**。
- **内链合规性**：本页 27 个内部 href 已逐条比对 `dist/sitemap-0.xml`，**全部存在**，无死链、无凭空路径。

| 维度 | 满分 | 得分 | 得分率 |
|---|---|---|---|
| D1 内容价值与原创性 | 25 | 17 | 68% |
| D2 专业度与可信度 | 25 | 8 | 32% |
| D3 以用户为中心 | 20 | 12 | 60% |
| D4 页面体验与制作 | 15 | 9 | 60% |
| D5 站点质量与红旗 | 15 | 10 | 67% |
| **合计** | **100** | **56** | **56%** |

Trinity 工具评分（对照 `audit-results/parts/custom-titanium-rc-parts.md`）：**40/100**（Buyer 58｜EEAT 15｜AI 46）。两个口径的分歧本身即结论：**页面"看起来"是一个完整的 B2B 落地页，但缺少可核验的证据层**，因此按 Google 标准（`docs/audit/standard.md`）计分显著更低。

---

## 二、优点（Strengths）

| 项 | 证据 | 说明 |
|---|---|---|
| **1.5 标题准确不夸大** | `RC_SEO.pageTitle` = "Custom Titanium RC Parts Manufacturer \| OEM Screw Kits & CNC Parts"（66 字符）；`metaDescription` 158 字符 | 无标题党、无价格诱导词、无 "Best/Top #1" 修饰，与正文四大能力线完全对应 |
| **2.5 权威信任信号（部分）** | 正文声明 AS9100D 体系、EN 10204 3.1 MTC、FAI 报告；`dist` 运行时含 `Certification` @type | 认证信号在 Schema 层已落地，但**页面可见文案未标注该主张来自哪份证书** |
| **3.1 目的明确、主题聚焦** | 页面全程锁定 B2B OEM/ODM；`RC_HERO.keyFacts` 首条即 "B2B OEM / ODM Only" | 无跨主题拼凑、无零售价格、无 "Buy Now"（`types.ts` 头部纪律声明） |
| **4.5 内容清晰可辨** | 7 个 section 有明确 H2 层级、面包屑、Key Facts 条 | 结构骨架本身无问题（问题在字号与密度，见 §四 W3） |
| **5.4 不承诺无答案问题** | FAQ 7 条答案均给出明确边界（MOQ 100 sets / 500 pcs per SKU、24 h DFM 回复）；质量模块明写 "AS9100D certification demonstrates systems to detect and correct non-conformances — it is not a claim that defects never occur" | 诚实定位是本页最强项之一 |
| **5.6 无欺骗性作者资料** | 页面**当前无署名**，因此不存在伪造作者/AI 头像 | 属"未达标"而非"违规"，详见 §四 W1 |

---

## 三、及格项（Pass but no advantage）

| 项 | 原始 | 现状 | 维持要求 |
|---|---|---|---|
| **1.2 主题完整性** | 覆盖四大能力线 + 四步工作流 + 采购对比 + 质量体系 + FAQ + RFQ 表 | 骨架完整，但**缺交期、产能、公差/表面处理三块买家必查表**（W2） | 补表后此项升至满分，不改动既有骨架 |
| **1.4 引用增量** | 技术声明均为"真实工艺 + 公开材料属性 + 明确标注的行业参考区间"三层分级 | 分级纪律良好，但**没有标注来源出处**（W1） | 保留三层分级写法，追加来源脚注 |
| **2.4 事实准确性** | 已逐条核验：Ti-6Al-4V 密度 4.43 g/cm³、AS9100D、EN 10204 3.1、AS9102 FAI、M3/M3.5/M4/M5、M1.6–M3、5–50 mm、4.43 vs 7.85 g/cm³ | 未发现可验证事实错误 | 维持 YMYL 级事实核验流程，新增数值一律可回溯到站内页面或公开标准 |
| **3.2 面向目标受众** | 表单含 business_type / part_category / quantity / material 字段，MOQ 直接写在表单说明里 | 契合 RC 品牌方/经销商采购场景 | 维持 B2B 门禁字段 |
| **4.2 HTTPS** | 全站 HTTPS，`site` = `https://cnc.bozemetal.com` | 无安全警告 | 持续 |
| **4.4 无干扰插页** | 无插页广告、无广告位 | 干净 | 持续 |
| **5.1 为用户非引流** | 无 affiliate、无 lead-gen 陷阱页，FAQ 回答真实问题 | 以服务用户为主 | 持续 |

---

## 四、不足之处（Weaknesses）

按严重程度排序。

### W1 — 无作者署名、无审核人、无来源标注（**严重 · D2.2 / D2.3 / D2.6 / 2.1**）

- **问题描述**：页面通篇无署名、无审核人、无"数据来源"区块。`content.ts` 头部注释声明了"每个技术声明均为 (a) 真实工艺 (b) 已公开材料属性 (c) 明确标注的行业参考区间"，但这一纪律**只存在于源码注释中，未在页面上对读者可见**。读者无法判断"40–50% weight reduction"这类数值是本厂实测、是行业参考，还是营销话术。
- **证据 URL**：`src/pages/parts/custom-titanium-rc-parts/index.astro`（全文无 author / reviewer 字段）；`src/components/parts/RCPartsLanding.astro` 第 100–344 行（无署名区块）。
- **影响范围**：单页；但 `/parts/` 树下同类页面共 5 个入口链向本页，权威信号缺失会连带削弱整簇。
- **对应规则**：D2.1（来源/证据）、D2.2（署名与作者背景）、D2.3（专家撰写/审核）、D2.6（AI 披露与人工把关）、D5.6。

### W2 — 缺交期、产能、公差/表面处理三张买家必查表（**严重 · 1.2 / 3.4 / 3.5**）

- **问题描述**：Trinity 审计的 Buyer Decision Chain 中 `timeDecision`、`capacityLock`、`fileProcess` 三项均为 ❌。买家在 `/parts/custom-titanium-rc-parts/` 上读完，仍**必须跳到 `/capabilities/lead-time/`、`/capabilities/capacity/`、`/capabilities/inspection/` 才能拿到交期、产能与公差档位**。这是采购漏斗的断点：转化入口存在，但决策依据不在页内。
- **证据 URL**：`audit-results/parts/custom-titanium-rc-parts.md` §1（timeDecision ❌ / capacityLock ❌ / fileProcess ❌）；`src/pages/capabilities/lead-time/index.astro` L15–29（4 档交期表 + 6 项影响因素）；`src/components/capabilities/CapacityPage.astro` L244–254（产能指标）；`src/pages/capabilities/inspection.astro`（CMM 0.0015 mm 精度）。
- **影响范围**：单页，直接影响 B2B 询盘转化。
- **对应规则**：D1.2（完整性）、D3.4（读完可达成目标）、D3.5（无需二次搜索）。

### W3 — 卡片与辅助文字字号过小、层级对比不足（**中 · 4.3 / 4.5**）

- **问题描述**：能力卡正文 `text-xs`（12px）、数据脚注 `text-[11px]`（11px）、Key Facts 标签 `text-[11px]`（11px），且大量使用 `color-mix(... 55%/60%/70%)` 透明衰减。在 100% 缩放的桌面与移动端均属可读性下限以下；同时被 `scripts/check-contrast.mjs` 判为对比不足。
- **证据 URL**：`src/components/parts/RCPartsLanding.astro` L95（`text-[11px]` + 60% 透明）、L120/L123（`text-xs`）、L126（`text-[11px]` + 55% 透明）、L150（`text-[11px]` badge）、L154（`text-xs`）、L187/L189（表格 `text-xs` + 60%/80%）、L211（`text-xs` + 70%）。
- **对比基线**：`scripts/check-contrast.mjs` 全站扫描结果（`_tmp_base.txt`）：2476 个 HTML 文件、**86537 处 < 4.5:1**，其中 41449 处来自 opacity 衰减文本。本页属于该模式的集中区（多处 `opacity`/`color-mix` 低百分比）。
- **影响范围**：本页全部卡片/表格/表单辅助文字；同模式在站内广泛存在（属站点级债务）。
- **对应规则**：D4.3（移动端适配）、D4.5（主要内容清晰可辨）。

### W4 — 关键数值缺少"行业参考值 vs 本厂保证值"的显式标注（**中 · 2.1 / 2.4**）

- **问题描述**：`RC_CAPABILITIES[].datum` 中出现了 "Reference range"、"Specification boundary" 等前缀，但这是**英文散文式标注**，在快速扫读场景下极易被跳过；且 "Roughly 43% weight reduction against steel"（`value` 字段）没有同级标注。买家因此可能把参考区间当作对本单报价的承诺。
- **证据 URL**：`src/data/rc-parts/content.ts` L67（datum "Reference range…"）、L89（value "Roughly 43% weight reduction…" 无标注）、L91（datum "Reference range…"）、L103（datum "Specification boundary…"）。
- **影响范围**：本页 4 张能力卡。
- **对应规则**：D2.1（可信呈现）、D2.4（事实准确）。

### W5 — 无"适用 / 不适用"买家指引（**中 · 3.2 / 3.4**）

- **问题描述**：Trinity `bestForPattern` 为 ❌。页面只说"我们能做什么"，没说"什么情况下不要找我们"。这正是 2026-10-15 全站审计 W1–W4 之后仍未闭环的那一类"诚实定位"缺口。
- **证据 URL**：`audit-results/parts/custom-titanium-rc-parts.md` §3（bestForPattern ❌）。
- **影响范围**：单页；影响询盘质量（降低不匹配线索）。
- **对应规则**：D3.2、D3.4。

### W6 — 文件提交流程只在表单 placeholder 中隐含表达（**低 · fileProcess**）

- **问题描述**：Trinity `fileProcess` ❌。页面确实接受 STEP/IGES/PDF/DWG/DXF（见 L324 与 L330–334），但这是**表单实现细节**，不是正文里的"买家该准备什么文件"指引。
- **证据 URL**：`src/components/parts/RCPartsLanding.astro` L324（textarea placeholder）、L327–334（附件字段）。
- **影响范围**：单页。
- **对应规则**：D3.4、D4.5。

### W7 — `scripts/audit-trinity.mjs` 存在三处工具缺陷（**低 · 工具可靠性**）

- **问题描述**：
  1. `CORE_TYPES_BY_PAGE`（L217–228）**无 `part` 键**，导致 `expectedCore` 恒为 `[]`、`coreTypePresent` 被无条件判为 ✅，页面类型专属的 schema 缺失不会被发现。
  2. `aiChecks.articleSchema`（L267）对**所有页面类型**一律要求 Article/BlogPosting/NewsArticle。服务页 / 落地页本就不该挂 Article（会造成实体类型错配），该检查对非内容页是伪缺陷。
  3. `aiChecks` 的 `headingNumbered`（L274）、`bulletOrStepList`（L275）、`quotedSpec`（L276）分别只扫描 `content`（页面文件本身），**不扫描 `allContent`**（页面 + 导入组件）。本页正文全部在 `RCPartsLanding.astro` 里，页面文件仅有 `<RCPartsLanding />` 一行，导致这 3 项**结构性误判为 ❌**。
- **证据 URL**：`scripts/audit-trinity.mjs` L132–147（`allContent` 组装）、L217–228（映射表）、L267、L274–276。
- **影响范围**：全部 `part` 类型页面的 Trinity 评分失真；`audit-results/**` 中所有 `part` 页报告均带伪 ❌。
- **对应规则**：非内容规则，属工具自身缺陷。

### W8 — 无 "最后更新 / 复核日期"（**低 · freshnessDate**）

- **问题描述**：Trinity `freshnessDate` ❌。页面无 `dateModified`/`updated` 字段。对 B2B 采购页，"这份数据什么时候核过"是合理关切（交期表会随产能变化）。
- **证据 URL**：`src/pages/parts/custom-titanium-rc-parts/index.astro`（无 `articleDateModified` 或等价 props）。
- **影响范围**：单页。
- **对应规则**：D2.1、D5.5。

---

## 五、优化方案（Action Plan）

### 5.1 P0（立即，1–2 周）

| # | 问题 | 具体动作 | 负责人 | 预期影响 | 验证方式 | 复查时间 |
|---|---|---|---|---|---|---|
| **P0-1** | W1 无署名/审核/来源 | ① 在 `RCPartsLanding.astro` 新增"本页由谁写、谁核、数据从哪来"区块；② 署名沿用站内既有真实人物 **Garrett Liu, Lead Production Engineer**（`<a href="/author/garrett-liu/" rel="author">`，该页在 `dist/sitemap-0.xml` 中存在）；③ 同步在 `index.astro` 传 `articleDateModified="2026-12-04"`；④ 附"本页为英文页面，无本地化版本"的说明 | Cline（内容）+ 人工复核 | D2.2 0.5→3.5/4；D2.3 0.5→3/5；D2.1 2→4/5；D5.6 维持 2/2 | `dist/parts/custom-titanium-rc-parts/index.html` 含署名链接与日期；`node scripts/audit-trinity.mjs parts/custom-titanium-rc-parts` 的 `freshnessDate` 转 ✅ | 2027-01 |
| **P0-2** | W2 缺交期/产能表 | 在页面内新增"交期与产能"section：交期表**直接复用** `/capabilities/lead-time/` 的 4 档口径（sample 3-5 BD / prototype 10-15 BD / small-batch 15-25 BD / production 25-45 BD）+ 6 项影响因素；产能引用 `/capabilities/capacity/` 既有指标（>45,000 parts/yr、8,500+ spindle hours/month、2 h 设备切换、8–2 周 Grade 5/23 安全库存、>98% OTD TTM 2025）；**全部标注"工厂级基线值，非本单承诺"** | Cline | Buyer `timeDecision` ✅、`capacityLock` ✅；D1.2 +1.5；D3.4 +1 | Trinity 评分中两项转 ✅；页面出现两张 `<table>` | 2027-01 |
| **P0-3** | W2 缺公差/表面处理表 | 新增"公差与表面处理"表，数值**仅取自站内已核验来源**：CMM 精度 0.0015 mm（`/capabilities/inspection/`）、薄壁件 ±0.015 mm 壁厚 / ∅0.02 mm 真实位置 / Ra ≤ 0.4 µm（`/case-studies/aerospace-thin-wall-housing/`）、螺纹 Ra 0.38–0.42 µm / Cpk 1.67（`/case-studies/medical-bone-screws/`）、表面处理链交期 passivation 2-3 BD / anodizing Type II-III 3-5 BD（`/capabilities/lead-time/`）；**明确标注"案例实测值，非所有零件的通用保证"** | Cline | 满足 7.1 产品页"公差/表面处理"硬信息要求；Buyer `riskMitigation` 保持 ✅ 并强化 | 表中每个数值可回溯到上述 3 个已存在 URL | 2027-01 |
| **P0-4** | W4 数值标注不足 | 给 4 张能力卡中所有量化 `value` 增加**视觉同级**的参考值标签（"行业参考值，非逐件保证"），并对 `datum` 增加 `source` 字段（标准号或站内来源路径） | Cline | D2.1 +1；D2.4 维持 | 卡片中每条数字旁有可见标签 | 2027-01 |
| **P0-5** | W3 字号与对比 | 卡片正文 `text-xs`→`text-sm`/`text-base`；数据脚注 `text-[11px]`→`text-sm`；Key Facts 标签 `text-[11px]`→`text-sm`；透明度衰减由 55%/60%/70% 提升至 **≥75%**；`padding` 由 `p-3/p-4` 提升至 `p-5/p-6` | Cline | D4.3 +1；D4.5 +1；本页对比违规项清零 | `node scripts/check-contrast.mjs` 中本页 offenders 数下降至 0；`dist` HTML 内 `text-[11px]`/`text-xs` 计数为 0 | 2027-01 |
| **P0-6** | W5 / W6 买家指引 | 新增"这批订单适合我们 / 不适合我们"两栏卡片（Best for / Not suitable for）；新增"你需要准备的资料清单"（2D 图纸 PDF/DWG/DXF、3D 模型 STEP/IGES、材料牌号、表面处理、每 SKU 数量、包装要求、目标交期、竞品样件逆向） | Cline | Trinity `bestForPattern` ✅、`fileProcess` ✅；Buyer `comparison` ✅ | Trinity 评分项转 ✅ | 2027-01 |
| **P0-7** | 人工复核缺失 | **本页所有新增数值与署名，必须由真实工程师复核后再上线。** Cline 只负责内容组织与数据搬运，不构成技术审核 | 人类工程师（Garrett Liu 或指定审核人） | 满足 `docs/audit/standard.md` §2.3 一票否决中"伪造作者"的规避要求 | 审核人确认记录 | 上线前 |

### 5.2 P1（4–8 周）

| # | 问题 | 具体动作 | 负责人 | 预期影响 | 验证方式 | 复查时间 |
|---|---|---|---|---|---|---|
| **P1-1** | W7 工具缺陷 | 修 `scripts/audit-trinity.mjs`：① `CORE_TYPES_BY_PAGE` 增 `'part': ['Service']`、`'service-detail': ['Service']`；② `articleSchema` 仅对 `blog-post` / `case-study` 计分，服务/落地页不适用；③ `headingNumbered` / `bulletOrStepList` / `quotedSpec` 改扫 `allContent`；④ 修正页面类型判定顺序（`slug.startsWith('parts/')` 应优先于 `material` 之类的兜底正则） | Cline | `part` 页评分不再失真；`audit-results/**` 中 `part` 页伪 ❌ 清除 | 重新跑 `--all` 后 diff `audit-results/` 变化量可控 | 2027-01 |
| **P1-2** | W8 新鲜度 | 增加"最后复核"日期显示 + `dateModified`，并建立"交期/产能表每季度复核"的运营约定 | 人类 + Cline | D5.5 维持；数据可信度 | 页面显示复核日期 | 2027-01 |
| **P1-3** | 站内对比度债务 | 全站 86537 处 < 4.5:1（本页为集中区）。制定 CSS 令牌级整改计划：把 `color-mix(in srgb, var(--theme-text) 40–60%, transparent)` 收敛为 ≥75% 的固定档位，优先处理 `opacity: 0.3/0.4/0.45/0.5` 四类衰减 | Cline | 全站 D4 提升 | `check-contrast.mjs` offenders 逐月下降 | 2027-Q2 |
| **P1-4** | 案例支撑不足 | 补充 ≥2 个 RC/模型车/无人机行业真实加工案例（当前 `case-studies/` 共 3 个，均为医疗/航天/半导体） | 人类提供素材 + Cline 整理 | D1.1 +2；D3.3 +1 | `case-studies/` 数量与行业分布 | 2027-Q2 |

### 5.3 P2（季度排期）

| # | 问题 | 具体动作 | 预期影响 |
|---|---|---|---|
| **P2-1** | 本地化 | `/parts/` 树当前为 English-only（`EN_ONLY_PREFIXES`）。若目标市场含非英语区，评估本地化 `/zh-cn/parts/custom-titanium-rc-parts/` 等变体 | 扩大覆盖 |
| **P2-2** | 影像升级 | `/images/rc-parts/*` 当前为占位图（`docs/2026.12.04/rc-parts-media-delivery-spec.md` 交付契约）。替换为真实车间/零件摄影 | D4.6 +1.5 |
| **P2-3** | 第二审核人 | 站内目前仅 1 名具名审核人（`/author/garrett-liu/`），单点依赖（2026-10-15 审计遗留项） | E-E-A-T 冗余 |

---

## 六、复查计划

1. **改动后 2–4 周**：检查 `/parts/custom-titanium-rc-parts/` 的抓取与索引状态、`dist/sitemap-0.xml` URL 保持、对比度违规项归零、Trinity 评分变化。
2. **下次核心更新发布后一周**：按 `docs/audit/standard.md` 重新打分并与本报告对比（D1–D5 逐项）。
3. **季度**：复核交期表与产能指标的现势性（这两类数值随产能变化，页面需同步）。
4. **人工复核节点**：P0-7 工程师签字前，本报告结论不得作为"已达标"的对外依据。

---

## 七、变更影响面（本次 P0 全部落地时的文件清单）

| 文件 | 变更类型 | 说明 |
|---|---|---|
| `src/data/rc-parts/types.ts` | 修改 | 新增 `RcLeadTimeRow` / `RcToleranceRow` / `RcBuyerGuidance` / `RcSourceNote` 类型；`RcCapability` 增 `valueLabel` / `source` 字段 |
| `src/data/rc-parts/content.ts` | 修改 | 新增 `RC_LEAD_TIMES` / `RC_TOLERANCES` / `RC_BUYER_GUIDANCE` / `RC_FILE_REQUIREMENTS` / `RC_AUTHOR` / `RC_SOURCES`；为 `RC_CAPABILITIES` 补 `valueLabel` + `source` |
| `src/components/parts/RCPartsLanding.astro` | 修改 | 新增 4 个 section（交期产能表 / 公差表面处理表 / 买家指引 / 署名与来源）；全页字号与透明度提升 |
| `src/pages/parts/custom-titanium-rc-parts/index.astro` | 修改 | 传 `articleDateModified`；如 `BaseLayout` 支持则传 `howtoItem` |
| `scripts/audit-trinity.mjs` | 修改 | P1-1 三项修复 |

---

**审计结论**：本页**不存在事实错误、不存在欺骗性内容、无死链、无越权 URL**，底子干净；失分集中在 **"可信度证据层缺失"（W1）与"买家决策数据不在页内"（W2）** 两处，属于可完全通过内容层修复的问题。完成 P0-1 ~ P0-6 并经 P0-7 人工复核后，预计 **56 → 78–82 分（C 及格 → B 良好）**。
