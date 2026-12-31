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
import type {
  SensorHousingApplication,
  SensorHousingFeatureRow,
  SensorHousingType,
} from './types';

export const SENSOR_HOUSING_OVERVIEW = {
  h2: 'Titanium Sensor Housing Manufacturing',
  intro:
    'A sensor housing provides a mechanical enclosure for sensing elements, internal components and associated connections. Its geometry depends on the sensor design, installation method and operating environment.',
  featuresTitle: 'Typical machined features',
  featureColumns: ['Feature', 'Functional Role', 'Machining & QC Control Focus'],
  featureRows: [
    {
      feature: 'Cylindrical bodies & concentricity',
      role: 'Defines the housing datum axis and the seating geometry for the sensing element.',
      control:
        'Turned between centres or with steady-rest support; OD-to-ID concentricity, datum runout and step-to-step alignment held to the drawing; in-process probing before the part leaves the machine.',
    },
    {
      feature: 'Internal bores & deep-bore boring',
      role: 'Internal cavity for the sensor stack, electronics and mounting seats.',
      control:
        'Tool overhang and deflection control on deep bores; runout, coaxiality, bore diameter and position to the drawing; bore-to-thread and bore-to-groove alignment checked in the same datum.',
    },
    {
      feature: 'Threaded end caps & connection interfaces',
      role: 'Assembly and service access; makes the housing closeable.',
      control:
        'Thread system as designated on the drawing (Metric / NPT / UN); size, pitch, class and fit verified with thread gauges; thread relief and start position to the drawing.',
    },
    {
      feature: 'O-ring grooves',
      role: 'Seal compression and the fluid path between housing and cap.',
      control:
        'Groove width, depth and location to the drawing; edge and corner integrity (no burr, no undercut, corner radius per the referenced standard); surface protection against scratches and handling damage.',
    },
    {
      feature: 'Sealing faces',
      role: 'Static seal seating and the pressure-boundary contact path.',
      control:
        'Localized roughness where specified (e.g. Ra <= 0.4 um), flatness to the drawing, and scratch prevention — protective handling, no chuck or clamping marks on the sealing land.',
    },
    {
      feature: 'Wet-mate / bulkhead connector interfaces',
      role: 'Electrical or optical feedthrough into the housing.',
      control:
        'Connector pattern per the connector specification (e.g. SubConn-style): pitch circle diameter, hole position and anti-rotation alignment feature; port thread and face flatness to the drawing.',
    },
    {
      feature: 'Mounting & positioning features',
      role: "Installation datum and orientation in the customer's system.",
      control:
        'Hole position, orientation and flatness to the drawing; verified by CMM against the drawing datums.',
    },
  ] as SensorHousingFeatureRow[],
  featureNote:
    'Control focus follows the drawing: the tolerances, standards and inspection points that apply to a given housing are the ones called out on that drawing and its approved revision.',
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
  subseaContext:
    'Context only: customer drawings in this space commonly span shallow coastal service through 3,000 m–6,000 m hydrostatic environments. BOZE machines the housing to that drawing; depth and pressure qualification stay with the customer.',
};
