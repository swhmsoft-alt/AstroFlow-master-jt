/**
 * src/data/sensor-housings/materials.ts — Modules 5, 6.
 *
 *  5 Materials — Grade 2 vs Grade 5 selection reasoning
 *  6 Machining — turning / milling / multi-axis / boring / threads / grooves
 *
 * No grade is presented as universally superior, and no process is claimed
 * that the site does not already document elsewhere.
 */
import type { SensorHousingGrade, SensorHousingProcess } from './types';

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
