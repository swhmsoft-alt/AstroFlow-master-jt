# Custom Titanium Fishing Parts — 开发计划与落地记录

日期：2026-12-07 · 路由：`/parts/custom-titanium-fishing-parts/` · system：`three-path`

## 1. 决策链定位（Hub-Mapping-First）

| 项 | 结论 |
|---|---|
| 决策维度 | D1（What：材料/工艺/零件）+ D2（Who can：谁能做） |
| 归属 Hub | `/parts/`（B2B 采购入口，英文专属） |
| 路由形态 | 独立 campaign 垂直页（非 `PART_PAGES` 通用 9 段分类页），与 hydrofoil / RC 两个既有垂直页同构 |
| 依据 | `.clinerules/Buyer-Search-Intelligence-SOP.md` §1–§2；`/parts/` 树在 `route-availability.mjs` 中为 EN-only |

## 2. 新建文件

| 文件 | 作用 |
|---|---|
| `src/pages/parts/custom-titanium-fishing-parts/index.astro` | 页面壳 + `BaseLayout` schema props |
| `src/components/parts/FishingPartsLanding.astro` | 10 段正文（面包屑 / 55-45 分栏 Hero / Key Facts / 2×2 产品矩阵 / 质量与供应优势 / 表面处理 / 采购快照表 / 5 步流程 / FAQ / 相关页 / `#rfq-form`） |
| `src/data/fishing-parts/{types,content,index}.ts` | 单一数据真源；可见 FAQ 与 FAQPage schema 同源 |
| `docs/2026.12.07/custom-titanium-fishing-parts-dev-plan.md` | 本文件 |

## 3. 修改文件（5 处入站 + 配置）

| 文件 | 改动 |
|---|---|
| `src/config/site.ts` | Solutions 下拉新增 `Custom Titanium Fishing Parts`（5-inbound #1） |
| `src/components/Footer.astro` | Quick Links 新增 EN-only 条目（5-inbound #2） |
| `src/data/parts.ts` | `PARTS_LANDING.categories` 新增分类卡 + `relatedEntities` 新增条目（5-inbound #3） |
| `data/keywords/main-db.json` | 新增 5 条 `status: mapped` 关键词（5-inbound #4） |
| `astro.config.mjs` | `keywordMap` 新增 5 个短语（5-inbound #5） |
| `src/pages/parts/index.astro` | ItemList 新增条目，`itemCount` 由 `+2` 改为 `+3` |
| `src/config/route-availability.mjs` | `EN_ONLY_PREFIXES` 新增 `/parts/custom-titanium-fishing-parts/` |
| `src/lib/schema.ts` | `NAV_LABEL_MAP` 新增面包屑标签 |

`public/submit-rfq.php` **无需修改**：已支持 `business_type` / `part_category` / `return_to`（RC 垂直页已落地），本页仅在前端提供渔具类目选项。

## 4. Schema

`pageType="service-detail"` → `Service`（含页级 `hasOfferCatalog` 4 条能力线）+ `FAQPage`（6 题）+ `BreadcrumbList`。
**不输出 Product / Offer**（B2B 按图生产，规避 GSC Merchant Listings）。
可见 FAQ 手风琴与 `FAQPage` 均渲染自 `FISHING_FAQS`，逐字一致为构造性保证。

## 5. 内容合规边界

- 牌号仅用国际牌号：Grade 5 Ti-6Al-4V（UNS R56400）、Grade 2（UNS R50400）、Grade 9 Ti-3Al-2.5V（UNS R56320）、Grade 23 ELI（UNS R56401）；标准引用 ASTM B348 / ASTM B265 / AMS 4928 / EN 10204 3.1 / AS9102。**不使用 TC4 / TA2 等国内牌号名。**
- 产能口径沿用站点既有值 **35+ CNC 加工中心**（规格稿中的 120+ 未核验 → 不采用）。
- 公差沿用站点既有 CNC 钛件口径 **±0.005 mm 至 ±0.05 mm**（CMM 验证）。
- 交期 / MOQ / 样品政策全部抄自 `src/data/parts.ts` `procurementSnapshot`，未新增任何数字。
- 无零售定价 / 无 Buy Now / 无库存 SKU 语；无未核验外链；无摩擦系数、扭矩 K 系数等未验证数据。
- 图片全部复用 `public/` 中已存在的真实文件；2×2 矩阵下方显式声明「代表性机加工钛件照片，渔具专属摄影待批准」。

## 6. 门禁

| Gate | 命令 | 期望 |
|---|---|---|
| G1 | `node scripts/check-undefined-slugs.mjs` | 0 issue |
| G2 | `npx astro build`（后台 `Start-Process`） | `[build] Complete!` |
| G3 | `dist/parts/custom-titanium-fishing-parts/index.html` 校验 | Service + FAQPage(6) + BreadcrumbList；Product=0 / Offer=0 |
| G4 | `node scripts/check-keyword-map.mjs` | 0 broken（keywordMap + main-db 两路） |
| G5 | `node scripts/check-system-belonging.mjs --ci` | 无跨 system 串改 |
| G6 | `git status --short` | 无临时文件 / 日志残留 |

## 7. 待人工批准项

- 渔具专属摄影（4 张产品图 + Hero 图）尚未生成；当前复用既有真实图片，替换路径已集中在 `src/data/fishing-parts/content.ts`。
- 部署（FTP）不在 Cline 范围；本轮仅完成代码 + 构建 + 校验。
