/**
 * src/data/hydrofoil/manufacturing.ts — Module 5: 5-axis manufacturing & QC.
 */
import type {
  HydrofoilBentoCell,
  HydrofoilComparisonRow,
  HydrofoilProcessStep,
} from './types';

export const HYDROFOIL_MANUFACTURING = {
  title: '5-Axis Manufacturing & Quality Control',
  intro:
    'Four agile stages from a signed NDA to a replenishment shipment. Each stage produces a document your engineering or procurement team can hold us to.',
  steps: [
    {
      step: '01',
      title: 'NDA & DFM Review',
      duration: '24 working hours',
      desc:
        'A mutual NDA is signed first. Our engineers then review your STEP, IGES, X_T or SolidWorks model for streamline tool-path optimization, thin-wall distortion risk and achievability of the interface tolerances you specified.',
      deliverable: 'DFM report + feasibility and lead-time confirmation',
    },
    {
      step: '02',
      title: '1-Piece Rapid Prototyping',
      duration: '7–10 working days',
      desc:
        'The first article is machined from certified Grade 5 stock and shipped with a full EN 10204 3.1 material test report and a three-coordinate (CMM) full-dimension inspection report, ready for your test team to take on the water.',
      deliverable: 'First article + EN 10204 3.1 MTC + CMM report',
    },
    {
      step: '03',
      title: 'Branding & Finishing',
      duration: '3–8 working days',
      desc:
        'Once the test article is validated, we apply glass bead blasting, mirror polish, multi-colour anodizing or PVD, and laser-engrave your brand mark. Parts can be packed as a complete per-bike kit.',
      deliverable: 'Branded, finished parts packed per kit configuration',
    },
    {
      step: '04',
      title: 'VMI Stock & Replenishment',
      duration: '5-day replenishment',
      desc:
        'High-turnover T-nuts, M6/M8 screws and barrel nuts move onto a safety-stock agreement so replenishment is a scheduled top-up rather than a new production cycle.',
      deliverable: 'Scheduled replenishment against a safety-stock agreement',
    },
  ] as HydrofoilProcessStep[],
  bento: [
    {
      title: 'Material certification',
      value: 'EN 10204 3.1',
      desc: 'Mill test certificates issued per heat and linked to the shipment.',
    },
    {
      title: 'Dimensional control',
      value: 'CMM',
      desc: 'Interface features measured on a coordinate measuring machine, report attached.',
    },
    {
      title: 'Quality system',
      value: 'AS9100D / ISO 9001',
      desc: 'Aerospace-grade quality management extended to foil hardware production.',
    },
    {
      title: 'Surface finish',
      value: 'Ra 0.2 – 3.2 µm',
      desc: 'Anodizing, PVD, bead blast and polish verified against your finish callout.',
    },
    {
      title: 'Traceability',
      value: 'Heat → lot → part',
      desc: 'Every part traceable back to the heat number on the certificate.',
    },
    {
      title: 'Confidentiality',
      value: 'NDA',
      desc: 'Mutual NDA before any geometry is reviewed; files are not reused.',
    },
  ] as HydrofoilBentoCell[],
  comparison: {
    title: 'Why Grade 5 Titanium Instead of 7075 Aluminium or Carbon',
    intro:
      'The material choice is decided once and cannot be changed after the design is frozen — so it is worth being explicit about the trade-off.',
    columns: ['Property', 'Ti-6Al-4V (Grade 5)', '7075-T6 Aluminium', 'Carbon fibre'],
    rows: [
      {
        property: 'Stiffness (elastic modulus)',
        ti: '114 GPa',
        alu: '73 GPa',
        carbon: '70–140 GPa (layup dependent)',
      },
      {
        property: 'Saltwater corrosion',
        ti: 'None — self-passivating',
        alu: 'Pitting, needs protection',
        carbon: 'None',
      },
      {
        property: 'Galvanic coupling with carbon',
        ti: 'Electrochemically compatible',
        alu: 'Not compatible',
        carbon: 'Reference material',
      },
      {
        property: 'Machinability',
        ti: 'Low — rigid setups, high-feed strategies',
        alu: 'Good',
        carbon: 'Not machinable',
      },
      {
        property: 'Achievable interface tolerance',
        ti: '±0.005 mm',
        alu: '±0.02 mm typical',
        carbon: 'Machined insert required',
      },
    ] as HydrofoilComparisonRow[],
    footnote:
      'Carbon fibre remains the best choice for the mast and wing structures themselves; titanium is the correct choice for every interface that touches them.',
  },
};
