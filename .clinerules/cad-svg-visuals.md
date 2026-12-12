# Visual & Asset Generation Standard: Technical CAD Blueprint SVG

## 0. 通道优先级 / Channel Priority（2026-12-12 决策）

> **产品级配图默认走「官方 `mmx` CLI 生成实拍级 WebP」，不再走 CAD 蓝图 SVG。**

| 需求 | 通道 | 产物 |
|---|---|---|
| **产品件 / 部件 / 装配体 / 容器 / 叶轮**（要替代真实产品照片） | **官方 `mmx` CLI**（见 `.clinerules/media-generation.md`） | WebP 实拍级渲染图 |
| 工艺流程图 / 尺寸标注图 / 对比图 / 特性图标 | 手写 inline / standalone `<svg>`（本文件 §2） | 矢量 SVG |

- 本文件 §1.5 的 **Mode B（CAD Solid Render）已停用** —— 它是「没有生图通道时的次优解」，
  现在官方 CLI 可直接产出照片级图像，**不再需要用 SVG 去模拟照片**。
- Mode A（工程制图）**仍然有效**：流程图 / 尺寸图 / 图标类继续用 SVG。
- 免责声明措辞（「Illustrative of capability, not a specific customer part」）放在页面 `figcaption`，
  **不要**塞进 SVG 或图片内部。

## 1. Core Directive (Default Visual Strategy)
- **SVG-First Policy**: 除非用户明确提供真实照片（`.webp`, `.jpg`, `.png`）、明确要求位图，
  或需求属于「产品件 / 部件 / 装配体 / 容器 / 叶轮」（此时走 §0 的官方 `mmx` CLI），
  否则 **ALL** website illustrations, process flowcharts, dimensioned schematics, comparison charts,
  and feature icons MUST be generated as **inline or standalone vector `<svg>`** graphics.
- **No Placeholder Images**: NEVER use external placeholder services (e.g., `placehold.co`, `unsplash.com`) or generate broken image paths (`<img>` pointing to non-existent local files).

## 1.5 Visual Mode Selection (MUST be decided BEFORE drawing)

> ⚠️ **Mode B 已停用**（见 §0）。下表仅保留 Mode A 作为矢量制图规范。

| Mode | Name | Use when | Output look |
|---|---|---|---|
| **Mode A** | Engineering Drafting | Process flowcharts, dimensioned schematic diagrams, tolerance/tolerance-stack diagrams, comparison charts, feature icons, structural schematics | Flat 2D line art + dimension callouts |

**Default rule:** 产品件类配图 → 走官方 `mmx` CLI 出 WebP；其余图示类 → Mode A 矢量 SVG。

## 2. Mode A — Aesthetic & Visual Style ("Technical CAD Blueprint")
Applies to **Mode A only**. Every Mode A SVG must adhere to a high-precision, industrial engineering CAD drafting aesthetic:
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

## 2B. Mode B — CAD Solid Render Specification

> ⚠️ **本章节已停用**（2026-12-12）。Mode B 是「没有生图通道时的次优解」；
> 现产品件配图一律走官方 mmx CLI 出 WebP 实拍级图像（见 .clinerules/media-generation.md）。
> 本节仅作历史参考保留，不再作为生产指导。



### Geometry & Projection
- **Projection:** axonometric isometric (30°/30°). A vertical part axis is drawn as a **vertical line**; the circular cross-section appears as an **ellipse** whose minor/major axis ratio ≈ 0.58 (cos 30°). Getting this ratio right is what makes a cylinder look solid.
- **Revolved parts (flanges, bosses, tubes, cones, impeller hubs):** construct by hand the top-face ellipse, the two silhouette side edges, and the bottom-face ellipse (only the front half of it is visible). The ellipse `ry = rx × 0.5774`.
- **Axis direction:** choose the axis orientation that shows the most feature (vertical flange stack, horizontal pipe run, tilted shaft).
- **Cutaways:** show internal structure by drawing the **back half** of the outer form, then the **cut face** (a flat ellipse/section shape) in a mid grey with 45° hatching, then the **inner cavity** (bore, hole, pocket) in a darker grey.

### Shading (this is what replaces the photograph)
- **Grey ramp (fixed, 5 steps):** `#F1F5F9` (top face) → `#CBD5E1` → `#94A3B8` → `#64748B` (side face) → `#334155` (end face / inner cavity / shadow side).
- **Rule:** a face's grey is chosen by the face normal relative to a fixed light direction (upper-left, ~45°). Consistent light across a series.
- **Cylindrical surfaces:** use `<linearGradient>` across the cylinder width, running light → dark → light, so the barrel reads as round.
- **Cut faces:** mid grey `#94A3B8` + 45° hatch pattern (stroke `#475569`, `stroke-width 0.75`), hatch lines visible but subordinate to the silhouette.
- **Outlines:** visible edges solid `#1E293B` at `stroke-width 1.4`; hidden/internal edges dashed `#64748B` `stroke-dasharray="3 2.5"`.
- **Accent:** orange `#F97316` ONLY on the cut-plane boundary (the edge where material was sectioned) and on weld beads / highlighted features. Never on large areas.
- **Background:** very light `#F8FAFC` with an optional extremely faint grid (`#E2E8F0`, `opacity 0.5`, 20px) — the grid must not compete with the subject.

### Consistency Across A Series
All images of one set MUST share:
1. identical isometric projection,
2. identical light direction (upper-left),
3. identical grey ramp values,
4. identical outline weight,
5. identical background + grid,
6. identical subject scale within the frame (subject fills ~70–80% of the shorter canvas dimension).

### Prohibited in Mode B
- dimension lines, extension lines, arrowheads, measurement pills, `TOL ±…`, `Ra …`, `SCALE`, `SECTION A-A`, `FIG. 01` inside the SVG;
- pure flat line art with no fills (that is Mode A);
- any text overlay that states a dimension as if it were a drawing;
- mixed camera angles inside one set.


## 3. Typography & Technical Annotations inside SVG
**Applies to Mode A.** Mode B typography is restricted per §1.5 and §2B.

- **Font Family**: Use `font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"` for all dimensions, tolerances, part numbers, and labels.
- **Engineering Callouts**: Include realistic technical annotations where appropriate (e.g., `TOL ±0.005 mm`, `Ra 0.8 μm`, `SECTION A-A`, `FIG. 01`, `SCALE 1:1`, `90°`, `Ø`).
- **Legibility**: Ensure text never overlaps geometry lines; use a solid background pill (`<rect>`) behind dimension numbers sitting on dimension lines.
- **Mode B**: no dimensioning text inside the SVG. If a short part name is needed, use monospace at 11–13px in `#475569`, placed clear of the subject. All specification statements belong in the page `figcaption` / body copy.

## 4. Technical & SEO/GEO Compliance (Astro / Web Best Practices)
- **Responsive Scaling**: Always include an explicit `viewBox="0 0 W H"` attribute and omit fixed pixel `width`/`height` attributes (or control via CSS/Tailwind classes like `w-full h-auto`) so the SVG scales cleanly across mobile and desktop.
- **Accessibility & Semantic Indexing**:
  - Every diagram `<svg>` MUST include `role="img"` and `aria-labelledby="title-id desc-id"`.
  - Include descriptive `<title>` and `<desc>` tags inside the `<svg>` summarizing the engineering concept, part geometry, or manufacturing process for screen readers and search engine parsers.
- **Clean & Lightweight Code**:
  - Use `<defs>` for reusable markers (arrowheads), hatching patterns, and grid backgrounds to keep DOM node count low.
  - Do NOT embed base64 raster images inside `<svg>`.
  - Ensure valid XML syntax with properly closed tags and unique `id` attributes per SVG on the same page (prefix IDs with a component/section slug to prevent `<defs>` ID collisions).
