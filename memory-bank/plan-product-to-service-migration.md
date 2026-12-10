# 实施计划 — Product → Service 迁移 + @id 规范化 + Product 全站闸门

- **状态**: PLAN_READY（待用户放行后进入实现）
- **system**: `three-path`（Schema / 页面结构 / 内链引用完整性）
- **日期**: 2026-12-09
- **范围红线**: 不改业务文案、不改 URL、不改 SEO 信息架构、不改询盘(RFQ)行为

---

## 1. 目标

1. 全站消除 `schema.org/Product`（含 `ProductGroup` / `IndividualProduct` / `ProductModel`）声明，改为语义真实的 `Service`。
2. 统一 `@id` 片段规范：`#service` / `#part` / `#webpage` / `#organization`，消除悬空引用与重复 `@id`。
3. 建立全站 Product 闸门脚本（JSON-LD `@type` + microdata `itemtype` + RDFa `typeof` 三通道），阻断回归。

---

## 2. 已确认决策（用户已拍板，不得再议）

| # | 决策 | 结论 |
|---|---|---|
| D1 | equipment 页实体类型 | `@type: Service`；`serviceType` 描述对应**加工能力**；关联实际提供该能力的 BOZE 实体；设备型号/行程/加工轴数作为**能力描述或适当属性信息** |
| D2 | standard-part-detail 重复实体 | **只保留一个 Service**；删除重复 `#product` 节点。注意：Service 应表达"标准零部件的**供应或制造服务**"，而非把一个实体零件在语义上直接说成服务 |
| D3 | `#product` 片段 | 统一重命名为 `#part`（零部件相关实体标识，不再声明 Product）。**不保留 legacy `#product` 别名**。建议统一片段集：`#service`（加工/制造/供应服务）、`#part`（零部件实体）、`#webpage`（页面实体）、`#organization`（企业主体） |
| C1 | 属性迁移 | **不机械迁移**。`sku`/`material`/`datePublished`/`image` 不应简单全塞 `additionalProperty`；逐项检查 schema.org 对 `Service` 的属性适用性，合法的保留，不合法的降级为描述或删除 |
| C2 | 引用完整性 | `mainEntity` 必须真实存在；修复 260 个部件页的悬空引用；同时检查 `mainEntityOfPage` / `mentions` / `hasPart` 等关系的引用完整性 |
| C3 | 单一权威输出 | 删除行业页手写 JSON-LD 与 Microdata，避免 Astro 页面与 `schema.ts` 重复生成结构化数据 |
| C4 | 全站闸门 | 覆盖 `Product` / `ProductGroup` / `IndividualProduct` + microdata / RDFa 通道 |

---

## 3. 现状事实（已探明，实施时以此为准）

### 3.1 `src/lib/schema.ts`
- `buildProduct()` @ ~1022–1116：输出 `@type: 'Product'`，`@id: ${url}#product`，含 `sku` / `material` / `datePublished` / `image` / `brand` / `category` / `manufacturer` / `offers`。
- 调用点 3 处：
  - `standard-part-detail` @ ~1720
  - `product-detail` / `part-detail` @ ~1745
  - `equipment-detail` @ ~1803
- `buildWebPage()`：`mainEntity` 硬编码 `${url}#service` → **绝大多数页面悬空的根因**；`@id` 为裸 URL，与 `buildArticle` / `buildCollectionPage` 的裸 URL `@id` 冲突。
- `buildService()`：`@id: ${url}#service`，`mainEntityOfPage` 指向 `input.url`。
- `buildArticle()` / `buildTechArticle()` / `buildCollectionPage()`：`@id` 为裸 URL（与 WebPage 撞车）。
- `buildBreadcrumbList()`：`@id` 为站点级单一 `${SITEROOT}/#breadcrumb`（全站共用一个 ID，跨页不合法但本轮不动，避免扩大范围）。

### 3.2 `src/lib/entity-graph.ts`
- `CATEGORY_TYPE.product = 'Product'` @ ~57 → 覆盖 260 个 registry 实体。
- 实体 `@id` 形态：`https://www.bozemetal.com{page_url}#entity`（注意 namespace 与站点 canonical `cnc.bozemetal.com` 不一致，属既存问题，**不在本轮修**）。

### 3.3 `src/pages/products/industries/[...slug].astro`
- @119：microdata `itemtype="https://schema.org/Product"` + 非法 `itemprop="numberOfItems"`。
- @141–160：内联 JSON-LD `CollectionPage` + `hasPart`/`hasVariant` 的 `Product` 节点（含 `material` 属性）。

### 3.4 悬空 `#product` 引用（非部件页）
| 位置 | 现状 | 真实目标 |
|---|---|---|
| `src/data/comparisons/grade-comparisons.ts` @ 49,55 | `${SITEROOT}/materials/grade-5/#product`、`#product` | 材料页不产 `#product`；可解析实体为 registry `DefinedTerm` `https://www.bozemetal.com/materials/grade-5/#entity` |
| `src/content/blog/how-to-choose-titanium-grade.md` @ 56,59 | `https://cnc.bozemetal.com/materials/grade-5/#product` | 同上 |
| `src/content/blog/ti-6al-4v-grade-5-titanium-guide.md` @ 394 | 手写 `@type: "Product"` | 改为 `Service` 或删除（该块为教学示例代码块） |
| `src/pages/mill-products/dental-titanium-disc.astro` @ 275 | URL 带 `#product` 锚点 | 该页无 `#product` 锚点 → 悬空锚，需改真实锚点 |

> 注：`src/pages/parts/titanium-hydrofoil-fuselage-and-hardware/index.astro:39` 的 `#product-visualisation` 是 **VideoObject 的独立 @id**，与 Product 无关，**不改**。

### 3.5 已锁定属性映射（Service 适用性逐项判定）

schema-dts 事实：`ServiceBase` 含 `areaServed, audience, availableChannel, award, brand, broker, category, hasCertification, hasOfferCatalog, hoursAvailable, isRelatedTo, isSimilarTo, logo, offers, produces, provider, providerMobility, review, serviceArea, serviceAudience, serviceOutput, serviceType, slogan, termsOfService`；`ThingBase` 含 `additionalType, alternateName, description, disambiguatingDescription, identifier, image, mainEntityOfPage, name, owner, potentialAction, sameAs, subjectOf, url`。

| 原属性 | 判定 | 目标 | 依据 |
|---|---|---|---|
| `sku` | ✅ 合法等价 | `identifier` | `identifier` ∈ ThingBase，语义为任意标识符，Part Number 同义 |
| `material` | ⚠️ Service 无原生属性 | `additionalProperty` → `PropertyValue{name:"Material", value}` | 与 `buildService` 既有先例一致（`FinancialProduct` 分支通过 `QuantitativeValueBase` 承载 `additionalProperty`） |
| `datePublished` | ❌ Service 非 CreativeWork | 移到 `WebPage.datePublished` | `WebPage` 是 CreativeWork，`datePublished` 合法 |
| `image` | ✅ | `image` | `image` ∈ ThingBase |
| `category` | ✅ | `category` | `category` ∈ ServiceBase |
| `brand` | ✅ | `brand` | `brand` ∈ ServiceBase |
| `manufacturer` | ❌ Service 无 `manufacturer` | `provider` | `provider` ∈ ServiceBase，且语义更准（服务提供方） |
| `serviceType` | ✅ | `serviceType` | Service 核心属性，承载"供应/制造服务"定性 |
| `areaServed` | ✅ | `areaServed` | ServiceBase |
| `offers` | 🚫 **永不输出** | — | B2B 无公开标价，禁 `Product`/`offers` |
| `aggregateRating` / `review` | 🚫 不输出 | — | 无真实评分数据，禁止伪造 |
| `mainEntityOfPage` | ✅ | 指向 `${url}#webpage` | 随 WebPage `@id` 规范化同步 |

---

## 4. 目标 @id 规范

| 实体 | 新 `@id` | 说明 |
|---|---|---|
| WebPage | `${url}#webpage` | 原为裸 URL，与 Article/CollectionPage 撞车 |
| Article | `${url}#article` | 原为裸 URL |
| TechArticle | `${url}#techarticle` | 原为裸 URL |
| CollectionPage | `${url}#collection` | 原为裸 URL |
| BreadcrumbList | `${url}#breadcrumb` | 原为全站单一 `#breadcrumb`（本轮改 per-page，避免跨页 ID 冲突） |
| Service（服务/能力） | `${url}#service` | 不变 |
| Part Service（零件供应实体） | `${url}#part` | 原 `#product`，**无 legacy 别名** |
| Equipment Service | `${url}#service` | 用户仅授权 `#service`/`#part`/`#webpage`/`#organization`；equipment 属"加工能力"→ 复用 `#service`（**决定：equipment 用 `#service`**） |
| Organization | `${SITEROOT}#organization` | 保持 |

> **决定（自主判断，无歧义）**：equipment 页实体的 `@id` 用 `${url}#service`，不引入未授权的 `#equipment` 片段。

---

## 5. 实施步骤（按序，每步独立可验）

### Step 1 — `src/lib/schema.ts` 核心改造
1. 删除 `buildProduct()` 与 `Product` 类型引用；新增 `buildPartService()`（输出 `Service` + `@id: ${url}#part`）与 `buildEquipmentService()`（输出 `Service` + `@id: ${url}#service`）。
2. 两者按 §3.5 映射表输出属性；**永不输出 `offers` / `aggregateRating` / `review`**。
3. `buildWebPage()`：`@id` → `${url}#webpage`；`mainEntity` 改为**动态派生**（由 pageType 决定目标节点），无对应节点时**省略 `mainEntity`**。
4. `buildArticle` / `buildTechArticle` / `buildCollectionPage` / `buildBreadcrumbList` 分配上表新 `@id`。
5. 全部 `mainEntityOfPage` 指针同步指向 `${url}#webpage`（含 4 处调用方传入 `data.pageUrl` 的）。
6. 保留既有 prop 名（`productName` / `productSku` / `productMaterial` / `productDatePublished` / `suppressProductEntity`）作为兼容入参，内部转映射；`suppressProductEntity` 语义改为"抑制 part 节点"。

### Step 2 — `src/lib/entity-graph.ts`
- `CATEGORY_TYPE.product`：`'Product'` → `'Service'`。
- 核对 `entitySchemaId()` / `getEntityRef()` 输出，确保 260 个产品实体不再以 Product 出现。

### Step 3 — `src/pages/products/industries/[...slug].astro`
- 删除 @141–160 内联 JSON-LD 整块。
- 删除 @119 microdata `itemtype=".../Product"` 与非法 `itemprop="numberOfItems"`（`itemprop="name"` 若保留则需保留 `itemscope` 语义 → 整个 microdata 块删除最干净）。
- 行业层级（行业 → 系统 → 零件）改由 `schema.ts` 表达：`BaseLayout` 传 `collectionName` / `items` / `itemCount`，`schema.ts` 为 `industry-detail` pageType 产出 `CollectionPage` + `ItemList`。

### Step 4 — 悬空引用修复
- `src/data/comparisons/grade-comparisons.ts`：两处 `productId` 指向材料页 registry 实体 `https://www.bozemetal.com/materials/grade-5/#entity`（`DefinedTerm`）；字段名若可安全改则一并改为 `entityId`（先查 `.productId` 消费方）。
- `src/content/blog/how-to-choose-titanium-grade.md` @ 56,59：同步改为真实实体 `@id`。
- `src/content/blog/ti-6al-4v-grade-5-titanium-guide.md` @ 394：`"@type": "Product"` → `"@type": "Service"`（教学示例同步，不改文案含义）。
- `src/pages/mill-products/dental-titanium-disc.astro` @ 275：`#product` 锚点 → 页面上真实存在的锚点（需核对该页实际锚点清单）。

### Step 5 — 审计/校验脚本改造（5 个）
| 脚本 | 改造 |
|---|---|
| `scripts/audit-schema-by-page-type.mjs` | `product`/`equipment` pageType 期望类型 `Product` → `Service` |
| `scripts/audit-trinity.mjs` | `CORE_TYPES_BY_PAGE` 中 `product`/`equipment` 的 `Product` → `Service` |
| `tasks/validate_schema.mjs` | Product offer policy 段改为 Service 语义（禁 `offers`、禁 `aggregateRating`） |
| `tasks/audit_product_pages.mjs` | Product coverage → Service/part coverage |
| `scripts/check-mill-products-schema.mjs` | 已断言无 Product → 保留并加严为"仅 Service" |

### Step 6 — 新增全站闸门 `scripts/check-no-product-schema.mjs`
- 扫描 `dist/**/*.html`：
  - JSON-LD：`<script type="application/ld+json">` 内的 `@type` 递归取值，禁止 `Product` / `ProductGroup` / `IndividualProduct` / `ProductModel`。
  - Microdata：`itemtype` 属性值禁止 `schema.org/Product*`。
  - RDFa：`typeof` 属性值禁止 `schema.org/Product*`。
- **误报规避**：跳过 `<pre>` / `<code>` 内的渲染示例（教学代码块），只解析 JSON-LD script 与真实标签属性。
- 输出：违规文件 + 行号 + 命中类型；非 0 退出码。

---

## 6. 验收门禁（全部必须通过）

| 门禁 | 命令 | 期望 |
|---|---|---|
| G1 类型检查 | `npx tsc --noEmit`（或 `npm run check`） | 0 error |
| G2 构建 | `npm run build` | exit 0 |
| G3 产物扫描 | `node scripts/check-no-product-schema.mjs` | 0 违规 |
| G4 分类型审计 | `node scripts/audit-schema-by-page-type.mjs` | 无 `Product` 期望残留 |
| G5 三位一体 | `node scripts/audit-trinity.mjs` | 通过 |
| G6 引用完整性 | `node scripts/check-schema-references.mjs`（全量扫描 `dist` 内 `mainEntity` / `mainEntityOfPage` / `mentions` / `about` / `isPartOf` / `provider` / `subjectOf` 的 `@id` 可解析性） | 0 悬空 |
| G7 undefined slug | `node scripts/check-undefined-slugs.mjs` | 0 issues |
| G8 keyword map | `node scripts/check-keyword-map.mjs` | 0 broken |
| G9 跨系统 | `node scripts/check-system-belonging.mjs --ci` | 0 violation |
| G10 清洁度 | `git status --short` | 仅预期改动，无临时文件 |

---

## 7. 风险与回滚

| 风险 | 缓解 |
|---|---|
| 260 个部件页 `mainEntity` 从悬空变实有 → 输出变化面大 | 保持节点顺序稳定，仅改 `@id`；构建后 diff 抽查 3 页 |
| `@id` 规范化影响已有外链/引用 | 站内引用全部在同页 `@graph` 内，改为 per-page 片段后仍自洽 |
| `additionalProperty` 在 Service 上的兼容性 | 沿用仓库既有 `buildService` 先例，不新增 schema 特性 |
| equipment 规格未接入 → 决策为"不扩页面改造范围" | 仅在 schema.ts 内用已有 `productName`/`productCategory` + 能力型 `serviceType` 表达；不新增 BaseLayout prop（避免动 13 个页面） |

---

## 8. 允许读取的文件白名单（实施阶段）

- `src/lib/schema.ts`
- `src/lib/entity-graph.ts`
- `src/pages/products/industries/[...slug].astro`
- `src/data/comparisons/grade-comparisons.ts`
- `src/content/blog/how-to-choose-titanium-grade.md`
- `src/content/blog/ti-6al-4v-grade-5-titanium-guide.md`
- `src/pages/mill-products/dental-titanium-disc.astro`
- `src/layouts/BaseLayout.astro`
- `scripts/audit-schema-by-page-type.mjs`
- `scripts/audit-trinity.mjs`
- `scripts/check-mill-products-schema.mjs`
- `scripts/check-no-product-schema.mjs`（新建）
- `tasks/validate_schema.mjs`
- `tasks/audit_product_pages.mjs`

白名单外文件读取需先说明理由并取得确认。

---

## 9. 未决 / 需用户确认

1. **equipment 片段**：本计划自主决定用 `#service`（不引入 `#equipment`）。若用户希望区分，可在此基础上扩展。
2. **equipment 规格接入**：本轮**不**改 13 个 equipment 页、不新增 BaseLayout prop。若用户要求把行程/轴数显式写入 `additionalProperty`，需放开页面改造范围。
3. `grade-comparisons.ts` 字段名 `productId` → `entityId` 重命名是否需要（会波及消费方）。

