/**
 * src/data/hydrofoil/hero.ts — Module 1 + SEO metadata.
 */
import type { HydrofoilRelatedLink } from './types';

export const HYDROFOIL_SEO = {
  pageTitle:
    'Titanium Hydrofoil Fuselage & Foil Hardware | Custom Grade 5 CNC Machining | BOZE',
  metaDescription:
    'Custom Grade 5 (Ti-6Al-4V) titanium hydrofoil fuselages and foil hardware for foiling equipment: 3/4/5-axis hydrodynamic contouring, ±0.005 mm to ±0.05 mm connection interfaces, quick-lock and standard track T-nuts, barrel nuts and DIN 7991 countersunk screws. MOQ 30 pcs, samples accepted.',
  navName: 'Titanium Hydrofoil Parts',
  breadcrumbName: 'Titanium Hydrofoil Fuselage & Foil Hardware',
};

export const HYDROFOIL_HERO = {
  badge: 'Hydrofoil OEM Program',
  h1: 'Custom CNC Machined Grade 5 Titanium Hydrofoil Fuselages & Foil Hardware',
  subtitle:
    'The titanium load-bearing body and the hardware that holds it together — for foiling equipment, not for boats. One-piece contoured fuselages with zero-play mast-to-wing interfaces, plus the track T-nuts, barrel nuts and DIN 7991 countersunk screws that make a foil system rigid and corrosion-free.',
  image: '/images/products/hydrofoil/hydrofoil-fuselage-hero.webp',
  imageAlt:
    'Grade 5 titanium hydrofoil fuselage — contoured body with front-wing connection fork, carbon mast socket and rear stabilizer mounting face',
  trustBadges: [
    { value: 'Ti-6Al-4V (Grade 5)', label: 'Certified with EN 10204 3.1 MTC' },
    { value: '±0.005 mm to ±0.05 mm', label: 'Connection interface tolerance' },
    { value: '3/4/5-axis', label: 'Hydrodynamic contouring' },
    { value: 'NDA · 7-day', label: 'Prototype turnaround' },
  ],
  stats: [
    { value: '30 pcs', label: 'MOQ · samples accepted' },
    { value: 'GR5', label: 'Ti-6Al-4V titanium alloy' },
    { value: '24 h', label: 'DFM response' },
    { value: '120+', label: 'CNC machining centers' },
  ],
  primaryCta: { label: 'Upload CAD for DFM & Quote', href: '/rfq/' },
  secondaryCta: { label: 'Request a Sample', href: '/rfq/?kit=1' },
  directAnswer:
    'BOZE manufactures Grade 5 Ti-6Al-4V hydrofoil fuselages and titanium foil hardware strictly to your CAD: precision Grade 5 titanium fuselages engineered for hydrofoils, kite foils and eFoils, titanium quick-lock T-nuts for hydrofoil box, titanium T-nuts for hydrofoil track system, titanium barrel nut for hydrofoils and eFoils, and hexagon socket countersunk head cap titanium screws — each shipped with EN 10204 3.1 material certification and a CMM dimensional report.',
};

/** Outbound Tier-1 links (semantic neighbours + conversion path). */
export const HYDROFOIL_RELATED: HydrofoilRelatedLink[] = [
  { name: 'Titanium Parts Hub', href: '/parts/', relation: 'Parts hub' },
  { name: 'Titanium CNC Parts', href: '/parts/titanium-cnc-parts/', relation: 'Process' },
  { name: 'Grade 5 Titanium (Ti-6Al-4V)', href: '/materials/grade-5/', relation: 'Material' },
  {
    name: '3/4/5-axis CNC Machining',
    href: '/titanium-cnc-machining-services/3-5-axis-cnc-machining/',
    relation: 'Process',
  },
  {
    name: 'Titanium Surface Treatment',
    href: '/titanium-surface-treatment/',
    relation: 'Finishing',
  },
  { name: 'Request a Quote', href: '/rfq/', relation: 'Get a quote' },
];
