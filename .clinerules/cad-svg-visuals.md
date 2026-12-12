# Visual & Asset Generation Standard: Technical CAD Blueprint SVG

## 1. Core Directive (Default Visual Strategy)
- **SVG-First Policy**: Unless the user explicitly provides a real photograph (`.webp`, `.jpg`, `.png`) or explicitly requests a raster image, **ALL** website illustrations, product diagrams, process flowcharts, structural cross-sections, comparison charts, and feature icons MUST be generated as **inline or standalone vector `<svg>`** graphics.
- **No Placeholder Images**: NEVER use external placeholder services (e.g., `placehold.co`, `unsplash.com`) or generate broken image paths (`<img>` pointing to non-existent local files).

## 2. Aesthetic & Visual Style ("Technical CAD Blueprint")
Every generated SVG must adhere to a high-precision, industrial engineering CAD drafting aesthetic:
- **Canvas & Grid Background**:
  - Subtle technical drafting grid (`<pattern>`) using ultra-thin lines (`stroke-width="0.5"`, `opacity="0.15"`).
  - Support light engineering mode (clean off-white/slate `#F8FAFC` background with `#CBD5E1` grid) or dark blueprint mode (`#0F172A` background with `#1E293B` grid) matching the host section's theme.
- **Line Work & Hierarchy**:
  - **Primary Part Outlines**: Crisp solid strokes (`stroke-width="1.5"` to `"2"`, `stroke="#0F172A"` or `#38BDF8` in dark mode).
  - **Hidden Edges / Internal Geometry**: Dashed lines (`stroke-dasharray="4 3"`, `stroke-width="1"`).
  - **Centerlines / Axes of Symmetry**: Chain-dot lines (`stroke-dasharray="8 3 1 3"`, `stroke="#64748B"`, `stroke-width="0.8"`).
  - **Dimension & Leader Lines**: Thin extension lines (`stroke-width="0.75"`) with sharp engineering arrowheads (`<marker>`) and clean callout leaders.
- **Color Palette (Restrained & Industrial)**:
  - Monochromatic slate/steel base (`#0F172A`, `#334155`, `#64748B`, `#94A3B8`).
  - **Single Technical Accent**: Use precision safety orange (`#F97316` / `#EA580C`) or blueprint cyan (`#0284C7` / `#38BDF8`) strictly for tolerance highlights, cutting edges, heat-affected zones, stress points, or active callouts.
  - **Cross-Section Hatching**: Use diagonal 45-degree `<pattern>` hatching (`stroke-width="0.75"`) for solid metal/material cutaways.

## 3. Typography & Technical Annotations inside SVG
- **Font Family**: Use `font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"` for all dimensions, tolerances, part numbers, and labels.
- **Engineering Callouts**: Include realistic technical annotations where appropriate (e.g., `TOL ±0.005 mm`, `Ra 0.8 μm`, `SECTION A-A`, `FIG. 01`, `SCALE 1:1`, `90°`, `Ø`).
- **Legibility**: Ensure text never overlaps geometry lines; use a solid background pill (`<rect>`) behind dimension numbers sitting on dimension lines.

## 4. Technical & SEO/GEO Compliance (Astro / Web Best Practices)
- **Responsive Scaling**: Always include an explicit `viewBox="0 0 W H"` attribute and omit fixed pixel `width`/`height` attributes (or control via CSS/Tailwind classes like `w-full h-auto`) so the SVG scales cleanly across mobile and desktop.
- **Accessibility & Semantic Indexing**:
  - Every diagram `<svg>` MUST include `role="img"` and `aria-labelledby="title-id desc-id"`.
  - Include descriptive `<title>` and `<desc>` tags inside the `<svg>` summarizing the engineering concept, part geometry, or manufacturing process for screen readers and search engine parsers.
- **Clean & Lightweight Code**:
  - Use `<defs>` for reusable markers (arrowheads), hatching patterns, and grid backgrounds to keep DOM node count low.
  - Do NOT embed base64 raster images inside `<svg>`.
  - Ensure valid XML syntax with properly closed tags and unique `id` attributes per SVG on the same page (prefix IDs with a component/section slug to prevent `<defs>` ID collisions).
