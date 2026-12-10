
## Fix list (file -> change)
### F1 `src/lib/schema.ts` buildBrands()
- Remove `parentBrand` spread from BRAND_BOZE_CNC_TI_ID node (not a schema.org property).
- Preserve brand->brand parent link in the business KG only (data/entities/entity-registry.json).

### F2 `src/lib/schema.ts` buildWebSite()
- Add `about: { '@id': MANUFACTURING_CENTER_ID }` (WebSite.about -> Manufacturing Center).
- publisher stays ORG_ID (unchanged).

### F4 `src/lib/schema.ts` buildBrands()
- `#brand-boze-cnc-ti` must never be typed Organization. Keep `Brand` only.
- Legal entity keeps `Corporation` (subtype of Organization) - do NOT mechanically swap.
- Manufacturing Center stays `Organization` (required for parentOrganization).
- Page-level blocks that referenced the brand must not re-type it (see D8 files).

### F5 invalid types -> valid schema.org types, business semantics preserved
- `Manufacturer` -> `Organization` (eco-iteration MC node)
- `ManufacturingService` -> `Service` (eco-iteration)
- `ManufacturingPlant` -> `Organization` (5-axis / as9100 / manufacturer / rfq /
  titanium-machining / capabilities compliance|lead-time|logistics|supplier-evaluation)
- Those page-level nodes carry @id https://www.bozemetal.com/#organization; `Organization`
  is compatible with that node's canonical `Corporation` (subtype), so no @type conflict.

### D9 `src/lib/schema.ts` buildImageObject()
- encodingFormat 'image/png' -> 'image/webp' (postbuild converts rasters to webp;
  dist/uploads/boze-cnc-ti-ico-512.png MISSING, .webp EXISTS 34.4KB)
- align url/contentUrl to the .webp asset actually served.

### D8 `src/components/materials/StandardStructuredData.astro` + `GradeStructuredData.astro`
- breadcrumb item URLs -> https://cnc.bozemetal.com (current site), not www.bozemetal.com
- author/publisher must NOT type the brand @id as Organization (F4).

### D10 `src/i18n/translations/en.json:6761` + `src/content/blog/ti-6al-4v-grade-5-titanium-guide.md:54`
- 2008 -> 2011.

### D11 `src/lib/schema.ts` buildOrganization() / buildBrands() / buildImageObject()
- Legal entity must not claim the CNC Ti icon as its own corporate image/logo.
  Minimal: move the icon reference onto the BOZE CNC Ti Brand node; legal entity keeps
  only what it genuinely owns. Do NOT invent a corporate logo asset.

## Validation gates
- V1 build (background Start-Process) -> [build] Complete!
- V2 dist scan: 0 non-schema.org types, 0 conflicting @type per @id, breadcrumb domain = cnc
- V3 schema.org type sanity vs schema-dts
- V4 core @id / name / publisher unchanged (diff check)
- V5 git status --short clean of temp files

# Schema Audit Remediation Plan — Minimal Necessary Fix (2026-12-10)

Approved scope: F1, F2, F4, F5, D9, D8 + new D10, D11.
Deferred (NOT in scope): F3 full-site duplicate @id sweep, D12, D1.
System: three-path (schema/entity relations) + minimal copy alignment for D10.

## Hard guards (must not violate)
- 4 core @id constants unchanged: ORG_ID / BRAND_BOZE_CNC_TI_ID / WEBSITE_ID / LOGO_ID
- MANUFACTURING_CENTER_ID unchanged; no new legal entity; no new Organization on cnc namespace
- www.bozemetal.com namespace entities not modified
- WebSite.name / publisher / BOZE CNC Ti Brand name unchanged
- Manufacturing Center NOT made provider of products/services
- No unrelated refactor

## Evidence checks (done BEFORE implementation)
### D10 founding year — EVIDENCE FOUND -> 2011 is authoritative
- schema.ts:263 foundingDate '2011' cites en.json about.story.paragraph1
- en.json:45 about.story.paragraph1 = "Founded in 2011 ... Titanium Valley (Baoji, China)"
- src/components/home/BrandAbout.astro:38 = "Founded in 2011 in Baoji's Titanium Valley"
- en.json:7128,7850,8032,8250 = "since 2011" / "Since 2011"
- src/components/services/ServicesPainAndValue.astro:78 = 'since 2011'
- src/pages/titanium-cnc-machining-services.astro:226,242 = founded 2011 / since 2011
- src/pages/parts/titanium-pem-electrolyzer-parts/index.astro:716 = since 2011
- src/pages/titanium-cnc-machining-services/3-5-axis-cnc-machining.astro:34 foundingDate '2011'
- memory-bank/progress.md:226-227 = "since 2011" evidence-matched value
- memory-bank/progress.md:251 = schema.ts '2011' IS the authority; "since 2008" is legacy copy
=> D10: align the 2 stale "2008" spots to 2011:
  1. src/i18n/translations/en.json:6761 (cncbuyermatrix.framework.footnote)
  2. src/content/blog/ti-6al-4v-grade-5-titanium-guide.md:54
  (memory-bank/*.md mentions are process notes, not page copy - leave.)

### D11 legal-entity logo — NO corporate logo asset exists
- public/uploads has NO boze-metal corporate logo; only:
  boze-cnc-ti-ico.png/.webp (39x38), boze-cnc-ti-ico-512.png/.webp (2048x2048 CNC Ti icon),
  boze-tmc-og-en.png/.webp (OG brand image)
- src/components/Header.astro:203-204 renders /uploads/boze-cnc-ti-ico.png with
  alt 'Boze Titanium Manufacturing Center' => site header already uses the CNC Ti icon as site mark
- No business license / registration asset under public/uploads (only cert-*.webp)
=> D11: DO NOT fabricate a logo. Attach the icon to the entity it actually depicts
   (BOZE CNC Ti Brand) and stop the legal entity from misclaiming it.

## EXECUTION RESULT (2026-12-10) — 已落地，全门禁通过

| Fix | 状态 | 落点 |
|---|---|---|
| F1 | ✅ | `schema.ts buildBrands()` 移除 `parentBrand`；`docs/schema-audit/page-schema-inventory.md` 改为「业务 KG 关系」口径 |
| F2 | ✅ | `schema.ts buildWebSite()` 补 `about → #manufacturing-center` |
| F4 | ✅ | `#brand-boze-cnc-ti` 单一 `Brand`；两个 materials 组件 author/publisher → `{ '@id': '#organization' }`（406 页冲突清零） |
| F5 | ✅ | `ManufacturingPlant`×9 / `Manufacturer`×1 / `ManufacturingService`×1 全部替换为 schema.org 合法类型（11 处） |
| D8 | ✅ | 两个 materials 组件面包屑 + publisher 域名 → `cnc.bozemetal.com`；OG 图 → `.webp` |
| D9 | ✅ | `buildImageObject()` `encodingFormat` → `image/webp`，url/contentUrl 对齐实际服务资产 |
| D10 | ✅ | 2008 → 2011：`en.json` ×2、blog ×1、workflow EEAT 锚点 ×3 |
| D11 | ✅ | 法律实体不再冒认 CNC Ti 图标；图标归位到 BOZE CNC Ti 品牌节点，未伪造资产 |
| F3 / D12 / D1 | ⏸ | 按计划 deferred |

**门禁实测**：tsc 0 error · build 2391 页 · `check-schema-references` 0 悬空（8060 @id）·
`check-no-product-schema` 0 Product · `check-mill-products-schema` 9 页通过 ·
`check-undefined-slugs` 0 · `check-keyword-map` 0 broken · `check-system-belonging --ci` 0 串改 ·
dist 自扫：非法类型 0 / 同 @id 多 @type 0 / 残留 2008 0。

**硬约束**：4 个核心 `@id` 常量未改 · `MANUFACTURING_CENTER_ID` 未改 · WebSite.name / publisher /
BOZE CNC Ti Brand name 未改 · 未造 URL · 未造 logo · 无无关重构。

**未做**：commit / push / deploy（需用户授权）。
