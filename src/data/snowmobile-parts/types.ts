/**
 * src/data/snowmobile-parts/types.ts
 *
 * Type definitions for the dedicated snowmobile landing page:
 *   /parts/custom-titanium-snowmobile-parts/
 *
 * Scope: contract CNC machining & OEM fabrication of custom Grade 5 / Grade 2
 * titanium snowmobile components for North American powersports aftermarket
 * brands, distributors and race teams (BRP Ski-Doo REV Gen4/Gen5 pDrive,
 * Polaris Matryx / Axys / RMK / P22, Arctic Cat Ascender / Catalyst).
 *
 * Architecture notes:
 *  - English-only page (the whole /parts/ tree is English-only — see
 *    src/config/route-availability.mjs EN_ONLY_PREFIXES).
 *  - No retail sales, no prices, no stock, no invented certification numbers.
 *  - No friction / torque K-factor values are published: fasteners are
 *    installed per the chassis OEM torque specification and anti-seize
 *    guidance, which is stated on the page itself.
 */

export interface SnowmobileFaq {
  question: string;
  answer: string;
}

export interface SnowmobilePainPoint {
  /** Two-digit index printed on the card ("01" … "04"). */
  num: string;
  title: string;
  /** The failure mode seen in service. */
  pain: string;
  /** BOZE's manufacturing control for that failure mode. */
  control: string;
  /** Hard specification, printed in monospace on the page. */
  spec: string;
}

export interface SnowmobileProductFamily {
  slug: string;
  name: string;
  subtitle: string;
  /**
   * Optional specification rows. The product cards render a row ONLY when the
   * field is populated — nothing is invented to fill in a missing row.
   */
  grade?: string;
  standard?: string;
  processes?: string;
  customization?: string;
  moq?: string;
  leadTime?: string;
  image: string;
  imageAlt: string;
}

export interface SnowmobileProcessStep {
  step: string;
  title: string;
  duration: string;
  desc: string;
  deliverable: string;
}

export interface SnowmobileBentoCell {
  title: string;
  value: string;
  desc: string;
}

export interface SnowmobileFinishOption {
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

export interface SnowmobileHardwarePart {
  id: string;
  label: string;
  drives: string;
  thread: string;
  grade: string;
  image: string;
  imageAlt: string;
}

export interface SnowmobileComparisonRow {
  property: string;
  ti: string;
  alu: string;
  steel: string;
}

export interface SnowmobileRelatedLink {
  name: string;
  href: string;
  relation: string;
}
