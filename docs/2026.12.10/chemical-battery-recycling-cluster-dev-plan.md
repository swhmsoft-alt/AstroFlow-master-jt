# 化工与电池回收主题集群 — Phase 1 开发计划

> 版本: 1.0 · 日期: 2026-12-10 · 状态: 落盘待实施
> 任务书: `docs/2026.12.10/化工与电池回收主题集群.md`
> 先例: `docs/2026.12.07/custom-titanium-fishing-parts-dev-plan.md`（垂直页范式）

---

## 1. 决策链 / Decision Chain

**决策维度定位（D1–D5）**

| 问题类型 | 决策维度 | 本次归属 | 理由 |
|---|---|---|---|
| 化工/电池回收用钛部件（热偶套管、换热器管板） | **D1 What** | 新建两个部件级垂直页 | 钛部件实体，不是能力页 |
| 谁能做（合规/资质） | D2 Who can | `/capabilities/` | 不在 Phase 1 |
| 价格 | D3 | `/rfq/` | 不在 Phase 1 |
| 交期 | D4 | `/capabilities/lead-time/` | 不在 Phase 1 |
| 如何开始 | D5 | `/rfq/` | Phase 1 的转化终点 |

**站点树归属（Step 2）**

- 主题簇根 = 既有行业中心 `/industries/chemical/`（增量，不新建根级页）
- 部件级垂直页挂 `/parts/` 既有 hub 之下，遵循 PEM / fishing / RC / hydrofoil 既有命名与目录规范：
  - `src/pages/parts/titanium-thermowells/index.astro` → `/parts/titanium-thermowells/`
  - `src/pages/parts/titanium-tube-sheets/index.astro` → `/parts/titanium-tube-sheets/`

**不新建的路由（明确排除）**

- ❌ `/parts/titanium-chemical-recycling-parts/`（根级 hub 重复，会与 `/industries/chemical/` 形成语义重叠）
- ❌ `/industries/battery-recycling/`（Phase 2 范围，且需先确认与 chemical 的实体边界）
- ❌ `/industries/chemical/battery-recycling/`（`/industries/` 目前为扁平目录，无二级目录先例；Phase 2 再评估）

**路径权威（Step 3）**

- 两个新 URL 由 `src/pages/parts/<slug>/index.astro` 静态生成，无需 `getStaticPaths`
- 实施后必须在 `dist/sitemap-*.xml` 中出现，否则判定失败

---

## 2. 与任务书的偏离及理由

| # | 任务书原文 | 本次执行 | 理由 |
|---|---|---|---|
| D1 | 新建 `src/pages/parts/titanium-thermowells.astro` | `src/pages/parts/titanium-thermowells/index.astro` | 目录式是 `/parts/` 垂直页既有规范（fishing / RC / PEM / hydrofoil 全部为目录式）。扁平 `.astro` 会与 `src/pages/parts/index.astro` 的 `PART_PAGES` 机制混淆 |
| D2 | 转化入口指向 `/contact` | 全部指向 `/rfq/` | 全站 B2B 询盘标准端点；`/contact` 非站内既定转化入口，不新造 |
| D3 | 使用 3 张指定 `.webp` 图（`/images/parts/...`、`/images/industries/...`） | 复用 `public/images/products/` 下**已存在的真实资产** | 指定图片文件在仓库中不存在，引用会造成破图（违反 ui-audit §D3 P0）。专属摄影图列入"待批准"清单 |
| D4 | 在 chemical 页新增独立 FAQ 区块并"合并入该页 FAQPage Schema" | 增量 Q&A 追加进 `AudienceHub.astro` 的 `CONFIG.chemical.faqs` | chemical 页唯一 FAQPage 来自 `AudienceHub`（可见 FAQ + 内联 JSON-LD 同源）。若另在 chemical.astro 传 `faqItems` 给 `BaseLayout`，会产生**两个 FAQPage**，违反 Schema 单一真源 |
| D5 | keywordMap 用 `titanium CNC parts for chemical processing and battery recycling` 等锚文本 | 改用无嵌套冲突的锚文本 | `linkify` 按最长优先替换且不保护已生成的 `<a>`，长锚包含既有短锚会产生**嵌套 `<a>`**（见 §5 冲突矩阵） |
| D6 | `data/keywords/main-db.json` 直接追加中文/英文条目 | 仅追加 `lang: "en"` 且 `status: "mapped"` 的条目 | 与既有文件语种/状态分布保持一致，避免制造未映射死词 |

---

## 3. 文件清单 / File Manifest

### 新建（2）
| 文件 | 产出路由 |
|---|---|
| `src/pages/parts/titanium-thermowells/index.astro` | `/parts/titanium-thermowells/` |
| `src/pages/parts/titanium-tube-sheets/index.astro` | `/parts/titanium-tube-sheets/` |

### 修改（8）
| 文件 | 改动 | 作用 |
|---|---|---|
| `src/pages/industries/chemical.astro` | 插入「Hydrometallurgical & Lithium-Ion Battery Recycling Equipment」模块 | 主题簇根增量 + 出链 |
| `src/components/audience/AudienceHub.astro` | `CONFIG.chemical.faqs` 追加增量 Q&A | FAQ 单一真源（可见 + Schema 同源） |
| `src/config/site.ts` | `NAVIGATION` Solutions 下拉 +2 项 | 5-inbound #1 |
| `src/components/Footer.astro` | Quick Links +2（EN-only 渲染） | 5-inbound #2 |
| `src/data/parts.ts` | `PARTS_LANDING.categories` +2；`PARTS_LANDING.relatedEntities` +2；`PART_PAGES` 中 PEM 所在条目的 `relatedEntities` +2 | 5-inbound #3 |
| `src/pages/parts/index.astro` | ItemList `items` +2；`itemCount` +4 → +6 | 5-inbound #3 |
| `src/lib/schema.ts` | `BREADCRUMB_LABELS` +2 | 面包屑标签 |
| `astro.config.mjs` | `keywordMap` +8 短语 | 5-inbound #5 |
| `data/keywords/main-db.json` | 追加 8 条 `lang: "en"` / `status: "mapped"` | 5-inbound #4 |

### 文档（3）
| 文件 | 改动 |
|---|---|
| `docs/2026.12.10/chemical-battery-recycling-cluster-dev-plan.md` | 本文件（新建） |
| `memory-bank/activeContext.md` | 追加闭环落地记录 |
| `memory-bank/progress.md` | 追加进度条目 |

---

## 4. 5-Inbound 入链矩阵

每个新页面必须具备 5 条入链，缺一即不算闭环。

| # | 入链源 | 落点 | 锚文本 |
|---|---|---|---|
| 1 | 顶部 NAV | `src/config/site.ts` → `NAVIGATION` Solutions 下拉 | Titanium Thermowells / Titanium Tube Sheets |
| 2 | Footer Quick Links | `src/components/Footer.astro`（`currentLang === 'en'` 包裹） | Titanium Thermowells / Titanium Tube Sheets |
| 3 | 父 hub 交叉链接 | `src/pages/parts/index.astro` ItemList + `src/data/parts.ts` `relatedEntities` | Titanium Thermowells / Titanium Tube Sheets |
| 4 | `data/keywords/main-db.json` | 8 条 `mapped` 条目 | 见 §5 |
| 5 | `astro.config.mjs` `keywordMap` | 8 个短语 | 见 §5 |

**入链 5 项之外的回链（不出现在 keywordMap，避免嵌套）**

- chemical 页出链 → 两个新页：手写 `<a>`，使用任务书原文锚文本（安全，不经 `linkify`）
- 两个新页回链 → `/industries/chemical/`：手写 `<a>`，锚文本 `titanium CNC components for chemical and battery recycling systems`

---

## 5. 关键词锚文本与嵌套冲突裁决

`src/lib/auto-inline-links.ts` 的 `linkify` 按**最长锚优先**替换，且不保护已生成的 `<a>` 标签。
因此：**新锚文本若包含任一既有锚文本（含其词形变体），会产生嵌套 `<a>`。**

### 5.1 已核验冲突（禁止使用）
| 禁用锚文本 | 冲突对象 |
|---|---|
| `titanium CNC parts for chemical processing and battery recycling` | `titanium CNC parts`、`Chemical Processing` |
| `titanium parts for chemical and battery recycling` | `titanium parts` |
| `custom titanium flanges` | `titanium flanges` |

### 5.2 采用的 keywordMap / main-db 锚文本（8 条，零冲突）

| # | 锚文本 | 目标 |
|---|---|---|
| 1 | `titanium thermowell` | `/parts/titanium-thermowells/` |
| 2 | `bar-stock drilled titanium thermowells` | `/parts/titanium-thermowells/` |
| 3 | `custom titanium tube fittings` | `/parts/titanium-thermowells/` |
| 4 | `titanium instrument thermowell` | `/parts/titanium-thermowells/` |
| 5 | `titanium tube sheet` | `/parts/titanium-tube-sheets/` |
| 6 | `titanium tubesheet` | `/parts/titanium-tube-sheets/` |
| 7 | `custom CNC machined titanium tube sheets` | `/parts/titanium-tube-sheets/` |
| 8 | `titanium baffle plates` | `/parts/titanium-tube-sheets/` |

校验规则：任一锚文本不得是另一锚文本（或既有 282 条锚之一）的子串。

---

## 6. Schema 规格

两个新页统一使用 `pageType="service-detail"`，由 `BaseLayout` 经 `buildPageGraph()` 输出**单一** `<script type="application/ld+json">`：

| 实体 | 要求 |
|---|---|
| `Service` | `name` / `serviceType` / `provider`（指向全局 Organization `@id`）/ `areaServed` / `description` |
| `FAQPage` | `faqItems` 使用 `{ question, answer }` 键（**禁止** `{ q, a }`）；`faqName` 显式命名 |
| `BreadcrumbList` | 由 `breadcrumbItems` 传入，`BREADCRUMB_LABELS` 补标签 |
| `Organization` | 自动挂载 |

**禁止项**
- ❌ `Product` / `Offer` / `price` / `aggregateRating`（B2B 询盘模式，SCHEMA_RULES §1 红线）
- ❌ 页内手写 `<script type="application/ld+json">`（F4）
- ❌ `chemical.astro` 额外传 `faqItems`（会产生第二个 FAQPage）

### mentions 实体（来自 `data/entities/entity-registry.json`）
- `industry:chemical-processing`
- `product:titanium-thermowell`、`product:titanium-heat-exchanger-tube-sheet`
- `process:capability:tube-sheet-drilling`、`process:capability:deep-hole-drilling-tube-sheet`
- `standard:astm-b348`、`standard:astm-b265`、`standard:astm-b381`

---

## 7. 图片资产

### 7.1 采用（均为仓库中已存在的真实文件）
| 用途 | 路径 |
|---|---|
| 热偶套管主视觉 | `/images/products/titanium-thermowell.svg` |
| 管板主视觉 | `/images/products/titanium-heat-exchanger-tube-sheet.svg` |
| 模块上下文配图 | `/images/products/titanium-reactor-impeller-blade.svg` |
| 补充配图 | `/images/products/titanium-chlorine-compressor-impeller.webp` |
| 补充配图 | `/images/products/titanium-blind-flange-asme-b165.webp` |
| 补充配图 | `/images/products/titanium-air-sparger-pipe.webp` |
| 补充配图 | `/images/products/titanium-double-ferrule-back-ring.webp` |

`alt` 必须描述**图片实际内容**，不得复制任务书中尚不存在的摄影图描述。

### 7.2 待批准（未生成，不引用）
| 期望路径 | 用途 | 状态 |
|---|---|---|
| `/images/parts/custom-titanium-thermowell-npt-threads-leaching-reactor.webp` | 热偶套管实物摄影 | ⏳ 待人工批准 / 生成 |
| `/images/parts/titanium-grade-2-cnc-machined-tube-sheet-heat-exchanger.webp` | 管板实物摄影 | ⏳ 待人工批准 / 生成 |
| `/images/industries/grade-5-titanium-cnc-milled-pump-impeller-acid-service.webp` | 化工增量模块配图 | ⏳ 待人工批准 / 生成 |

按 `media-generation` 规约，未获逐项授权前不得发起任何计费生成调用。

---

## 8. 页面结构（Answer Module 6 要素）

每个新页包含：

| # | 要素 | 落地方式 |
|---|---|---|
| ① 直接答案 | `SubpageHero` subtitle 首句给出结论 | — |
| ② 诚实定位 | "What We Don't Cover" 3–5 卡片 | 内联 section |
| ③ 结构化主体 | 表格 + 网格 + 折叠 ≥4 个结构化元素 | 内联 section |
| ④ Claim ↔ Evidence | 每条主张引用真实标准/能力编号 | `EVIDENCE_MATRIX` 数据表 |
| ⑤ Entities | `BaseLayout` props + `mentions` | — |
| ⑥ 相关链接 | 4–5 条 Tier1 出链（父 hub / 兄弟页 / RFQ） | `RELATED_LINKS` |

**复用组件**：`SubpageHero`、`AudienceHub`（可选）、`BaseLayout`。**不新建单页专用组件**（F2）。

---

## 9. 门禁 / Gates

| # | 命令 | 期望 |
|---|---|---|
| G1 | `node scripts/check-undefined-slugs.mjs` | 0 issues |
| G2 | `npx astro build`（`Start-Process` 后台） | `[build] Complete!` |
| G3 | `Select-String 'dist/parts/titanium-thermowells/index.html' '@type'` | Service + FAQPage + BreadcrumbList |
| G4 | `node scripts/check-keyword-map.mjs` | 0 broken |
| G5 | 手动核对 5 条入链 | NAV / Footer / parts hub / main-db / keywordMap 全部到位 |
| G6 | `node scripts/check-system-belonging.mjs --ci` | 无跨系统串改 |
| G7 | `Select-String 'dist/sitemap-*.xml' 'titanium-thermowells\|titanium-tube-sheets'` | 两个 URL 均出现 |
| G8 | `node scripts/check-schema-references.mjs` / `check-image-catalog.mjs` | 0 issue |

---

## 10. 落地记录 / Landing Record

> 实施完成后回填：构建时间、两 URL 在 sitemap 的落点、各门禁输出摘要、遗留项（待批准摄影图、Phase 2 范围）。

- 状态：✅ Phase 1 已实施（全部门禁通过）
- 实施日期：2026-12-10
- 构建结果：`npx astro build` → **2393 页** `[build] Complete!`，0 `[ERROR]`（stderr 仅存量 content collection 空告警）
- Sitemap 落点：`https://cnc.bozemetal.com/parts/titanium-thermowells/` · `https://cnc.bozemetal.com/parts/titanium-tube-sheets/`（`dist/sitemap*.xml` 各命中 1）
- 门禁结果：
  | # | 命令 | 结果 |
  |---|---|---|
  | G1 | `check-undefined-slugs.mjs` | 0 issues（15 个 `[...slug].astro`） |
  | G2 | `npx astro build` | 2393 页 Complete |
  | G3 | 两页 `@type` 检查 | `Service` + `FAQPage` + `BreadcrumbList` + `Organization`；`Product` 0 / `price` 0 / `aggregateRating` 0 |
  | G4 | `check-keyword-map.mjs` | keywordMap 569 条 0 broken；main-db mapped 529 条 0 broken |
  | G5 | 5 条入链人工核对 | NAV / Footer / parts hub + `parts.ts` / main-db 8 条 / keywordMap 8 短语 全部到位 |
  | G6 | `check-system-belonging.mjs --ci` | 0 跨系统串改（three-path 11 / shared 4 / infra 1） |
  | G7 | `dist/sitemap*.xml` | 两个 URL 均出现 |
  | G8 | `check-schema-references.mjs` / `check-image-catalog.mjs` | 悬空引用 0；图片孤儿 0 / 悬空引用 0 |
- 附加验证：任务书锚文本在构建产物中均以真实 `<a href>` 渲染；嵌套 `<a>` 0；FAQ 可见文本与内联 JSON-LD 各 2 次（内容同源，符合 SCHEMA_RULES §1 所见即所得）

### 实施期偏离记录（在 §2 基础上补充）

| # | 事项 | 处理 |
|---|---|---|
| D7 | 任务书 §4.6 要求管板页回链锚文本用 `titanium CNC parts for chemical processing and battery recycling` | **未采用**。该锚包含既有锚 `titanium CNC parts` / `Chemical Processing`，按 §5.1 禁用。两页回链统一改用 `titanium CNC components for chemical and battery recycling systems`（手写 `<a>`，不经 `linkify`，无嵌套风险） |
| D8 | 任务书 §3.5 要求热偶页 FAQ 覆盖 Thread Galling 与含氟选 Grade 7 | 实施期发现初版 FAQ 未覆盖，已补 2 条（螺纹咬死 / Grade 7 选型）；管板页同理补 3 条（§4.5 三组问答） |
| D9 | 任务书 §3.6 / §4.6 转化终点指向 `/contact` | 沿用 D2 判定 → `/rfq/`（CTA 锚文本保留任务书原文） |

### 遗留项

- ⏳ 3 张专属摄影图待人工批准（见 §7.2）：本轮**未发起任何计费生图**（media-generation 规约 F1/F5）
- ⏳ Phase 2 范围未启动：`/industries/battery-recycling/`（需先确认与 chemical 的实体边界）
- ⏳ commit + push 未执行（需授权）；部署属 Ops 范围
