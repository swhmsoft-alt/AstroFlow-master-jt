/**
 * src/data/sensor-housings/drawing-review.ts — Module 6b (before inspection).
 *
 * The DFM / drawing-review checklist. It exists to make the Build-to-Print
 * boundary concrete: BOZE reviews the drawing, asks about what is missing and
 * machines to the approved revision — it does not fill in design intent on the
 * customer's behalf.
 *
 * Every row is an omission that is commonly found on sensor housing drawings.
 * Nothing here promises a tolerance, a pressure rating or a test.
 */
import type { SensorHousingReviewRow } from './types';

export const SENSOR_HOUSING_DRAWING_REVIEW = {
  eyebrow: 'Drawing review',
  h2: 'Drawing Review Checklist',
  intro:
    'The drawing is reviewed against the items below before machining. Where a callout is missing or ambiguous we ask for it rather than assume a value — the review is where most open questions are closed.',
  columns: ['Drawing item', 'What we check', 'Typical omission'],
  rows: [
    {
      item: 'Sealing faces',
      check: 'A localized roughness, flatness and damage-limit callout on the sealing land itself.',
      omission: 'Only a global tolerance or a general surface note — no callout tied to the sealing face.',
    },
    {
      item: 'O-ring grooves',
      check: 'Groove width, depth, corner / fillet radius, tolerance, and the groove standard the design follows (e.g. ISO 3601).',
      omission: 'Groove dimensioned without a fillet or tolerance, or without the standard it is designed to.',
    },
    {
      item: 'Threads',
      check: 'The thread system designation (Metric / NPT / UN) together with size, pitch, class and fit.',
      omission: 'A thread called out without its system — Metric, NPT and UN are not interchangeable.',
    },
    {
      item: 'End cap to housing stack-up',
      check: 'The tolerance stack between cap and housing that sets O-ring compression at assembly.',
      omission: 'No stack-up review, so the groove and the mating face can leave the O-ring under- or over-compressed.',
    },
    {
      item: 'Material callout',
      check: 'Grade, standard (e.g. ASTM B348) and condition (e.g. annealed).',
      omission: 'A generic “titanium” callout without grade, standard or condition.',
    },
  ] as SensorHousingReviewRow[],
  closing:
    'Send the drawing with these items and the review comes back with the questions that are actually still open.',
  cta: {
    label: 'Submit Your Drawing for Review',
    href: '/rfq/?product=titanium-sensor-housing',
  },
};
