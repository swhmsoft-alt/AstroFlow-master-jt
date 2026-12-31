/**
 * src/data/sensor-housings/materials.ts — Modules 5, 6.
 *
 *  5 Materials — Grade 2 vs Grade 5 selection reasoning
 *  6 Machining — turning / milling / multi-axis / boring / threads / grooves
 *
 * No grade is presented as universally superior, and no process is claimed
 * that the site does not already document elsewhere.
 */
import type {
  SensorHousingGrade,
  SensorHousingProcess,
  SensorHousingPropertyRow,
} from './types';

export const SENSOR_HOUSING_MATERIALS = {
  h2: 'Titanium Grades for Sensor Housings',
  intro:
    'Grade 2 and Grade 5 are both potential material options. Neither is universally superior: the selection follows design loads, operating conditions, geometry, material specifications and customer requirements.',
  grades: [
    {
      code: 'Grade 2',
      name: 'Commercially Pure Titanium',
      consideredFor:
        'Considered for applications where corrosion resistance, material compatibility and formability are important.',
      decidedBySpec:
        'Appropriate where the drawing specifies commercially pure titanium for a corrosion-driven housing.',
    },
    {
      code: 'Grade 5',
      name: 'Titanium Alloy — Ti-6Al-4V',
      consideredFor:
        'Considered for applications requiring higher mechanical strength and structural performance.',
      decidedBySpec:
        'Appropriate where the drawing specifies a strength-driven housing, e.g. thin-wall sections carrying mechanical load.',
    },
  ] as SensorHousingGrade[],
  propertiesTable: {
    title: 'Reference mechanical properties — ASTM B348 (annealed condition)',
    columns: ['Property', 'Grade 2 (CP Ti)', 'Grade 5 (Ti-6Al-4V)', 'Basis'],
    rows: [
      {
        property: 'Tensile strength',
        grade2: '≥ 345 MPa (50 ksi) min',
        grade5: '≥ 895 MPa (130 ksi) min',
        basis: 'ASTM B348 minimum, annealed',
      },
      {
        property: 'Yield strength (0.2 % offset)',
        grade2: '≥ 275 MPa (40 ksi) min',
        grade5: '≥ 828 MPa (120 ksi) min',
        basis: 'ASTM B348 minimum, annealed',
      },
      {
        property: 'Elongation',
        grade2: '≥ 20 % min',
        grade5: '≥ 10 % min',
        basis: 'ASTM B348 minimum, annealed',
      },
      {
        property: 'Elastic modulus',
        grade2: '≈ 105 GPa',
        grade5: '≈ 114 GPa',
        basis: 'Typical reference value — not a B348 acceptance requirement',
      },
    ] as SensorHousingPropertyRow[],
    note: 'Reference ranges only, shown for the annealed condition. Actual values depend on product form, section size, condition and the specification revision invoked on the drawing; the drawing and its referenced standard govern. These figures are not a BOZE guarantee.',
  },
  bucklingNote: {
    title: 'Engineering note — elastic modulus and external-pressure buckling',
    body: 'Titanium’s elastic modulus (≈ 105–114 GPa) is roughly half that of steel, so thin-wall cylinders under external pressure are often governed by elastic buckling rather than by yield strength alone. Moving from Grade 2 to Grade 5 raises yield strength but does not proportionally raise stiffness, so it does not by itself justify thinner walls. What remains decisive is the D/t ratio, out-of-roundness and wall-thickness uniformity of the machined part, together with the customer’s own design verification. BOZE machines to the drawing and does not perform pressure-vessel design, buckling analysis or pressure qualification.',
  },
  note:
    'BOZE machines to the grade called out on the customer drawing. The material selection decision stays with the customer\u2019s engineering authority.',
};

export const SENSOR_HOUSING_MACHINING = {
  h2: 'CNC Machining of Titanium Sensor Housings',
  intro:
    'BOZE\u2019s titanium machining capabilities support the production of custom housing components and precision interfaces.',
  processes: [
    {
      name: 'CNC Turning',
      features: 'Cylindrical bodies, stepped profiles and threaded features.',
      note: 'Primary operation for axisymmetric housings and end caps.',
    },
    {
      name: 'CNC Milling',
      features: 'Mounting faces, slots and connector features.',
      note: 'Flats, port faces and orientation features machined from the turned blank or from solid.',
    },
    {
      name: 'Multi-axis Machining',
      features: 'Complex geometries and multiple feature orientations.',
      note: 'Used where connector ports and mounting features are not normal to a single datum.',
    },
    {
      name: 'Precision Boring',
      features: 'Internal bores and mounting seats.',
      note: 'Bores sized for the sensing element and seats defined by the drawing.',
    },
    {
      name: 'Thread Machining',
      features: 'Specified internal and external threads.',
      note: 'Thread form, class and fit per the drawing callout; verified with thread gauges.',
    },
    {
      name: 'Groove Machining',
      features: 'O-ring grooves and sealing features.',
      note: 'Groove width, depth and location held to the sealing design on the drawing.',
    },
  ] as SensorHousingProcess[],
  note:
    'Manufacturing processes are selected according to component geometry, drawing requirements and production feasibility.',
};
