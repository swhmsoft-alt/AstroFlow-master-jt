/**
 * src/data/hydrofoil/hotspots.ts — Module 2: engineering hotspot explorer.
 */
import type { HydrofoilHotspot } from './types';

export const HYDROFOIL_HOTSPOTS = {
  title: 'Where a Foil Fuselage Actually Fails — and How We Fix It',
  intro:
    'Four failure modes decide whether a foiling system feels premium or feels broken — and one manufacturing control removes each one. Select a marker on the fuselage to open the engineering note.',
  baseImage: '/images/products/hydrofoil/hydrofoil-fuselage-hotspot-base.webp',
  baseImageAlt:
    'Side view of a machined Grade 5 titanium hydrofoil fuselage used as the annotated hotspot explorer base image',
  items: [
    {
      id: 'one-piece-body',
      x: 6,
      y: 49,
      title: 'One-Piece Hydrodynamic Fuselage',
      pain:
        'A bulky, stepped fuselage generates large drag at high attack angle, while an aluminium body lacks stiffness and corrodes in salt water.',
      solution:
        'Each fuselage is contoured from solid Grade 5 bar or forging in a single 3/4/5-axis setup, producing a continuous low-drag section that keeps torsional stiffness at minimum wall thickness.',
      spec: '3/4/5-axis simultaneous milling · min wall 1.5 mm',
    },
    {
      id: 'front-wing-saddle',
      x: 30,
      y: 50,
      title: 'Front Wing Connection Fork',
      pain:
        'A non-monoblock joint with micrometre-level tolerance error produces wobble, underwater noise and fatigue cracking of the connection under cyclic load.',
      solution:
        'The connection bores and mating faces are finished in one clamped setup so the front wing seats without play — the interface is plug-and-play on the first assembly.',
      spec: '±0.005 mm to ±0.05 mm linear · CMM verified',
    },
    {
      id: 'mast-socket',
      x: 58,
      y: 50,
      title: 'Carbon Mast Socket',
      pain:
        'Steel or aluminium fittings mated to a carbon fibre mast trigger galvanic corrosion in seawater — seized fasteners and structural degradation.',
      solution:
        'Pure Ti-6Al-4V is electrochemically compatible with carbon fibre; the socket is machined with rolled-and-cut threads and a controlled finish so the joint never seizes.',
      spec: 'Ti-6Al-4V · rolled thread · dielectric-safe',
    },
    {
      id: 'tail-pedestal',
      x: 89,
      y: 45,
      title: 'Tail Stabilizer Pedestal',
      pain:
        'A thin, unsupported rear mounting face distorts under the torsional load of a landing, and misaligned holes make the stabilizer wing impossible to square up on the water.',
      solution:
        'The rear interface is machined from solid stock in one setup with a flat, stress-relieved mounting face and gauged fastener holes, so the stabilizer wing squares up by hand.',
      spec: 'Single-setup machined · hole gauged',
    },
  ] as HydrofoilHotspot[],
};
