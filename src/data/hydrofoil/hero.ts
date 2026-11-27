/**
 * src/data/hydrofoil/hero.ts — Module 1 + SEO metadata.
 */
import type { HydrofoilRelatedLink } from './types';

export const HYDROFOIL_SEO = {
  pageTitle:
    'Titanium Hydrofoil Fuselage & Marine Hardware | Custom Grade 5 CNC Machining | BOZE',
  metaDescription:
    'Custom Grade 5 (Ti-6Al-4V) titanium hydrofoil fuselages and marine hardware: 5-axis hydrodynamic contouring, ±0.005 mm connection interfaces, quick-lock T-nuts, barrel nuts and T30 Torx bolts. 1-piece prototypes to OEM batch.',
  navName: 'Titanium Hydrofoil Parts',
  breadcrumbName: 'Titanium Hydrofoil Fuselage & Hardware',
};

export const HYDROFOIL_HERO = {
  badge: 'Hydrofoil OEM Program',
  h1: 'Custom CNC Machined Grade 5 Titanium Hydrofoil Fuselages & Marine Hardware',
  subtitle:
    'Engineered for ultra-low hydrodynamic drag, zero-play mast-to-wing connections and 100% saltwater corrosion resistance. From 1-piece rapid R&D prototypes to OEM batch production for Wingfoil, eFoil, prone and parawing brands.',
  image: '/images/products/hydrofoil/hydrofoil-fuselage-hero.webp',
  imageAlt:
    'Grade 5 titanium hydrofoil fuselage with continuous hydrodynamic contour, machined mast interface and front-wing saddle',
  trustBadges: [
    { value: 'Ti-6Al-4V (Grade 5)', label: 'Certified with EN 10204 3.1 MTC' },
    { value: '±0.005 mm', label: 'Connection interface tolerance' },
    { value: '5-axis', label: 'Hydrodynamic contouring' },
    { value: 'NDA · 7-day', label: 'Prototype turnaround' },
  ],
  stats: [
    { value: '1 pc', label: 'Prototype MOQ' },
    { value: '30 pcs', label: 'Production MOQ (fuselage)' },
    { value: '24 h', label: 'DFM response' },
    { value: '120+', label: 'CNC machining centers' },
  ],
  primaryCta: { label: 'Upload CAD for DFM & Quote', href: '/rfq/' },
  secondaryCta: { label: 'Request Sample Kit', href: '/rfq/?kit=1' },
  directAnswer:
    'BOZE manufactures Grade 5 Ti-6Al-4V hydrofoil fuselages and titanium foil hardware strictly to your CAD: one-piece 5-axis contoured fuselages, quick-lock and standard track T-nuts, barrel nuts and unified T30 Torx bolt sets, each shipped with EN 10204 3.1 material certification and a CMM dimensional report.',
};

/** Outbound Tier-1 links (semantic neighbours + conversion path). */
export const HYDROFOIL_RELATED: HydrofoilRelatedLink[] = [
  { name: 'Titanium Marine Parts', href: '/parts/titanium-marine-parts/', relation: 'parent-vertical' },
  { name: 'Titanium CNC Parts', href: '/parts/titanium-cnc-parts/', relation: 'process' },
  { name: 'Grade 5 Titanium (Ti-6Al-4V)', href: '/materials/grade-5/', relation: 'material' },
  { name: '5-Axis CNC Machining', href: '/titanium-cnc-machining-services/3-5-axis-cnc-machining/', relation: 'process' },
  { name: 'Titanium Surface Treatment', href: '/titanium-surface-treatment/', relation: 'finishing' },
  { name: 'Request a Quote', href: '/rfq/', relation: 'conversion' },
];
