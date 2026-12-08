/**
 * src/data/fishing-parts/types.ts
 *
 * Type definitions for the custom titanium fishing parts landing page:
 *   /parts/custom-titanium-fishing-parts/
 *
 * Scope: factory-direct B2B OEM/ODM manufacturing of titanium fishing-tool
 * components (pliers & cutters, reel components, rod guides & reel seats,
 * terminal tackle & rigging hardware).
 *
 * Architecture notes:
 *  - English-only page (the whole /parts/ tree is English-only — see
 *    EN_ONLY_PREFIXES in src/config/route-availability.mjs).
 *  - B2B discipline: MOQ / lead time / business-type gating instead of retail
 *    pricing. NO per-piece price, NO "Buy Now", NO stock / SKU language.
 *  - Grades use international designations only (Grade 2 / Grade 5 / Grade 9 /
 *    Grade 23 + UNS + ASTM / AMS). No domestic grade names.
 *  - Media paths point at REAL files already present under public/ — they are
 *    representative production photos, replaced drop-in by the final
 *    fishing-tool photography once approved.
 */

export interface FishingFaq {
  question: string;
  answer: string;
}

export interface FishingKeyFact {
  value: string;
  label: string;
}

/** One compact trust badge in the hero badge row. */
export interface FishingHeroBadge {
  value: string;
  label: string;
}

/** Split hero: left copy column, right figure. */
export interface FishingHero {
  eyebrow: string;
  h1: string;
  lead: string;
  image: string;
  imageAlt: string;
  primaryCta: string;
  secondaryCta: string;
}

/** One card of the 2×2 product matrix. */
export interface FishingProductFamily {
  id: string;
  title: string;
  parts: string[];
  process: string;
  grade: string;
  tolerance: string;
  image: string;
  imageAlt: string;
}

/** One card of the quality & supply advantage grid. */
export interface FishingAdvantage {
  title: string;
  desc: string;
  evidence: string;
}

/** One row of the procurement snapshot table. */
export interface FishingProcurementRow {
  parameter: string;
  value: string;
  note: string;
}

/** One step of the drawing-to-shipment workflow. */
export interface FishingWorkflowStep {
  step: string;
  title: string;
  desc: string;
  deliverable: string;
}

/** One surface-treatment option (in-house finishing chain). */
export interface FishingSurfaceOption {
  finish: string;
  detail: string;
  image: string;
  imageAlt: string;
}

/** One entry of the page-scoped OfferCatalog (core OEM capability lines). */
export interface FishingOfferItem {
  name: string;
  serviceType: string;
}

export interface FishingRelatedLink {
  name: string;
  href: string;
  relation: string;
}

export interface FishingSeo {
  pageTitle: string;
  metaDescription: string;
  ogImage: string;
  breadcrumbName: string;
}
