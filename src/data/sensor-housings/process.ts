/**
 * src/data/sensor-housings/process.ts — Modules 8, 9.
 *
 *  8 Quality documentation — what can be supplied, subject to order requirements
 *  9 Custom manufacturing  — the six-step drawing-to-delivery process
 *
 * Documentation items are all conditional ("may include" / "according to
 * project requirements"). No certificate, test report or documentation
 * guarantee is invented here.
 */
import type { SensorHousingProcessStep } from './types';

export const SENSOR_HOUSING_DOCUMENTATION = {
  h2: 'Material Traceability and Inspection Documentation',
  intro:
    'Depending on project requirements, manufacturing documentation may include the following items.',
  items: [
    { name: 'Material certificates', detail: 'Mill / material certification for the supplied stock, issued with the order.' },
    { name: 'Material identification and traceability records', detail: 'Heat / lot traceability recorded against the components produced.' },
    { name: 'Dimensional inspection reports', detail: 'Measured values against the drawing-defined characteristics.' },
    { name: 'First-article inspection records', detail: 'First-article record where the project requires one.' },
    { name: 'Surface inspection records', detail: 'Visual and, where specified, surface-finish records.' },
    { name: 'Approved test reports, where applicable', detail: 'Only for tests the customer has defined and approved before execution.' },
  ],
  note:
    'Documentation requirements are confirmed during drawing review and order preparation. Pressure and leak test reports are not part of dimensional inspection — they are separate, customer-approved activities.',
};

export const SENSOR_HOUSING_PROCESS = {
  h2: 'Custom Titanium Sensor Housing Manufacturing',
  intro:
    'BOZE supports drawing-based manufacturing for custom titanium sensor housing components. BOZE does not design the customer\u2019s complete sensor or pressure system.',
  steps: [
    {
      step: '01',
      title: 'Submit your drawing',
      desc: 'Send your technical drawing and material requirements (STEP / IGES / PDF / ZIP).',
      output: 'Drawing + material + acceptance requirements received.',
    },
    {
      step: '02',
      title: 'Drawing & manufacturability review',
      desc: 'Review component geometry and manufacturing feasibility against the drawing and its tolerances.',
      output: 'DFM feedback on reachable features, datums and inspection points.',
    },
    {
      step: '03',
      title: 'Confirm material & specifications',
      desc: 'Confirm material, specifications and inspection requirements before any machining starts.',
      output: 'Agreed grade, revision, inspection plan and documentation scope.',
    },
    {
      step: '04',
      title: 'CNC manufacture',
      desc: 'Manufacture according to the approved drawing and revision.',
      output: 'Machined housing components held to the drawing.',
    },
    {
      step: '05',
      title: 'Inspection',
      desc: 'Inspect and document the finished components against the drawing-defined characteristics.',
      output: 'Dimensional inspection record per the agreed plan.',
    },
    {
      step: '06',
      title: 'Documentation & delivery',
      desc: 'Documentation package and delivery per the order requirements.',
      output: 'Parts + the documentation agreed at step 03.',
    },
  ] as SensorHousingProcessStep[],
  boundaryNote:
    'We work from customer-provided drawings and specifications. Final product design, pressure rating and system qualification remain subject to the customer\u2019s engineering approval.',
};
