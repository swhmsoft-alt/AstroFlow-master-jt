# B2B Mega Menu 重构 — EN Header 三栏下拉 — 实施方案

> 版本: 1.0 · 日期: 2026-12-14 · 状态: 落盘待实施
> 范围: 仅 EN locale 的 Solutions 下拉改造（3 栏 + 底部条）。不动路由、不动 URL、不新增页面。

---

## 0. 前置事实核验（已执行，非推测）

### 0.1 路由存在性 — 双证据判定

判据：**(A) `dist/<path>/index.html` 存在**（构建产物，权威） + **(B) 出现在 `dist/sitemap-*.xml` 全分片聚合集合中**（2391 locs，14 个分片文件）。

| URL | dist | sitemap | 页面 title（实测取自 dist） |
|---|---|---|---|
| `/parts/` | ✅ | ✅ | Custom Titanium Parts Manufacturing \| CNC Titanium Components |
| `/parts/titanium-thermowells/` | ✅ | ✅ | Titanium Thermowells for Chemical Processing & Battery Recycling |
| `/parts/titanium-tube-sheets/` | ✅ | ✅ | Titanium Tube Sheets for Chemical Processing & Battery Recycling |
| `/parts/titanium-pem-electrolyzer-parts/` | ✅ | ✅ | Titanium PEM Electrolyzer Parts \| Green Hydrogen CNC Stack Components |
| `/parts/titanium-hydrofoil-fuselage-and-hardware/` | ✅ | ✅ | Titanium Hydrofoil Fuselage & Foil Hardware \| Custom Grade 5 CNC Machining |
| `/parts/custom-titanium-fishing-parts/` | ✅ | ✅ | Custom Titanium Fishing Parts Manufacturer \| OEM Titanium Tools |
| `/parts/custom-titanium-rc-parts/` | ✅ | ✅ | Custom Titanium RC Parts Manufacturer \| OEM Screw Kits & CNC Parts |
| `/mill-products/` | ✅ | ✅ | Titanium Mill Products \| Bars, Plates, Tubes & More |
| `/mill-products/ingot/` | ✅ | ✅ | Titanium Ingot \| ASTM B977 VAR Melt |
| `/mill-products/bars-rods/` | ✅ | ✅ | Titanium Bar & Rod Stock \| ASTM B348 & AMS 4928 |
| `/mill-products/plates-sheets/` | ✅ | ✅ | Titanium Plate & Sheet Stock \| ASME SB265 & AMS 4911 |
| `/mill-products/tubes-pipes/` | ✅ | ✅ | Titanium Tubes & Pipes \| ASTM B338 / B861 / B862 |
| `/mill-products/wire/` | ✅ | ✅ | Titanium Wire \| ASTM B863 / AMS 4951 |
| `/mill-products/foil-coils/` | ✅ | ✅ | Titanium Foil and Coil \| ASTM B265 / AMS 4900 |
| `/mill-products/mesh/` | ✅ | ✅ | Titanium Woven Mesh \| ASTM E2016 / ISO 9044 |
| `/mill-products/dental-titanium-disc/` | ✅ | ✅ | Dental Titanium Disc \| CAD/CAM Milling Blank ASTM F67/F136 |
| `/standard-parts/` | ✅ | ✅ | Titanium Standard Parts & Components \| ASTM, ASME, DIN |
| `/products/` | ✅ | ✅ | Custom Titanium Components & Manufacturing Solutions |
| `/rfq/` | ✅ | ✅ | Request a Quote \| Titanium CNC Machining RFQ |

**结论：19/19 双证通过。零死链，零需新建路由。**

> 附：早期会话中曾出现「`/mill-products/ingot/` 不在 sitemap」的误报。根因是 PowerShell 转义（`\$` 在 PowerShell 中不转义 `$`），使正则 `/^sitemap-0\.xml\$/` 永不匹配 → 集合为空 → 全部误判 MISS。**已废弃"只读单个分片"的做法**，改用全分片聚合 + dist 产物双证。

### 0.2 底部条 CTA 目标路由

任务书举例 `https://www.bozemetal.com/contact`。**站内不存在 `/contact/` 路由**（`src/pages/` 无该文件，不在 sitemap）。
站内既有转化端点为 **`/rfq/`**，且 Header 右上角 CTA 已指向它（`Header.astro:392`）。
→ 底部条 "Upload CAD for Quote" 一律指向 **`/rfq/`**。不新造 `/contact/`。

### 0.3 ±0.05 mm 表述合规性

站内既有口径（39 个源文件一致）：`±0.005 mm to ±0.05 mm`，CMM 验证，标注于 `5-axis-titanium-machining.astro`、`as9100-titanium-supplier.astro`、`capabilities/eco-iteration/`、`capabilities/supplier-evaluation/`、`industries/aerospace.astro`、`industries/energy.astro` 等。
→ micro-copy 写 "±0.005 mm to ±0.05 mm" 属**站内既有事实**，非新造数据。
→ **禁用词**：`cheap`、`TC4`、`TA2`、`TA15`。牌号一律写 `Gr.1, Gr.2, Gr.5 (Ti-6Al-4V)`。

### 0.4 现有代码结构（实施基线）

| 位置 | 现状 |
|---|---|
| `src/config/site.ts:11-15` | `NavItem.children?: { heading; items: {name,href}[] }[]` — 无 description / hub / footer 字段 |
| `src/config/site.ts:22-42` | `filterNavByLang()` 过滤 children.items，**不处理** hub/footer（新增字段需同步过滤） |
| `src/config/site.ts:277-353` | `getNavigation()`：EN 专属 `solutionsItem` 插入 Home 之后，当前 **2 栏**（Solutions 9 项 / Mill Products 8 项） |
| `src/components/Header.astro:308-382` | 多栏分支 `grid-template-columns: repeat(3,1fr)`（固定 3 栏），单栏分支 `item.children.length === 1` |
| `src/components/Header.astro:343` | 多栏容器 `min-width:950px; max-width:1200px` |
| `src/components/Header.astro:392-398` | 右上角 CTA `t('hero.cta')` → `/rfq/`（**已存在，无需改动**） |
| `src/components/react/MobileMenu.tsx:58-84` | 移动端按 `column.heading` + `child.name` 渲染，**无 description / hub** |

### 0.5 多语言约束

`/parts/`、`/mill-products/`、`/standard-parts/`、`/products/` 均为 EN-only（`route-availability.mjs` denylist）。
→ mega menu **保持 EN-only**，与其他 locale 无交互。**不新增任何 i18n key**。

---

## 1. 目标结构（3 栏 + 底部条）

现有 EN `solutionsItem` 的 2 栏就地重排为 3 栏，**顶层 nav 项与 href 全部不变**（`Solutions` → `/products/`）。

### Col 1 — Custom CNC Machining

| 链接文字 | href | micro-copy |
|---|---|---|
| Custom Titanium Parts | `/parts/` | CNC machining to ±0.005–0.05 mm, AS9100D |
| Titanium Thermowells | `/parts/titanium-thermowells/` | Chemical & battery recycling duty |
| Titanium Tube Sheets | `/parts/titanium-tube-sheets/` | Heat-exchanger shell duty |
| Custom Titanium Parts Hub → | `/parts/` | hub |

> hub 与首项同为 `/parts/`：hub 链接是首项的"全量入口"，允许同 href 不同锚文本（站内 `/materials/` 与 `/materials/#comparison` 已是同类先例）。

### Col 2 — Industry Solutions

| 链接文字 | href | micro-copy |
|---|---|---|
| Titanium PEM Electrolyzer Parts | `/parts/titanium-pem-electrolyzer-parts/` | Green hydrogen stack components |
| Titanium Hydrofoil Fuselage & Hardware | `/parts/titanium-hydrofoil-fuselage-and-hardware/` | Grade 5 foil & hardware |
| Custom Titanium Fishing Parts | `/parts/custom-titanium-fishing-parts/` | OEM salt-water tackle |
| Custom Titanium RC Parts | `/parts/custom-titanium-rc-parts/` | OEM screw kits & CNC parts |
| All Industry Solutions → | `/products/` | hub |

### Col 3 — Standard & Mill Products

| 链接文字 | href | micro-copy |
|---|---|---|
| Titanium Standard Parts | `/standard-parts/` | ASTM / ASME / DIN fasteners & fittings |
| Titanium Bars & Rods | `/mill-products/bars-rods/` | ASTM B348 · AMS 4928 |
| Titanium Plates & Sheets | `/mill-products/plates-sheets/` | ASME SB265 · AMS 4911 |
| Titanium Tubes & Pipes | `/mill-products/tubes-pipes/` | ASTM B338 / B861 / B862 |
| Titanium Wire | `/mill-products/wire/` | ASTM B863 · AMS 4951 |
| Titanium Foil & Coils | `/mill-products/foil-coils/` | ASTM B265 · AMS 4900 |
| Titanium Woven Mesh | `/mill-products/mesh/` | ASTM E2016 · ISO 9044 |
| Titanium Ingots | `/mill-products/ingot/` | ASTM B977 VAR melt |
| Dental Titanium Discs | `/mill-products/dental-titanium-disc/` | CAD/CAM milling blank, ASTM F67/F136 |
| All Mill Products → | `/mill-products/` | hub |

> **保留 Ingots 的理由**：`/mill-products/ingot/` 是有效路由且已是现有 nav 项（`site.ts:323`）。移除它会削减该页 inbound link 数量，且 §0.1 已确认其构建产物与 sitemap 收录均正常。目标结构"未列出"不等于"应删除"。
> Col 3 现有 8 项（Ingots…Dental Discs）**全部保留**，不删任何一项。

### 底部条（bottom bar）

| 位置 | 内容 | 目标 |
|---|---|---|
| 左 | `Grades: Gr.1, Gr.2, Gr.5 (Ti-6Al-4V) · ASTM / DIN / ISO` | 纯文本，不可点击 |
| 右 | `Upload CAD for Quote →` | `/rfq/` |

---

## 2. 数据模型扩展（`src/config/site.ts`）

```ts
export interface NavChildItem {
  name: string;
  href: string;
  description?: string;          // micro-copy
  highlight?: boolean;           // 首项强调（Col1 Custom Titanium Parts）
}

export interface NavColumn {
  heading: string;
  items: NavChildItem[];
  hub?: { name: string; href: string };   // 栏底 hub 链接
}

export interface NavItem {
  name: string;
  href: string;
  children?: NavColumn[];
  footer?: {                      // 底部条
    left: string;
    cta: { name: string; href: string };
  };
}
```

**`filterNavByLang()` 必须同步过滤新增字段**（否则非 EN locale 会渲染出指向 EN-only 的 hub/footer 链接，违反 0-link 规则）：

```ts
const filteredChildren = item.children
  .map((col) => ({
    ...col,
    items: col.items.filter((c) => isRouteAvailableInLang(c.href, lang)),
    hub: col.hub && isRouteAvailableInLang(col.hub.href, lang) ? col.hub : undefined,
  }))
  .filter((col) => col.items.length > 0);
```

`footer` 挂在 EN-only 的 `solutionsItem` 上，非 EN locale 根本不会取到 `getNavigation()` 的 EN 分支，但 `filterNavByLang` 仍需处理 `footer.cta.href` 的可用性判断以防未来复用。

---

## 3. Header.astro 渲染改造

### 3.1 容器宽度

当前多栏容器 `min-width:950px; max-width:1200px`（`Header.astro:342`）。
Col 3 有 9 项 + Col 1/2 各 4 项 → 3 栏宽度不均。**改为 `min-width:1100px; max-width:1280px`**，避免 Col 3 项挤压换行。

### 3.2 三栏 hub 链接基线对齐

需求："三个栏 hub 链接在同一水平基线上"。

```html
<div class="flex flex-col gap-3">          <!-- 栏容器：flex column -->
  <h3>…</h3>
  <ul class="flex flex-col gap-1.5">…</ul>  <!-- 项列表 -->
  <a href={hub.href} class="mt-auto …">     <!-- mt-auto 把 hub 推到底部 -->
    {hub.name}
  </a>
</div>
```

`mt-auto` 在 flex column 中把 hub 推到栏底；配合 grid `align-items: stretch`（默认），三栏等高 → **三 hub 同一基线**。

### 3.3 micro-copy 渲染

每个 child 项下方加 `<span class="block text-xs">`，`description` 缺失时不渲染该节点（不产生空隙）。

### 3.4 底部条

3 栏 grid 之后追加一个横跨全宽的条：

```html
<div class="mt-6 pt-4 border-t flex items-center justify-between gap-4">
  <span class="text-xs">{footer.left}</span>
  <a href={footer.cta.href} class="text-sm font-semibold">{footer.cta.name} →</a>
</div>
```

### 3.5 键盘可达性（`group-focus-within`）

现有下拉仅 `group-hover:` 触发（`Header.astro:308`），键盘 Tab 进去无法展开。补 `group-focus-within:` 同款变体：

```
opacity-0 invisible group-hover:opacity-100 group-hover:visible
group-focus-within:opacity-100 group-focus-within:visible
pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto
```

加 `<script>` 处理 Escape 关闭与点击外部关闭（不改变现有 hover 行为，仅追加）。

### 3.6 复用现有组件

不新建任何组件。沿用 `SubpageHero` 之外的既有 Header 结构（`Header.astro` 自包含渲染）。

---

## 4. MobileMenu.tsx 同步

移动端消费同一份 `NavItem[]` 数据，需支持新增字段：

- `description` → child 名称下方 `<span class="block text-xs">`（仅当存在）
- `hub` → 每栏列表末尾渲染 hub 链接（带分隔样式）
- `footer` → 移动端底部追加 grades 文本 + "Upload CAD for Quote" CTA 按钮

移动端现有 "Request Quote" CTA 已指向 `/rfq/`（`MobileMenu.tsx:128`），**保持不变**，不新增重复 CTA；footer.cta 与之同目标，但文案不同（"Upload CAD for Quote"），放在 footer 区块内，与既有按钮并存是可接受的（一个在列表末、一个在底部条）。若视觉冗余，则 footer 在移动端仅渲染 grades 文本 + hub 链接，CTA 复用既有按钮 —— **实施时按视觉走查决定，倾向后者（避免重复 CTA）**。

---

## 5. 实施文件清单

### 修改（3）

| 文件 | 改动 |
|---|---|
| `src/config/site.ts` | 类型扩展 + `filterNavByLang` 同步过滤 + `solutionsItem` 重排为 3 栏 + 底部条 |
| `src/components/Header.astro` | 多栏渲染：micro-copy / hub（`mt-auto` 基线对齐）/ 底部条 / `group-focus-within` / 容器宽度 |
| `src/components/react/MobileMenu.tsx` | description + hub + footer 渲染 |

### 新建（0）

**不新增任何 `.astro` 页面、不新增任何路由、不新增任何 i18n key、不新增任何脚本。**

### 允许读取的文件白名单（实施期）

实施阶段只允许读取以下路径（白名单外读取须先说明理由并获批）：

```
src/config/site.ts
src/components/Header.astro
src/components/react/MobileMenu.tsx
src/config/route-availability.mjs
src/i18n/utils.ts
```

---

## 6. 验证门禁（全部通过才算完成）

| # | 门禁 | 命令 | 期望 |
|---|---|---|---|
| G1 | slug 无 undefined | `node scripts/check-undefined-slugs.mjs` | 0 issues |
| G2 | 构建成功 | `npm run build`（长任务用 `Start-Process npx.cmd astro build -RedirectStandardOutput build.log` 或 `npm run build:detached`） | `[BUILD] Complete!` |
| G3 | 链接完整性 | `node scripts/check-dead-links.mjs --ci` | 0 dead |
| G4 | 关键词锚文本无断链 | `node scripts/check-keyword-map.mjs` | 0 broken |
| G5 | 系统归属 | `node scripts/check-system-belonging.mjs --ci` | pass |
| G6 | 产物双证 | 改后 `dist/<path>/index.html` 存在 + 出现在全分片 sitemap 聚合中 | 19/19 |
| G7 | 视觉走查 | 1440×900 与 390×844 预览：hover 展开、focus 展开、三 hub 基线对齐、无裁切、无横向溢出、移动端 hub 可见 | 人工确认 |
| G8 | 多语言无污染 | 非 EN locale 页面 HTML 中不含 `/parts/` `/mill-products/` `/standard-parts/` nav 链接 | 0 命中 |
| G9 | 尾斜杠 | 所有新增 href 以 `/` 结尾 | 100% |
| G10 | 工作区干净 | `git status --short` 无临时文件 | clean |

---

## 7. 明确不做的事

| # | 事项 | 原因 |
|---|---|---|
| N1 | 不新建 `/contact/` 路由 | 站内不存在；既有转化端点是 `/rfq/`（§0.2） |
| N2 | 不新增任何 i18n key | mega menu 为 EN-only，无跨语种需求 |
| N3 | 不改顶层 nav 项与 href | `Solutions` → `/products/` 保持不变 |
| N4 | 不删 Col 3 任何现有项（含 Ingots） | §1 已述理由 |
| N5 | 不新增 `.clinerules` 段落 / 不写 postmortem 文件 | 用户已明确否决 |
| N6 | 不改 `check-dead-links.mjs` | 读后确认其已聚合全部分片（`/^sitemap.*\.xml$/`），无分片 bug |
| N7 | 不把 `check-dead-links.mjs` 挂进 build | 属"新增闸门"，超出本任务范围 |

---

## 8. 遗留待批（不阻塞实施）

1. **底部条 CTA 文案**：`Upload CAD for Quote` 是任务书原文，但站内 `/rfq/` 页是否提供 CAD 上传字段需在实施时确认；若无上传能力，文案应改为 `Get a Quote for Your Parts →` 以免承诺不存在的功能。
2. **`/rfq/` 与 `bozemetal.com/contact` 外部链接**：任务书举例外部域。站内统一用 `/rfq/`，符合 `.clinerules` URL 红线（站内链接必须用站内路由）。
