/**
 * src/data/hydrofoil/finishes.ts — Module 4b: surface finish configurator.
 */
import type { HydrofoilFinishOption } from './types';

export const HYDROFOIL_FINISHES = {
  title: 'Surface Finish & Fastener Configuration',
  intro:
    'Choose the part family and the surface finish. The panel returns the delivered specification and the commercial impact of each option — the values you would otherwise have to ask for by email.',
  defaultPart: 't-nut',
  options: [
    {
      id: 'natural-polished',
      label: 'Natural Polished',
      ra: 'Ra ≤ 0.2 µm',
      corrosion: 'Standard passivation',
      appearance: 'Reflective titanium',
      costIndex: 'Baseline',
      leadTime: 'Baseline',
      note: 'The standard finish for foil hardware: a uniform matte surface that hides wear and keeps glare off the parts.',
    },
    {
      id: 'anodized-black',
      label: 'Anodized Black',
      ra: 'Ra 0.8 – 1.6 µm',
      corrosion: 'Enhanced oxide layer',
      appearance: 'Deep black, low glare',
      costIndex: '+20%',
      leadTime: '+3 working days',
      note: 'The most requested OEM colour — hides wear and keeps the drive head readable.',
    },
    {
      id: 'anodized-gold',
      label: 'Anodized Gold',
      ra: 'Ra 0.8 – 1.6 µm',
      corrosion: 'Enhanced oxide layer',
      appearance: 'Warm metallic gold',
      costIndex: '+25%',
      leadTime: '+4 working days',
      note: 'Premium branding colour, commonly paired with black anodized fasteners.',
    },
    {
      id: 'anodized-blue',
      label: 'Anodized Blue',
      ra: 'Ra 0.8 – 1.6 µm',
      corrosion: 'Enhanced oxide layer',
      appearance: 'Ocean blue',
      costIndex: '+25%',
      leadTime: '+4 working days',
      note: 'Ocean-toned branding colour for foil brands that already use a blue identity.',
    },
    {
      id: 'anodized-rainbow',
      label: 'Anodized Rainbow',
      ra: 'Ra 0.8 – 1.6 µm',
      corrosion: 'Enhanced oxide layer',
      appearance: 'Colour-shift spectrum',
      costIndex: '+45%',
      leadTime: '+6 working days',
      note: 'Highest visual impact and the highest anodizing reject rate — batch colour control required.',
    },
    {
      id: 'pvd',
      label: 'PVD Coating',
      ra: 'Ra 0.2 – 0.8 µm',
      corrosion: 'Highest salt-water resistance',
      appearance: 'Coloured metallic, hard surface',
      costIndex: '+60%',
      leadTime: '+8 working days',
      note: 'Recommended for hardware that stays in salt water between sessions rather than being rinsed after each ride.',
    },
  ] as HydrofoilFinishOption[],
  footerNote:
    'Anodizing and PVD are batch processes: colour consistency is verified against a signed control sample before the batch is released.',
};
