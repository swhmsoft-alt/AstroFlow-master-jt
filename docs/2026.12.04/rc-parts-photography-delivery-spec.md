# RC Parts Photography Delivery — Drop-In Specification

Target page: `/parts/custom-titanium-rc-parts/`
Plan document: `docs/2026.12.04/custom-titanium-rc-parts-image-replacement-plan.md`

Drop the finished photography into **this directory** using the exact filenames
below. Nothing else has to be edited — once the files are present, the page
paths and `alt` text are switched over in a single pass.

---

## Required files (6)

| # | Filename | Slot | Dimensions | Aspect | Content requirement |
|---|---|---|---|---|---|
| 1 | `hero-rc-titanium-parts.webp` | Hero background | 1600×900 | 16:9 | Grade 5 titanium RC hardware as an **OEM batch** — grouped fasteners plus machined CNC components, shallow depth of field. Must read as "production batch for a brand", not "retail single product". |
| 2 | `rc-titanium-screw-kit-bom.webp` | Capability card 01 | 1200×900 | 4:3 | A **chassis screw kit** laid out by chassis position — visible size differences between M3 / M4 / M5 hardware. Top-down or high three-quarter view. |
| 3 | `cnc-titanium-turnbuckle-swiss-turning.webp` | Capability card 02 | 1200×900 | 4:3 | CNC-machined titanium **turnbuckles / linkage rods** — left-hand and right-hand threaded ends must be visible. Either in the lathe or as finished parts. |
| 4 | `titanium-rc-drivetrain-hardware.webp` | Capability card 03 | 1200×900 | 4:3 | RC **drivetrain and suspension hardware** — driveshafts, shock shafts, hex hubs, pivot balls, compactly grouped. |
| 5 | `fpv-drone-titanium-standoffs.webp` | Capability card 04 | 1200×900 | 4:3 | **FPV drone** titanium hardware — M2 / M3 standoffs and frame screws, in an FPV frame context. |
| 6 | `rc-titanium-og-image.webp` | OG / social card | 1200×630 | 1.91:1 | Same theme as #1 but composed for a wide social crop. |

### Optional (batch R2 — only if these sections get imagery)

| Filename | Slot | Dimensions | Content |
|---|---|---|---|
| `private-label-rc-titanium-packaging.webp` | Workflow step 04 | 1200×900 | Retail-ready packaging: header card, blister card, labelled bags with titanium parts. **Packaging surfaces must be blank — no brand names, no printed text.** |
| `as9100d-inspection-titanium-rc-parts.webp` | Quality section | 1200×900 | Dimensional inspection scene — CMM probe, optical comparator, or gauged titanium RC parts. |

---

## Hard requirements for every file

| Requirement | Reason |
|---|---|
| **No watermark, no corner logo, no lettering** | The three images currently in place were rejected for exactly this: two carry a third-party "豆包AI生成" watermark and one carries a "BOZE CNC-Ti" corner logo. |
| No readable text, no nameplates, no brand marks | Avoid implying a customer brand; also keeps the images reusable across locales. |
| Titanium must read as titanium | Silvery-grey metallic, no yellow zinc-plating or rust tint. |
| Entire assembly fully visible, generous margin | The card container is `aspect-[4/3]` with `object-cover` — a tight crop will be cut off. |
| WebP, quality ~82 | Matches the rest of the site. |
| No people | Product-page convention. |

## Alt text (applied by the swap script)

Only the four capability cards render an `<img>` with an `alt` attribute.
The hero is a CSS `background-image` (decorative, no alt) and the OG image is
emitted as `<meta property="og:image">` with no `og:image:alt` in
`BaseLayout.astro` — so neither of those two carries alt text.

| File | Slot | Alt text |
|---|---|---|
| `rc-titanium-screw-kit-bom.webp` | Card 01 | `Grade 5 titanium RC screw kit organized by chassis location` |
| `cnc-titanium-turnbuckle-swiss-turning.webp` | Card 02 | `CNC titanium turnbuckles for RC steering linkage` |
| `titanium-rc-drivetrain-hardware.webp` | Card 03 | `Titanium RC drivetrain and suspension hardware set` |
| `fpv-drone-titanium-standoffs.webp` | Card 04 | `FPV drone titanium frame screws and standoffs` |
| `hero-rc-titanium-parts.webp` | Hero | *(none — decorative CSS background)* |
| `rc-titanium-og-image.webp` | OG | *(none — `og:image` has no alt in BaseLayout)* |

---

## Apply the swap

Two scripts, in this order. Both are zero-cost and generate nothing.

```powershell
# 1. Confirm the assets are present with the correct pixel dimensions
node scripts/check-rc-parts-images.mjs

# 2. Swap the paths + alt text (gated: refuses to run if assets are missing)
node scripts/swap-rc-parts-images.mjs --apply
```

`swap-rc-parts-images.mjs` is idempotent and exact-match: it refuses to write
unless each old string is found exactly once, so it can never silently
half-apply. `node scripts/swap-rc-parts-images.mjs --verify` reports the
replacement plan without writing anything and without requiring the assets.

After the swap: `npx astro build`, then inspect
`dist/parts/custom-titanium-rc-parts/index.html` for the four `<img>` tags and
the `og:image` meta.

---

## Verify before handing over

```powershell
node scripts/check-rc-parts-images.mjs
```

The script checks that every required file exists, that its real pixel
dimensions match this specification, and that the page still points at the
current (pre-swap) assets. It exits non-zero while anything is missing, and
prints the exact remaining work. It costs nothing and generates nothing.