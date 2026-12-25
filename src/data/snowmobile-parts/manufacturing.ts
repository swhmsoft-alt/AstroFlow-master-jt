/**
 * src/data/snowmobile-parts/manufacturing.ts — Module 5: 4-stage workflow,
 * QA bento grid and the Grade 5 / 7075-T6 / 4140 comparison table.
 */
import type {
  SnowmobileBentoCell,
  SnowmobileComparisonRow,
  SnowmobileProcessStep,
} from './types';

export const SNOWMOBILE_MANUFACTURING = {
  title: 'Four Stages from NDA to Pre-Season Delivery',
  intro:
    'Each stage produces a document your engineering or procurement team can hold us to. Program slots are scheduled against the March–July pre-season build window.',
  steps: [
    {
      step: '01',
      title: 'NDA & DFM Review',
      duration: '24 working hours',
      desc:
        'A mutual NDA is signed first. Our engineers then review your STEP, IGES, X_T or SolidWorks model for roll-thread feasibility, under-head fillet radius, thin-wall distortion risk and the bearing / spline tolerances you specified.',
      deliverable: 'DFM report + feasibility and lead-time confirmation, signed quotation within 48 h',
    },
    {
      step: '02',
      title: '1-Piece Rapid Prototyping',
      duration: '7–12 business days',
      desc:
        'The first article is machined from certified Grade 5 stock and shipped with a full EN 10204 3.1 material test report and a CMM full-dimension inspection report, ready for your test team to fit on the chassis.',
      deliverable: 'First article + EN 10204 3.1 MTC + CMM report',
    },
    {
      step: '03',
      title: 'PVD / Anodizing & Kit Branding',
      duration: '3–8 working days',
      desc:
        'Once the test article is validated, parts go through anodizing or PVD against a signed colour sample, laser marking is applied, and hardware is assembled into per-chassis kits with your private-label packaging.',
      deliverable: 'Finished, branded parts packed per chassis kit configuration',
    },
    {
      step: '04',
      title: 'Pre-Season Batch Delivery',
      duration: 'March–July build window',
      desc:
        'Production batches of 50–1,000+ pcs run 4–6 weeks after drawing sign-off and are scheduled into the pre-season window so distributors have stock before the first snow.',
      deliverable: 'Batch delivery against the agreed pre-season schedule',
    },
  ] as SnowmobileProcessStep[],
  bento: [
    {
      title: 'Material certification',
      value: 'EN 10204 3.1',
      desc: 'Mill test certificates issued per heat and linked to the shipment.',
    },
    {
      title: 'Dimensional control',
      value: 'CMM',
      desc: 'Bearing seats, splines and interface features measured on a coordinate measuring machine.',
    },
    {
      title: 'Quality system',
      value: 'AS9100D / IATF 16949 / ISO 9001',
      desc: 'Certified quality management applied to powersports hardware production.',
    },
    {
      title: 'Thread verification',
      value: 'Thread Go/No-Go',
      desc: 'Rolled threads checked with go/no-go gauges before the lot is released.',
    },
    {
      title: 'Traceability',
      value: 'Heat → Lot → Part',
      desc: 'Every part traceable back to the heat number on the certificate.',
    },
    {
      title: 'Confidentiality',
      value: 'Mutual NDA',
      desc: 'Signed before any geometry is reviewed; files are never reused.',
    },
  ] as SnowmobileBentoCell[],
  comparison: {
    title: 'Grade 5 Titanium vs 7075-T6 Aluminium vs 4140 Chromoly Steel',
    intro:
      'The material decision is frozen with the drawing, so it is worth stating the trade-off explicitly rather than in a footnote.',
    columns: ['Property', 'Grade 5 Titanium (Ti-6Al-4V)', '7075-T6 Aluminium', '4140 Chromoly Steel'],
    rows: [
      {
        property: 'Density',
        ti: '4.43 g/cm³',
        alu: '2.81 g/cm³',
        steel: '7.85 g/cm³',
      },
      {
        property: 'Yield strength',
        ti: '880 MPa (annealed)',
        alu: '503 MPa',
        steel: '655–1,035 MPa (quenched & tempered)',
      },
      {
        property: 'Sub-zero ductility at -40 °C',
        ti: 'Retains ductility; no ductile-to-brittle transition',
        alu: 'Strength and fracture toughness fall as temperature drops',
        steel: 'Ductile-to-brittle transition risk in hardened sections',
      },
      {
        property: 'Road brine corrosion resistance',
        ti: 'Self-passivating TiO₂ layer — no rust seizure',
        alu: 'Pitting; anodize or coating required',
        steel: 'Rusts; needs plating or coating that can chip',
      },
      {
        property: 'Achievable tolerance',
        ti: '±0.005 mm to ±0.05 mm',
        alu: '±0.02 mm typical',
        steel: '±0.01 mm typical, grinding for tighter bands',
      },
    ] as SnowmobileComparisonRow[],
    footnote:
      'Grade 5 titanium is ~42% lighter than alloy steel at the same volume. No friction or torque K-factor values are published here: clamping loads for every fastener above must be taken from the chassis OEM torque specification, applied with the anti-seize guidance for the mating material.',
  },
};
