/**
 * src/data/hydrofoil/products.ts — Module 4: product matrix + hardware list.
 */
import type { HydrofoilHardwarePart, HydrofoilProductFamily } from './types';

export const HYDROFOIL_PRODUCTS = {
  title: 'Core Product Matrix',
  intro:
    'Four product families, all made to your drawing and all shippable as a matched kit. Quantities below are the standard MOQ tiers — exceptions are quoted per project.',
  families: [
    {
      slug: 'titanium-hydrofoil-fuselage',
      name: 'CNC Titanium Hydrofoil Fuselage',
      subtitle: 'One-piece contoured body with mast socket, front-wing saddle and tail pedestal',
      grade: 'Ti-6Al-4V (Grade 5)',
      standard: 'ASTM B348 / AMS 4928',
      processes:
        '5-axis simultaneous milling, deep-hole drilling, precision interface boring, stress relief',
      customization:
        'Interface geometry matched to your carbon mast and front wing; bead blast, mirror polish, PVD; laser logo engraving',
      moq: 'Prototype 1 pc (7–10 days) · Batch 30 pcs (3–4 weeks)',
      leadTime: '7–10 days prototype / 3–4 weeks batch',
      image: '/images/products/hydrofoil/hydrofoil-fuselage-hero.webp',
      imageAlt:
        'Grade 5 titanium hydrofoil fuselage with contoured hydrodynamic profile and machined interfaces',
    },
    {
      slug: 'titanium-quick-lock-t-nut',
      name: 'Hydrofoil Track Quick-Lock & Standard T-Nuts',
      subtitle: 'Slide-in T-nuts for standard 90 mm foil track systems',
      grade: 'Grade 5 Titanium (Ti-6Al-4V)',
      standard: 'ASTM B348',
      processes: 'Full CNC milling and tapping, knurled retention features, thread gauging',
      customization:
        'Natural polish, black / gold / blue / iridescent anodizing, PVD coating, custom anti-slip knurling',
      moq: '100 pcs (5–10 working days)',
      leadTime: '5–10 working days',
      image: '/images/products/hydrofoil/titanium-quick-lock-t-nut.webp',
      imageAlt:
        'Grade 5 titanium quick-lock T-nut for a 90 mm hydrofoil track with M6 thread and anti-slip knurling',
    },
    {
      slug: 'titanium-barrel-nut',
      name: 'Titanium Barrel Nuts for Foil & Battery Housings',
      subtitle: 'Foil and battery compartment barrel nuts for structural fastening',
      grade: 'Grade 5 Titanium (Ti-6Al-4V)',
      standard: 'ASTM B348',
      processes: 'CNC turn-mill, head slot machining, M6–M8 precision internal threading',
      customization:
        'Custom length and outer diameter, laser-engraved logo, branded blister or box packaging',
      moq: '100 pcs (5–10 working days)',
      leadTime: '5–10 working days',
      image: '/images/products/hydrofoil/titanium-barrel-nut.webp',
      imageAlt:
        'Grade 5 titanium barrel nut with machined drive slot and precision internal thread',
    },
    {
      slug: 'titanium-t30-torx-bolt',
      name: 'Complete Titanium Foil Hardware Kits',
      subtitle: 'Unified-drive T30 Torx bolts matched to the full foil configuration',
      grade: 'Grade 5 Titanium (Ti-6Al-4V)',
      standard: 'ASTM B348',
      processes:
        'Cold heading plus CNC thread rolling, anti-slip head geometry, shear-optimised shank',
      customization:
        'Per-brand kit packing including washers, thread-locking prep and a matching torque driver',
      moq: '50 kits (7–12 working days)',
      leadTime: '7–12 working days',
      image: '/images/products/hydrofoil/titanium-t30-torx-bolt.webp',
      imageAlt:
        'Grade 5 titanium T30 Torx bolt with rolled thread and anti-slip drive head for hydrofoil assembly',
    },
  ] as HydrofoilProductFamily[],
  hardwareParts: [
    {
      id: 't-nut',
      label: 'Quick-Lock T-Nut',
      drives: 'Slide-in · no tool',
      thread: 'M6 / M8',
      grade: 'Grade 5',
      image: '/images/products/hydrofoil/titanium-quick-lock-t-nut.webp',
      imageAlt: 'Grade 5 titanium quick-lock T-nut for a hydrofoil track system',
    },
    {
      id: 'barrel-nut',
      label: 'Barrel Nut',
      drives: 'Slot / hex / Torx',
      thread: 'M6–M8 internal',
      grade: 'Grade 5',
      image: '/images/products/hydrofoil/titanium-barrel-nut.webp',
      imageAlt: 'Grade 5 titanium barrel nut for hydrofoil and battery compartment fastening',
    },
    {
      id: 't30-bolt',
      label: 'T30 Torx Bolt',
      drives: 'T30 Torx',
      thread: 'M6 / M8',
      grade: 'Grade 5',
      image: '/images/products/hydrofoil/titanium-t30-torx-bolt.webp',
      imageAlt: 'Grade 5 titanium T30 Torx bolt used for unified hydrofoil assembly',
    },
  ] as HydrofoilHardwarePart[],
};
