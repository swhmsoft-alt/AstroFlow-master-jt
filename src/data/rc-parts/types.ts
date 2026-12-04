/**
 * src/data/rc-parts/types.ts
 *
 * Type definitions for the custom titanium RC parts landing page:
 *   /parts/custom-titanium-rc-parts/
 *
 * Scope: factory-direct B2B OEM/ODM manufacturing of Grade 5 (Ti-6Al-4V)
 * RC components and turnkey screw kits for RC aftermarket brands,
 * distributors and e-commerce sellers.
 *
 * Architecture notes:
 *  - English-only page (the whole /parts/ tree is English-only — see
 *    EN_ONLY_PREFIXES in src/config/route-availability.mjs).
 *  - B2B filter discipline: MOQ and business-type gating instead of retail
 *    pricing. NO per-piece price, NO "Buy Now", NO stock/SKU language.
 *  - Technical claim boundaries: no torque K-factor, no galling/seizure
 *    test data, no friction-coefficient data. Weight-reduction figures are
 *    stated as industry reference ranges, not per-part guarantees.
 *  - Media paths point at REAL files already present under
 *    public/images/products/ — they are placeholders that are drop-in
 *    replaced by the final RC photography. Delivery contract:
 *    docs/2026.12.04/rc-parts-photography-delivery-spec.md
 *    Verify with: node scripts/check-rc-parts-images.mjs
 */

export interface RcFaq {
  question: string;
  answer: string;
}

export interface RcKeyFact {
  value: string;
  label: string;
}

export interface RcCapability {
  id: string;
  title: string;
  process: string;
  value: string;
  /** Industry reference datum backing the value claim (always framed as a range). */
  datum: string;
  /**
   * Visual label for the value claim. "Industry reference value — not a
   * per-part guarantee" style disclaimers must be VISIBLE next to the
   * number, not buried in prose (Audit 2026-12-04, W4).
   */
  valueLabel: string;
  /** Where the datum comes from: a standard number or an on-site page path. */
  source: string;
  image: string;
  imageAlt: string;
}

/** One row of the lead-time table (values mirror /capabilities/lead-time/). */
export interface RcLeadTimeRow {
  tier: string;
  qty: string;
  baseline: string;
  factors: string;
  compressTo: string;
}

/** One row of the tolerance / surface-finish capability table. */
export interface RcToleranceRow {
  characteristic: string;
  capability: string;
  evidence: string;
  source: string;
}

/** "Best for" / "Not suitable for" buyer guidance card. */
export interface RcGuidanceItem {
  title: string;
  points: string[];
}

/** One item of the "what to send us" file-preparation checklist. */
export interface RcFileRequirement {
  item: string;
  detail: string;
}

/** A citable source shown in the methodology / sources block. */
export interface RcSourceNote {
  label: string;
  href: string;
  note: string;
}

export interface RcWorkflowStep {
  step: string;
  title: string;
  desc: string;
  deliverable: string;
}

export interface RcComparisonRow {
  dimension: string;
  trading: string;
  boze: string;
}

export interface RcQualityModule {
  title: string;
  desc: string;
}

export interface RcRelatedLink {
  name: string;
  href: string;
  relation: string;
}

/** One entry of the page-scoped OfferCatalog (core OEM capability lines). */
export interface RcOfferItem {
  name: string;
  serviceType: string;
}
