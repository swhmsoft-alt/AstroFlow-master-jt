# Dead Link Report (Spider-style BFS)

**Generated**: 2026-12-14T09:57:08.706Z

## Summary

| Metric | Count |
|---|---|
| Sitemap routes | 2380 |
| HTML files in dist | 2480 |
| Internal refs crawled | 374408 |
| Unique targets | 2495 |
| Valid (in sitemap) | 2346 |
| Via 301 redirect | 1 |
| System/excluded | 2 |
| **DEAD total** | **146** |
|   └─ <a> user-visible only | 145 |
|   └─ <link> SEO/hreflang only | 1 |
|   └─ both | 0 |

**Injection source stats** (where dead hrefs come from):
  - `astro.config.mjs` keywordMap: 569 entries
  - `data/keywords/main-db.json` (status='mapped'): 529 entries
  - `src/` hardcoded: 307 uniques (most likely all valid)

## Severity Legend

  - 🔴 **anchor** = referenced by user-visible `<a>` tag (clicks land on 404)
  - 🟡 **meta** = referenced only by `<link rel="alternate" hreflang>` (SEO signal)
  - 🔴🟡 **both** = both types

## How to fix

For each dead link, find where it's injected:
  - If it shows in `**Injection sources**` below → edit `astro.config.mjs` keywordMap or `data/keywords/main-db.json`
  - If it shows in `**Source files**` below → edit the .astro/.md file at the given line
  - Otherwise → add a 301 redirect in `astro.config.mjs` `redirects:` block

## 🔴 <a> User-visible Dead Links (145)

### ❌ `/materials/mil-std-810h/` — 136 ref(s)

**Anchor (user-visible) refs: 136**

- `/products/product-entities/titanium-acetabular-cup`
- `/products/product-entities/titanium-acoustic-waveguide-extension`
- `/products/product-entities/titanium-action-camera-lens-bezel`
- `/products/product-entities/titanium-anode-basket-hook`
- `/products/product-entities/titanium-anti-roll-bar-droplink`
- _...and 131 more_

**Source files**: _No src/ reference found — link is injected at build time_

**Slug occurrences in src/** (potential dynamic-injection source, 1):

- `src/components/products/SpecificationTable.astro:32`
    `'MIL-STD-810H': 'mil-std-810h',`

---

### ❌ `/de/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 122 ref(s)

**Anchor (user-visible) refs: 122**

- `/de/about`
- `/de/blog/3d-koordinatenmesstechnik-titan-zeiss-scanning-tastkopf`
- `/de/blog/additive-fertigung-vs-laserschweissen-laserschneiden-titan`
- `/de/blog/aerospace-titanium-full-process-supply`
- `/de/blog/cnc-praezisionszerspanung-titan-frasen-drehen-schleifen`
- _...and 117 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/de/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 122 ref(s)

**Anchor (user-visible) refs: 122**

- `/de/about`
- `/de/blog/3d-koordinatenmesstechnik-titan-zeiss-scanning-tastkopf`
- `/de/blog/additive-fertigung-vs-laserschweissen-laserschneiden-titan`
- `/de/blog/aerospace-titanium-full-process-supply`
- `/de/blog/cnc-praezisionszerspanung-titan-frasen-drehen-schleifen`
- _...and 117 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/de/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 122 ref(s)

**Anchor (user-visible) refs: 122**

- `/de/about`
- `/de/blog/3d-koordinatenmesstechnik-titan-zeiss-scanning-tastkopf`
- `/de/blog/additive-fertigung-vs-laserschweissen-laserschneiden-titan`
- `/de/blog/aerospace-titanium-full-process-supply`
- `/de/blog/cnc-praezisionszerspanung-titan-frasen-drehen-schleifen`
- _...and 117 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/es/about`
- `/es/blog/aerospace-titanium-full-process-supply`
- `/es/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/es/blog`
- `/es/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/es/about`
- `/es/blog/aerospace-titanium-full-process-supply`
- `/es/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/es/blog`
- `/es/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/es/about`
- `/es/blog/aerospace-titanium-full-process-supply`
- `/es/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/es/blog`
- `/es/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/fr/about`
- `/fr/blog/aerospace-titanium-full-process-supply`
- `/fr/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/fr/blog`
- `/fr/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/fr/about`
- `/fr/blog/aerospace-titanium-full-process-supply`
- `/fr/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/fr/blog`
- `/fr/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/fr/about`
- `/fr/blog/aerospace-titanium-full-process-supply`
- `/fr/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/fr/blog`
- `/fr/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/it/about`
- `/it/blog/aerospace-titanium-full-process-supply`
- `/it/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/it/blog`
- `/it/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/it/about`
- `/it/blog/aerospace-titanium-full-process-supply`
- `/it/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/it/blog`
- `/it/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/it/about`
- `/it/blog/aerospace-titanium-full-process-supply`
- `/it/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/it/blog`
- `/it/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/ja/about`
- `/ja/blog/aerospace-titanium-full-process-supply`
- `/ja/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/ja/blog`
- `/ja/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/ja/about`
- `/ja/blog/aerospace-titanium-full-process-supply`
- `/ja/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/ja/blog`
- `/ja/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/ja/about`
- `/ja/blog/aerospace-titanium-full-process-supply`
- `/ja/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/ja/blog`
- `/ja/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/ko/about`
- `/ko/blog/aerospace-titanium-full-process-supply`
- `/ko/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/ko/blog`
- `/ko/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/ko/about`
- `/ko/blog/aerospace-titanium-full-process-supply`
- `/ko/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/ko/blog`
- `/ko/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/ko/about`
- `/ko/blog/aerospace-titanium-full-process-supply`
- `/ko/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/ko/blog`
- `/ko/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/nl/about`
- `/nl/blog/aerospace-titanium-full-process-supply`
- `/nl/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/nl/blog`
- `/nl/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/nl/about`
- `/nl/blog/aerospace-titanium-full-process-supply`
- `/nl/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/nl/blog`
- `/nl/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/nl/about`
- `/nl/blog/aerospace-titanium-full-process-supply`
- `/nl/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/nl/blog`
- `/nl/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/pl/about`
- `/pl/blog/aerospace-titanium-full-process-supply`
- `/pl/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/pl/blog`
- `/pl/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/pl/about`
- `/pl/blog/aerospace-titanium-full-process-supply`
- `/pl/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/pl/blog`
- `/pl/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/pl/about`
- `/pl/blog/aerospace-titanium-full-process-supply`
- `/pl/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/pl/blog`
- `/pl/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/pt/about`
- `/pt/blog/aerospace-titanium-full-process-supply`
- `/pt/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/pt/blog`
- `/pt/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/pt/about`
- `/pt/blog/aerospace-titanium-full-process-supply`
- `/pt/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/pt/blog`
- `/pt/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 114 ref(s)

**Anchor (user-visible) refs: 114**

- `/pt/about`
- `/pt/blog/aerospace-titanium-full-process-supply`
- `/pt/blog/custom-titanium-machining-contract-manufacturer-china-rfq-preparation`
- `/pt/blog`
- `/pt/blog/titanium-cnc-machining-services`
- _...and 109 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 110 ref(s)

**Anchor (user-visible) refs: 110**

- `/ar/about`
- `/ar/blog`
- `/ar/branded-custom-packaging-services`
- `/ar/capabilities/capacity`
- `/ar/capabilities/certifications`
- _...and 105 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 110 ref(s)

**Anchor (user-visible) refs: 110**

- `/ar/about`
- `/ar/blog`
- `/ar/branded-custom-packaging-services`
- `/ar/capabilities/capacity`
- `/ar/capabilities/certifications`
- _...and 105 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 110 ref(s)

**Anchor (user-visible) refs: 110**

- `/ar/about`
- `/ar/blog`
- `/ar/branded-custom-packaging-services`
- `/ar/capabilities/capacity`
- `/ar/capabilities/certifications`
- _...and 105 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/` — 110 ref(s)

**Anchor (user-visible) refs: 110**

- `/ru/about`
- `/ru/blog`
- `/ru/branded-custom-packaging-services`
- `/ru/capabilities/capacity`
- `/ru/capabilities/certifications`
- _...and 105 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/` — 110 ref(s)

**Anchor (user-visible) refs: 110**

- `/ru/about`
- `/ru/blog`
- `/ru/branded-custom-packaging-services`
- `/ru/capabilities/capacity`
- `/ru/capabilities/certifications`
- _...and 105 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/` — 110 ref(s)

**Anchor (user-visible) refs: 110**

- `/ru/about`
- `/ru/blog`
- `/ru/branded-custom-packaging-services`
- `/ru/capabilities/capacity`
- `/ru/capabilities/certifications`
- _...and 105 more_

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/materials/iso-2768/` — 82 ref(s)

**Anchor (user-visible) refs: 82**

- `/products/product-entities/titanium-acoustic-waveguide-extension`
- `/products/product-entities/titanium-action-camera-lens-bezel`
- `/products/product-entities/titanium-anti-roll-bar-droplink`
- `/products/product-entities/titanium-blind-flange-asme-b165`
- `/products/product-entities/titanium-bottom-bracket-spindle`
- _...and 77 more_

**Source files**: _No src/ reference found — link is injected at build time_

**Slug occurrences in src/** (potential dynamic-injection source, 2):

- `src/components/products/SpecificationTable.astro:27`
    `'ISO 2768-m': 'iso-2768',`
- `src/components/resources/design-engineering-data.ts:481`
    `{ id: 'iso-2768', label: 'ISO 2768', spec: 'ISO 2768-1:1989', summary: 'General tolerances for linear and angular dimensions.' },`

---

### ❌ `/materials/iso-9001/` — 62 ref(s)

**Anchor (user-visible) refs: 62**

- `/products/product-entities/titanium-3d-printed-ergonomic-mouse`
- `/products/product-entities/titanium-anode-basket-bottom-plate`
- `/products/product-entities/titanium-anode-basket-expanded-mesh`
- `/products/product-entities/titanium-anode-basket-stiffener-rib`
- `/products/product-entities/titanium-coilover-spring`
- _...and 57 more_

**Source files**: _No src/ reference found — link is injected at build time_

**Slug occurrences in src/** (potential dynamic-injection source, 10):

- `src/components/products/SpecificationTable.astro:28`
    `'ISO 9001:2015': 'iso-9001',`
- `src/components/products/SpecificationTable.astro:29`
    `'ISO 9001': 'iso-9001',`
- `src/components/resources/knowledge-data.ts:32`
    `| "astm-b348" | "astm-f136" | "ams-4928" | "iso-9001" | "eu-ped"`
- `src/components/resources/knowledge-data.ts:108`
    `"iso-9001": "ISO 9001",`
- `src/components/resources/knowledge-data.ts:175`
    `[/\bEN\s*10204\b/i, "iso-9001"],`
- `src/components/resources/knowledge-data.ts:233`
    `"astm-b348", "astm-f136", "ams-4928", "iso-9001", "eu-ped",`
- `src/data/industry-applications-data.ts:112`
    `'iso-9001',`
- `src/data/industry-applications-data.ts:132`
    `'iso-9001': 'ISO 9001:2015 — Quality Management',`
- `src/data/industry-applications-data.ts:152`
    `'iso-9001',`
- `src/data/industry-applications-data.ts:475`
    `complianceChain: ['as9100d', 'iso-9001', 'ams-4928', 'astm-b348', 'en-10204-3.1', 'astm-e1417', 'astm-e112'],`

---

### ❌ `/materials/astm-b117/` — 55 ref(s)

**Anchor (user-visible) refs: 55**

- `/products/product-entities/titanium-acetabular-cup`
- `/products/product-entities/titanium-anode-basket-hook`
- `/products/product-entities/titanium-ball-valve-stem`
- `/products/product-entities/titanium-ballistic-armor-plate`
- `/products/product-entities/titanium-bell-crank-rocker-arm`
- _...and 50 more_

**Source files**: _No src/ reference found — link is injected at build time_

**Slug occurrences in src/** (potential dynamic-injection source, 1):

- `src/components/products/SpecificationTable.astro:33`
    `'ASTM B117': 'astm-b117',`

---

### ❌ `/materials/grade-12/` — 29 ref(s)

**Anchor (user-visible) refs: 29**

- `/ar/materials/grade-12`
- `/ar/resources/titanium-grades-guide`
- `/de/materials/grade-12`
- `/de/resources/titanium-grades-guide`
- `/es/materials/grade-12`
- _...and 24 more_

**Source files** (1 occurrence):

- `src/pages/titanium-cnc-machining-services/grade-12-titanium-cnc-machining.astro:54`
    `{ name: 'Grade 12 Ti-0.3Mo-0.8Ni Material Data', desc: 'Composition, mechanical properties, and forms', href: '/materials/grade-12/' },`

**Slug occurrences in src/** (potential dynamic-injection source, 10):

- `src/pages/[lang]/[...slug].astro:314`
    `'materials/grade-12',`
- `src/components/materials/GradeRelatedComponents.astro:24`
    `'grade-12': ['grade 12', 'ti-0.3mo-0.8ni'],`
- `src/components/react/TitaniumGradeFinder.tsx:119`
    `id: 'grade-12',`
- `src/components/resources/grades-guide-data.ts:24`
    `'grade-12',`
- `src/data/industry-applications-data.ts:87`
    `'grade-12',`
- `src/data/industry-applications-data.ts:95`
    `'grade-12': 'Grade 12 (Ti-0.3Mo-0.8Ni) — Subsea / Chemical',`
- `src/data/industry-applications-data.ts:103`
    `'grade-12',`
- `src/data/titanium-grades.ts:1919`
    `"grade-12": {`
- `src/data/titanium-grades.ts:1920`
    `key: "grade-12",`
- `src/types/industry-application.ts:43`
    `| 'grade-12'`

---

### ❌ `/materials/grade-7/` — 24 ref(s)

**Anchor (user-visible) refs: 24**

- `/ar/materials/grade-7`
- `/ar/resources/titanium-grades-guide`
- `/de/materials/grade-7`
- `/de/resources/titanium-grades-guide`
- `/es/materials/grade-7`
- _...and 19 more_

**Source files** (1 occurrence):

- `src/pages/titanium-cnc-machining-services/grade-7-titanium-cnc-machining.astro:53`
    `{ name: 'Grade 7 Ti-0.2Pd Material Data', desc: 'Composition, mechanical properties, and forms', href: '/materials/grade-7/' },`

**Slug occurrences in src/** (potential dynamic-injection source, 10):

- `src/pages/[lang]/[...slug].astro:312`
    `'materials/grade-7',`
- `src/components/materials/GradeRelatedComponents.astro:22`
    `'grade-7': ['grade 7', 'ti-0.15pd'],`
- `src/components/react/TitaniumGradeFinder.tsx:91`
    `id: 'grade-7',`
- `src/components/resources/grades-guide-data.ts:23`
    `'grade-7',`
- `src/data/industry-applications-data.ts:86`
    `'grade-7',`
- `src/data/industry-applications-data.ts:94`
    `'grade-7': 'Grade 7 (Ti-0.2Pd) — Corrosion-Resistant',`
- `src/data/industry-applications-data.ts:102`
    `'grade-7',`
- `src/data/industry-applications-data.ts:595`
    `grade: 'grade-7',`
- `src/data/industry-applications-data.ts:634`
    `grade: 'grade-7',`
- `src/data/industry-applications-data.ts:715`
    `grade: 'grade-7',`

---

### ❌ `/contact/` — 24 ref(s)

**Anchor (user-visible) refs: 24**

- `/ar/resources/design-engineering-guide`
- `/ar/resources/titanium-grades-guide`
- `/de/resources/design-engineering-guide`
- `/de/resources/titanium-grades-guide`
- `/es/resources/design-engineering-guide`
- _...and 19 more_

**Source files** (4 occurrences):

- `src/components/resources/design-engineering-data.ts:1037`
    `ctaSecondaryHref: '/contact/',`
- `src/components/resources/ManufacturingInsightsHub.tsx:837`
    `<a href="/contact/"`
- `src/data/industry-applications-data.ts:424`
    `emptyCtaHref: '/contact/',`
- `src/data/manufacturing-insights-data.ts:329`
    `emptyCtaHref: '/contact/',`

**Slug occurrences in src/** (potential dynamic-injection source, 1):

- `src/components/react/ReverseEngineerTool.tsx:828`
    `keywords: ['rack', 'jig', 'fixture', 'PCB', 'plating', '挂具', '夹具', 'spline', 'contact', 'prong', 'clamp'],`

---

### ❌ `/resources/whitepapers/dfm-cost-saving/` — 12 ref(s)

**Anchor (user-visible) refs: 12**

- `/ar/resources`
- `/de/resources`
- `/es/resources`
- `/fr/resources`
- `/it/resources`
- _...and 7 more_

**Source files** (1 occurrence):

- `src/components/resources/FeaturedInsights.astro:17`
    `href: "/resources/whitepapers/dfm-cost-saving",`

---

### ❌ `/resources/whitepapers/grade5-vs-grade23/` — 12 ref(s)

**Anchor (user-visible) refs: 12**

- `/ar/resources`
- `/de/resources`
- `/es/resources`
- `/fr/resources`
- `/it/resources`
- _...and 7 more_

**Source files** (1 occurrence):

- `src/components/resources/FeaturedInsights.astro:25`
    `href: "/resources/whitepapers/grade5-vs-grade23",`

---

### ❌ `/resources/whitepapers/thermal-mitigation/` — 12 ref(s)

**Anchor (user-visible) refs: 12**

- `/ar/resources`
- `/de/resources`
- `/es/resources`
- `/fr/resources`
- `/it/resources`
- _...and 7 more_

**Source files** (1 occurrence):

- `src/components/resources/FeaturedInsights.astro:33`
    `href: "/resources/whitepapers/thermal-mitigation",`

---

### ❌ `/resources/downloads/cad-grade5-models.step` — 12 ref(s)

**Anchor (user-visible) refs: 12**

- `/ar/resources`
- `/de/resources`
- `/es/resources`
- `/fr/resources`
- `/it/resources`
- _...and 7 more_

**Source files** (1 occurrence):

- `src/components/resources/EngineeringDownloads.astro:16`
    `href: "/resources/downloads/cad-grade5-models.step",`

---

### ❌ `/documentation/` — 11 ref(s)

**Anchor (user-visible) refs: 11**

- `/ar/documentation`
- `/de/documentation`
- `/es/documentation`
- `/fr/documentation`
- `/it/documentation`
- _...and 6 more_

**Source files**: _No src/ reference found — link is injected at build time_

**Slug occurrences in src/** (potential dynamic-injection source, 3):

- `src/pages/standard-parts/index.astro:355`
    `<section id="documentation" class="py-16 lg:py-20" style="background: var(--theme-bg);">`
- `src/pages/[lang]/[...slug].astro:241`
    `'documentation', 'facilities', 'rfq', 'use-cases', 'about',`
- `src/pages/[lang]/[...slug].astro:1549`
    `effectiveSlug === 'documentation' && !isHome && (`

---

### ❌ `/materials/grade-12-ti-03mo-08ni/` — 8 ref(s)

**Anchor (user-visible) refs: 8**

- `/products/product-entities/titanium-catalyst-basket-mesh-liner`
- `/products/product-entities/titanium-chlorine-compressor-impeller`
- `/products/product-entities/titanium-heat-exchanger-tube-bundle`
- `/products/product-entities/titanium-heat-exchanger-tube-sheet`
- `/products/product-entities/titanium-reactor-agitator-shaft`
- _...and 3 more_

**Source files**: _No src/ reference found — link is injected at build time_

**Slug occurrences in src/** (potential dynamic-injection source, 1):

- `src/pages/products/materials/[...slug].astro:17`
    `'grade-12-ti-03mo-08ni': '',`

---

### ❌ `/capabilities/standards-compliance/` — 2 ref(s)

**Anchor (user-visible) refs: 2**

- `/parts`
- `/parts/titanium-pem-electrolyzer-parts`

**Source files** (2 occurrences):

- `src/data/parts.ts:558`
    `{ name: 'Standards Compliance', href: '/capabilities/standards-compliance/', relation: 'Standard' },`
- `src/pages/parts/titanium-pem-electrolyzer-parts/index.astro:234`
    `href: '/capabilities/standards-compliance/',`

**Slug occurrences in src/** (potential dynamic-injection source, 1):

- `src/pages/standard-parts/index.astro:267`
    `<section id="standards-compliance" class="py-16 lg:py-20" style="background: var(--theme-bg);">`

---

### ❌ `/de/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/author/garrett-liu/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/author/garrett-liu`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/titanium%E2%80%91cnc%E2%80%91machining%E2%80%91services/wire%E2%80%91edm%E2%80%91machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/blog/titanium-wire-edm-bearing-seats`

**Source files** (1 occurrence):

- `src/content/blog/titanium-wire-edm-bearing-seats.md:64`
    `For design engineers and procurement teams specifying bearing seats in titanium components, the [wire EDM machining process page](/titanium‑cnc‑machining‑services/wire‑edm‑machining/) provides an overview of capability a`

---

### ❌ `/products/product-entities/titanium-blind-flange-asme-b16.5/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/products/component-library`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/products/product-entities/titanium-centering-ring-kfiso/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/products/component-library`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/products/product-entities/titanium-equal-tee-asme-b16.9/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/products/component-library`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/products/product-entities/titanium-long-radius-elbow-asme-b16.9/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/products/component-library`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/products/systems/deep-sea-exploration-rovauv-hardware/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/products`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/products/industries/yacht-superyacht/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/products/industries`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/materials/ti-6al-7nb-astm-f1295/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/products/product-entities/titanium-femoral-condyle`

**Source files**: _No src/ reference found — link is injected at build time_

**Slug occurrences in src/** (potential dynamic-injection source, 1):

- `src/pages/products/materials/[...slug].astro:27`
    `'ti-6al-7nb-astm-f1295': '',`

---

### ❌ `/materials/ti-65-ti-6al-4sn-9zr-1mo-1w-03si/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/products/product-entities/titanium-hypersonic-control-surface`

**Source files**: _No src/ reference found — link is injected at build time_

**Slug occurrences in src/** (potential dynamic-injection source, 1):

- `src/pages/products/materials/[...slug].astro:26`
    `'ti-65-ti-6al-4sn-9zr-1mo-1w-03si': '',`

---

### ❌ `/de/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/titanium-cnc-machining-services/grade-12-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-12-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/de/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/titanium-cnc-machining-services/grade-21-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-21-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/de/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/titanium-cnc-machining-services/grade-4-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-4-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/de/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/titanium-cnc-machining-services/grade-6-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-6-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/de/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/titanium-cnc-machining-services/grade-7-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-7-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/de/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/titanium-cnc-machining-services/grade-8-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/materials/grade-8/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-8-titanium-cnc-machining`

**Source files** (1 occurrence):

- `src/pages/titanium-cnc-machining-services/grade-8-titanium-cnc-machining.astro:54`
    `{ name: 'Grade 8 Ti-3Al-2.5V + 0.05Pd Material Data', desc: 'Composition, mechanical properties, and forms', href: '/materials/grade-8/' },`

---

### ❌ `/de/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ar/titanium-cnc-machining-services/grade-9-titanium-cnc-machining/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/titanium-cnc-machining-services/grade-9-titanium-cnc-machining`

**Source files**: _No src/ reference found — link is injected at build time_

---

## 🟡 <link> SEO/hreflang-only Dead Links (1)

### ❌ `/site.webmanifest` — 2347 ref(s)

**Meta (hreflang/link) refs: 2347**

- `/404`
- `/5-axis-titanium-machining`
- `/about`
- _...and 2344 more_

**Source files** (1 occurrence):

- `src/layouts/BaseLayout.astro:514`
    `<link rel="manifest" href="/site.webmanifest" />`

---

