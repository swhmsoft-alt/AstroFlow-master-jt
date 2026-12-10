# F3 评估报告 — 全站重复 `@id` 及其派生的 page-level 悬空引用

> **性质**：只读评估（read-only assessment）。**未修改任何业务代码、未新增/删除/改写任何 `@id`、未造 URL。**
> **测量基准**：`dist/` 构建产物，2478 个 HTML（构建时间 2026-12-10T01:19）。
> **所属 system**：`three-path`（Schema / 页面结构层）。
> **本报告为待授权方案的决策依据，不是已落地的修复。**

---

## 1. 结论摘要

| 指标 | 实测值 | 说明 |
|---|---|---|
| 同页重复 `@id` 定义 | **241 页** | 与 2026-12-09 实体审计记录（241 页）**完全一致**，本轮无新增、无恶化 |
| ├ `#breadcrumb` | **230 页** | 主体（materials 双组件 × 12 语言） |
| ├ `#service` | **10 页** | 能力页/parts 页/落地页，BaseLayout 与页面级块双发 |
| └ `#webpage` | **1 页** | `author/garrett-liu/` |
| 派生的 page-local 悬空引用 | **176 条**（全部 `mainEntityOfPage`） | 均为 **bare URL**，官方门禁 `check-schema-references.mjs` 因"无 `#` 片段即跳过"而**完全不可见** |
| 受影响页面数 | 176 页 | 全部为 materials 页 |
| 全站不可解析引用（含 fragment） | **1193 条** | 均为 `www.bozemetal.com` 命名空间的 registry 实体引用（见 §5） |

> **历史 "232" 的口径修正**：2026-12-09 审计记为"剩余 232 条 page-level 悬空"。本轮以"引用目标在**同页 `@graph`** 中无对应节点、且不属于全站 `@id` 集 / registry 命名空间 / 已构建页面 URL"为口径复测，得 **176 条**（`mainEntityOfPage`）。差额来自两次口径差异（当时含 `breadcrumb` 键下的 bare URL、且未排除已构建页面 URL 命中），**并非缺陷数量减少**。两个口径都指向同一个根因家族，见 §2。

---

## 2. 根因：Schema 双发（dual emission）

F3 不是"数据写错"，而是**同一条 schema 事实被写了两次**。全站有两套 JSON-LD 发射通道：

| 通道 | 位置 | 职责 |
|---|---|---|
| **blk0** | `src/lib/schema.ts` → `buildPageGraph()`，经 `BaseLayout.astro` 注入 | 全站实体主图：Organization / Brand / WebSite / WebPage / BreadcrumbList / Service |
| **blk1** | 页面级组件或页面内联 `<script type="application/ld+json">` | 页面专属实体：TechArticle / FAQPage / Service / Person |

两通道在**同一页**对同一实体各发一次，且用**相同 `@id`**，因此形成同页重复定义。

### 2.1 `#breadcrumb` × 230 页 — materials 双组件

- **blk0**：`schema.ts` `buildBreadcrumbList()` → `@id: ${pageUrl}#breadcrumb`
- **blk1**：`src/components/materials/GradeStructuredData.astro:76`、`src/components/materials/StandardStructuredData.astro:69` → `@id: ${canonicalURL}#breadcrumb`

实测 `dist/materials/ams-2488/index.html` 确认：
```
blk0: https://cnc.bozemetal.com/materials/ams-2488/#breadcrumb   BreadcrumbList
blk1: https://cnc.bozemetal.com/materials/ams-2488/#breadcrumb   BreadcrumbList   <- 同 @id
```

**严重性被低估的原因**：语言版页面的 `canonicalURL` 由组件内硬编码 `siteUrl + '/materials/' + gradeKey` 生成（`GradeStructuredData.astro:20`），**不含语言前缀**。于是 `dist/ar/materials/grade-1/` 上 blk1 发出的是 `https://cnc.bozemetal.com/materials/grade-1/#breadcrumb`（EN 路径），blk0 发的是 `.../ar/materials/grade-1/#breadcrumb` —— **两个 `@id` 字符串不同，不构成重复**。

实测分布印证：
- **EN 页（`/materials/**`）**：canonicalURL 与 blk0 一致 → **真重复** → 落入 230
- **语言版页（`/<lang>/materials/**`）**：两个 `@id` 字符串不同 → **不重复**，但 blk1 的 `#article` / `#breadcrumb` 指向了**英文页**（跨语言指错）

即：**230 = 12 语言 × ~19 materials 模板中 canonicalURL 恰好等于 pageUrl 的那些页**。这解释了为何历史记录是"230 页 `#breadcrumb`"而非"materials 全量"。

### 2.2 `#service` × 10 页

BaseLayout 经 `buildService()` 发出 `Service @id: ${url}#service`；页面内联块再次发出同一 `@id`：

| 页面 | 重复 `@id` |
|---|---|
| `5-axis-titanium-machining/` | `.../#service` x2 `Service` |
| `as9100-titanium-supplier/` | `.../#service` x2 |
| `capabilities/compliance/` | `.../#service` x2 |
| `capabilities/lead-time/` | `.../#service` x2 |
| `capabilities/logistics/` | `.../#service` x2 |
| `capabilities/supplier-evaluation/` | `.../#service` x2 |
| `parts/titanium-anode/` | `.../#service` x2 |
| `parts/titanium-cnc-parts/` | `.../#service` x2 |
| `titanium-cnc-machining-manufacturer/` | `.../#service` x2 |
| `titanium-machining/` | `.../#service` x2 |

### 2.3 `#webpage` × 1 页

`src/pages/author/garrett-liu.astro:99` 内联 `WebPage @id: ${canonicalUrl}#webpage`，与 blk0 的同名节点重复。该页另有**两处 `@id` 拼写缺陷**（见 §5）。

---

## 3. 派生的 176 条 page-local 悬空引用

**成因**：`GradeStructuredData.astro:65` 与 `StandardStructuredData.astro:56-59` 写：

```js
mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalURL }   // <- 裸 URL，无 #webpage
```

而 blk0 的 WebPage 节点 `@id` 是 `${pageUrl}#webpage`（**带片段**）。于是 `mainEntityOfPage` 指向的 `@id` 在同页 `@graph` 中**没有对应节点** → 悬空。

实测样例 `dist/ar/materials/grade-1/index.html`：
```
blk0: https://cnc.bozemetal.com/ar/materials/grade-1/#webpage     WebPage     <- 被引用的真实节点
blk1: mainEntityOfPage -> https://cnc.bozemetal.com/materials/grade-1/   <- 裸 URL，无对应节点
```

**为什么门禁看不到**（`scripts/check-schema-references.mjs:131`）：
```js
// Only @id-style references (fragment present) are checked. Bare URLs
// under these keys are navigation links, not entity references.
if (!id.includes('#')) continue;   // <- 全部 176 条在此被跳过
```
门禁的设计意图是"裸 URL 视为导航链接"，但 `mainEntityOfPage` 在 schema.org 中是**实体引用**（必须是 CreativeWork / WebPage 节点），不是导航。**这就是这批长期"0 悬空"的盲区根源。**


---

## 4. 影响判定

| 维度 | 判定 | 依据 |
|---|---|---|
| GSC 富结果（Rich Results）报错 | **无直接报错** | 重复 `@id` 不触发 `Product`/`offers` 类校验；本项目已 0 个 `Product` |
| 文章 / 面包屑富结果 | **可用但有歧义** | 同一 `@id` 挂两个 `BreadcrumbList`，Google 择一取值；面包屑路径两者一致（Home → Materials → 页名），**内容无冲突** |
| 实体图谱清晰度 | **受损** | `mainEntityOfPage` 悬空 → TechArticle ↔ WebPage 的边断裂，AIO / 知识图谱无法把文章挂到页面 |
| 跨语言指向错误 | **受损（本次新发现）** | 语言版 materials 页的 `#article` / `#breadcrumb` 指向 EN 路径，`hreflang` 语义上张冠李戴 |
| 实际搜索表现 | **中性** | 上述问题均不进入排名因子；属"正确性问题"而非"流量问题" |

**结论：F3 属 P1 级（非 P0）**。它不会让页面掉排名，也不会触发 GSC 结构化数据报错；它的真实代价是**实体图谱的边断裂**与**跨语言 `@id` 错指**。历史记录中把它与 P0 缺陷并列，可能高估了紧迫性；但它确实是全站唯一一处"两套 schema 权威并存"的结构性问题，不修则后续任何实体扩展都会继续在两条通道上分叉。

---

## 5. 同区域发现的相邻缺陷（本次一并测出，未修）

| # | 缺陷 | 位置 | 证据 |
|---|---|---|---|
| A | `@id` 缺斜杠：`https://cnc.bozemetal.comauthor/garrett-liu/#person` | `author/garrett-liu.astro:29` | `SITE.url` 拼接缺 `/` |
| B | `@id` 缺斜杠：`https://cnc.bozemetal.com#website` | `author/garrett-liu.astro:103` | 同上；且该 `@id` 全站不存在（真实节点是 `...com/#website`） |
| C | 语言版 materials 页 `#article`/`#breadcrumb` 指向 EN 路径 | `GradeStructuredData.astro:20,52,76` / `StandardStructuredData.astro:42,69` | 组件内 `canonicalURL` 硬编码，无语言前缀 |
| D | registry 命名空间引用大面积指向未构建页 | `data/entities/entity-registry.json` | 870 实体中仅 63 个 `page_url` 对应已构建页面 |
| E | blog 对比表 `entityId` 指向 `www.bozemetal.com`，与本站 `cnc` 域不一致 | `src/data/comparisons/grade-comparisons.ts:56,61` | `https://www.bozemetal.com/materials/grade-5/#entity` |

> 缺陷 C 与 E 与 F3 同源（**多套 URL / 命名空间权威并存**），建议与 F3 一并决策；A/B/D 属独立低危项，可单独排期。

---

## 6. 待授权修复方案（三选一 + 门禁补强）

### 方案 A（推荐）— 收敛到单一 Schema 权威
1. **materials 双组件停止自发 `BreadcrumbList`**（`GradeStructuredData.astro` / `StandardStructuredData.astro`）——blk0 已有权威面包屑，页面级块只保留 `TechArticle` / `FAQPage` / `entityRef`。
2. **`mainEntityOfPage` 改指带片段节点**：`'@id': canonicalURL + '#webpage'`（与 blk0 对齐）→ 一次修复全部 176 条悬空。
3. **10 个 `#service` 页**：页面内联 `Service` 块改为**引用** blk0 的 `Service` 节点，或直接删除重复定义、仅保留差异化字段。
4. **`author/garrett-liu`**：删除内联 `WebPage`（blk0 已有），保留 `Person`；同步修正 A/B 两处 `@id` 斜杠。
- **影响面**：3 个组件 + 11 个页面文件；**不改任何 `@id` 字符串**，不新增 URL，不改页面可见内容。
- **风险**：需确认页面级 `TechArticle` 的 `image` / `keywords` / `datePublished` 等差异化字段在移除 `BreadcrumbList` 后不丢失（本次实测两通道 `BreadcrumbList` 内容一致，无信息损失）。

### 方案 B — 命名空间隔离
页面级块改用独立片段（如 `#breadcrumb-component`）。
- **优点**：改动最小、不丢字段。
- **缺点**：同页仍有两个面包屑节点，语义更差；不修 `mainEntityOfPage` 悬空。**不推荐**。

### 方案 C — 反向收敛（页面级为权威，压制 schema.ts）
- **不推荐**：`schema.ts` 是全站唯一权威，所有模板依赖它；反向收敛影响面最大。

### 门禁补强（无论选哪个方案都应做）
- `scripts/check-schema-references.mjs` 增加两条检查：
  1. **同页重复 `@id` 检测**（同一 `@id` 在同页出现 >1 次）→ 当前会报 241 页；
  2. `mainEntity` / `mainEntityOfPage` **不再跳过裸 URL**——若目标不带片段但同页存在带 `#webpage` 的节点，判为悬空 → 当前会报 176 条。
- 修复后两条必须归零，才能闭环。

---

## 7. 复现方式

```powershell
node scripts/check-schema-references.mjs        # 当前：0 dangling（因盲区）
# 本报告测量脚本（评估期临时文件；落地时建议转为 scripts/check-duplicate-schema-ids.mjs 正式门禁）：
node .tmp/f3-focus.mjs                          # 输出 .tmp/f3-focus.txt
```

**测量口径**（可审计）：
- **重复定义** = 同一 `@id` 在同一 HTML 页的 `@graph` 顶层出现 ≥2 次；
- **悬空引用** = 引用目标不在同页 `@graph`、不在全站 `@id` 集、不在 entity-registry 命名空间、也不是已构建页面 URL；
- **官方门禁口径** = 仅检查带 `#` 片段的引用（`check-schema-references.mjs:131`）。

---

## 8. 本报告未做的事

- **未改任何业务代码**（`src/**`、`data/**` 零写入）。
- **未新增 / 删除 / 改写任何 `@id`**，未造 URL，未改页面可见内容。
- **未 commit、未 push、未部署**。
- §6 的三个方案**均未实施**，等待授权。
