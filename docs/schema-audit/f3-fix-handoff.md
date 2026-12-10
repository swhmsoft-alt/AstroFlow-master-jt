# F3 修复交接单 — Schema 重复 `@id` 收敛 + 相邻缺陷

> **用途**：本文件是 `/newtask` 切换后的唯一入口。上一轮只做了只读评估（`f3-duplicate-id-assessment.md`），**未改任何业务代码**。
> **状态**：等待用户授权后实施。system = `three-path`。
> **本轮新增发现**：正文/JSON-LD 文案存在**标准号被删空的空洞**（见 §4），已 live 在 `dist/`。

---

## 1. 会话上下文摘要

| 项 | 值 |
|---|---|
| 当前 Phase | `F3-DUPLICATE-ID-FIX`（评估已完成，修复未授权） |
| 当前 system | `three-path`（页级 Schema / 内链 / 页面结构） |
| 下一门禁 | `F3 重复 @id 修复落地` + `check-duplicate-schema-ids` 新门禁 |
| 可动白名单 | `src/lib/schema.ts` · `src/layouts/BaseLayout.astro` · 10 个 service 页面 · `src/pages/author/garrett-liu.astro` · `src/components/materials/{Grade,Standard}StructuredData.astro` · `scripts/` · `docs/schema-audit/` · `memory-bank/` |
| 禁动 | `src/content/blog/**`（= `content-quality` system）· `public/` 媒体台账（= `media`）· 部署 |

---

## 2. 缺陷家族与根因（已验证）

根因 = **Schema 双发**：blk0（`src/lib/schema.ts` → `buildPageGraph()`，唯一权威）与 blk1（页面内联 `<script type="application/ld+json">`）对同一实体各发一次、同一 `@id`。
**内联块是独立 script，不在 blk0 的 `@graph` 内** —— 删掉其中一个不会自动消除另一个。

| 家族 | 数量 | 严重级 | 状态 |
|---|---|---|---|
| `#service` 同页重复 | 10 页 | P1 | 本轮逐页复核完毕 |
| `#webpage` 同页重复 | 1 页 | P1 | 已定位（author 页） |
| `#breadcrumb` 同页重复 | 230 页 | P1 | 来自上一轮报告，**本轮未复测** |
| 裸 URL `mainEntity`/`mainEntityOfPage` 悬空 | 176 条 | P1 | 来自上一轮报告，**本轮未复测** |

### 2.1 blk0 侧关键锚点（`src/lib/schema.ts`，行号以本轮读取为准）

| 位置 | 内容 |
|---|---|
| `schema.ts:1074` | `buildService()` → `'@id': \`${input.url}#service\`` ← **与内联块撞车的源头** |
| `schema.ts:1080` | `buildService()` 已有 `mainEntityOfPage: { '@id': \`${input.url}#webpage\` }` |
| `schema.ts:1081` | `buildService()` → `provider: { '@id': ORG_ID }`（= `https://www.bozemetal.com/#organization`） |
| `schema.ts:1085-1106` | `offerCatalog` → `hasOfferCatalog`，`itemListElement` 为 `ListItem{position,item:Offer{itemOffered:Service}}` |
| `schema.ts:1099` | `serviceType: item.serviceType` —— **item 必填 `{name, serviceType}`**（内联块只给 `name`） |
| `schema.ts:990-1110` | `buildService()` 入参形状：`name/description/url/category/image/serviceType/areaServed/additionalProperty/offerCatalog` |
| `schema.ts:1204` | `buildEquipmentService()` 同样用 `${input.url}#service`（equipment-detail 页；当前无线下重复，**潜在撞车**） |
| `schema.ts:1811-1826` | `case 'service-detail'` → `buildService()`（含 `serviceOfferCatalog` 透传 `:1823`） |
| `schema.ts:1996-2011` | `case 'part-detail'` → `hasService = !!data.serviceName` → 也发 `buildService()` |
| `schema.ts:628 / 683 / 1703` | `buildWebPage()` 支持 `mentions?: string[]` → `refsFromIds` → `WebPage.mentions` |
| `schema.ts:1467` | `SchemaPageData.serviceOfferCatalog?: { name: string; items: { name: string; serviceType: string }[] }` |
| `schema.ts:361` | `Organization.knowsAbout` 已在 blk0 承载（**不是** Service 属性） |

### 2.2 10 个内联 `#service` 页 —— 差异化字段（本轮实测）

| 页面 | 差异化字段 | 备注 |
|---|---|---|
| `src/pages/5-axis-titanium-machining.astro` | `hasOfferCatalog`(3 项) + **第二个 WebPage 节点**（`@id` = 裸 `canonicalUrl`，非 `#webpage`） | 该 WebPage 承载 `mentions` → 可迁到 BaseLayout `mentions` prop |
| `src/pages/as9100-titanium-supplier.astro` | `hasCredential` | `hasCredential` **不是** schema.org `Service` 的合法属性 |
| `src/pages/titanium-cnc-machining-manufacturer.astro` | `hasOfferCatalog` | |
| `src/pages/titanium-machining.astro` | `hasOfferCatalog` | |
| `src/pages/capabilities/compliance/index.astro` | `hasCredential`(6 项) | 同上，非法属性 |
| `src/pages/capabilities/lead-time/index.astro` | `knowsAbout`(4 项) | `knowsAbout` **不是** Service 的合法属性 |
| `src/pages/capabilities/logistics/index.astro` | `knowsAbout` | 同上 |
| `src/pages/capabilities/supplier-evaluation/index.astro` | `knowsAbout`(7 项) | 同上 |
| `src/pages/parts/titanium-anode.astro` | `#faq`(FAQPage) + `#service` | blk0 part-detail 不发 `#faq`（未传 `faqItems`）→ **`#faq` 必须保留** |
| `src/pages/parts/titanium-cnc-parts.astro` | `#faq` + `#article`(TechArticle) + `#service` | 同上，**`#faq`/`#article` 都必须保留** |

> 每个页面恰有 **1 个** 内联 `<script type="application/ld+json">`（本轮实测）。

### 2.3 schema.org 合法性（上一轮已用 schema.org + schema-dts 双向核对）

- `Service` **合法**：`hasCertification` · `hasOfferCatalog` · `provider` · `serviceType` · `areaServed` · `category` · `description` · `name` · `url` · `mainEntityOfPage` · `image`
- `Service` **不合法**：`hasCredential` · `knowsAbout` · `about` · `mentions`
- 合法替代：`hasCredential` → `hasCertification`（配 `EducationalOccupationalCredential`）；`knowsAbout` → 无 Service 等价项（候选：`additionalProperty`/`PropertyValue` 行，或省略）

---

## 3. 门禁盲区（必须先补，否则改完也测不出）

`scripts/check-schema-references.mjs:131`
```js
if (!id.includes('#')) continue;   // 裸 URL 一律跳过
```
→ 所有"裸 URL 型" `mainEntity` / `mainEntityOfPage` 悬空**永久不可见**（176 条）。
另有 `scripts/check-schema-references.mjs:104-112` 已支持"裸 URL → 页面存在性"判定逻辑，**可直接复用**。

**需新增** `scripts/check-duplicate-schema-ids.mjs`：同页重复 `@id` + `mainEntity`/`mainEntityOfPage` 裸 URL 悬空，两条检查。

## 4. ⚠️ 本轮新增发现：标准号被删空（**独立于 F3 的内容缺陷**）

### 4.1 现象
正文与 JSON-LD 文案中，若干**标准号被整段删除**，留下语法空洞与空值字段：

| 文件:行 | 当前内容（残缺） | 应为 |
|---|---|---|
| `src/pages/capabilities/compliance/index.astro:22` | `...ISO 9001:2015 general QMS:2016 medical device QMS...` | `ISO 9001:2015 general QMS` + `ISO 13485:2016 medical device QMS` |
| `compliance/index.astro:27` | `name: ' Medical Device Quality Management'` / `per  §7.5.1` | `ISO 13485:2016 Medical Device Quality Management` / `per ISO 13485 §7.5.1` |
| `compliance/index.astro:38` | `code: '', domain: 'Medical Device QMS'` | `code: 'ISO 13485'` |
| `compliance/index.astro:60` | `topic: ' heat treatment'` | `topic: 'AMS 2759 heat treatment'` |
| `compliance/index.astro:61` | `topic: ' NDT (penetrant, mag-particle, ultrasonic)'` | `topic: 'AMS 2759 NDT ...'`（或另一标准号） |
| `compliance/index.astro:69` | `...ISO 9001:2015 (general QMS), and  (medical device QMS)` | `...and ISO 13485 (medical device QMS)` |
| `compliance/index.astro:71` | `'Do you hold  certification for medical titanium implants?'` / `under , with ...` | `'Do you hold ISO 13485 certification ...'` / `under ISO 13485, with ...` |
| `compliance/index.astro:122` | `{ value: '', label: 'Medical Device QMS' }` | `{ value: 'ISO 13485', label: 'Medical Device QMS' }` |
| `src/pages/capabilities/supplier-evaluation/index.astro:50` | `'Active  certificate for medical programs?'` | `'Active ISO 13485 certificate for medical programs?'` |
| `src/pages/capabilities/lead-time/index.astro:25` | `' heat treat adds 5-10 BD'` | `'AMS 2774 heat treat adds 5-10 BD'` |
| `src/data/industry-applications-data.ts:552` | `Full DMR (Device Master Record) per  §4.2.3` | `per ISO 13485 §4.2.3` |

### 4.2 关键判定（本轮实测，重要）

- **不是本轮工作区改动造成**：`git show HEAD:<file>` 中**同样存在**（HEAD hole-lines == WORK hole-lines），且已 **live 在 `dist/`**（`dist/capabilities/compliance/index.html`、`dist/capabilities/supplier-evaluation/index.html` 实测命中）。
- **引入 commit**：`2ccc4ac5 feat(bsi): Phase A→F Buyer Search Intelligence compliance hub + 5-entry closure`（删除 `ISO 13485` / `AMS 2774` / `AMS 2759` 等标准号时误伤文案）。
- **全站扫描（src/ + data/，1875 文件）**：仅 **3 个文件**受影响（`compliance/index.astro` 6 行、`supplier-evaluation/index.astro` 1 行、`industry-applications-data.ts` 1 行；`lead-time` 1 行）。
- **性质**：可见文案语法破损 + JSON-LD `description` 语义残缺 + **空值字段渲染成空白徽章**（`value: ''` / `code: ''`）→ 属可见内容缺陷（比 F3 的 P1 更靠前）。
- ⚠️ **修复时必须逐处核对原文语义**，不能盲目回填 —— 需确认每个空位原本是 `ISO 13485`、`AMS 2774` 还是 `AMS 2759`。参考：站内其它位置 `AMS 2774` = 钛材热处理规范（`compliance:55` 仍在用），`AMS 2759` = NDT 规范。

### 4.3 与 F3 的关系
两者**互不依赖，可并行**：修 §4 只需改文案字符串；修 F3 只改 schema `@id` 与属性映射。
但注意：F3 修复会**重写 compliance 页的 JSON-LD**（`hasCredential` → `hasCertification`），届时 `compliance:22/27` 的 description/name 也会被重写 → **两个改动会在同一文件交汇，建议同批次落地**。

---

## 5. 待授权决策（3 项，未决不能动代码）

| # | 决策 | 选项 | 建议 |
|---|---|---|---|
| D1 | `hasCredential` → ? | (a) `hasCertification`（合法）· (b) 迁到 `Organization.hasCertification`（blk0 已有 `CERT_AS9100_ID`）· (c) 省略 | (a)，保持页级自洽 |
| D2 | `knowsAbout` → ? | (a) `additionalProperty`/`PropertyValue` 行（站内既有模式）· (b) 省略 · (c) 提升到 `Organization.knowsAbout` | (a) |
| D3 | 是否为页级 `Certification` 节点**新铸 `@id` 片段** | (a) 铸 `${canonicalUrl}#certification` · (b) 复用现有 `CERT_AS9100_ID` | (a) —— 但触碰 URL 红线，须先获批 |
| D4 | 相邻缺陷是否同批次 | A=author 页 `@id` 缺斜杠 · B=materials 语言版 `@id` 指向 EN 路径 · C=entity-registry 870 中仅 63 个 `page_url` 已构建 · D=`grade-comparisons.ts` 用 `www` 域 · E=`Service.additionalProperty` 规格偏差 | E 建议**延后**；A/B 建议**同批**（改动面小、同一 schema.ts） |

> 另需授权：**commit + push**（当前工作区有 **44 modified + 6 untracked** 的完整前序修复未提交）。
> 部署（`npm run deploy:inc`）由用户自行执行，**不属于 Cline 职责**（Buyer-Search-Intelligence-SOP §8）。

## 6. 实施规格（按序；授权后照做即可）

### Step 1 — `src/lib/schema.ts`（扩展，**绝不复制 builder**，SOP F10）

1. `buildService()`（`:990`）新增可选入参：
   - `hasCertification?: { '@type': 'EducationalOccupationalCredential'; name: string; description?: string }[]` → 输出 `hasCertification`（合法属性）
   - `offerCatalog.items[].serviceType` 改为**可选**（当前 `:1099` 必填，内联块只给 `name`）→ 改为 `...(item.serviceType ? { serviceType: item.serviceType } : {})`
2. `SchemaPageData`（`:1467` 附近）新增 `serviceHasCertification?: ...[]`
3. `case 'service-detail'`（`:1811-1826`）透传 `hasCertification: data.serviceHasCertification`
4. `case 'part-detail'`（`:1996-2011`）同样透传
5. `buildEquipmentService()`（`:1204`）—— **建议改用独立片段** `${input.url}#equipment-service`，否则一旦有页面同时发 Service 与 EquipmentService 会立即撞车（**需授权改**，倾向延后但要在报告里记一笔）

### Step 2 — `src/layouts/BaseLayout.astro`

新增 prop `serviceHasCertification` → 透传进 `schemaData`（照 `serviceOfferCatalog` 的既有写法）。
`mentions` prop（`:179`）**已存在**，5-axis 直接复用。

### Step 3 — 10 个 service 页面

**通用动作**：删除内联 `<script type="application/ld+json">` 中的 **`Service` 节点**（只删这一个节点）。
**保留**：parts 两页的 `#faq` / `#article` 节点必须原样保留（blk0 不发这两类）。

| 页面 | 删除 | 迁移到 BaseLayout | provider |
|---|---|---|---|
| 5-axis | 内联 Service + **第二个 WebPage 节点** | `serviceOfferCatalog`（3 项，`serviceType` 逐项补齐）+ `mentions={MENTIONED_ENTITY_IDS}` | ORG_ID |
| as9100 | 内联 Service | `serviceHasCredential` → `serviceHasCertification` | ORG_ID |
| manufacturer | 内联 Service | `serviceOfferCatalog` | ORG_ID |
| titanium-machining | 内联 Service | `serviceOfferCatalog` | ORG_ID |
| compliance | 内联 Service | `serviceHasCertification`(6) | ORG_ID |
| lead-time | 内联 Service | `knowsAbout`(4) → `serviceAdditionalProperty` 行 | ORG_ID |
| logistics | 内联 Service | `knowsAbout` → `serviceAdditionalProperty` 行 | ORG_ID |
| supplier-evaluation | 内联 Service | `knowsAbout`(7) → `serviceAdditionalProperty` 行 | ORG_ID |
| parts/titanium-anode | 内联 **Service** 节点 | 保留 `#faq` | ORG_ID（**不是** `MANUFACTURING_CENTER_ID`） |
| parts/titanium-cnc-parts | 内联 **Service** 节点 | 保留 `#faq` + `#article` | ORG_ID（**不是** `MANUFACTURING_CENTER_ID`） |

**⚠️ 三个必须拍板的语义变化（写进修复报告）**
1. `provider`：内联块用 `MANUFACTURING_CENTER_ID`（parts 两页）/ `www.bozemetal.com/#organization`（其余）→ 统一收敛到 blk0 的 `ORG_ID`。
   依据：既有硬约束「**Manufacturing Center NOT provider of products/services**」。
2. `areaServed`：内联块用 `'Worldwide'` → blk0 默认输出 9 个 ISO 国家码数组（`B2B_MARKET_ISO_CODES`）。**JSON-LD 内容变更**，需明写。
3. `hasCredential`/`knowsAbout` → 合法属性重映射（§5 D1/D2）。

### Step 4 — `src/pages/author/garrett-liu.astro`（1 个 `#webpage` 重复）

- 删除内联 WebPage 节点。
- `personId`（`:29`）：`${SITE.url}author/garrett-liu/#person` → 缺 `/`。应改为从 `src/lib/schema.ts` import 现成常量（`WEBSITE_ID` / `MANUFACTURING_CENTER_ID`），**不要**字符串拼接。
- `isPartOf`（`:103`）：`${SITE.url}#website` → 缺 `/`，应为 `WEBSITE_ID`。
- blk0 的 `mainEntity` 需指向 Person 节点 → 用 `mainEntityId` prop。

### Step 5 — materials 两个组件（230 页 `#breadcrumb` + 176 悬空的来源）

`src/components/materials/GradeStructuredData.astro`（`:19-20`）与 `StandardStructuredData.astro`（`:56-59`）：

- canonical 目前硬编码 `siteUrl + '/materials/' + gradeKey`（**EN-only，无语言前缀**）→ 改为 locale-aware（`Astro.url.pathname` + `Astro.site`）。
- `mainEntityOfPage` 目前写**裸 canonicalURL** → 改为 `${localeAwareCanonical}#webpage`。
- ⚠️ **上一轮报告有一处错误**：「canonicalURL + `#webpage` 即可修全部 176 条」——**不成立**。11/12 语言版本的 canonical 本身就指向 EN 路径，必须**先修 canonical 再加片段**，否则仍然悬空/错指。
- `GradeStructuredData.astro:30` 的 `entityRef` 用 `www.bozemetal.com` 命名空间 → 与 `grade-comparisons.ts` 同类问题（§5 D4-C/D）。

### Step 6 — 新门禁

**新建** `scripts/check-duplicate-schema-ids.mjs`：
- 检查 1：同一 HTML 页内出现重复 `@id`（blk0 + 内联块双发）→ 0 issue。
- 检查 2：`mainEntity` / `mainEntityOfPage` 指向裸 URL（无 `#`）且该 URL 在本页 `@graph` 中不存在 → 0 issue。
- 复用 `scripts/check-schema-references.mjs:104-112` 已有的"裸 URL → 页面存在性"逻辑。

**加固** `scripts/check-schema-references.mjs:131`：`if (!id.includes('#')) continue;` 对 `mainEntity` / `mainEntityOfPage` **不适用** → 改为：若 key 属于引用型且值是裸 URL，则校验其是否为页面级实体。

### Step 7 — 回归门禁（按序跑，全绿才算完成）

```bash
npx tsc --noEmit
npm run build                 # 必须用 npm run build（scripts/astro-build.mjs 归一化根目录）
node scripts/check-no-product-schema.mjs
node scripts/check-schema-references.mjs
node scripts/check-duplicate-schema-ids.mjs      # 新增
node scripts/audit-schema-by-page-type.mjs
node scripts/audit-trinity.mjs --all --no-serp
node scripts/check-undefined-slugs.mjs
node scripts/check-keyword-map.mjs
node scripts/check-system-belonging.mjs --ci
node scripts/check-mill-products-schema.mjs
node tasks/validate_schema.mjs
node tasks/audit_product_pages.mjs
```
**验收指标**：重复 `@id` 241 → **0**；悬空引用 176 → **0**；§4 文案空洞 → **0**；tsc 0 error。

---

## 7. 已知坑（命中即停）

- **写文件一律用 Node `fs.writeFileSync`**；PowerShell `Set-Content -Encoding UTF8` 写 BOM 损坏中文。`memory-bank/CURRENT_STATE.md` 行尾混合，editor 精确匹配会失败 → 写 `.tmp` 新文件 + Node 覆盖。
- **不要用 PowerShell `Get-Content | Set-Content` 重写含中文/特殊字符的已跟踪文件**（历史事故：`public/submit-rfq.php` 乱码，靠 `git checkout` 回滚）。
- **长构建走 `npm run build:detached`**（Task Scheduler）；`Start-Process` 会被终端进程树 teardown 杀掉。
- **本机终端集成不稳**：`node -e "..."` 常返回 "Command completion could not be observed"（实际已执行）→ 一律写成 `.tmp/*.mjs` 文件再 `node` 运行，并把结果写进 `.tmp/*.txt` 再读。
- **PowerShell `>` 重定向输出 UTF-16** → `git diff` 落盘要用 `Out-File -Encoding utf8`，否则读出来是乱码。
- **路径盘符大小写**：必须 `npm run build`，否则全站 CSS 静默丢失。
- **判断「页面显示什么」必须读 `dist/**/index.html`**，不得从源 JSON 字段反推。
- **新 URL 必须先授权**；所有 URL 以 `/` 结尾（`trailingSlash: 'always'`）。
- **`.tmp/` 已 gitignored**，但仍需在收尾时清理本轮临时脚本（`工作区 Rules` §3）。
- **`git status --short` 收尾必跑**，确保无 Cline 新建的未跟踪文件残留。

---

## 8. 当前工作区状态（重要）

`git status --short`：**44 modified + 7 untracked**（全部为前序修复成果 + 本轮交接单，**尚未提交**）

未跟踪文件（7）：
```
.clinerules/SCHEMA_RULES.md
docs/schema-audit/f3-duplicate-id-assessment.md
docs/schema-audit/f3-fix-handoff.md      ← 本轮新增（交接单）
memory-bank/plan-product-to-service-migration.md
memory-bank/schema-audit-remediation-plan.md
scripts/check-no-product-schema.mjs
scripts/check-schema-references.mjs
```
→ 收尾时需把 `scripts/check-duplicate-schema-ids.mjs`（F3 修复时新建）一并纳入提交。

**工作区已清理**：`.tmp/` 目录下本轮及前序所有临时脚本/输出（38 个文件）已删除，当前 **0 个残留**。

## 9. 本轮产物与清理

**本轮新建 / 修改（已落盘）**：
- `docs/schema-audit/f3-fix-handoff.md` ← 本文件（唯一交接入口，**新建**）
- `memory-bank/CURRENT_STATE.md` ← Phase → `F3-DUPLICATE-ID-FIX` + 下一门禁（**修改**）
- `memory-bank/progress.md` ← 追加本轮记录条目（**修改**）
- `memory-bank/.session-context.json` ← system=three-path / phase=F3-DUPLICATE-ID-FIX（本地状态，gitignored）

**本轮临时文件**：`.tmp/` 下 38 个临时脚本/输出（`f3-check-corruption.*` · `f3-corruption-scope.*` · `f3-final-check.*` · `f3-diff-capabilities.txt` · `handoff-corruption.txt` · `ref-gate-snippet.txt` · `progress-tail.txt` · `write-current-state.mjs` · `write-progress.mjs` · `progress-entry.md` + 前序遗留 `f3-report*.json` · `fm-blocks.txt` · `inline-blocks.txt` · `schema-dts-out.txt` · `svc-props-out.txt` · `handoff*.txt` · `collect*.mjs` · `census.mjs` 等）—— **已全部删除，`.tmp/` 现为 0 残留**。

**⚠️ 上一轮报告的一处失效引用**：`docs/schema-audit/f3-duplicate-id-assessment.md` 的复现命令指向 `.tmp/f3-focus.mjs` —— **该文件已不存在**。实际产物是 `.tmp/f3-report*.json` / `.tmp/collect*.mjs` / `.tmp/census.mjs`。新门禁落地后，报告应改引 `scripts/check-duplicate-schema-ids.mjs`。

---

## 10. 本轮已做 / 未做

**已做**（只读 + 交接，未改业务代码）：
- 复核 10 个 `#service` 重复页，逐页记录差异化字段（§2.2）
- 复核 blk0 锚点行号与属性合法性（§2.1、§2.3）
- 定位门禁盲区代码位置（§3）
- **新发现并定位 §4 文案空洞**（全站扫描 src/ + data/ 1875 文件 → 3 文件受影响，2 个 live 页面）
- 落盘本交接单 + 更新 `CURRENT_STATE.md` + 写 session context

**未做**（需授权）：
- 任何业务代码修改（schema.ts / BaseLayout / 10 个页面 / author 页 / materials 组件）
- 新门禁 `scripts/check-duplicate-schema-ids.mjs`
- commit / push
- 部署（属用户职责）





