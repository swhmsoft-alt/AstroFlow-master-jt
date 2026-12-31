/**
 * src/data/sensor-housings/types.ts
 *
 * Type definitions for the dedicated titanium sensor housing landing page:
 *   /parts/titanium-sensor-housings/
 *
 * Scope: contract CNC machining of custom titanium sensor housings and
 * precision-machined enclosures, manufactured to customer-supplied drawings
 * for subsea, marine and industrial sensing applications.
 *
 * Architecture notes:
 *  - English-only page (the whole /parts/ tree is English-only — see
 *    src/config/route-availability.mjs EN_ONLY_PREFIXES).
 *  - BOZE is a titanium CNC machining supplier of the housing COMPONENTS.
 *    It is not a sensor manufacturer, not a pressure-vessel design authority
 *    and does not issue pressure / depth ratings — those stay with the
 *    customer's engineering approval and are stated on the page itself.
 *  - No prices, no stock, no Product JSON-LD, no invented certifications,
 *    no invented test reports, no invented depth or pressure figures.
 */

export interface SensorHousingFaq {
  question: string;
  answer: string;
}

export interface SensorHousingStat {
  value: string;
  label: string;
}

export interface SensorHousingType {
  /** Two-digit index printed on the card. */
  num: string;
  name: string;
  /** What the component is, in the customer's own application terms. */
  body: string;
  /** Component requirement differences — never keyword repetition. */
  focus: string;
}

export interface SensorHousingApplication {
  name: string;
  detail: string;
}

export interface SensorHousingGrade {
  code: string;
  name: string;
  /** Engineering reasoning for considering this grade. */
  consideredFor: string;
  /** What still has to be decided by the customer's design authority. */
  decidedBySpec: string;
}

export interface SensorHousingProcess {
  name: string;
  features: string;
  note: string;
}

export interface SensorHousingInspectionRow {
  /** The drawing-defined characteristic. */
  characteristic: string;
  /** What the inspection actually focuses on. */
  focus: string;
  /** Suitable method — never a promise of a specific machine for this part. */
  method: string;
}

export interface SensorHousingProcessStep {
  step: string;
  title: string;
  desc: string;
  output: string;
}

export interface SensorHousingRelatedLink {
  name: string;
  href: string;
  relation: string;
}

/** Row of the "Typical machined features" table (Module 2). */
export interface SensorHousingFeatureRow {
  feature: string;
  /** What the feature does in the customer's assembly. */
  role: string;
  /** Machining + QC control focus — objective, drawing-referenced. */
  control: string;
}

/** Row of the ASTM B348 reference property table (Module 5). */
export interface SensorHousingPropertyRow {
  property: string;
  grade2: string;
  grade5: string;
  /** Where the number comes from (spec minimum vs typical reference value). */
  basis: string;
}

/** Row of the drawing review checklist (Module 6b). */
export interface SensorHousingReviewRow {
  item: string;
  /** What the review checks on the drawing. */
  check: string;
  /** The omission we most often have to ask about. */
  omission: string;
}
