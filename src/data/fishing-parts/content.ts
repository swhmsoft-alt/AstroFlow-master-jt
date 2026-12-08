/**
 * src/data/fishing-parts/content.ts
 *
 * Single source of truth for /parts/custom-titanium-fishing-parts/.
 * The visible FAQ accordion and the FAQPage JSON-LD are both rendered from
 * FISHING_FAQS, so visible text and schema text are identical by construction.
 *
 * Claim discipline: every capacity / tolerance / lead-time figure below is
 * copied from an existing BOZE page (src/data/parts.ts procurementSnapshot,
 * /capabilities/capacity/). No new numbers are introduced here.
 */
import type {
  FishingAdvantage,
  FishingFaq,
  FishingHero,
  FishingHeroBadge,
  FishingKeyFact,
  FishingOfferItem,
  FishingProcurementRow,
  FishingProductFamily,
  FishingRelatedLink,
  FishingSeo,
  FishingSurfaceOption,
  FishingWorkflowStep,
} from './types';

export const FISHING_SEO: FishingSeo = {
  pageTitle: 'Custom Titanium Fishing Parts Manufacturer | OEM Titanium Fishing Tools | BOZE',
  metaDescription:
    'Factory-direct OEM/ODM custom titanium fishing parts: Grade 5 Ti-6Al-4V pliers and cutters, reel components, rod guides and terminal tackle hardware. 35+ CNC centers, ±0.005 mm to ±0.05 mm, EN 10204 3.1 traceability. Send your drawing for a 24-hour DFM review.',
  ogImage: '/images/products/titanium-main-pivot-axle.webp',
  breadcrumbName: 'Custom Titanium Fishing Parts',
};

export const FISHING_HERO: FishingHero = {
  eyebrow: 'Titanium Fishing Parts · OEM / ODM Manufacturing',
  h1: 'Custom Titanium Fishing Parts, Machined to Your Drawing',
  lead:
    'Factory-direct Grade 5 (Ti-6Al-4V) and CP titanium fishing-tool components for brands, distributors and OEM programs — pliers, reels, rod guides, rigging hardware. 24-hour DFM review from our Baoji titanium center.',
  image: '/images/fishing-parts/hero-titanium-fishing-pliers-cnc.webp',
  imageAlt: 'CNC machined titanium fishing pliers components produced at the BOZE titanium manufacturing center',
  primaryCta: 'Submit Drawing / BOM for Quote',
  secondaryCta: 'Request OEM Sample Parts',
};

export const FISHING_KEY_FACTS: FishingKeyFact[] = [
  { value: 'Grade 5 / 2 / 9', label: 'ASTM B348 · AMS 4928' },
  { value: '35+ CNC', label: '3/4/5-axis · turn-mill · Swiss' },
  { value: '±0.005–0.05 mm', label: 'CMM-verified tolerance' },
  { value: 'EN 10204 3.1', label: 'MTC per heat lot' },
  { value: '24 h', label: 'DFM review & quote' },
];

/**
 * Hero trust badges — condensed restatements of the FISHING_ADVANTAGES claims
 * (same evidence, fewer words) so the badge row does not inflate the layout.
 */
export const FISHING_HERO_BADGES: FishingHeroBadge[] = [
  { value: 'EN 10204 3.1 MTC', label: 'Certified stock, heat-lot traceable' },
  { value: 'No coating required', label: 'Saltwater-resistant oxide film' },
  { value: '±0.005–0.05 mm', label: 'CMM-verified · AS9102 FAI' },
  { value: 'Factory-direct', label: 'Baoji titanium hub · no broker' },
];

/** 2×2 product matrix — the four part families a fishing-tool OEM actually orders. */
export const FISHING_PRODUCT_FAMILIES: FishingProductFamily[] = [
  {
    id: 'pliers-cutters',
    title: 'Pliers & Cutter Assemblies',
    parts: ['Pivot bolts & hinge pins', 'Jaw and handle blanks', 'Cutter insert carriers', 'Split-ring and crimping jaws'],
    process: '5-axis milling + turn-mill, single-setup pivots',
    grade: 'Grade 5 Ti-6Al-4V (UNS R56400)',
    tolerance: '±0.01 mm on pivot bore and hinge fit',
    image: '/images/fishing-parts/titanium-fishing-pliers-cutter-assemblies.webp',
    imageAlt: 'CNC machined titanium plier jaw blanks, cutter insert carriers, pivot pins and hinge hardware',
  },
  {
    id: 'reel-components',
    title: 'Reel Components',
    parts: ['Spools & spool skirts', 'Main shafts & pinion carriers', 'Handle hardware & knobs', 'Line roller & bail hardware'],
    process: 'CNC turning, turn-mill and light 4-axis milling',
    grade: 'Grade 5 Ti-6Al-4V / Grade 9 Ti-3Al-2.5V (UNS R56320)',
    tolerance: '±0.005 mm to ±0.02 mm on shaft fits and bearing seats',
    image: '/images/fishing-parts/cnc-titanium-fishing-reel-components.webp',
    imageAlt: 'CNC machined titanium fishing reel spool, main shaft, handle knob and drag hardware',
  },
  {
    id: 'guides-reel-seats',
    title: 'Rod Guides & Reel Seats',
    parts: ['Guide frames & rings', 'Reel seat hoods & locking nuts', 'Hook keepers & winding checks', 'Blank-mounted fittings'],
    process: '3/4-axis milling, fine profiling, wire EDM for thin frames',
    grade: 'Grade 2 CP titanium (UNS R50400) / Grade 5',
    tolerance: '±0.02 mm on ring seat and thread features',
    image: '/images/fishing-parts/titanium-fishing-rod-guides-reel-seats.webp',
    imageAlt: 'Titanium rod guide frames with rings and knurled reel seat hoods and locking nuts',
  },
  {
    id: 'terminal-tackle',
    title: 'Terminal Tackle & Rigging Hardware',
    parts: ['Swivel bodies & barrels', 'Split rings & snaps', 'Crimp sleeves & leader hardware', 'Outrigger & downrigger fittings'],
    process: 'Swiss-type turning, cold heading + secondary machining',
    grade: 'Grade 5 Ti-6Al-4V / Grade 23 Ti-6Al-4V ELI (UNS R56401)',
    tolerance: '±0.01 mm on barrel bore and ring wire diameter',
    image: '/images/fishing-parts/titanium-terminal-tackle-rigging-hardware.webp',
    imageAlt: 'Titanium swivel bodies, split rings, crimp sleeves, snaps and rigging hardware',
  },
];

/** Quality & supply advantages — each card names the evidence behind the claim. */
export const FISHING_ADVANTAGES: FishingAdvantage[] = [
  {
    title: 'Certified titanium, traceable to the heat lot',
    desc:
      'Every fishing-part program starts from certified bar or plate stock, supplied against ASTM B348 (bar) and ASTM B265 (plate), with Grade 5 bar to AMS 4928 where the drawing calls for it.',
    evidence: 'EN 10204 3.1 mill test certificate issued per shipment',
  },
  {
    title: 'Saltwater service without relying on a coating',
    desc:
      'Titanium forms a stable oxide film that resists seawater pitting and crevice attack, so the part does not depend on a plating layer that can chip at a pivot, thread or edge. Surface treatment stays available where a specific colour or finish is required.',
    evidence: 'In-house finishing chain — see titanium surface treatment',
  },
  {
    title: 'Repeatable tolerance across the production lot',
    desc:
      'Tolerance is verified on production parts, not only on the first article. Critical features are CMM-measured and an AS9102 First Article Inspection report gates the batch before release.',
    evidence: '±0.005 mm to ±0.05 mm CNC capability, CMM-verified',
  },
  {
    title: 'Factory-direct supply from the Baoji titanium hub',
    desc:
      'You work with the manufacturer, not a trading intermediary: 35+ CNC machining centers under one roof, in-house inspection, and NDA-protected handling of your drawings, BOM and private-label packaging artwork.',
    evidence: 'Direct Baoji titanium supply chain — no broker layer',
  },
];

/** In-house finishing options relevant to fishing tools (all handled under one roof). */
export const FISHING_SURFACE_OPTIONS: FishingSurfaceOption[] = [
  {
    finish: 'Polishing & sandblasting',
    detail:
      'Tumble, buff and blast finishes for handle blanks, reel seats and guide frames, to the Ra value and cosmetic standard written on your drawing.',
    image: '/images/hubs/titanium-surface-treatment/polishing-sandblasting.webp',
    imageAlt: 'Operator polishing a titanium part with a buffing wheel, gloved and aproned',
  },
  {
    finish: 'Anodizing (colour)',
    detail:
      'Colour anodizing for private-label identification on pliers, reel seats and hardware. Colour is a surface oxide layer, not a paint film.',
    image: '/images/hubs/titanium-surface-treatment/anodizing.webp',
    imageAlt: 'Close-up of titanium parts anodizing in an electrolytic bath, blue and purple parts on rack',
  },
  {
    finish: 'Chemical passivation',
    detail:
      'Acid passivation and cleaning for parts that must ship free of machining residue, cutting fluid and shop contamination.',
    image: '/images/hubs/titanium-surface-treatment/chemical-passivation.webp',
    imageAlt: 'Titanium parts submerged in a passivation tank under a fume hood',
  },
];

/**
 * Procurement snapshot. Values mirror src/data/parts.ts procurementSnapshot and
 * /capabilities/lead-time/ — planning figures, confirmed per RFQ after drawing review.
 */
export const FISHING_PROCUREMENT: FishingProcurementRow[] = [
  {
    parameter: 'Business model',
    value: 'B2B OEM / ODM, factory-direct',
    note: 'Brands, distributors, importers and OEM programs. No retail or single-piece consumer orders.',
  },
  {
    parameter: 'MOQ',
    value: '5–10 pieces or ≥5 kg per part number (project-dependent)',
    note: 'Single-piece prototypes are accepted for design validation.',
  },
  {
    parameter: 'Sample policy',
    value: 'Paid prototypes at cost recovery',
    note: 'Sample fee is refundable against a bulk purchase order.',
  },
  {
    parameter: 'Prototype lead time',
    value: '3–5 working weeks',
    note: 'Includes DFM review and First Article Inspection.',
  },
  {
    parameter: 'Low-volume lead time',
    value: '4–6 working weeks (5–50 pieces)',
    note: 'Mid-volume 50–500 pieces: 5–8 working weeks, bar stock lead time included.',
  },
  {
    parameter: 'Machining capacity',
    value: '35+ CNC machining centers',
    note: '3/4/5-axis milling, turn-mill, Swiss-type turning and wire EDM.',
  },
  {
    parameter: 'Quality systems',
    value: 'AS9100D · ISO 9001',
    note: 'AS9102 First Article Inspection report issued before batch release.',
  },
  {
    parameter: 'Material traceability',
    value: 'EN 10204 3.1 mill certificate per shipment',
    note: 'Heat lot → lot → part traceability; customer-supplied material accepted with full traceability.',
  },
  {
    parameter: 'Inspection',
    value: 'CMM dimensional reports on critical features',
    note: 'NDT (UT / RT / PT / MPI) available where specified on the drawing.',
  },
  {
    parameter: 'Private label',
    value: 'OEM packaging, laser marking and NDA',
    note: 'Your brand on the part, the pack and the paperwork; drawings handled under mutual NDA.',
  },
];

/** Drawing-to-shipment workflow — each stage closes with a document you can file. */
export const FISHING_WORKFLOW: FishingWorkflowStep[] = [
  {
    step: '01',
    title: 'RFQ intake',
    desc: 'Send the 2D drawing, 3D model, sample or BOM with grade, tolerance, finish and target quantity.',
    deliverable: 'RFQ ticket + NDA on request',
  },
  {
    step: '02',
    title: 'DFM review',
    desc: 'Engineering reviews manufacturability, datum strategy, fixturing, tool access and cost drivers for titanium.',
    deliverable: 'DFM feedback + indicative price',
  },
  {
    step: '03',
    title: 'Quotation',
    desc: 'Formal quote with lead time, MOQ, payment terms and sample policy; engineering changes are re-quoted before implementation.',
    deliverable: 'Signed quotation + PO',
  },
  {
    step: '04',
    title: 'First article (FAI)',
    desc: 'First article machined, CMM-checked and released against the drawing before the batch is started.',
    deliverable: 'AS9102 FAI report + CMM data',
  },
  {
    step: '05',
    title: 'Production, finishing & shipment',
    desc: 'Batch machining with in-process inspection, in-house surface treatment, export packing and documentation.',
    deliverable: 'Parts + MTC + CoC + packing list',
  },
];

/** Page-scoped OfferCatalog — core OEM capability lines (no Product / Offer entities). */
export const FISHING_OFFER_ITEMS: FishingOfferItem[] = [
  { name: 'Titanium pliers & cutter components', serviceType: 'Custom titanium CNC machining' },
  { name: 'Titanium reel components', serviceType: 'Custom titanium CNC turning & turn-mill' },
  { name: 'Titanium rod guides & reel seats', serviceType: 'Custom titanium milling & wire EDM' },
  { name: 'Titanium terminal tackle & rigging hardware', serviceType: 'Custom titanium Swiss-type turning' },
];

/** Visible FAQ — the same array feeds the FAQPage JSON-LD through BaseLayout. */
export const FISHING_FAQS: FishingFaq[] = [
  {
    question: 'Which titanium grades do you machine for fishing parts?',
    answer:
      'We machine Grade 5 Ti-6Al-4V (UNS R56400) for pivots, jaws and shafts, Grade 2 commercially pure titanium (UNS R50400) for guide frames and fittings where formability and corrosion resistance matter, Grade 9 Ti-3Al-2.5V (UNS R56320) for thin-wall reel parts, and Grade 23 Ti-6Al-4V ELI (UNS R56401) where the drawing specifies it. Material is supplied to ASTM B348 and ASTM B265, with Grade 5 bar to AMS 4928 on request, and every shipment carries an EN 10204 3.1 mill test certificate.',
  },
  {
    question: 'What is your minimum order quantity for custom titanium fishing parts?',
    answer:
      'MOQ is project-dependent: typically 5–10 pieces or at least 5 kg per part number, and single-piece prototypes are accepted so you can validate a design before committing to a production run. Prototype sample fees are charged at cost recovery and are refundable against a bulk purchase order. Final MOQ and pricing are confirmed per RFQ after drawing review.',
  },
  {
    question: 'Can you produce private-label fishing tools under our own brand?',
    answer:
      'Yes. We run OEM and ODM programs for fishing-tool brands, distributors and importers: machining to your drawing, laser marking, your packaging artwork and your paperwork. Drawings, BOMs and artwork are handled under a mutual NDA, and project codenames can be used on shared documents.',
  },
  {
    question: 'What tolerances and inspection do you provide on fishing-tool components?',
    answer:
      'Our CNC titanium capability runs from ±0.005 mm to ±0.05 mm depending on feature and geometry, with tighter bands held on pivot bores, shaft fits and bearing seats. Critical features are CMM-measured, an AS9102 First Article Inspection report gates the batch before release, and dimensional reports ship with the parts. NDT (UT, RT, PT, MPI) is available where the drawing specifies it.',
  },
  {
    question: 'How do titanium fishing parts behave in saltwater service?',
    answer:
      'Titanium forms a stable oxide film that resists seawater pitting and crevice attack, which is why it is used for marine hardware and why the corrosion performance does not depend on a plating layer that can chip at a pivot, thread or edge. Where a specific colour, cosmetic standard or cleanliness requirement applies, we finish parts in-house — polishing and sandblasting, anodizing or chemical passivation — to the specification written on your drawing.',
  },
  {
    question: 'What do you need to quote, and how fast do you reply?',
    answer:
      'Send a 2D PDF / DWG / DXF drawing, a 3D STEP / IGES model, or a physical sample, together with the titanium grade, tolerances, surface finish and target quantity per SKU. Our engineers return a DFM review and quotation within 24 hours of drawing submission. If you have no drawing, we can reverse-engineer a sample under NDA.',
  },
];

/** Tier-1 semantic neighbours — every href is an existing route on this site. */
export const FISHING_RELATED: FishingRelatedLink[] = [
  { name: 'Titanium Parts Procurement Hub', href: '/parts/', relation: 'Hub' },
  { name: 'Titanium CNC Parts', href: '/parts/titanium-cnc-parts/', relation: 'Part family' },
  { name: 'Grade 5 Titanium (Ti-6Al-4V)', href: '/materials/grade-5/', relation: 'Material' },
  { name: 'Titanium CNC Machining Services', href: '/titanium-cnc-machining-services/', relation: 'Service' },
  { name: 'Titanium Surface Treatment', href: '/titanium-surface-treatment/', relation: 'Process' },
  { name: 'Titanium Lead Time Guide', href: '/capabilities/lead-time/', relation: 'Capability' },
  { name: 'Request a Quote (RFQ)', href: '/rfq/', relation: 'Commercial' },
];
