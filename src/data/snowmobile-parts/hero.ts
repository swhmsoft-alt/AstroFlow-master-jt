/**
 * src/data/snowmobile-parts/hero.ts — Module 1 (hero + SEO) and the
 * engineering pain-point cards (Module 2).
 */
import type { SnowmobilePainPoint, SnowmobileRelatedLink } from './types';

export const SNOWMOBILE_SEO = {
  pageTitle: 'Custom Titanium Snowmobile Parts & OEM Fasteners | BOZE',
  metaDescription:
    'OEM CNC machining of custom Grade 5 & Grade 2 titanium snowmobile parts: rolled-thread clutch bolts, jackshafts & mufflers. AS9100D · 24h DFM.',
  navName: 'Custom Titanium Snowmobile Parts',
  breadcrumbName: 'Custom Titanium Snowmobile Parts',
};

export const SNOWMOBILE_HERO = {
  badge: 'Powersports OEM Program',
  h1: 'Custom Titanium Snowmobile Parts & OEM Fasteners',
  subtitle:
    'Factory-direct CNC machining, cold-rolled threading, and pulse TIG welding for North American powersports aftermarket brands and distributors. Built from certified Grade 5 & Grade 2 titanium for Ski-Doo, Polaris, and Arctic Cat platforms—1-piece prototype to seasonal batch runs under strict NDA.',
  image: '/images/products/snowmobile/titanium-snowmobile-parts-hero.webp',
  imageAlt:
    'Mountain snowmobile carving through deep fresh powder on an alpine slope, rider leaning into the turn with a spray of snow behind',
  imageCaption:
    'Illustrative scene — the powersports service environment these titanium parts are built for. The snowmobile shown is a generic illustration, not a BOZE-built part and not a specific customer machine.',
  stats: [
    { value: '1 pc', label: 'Prototype MOQ' },
    { value: 'GR5 / GR2', label: 'Certified Ti alloys' },
    { value: '24 h', label: 'DFM review' },
    { value: '120+', label: 'CNC machining centers' },
  ],
  trustBadges: [
    { value: 'AS9100D · IATF 16949 · ISO 9001', label: 'Certified quality systems' },
    { value: 'EN 10204 3.1 MTC', label: 'Per-heat material certificate' },
    { value: '±0.005 mm to ±0.05 mm', label: 'Interface tolerance band' },
    { value: 'Mutual NDA · 48 h', label: 'Signed quotation after print review' },
  ],
  primaryCta: { label: 'Upload CAD for DFM & Quote', href: '/rfq/' },
  secondaryCta: { label: 'Start a Pre-Season Program', href: '/rfq/?program=snowmobile-oem' },
  directAnswer:
    'Boze Titanium Manufacturing Center — operated by Baoji Boze Metal Products Co., Ltd. in Baoji, Shaanxi, China — is a contract CNC machining and OEM fabrication supplier of custom Grade 5 (Ti-6Al-4V) and Grade 2 titanium snowmobile parts: rolled-thread primary clutch bolts, CNC machined jackshafts and clutch weight pins, chassis and ski bolt kits, steering posts, torque arms, suspension spindles, titanium mufflers and exhaust springs. We manufacture strictly for powersports aftermarket brands, distributors and race teams; we do not sell retail kits to individual riders.',
};

/** B2B guardrail strip rendered under the direct answer (visible, not a comment). */
export const SNOWMOBILE_SCOPE_NOTES = [
  'Contract CNC machining & OEM fabrication only — no retail consumer sales, no rider-direct kits.',
  'No friction or torque K-factor values are published: end users must follow the chassis OEM torque specification and anti-seize guidelines.',
  'Mutual NDA is signed before any drawing is reviewed; drawings are never reused or added to a catalogue.',
];

export const SNOWMOBILE_PAINPOINTS: {
  eyebrow: string;
  title: string;
  intro: string;
  items: SnowmobilePainPoint[];
} = {
  eyebrow: 'Engineering pain points',
  title: 'Where Standard Snowmobile Hardware Fails — and How We Control It',
  intro:
    'Four failure modes reported on mountain sleds and race chassis, and the specific machining control we apply to each one. All four are verified at DFM against your drawing before a chip is cut.',
  items: [
    {
      num: '01',
      title: 'Sub-Zero Impact & Unsprung Mass',
      pain:
        'Alloy-steel hardware carries unnecessary mass into the skid and front suspension, and -40 °C service is where thin-section steel hardware loses the margin engineers assumed at room temperature.',
      control:
        'Grade 5 Ti-6Al-4V delivers ~42% weight savings versus alloy steel without adding low-temperature brittleness, matched to mountain sidehilling and hillclimb racing duty. Machining parameters and stress relief are set for the sub-zero service window.',
      spec: 'Ti-6Al-4V · ~42% lighter than alloy steel · -40 °C duty',
    },
    {
      num: '02',
      title: 'Road-Transport Brine Corrosion',
      pain:
        'Winter road salt and brine attack plated steel fasteners in transit and on deck, producing rust seizure at the exact threads a technician has to remove at the trailhead.',
      control:
        'Ti-6Al-4V is self-passivating — the surface oxide re-forms after each cut, so a bare or anodized titanium fastener does not rust to its mating part and needs no sacrificial plating to survive brine exposure.',
      spec: 'Self-passivating TiO2 surface · no plating to chip',
    },
    {
      num: '03',
      title: 'High-Vibration Thread Fatigue',
      pain:
        'Primary clutch bolts and ski spindle hardware see continuous two-stroke vibration; a cut thread severs the grain flow along the shank and the notch becomes the initiation point.',
      control:
        'Cold-rolled thread forming is applied to primary clutch bolts and ski spindle hardware so the grain flow stays continuous around the thread root; under-head fillets are ground to the drawing radius rather than left as a turning step.',
      spec: 'Cold-rolled threads · ground under-head fillet',
    },
    {
      num: '04',
      title: 'Turbo Exhaust Thermal Loads',
      pain:
        'Grade 1 / Grade 2 titanium mufflers ("quiet cans") and turbo outlet pipes become brittle in the heat-affected zone if oxygen is present during welding, and a contaminated weld fails from the inside out.',
      control:
        'Mufflers, turbo outlet pipes and spring tabs are welded with argon back-purged pulse TIG inside a fixture, so the weld root and HAZ stay shielded; weld colour is inspected against a reference coupon before the part is released.',
      spec: 'Grade 1 / Grade 2 · argon back-purged Pulse TIG',
    },
  ],
};

/** Outbound Tier-1 links (semantic neighbours + conversion path). */
export const SNOWMOBILE_RELATED: SnowmobileRelatedLink[] = [
  { name: 'Titanium Parts Hub', href: '/parts/', relation: 'Parts hub' },
  { name: 'Titanium CNC Parts', href: '/parts/titanium-cnc-parts/', relation: 'Process' },
  { name: 'Grade 5 Titanium (Ti-6Al-4V)', href: '/materials/grade-5/', relation: 'Material' },
  { name: 'Grade 2 Titanium (Commercially Pure)', href: '/materials/grade-2/', relation: 'Material' },
  {
    name: '3/4/5-axis CNC Machining',
    href: '/titanium-cnc-machining-services/3-5-axis-cnc-machining/',
    relation: 'Process',
  },
  { name: 'Titanium Surface Treatment', href: '/titanium-surface-treatment/', relation: 'Finishing' },
  { name: 'Titanium Standard Fasteners', href: '/standard-parts/fasteners/', relation: 'Fasteners' },
  { name: 'Request a Quote', href: '/rfq/', relation: 'Get a quote' },
];
