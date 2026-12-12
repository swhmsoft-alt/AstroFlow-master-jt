# Image Catalog Diagnostic Report

**Generated**: 2026-12-10T12:50:41.836Z
**Catalog**: `src\content\image-catalog.json` v1.0.0

## Summary

| Bucket | Count |
| --- | --- |
| Catalog entries | 29 |
| Unique catalogIds referenced from pages | 29 |
| Page references total | 29 |
| Orphan catalog entries (in catalog, no page ref) | 0 |
| Dangling page refs (refers to non-existent id) | 0 |
| Legacy `imageSrc` / `imageAlt` on ImageTextSplit | 46 |
| Catalog entries with missing file on disk | 31 |

## Catalog State Breakdown

| ID | Page | webp | png | svg | State |
| --- | --- | --- | --- | --- | --- |
| `titanium-cnc-machining-services.hub` | /titanium-cnc-machining-services/ | ✅ 174514B | ✅ 4176903B | ❌ | partial |
| `titanium-cnc-machining-services.3-5-axis-cnc-machining` | /titanium-cnc-machining-services/3-5-axis-cnc-machining/ | ✅ 227946B | ✅ 4752628B | ❌ | partial |
| `titanium-cnc-machining-services.cnc-milling-turning` | /titanium-cnc-machining-services/cnc-milling-turning/ | ✅ 168344B | ✅ 3883730B | ❌ | partial |
| `titanium-cnc-machining-services.wire-edm-machining` | /titanium-cnc-machining-services/wire-edm-machining/ | ✅ 244266B | ✅ 4675155B | ❌ | partial |
| `titanium-cnc-machining-services.custom-industrial-components` | /titanium-cnc-machining-services/custom-industrial-components/ | ✅ 519132B | ✅ 5818384B | ❌ | partial |
| `titanium-additive-manufacturing.hub` | /titanium-additive-manufacturing/ | ✅ 340654B | ✅ 5046570B | ❌ | partial |
| `titanium-additive-manufacturing.3d-printing-slm` | /titanium-additive-manufacturing/3d-printing-slm/ | ✅ 319802B | ✅ 4828156B | ❌ | partial |
| `titanium-additive-manufacturing.rapid-prototyping` | /titanium-additive-manufacturing/rapid-prototyping/ | ✅ 243416B | ✅ 4372398B | ❌ | partial |
| `titanium-additive-manufacturing.low-volume-production` | /titanium-additive-manufacturing/low-volume-production/ | ✅ 625500B | ✅ 6173935B | ❌ | partial |
| `titanium-fabrication-services.hub` | /titanium-fabrication-services/ | ✅ 265884B | ✅ 4748917B | ❌ | partial |
| `titanium-fabrication-services.laser-cutting` | /titanium-fabrication-services/laser-cutting/ | ✅ 131160B | ✅ 3836907B | ❌ | partial |
| `titanium-fabrication-services.waterjet-cutting` | /titanium-fabrication-services/waterjet-cutting/ | ✅ 237172B | ✅ 3119362B | ❌ | partial |
| `titanium-fabrication-services.titanium-welding-assembly` | /titanium-fabrication-services/titanium-welding-assembly/ | ✅ 174542B | ✅ 4333869B | ❌ | partial |
| `titanium-forming-heavy-manufacturing.hub` | /titanium-forming-heavy-manufacturing/ | ✅ 280072B | ✅ 4742636B | ❌ | partial |
| `titanium-forming-heavy-manufacturing.titanium-forging` | /titanium-forming-heavy-manufacturing/titanium-forging/ | ✅ 339212B | ✅ 4930257B | ❌ | partial |
| `titanium-forming-heavy-manufacturing.titanium-extrusion` | /titanium-forming-heavy-manufacturing/titanium-extrusion/ | ✅ 332866B | ✅ 5067231B | ❌ | partial |
| `titanium-forming-heavy-manufacturing.raw-material-preparation-sizing` | /titanium-forming-heavy-manufacturing/raw-material-preparation-sizing/ | ❌ | ❌ | ❌ | placeholder |
| `titanium-surface-treatment.hub` | /titanium-surface-treatment/ | ✅ 496548B | ✅ 6249352B | ❌ | partial |
| `titanium-surface-treatment.anodizing` | /titanium-surface-treatment/anodizing/ | ✅ 367888B | ✅ 5494443B | ❌ | partial |
| `titanium-surface-treatment.chemical-passivation` | /titanium-surface-treatment/chemical-passivation/ | ✅ 158788B | ✅ 4134076B | ❌ | partial |
| `titanium-surface-treatment.polishing-sandblasting` | /titanium-surface-treatment/polishing-sandblasting/ | ✅ 363988B | ✅ 5388022B | ❌ | partial |
| `branded-custom-packaging-services.hub` | /branded-custom-packaging-services/ | ✅ 665966B | ✅ 6208445B | ❌ | partial |
| `laser-marking-custom-logo.hub` | /laser-marking-custom-logo/ | ✅ 178234B | ✅ 4181293B | ❌ | partial |
| `luxury-hardware-and-displays.boutique-fixture-connectors` | /industries/luxury-hardware-and-displays/ | ✅ 96126B | ✅ 2214336B | ❌ | partial |
| `luxury-hardware-and-displays.fashion-leather-hardware` | /industries/luxury-hardware-and-displays/ | ✅ 156722B | ✅ 2531046B | ❌ | partial |
| `yacht.below-waterline-fittings` | /industries/yacht/ | ✅ 519132B | ✅ 5818384B | ❌ | partial |
| `yacht.seawater-pump-impeller` | /industries/yacht/ | ✅ 227946B | ✅ 4752628B | ❌ | partial |
| `yacht.rigging-terminals` | /industries/yacht/ | ✅ 168344B | ✅ 3883730B | ❌ | partial |
| `luxury-hardware-and-displays.type-ii-anodizing` | /industries/luxury-hardware-and-displays/ | ✅ 197804B | ✅ 2485847B | ❌ | partial |

## ❌ Files Missing on Disk

These entries in `image-catalog.json` reference files that do not exist.  Marketing should drop the asset at the listed path before the next build.

- `/images/hubs/titanium-cnc-machining-services/hub.svg`  (catalog `titanium-cnc-machining-services.hub`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-cnc-machining-services/3-5-axis-cnc-machining.svg`  (catalog `titanium-cnc-machining-services.3-5-axis-cnc-machining`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-cnc-machining-services/cnc-milling-turning.svg`  (catalog `titanium-cnc-machining-services.cnc-milling-turning`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-cnc-machining-services/wire-edm-machining.svg`  (catalog `titanium-cnc-machining-services.wire-edm-machining`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-cnc-machining-services/custom-industrial-components.svg`  (catalog `titanium-cnc-machining-services.custom-industrial-components`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-additive-manufacturing/hub.svg`  (catalog `titanium-additive-manufacturing.hub`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-additive-manufacturing/3d-printing-slm.svg`  (catalog `titanium-additive-manufacturing.3d-printing-slm`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-additive-manufacturing/rapid-prototyping.svg`  (catalog `titanium-additive-manufacturing.rapid-prototyping`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-additive-manufacturing/low-volume-production.svg`  (catalog `titanium-additive-manufacturing.low-volume-production`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-fabrication-services/hub.svg`  (catalog `titanium-fabrication-services.hub`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-fabrication-services/laser-cutting.svg`  (catalog `titanium-fabrication-services.laser-cutting`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-fabrication-services/waterjet-cutting.svg`  (catalog `titanium-fabrication-services.waterjet-cutting`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-fabrication-services/titanium-welding-assembly.svg`  (catalog `titanium-fabrication-services.titanium-welding-assembly`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-forming-heavy-manufacturing/hub.svg`  (catalog `titanium-forming-heavy-manufacturing.hub`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-forming-heavy-manufacturing/titanium-forging.svg`  (catalog `titanium-forming-heavy-manufacturing.titanium-forging`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-forming-heavy-manufacturing/titanium-extrusion.svg`  (catalog `titanium-forming-heavy-manufacturing.titanium-extrusion`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-forming-heavy-manufacturing/raw-material-preparation-sizing.webp`  (catalog `titanium-forming-heavy-manufacturing.raw-material-preparation-sizing`, `webp`, status: `placeholder`)
- `/images/hubs/titanium-forming-heavy-manufacturing/raw-material-preparation-sizing.png`  (catalog `titanium-forming-heavy-manufacturing.raw-material-preparation-sizing`, `png`, status: `placeholder`)
- `/images/hubs/titanium-forming-heavy-manufacturing/raw-material-preparation-sizing.svg`  (catalog `titanium-forming-heavy-manufacturing.raw-material-preparation-sizing`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-surface-treatment/hub.svg`  (catalog `titanium-surface-treatment.hub`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-surface-treatment/anodizing.svg`  (catalog `titanium-surface-treatment.anodizing`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-surface-treatment/chemical-passivation.svg`  (catalog `titanium-surface-treatment.chemical-passivation`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-surface-treatment/polishing-sandblasting.svg`  (catalog `titanium-surface-treatment.polishing-sandblasting`, `svg`, status: `placeholder`)
- `/images/hubs/branded-custom-packaging-services/hub.svg`  (catalog `branded-custom-packaging-services.hub`, `svg`, status: `placeholder`)
- `/images/hubs/laser-marking-custom-logo/hub.svg`  (catalog `laser-marking-custom-logo.hub`, `svg`, status: `placeholder`)
- `/images/hubs/luxury-hardware-and-displays/boutique-fixture-connectors.svg`  (catalog `luxury-hardware-and-displays.boutique-fixture-connectors`, `svg`, status: `placeholder`)
- `/images/hubs/luxury-hardware-and-displays/fashion-leather-hardware.svg`  (catalog `luxury-hardware-and-displays.fashion-leather-hardware`, `svg`, status: `placeholder`)
- `/images/hubs/titanium-cnc-machining-services/custom-industrial-components.svg`  (catalog `yacht.below-waterline-fittings`, `svg`, status: `reused-cnc-machining`)
- `/images/hubs/titanium-cnc-machining-services/3-5-axis-cnc-machining.svg`  (catalog `yacht.seawater-pump-impeller`, `svg`, status: `reused-cnc-machining`)
- `/images/hubs/titanium-cnc-machining-services/cnc-milling-turning.svg`  (catalog `yacht.rigging-terminals`, `svg`, status: `reused-cnc-machining`)
- `/images/hubs/luxury-hardware-and-displays/type-ii-anodizing.svg`  (catalog `luxury-hardware-and-displays.type-ii-anodizing`, `svg`, status: `placeholder`)

## 🟡 Legacy `imageSrc` / `imageAlt` Still Present on ImageTextSplit

These should be replaced with a single `catalogId` reference.

- `src\pages\mill-products\bars-rods.astro` — imageSrc = `/images/mill-products/bar-medical-implant-blank.webp`
- `src\pages\mill-products\bars-rods.astro` — imageSrc = `/images/mill-products/bar-aerospace-fastener-rod.webp`
- `src\pages\mill-products\bars-rods.astro` — imageAlt = `Titanium Grade 23 ELI bar stock for medical implant and surgical instrument manufacturing`
- `src\pages\mill-products\bars-rods.astro` — imageAlt = `Titanium Grade 5 Ti-6Al-4V bar for aerospace fastener and structural component machining`
- `src\pages\mill-products\dental-titanium-disc.astro` — imageSrc = `/images/products/titanium-dental-disc-98mm-02.webp`
- `src\pages\mill-products\dental-titanium-disc.astro` — imageAlt = `Single Ø98 mm titanium dental CAD/CAM disc blank with polished rim and machined face`
- `src\pages\mill-products\foil-coils.astro` — imageSrc = `/images/mill-products/foil-coil-strip-slitting.webp`
- `src\pages\mill-products\foil-coils.astro` — imageSrc = `/images/mill-products/foil-rolling-mill-coil.webp`
- `src\pages\mill-products\foil-coils.astro` — imageAlt = `Titanium foil coil ready for slitting, annealing, and surface conditioning`
- `src\pages\mill-products\foil-coils.astro` — imageAlt = `Titanium aerospace honeycomb and battery-foil coil on rolling mill`
- `src\pages\mill-products\ingot.astro` — imageSrc = `/images/mill-products/ingot-vacuum-remelt.webp`
- `src\pages\mill-products\ingot.astro` — imageSrc = `/images/mill-products/ingot-heat-marking.webp`
- `src\pages\mill-products\ingot.astro` — imageAlt = `Titanium ingot cast under vacuum arc remelting with heat-number marking`
- `src\pages\mill-products\ingot.astro` — imageAlt = `Titanium ingot heat marking and identification for mill traceability`
- `src\pages\mill-products\mesh.astro` — imageSrc = `/images/mill-products/mesh-electrochemical-electrode.webp`
- `src\pages\mill-products\mesh.astro` — imageSrc = `/images/mill-products/mesh-filtration-disc.webp`
- `src\pages\mill-products\mesh.astro` — imageAlt = `Titanium woven mesh installed as electrode substrate in chlor-alkali membrane cell`
- `src\pages\mill-products\mesh.astro` — imageAlt = `Titanium woven filtration mesh disc and roll for liquid and gas filtration`
- `src\pages\mill-products\plates-sheets.astro` — imageSrc = `/uploads/titanium-cnc-machining-manufacturing-facility.jpg`
- `src\pages\mill-products\plates-sheets.astro` — imageSrc = `/images/mill-products/plate-pressure-hull.webp`
- `src\pages\mill-products\plates-sheets.astro` — imageAlt = `Titanium plate and sheet stock in a precision rolling and processing facility`
- `src\pages\mill-products\plates-sheets.astro` — imageAlt = `Hot-rolled titanium plate for pressure vessels and chemical processing equipment`
- `src\pages\mill-products\tubes-pipes.astro` — imageSrc = `/images/mill-products/tube-heat-exchanger-bundle.webp`
- `src\pages\mill-products\tubes-pipes.astro` — imageSrc = `/images/mill-products/pipe-desalination-process.webp`
- `src\pages\mill-products\tubes-pipes.astro` — imageAlt = `Titanium Grade 2 seamless and welded tubes for shell-and-tube heat exchangers and condensers`
- `src\pages\mill-products\tubes-pipes.astro` — imageAlt = `Titanium Grade 12 process pipe for MSF desalination and hot brine service`
- `src\pages\mill-products\wire.astro` — imageSrc = `/images/mill-products/wire-welding-spool.webp`
- `src\pages\mill-products\wire.astro` — imageSrc = `/images/mill-products/wire-medical-spool.webp`
- `src\pages\mill-products\wire.astro` — imageAlt = `Titanium welding wire on spool for TIG and plasma-arc welding`
- `src\pages\mill-products\wire.astro` — imageAlt = `Titanium Grade 23 medical wire vacuum-packed for surgical forming`
- `src\pages\standard-parts\fasteners.astro` — imageSrc = `/images/products/titanium-socket-head-cap-screw-iso-4762.webp`
- `src\pages\standard-parts\fasteners.astro` — imageSrc = `/images/products/titanium-hex-nut-iso-4032.webp`
- `src\pages\standard-parts\fasteners.astro` — imageAlt = `Titanium Grade 5 socket head cap screws DIN 912 in M6 M8 M10 sizes with anodized finish`
- `src\pages\standard-parts\fasteners.astro` — imageAlt = `Titanium Grade 5 hex nut DIN 934 and flange nut DIN 6923 with anti-seize coating`
- `src\pages\standard-parts\flanges.astro` — imageSrc = `/images/products/titanium-weld-neck-flange.svg`
- `src\pages\standard-parts\flanges.astro` — imageSrc = `/images/products/titanium-blind-lap-joint-flange.svg`
- `src\pages\standard-parts\flanges.astro` — imageAlt = `Titanium Grade 2 weld-neck flange, Class 150, NPS 6 inch with raised face and bolt holes`
- `src\pages\standard-parts\flanges.astro` — imageAlt = `Titanium Grade 7 blind flange and Grade 2 lap-joint flange stack for chemical service`
- `src\pages\standard-parts\machined-components.astro` — imageSrc = `/images/products/titanium-manifold-block.svg`
- `src\pages\standard-parts\machined-components.astro` — imageSrc = `/images/products/titanium-bracket-housing.svg`
- `src\pages\standard-parts\machined-components.astro` — imageAlt = `Titanium Grade 2 manifold block with multiple fluid ports and bolt-hole pattern`
- `src\pages\standard-parts\machined-components.astro` — imageAlt = `Titanium Grade 5 structural bracket and sensor housing for aerospace application`
- `src\pages\standard-parts\pipe-fittings.astro` — imageSrc = `/images/products/titanium-elbow-reducer.svg`
- `src\pages\standard-parts\pipe-fittings.astro` — imageSrc = `/images/products/titanium-tee-stub-end.svg`
- `src\pages\standard-parts\pipe-fittings.astro` — imageAlt = `Titanium Grade 2 butt-weld 90 degree long-radius elbow and concentric reducer`
- `src\pages\standard-parts\pipe-fittings.astro` — imageAlt = `Titanium equal tee, reducing tee, and lap-joint stub end for chemical and seawater piping`

