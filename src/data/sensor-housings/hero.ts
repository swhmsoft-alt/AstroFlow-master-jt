/**
 * src/data/sensor-housings/hero.ts — Module 1 (hero + SEO) and the scope
 * guardrails rendered under the direct answer.
 */
import type { SensorHousingRelatedLink, SensorHousingStat } from './types';

export const SENSOR_HOUSING_SEO = {
  pageTitle: 'Custom Titanium Sensor Housing | CNC Machining | BOZE',
  metaDescription:
    'Custom CNC machined titanium sensor housings for subsea and industrial applications. Drawing-based manufacturing, precision features, dimensional inspection and material traceability.',
  navName: 'Custom Titanium Sensor Housings',
  breadcrumbName: 'Custom Titanium Sensor Housings',
};

export const SENSOR_HOUSING_HERO = {
  badge: 'Drawing-based CNC program',
  h1: 'Custom Titanium Sensor Housings for Subsea and Industrial Sensors',
  subtitle:
    'BOZE manufactures custom titanium sensor housings and precision-machined enclosures based on customer drawings and engineering specifications. From cylindrical housings and threaded end caps to sensor mounting bores, sealing grooves and connector interfaces, we machine titanium components for subsea, marine and industrial sensing applications.',
  image: '/images/titanium-sensor-housings/custom-cnc-titanium-sensor-housing-o-ring-grooves.webp',
  imageAlt:
    'Two engineers in navy lab coats and blue nitrile gloves measuring machined cylindrical housings on a black granite surface plate — stepped bores, counterbores, an external thread and a circumferential O-ring groove — with a coordinate measuring machine probe, a dial indicator on a stand and a digital micrometer on the bench',
  imageCaption:
    'Illustrative of the machining and metrology environment these housings are produced in. The components shown are machined metal parts photographed in a metrology laboratory — not a specific customer sensor housing and not a pressure-qualified assembly.',
  stats: [
    { value: 'Gr.2 / Gr.5', label: 'Titanium grades quoted' } as SensorHousingStat,
    { value: '3–5 axis', label: 'CNC turning & milling' } as SensorHousingStat,
    { value: 'CMM', label: 'Dimensional inspection' } as SensorHousingStat,
    { value: '24 h', label: 'Drawing & DFM review' } as SensorHousingStat,
  ],
  trustBadges: [
    { value: 'AS9100D · IATF 16949', label: 'Certified quality systems' },
    { value: 'EN 10204 3.1 MTC', label: 'Material certificate on request' },
    { value: '±0.005 mm to ±0.05 mm', label: 'Typical machined tolerance band' },
    { value: 'Drawing-based', label: 'Manufactured to customer drawings only' },
  ],
  primaryCta: { label: 'Request a Quote', href: '/rfq/' },
  secondaryCta: { label: 'Submit Your Drawing', href: '/rfq/?product=titanium-sensor-housing' },
  directAnswer:
    'BOZE — Baoji Boze Metal Products Co., Ltd., Baoji, Shaanxi, China — CNC machines custom titanium sensor housings and precision-machined enclosures from customer drawings: cylindrical and stepped housing bodies, threaded end caps, internal bores and mounting seats, O-ring grooves, sealing surfaces and connector interfaces. We manufacture the housing COMPONENT in Grade 2 commercially pure titanium or Grade 5 Ti-6Al-4V. Sensor design, pressure rating, depth rating and system qualification remain with the customer\u2019s engineering authority.',
};

/**
 * B2B scope guardrails rendered as a visible list under the direct answer.
 * These sentences are the page's honest-positioning boundary (Answer Module ②).
 */
export const SENSOR_HOUSING_SCOPE_NOTES = [
  'Contract machining of the housing component only — BOZE does not manufacture, assemble or sell complete sensors or underwater instruments.',
  'Final housing design, pressure rating, depth rating and system qualification remain subject to the customer\u2019s engineering approval.',
  'Dimensional inspection is not a pressure qualification: pressure and leak testing are separate customer-approved activities.',
  'Every feature is machined to the customer\u2019s drawing and approved revision; drawings are never reused or added to a catalogue.',
];

/** Outbound Tier-1 links (semantic neighbours + conversion path). */
export const SENSOR_HOUSING_RELATED: SensorHousingRelatedLink[] = [
  { name: 'Titanium Parts Hub', href: '/parts/', relation: 'Parts hub' },
  { name: 'Titanium CNC Parts', href: '/parts/titanium-cnc-parts/', relation: 'Process' },
  { name: 'Grade 2 Titanium (Commercially Pure)', href: '/materials/grade-2/', relation: 'Material' },
  { name: 'Grade 5 Titanium (Ti-6Al-4V)', href: '/materials/grade-5/', relation: 'Material' },
  {
    name: '3 / 4 / 5-Axis CNC Machining',
    href: '/titanium-cnc-machining-services/3-5-axis-cnc-machining/',
    relation: 'Process',
  },
  {
    name: 'CNC Turning & Milling of Housing',
    href: '/products/capabilities/cnc-turning--milling-of-housing/',
    relation: 'Capability',
  },
  {
    name: 'Dimensional Inspection (CMM)',
    href: '/products/capabilities/100-dimensional-inspection-cmm/',
    relation: 'Inspection',
  },
  { name: 'CMM Equipment', href: '/equipment/cmm/', relation: 'Equipment' },
  { name: 'Titanium Surface Treatment', href: '/titanium-surface-treatment/', relation: 'Finishing' },
  { name: 'Request a Quote', href: '/rfq/', relation: 'Get a quote' },
];
