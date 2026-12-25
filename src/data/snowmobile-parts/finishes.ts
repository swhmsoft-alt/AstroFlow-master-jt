/**
 * src/data/snowmobile-parts/finishes.ts — Module 4b: surface finish configurator.
 *
 * Option ids are shared with the existing FinishVisualizer island (SWATCH map)
 * so the React component is reused unchanged.
 */
import type { SnowmobileFinishOption } from './types';

export const SNOWMOBILE_FINISHES = {
  title: 'Surface Finish & Fastener Configuration',
  intro:
    'Select the part family and the surface finish. The panel returns the delivered specification and the commercial impact of each option — the values you would otherwise have to ask for by email.',
  defaultPart: 'clutch-bolt',
  options: [
    {
      id: 'natural-polished',
      label: 'Natural Machined',
      ra: 'Ra ≤ 0.2 µm',
      corrosion: 'Self-passivating oxide, no coating',
      appearance: 'Reflective titanium',
      costIndex: 'Baseline',
      leadTime: 'Baseline',
      note: 'The standard finish for chassis and clutch hardware: a uniform machined surface with no coating to chip under vibration.',
    },
    {
      id: 'anodized-black',
      label: 'Anodized Black',
      ra: 'Ra 0.8 – 1.6 µm',
      corrosion: 'Thicker oxide layer',
      appearance: 'Deep black, low glare',
      costIndex: '+20%',
      leadTime: '+3 working days',
      note: 'The most requested powersports colour — hides trail grime and keeps the fastener head readable in a kit layout.',
    },
    {
      id: 'anodized-gold',
      label: 'Anodized Gold',
      ra: 'Ra 0.8 – 1.6 µm',
      corrosion: 'Thicker oxide layer',
      appearance: 'Warm metallic gold',
      costIndex: '+25%',
      leadTime: '+4 working days',
      note: 'Premium branding colour, commonly paired with black anodized bolts in a private-label kit.',
    },
    {
      id: 'anodized-blue',
      label: 'Anodized Blue',
      ra: 'Ra 0.8 – 1.6 µm',
      corrosion: 'Thicker oxide layer',
      appearance: 'Deep blue',
      costIndex: '+25%',
      leadTime: '+4 working days',
      note: 'Brand-matching colour for teams and distributors that already carry a blue identity.',
    },
    {
      id: 'anodized-rainbow',
      label: 'Anodized Rainbow',
      ra: 'Ra 0.8 – 1.6 µm',
      corrosion: 'Thicker oxide layer',
      appearance: 'Colour-shift spectrum',
      costIndex: '+45%',
      leadTime: '+6 working days',
      note: 'Highest visual impact and the highest anodizing reject rate — batch colour control required against a signed sample.',
    },
    {
      id: 'pvd',
      label: 'PVD Coating',
      ra: 'Ra 0.2 – 0.8 µm',
      corrosion: 'Highest abrasion & brine resistance',
      appearance: 'Coloured metallic, hard surface',
      costIndex: '+60%',
      leadTime: '+8 working days',
      note: 'Recommended where fasteners see brine-soaked transport and repeated clutch service; the harder surface also reduces the risk of thread galling during assembly.',
    },
  ] as SnowmobileFinishOption[],
  footerNote:
    'Anodizing and PVD are batch processes: colour consistency is verified against a signed control sample before the batch is released. Surface finish does not replace the chassis OEM torque specification or the anti-seize guidance for installation.',
};
