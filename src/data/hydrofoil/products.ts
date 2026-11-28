/**
 * src/data/hydrofoil/products.ts — Module 4: product matrix + hardware list.
 */
import type { HydrofoilHardwarePart, HydrofoilProductFamily } from './types';

export const HYDROFOIL_PRODUCTS = {
  title: 'Five Foil Components, One Titanium Supply Chain',
  intro:
    'Everything a foiling system needs from its titanium supplier, machined to one drawing standard: precision Grade 5 titanium fuselages engineered for hydrofoils, kite foils and eFoils; titanium quick-lock T-nuts for hydrofoil box; titanium T-nuts for hydrofoil track system; titanium barrel nut for hydrofoils and eFoils; and hexagon socket countersunk head cap titanium screws. Quantities below are standard MOQ tiers — exceptions are quoted per project.',
  families: [
    {
      slug: 'titanium-hydrofoil-fuselage',
      name: 'Precision Grade 5 Titanium Fuselages Engineered for Hydrofoils, Kite Foils and eFoils',
      subtitle:
        'One-piece contoured body with front-wing connection fork, carbon mast socket and rear stabilizer mounting face',
      grade: 'Ti-6Al-4V (Grade 5)',
      standard: 'ASTM B348 / AMS 4928',
      processes:
        '3/4/5-axis simultaneous milling, deep-hole drilling, precision interface boring, stress relief',
      customization:
        'Interface geometry matched to your carbon mast and front wing, standard length or custom per drawing; polishing or sandblasting, laser logo engraving',
      moq: 'MOQ 30 pcs · samples accepted',
      leadTime: '7–10 days prototype / 3–4 weeks batch',
      image: '/images/products/hydrofoil/hydrofoil-fuselage-product-card.webp',
      imageAlt:
        'Grade 5 titanium hydrofoil fuselage — contoured body with front-wing connection fork, carbon mast socket and rear stabilizer mounting face',
    },
    {
      slug: 'titanium-quick-lock-t-nut',
      name: 'Titanium Quick-Lock T-Nuts for Hydrofoil Box',
      subtitle:
        'Self-aligning tapered drop-in T-nuts for the standard 90 mm US foil track box system — M6 / M8, sold as a pack of 4',
      grade: 'Grade 5 Titanium Alloy (Ti-6Al-4V / TC4)',
      standard: 'ASTM B348',
      processes: '100% full CNC precision machining and thread tapping',
      customization:
        'Natural polished, anodized (black, gold, blue, rainbow) or PVD; thread size M6 / M8 to match your mast bolts',
      moq: '100 pcs',
      leadTime: '10–15 days',
      image: '/images/products/hydrofoil/titanium-quick-lock-t-nut.webp',
      imageAlt:
        'Grade 5 titanium quick-lock track T-nut for a 90 mm hydrofoil track box — tapered self-aligning body with angled side shoulders',
    },
    {
      slug: 'titanium-track-t-nut',
      name: 'Titanium T-Nuts for Hydrofoil Track System',
      subtitle:
        'Hex flange-bodied drop-in T-nuts for standard foil track systems — the volume-production option for brands that do not need quick release',
      grade: 'Grade 5 Titanium (Ti-6Al-4V)',
      standard: 'ASTM B348',
      processes: 'CNC milling and tapping, thread gauging',
      customization:
        'Natural, polished or sandblasted finish, thread size and slot profile matched to your track',
      moq: 'Quoted per project',
      leadTime: 'Quoted per project',
      image: '/images/products/hydrofoil/titanium-standard-t-nut.webp',
      imageAlt:
        'Grade 5 titanium standard hex flange track T-nut for a foil track system with internal thread',
    },
    {
      slug: 'titanium-barrel-nut',
      name: 'Titanium Barrel Nut for Hydrofoils and eFoils',
      subtitle:
        'Slotted-top barrel nuts for foil and eFoil battery-housing fastening — a flat driver slot, no proprietary tooling',
      grade: 'Grade 5 Titanium (Ti-6Al-4V)',
      standard: 'ASTM B348',
      processes: 'CNC turn-mill, head slot machining, precision internal threading',
      customization:
        'Custom length and outer diameter, laser-engraved logo, branded blister or box packaging',
      moq: 'Quoted per project',
      leadTime: 'Quoted per project',
      image: '/images/products/hydrofoil/titanium-barrel-nut.webp',
      imageAlt:
        'Grade 5 titanium barrel nut with slotted top and precision internal thread for foil and eFoil battery housings',
    },
    {
      slug: 'titanium-countersunk-screw-din7991',
      name: 'Hexagon Socket Countersunk Head Cap Titanium Screws',
      subtitle:
        'Fully countersunk hex-socket screws — the head disappears into the foil recess, so no drag and no snagging',
      grade: 'Grade 5 Titanium (Ti-6Al-4V)',
      standard: 'DIN 7991 · ASTM B348',
      processes:
        'CNC thread rolling, countersink milled to DIN 7991 angle, hex socket machined',
      customization:
        'Thread diameter and length per drawing, polished or sandblasted finish, laser logo engraving',
      moq: 'Quoted per project',
      leadTime: 'Quoted per project',
      image: '/images/products/hydrofoil/titanium-countersunk-screw-din7991.webp',
      imageAlt:
        'Grade 5 titanium DIN 7991 hex socket countersunk screw with fully recessed head for hydrofoil assembly',
    },
  ] as HydrofoilProductFamily[],
  hardwareParts: [
    {
      id: 't-nut',
      label: 'Titanium Quick-Lock T-Nuts for Hydrofoil Box',
      drives: 'Drop-in · self-aligning taper',
      thread: 'M6 / M8',
      grade: 'Grade 5',
      image: '/images/products/hydrofoil/titanium-quick-lock-t-nut.webp',
      imageAlt:
        'Grade 5 titanium quick-lock track T-nut for a 90 mm hydrofoil track box with tapered self-aligning body and angled side shoulders',
    },
    {
      id: 'standard-t-nut',
      label: 'Titanium T-Nuts for Hydrofoil Track System',
      drives: 'Drop-in · hex flange body',
      thread: 'Matched to your track',
      grade: 'Grade 5',
      image: '/images/products/hydrofoil/titanium-standard-t-nut.webp',
      imageAlt:
        'Grade 5 titanium standard hex flange track T-nut for a foil track system with internal thread',
    },
    {
      id: 'barrel-nut',
      label: 'Titanium Barrel Nut for Hydrofoils and eFoils',
      drives: 'Slotted top',
      thread: 'Per drawing',
      grade: 'Grade 5',
      image: '/images/products/hydrofoil/titanium-barrel-nut.webp',
      imageAlt:
        'Grade 5 titanium slotted-top barrel nut for hydrofoil and eFoil battery compartment fastening',
    },
    {
      id: 'din7991-screw',
      label: 'Hexagon Socket Countersunk Head Cap Titanium Screws',
      drives: 'Hex socket',
      thread: 'Per drawing',
      grade: 'Grade 5',
      image: '/images/products/hydrofoil/titanium-countersunk-screw-din7991.webp',
      imageAlt:
        'Grade 5 titanium DIN 7991 hex socket countersunk screw used in hydrofoil assembly',
    },
  ] as HydrofoilHardwarePart[],
};
