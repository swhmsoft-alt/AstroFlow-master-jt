/**
 * src/data/automotive-racing.ts
 *
 * Single source of truth for the Automotive & Motorsport titanium CNC hub
 * (/industries/automotive-racing/ — English-only vertical, EN_ONLY_PREFIXES).
 *
 * Consumed by:
 *   - src/pages/industries/automotive-racing.astro
 *   - src/components/industries/automotive-racing/*.astro
 *
 * Naming rule: international designations only (Grade 5 / Ti-6Al-4V, Ti-6242,
 * Grade 2, Grade 9 / Ti-3Al-2.5V). Chinese GB designations are deliberately
 * absent — this page is written for overseas B2B buyers.
 *
 * Link rule: every non-null `href` below was verified against
 * dist/sitemap-0.xml on 2026-12-23. Spokes that do not exist yet carry
 * `link: null` + a TODO comment instead of a fabricated URL.
 */

export interface AutomotiveLink {
  label: string;
  href: string;
}

export interface AutomotiveImage {
  src: string;
  alt: string;
}

export interface DeliverableCard {
  id: string;
  name: string;
  parts: string[];
  valueProp: string;
  image: AutomotiveImage;
  /** null → the spoke page does not exist yet (rendered as a text label + TODO comment). */
  link: AutomotiveLink | null;
}

export interface ValueEngineeringRow {
  dimension: string;
  barStock: string;
  boze: string;
}

export interface MaterialRow {
  grade: string;
  standard: string;
  applications: string;
  properties: string;
  temperature: string;
  /** Grade datasheet links — all four verified in dist/sitemap-0.xml (2026-12-23). */
  links: AutomotiveLink[];
}

export interface QaCertificate {
  name: string;
  detail: string;
  image: AutomotiveImage;
  pdf?: AutomotiveLink;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

/* ------------------------------------------------------------------ */
/* Trust badges (hero strip)                                           */
/* ------------------------------------------------------------------ */

export const TRUST_BADGES: readonly string[] = [
  'IATF 16949:2016 (Cert #0624721)',
  'AS9100D',
  'PPAP Level 3 & AS9102 FAI',
  '±0.005 mm Tolerance',
  'EN 10204 3.1 MTR',
  'Same-Day NDA',
];

/* ------------------------------------------------------------------ */
/* Core deliverables — 4 assemblies (2x2 grid)                         */
/* ------------------------------------------------------------------ */

export const DELIVERABLES: readonly DeliverableCard[] = [
  {
    id: 'powertrain',
    name: 'Powertrain & Rotating Assemblies',
    parts: ['Connecting Rods', 'Valves & Retainers', 'Turbocharger Impellers & Housings'],
    valueProp:
      'Cutting reciprocating mass is how you raise the redline: titanium rods, valves and retainers keep fatigue strength at high cycle counts while shedding the weight that limits RPM.',
    image: {
      src: '/uploads/cnc-machining-parts.webp',
      alt: 'CNC-machined titanium bracket with threaded holes and cutouts',
    },
    link: { label: 'Titanium motorsport parts', href: '/parts/titanium-motorsport-parts/' },
  },
  {
    id: 'chassis',
    name: 'Chassis, Suspension & Braking',
    parts: [
      'Suspension Control Arms & Pushrods',
      'Brake Caliper Pistons & Shims',
      'Wheel Studs & Lug Nuts',
    ],
    valueProp:
      'Lower unsprung mass plus resistance to brake heat and road-salt corrosion: titanium suspension and caliper hardware holds tolerance through thermal cycling and salt spray.',
    image: {
      src: '/uploads/small-cnc-bay-overhead.webp',
      alt: 'Workshop with rows of CNC machining centres under an overhead crane',
    },
    link: {
      label: 'Racing suspension rods, linkages & hardware',
      href: '/products/systems/racing-suspension-rods-linkages-hardware/',
    },
  },
  {
    id: 'exhaust-ev',
    name: 'Exhaust & EV Thermal Management',
    parts: [
      'Thin-Wall Exhaust Manifolds & Mandrel Bends',
      'EV Battery Venting Valves & Cooling Manifolds',
    ],
    valueProp:
      'Thin-wall TIG and laser welding with high-temperature oxidation resistance keeps exhaust and EV thermal circuits light, leak-tight and stable at sustained temperature.',
    image: {
      src: '/uploads/forming-forging-parts.webp',
      alt: 'Assorted metal pipe fittings, flanges and bolts on a white background',
    },
    // TODO: link — dedicated spoke page for exhaust / EV thermal manifold parts
    // does not exist yet. Left as a text label so no 404 is emitted.
    link: null,
  },
  {
    id: 'fasteners',
    name: 'IATF 16949 Titanium Fasteners',
    parts: [
      'DIN / ISO M1–M36 high-strength titanium bolts',
      'Double-end studs and custom machined fastener variants',
    ],
    valueProp:
      'The CQC-issued IATF 16949:2016 certificate (No. 0624721) declares the scope "Production of titanium standard parts" — exactly this line: bolts, studs and machined fastener variants in DIN / ISO M1–M36.',
    image: {
      src: '/uploads/surface-treatment-finishing-parts.webp',
      alt: 'Finished metal flanges, pipe fittings, valves and bolts on a white background',
    },
    link: { label: 'Titanium fasteners', href: '/standard-parts/fasteners/' },
  },
];

/* ------------------------------------------------------------------ */
/* Value engineering — bar stock vs Baoji closed-die forging + 5-axis  */
/* ------------------------------------------------------------------ */

export const VALUE_ENGINEERING_ROWS: readonly ValueEngineeringRow[] = [
  {
    dimension: 'Material removal',
    barStock:
      'Connecting rods, uprights and caliper bodies cut from bar can lose 70%–85% of the billet to swarf.',
    boze:
      'Closed-die forging at the Baoji source brings the blank close to final shape, so the CNC operation removes only the finishing allowance.',
  },
  {
    dimension: 'Material cost',
    barStock:
      'You buy the full bar weight and pay again for every minute of roughing that turns it into chips.',
    boze: 'Material loss is reduced by 40%+ versus bar-stock-only machining.',
  },
  {
    dimension: 'Grain flow',
    barStock:
      'Machining from bar cuts straight through the fibre structure, leaving transverse grain at loaded surfaces.',
    boze:
      'Forging keeps grain flow continuous along the part contour, which improves dynamic fatigue strength.',
  },
  {
    dimension: 'Process chain',
    barStock:
      'Mill purchase, sawing, roughing, finishing and heat treatment spread across separate suppliers.',
    boze:
      'Baoji melting and forging feed our own 5-axis finishing and in-house CMM — one accountable chain, one traceability lot.',
  },
];

/* ------------------------------------------------------------------ */
/* Automotive grade matrix                                             */
/* ------------------------------------------------------------------ */

export const MATERIAL_MATRIX: readonly MaterialRow[] = [
  {
    grade: 'Grade 5 (Ti-6Al-4V)',
    standard: 'AMS 4928 / ASTM B348',
    applications: 'Chassis structural parts, wheel studs and bolts, connecting rods',
    properties:
      'High specific strength with balanced fatigue performance — the default choice for loaded parts',
    temperature: 'Continuous service to about 315 °C; above that, strength retention governs',
    links: [{ label: 'Grade 5 datasheet', href: '/materials/grade-5/' }],
  },
  {
    grade: 'Ti-6242 (Ti-6Al-2Sn-4Zr-2Mo)',
    standard: 'Aerospace / high-temperature alloy specification',
    applications: 'Turbocharger components, high-performance engine exhaust side',
    properties: 'Creep and oxidation resistance at sustained elevated temperature',
    temperature: '500 °C – 550 °C continuous',
    links: [{ label: 'Grade 6242 datasheet', href: '/materials/grade-6242/' }],
  },
  {
    grade: 'Grade 2 / Grade 9 (Ti-3Al-2.5V)',
    standard: 'Commercially pure titanium / near-alpha alloy',
    applications:
      'Thin-wall hydraulic brake lines, lightweight exhaust tubing, EV cooling manifolds',
    properties: 'Excellent cold-bend formability and weldability',
    temperature: 'Ambient to moderate-temperature circuits (brake lines, coolant loops)',
    links: [
      { label: 'Grade 2 datasheet', href: '/materials/grade-2/' },
      { label: 'Grade 9 datasheet', href: '/materials/grade-9/' },
    ],
  },
];

export const COMPLIANCE_CALLOUT =
  'OES / PMI spectroscopy, mechanical property testing and EN 10204 3.1 material test reports are issued with every lot, and we will show the chemistry and tensile data on request. What we do not publish are in-service torque coefficients (Torque K) or galling test results: both depend on your exact mating pair, lubricant, surface finish and preload, so we will not quote a number that has not been measured on your joint.';

/* ------------------------------------------------------------------ */
/* QA & PPAP                                                           */
/* ------------------------------------------------------------------ */

export const QA_CERTIFICATES: readonly QaCertificate[] = [
  {
    name: 'IATF 16949:2016',
    detail:
      'Certificate No. 0624721 · issued by CQC (China Quality Certification Centre) · valid to 2029-09-30 · declared scope: Production of titanium standard parts',
    image: {
      src: '/uploads/iatf-16949-certified-en.webp',
      alt: 'IATF 16949:2016 certificate No. 0624721 issued to Baoji Boze Metal Products Co., Ltd.',
    },
    pdf: {
      label: 'Open the IATF 16949 certificate (PDF)',
      href: '/uploads/IATF-16949-Certified.pdf',
    },
  },
  {
    name: 'AS9100D',
    detail:
      'Aerospace quality management system — governs the custom, drawing-driven precision parts that sit outside the IATF scope',
    image: {
      src: '/uploads/cert-as9100-en9100-bv.webp',
      alt: 'AS9100D / EN 9100 certificate for titanium CNC machining',
    },
  },
];

export const QA_CHECKLIST: readonly string[] = [
  'PPAP Level 3 — Control Plan, PFMEA, MSA and full-dimensional inspection report',
  'AS9102 First Article Inspection Report (FAIR)',
  'CMM full-dimensional inspection with tolerance control to ±0.005 mm',
  'Laser marking — UDI / lot QR code for full-chain traceability',
  'EN 10204 3.1 material test report with OES / PMI chemistry verification',
  'SPC capability studies — Cpk ≥ 1.67 on controlled characteristics',
];

/* ------------------------------------------------------------------ */
/* FAQ — single source for BOTH the accordion and FAQPage JSON-LD      */
/* ------------------------------------------------------------------ */

export const FAQ_ITEMS: readonly FaqEntry[] = [
  {
    question: 'What is the MOQ for a racing prototype versus automotive series production?',
    answer:
      'Racing prototypes start at 1 piece: send a STEP or IGES file and we machine the first article for single-car and dyno builds. Automotive series production starts at 500–5,000+ pieces per part number, with a monthly capacity of 50,000+ pieces across the fastener and machined-part lines.',
  },
  {
    question: 'What exactly does the IATF 16949:2016 certificate cover?',
    answer:
      'Certificate No. 0624721 is issued by CQC (China Quality Certification Centre); its declared scope is "Production of titanium standard parts", valid to 2029-09-30, with product design excluded. Custom, drawing-driven precision parts are controlled under our AS9100D system with lot-level traceability. We send the certificate and its scope page on request.',
  },
  {
    question:
      'Can you supply PPAP Level 3 and EN 10204 3.1 traceability documents, and how long do they take?',
    answer:
      'Yes. PPAP Level 3 (Control Plan, PFMEA, MSA, full-dimensional report), AS9102 FAI and EN 10204 3.1 MTRs are released with the production lot. The documentation schedule is confirmed in the quotation for your part number rather than quoted as a blanket lead time; prototype parts ship with the material certificate and dimensional report.',
  },
  {
    question: 'How is my IP protected when I send STEP / IGES 3D files?',
    answer:
      'A Same-Day NDA is signed on request before files change hands. Drawings and CAD are used only to quote and manufacture your part, customer geometry is never reused for other customers, and files stay inside the controlled engineering folder.',
  },
];
