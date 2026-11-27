/**
 * src/data/hydrofoil/hotspots.ts — Module 2: engineering hotspot explorer.
 */
import type { HydrofoilHotspot } from './types';

export const HYDROFOIL_HOTSPOTS = {
  title: 'Solving Critical Hydrodynamic & Structural Challenges in Next-Gen Foiling',
  intro:
    'Four failure modes decide whether a foiling system feels premium or feels broken — and one manufacturing control removes each one. Select a marker on the fuselage to open the engineering note.',
  baseImage: '/images/products/hydrofoil/hydrofoil-fuselage-hotspot-base.webp',
  baseImageAlt:
    'Side view of a titanium hydrofoil fuselage used as the annotated hotspot explorer base image',
  items: [
    {
      id: 'one-piece-body',
      x: 16,
      y: 53,
      title: 'One-Piece Hydrodynamic Fuselage',
      pain:
        'A bulky, stepped fuselage generates large drag at high attack angle, while an aluminium body lacks stiffness and corrodes in salt water.',
      solution:
        'Each fuselage is contoured from solid Grade 5 bar or forging in a single 5-axis setup, producing a continuous low-drag section that keeps torsional stiffness at minimum wall thickness.',
      spec: '5-axis simultaneous milling · min wall 1.5 mm',
    },
    {
      id: 'front-wing-saddle',
      x: 56,
      y: 51,
      title: 'Front Wing Saddle Interface',
      pain:
        'A non-monoblock joint with micrometre-level tolerance error produces wobble, underwater noise and fatigue cracking of the saddle under cyclic load.',
      solution:
        'Saddle bores and mating faces are finished in one clamped setup so the front wing seats without play — the interface is plug-and-play on the first assembly.',
      spec: '±0.005 mm linear · CMM verified',
    },
    {
      id: 'mast-socket',
      x: 78,
      y: 46,
      title: 'Carbon Mast Socket',
      pain:
        'Steel or aluminium fittings mated to a carbon fibre mast trigger galvanic corrosion in seawater — seized fasteners and structural degradation.',
      solution:
        'Pure Ti-6Al-4V is electrochemically compatible with carbon fibre; the socket is machined with rolled-and-cut threads and a controlled finish so the joint never seizes.',
      spec: 'Ti-6Al-4V · rolled thread · dielectric-safe',
    },
    {
      id: 'tail-pedestal',
      x: 85,
      y: 50,
      title: 'Tail Stabilizer Pedestal',
      pain:
        'A hollow, deep-cored rear body traps coolant and weld residue, and thin unsupported walls distort under the torsional load of a powered descent.',
      solution:
        'Deep-hole drilling is sequenced ahead of a stress-relief cycle so the pedestal walls stay dimensionally true and the internal cavity is fully cleaned and inspected.',
      spec: 'Deep-hole drilled · stress relieved',
    },
  ] as HydrofoilHotspot[],
};
