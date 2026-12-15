# 交接文档：遗留 1（本地化下拉标签）+ 遗留 2（146 条死链）

System: **three-path**（页面结构 / 路由 / 内链 / i18n key）
Phase: **实施待启动**（本会话只完成根因取证与实施计划，**未改任何生产源码、未 commit、未部署**）
Next gate: 批次 1（B1 + B2）落地 → build → 4 项脚本门禁 → 批次 2（B3–B10）

---

## 0. 新会话启动步骤（必做，勿跳过）

1. 读 `memory-bank/CURRENT_STATE.md`（唯一状态快照）
2. 判定 system = `three-path`（本页属路由/内链/i18n，**不是** content-quality）
3. 输出「会话上下文摘要」：Phase / system / 下一门禁 / 可动白名单
4. 写会话态：
   `node scripts/check-session-context.mjs --write --system "three-path" --phase "legacy-fix-batch1" --next-gate "batch1-build-and-gates"`
5. 读本文件（实现期只读 §5 白名单内文件；白名单外需先说明原因并取得确认）

## 1. 用户期望（重要，勿再次搁置）

用户已明确要求：**遗留 1 与遗留 2 必须在本轮实际修复并给出门禁数字**，不接受再次只提及/搁置。
完成后需汇报：`check-dead-links --ci` 由 **146 → 0**，且 12 种语言下拉子项/列标题不再显示英文。

上一轮 mega-menu 改造已提交并推送：`da5ce2ec`（与本次无关，**勿回退**）。部署不在 Cline 范围内。

---

## 2. 已完成

- 遗留 1 / 遗留 2 的**根因已全部取证**（下方 §3），可直接改代码，无需再做发现式探索。
- 实施计划已落盘（本文件）。
- 本会话**未修改任何生产源码**，无未提交的产品改动。

---

## 3. 根因（已取证）

### 3.1 遗留 1 — 本地化下拉子项 / 列标题显示英文

1. `src/components/Header.astro` 的 `childNavKeyByHref`：**89 个 key 全部缺尾斜杠**
   （形如 `/materials/grade-1`），而 `NAVIGATION` 的 `child.href` **全部带尾斜杠**
   （形如 `/materials/grade-1/`）→ 查表 100% miss → 回退英文 `child.name`。
2. `navHeadingKeyByParent` 同样缺尾斜杠（`/services`），而 `getHeadingKey(item.href, ...)`
   传入的是 `item.href`（`/services/`）→ 列标题（"CNC Machining" / "Additive" …）
   在 12 种语言下全部显示英文。
3. 另有 7 个 child href **完全无 key**：
   `/titanium-cnc-machining-services/grade-{2,5,23}-titanium-cnc-machining/`、
   `/materials/ti-6211/`、`/capabilities/{compliance,lead-time,logistics}/`。

### 3.2 遗留 2 — 146 条死链（145 anchor + 1 meta）

| 组 | 条数 | 根因 | 已定位锚点 |
|---|---|---|---|
| `/<lang>/titanium-cnc-machining-services/grade-*/` | 110 | EN 独有页未登记 `EN_ONLY_PREFIXES` → 非英语页生成 404 链接 | `src/config/route-availability.mjs` |
| `/<lang>/author/garrett-liu/` | 11 | 同上（`/author/` 前缀未登记） | 同上 |
| `/contact/` | 7 | 项目**无** `/contact/` 路由（site.ts 已注明），但仍在引用 | `src/utils/seo-linking.ts:189` `getContactPath()`（中央 helper，覆盖 SpecsInquiryCta 等）；另 `src/components/resources/design-engineering-data.ts:1037`、`src/components/resources/ManufacturingInsightsHub.tsx:837`、`src/components/resources/TitaniumGradesGuide.astro:439`、`src/data/industry-applications-data.ts:424`、`src/data/manufacturing-insights-data.ts:329` |
| `/capabilities/standards-compliance/` | 2 | 真实页面是 `/capabilities/compliance/` | `src/data/parts.ts:558`、`src/pages/parts/titanium-pem-electrolyzer-parts/index.astro:234` |
| `/materials/{mil-std-810h,iso-2768,iso-9001,astm-b117}/` | 4 | `SpecificationTable` 映射到不存在的 `/materials/` 页 | `src/components/products/SpecificationTable.astro` |
| `/materials/{grade-7,grade-8,grade-12}/` | 3 | EN 侧页面缺失 | `src/pages/materials/` 下缺 grade-7/8/12 |
| `/materials/grade-12-ti-03mo-08ni/` 等 3 | 3 | `SLUG_MAP` 空值导致自指死链 | `src/pages/products/materials/[...slug].astro` |
| `/resources/whitepapers/*` | 3 | 目标页不存在 | `src/components/resources/FeaturedInsights.astro` |
| `/resources/downloads/cad-grade5-models.step` | 1 | 文件不存在 | `src/components/resources/EngineeringDownloads.astro` |
| `/documentation/` | 1 | EN 侧页面缺失（非英语页存在） | `src/pages/` 无 EN documentation 页 |
| product-entities / systems / industries 错 slug | 6 | `b16.5`→`b165`、`kfiso`→`kf-iso`、`b16.9`→`b169`、`rovauv`→`rov-auv`、`yacht-superyacht`→`yacht` | `src/pages/products/*` 数据映射 |
| 非 ASCII 连字符 blog 内链 | 1 | U+2011 应为 ASCII `-` | `src/content/blog/titanium-wire-edm-bearing-seats.md:64`（`/titanium‑cnc‑machining‑services/wire‑edm‑machining/`） |
| `/site.webmanifest` | 1 | 疑似扫描器口径问题（`public/` 与 `dist/` 均有该文件） | 先查 `scripts/check-dead-links.mjs` 判定逻辑再决定 |

### 3.3 需先验证、勿盲改的点（新会话确认后再动）

- `EN_ONLY_PREFIXES` 是否已含 `/resources/downloads/`：但 `dist/` 存在 `/de/resources/downloads/`，两者可能冲突 → 以 `src/config/route-availability.mjs` + 构建产物为准。
- `src/config/hero.ts` 中 **无 `'/documentation'` 键**（检索 idx=-1）→ 若要补 EN 页，先确认 hero 文案实际来源文件（可能在另一配置文件），不要臆造。
- 白名单中 `src/pages/[lang]/[...slug].astro` 路径存疑；**已确认存在**的是
  `src/pages/[...lang]/comparison/[...slug].astro`、`src/pages/[...lang]/services/[...slug].astro`。
- 新建 `/materials/grade-{7,8,12}/`、`/documentation/` 等页面属**新增 URL**，必须遵守 URL 红线：
  先确认既有目录/内容集合是否已含对应数据条目，优先复用；确需新建须在提交摘要中明示并经用户确认。
- `/site.webmanifest`：先读 `scripts/check-dead-links.mjs` 的目标判定（sitemap / dist 存在性 / 重定向），再决定是修链接还是修扫描口径。

---

## 4. 实施批次

### 批次 1（遗留 1 主体 + 121 条死链）
- **B1** `src/components/Header.astro`：新增 `childKeyFor(href)`（双形态查表：带/不带尾斜杠）并修正
  `getHeadingKey` → 89 个 child key + 全部列标题本地化生效。
  同时处理 7 个无 key 的 child href（补 key 或按语言策略降级）。
- **B2** `src/config/route-availability.mjs`：`EN_ONLY_PREFIXES` 增加
  `/titanium-cnc-machining-services/grade-` 与 `/author/` → 121 条死链清零。

### 批次 2（剩余 25 条死链）
- **B3** `/contact/` → `/rfq/`（优先改 `getContactPath()` 单一入口，再逐处核对）
- **B4** `/capabilities/standards-compliance/` → `/capabilities/compliance/`（2 处 + 移除 EN_ONLY 同名条目）
- **B5** `SpecificationTable` 映射修正（4 条）
- **B6** data 源 slug 修正（6 条）
- **B7** `FeaturedInsights` / `EngineeringDownloads` 链接修正（4 条）
- **B8** grade-7/8/12、documentation、`products/materials` 空映射（7 条）
- **B9** blog 非 ASCII 连字符（1 条）
- **B10** `/site.webmanifest` — 先查 `scripts/check-dead-links.mjs` 判定口径再决定

## 5. 门禁（全部必须通过）

```
npx astro build                                  # exit 0
node scripts/check-undefined-slugs.mjs           # 0 issues
node scripts/check-keyword-map.mjs               # 0 broken
node scripts/check-system-belonging.mjs --ci     # exit 0
node scripts/check-dead-links.mjs --ci           # exit 0（目标 146 → 0）
```
构建用 PowerShell 后台方式避免 60s 超时：
`Start-Process npx.cmd astro build -RedirectStandardOutput build.log`（完成后删除 build.log）。

## 6. 允许读取的文件白名单（实现期只读这些）

- src/components/Header.astro
- src/config/route-availability.mjs
- src/config/site.ts
- src/config/hero.ts
- src/lib/rehype-i18n-link.mjs
- src/components/products/SpecificationTable.astro
- src/components/resources/FeaturedInsights.astro
- src/components/resources/EngineeringDownloads.astro
- src/components/resources/ManufacturingInsightsHub.tsx
- src/components/resources/design-engineering-data.ts
- src/components/resources/TitaniumGradesGuide.astro
- src/data/industry-applications-data.ts
- src/data/manufacturing-insights-data.ts
- src/data/parts.ts
- src/pages/parts/titanium-pem-electrolyzer-parts/index.astro
- src/pages/[...lang]/comparison/[...slug].astro
- src/pages/[...lang]/services/[...slug].astro
- src/pages/products/materials/[...slug].astro
- src/pages/products/[...slug].astro
- src/pages/products/industries/[...slug].astro
- src/pages/materials/（grade 目录清点）
- src/utils/seo-linking.ts
- src/content/blog/titanium-wire-edm-bearing-seats.md
- src/i18n/translations/*.json
- scripts/check-dead-links.mjs
- astro.config.mjs
- memory-bank/*

## 7. 收尾要求

- 删除本会话及后续会话创建的临时文件（`_*.mjs`、`_*.out`、`temp*.*`、`build.log`）
- `git status --short` 确认无遗留临时文件
- 完成门禁后向用户汇报：死链 146 → 0 的实际数字、12 语言下拉本地化验证结果、改动文件清单
- 提交并推送（不部署）
