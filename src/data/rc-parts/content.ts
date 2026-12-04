/**
 * src/data/rc-parts/content.ts — all copy for the RC parts landing page.
 *
 * Every technical statement is either (a) a real process we run, (b) a
 * published material property of Ti-6Al-4V, or (c) an explicitly framed
 * industry reference range. No invented certification numbers, no retail
 * pricing, no torque / galling / friction test data.
 */
import type {
  RcCapability,
  RcComparisonRow,
  RcFaq,
  RcFileRequirement,
  RcGuidanceItem,
  RcKeyFact,
  RcLeadTimeRow,
  RcOfferItem,
  RcQualityModule,
  RcRelatedLink,
  RcSourceNote,
  RcToleranceRow,
  RcWorkflowStep,
} from './types';

export const RC_SEO = {
  /**
   * SEO title — 66 characters, primary keyword first ("Titanium RC Parts
   * Manufacturer"), product modifiers after the pipe. No brand suffix: the
   * pipe is already at the 60–65 char SERP cut-off, and the site name is
   * carried separately by og:site_name.
   */
  pageTitle:
    'Custom Titanium RC Parts Manufacturer | OEM Screw Kits & CNC Parts',
  /**
   * SEO description — 158 characters, inside the SERP snippet budget so no
   * clause is truncated. Same string is reused as the Service entity
   * description in JSON-LD.
   */
  metaDescription:
    'Factory-direct B2B titanium RC parts manufacturer. Custom CNC turnbuckles, Grade 5 screw kits & chassis hardware with PVD/anodizing & private-label packaging.',
  navName: 'Custom Titanium RC Parts',
  breadcrumbName: 'Custom Titanium RC Parts',
  ogImage: '/images/rc-parts/rc-titanium-og-image.webp',
};

export const RC_HERO = {
  eyebrow: 'B2B OEM & Private Label Gateway',
  h1: 'Custom Titanium RC Parts Manufacturing — OEM/ODM CNC Components & Screw Kits',
  lead:
    'As a titanium RC parts manufacturer for aftermarket brands, distributors and e-commerce sellers, we run factory-direct Grade 5 (Ti-6Al-4V) precision machining and turnkey screw kitting — with AS9100D aerospace quality systems, full NDA protection, custom PVD/anodizing finishes and retail-ready private-label packaging.',
  keyFacts: [
    { value: 'B2B OEM / ODM Only', label: 'No retail orders' },
    { value: 'MOQ: 100 Sets', label: '500 pcs per SKU' },
    { value: 'Grade 5 Ti-6Al-4V', label: 'EN 10204 3.1 MTC' },
    { value: '24h', label: 'DFM & BOM review' },
    { value: 'NDA', label: 'Strictly protected' },
  ] as RcKeyFact[],
};

/**
 * Section 2 — core OEM manufacturing matrix (4 capability cards).
 */
export const RC_CAPABILITIES: RcCapability[] = [
  {
    id: 'screw-kits',
    title: 'Custom Titanium Screw Kits',
    process:
      'Cold heading plus precision hex / Torx socket broaching across M2–M5, in DIN / ISO and custom geometries.',
    value:
      'Full-chassis BOM kitting per RC model platform, with tight socket tolerances so a stripped head is not a mid-race failure.',
    datum:
      'Reference range: Grade 5 Ti-6Al-4V density ≈ 4.43 g/cm³ against ≈ 7.85 g/cm³ for steel — a titanium-to-steel screw-set swap commonly lands in the 40–50% weight-reduction band, depending on the size mix.',
    valueLabel: 'Industry reference range — not a per-part weight guarantee',
    source: 'Ti-6Al-4V published density (ASTM B348 / B265 material data)',
    image: '/images/rc-parts/rc-titanium-screw-kit-bom.webp',
    imageAlt: 'Grade 5 titanium RC screw kit organized by chassis location',
  },
  {
    id: 'turnbuckles',
    title: 'CNC Titanium Turnbuckles & Linkages',
    process:
      'Swiss-type CNC turning with left-hand / right-hand precision thread rolling for steering and suspension linkages. Bulk titanium turnbuckles machining runs in the same Swiss cell, so a prototype and a production order share one setup.',
    value:
      'Coaxiality held within ±0.01 mm, with high-tensile Ti-6Al-4V standing up to severe crash impacts without deforming the thread.',
    datum:
      'Common RC thread sizes M3 / M3.5 / M4 / M5, covering the 1/10 and 1/8 platform families.',
    valueLabel: 'Machine capability on our Swiss cell — confirmed per drawing at DFM review',
    source: 'In-house Swiss-type CNC turning; coaxiality ±0.01 mm capability',
    image: '/images/rc-parts/cnc-titanium-turnbuckle-swiss-turning.webp',
    imageAlt: 'CNC titanium turnbuckles for RC steering linkage',
  },
  {
    id: 'drivetrain',
    title: 'Drivetrain & Suspension Hardware',
    process:
      '3/5-axis CNC milling, turning and wire EDM for driveshafts, shock shafts, hex hubs and pivot balls.',
    value:
      'Roughly 43% weight reduction against steel with the fatigue strength competitive racing loads demand.',
    datum:
      'Reference range: titanium CVD and driveshaft parts commonly reach around 50% weight reduction versus the steel equivalent, which also lowers rotating inertia.',
    valueLabel: 'Industry reference range — not a per-part weight guarantee',
    source: 'Ti-6Al-4V published density vs. steel (ASTM B348 / B265 material data)',
    image: '/images/rc-parts/titanium-rc-drivetrain-hardware.webp',
    imageAlt: 'Titanium RC drivetrain and suspension hardware set',
  },
  {
    id: 'fpv-uav',
    title: 'FPV Drone & UAV Titanium Hardware',
    process:
      'Micro-CNC turning and multi-axis machining for M1.6–M3 frame screws, standoffs and motor mounts.',
    value:
      'Ultra-lightweight crash resistance for racing drones and commercial UAV airframes, where every gram is budgeted.',
    datum:
      'Specification boundary: FPV / UAV fasteners commonly run M1.6–M3, and M2 / M2.5 / M3 standoffs are typically supplied in 5–50 mm lengths.',
    valueLabel: 'Common industry size range — confirm your sizes at DFM review',
    source: 'Micro-CNC turning and multi-axis machining (in-house)',
    image: '/images/rc-parts/fpv-drone-titanium-standoffs.webp',
    imageAlt: 'FPV drone titanium frame screws and standoffs',
  },
];


/**
 * Section 3 — turnkey private-label workflow (4 steps).
 */
export const RC_WORKFLOW: RcWorkflowStep[] = [
  {
    step: '01',
    title: 'Material & Certification Gate',
    desc:
      'Incoming Grade 5 Ti-6Al-4V stock is verified against mill test reports (MTR) and material certificates before release to production. No material substitution without written approval.',
    deliverable: 'MTR / CoC',
  },
  {
    step: '02',
    title: 'Precision Machining & First Article',
    desc:
      'Cold heading, Swiss turning, 3/5-axis milling, thread rolling and wire EDM run under AS9100D process controls. A first article inspection (FAI) report is issued before the mass run.',
    deliverable: 'FAI Report',
  },
  {
    step: '03',
    title: 'Surface Finish & Color Matching',
    desc:
      'PVD coating and anodizing to your color target, with batch-level color and finish consistency checks. Options: natural titanium, black, gold, blue, rainbow, and custom RAL / Pantone matching.',
    deliverable: 'PVD / Anodize',
  },
  {
    step: '04',
    title: 'Private-Label Packaging & Export',
    desc:
      'Retail-ready packaging options: poly bag plus header card, blister card, branded label, barcode / GTIN placement, and master carton labeling. Export documentation is prepared per destination.',
    deliverable: 'Retail-Ready SKU',
  },
];


/**
 * Section 4 — B2B sourcing comparison. No competitor is named.
 */
export const RC_COMPARISON: {
  title: string;
  intro: string;
  columns: string[];
  rows: RcComparisonRow[];
} = {
  title: 'What Changes When You Move RC Hardware Sourcing to a Factory-Direct Titanium Partner',
  intro:
    'Four sourcing dimensions where factory-direct titanium manufacturing differs from a trading-company route.',
  columns: ['Sourcing Dimension', 'Typical Trading-Company Route', 'Boze Factory-Direct Route'],
  rows: [
    {
      dimension: 'Material traceability',
      trading: 'Grade stated on invoice; MTR often unavailable or delayed',
      boze: 'Grade 5 Ti-6Al-4V verified against MTR before production; documentation issued with shipment',
    },
    {
      dimension: 'Weight & performance',
      trading: 'Catalog-grade titanium, inconsistent density and finish',
      boze: 'Density-controlled Grade 5 stock (≈ 4.43 g/cm³) for a predictable 40–50% weight reduction versus steel hardware',
    },
    {
      dimension: 'DFM & BOM consolidation',
      trading: 'Multiple suppliers for screws, turnbuckles and machined parts',
      boze: 'Single factory BOM review within 24 h; screw kits, CNC linkages and drivetrain hardware consolidated under one NDA',
    },
    {
      dimension: 'Brand & packaging readiness',
      trading: 'Generic bags; private label added by a third party',
      boze: 'PVD / anodizing, logo application and retail packaging executed in-house before export',
    },
  ],
};

/**
 * Section 5 — AS9100D quality system modules.
 */
export const RC_QUALITY_MODULES: RcQualityModule[] = [
  {
    title: 'Material Traceability',
    desc:
      'Every Grade 5 lot is tied to its mill test report and material certificate. Traceability covers receiving, segregation, machining and final release.',
  },
  {
    title: 'Risk-Based Process Control',
    desc:
      'Documented risk assessment per part family; tool wear, coolant condition and in-process inspection frequency are controlled, not left to final inspection alone.',
  },
  {
    title: 'Configuration & Revision Control',
    desc:
      'The latest drawing revision is enforced on the floor and obsolete documents are removed. Engineering changes are logged and verified before the next production run.',
  },
  {
    title: 'Non-Conformance & Corrective Action',
    desc:
      'AS9100D certification demonstrates systems to detect and correct non-conformances — it is not a claim that defects never occur.',
  },
];

/**
 * Section 6 — GEO FAQ. The visible accordion text and the FAQPage schema are
 * rendered from this single array, so the two are identical by construction.
 */
export const RC_FAQS: RcFaq[] = [
  {
    question:
      'What is the minimum order quantity for custom titanium RC screw kits and CNC parts?',
    answer:
      'MOQ is 100 sets for full-chassis screw kits and 500 pcs per SKU for individual CNC titanium components. Mixed-SKU consolidations can be quoted under a single NDA when the total volume meets the per-SKU threshold.',
  },
  {
    question: 'Can you kit a complete chassis screw set for a specific RC model platform?',
    answer:
      'Yes. Submit the model platform, exploded view or BOM, and desired screw head/socket preferences. We review the BOM within 24 hours, flag omissions or conflicts, and quote a complete kitted set with labeled bags or retail-ready packaging.',
  },
  {
    question: 'Do you provide material certificates and first article inspection reports?',
    answer:
      'Yes. Every Grade 5 Ti-6Al-4V lot is traceable to its mill test report (MTR). First article inspection (FAI) reports are issued before mass production on new or revised parts, consistent with AS9100D process control requirements.',
  },
  {
    question: 'What surface finishes and color options are available for private-label RC titanium parts?',
    answer:
      'Natural polished titanium, anodized colors (including blue, gold, purple, black, and rainbow), and PVD coatings are available. Custom color targets can be matched against your brand standard; batch-level finish consistency is checked before packaging.',
  },
  {
    question: 'How do you protect our design files and brand intellectual property?',
    answer:
      'All drawings, BOMs, and model platform data are handled under a mutual NDA. Production is siloed by customer; tooling, fixtures, and inspection records are not shared across brand accounts.',
  },
  {
    question: 'What information do I need to provide to receive a DFM and quotation?',
    answer:
      'Provide 2D drawings (PDF/DWG/DXF) or 3D models (STEP/IGES), material grade, surface finish, quantity per SKU, packaging requirement, and target delivery window. If you have an existing sample or competitor part, ship it for reverse-engineering review under NDA.',
  },
  {
    question:
      'Do you handle bulk titanium turnbuckles machining and private label RC titanium upgrades?',
    answer:
      'Yes. Bulk titanium turnbuckles machining is quoted per SKU from your drawing or sample, with left-hand and right-hand thread variants produced in the same run. Private label RC titanium upgrades are supplied with your own logo, your anodised colour target and retail-ready packaging, all quoted under one NDA and one factory review.',
  },
];

/**
 * Page-scoped OfferCatalog items — the four core OEM capability lines.
 * Mirrors RC_CAPABILITIES titles so the catalog mirrors the visible cards.
 */
export const RC_OFFER_ITEMS: RcOfferItem[] = [
  { name: 'Custom Titanium RC Screw Kits', serviceType: 'Titanium RC Screw Kit Manufacturing & Kitting' },
  { name: 'CNC Titanium Turnbuckles & Linkages', serviceType: 'Swiss-Type CNC Turning of RC Linkages' },
  { name: 'RC Drivetrain & Suspension Hardware', serviceType: '3/5-Axis CNC Milling of RC Drivetrain Hardware' },
  { name: 'FPV Drone Titanium Fasteners', serviceType: 'Micro-CNC Machining of UAV Fasteners' },
];

/**
 * Outbound Tier-1 links (semantic neighbours + conversion path).
 * Every href below is an existing route in this project.
 */
export const RC_RELATED: RcRelatedLink[] = [
  { name: 'Titanium Parts Hub', href: '/parts/', relation: 'Parts hub' },
  { name: 'Titanium CNC Parts', href: '/parts/titanium-cnc-parts/', relation: 'Process' },
  { name: 'Grade 5 Titanium (Ti-6Al-4V)', href: '/materials/grade-5/', relation: 'Material' },
  { name: 'AS9100D Titanium Supplier', href: '/as9100-titanium-supplier/', relation: 'Quality system' },
  { name: 'Titanium CNC Machining Services', href: '/titanium-cnc-machining-services/', relation: 'Capability' },
  { name: 'Titanium Surface Treatment', href: '/titanium-surface-treatment/', relation: 'Finishing' },
  { name: 'Titanium Fasteners', href: '/standard-parts/fasteners/', relation: 'Adjacent product line' },
  { name: 'Aerospace Titanium Machining', href: '/industries/aerospace/', relation: 'Industry context' },
  { name: 'Request a Quote', href: '/rfq/', relation: 'Get a quote' },
];

/**
 * Section 8 — Lead time & capacity (buyer stage: "How long" / "Can they
 * scale?"). Every figure below is mirrored from the on-site capability
 * pages — /capabilities/lead-time/ (4 production tiers + 6 influence
 * factors + compression paths) and /capabilities/capacity/ (throughput
 * metrics). These are FACTORY-LEVEL BASELINE values, not a commitment for
 * any individual enquiry. Source attribution is printed on the page.
 */
export const RC_LEAD_TIMES: RcLeadTimeRow[] = [
  {
    tier: 'Sample / Prototype',
    qty: '1–5 pcs',
    baseline: '3–5 business days',
    factors:
      'Stocked material availability, complexity, post-processing (passivation / anodizing).',
    compressTo: 'Express 48 h available for ≤3 simple parts',
  },
  {
    tier: 'Prototype Run',
    qty: '5–25 pcs',
    baseline: '10–15 business days',
    factors:
      'Same as sample plus setup time, inspection plan, FAIR preparation.',
    compressTo: '5–8 BD with dedicated 3/4/5-axis cell reservation',
  },
  {
    tier: 'Small-Batch Production',
    qty: '25–200 pcs',
    baseline: '15–25 business days',
    factors:
      'Tooling availability, fixturing complexity, heat-treat / NDT subcontractor scheduling.',
    compressTo: '12–18 BD with priority scheduling surcharge',
  },
  {
    tier: 'Production Run',
    qty: '200+ pcs',
    baseline: '25–45 business days',
    factors:
      'Mill heat batch size, capacity reservation, downstream finishing chain.',
    compressTo: '20–30 BD with capacity reservation ≥8 weeks ahead',
  },
];

/**
 * Section 8b — the six factors that actually move an RC titanium delivery
 * date, with the same impact ratings used on /capabilities/lead-time/.
 */
export const RC_LEAD_TIME_FACTORS: {
  factor: string;
  impact: 'High' | 'Medium' | 'Low';
  note: string;
}[] = [
  {
    factor: 'Material stock & mill lead time',
    impact: 'High',
    note: 'Specialty alloys (Grade 23, Grade 12) may require 4–8 weeks from mill; standard Grade 5 is often stocked.',
  },
  {
    factor: 'Tolerance class',
    impact: 'High',
    note: 'Tighter than ±0.01 mm requires multi-pass machining + CMM verification loops.',
  },
  {
    factor: 'Heat treatment subcontracting',
    impact: 'Medium',
    note: 'Heat treat adds 5–10 BD; solution + aging adds another 3–5 BD.',
  },
  {
    factor: 'CMM / NDT inspection',
    impact: 'Medium',
    note: 'Standard CMM 1–2 BD; accredited NDT (penetrant / ultrasonic) 5–7 BD.',
  },
  {
    factor: 'Surface treatment chain',
    impact: 'Medium',
    note: 'Passivation (ASTM F86) 2–3 BD; anodizing Type II / III 3–5 BD; specialty coatings longer.',
  },
  {
    factor: 'DFARS / REACH documentation',
    impact: 'Low',
    note: 'Specialty-metal compliance letter + SVHC declaration: 1–2 BD once requested.',
  },
];

/**
 * Section 9 — Capacity metrics. Mirrored from /capabilities/capacity/ so
 * the buyer does not have to leave this page to answer "can you scale?".
 */
export const RC_CAPACITY_METRICS: { value: string; label: string }[] = [
  { value: '>45,000', label: 'Parts annual capacity' },
  { value: '8,500+', label: 'Spindle hours per month' },
  { value: '2 h', label: 'Max machine switchover on critical-path programs' },
  { value: '8–2 weeks', label: 'Raw material safety stock, Grade 5 / Grade 23' },
  { value: '>98%', label: 'On-time delivery across all tiers (TTM 2025)' },
];

/**
 * Section 10 — Tolerance & surface-finish capability. Every measurement is
 * an ACTUAL MEASUREMENT taken on a published manufacturing example — not a
 * universal guarantee for all parts. The "evidence" column names what was
 * measured; the "source" column links the on-site page it came from.
 */
export const RC_TOLERANCES: RcToleranceRow[] = [
  {
    characteristic: 'Dimensional metrology',
    capability: 'CMM calibrated to 0.0015 mm accuracy',
    evidence: 'Climate-controlled metrology lab, verified on a thin-wall aerospace housing',
    source: '/capabilities/inspection/',
  },
  {
    characteristic: 'Thin-wall thickness',
    capability: '0.60 mm ±0.015 mm across 45 mm unbraced depth',
    evidence: 'Measured 0.605 mm (+0.005 mm deviation) on a 0.60 mm nominal wall',
    source: '/case-studies/aerospace-thin-wall-housing/',
  },
  {
    characteristic: 'True position',
    capability: '∅0.02 mm',
    evidence: 'True position held at ∅0.02 mm, CMM verified',
    source: '/case-studies/aerospace-thin-wall-housing/',
  },
  {
    characteristic: 'Surface finish (machined)',
    capability: 'Ra ≤ 0.4 µm',
    evidence: 'Ra ≤ 0.4 µm achieved with zero alpha-case contamination',
    source: '/case-studies/aerospace-thin-wall-housing/',
  },
  {
    characteristic: 'Thread surface finish',
    capability: 'Ra 0.38–0.42 µm at Cpk 1.67',
    evidence: '5,000-piece production run, 100% dimensional compliance',
    source: '/case-studies/medical-bone-screws/',
  },
  {
    characteristic: 'Material traceability',
    capability: 'EN 10204 3.1 MTC per heat lot',
    evidence: 'Issued with EN 10204 3.1 material test reports per heat lot',
    source: '/case-studies/medical-bone-screws/',
  },
];

/**
 * Section 10b — finishing options with the process chain time each one adds
 * to the delivery date (from /capabilities/lead-time/).
 */
export const RC_FINISH_OPTIONS: {
  finish: string;
  detail: string;
  chainTime: string;
}[] = [
  {
    finish: 'Natural / machined titanium',
    detail: 'As-machined or passivated (ASTM F86) surface.',
    chainTime: 'Passivation adds 2–3 BD',
  },
  {
    finish: 'Anodizing (Type II / III)',
    detail: 'Type II (decorative) and Type III (hard, wear-resistant) in natural, black, gold, blue, purple and rainbow.',
    chainTime: 'Anodizing adds 3–5 BD',
  },
  {
    finish: 'PVD coating',
    detail: 'Physical vapour deposition for a hard, brand-matched colour layer.',
    chainTime: 'Specialty coatings run longer than anodizing',
  },
  {
    finish: 'Custom colour matching',
    detail: 'Matched against your brand standard (RAL / Pantone), with batch-level colour and finish consistency checks.',
    chainTime: 'Add 1–2 BD for colour-match confirmation',
  },
];

/**
 * Section 11 — Honest positioning: who this page is FOR and who it is NOT
 * FOR. Buyers self-select out, which raises the quality of the leads that
 * do reach the RFQ form.
 */
export const RC_GUIDANCE: {
  bestFor: RcGuidanceItem;
  notSuitableFor: RcGuidanceItem;
} = {
  bestFor: {
    title: 'Best for',
    points: [
      'RC aftermarket brands, distributors and e-commerce sellers ordering full-chassis screw kits from 100 sets upward.',
      'Buyers who want one factory to consolidate screws, turnbuckles, linkages and drivetrain hardware under a single NDA.',
      'Programs that need private-label finishing — PVD / anodizing to your colour target plus retail-ready packaging, barcodes and master cartons.',
      'Buyers who can supply a drawing or a sample and want a DFM review back within 24 hours.',
      'Repeat programs that need an MTR-backed, revision-controlled re-order path rather than a spot-market trader.',
    ],
  },
  notSuitableFor: {
    title: 'Not suitable for',
    points: [
      'Single-piece or one-off retail orders — MOQ is 100 sets for a full chassis kit and 500 pcs per SKU for individual CNC components.',
      'Non-titanium material requests (aluminium, steel, plastics). This factory runs titanium alloys; non-titanium work is out of scope.',
      'Buyers looking for published unit prices or stock-SKU checkout. This is a B2B made-to-order route — pricing is quoted per drawing and volume.',
      'Parts requiring certified torque / K-factor data, galling or friction-coefficient test results — we do not publish test data we have not run.',
      'Un-documented, no-drawing "just make it look like this" work. Every part is manufactured against an approved drawing or sample with FAI.',
    ],
  },
};

/**
 * Section 11b — what the buyer should send with the enquiry. Lifted out of
 * the FAQ answer so it is visible before the form, not buried in it.
 */
export const RC_FILE_REQUIREMENTS: RcFileRequirement[] = [
  {
    item: '2D drawing',
    detail: 'PDF, DWG or DXF — with dimensions, tolerances and GD&T callouts.',
  },
  {
    item: '3D model',
    detail: 'STEP or IGES. If you only have a mesh, say so in the enquiry and we will check the machinability.',
  },
  {
    item: 'Material grade',
    detail: 'Grade 5 (Ti-6Al-4V) by default; Grade 23 (ASTM F136) or Grade 9 if the application needs it.',
  },
  {
    item: 'Surface finish',
    detail: 'Natural, anodized colour (RAL / Pantone reference), or PVD colour target.',
  },
  {
    item: 'Quantity per SKU',
    detail: 'Total per part number — this sets the MOQ check and the production tier.',
  },
  {
    item: 'Packaging requirement',
    detail: 'Poly bag + header card, blister card, branded label, barcode / GTIN placement, master carton.',
  },
  {
    item: 'Target delivery window',
    detail: 'The date you need the goods in your warehouse — we map it to a production tier.',
  },
  {
    item: 'Sample or competitor part',
    detail: 'Send the physical part for reverse-engineering review under NDA if you have no drawing.',
  },
];

/**
 * Section 12 — methodology & sources. Every quantitative claim on this page
 * is traceable to one of these on-site pages or public standards. Reviewer
 * and last-reviewed date live here so the reader can judge freshness.
 */
export const RC_AUTHOR = {
  reviewerName: 'Garrett Liu',
  reviewerRole: 'Lead Production Engineer',
  reviewerHref: '/author/garrett-liu/',
  reviewedDate: '2026-12-04',
  reviewedDateLabel: 'Content cross-checked against our on-site capability pages: 2026-12-04 (4 December 2026)',
  disclosure:
    'Every quantitative figure on this page was cross-checked against the on-site capability pages listed below before publication. The named author is the production engineer accountable for those on-site pages, so corrections to any of them flow through to this page. No torque, galling or friction-coefficient test data is published here because we have not run those tests.',
};

export const RC_SOURCES: RcSourceNote[] = [
  {
    label: 'Titanium Lead Time Guide',
    href: '/capabilities/lead-time/',
    note: 'Source of the four production tiers, the six delivery factors and the surface-treatment chain times in this page.',
  },
  {
    label: 'Production Capacity & Scaling',
    href: '/capabilities/capacity/',
    note: 'Source of the annual output, spindle-hour, switchover, safety-stock and on-time-delivery figures.',
  },
  {
    label: 'Metrology & Inspection',
    href: '/capabilities/inspection/',
    note: 'Source of the CMM accuracy rating and in-house inspection scope.',
  },
  {
    label: 'Thin-Wall Housing Example',
    href: '/case-studies/aerospace-thin-wall-housing/',
    note: 'Source of the measured wall thickness, true position and Ra figures.',
  },
  {
    label: 'Bone Screw Manufacturing Example',
    href: '/case-studies/medical-bone-screws/',
    note: 'Source of the thread roughness, Cpk, residue and EN 10204 3.1 traceability figures.',
  },
  {
    label: 'Grade 5 Titanium (Ti-6Al-4V)',
    href: '/materials/grade-5/',
    note: 'Source of the material properties and density used in the weight-reduction reference ranges.',
  },
  {
    label: 'Titanium Surface Treatment',
    href: '/titanium-surface-treatment/',
    note: 'Full detail on passivation, anodizing and PVD process chains.',
  },
  {
    label: 'AS9100D Titanium Supplier',
    href: '/as9100-titanium-supplier/',
    note: 'Scope of the AS9100D quality system applied to these programs.',
  },
];
