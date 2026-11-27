/**
 * src/data/hydrofoil/types.ts
 *
 * Type definitions for the dedicated hydrofoil landing page:
 *   /parts/titanium-hydrofoil-fuselage-and-hardware/
 *
 * Scope: OEM / ODM "made-to-drawing" Grade 5 titanium hydrofoil fuselages and
 * foil-system titanium hardware (quick-lock & standard track T-nuts, slotted-top
 * barrel nuts, DIN 7991 hex socket countersunk screws) for water-sports foil
 * brands (Wingfoil, eFoil, prone surf foil, downwind SUP foil, kite foil).
 *
 * Architecture notes:
 *  - English-only page (the whole /parts/ tree is English-only — see
 *    src/config/route-availability.mjs EN_ONLY_PREFIXES).
 *  - Values are procurement-grade statements only. No prices, no stock, no
 *    invented certification numbers. Standards referenced are the real ones
 *    used across the site (ASTM B348, AMS 4928, EN 10204 3.1, ISO 9001,
 *    AS9100D).
 *  - Media paths point at real placeholder files under
 *    public/images/products/hydrofoil/ — they are drop-in replaceable by the
 *    final photography (see docs/钛水翼媒体资源清单.md).
 */

export interface HydrofoilFaq {
  question: string;
  answer: string;
}

export interface HydrofoilHotspot {
  id: string;
  /** Horizontal position of the marker, in percent of the base image width. */
  x: number;
  /** Vertical position of the marker, in percent of the base image height. */
  y: number;
  title: string;
  /** The engineering pain point this hotspot answers. */
  pain: string;
  /** BOZE's manufacturing answer to that pain point. */
  solution: string;
  /** Hard specification, printed in monospace on the page. */
  spec: string;
}

export interface HydrofoilProductFamily {
  slug: string;
  name: string;
  subtitle: string;
  grade: string;
  standard: string;
  processes: string;
  customization: string;
  moq: string;
  leadTime: string;
  image: string;
  imageAlt: string;
}

export interface HydrofoilProcessStep {
  step: string;
  title: string;
  duration: string;
  desc: string;
  deliverable: string;
}

export interface HydrofoilBentoCell {
  title: string;
  value: string;
  desc: string;
}

export interface HydrofoilFinishOption {
  id: string;
  label: string;
  /** Typical Ra band, printed in monospace. */
  ra: string;
  corrosion: string;
  appearance: string;
  costIndex: string;
  leadTime: string;
  note: string;
}

export interface HydrofoilHardwarePart {
  id: string;
  label: string;
  drives: string;
  thread: string;
  grade: string;
  image: string;
  imageAlt: string;
}

export interface HydrofoilComparisonRow {
  property: string;
  ti: string;
  alu: string;
  carbon: string;
}

export interface HydrofoilTimelineEntry {
  timecode: string;
  title: string;
  finding: string;
  control: string;
  spec: string;
}

export interface HydrofoilRelatedLink {
  name: string;
  href: string;
  relation: string;
}
