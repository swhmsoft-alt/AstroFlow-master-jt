/**
 * src/data/sensor-housings/inspection.ts — Modules 7 (+8).
 *
 * Module 7 is the technical differentiation section of the page: inspection
 * planning driven by the drawing-defined critical-to-quality characteristics.
 *
 * Hard boundary stated on the page:
 *   dimensional inspection  ≠  pressure qualification.
 * Nothing here promises a depth rating, a pressure rating or a leak test.
 */
import type { SensorHousingInspectionRow } from './types';

export const SENSOR_HOUSING_INSPECTION = {
  h2: 'Inspection Planning for Titanium Sensor Housings',
  intro:
    'Dimensional inspection is planned around the drawing-defined critical-to-quality characteristics of each housing. The plan follows the drawing tolerances and customer specifications — it is agreed during drawing review, not assumed.',
  ctqTitle: 'What CTQ means here',
  ctqBody:
    'Critical-to-quality (CTQ) characteristics are the drawing features whose variation would change how the housing fits, seals or mounts. They are identified from the customer drawing first, then each one is assigned a measuring method, so the inspection report answers the drawing rather than a generic checklist.',
  matrixTitle: 'Inspection matrix — characteristic, focus, method',
  matrixNote:
    'The matrix is the planning frame. The method actually applied to a given order depends on the tolerances on that drawing, the feature size and the metrology reached by the feature.',
  rows: [
    { characteristic: 'Housing body', focus: 'OD, ID, length', method: 'Dimensional measurement' },
    { characteristic: 'Internal bore', focus: 'Diameter, position', method: 'Bore measurement / CMM' },
    { characteristic: 'Wall thickness', focus: 'Minimum thickness, uniformity', method: 'Suitable thickness measurement' },
    { characteristic: 'Threads', focus: 'Size, pitch, fit', method: 'Thread gauges' },
    { characteristic: 'O-ring grooves', focus: 'Width, depth, location', method: 'CMM / calibrated gauges' },
    { characteristic: 'Sealing surfaces', focus: 'Surface finish, flatness', method: 'Roughness measurement / suitable metrology' },
    { characteristic: 'Connector interface', focus: 'Position, alignment', method: 'CMM' },
    { characteristic: 'Mounting features', focus: 'Location and dimensions', method: 'CMM / dimensional gauges' },
  ] as SensorHousingInspectionRow[],
  methodsTitle: 'Inspection equipment',
  methodsBody:
    'Coordinate measuring machines, calibrated dimensional instruments, thread gauges, surface roughness measurement and other suitable inspection equipment are selected according to the specified characteristics.',
  traceabilityNote:
    'Material verification and heat/lot traceability can be incorporated into the inspection documentation according to the order requirements.',
  separationTitle: 'Dimensional inspection is not a pressure qualification',
  separationBody:
    'Pressure testing and leak testing are separate qualification activities. Their procedures and acceptance criteria must be defined and approved by the customer before execution. A dimensional report confirms the geometry on the drawing — it does not certify pressure resistance, sealing performance under pressure, or subsea operating depth.',
  image: '/images/hreo/hero-cmm-precision-inspection-titanium-capabilities.webp',
  imageAlt:
    'Metrology laboratory: two engineers in navy work coats reviewing a tablet beside a large machined metal housing with multiple circular bores, with a coordinate measuring machine probe positioned over the part and gauge pins and a height gauge on the bench',
  imageCaption:
    'BOZE dimensional inspection environment — CMM probing of a machined housing and hand metrology on the bench. Illustrative of the metrology setup; not a photograph of a customer sensor housing inspection.',
};
