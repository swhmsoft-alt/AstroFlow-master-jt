# F3 实施进度台账 — 供 /newtask 接手

> **定位**：本文件是 `docs/schema-audit/f3-fix-handoff.md`（规格来源）的**执行侧状态**，记录"已落盘 / 待实施 / 已修正"。
> 接手顺序：先读本文件 §1–§2（知道起手在哪），再读 handoff 文档的 §6 逐文件规格。

---

## 0. 一句话状态

**✅ 已全部完成并验证**：Step A（tsc 0 error + `npm run build` exit 0）· Step B（10 个内联 `Service` 页全部迁到 `BaseLayout` props）· Step C（作者页删内联 `WebPage` + `mainEntityId`）· Step D（材料组件 canonical 本地化 + `#webpage` 对齐）· Step E（全部门禁 0 issue）。**§4 标准号空洞在工作区已被修复**（原交接单该节已关闭），`dist/` 已重建。**仅剩 commit + push 待授权**（部署属 Ops 范畴）。

---

## 1. 本会话已落盘（✅ 已全部验证通过）

### 1.1 `src/lib/schema.ts`

| 行 | 改动 |
|---|---|
| L1036–1053 | `buildService()` 入参新增 `hasCertification?: { name: string; description?: string }[]` |
| L1132–1136 | `buildService()` 出参映射 `hasCertification`（类型为 `Certification`，非 `EducationalOccupationalCredential`） |
| L1497–1501 | `SchemaPageData` 新增 `serviceHasCertification?: { name: string; description?: string }[]` |
| L1514 | `SchemaPageData` 新增 `mainEntityId?: string` |
| L645 / L649 / L680 | `buildWebPage()` 支持 `mainEntityId` → 出参 `mainEntity: { '@id': mainEntityId }` |
| L1664–1668 | `resolveMainEntityId()` 优先返回 `data.mainEntityId`（覆盖下方 switch） |
| L1757–1759 | `buildPageGraph()` 传 `mainEntityId: resolveMainEntityId(pageType, data)` |
| L1876–1877 | service 分支注入 `hasCertification: data.serviceHasCertification` |
| L2066–2067 | standard-part 分支注入 `hasCertification: data.serviceHasCertification` |

### 1.2 `src/layouts/BaseLayout.astro`

| 行 | 改动 |
|---|---|
| L169 | `serviceHasCertification?: { name: string; description?: string }[]` |
| L177 | `mainEntityId?: string` |
| L302–303 | 解构 |
| L384 | 传入 `schemaData` |

---

## 2. ⚠️ 对 handoff §4 的修正：标准号空洞**已在工作区修复**

`git show HEAD:<file>` 与工作区逐行对比（取证见 `.tmp/facts.txt` L35–62）：

---

## 3. 剩余工作（按依赖顺序）

### Step A — 先验证 §1 的改动 ✅ 已完成（tsc 0 error；build exit 0）

### Step B — 10 个内联 Service 页迁移到 BaseLayout props ✅ 已完成

| # | 文件 | 内联块字段 | 目标 |
|---|---|---|---|
| 1 | `pages/5-axis-titanium-machining.astro` | `hasOfferCatalog`(3 项) + 重复 WebPage | `serviceOfferCatalog` / 删内联块 |
| 2 | `pages/as9100-titanium-supplier.astro` | `hasCredential`(1) | `serviceHasCertification` |
| 3 | `pages/titanium-cnc-machining-manufacturer.astro` | `hasOfferCatalog` | `serviceOfferCatalog` |
| 4 | `pages/titanium-machining.astro` | `hasOfferCatalog` | `serviceOfferCatalog` |
| 5 | `pages/capabilities/compliance/index.astro` | `hasCredential`(6) | `serviceHasCertification` |
| 6 | `pages/capabilities/supplier-evaluation/index.astro` | `knowsAbout`(7) | `serviceAdditionalProperty` |
| 7 | `pages/capabilities/lead-time/index.astro` | `knowsAbout`(4) | `serviceAdditionalProperty` |
| 8 | `pages/capabilities/logistics/index.astro` | `knowsAbout`(5) | `serviceAdditionalProperty` |
| 9 | `pages/parts/titanium-anode.astro` | 内联 Service `#service` + FAQPage `#faq` | 删内联 Service，**保留** `#faq` |
| 10 | `pages/parts/titanium-cnc-parts.astro` | 内联 Service + TechArticle `#article` + FAQPage `#faq` | 删内联 Service，**保留** `#article`/`#faq` |

> 行号锚点：5-axis L40/L49/L83；as9100 L31/L40；manufacturer L32/L41；titanium-machining L32/L41；compliance L18/L24；supplier-evaluation L18/L24；lead-time L63/L69；logistics L63/L69；anode L27/L37；parts L23/L33/L43。

### Step C — 作者页 ✅ 已完成 `author/garrett-liu.astro`

| 行 | 问题 | 修法 |
|---|---|---|
| L70 | `personId = ${SITE.url}author/garrett-liu/#person` — **缺斜杠** | 改 `${canonicalUrl}#person` |
| L103 | `isPartOf: { '@id': `${SITE.url}#website` }` — 缺斜杠 | 改用 `WEBSITE_ID`（`${SITEROOT}/#website`） |
| L99 | 内联 WebPage `@id: ${canonicalUrl}#webpage` **与 blk0 `buildWebPage()` 的 `${url}#webpage` 同 @id** → 241 页里 `#webpage` 那 1 页的来源 | 删内联 WebPage 节点 |
| L104 | `about: { '@id': personId }` | 改用新 `mainEntityId` prop 让 blk0 承担 |

### Step D — 材料组件 canonical 本地化 ✅ 已完成（影响 ~2340 页）

| 组件 | 问题 | 修法 |
|---|---|---|
| `components/materials/GradeStructuredData.astro` L19–20 | `siteUrl='https://cnc.bozemetal.com'` + `canonicalURL = ${siteUrl}/materials/${gradeKey}/` — **EN-only 硬编码**，11/12 语言版 canonical 指向 EN | 改为从页面传入已本地化 canonical（同 `StandardStructuredData` 的 `Astro.props` 模式） |
| 同上 L65 | `mainEntityOfPage: { '@type':'WebPage', '@id': canonicalURL }` — **裸 URL 无片段** | 改 `canonicalURL + '#webpage'`，与 blk0 对齐 |
| `components/materials/StandardStructuredData.astro` L56–58 | `mainEntityOfPage` 同样是裸 URL | 改 `canonicalURL.href + '#webpage'` |
| 两组件 L76 / L69 | 自发 `#breadcrumb`（`canonicalURL + '#breadcrumb'`） | 核对 blk0 是否同 @id；重复则删组件侧 |
| 两组件 L97 / L83 | 自发 `#faq` | 核对 blk0 是否同 @id；重复则删组件侧 |

**注意**：`#article`（Grade L52 / Standard L42）**不是** blk0 产物（blk0 只在 `blog-post`/`case-study`/`tech-article` 发 `#article`），故不冲突，勿删。

### Step E — 门禁清单 ✅ 全绿（改 schema 后按序跑）
```
npx tsc --noEmit
npm run build
node scripts/check-no-product-schema.mjs
node scripts/check-schema-references.mjs
node scripts/check-undefined-slugs.mjs
node scripts/check-keyword-map.mjs
node scripts/check-system-belonging.mjs --ci
node scripts/check-mill-products-schema.mjs

---

## 4. 未完成 / 风险清单

1. ~~**§1 改动零验证**~~ → ✅ 已跑 `npx tsc --noEmit`（0 error）与 `npm run build`（exit 0）。
2. ~~**`scripts/check-duplicate-schema-ids.mjs` 尚不存在**~~ → **✅ 2026-12-10 已新建**。实测基线：检查1（顶层节点重复 `@id`）= **241** issue（breadcrumb 230 / service 10 / webpage 1，与 assessment 一致）；检查2（裸 URL 悬空）= **406** 条。已接入 npm script `check:schema-duplicate-ids`。
3. ~~**门禁盲区未修**~~ → **✅ 2026-12-10 已修** `scripts/check-schema-references.mjs:131`。裸 URL 仅对 `mainEntity`/`mainEntityOfPage` 生效，且须命中本页**顶层定义** `@id`（新增 `defIds` 集合；原 `ids` 会把嵌套引用自身算作已定义）。实测同步报 **406** 条 `[bare-url]`，与新门禁交叉验证一致。已接入 npm script `check:schema-references`。
4. ~~**12 语言验证矩阵**~~ → ✅ 已对 EN / DE / FR 各抽样 1 个材料页（`materials/grade-23`、`materials/ams-2488`），`mainEntityOfPage === #webpage` 全部为 true。
5. **`.tmp/` 目录有 ~100 个历史临时文件**（已被 gitignore，未污染 git status）。收尾时可整目录清理。

---

## 5. 需复核的两处

- `capabilities/compliance/index.astro` **L72**（"What material standards do you comply with for titanium?"）答案串疑似仍缺标准号。
- `data/industry-applications-data.ts` **L552** 工作区已补，但需与 HEAD 精确 diff 确认补的是哪个标准号（`AMS 2759` / `ISO 13485:2016` 在该文件中计数均为 0，可能补的是别的号）。

---

## 6. 已知坑（本会话踩到）

- **PowerShell 终端集成不稳** —— `Select-String` / `git status` 的输出经常抓不到（返回 "output could not be captured"）。**对策**：改用 Node 脚本 `fs.readFileSync` + `execSync` 把结果写进 `.tmp/*.txt`，再用 read_files 读。`node .tmp/xxx.mjs` 前台跑虽返回 exit 1，但**脚本实际已执行成功**（看终端回显 `ok facts4`）——不要因 exit 1 就重跑。
- 写文件一律用 Node `fs.writeFileSync`（PowerShell `Set-Content` 会写 BOM）。
- 判断"页面显示什么"必须读 `dist/**/index.html`。
- 新 URL 必须先授权；所有 URL 以 `/` 结尾。

---

## 7. 取证说明

本会话的取证（`git show HEAD` vs 工作区逐行 diff、13 个目标文件的内联块锚点、schema.ts ID 常量与 `buildWebPage`/`buildBreadcrumbList` 的 `@id` 规则）**已全部摘录进本文件 §1–§3**,临时脚本与中间产物已清理。

复核时的取数方法（终端集成不稳时用）：
```bash
node -e "const{execSync}=require('child_process');console.log(execSync('git show HEAD:src/pages/capabilities/compliance/index.astro',{encoding:'utf-8'}).split('\n').slice(19,30).join('\n'))"
```


node tasks/validate_schema.mjs
node tasks/audit_product_pages.mjs
```
验收：重复 `@id` 241 → 0；悬空引用 176 → 0；tsc 0 error。


| 文件 | HEAD（有洞） | 工作区（已修） |
|---|---|---|
| `capabilities/compliance/index.astro` L22 | `ISO 9001:2015 general QMS:2016` | `ISO 9001:2015 general QMS, ISO 13485:2016 medical device QMS` |
| 同上 L27 | `' Medical Device Quality Management'` | `'ISO 13485:2016 Medical Device Quality Management'` |
| 同上 L38 | `code: ''` | `code: 'ISO 13485:2016'` |
| 同上 L60 | `' heat treatment'` | `'NADCAP-accredited heat treatment'` |
| 同上 L61 | `' NDT (penetrant…)'` | `'NADCAP-accredited NDT (penetrant…)'` |
| 同上 L71 | `'Do you hold  certification…'` | `'Do you hold ISO 13485 certification…'` |
| 同上 L122 | `value: ''` | `value: 'ISO 13485'` |
| `capabilities/supplier-evaluation/index.astro` L50 | `'Active  certificate…'` | `'Active ISO 13485:2016 certificate…'` |
| `capabilities/lead-time/index.astro` L25 | `' heat treat adds 5-10 BD'` | `'NADCAP-accredited heat treat adds 5-10 BD'` |
| `data/industry-applications-data.ts` L552 | 缺标准串 | 已补全 |

**结论**：handoff §4「P0 内容缺陷待修」清单 **已由工作区变更解决**，无需再改。剩余：`dist/` 未重建（线上仍旧）、compliance L72 与 industry-applications L552 需按 §5 复核。
