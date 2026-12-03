# /mill-products/ 结构化数据对标 /parts/ — 开发文档

| 项 | 值 |
|---|---|
| 文档版本 | v1.0 |
| 日期 | 2026-12-03 |
| 状态 | 待评审（Plan 阶段产出，评审通过后才允许改代码） |
| 触发需求 | `/mill-products/dental-titanium-disc/` 参考 `/parts/` 的结构化数据；`/mill-products/` 下页面结构化数据模式一致，全部对标 `/parts/` 改造 |
| 关联工单 | `docs/schema-audit/schema-issues.md` P0-1（Hub / landing 页误发 Product 触发 GSC 零售校验） |

---

## 0. 强制门禁（本次会话新增，适用于后续所有任务）

1. **无开发文档，不开发、不输出。** 任何代码改动前必须先有落盘的 `.md` 开发文档（位于 `docs/YYYY.MM.DD/`），文档须包含：问题事实、目标状态、逐文件改动清单、验证门禁、回滚方案。
2. **探索预算熔断。** 任务分型：
   - `Execute 型`（目标与验收已明确）→ 探索性调用预算 = 1；第 2 次探索前必须先写盘。
   - `Explore 型`（需求本身待摸清）→ 允许探索，但必须先产出「假设清单」。
3. **确定性归零原则。** 「我不确定」不构成继续探查的理由；只要不确定项不影响即将写出的代码行，就允许它保持不确定。
4. **探针文件同批销毁。** 临时脚本/日志（`_*.txt` / `_*.mjs` / `*.log`）与创建动作同批次内必须有删除动作；收尾必跑 `git status --short` 且无未跟踪残留。
5. **口头交付前置。** 先讲清「结论 / 决策 / 风险」再落盘代码；禁止用「继续核对」代替「表态」。

---

## 1. 问题事实（已核实，非推测）

### 1.1 `/parts/` 的结构化数据模式（样板）

`src/pages/parts/index.astro`：

```astro
<BaseLayout
  pageType="parts-hub"
  collectionName="Titanium Parts Manufacturing"
  itemCount={PART_PAGES.length + 1}
  items={[...PART_PAGES.map((p) => ({ name: p.navName, url: `${SITE}/parts/${p.slug}/` })), ...]}
  alternateLinks={[{ lang: 'en', href: '/parts/' }]}
  mentions={hubMentionsForCategory('service')}
>
```

产出 `@type` 集合（`dist/parts/index.html` 已核对）：

```
Corporation · Brand · Certification · Organization · ImageObject · WebSite
· Country · OfferCatalog · WebPage(mentions) · BreadcrumbList
· CollectionPage · ItemList · Service · FAQPage
```

三个特征：

- **无 `Product`** → 不进 GSC 零售商品增强校验。
- **`WebPage.mentions`** → 用 `data/entities/entity-registry.json` 的实体 id 暴露站点实体图谱，供 LLM 爬虫一次抓取即建立全站实体关系。
- **`Service` + `FAQPage`** → 由 `serviceName` / `faqItems` 驱动。

### 1.2 `/mill-products/` 现状（9 个页面，已逐页核对 `BaseLayout` 入参）

| 文件 | pageType | 发出 `Product` | 有 `mentions` | Service | FAQPage | CollectionPage+ItemList |
|---|---|---|---|---|---|---|
| `mill-products/index.astro` | `products-hub` | 否 | 否 | **否** | 是 | 是 |
| `mill-products/bars-rods.astro` | `standard-part-detail` | **是** | 否 | 是 | 是 | 是 |
| `mill-products/dental-titanium-disc.astro` | `standard-part-detail` | **是** | 否 | 是 | 是 | 是 |
| `mill-products/foil-coils.astro` | `standard-part-detail` | **是** | 否 | 是 | 是 | 是 |
| `mill-products/ingot.astro` | `standard-part-detail` | **是** | 否 | 是 | 是 | 是 |
| `mill-products/mesh.astro` | `standard-part-detail` | **是** | 否 | 是 | 是 | 是 |
| `mill-products/plates-sheets.astro` | `standard-part-detail` | **是** | 否 | 是 | 是 | 是 |
| `mill-products/tubes-pipes.astro` | `standard-part-detail` | **是** | 否 | 是 | 是 | 是 |
| `mill-products/wire.astro` | `standard-part-detail` | **是** | 否 | 是 | 是 | 是 |

### 1.3 差异定位（结论）

`/parts/` 与 `/mill-products/` 的 `@type` 集合**只差两项**，其余完全一致：

| # | 差异 | 根因 | 后果 |
|---|---|---|---|
| **D1** | `/mill-products/` 多一个 `Product` | `schema.ts` 中 `case 'standard-part-detail'` 内的 `if (pageType === 'standard-part-detail')` 块无条件 `buildProduct()`；`Product` 无 `offers` / `review` / `aggregateRating` | GSC 对该页跑零售商品增强校验，报「缺 review/aggregateRating/price/availability」类假阳性 |
| **D2** | `/mill-products/` 缺 `WebPage.mentions` | 9 个页面均未传 `mentions` prop | LLM 爬虫无法从该页获得实体图谱锚点，实体关系只能靠逐页抓取重建 |

> 注：`/mill-products/` 8 个详情页的 `Service` / `FAQPage` / `CollectionPage` / `ItemList` **已经与 `/parts/` 对齐**，无需返工。`/mill-products/` 集线页（hub）缺 `Service`，需补齐（见 T4）。

### 1.4 `Product` 为何必须移除而非补字段

本站是 **B2B 出口 + 按图/按样报价**，无零售价、无 SKU 库存、无用户评价。GSC 零售商品校验要求的 `offers.price` / `review` / `aggregateRating` 在此**全部无法真实提供**。按 `schema-issues.md` P0-1 既定原则：**修类型，不伪造字段**。因此唯一正确解法是让该页面族不发 `Product` 实体。

### 1.5 Hero 背景图 prop 的现状（澄清，避免重复造轮子）

原设想「page → BaseLayout → SubpageHero 透传 `heroBackgroundImage`」**不需要新建 BaseLayout prop**：

- `src/components/ui/SubpageHero.astro` 已有 `backgroundImage?: string`，默认 `/uploads/titanium-cnc-machining-manufacturing-facility.webp`（第 34 / 64 行）。
- `src/config/hero.ts` 的 `HeroEntry` 已有 `backgroundImage?: string`（第 22–23 行）。
- `HERO_CONFIG` 中 **仅** `'/mill-products/dental-titanium-disc'` 配置了 `backgroundImage: '/images/products/titanium-dental-disc-98mm-01.webp'`（第 228 行，资产已核实存在于 `public/images/products/`）。
- 页面直接渲染 `<SubpageHero>`（在 `BaseLayout` 的 slot 内），**BaseLayout 不参与 SubpageHero 渲染**，故不存在需要补的 BaseLayout 透传链路。
- 现状缺口：只有 dental 页把 `backgroundImage={hero.backgroundImage}` 传给了 `SubpageHero`，其余 8 个页面未传（走默认值），且 `HERO_CONFIG` 中无其它页面的背景图条目。

→ 结论：该项**降级为 T7（可选增强）**，不作为本次主线；本次主线的额外缺口是「9 个页面统一传递 `backgroundImage` 通道 + 需要时补 `HERO_CONFIG` 条目」。

---

## 2. 目标状态（Target）

`/mill-products/` 全部 9 个页面的 `@type` 集合与 `/parts/` 完全同构：

```
Corporation · Brand · Certification · Organization · ImageObject · WebSite
· Country · OfferCatalog · WebPage(mentions) · BreadcrumbList
· CollectionPage · ItemList · Service · FAQPage
```

验收口径：**9 个页面的 `@type` 集合两两之间完全相同，且与 `/parts/` 的集合相同**（`name` / `url` / `description` 等取值必然不同，不参与比对）。

关键约束：

| 约束 | 说明 |
|---|---|
| **禁止出现 `Product`** | 9 个页面均不得再出现 `"@type": "Product"` |
| **必须出现 `WebPage.mentions`** | 非空数组，每个 id 都能在 `data/entities/entity-registry.json` 解析到 |
| **不得伪造实体** | `mentions` 只能引用注册表中**已存在**且带 `page_url` 的实体 id |
| **不得引入内联 JSON-LD** | F4 红线：一律通过 `BaseLayout` props 驱动 |
| **`/parts/` 本身不改** | 它是样板，本轮只读不动 |

---

## 3. 改动方案（逐文件、逐改动点）

### T1 — `src/lib/schema.ts`：`standard-part-detail` 不再无条件发 `Product`

**为什么改这里（而不是逐页删 prop）**：`Product` 是 `schema.ts` 按 `pageType` 生成的，不是页面传入的。`/standard-parts/` 下的页面同样用 `standard-part-detail`，它们是**真·按件采购的独立零件**，保留 `Product` 是正确的。因此不能一刀切禁用，而要**新增可显式关闭的开关**，仅由 `/mill-products/` 页面族使用。

**改动点 1** — `SchemaPageData` 接口（L1298–1338 附近）新增：

```ts
  /**
   * P0-1 — 关闭 standard-part-detail 页面的 Product 实体。
   *
   * 背景：GSC 对任何带 Product 的页面启动零售商品增强校验，要求
   * offers.price / review / aggregateRating / availability。本站是 B2B
   * 出口 + 按图报价，无零售价与用户评价，这些字段无法真实提供，
   * 补齐即等于伪造数据。故按 schema-issues.md P0-1「修类型不伪造字段」，
   * 对「按产品形态报价」的采购落地页（/mill-products/*）关闭 Product，
   * 改由 Service + WebPage.mentions 承载实体语义。
   *
   * 仅对 standard-part-detail 生效；/standard-parts/* 保持 Product。
   */
  suppressProductEntity?: boolean;
```

**改动点 2** — `buildPageGraph` 的 `case 'standard-part-detail'` 分支（L1621 附近），把

```ts
      if (pageType === 'standard-part-detail') {
```

改为

```ts
      if (pageType === 'standard-part-detail' && !data.suppressProductEntity) {
```

并在该分支上方补注释说明开关语义与 GSC 根因（防后续误改回去）。

**影响面**：`suppressProductEntity` 缺省 `undefined` → `!undefined === true` → **现有所有页面行为完全不变**。这是零回归的关键。

---

### T2 — `src/layouts/BaseLayout.astro`：透传新 prop

1. `interface Props`（L50–67 Product 段）新增 `suppressProductEntity?: boolean;`（带注释）。
2. `const { ... } = Astro.props;` 解构（L213–259）加入 `suppressProductEntity,`。
3. `schemaData` 对象（L306–326）加入 `suppressProductEntity,`。

---

### T3 — `/mill-products/` 8 个详情页：关 Product + 加 mentions

对以下 8 个文件执行**完全相同形态**的两处改动：

```
src/pages/mill-products/bars-rods.astro
src/pages/mill-products/dental-titanium-disc.astro
src/pages/mill-products/foil-coils.astro
src/pages/mill-products/ingot.astro
src/pages/mill-products/mesh.astro
src/pages/mill-products/plates-sheets.astro
src/pages/mill-products/tubes-pipes.astro
src/pages/mill-products/wire.astro
```

**改动点 1** — `<BaseLayout ...>` 内新增两行：

```astro
  suppressProductEntity
  mentions={hubMentionsForCategory('service')}
```

**改动点 2** — 文件顶部新增 import：

```astro
import { hubMentionsForCategory } from '../../lib/hub-mentions';
```

**`mentions` 取值决策**：`/parts/` 用 `hubMentionsForCategory('service')`（`service` 类 23 个实体）。`/mill-products/` 是原材料/商品形态采购族，语义最贴近 `service`（采购服务能力）。

**本轮统一采用 `hubMentionsForCategory('service')`**，理由：

1. 与 `/parts/` 样板**完全一致** → 满足「对标」本义；
2. `service` 类仅 23 个实体，JSON-LD 体积可控；
3. 避免 8 页各手写 id 列表造成漂移。

> **后续可选项（不在本轮）**：若验证 `mentions` 对钛牌号覆盖不足，再单独评估 `hubMentionsMultiCategory(['service','material'], 30)`。届时以 A/B 对比 `dist` 体积与 GSC 表现决定，本轮不预埋。

---

### T4 — `/mill-products/` 集线页（hub）：补 Service + mentions

`src/pages/mill-products/index.astro` 现状 `pageType="products-hub"`，已发 `CollectionPage + ItemList + FAQPage`，**缺 `Service`**（`products-hub` 分支不产 Service，仅 `services-hub` 产）。

**改动点 1** — 新增 import + prop：

```astro
import { hubMentionsForCategory } from '../../lib/hub-mentions';
...
  mentions={hubMentionsForCategory('service')}
```

**改动点 2** — 补 `Service`：**不改 `schema.ts` 的 `products-hub` 分支**（该分支被 `/products/` 旗下 6 个 hub 共用，改它波及全站），改用**新增独立 pageType**：

`src/lib/schema.ts`：

- `PageType` 联合类型（L197–221）新增 `'mill-products-hub'`；
- `detectPageType`（L1162）已返回 `'mill-products-hub'`，但该字符串**不在联合类型里**（既存类型漏洞），本轮一并补齐为类型安全，运行时行为不变；
- `buildPageGraph` 新增 `case 'mill-products-hub':` → 复用 `products-hub` 的 `CollectionPage + ItemList` 逻辑，**额外**产出 `Service`（当 `data.serviceName` 存在）。

`src/pages/mill-products/index.astro`：`pageType="products-hub"` → `pageType="mill-products-hub"`。

> **风险控制**：`mill-products-hub` 是**新增** pageType，不改变任何既有 pageType 行为。

---

### T5 — `src/pages/parts/index.astro`：零改动（样板保持）

仅作对照基准读取，不做任何修改。

---

### T6 — `src/config/hero.ts`：为 8 个 mill-products 页面补背景图（**可选，建议做**）

`HERO_CONFIG` 目前仅 dental 页有 `backgroundImage`。`public/images/products/` 已有 134 个 `.webp` 资产。

**做法**：为 8 个页面各挑 1 张**已实测存在于 `public/images/products/`** 的对应形态产品图，写入 `HERO_CONFIG['/mill-products/<slug>'].backgroundImage`。

**硬约束**：

1. 路径必须 `Test-Path` 逐一核验存在，**不得凭文件名推断**；
2. 必须是**该产品形态的真实图**，不得挪用其他形态图片（语义错配比不配图更糟）；
3. 若某形态无合适资产，则**该页不写 `backgroundImage`**，走 SubpageHero 默认值 —— 不硬凑。

> **优先级**：T6 为视觉增强，不影响结构化数据验收。窗口紧张时可整体延后，不阻塞 T1–T4。

---

### T7 — 页面级 `backgroundImage` 通道补齐（**可选，建议做**）

现状：仅 `dental-titanium-disc.astro` 传了 `backgroundImage={hero.backgroundImage}`，其余 8 页未传。

**做法**：8 个页面的 `<SubpageHero ... />` 统一补 `backgroundImage={hero.backgroundImage}`。当 `HERO_CONFIG` 未配置该项时值为 `undefined` → `SubpageHero` 解构默认值生效 → **行为与现在完全一致**，零回归。

> T6 提供数据，T7 提供通道。单独做 T7 安全（无视觉变化），单独做 T6 无意义。**T7 必须先于或同批于 T6**。

---

### T8 — 防复发机制（本次必须交付）

**8.1 构建期校验脚本** — 新建 `scripts/check-mill-products-schema.mjs`：

- 逐个读取 `dist/mill-products/**/index.html`；
- 提取 `application/ld+json` 内的 `@graph`；
- **断言 1**：`@type` 集合不含 `Product`；
- **断言 2**：含 `CollectionPage`、`ItemList`、`Service`、`FAQPage`；
- **断言 3**：`WebPage.mentions` 存在且非空，每个 id 在 `data/entities/entity-registry.json` 中可解析且带 `page_url`；
- **断言 4**：9 个页面的 `@type` 集合两两相同；
- 任一断言失败 → 退出码非 0。

**8.2 接入构建** — 在 `package.json` 的 `build` 后串联该校验（或设为 `postbuild`），使「改回去」在**构建期即报错**，而不是等 GSC 报告才返工。

**8.3 文档留痕** — `docs/schema-audit/schema-issues.md` 的 P0-1 条目下追加本轮结论与脚本路径；`memory-bank/activeContext.md` 追加一行闭环记录。

---

## 4. 执行顺序（严格按序，禁止跳步）

| 阶段 | 动作 | 产出 |
|---|---|---|
| P0 | 本文档落盘 + 用户评审 | 文档 v1.0 → v1.1（按评审意见修订） |
| P1 | T1 `schema.ts` 加 prop + 条件 | 代码改动 |
| P2 | T2 `BaseLayout.astro` 透传 | 代码改动 |
| P3 | T3 8 个详情页改 `BaseLayout` 入参 | 代码改动（8 文件 × 2 处） |
| P4 | T4 hub 页 + 新 pageType | 代码改动（3 文件） |
| P5 | 构建 `npx astro build` | `dist/` 产物 |
| P6 | 校验 9 页 `@type` 集合 | 人工 + 脚本核对 |
| P7 | T8.1 写校验脚本 | `scripts/check-mill-products-schema.mjs` |
| P8 | T8.2 接 `package.json` | 构建门禁生效 |
| P9 | T7（可选）→ T6（可选） | 视觉增强 |
| P10 | T8.3 文档留痕 + 清理临时文件 + `git status --short` | 干净工作树 |

**Phase A（必要）：P1–P8。Phase B（可选）：P9。**

---

## 5. 验证门禁（Gates）

| # | 门禁 | 命令 | 期望 |
|---|---|---|---|
| G1 | 9 页无 `Product` | `node scripts/check-mill-products-schema.mjs` | 0 issue |
| G2 | 9 页 `@type` 集合一致且与 `/parts/` 同构 | 同上 | 通过 |
| G3 | `mentions` 非空且实体可解析 | 同上 | 通过 |
| G4 | 构建成功 | `npx astro build` | `[build] Complete!` |
| G5 | 既有页面零回归 | 对比改动前后 `dist/standard-parts/**` 的 `@type` | 完全一致 |
| G6 | slug 检查 | `node scripts/check-undefined-slugs.mjs` | 0 issue |
| G7 | 站内链接检查 | `node scripts/check-keyword-map.mjs` | 0 broken |
| G8 | 工作树干净 | `git status --short` | 无 Cline 产生的临时文件 |

**全部 G1–G8 通过才算完成。**

---

## 6. 风险与回滚

| 风险 | 影响 | 缓解 | 回滚 |
|---|---|---|---|
| `suppressProductEntity` 误用于 `/standard-parts/` | 该族丢失 `Product`，GSC 反而报「缺 Product」 | 该族页面不改；G5 门禁比对 `dist/standard-parts/**` 前后一致 | 单文件 revert |
| 新增 `mill-products-hub` 破坏 TS 类型 | 构建失败 | 联合类型 + `detectPageType` 同批改 | revert `schema.ts` |
| `mentions` 引用不存在实体 | JSON-LD 指向空 `@id` | `hubMentionsForCategory` 内置 `page_url` 过滤；G3 断言二次校验 | 移除 `mentions` prop |
| 背景图语义错配 | 用户看到错误形态产品图 | T6 硬约束第 2 条 + 实测存在 | 删除该 `backgroundImage` 条目 |
| `dist` 体积增长 | 首屏变慢 | `service` 类仅 23 实体 | 改 `limit` 参数 |

**回滚粒度**：全部改动均为**新增 prop + 条件判断**，回滚 = 删除新增行，**无数据迁移、无 URL 变更、无 301**。

---

## 7. 复用说明（本文档的定位）

本文件为**可复用模板**。后续任何「把某页面族对标某个样板页的结构化数据」任务，套用本文档骨架：

```
0. 强制门禁（无文档不开发）
1. 问题事实（样板页 @type 集合 vs 目标页 @type 集合，差异表）
2. 目标状态（@type 集合 + 硬约束表）
3. 改动方案（逐文件 T1..Tn，每条含「为什么改这里」）
4. 执行顺序（阶段表，标出必做/可选）
5. 验证门禁（G1..Gn）
6. 风险与回滚
7. 本节
```

落盘位置约定：`docs/YYYY.MM.DD/<任务名>-plan.md`。

---

## 8. 待评审问题（需用户裁决，不自行假设）

| # | 问题 | 我的建议 |
|---|---|---|
| Q1 | `mentions` 是否就统一用 `hubMentionsForCategory('service')`（与 `/parts/` 完全一致），还是各页按形态差异化？ | 统一 `service`，与样板严格一致 |
| Q2 | T6/T7（hero 背景图）本轮是否执行？ | 执行 T7（零风险通道）+ T6 中确有合适真实资产的部分 |
| Q3 | `/mill-products/` 的 `mentions` 是否需要额外并入 `material` 类以覆盖牌号实体？ | 本轮不并入，留作后续 A/B 评估 |
| Q4 | `docs/schema-audit/schema-issues.md` 与 `memory-bank/activeContext.md` 的留痕是否需要我一并写入？ | 写入（T8.3 已列） |
