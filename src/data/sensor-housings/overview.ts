/**
 * src/data/sensor-housings/overview.ts — Modules 2, 3, 4.
 *
 *  2 Overview     — what a machined sensor housing is and its typical features
 *  3 Types        — housing families and how their component requirements differ
 *  4 Applications — where these housings are fitted
 *
 * Written as "component requirements / drawing-defined" language: BOZE
 * supplies the machined component, the customer owns the design authority.
 */
import type { SensorHousingApplication, SensorHousingType } from './types';

export const SENSOR_HOUSING_OVERVIEW = {
  h2: 'Titanium Sensor Housing Manufacturing',
  intro:
    'A sensor housing provides a mechanical enclosure for sensing elements, internal components and associated connections. Its geometry depends on the sensor design, installation method and operating environment.',
  featuresTitle: 'Typical machined features',
  features: [
    'Cylindrical and stepped housing bodies.',
    'Internal bores and precision mounting seats.',
    'Threaded end caps and connection interfaces.',
    'O-ring grooves and sealing surfaces.',
    'Cable and connector openings.',
    'Mounting and positioning features.',
  ],
  basisNote:
    'BOZE manufactures these components according to customer-supplied drawings, specifications and approved revisions.',
  image: '/images/titanium-sensor-housings/cnc-machined-titanium-sensor-enclosure-flange-threads.webp',
  imageAlt:
    'CNC machined cylindrical sensor enclosure on a brushed metal bench: a stepped body with a broad circular flange drilled with axial mounting holes, a raised concentric boss on top, turned grooves around the lower body and a central axial bore with internal threads, all edges chamfered',
  imageCaption:
    'Illustrative of the machined feature set a sensor housing body can carry — flange with mounting holes, stepped cylindrical body, turned grooves and a threaded axial bore. Not a specific customer housing and not a part drawing.',
};

export const SENSOR_HOUSING_TYPES = {
  h2: 'Types of Titanium Sensor Housings',
  intro:
    'The four families below are not different product lines — they are the same machining contract applied to different sets of drawing-defined requirements.',
  items: [
    {
      num: '01',
      name: 'Titanium Pressure Sensor Housings',
      body:
        'Machined enclosures for pressure sensing assemblies, with geometry and interfaces defined by the customer\u2019s pressure boundary design.',
      focus:
        'Component requirements: bore-to-thread concentricity, sealing-face finish and groove geometry are set by the pressure boundary drawing.',
    },
    {
      num: '02',
      name: 'Subsea Sensor Housings',
      body:
        'Titanium components for underwater sensing equipment, including housing bodies, end caps and connection interfaces.',
      focus:
        'Component requirements: corrosion-resistant material selection, sealed interfaces and connector geometry. Depth rating stays with the customer\u2019s qualification.',
    },
    {
      num: '03',
      name: 'Depth and Temperature Sensor Housings',
      body: 'Custom-machined enclosures for depth and temperature sensing equipment.',
      focus:
        'Component requirements: sensing-element seating, thermal path geometry and cable entry are all drawing-defined.',
    },
    {
      num: '04',
      name: 'Industrial Sensor Enclosures',
      body: 'Precision titanium housings and mounting components for industrial sensing systems.',
      focus:
        'Component requirements: mounting features, positioning datums and connector orientation for process and control installations.',
    },
  ] as SensorHousingType[],
};

export const SENSOR_HOUSING_APPLICATIONS = {
  h2: 'Applications of Titanium Sensor Housings',
  intro:
    'Titanium selection and housing design must be matched to the actual operating environment and engineering requirements.',
  items: [
    { name: 'Subsea monitoring systems', detail: 'Housing bodies, end caps and connection interfaces for seabed instrumentation.' },
    { name: 'ROV and AUV instrumentation', detail: 'Compact machined enclosures and mounting components for vehicle-borne sensors.' },
    { name: 'Oceanographic measurement equipment', detail: 'Machined titanium housings for deployed measurement packages.' },
    { name: 'Underwater pressure and depth sensors', detail: 'Housings whose geometry follows the customer\u2019s pressure boundary design.' },
    { name: 'Marine environmental monitoring', detail: 'Corrosion-resistant machined enclosures for coastal and offshore monitoring.' },
    { name: 'Industrial measurement and control equipment', detail: 'Precision housings and mounting components for process sensing systems.' },
  ] as SensorHousingApplication[],
};
