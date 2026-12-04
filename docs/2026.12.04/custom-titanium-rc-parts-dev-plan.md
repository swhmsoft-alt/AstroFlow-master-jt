# Custom Titanium RC Parts 落地页 — 开发计划与实施记录

**目标路由：** `/parts/custom-titanium-rc-parts/`
**规格来源：** `docs/2026.12.04/custom-titanium-rc-parts-landing-page-sp.md`
**实施日期：** 2026-12-04
**技术栈：** Astro 5 + Tailwind（继承全局 tokens）+ TypeScript 数据层 + 原生 PHP 询盘端点

---

## 0. 决策摘要（Hub-Mapping-First）

| 项 | 结论 |
|---|---|
| 决策维度 | **D2 — Who can**（供应商资格 / OEM 制造能力）。次要维度 D1（材料与工艺：Grade 5 Ti-6Al-4V、冷镦、Swiss 车削、3/5 轴铣削）与 D4（24h DFM / 交期由 `/capabilities/lead-time/` 承接） |
| 归属 Hub | `/parts/`（Titanium Parts 采购网关）。**不新建根级路径** |
| 落地 URL | `/parts/custom-titanium-rc-parts/`（目录式显式路由，非动态路由） |
| 语言 | English-only（`/parts/` 整树已在 `EN_ONLY_PREFIXES` 中） |
| Schema | `Service`（含页级 `OfferCatalog` 子集）+ `FAQPage` + `BreadcrumbList`。**不输出 Product / Offer**（B2B 按图生产，非零售 SKU，规避 GSC Merchant Listings） |

### 为什么不是 PART_PAGES 条目
`/parts/` 下的常规品类页由 `src/data/parts.ts` 的 `PART_PAGES` 驱动（9 段式通用品类结构）。本主题是**独立专题垂直**：拥有自己的 B2B 过滤机制（MOQ、业务类型字段、私牌包装工作流）、自己的对比表与 FAQ 语义。因此采用与水翼专题（`/parts/titanium-hydrofoil-fuselage-and-hardware/`）相同的**独立页面 + 独立组件 + 独立数据模块**模式，同时仍然挂在 `/parts/` Hub 之下并被其交叉链接。

---

## 1. 文件清单

### 新增
| 文件 | 职责 |
|---|---|
| `src/pages/parts/custom-titanium-rc-parts/index.astro` | 页面入口：`BaseLayout` props（SEO / Service / FAQPage / Breadcrumb / alternateLinks）+ 渲染 `RCPartsLanding` |
| `src/components/parts/RCPartsLanding.astro` | Section 1–7 全部正文（Breadcrumb、Hero、Key Facts Strip、能力矩阵、工作流、对比表、AS9100D 模块、FAQ、`#rfq-form` 表单 + 客户端 JS） |
| `src/data/rc-parts/types.ts` | 类型定义（`RcCapability` / `RcWorkflowStep` / `RcComparisonRow` / `RcQualityModule` / `RcFaq` / `RcRelatedLink` / `RcOfferItem` 等） |
| `src/data/rc-parts/content.ts` | 全部文案数据（SEO、Hero、能力矩阵、工作流、对比表、质量模块、FAQ、OfferCatalog 项、相关链接） |
| `src/data/rc-parts/index.ts` | barrel export |
| `docs/2026.12.04/custom-titanium-rc-parts-dev-plan.md` | 本文档 |

### 修改
| 文件 | 改动 |
|---|---|
| `src/lib/schema.ts` | ① `buildService()` 新增可选 `offerCatalog` 入参 → 页级 `hasOfferCatalog`（F10：扩展而非复制 builder）；② `SchemaPageData` 新增 `serviceOfferCatalog`；③ `service-detail` 分支透传；④ `NAV_LABEL_MAP` 新增面包屑标签 |
| `src/layouts/BaseLayout.astro` | 新增 `serviceOfferCatalog` prop 并透传至 `schemaData` |
| `src/config/site.ts` | 顶部 Solutions 下拉新增 "Custom Titanium RC Parts"（5-inbound #1） |
| `src/components/Footer.astro` | Quick Links 新增 EN-only 条目（5-inbound #2） |
| `src/data/parts.ts` | ① `PARTS_LANDING.categories` 新增分类卡片；② `PARTS_LANDING.relatedEntities` + 3 处品类页 `relatedEntities` 新增交叉链接（5-inbound #3） |
| `src/pages/parts/index.astro` | ItemList 新增条目，`itemCount` 由 `+1` 改为 `+2` |
| `src/config/route-availability.mjs` | `EN_ONLY_PREFIXES` 新增 `/parts/custom-titanium-rc-parts/` |
| `astro.config.mjs` | `keywordMap` 新增 5 个短语（5-inbound #5） |
| `data/keywords/main-db.json` | 新增 5 条 `status: mapped` 关键词（5-inbound #4） |
| `public/submit-rfq.php` | ① 新增可选字段 `business_type` / `part_category`；② 新增 `return_to` 同源回跳（校验失败回到本页而非广告落地页）；③ 归档日志与邮件正文追加两个 B2B 字段 |


---

## 2. 页面结构（Section 1–7）

| Section | 内容 | 转化角色 |
|---|---|---|
| 1 | Breadcrumb + Hero（eyebrow / H1 / lead）+ 紧凑 Key Facts Strip（5 格 `grid-cols-2 md:grid-cols-5 gap-px`）+ 双 CTA | B2B 身份过滤与首屏分流 |
| 2 | 4-Card OEM 能力矩阵（螺丝套件 / 转向拉杆 / 传动悬挂 / FPV 无人机） | 能力可信度 |
| 3 | Turnkey 私牌工作流 4 步（每步带交付物标签） | 降低决策摩擦 |
| 4 | B2B 寻源对比表（3 列 × 4 行） | 用对比逻辑说服采购/品牌方 |
| 5 | AS9100D 质量体系 4 模块 + 内链集群 | 风险消除与权重流转 |
| 6 | GEO FAQ 6 题（`<details>` 手风琴） | AI 搜索引用就绪 |
| 7 | `#rfq-form` B2B 询盘表单 | 主转化出口 |

### FAQ 一致性保证
可见 FAQ 区块与 `FAQPage` schema **渲染自同一个 `RC_FAQS` 数组**，因此逐字一致是构造性保证，而非人工校对。

---

## 3. Schema 设计

```
BaseLayout pageType="service-detail"
  ├─ serviceName / serviceDescription / serviceCategory / serviceType
  ├─ serviceOfferCatalog = { name: 'Core OEM Manufacturing Capabilities', items: RC_OFFER_ITEMS }
  ├─ faqItems = RC_FAQS.map(f => ({ question, answer }))   ← 注意键名，非 {q,a}
  ├─ breadcrumbItems（显式，覆盖自动推导，保持与可见面包屑一致）
  └─ alternateLinks = [{ lang: 'en', href: '/parts/custom-titanium-rc-parts/' }]
```

**为何不手写 `<script type="application/ld+json">`：** 违反 SOP F4。Service / FAQPage 均由 `buildPageGraph()` 统一产出。页级 `OfferCatalog` 通过**扩展** `buildService()`（新增可选入参）实现，而非在页面内复制 builder（SOP F10）。

**Organization 引用：** `Service.provider` 指向全局 `ORG_ID`（`https://www.bozemetal.com/#organization`），页级 OfferCatalog 的每个 `itemOffered.provider` 同样指向 `ORG_ID`。**不重复定义 Organization 实体**，符合规格稿第 5 条要求与 schema.ts 冻结红线。

**不输出 Product / Offer：** B2B 按图生产，无公开单价。`buildProduct()` 自 2026-10-21 起也不再输出 `Offer`（GSC Merchant Listings 修复），本页面选择更保守的方案：完全不输出 Product。

---

## 4. 内链白名单（全部为项目内已存在路由）

| 锚文本 | 目标 | 用途 |
|---|---|---|
| Titanium Parts Hub | `/parts/` | 父 Hub |
| Titanium CNC Parts | `/parts/titanium-cnc-parts/` | 工艺同侪 |
| Grade 5 Titanium (Ti-6Al-4V) | `/materials/grade-5/` | 材料 |
| AS9100D Titanium Supplier | `/as9100-titanium-supplier/` | 质量体系深度页 |
| Titanium CNC Machining Services | `/titanium-cnc-machining-services/` | 加工能力回链 |
| Titanium Surface Treatment | `/titanium-surface-treatment/` | PVD / 阳极氧化支撑 |
| Titanium Fasteners | `/standard-parts/fasteners/` | 相邻产品线 |
| Aerospace Titanium Machining | `/industries/aerospace/` | 航空级语境 |
| Request a Quote | `/rfq/` | 转化路径 |

> ⚠️ 规格稿中的 `https://fastener.bozemetal.com/` **未通过核验**（本次未验证其可达性与站点归属），按红线要求**不予采用**；改用站内已核验的 `/standard-parts/fasteners/`。

---

## 5. 入链（5 处，缺一即为孤儿页）


---

## 6. 图片资产清单

### 当前上线使用的真实文件（已存在，无 404）
| 位置 | 文件 | 内容 |
|---|---|---|
| OG / Card 01 | `/images/products/titanium-socket-head-cap-screw-iso-4762.webp` | Grade 5 钛六角内孔圆柱头螺钉（ISO 4762） |
| Card 02 | `/images/products/titanium-linkage-pivot-bolt.webp` | 钛连杆枢轴螺栓 |
| Card 03 | `/images/products/titanium-main-pivot-axle.webp` | 钛传动 / 悬挂枢轴轴 |
| Card 04 | `/images/products/ti-parts-cat-uav-airframe-panel-bracket_min.webp` | 钛 UAV 机体支架 |
| Hero 背景 | `/uploads/Golden Hour CNC Workshop.webp` | 车间实拍 |

### 最终摄影替换目标路径（`public/images/rc-parts/`，当前为空目录）
| 目标文件名 | 内容要求 | alt 文本 |
|---|---|---|
| `hero-rc-titanium-parts.webp` | RC 钛零件成套实拍 | `Grade 5 titanium RC hardware set for OEM brands` |
| `rc-titanium-screw-kit-bom.webp` | 分装好的钛螺丝套件 + 标签袋，可见 M3/M4 规格 | `Grade 5 titanium RC screw kit organized by chassis location` |
| `cnc-titanium-turnbuckle-swiss-turning.webp` | 车削中的钛转向拉杆或成品拉杆组 | `CNC titanium turnbuckles for RC steering linkage` |
| `titanium-rc-drivetrain-hardware.webp` | 传动轴 / 避震轴 / 六角轮毂紧凑排列 | `Titanium RC drivetrain and suspension hardware set` |
| `fpv-drone-titanium-standoffs.webp` | M2/M3 无人机钛螺柱 / 机架螺丝 | `FPV drone titanium frame screws and standoffs` |
| `private-label-rc-titanium-packaging.webp` | 品牌泡罩卡 / 头卡 + 钛零件包装实物 | `Private-label retail packaging for titanium RC parts` |
| `as9100d-inspection-titanium-rc-parts.webp` | 三坐标 / 光学检测 RC 钛件场景 | `Dimensional inspection of titanium RC components` |

> 生成需消耗 MiniMax 订阅额度，**必须先获得人工逐项批准**。在批准前，页面使用上表「当前上线使用的真实文件」，alt 文本与实际图片内容一致，无占位符外链。

---

## 7. 合规边界（交付前自查）

- ✅ 无零售定价、无 "Buy Now"、无单件消费语言、无 SKU / 库存语言
- ✅ 无 torque K-factor、无咬合 / 卡死（galling / seizure）测试数据、无摩擦系数数据
- ✅ 减重数据（40–50%）均标注为**行业常见参考区间**，并说明取决于规格组合，非逐件保证
- ✅ 对比表不出现任何竞品名称，不使用「永不弯曲」「零失效」等绝对化表述
- ✅ 无编造的认证编号 / 标准号 / 产能数字；AS9100D 引用与站点既有证书一致（Bureau Veritas CN054217）
- ✅ FAQ 可见文本与 FAQPage schema 逐字一致（同一数据源）
- ✅ 所有内链指向项目内已存在路由；外链 `fastener.bozemetal.com` 已剔除
- ✅ 所有 URL 以 `/` 结尾（`astro.config.mjs` 已设 `trailingSlash: 'always'`）
- ✅ 图片均有明确 alt

---

## 8. 询盘表单（`#rfq-form`）契约

- **端点：** `POST /submit-rfq.php`（`enctype="multipart/form-data"`），与站点既有 `/titanium-machining/`、`/rfq/` 表单同一端点
- **蜜罐：** `bot-field`（隐藏字段，服务端静默丢弃）
- **字段：** `name` `email` `phone` `company` `business_type` `part_category` `quantity` `material` `details` `drawing_attachment` `return_to`
- **`business_type` / `part_category`：** 规格稿要求的 B2B 过滤字段（RC 品牌 / 经销商 / 电商零售商 / 模型店；零件品类）。服务端为**新增可选字段**，缺省时解析为空并在归档与邮件正文打印 "Not specified"，**不改变任何既有表单的行为**
- **`return_to`：** 新增同源回跳。服务端仅接受以 `/` 开头且非 `//` 开头的路径（阻断 protocol-relative / open redirect），非法或缺省时回落到历史默认 `/titanium-machining/`。因此本页校验失败后回到本页并显示错误横幅，而旧表单行为不变
- **附件：** 白名单 `step / stp / igs / iges / pdf / dwg / dxf / zip`，25 MB 上限；并保留「图纸改走邮件」的提示
- **客户端 JS：** 防重复提交、`?rfq=error` 错误横幅、Secondary CTA「Request OEM Sample Kit」自动预选 Part Category = "OEM sample kit"

---

## 9. 验证门禁

| 门禁 | 命令 | 期望 |
|---|---|---|
| G1 slug | `node scripts/check-undefined-slugs.mjs` | 0 issue |
| G2 构建 | `npx astro build` | `[build] Complete!` |
| G3 schema | 检视 `dist/parts/custom-titanium-rc-parts/index.html` | `Service`（含 `hasOfferCatalog` 4 项）+ `FAQPage`（6 题，`name`/`text` 非空）+ `BreadcrumbList` |
| G4 关键词 | `node scripts/check-keyword-map.mjs` | 0 broken |
| G5 死链 | `node scripts/check-dead-links.mjs` | 0 broken |
| G6 入链 | 人工核对 5 处入链 | NAV / Footer / 父 Hub / keywordMap / main-db 全部更新 |
| G7 路由 | `dist/sitemap-*.xml` | 含 `/parts/custom-titanium-rc-parts/` |
| G8 清洁 | `git status --short` | 无临时文件残留 |

---

## 10. 遗留项 / 需人工决策

1. **付费生图未执行** —— 需人工批准后按 §6 目标路径生成并替换。
2. **`fastener.bozemetal.com` 未采用** —— 若确认为可用子站，可在 §4 内链白名单中补入（需先核验可达性与归属）。
3. **`public/submit-rfq.php` 需随 dist 一起部署** —— 站点为静态构建 + FTP 部署，`dist/submit-rfq.php` 覆盖后，$error_url 回跳与两个新字段才会在线生效（部署属 Ops 范畴，不在 Cline 交付内）。
4. **memory-bank 记录** —— 可追加至 `memory-bank/activeContext.md`（Closed-Loop）与 `memory-bank/progress.md`。

| # | 来源 | 落点 |
|---|---|---|
| 1 | 顶部 NAV（Solutions 下拉） | `src/config/site.ts` → NAVIGATION |
| 2 | Footer Quick Links | `src/components/Footer.astro`（EN-only 渲染） |
| 3 | 父 Hub 交叉链接 | `src/data/parts.ts` → `PARTS_LANDING.categories` 卡片 + 4 处 `relatedEntities`；`src/pages/parts/index.astro` ItemList |
| 4 | 关键词库 | `data/keywords/main-db.json` → 5 条 `mapped` 记录 |
| 5 | 构建期 keywordMap | `astro.config.mjs` → `keywordMap` 5 个短语 |
