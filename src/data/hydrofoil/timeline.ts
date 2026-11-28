/**
 * src/data/hydrofoil/timeline.ts — Module 3: on-water field review timeline.
 */
import type { HydrofoilTimelineEntry } from './types';

export const HYDROFOIL_TIMELINE = {
  title: 'Field Review — What On-Water Testing Exposes',
  intro:
    'Bench inspection cannot show you ride feel. Four failure modes show up in on-water review — and the manufacturing control we apply to each.',
  poster: '/images/products/hydrofoil/hydrofoil-review-timeline-poster.webp',
  posterAlt:
    'Poster frame of a hydrofoil on-water review used as the field review module background',
  /**
   * BOZE-owned on-water loop clip rendered from the approved hydrofoil
   * product film. Muted, looping, 1920x1080. The poster frame above is the
   * exact first frame of this file, so there is no first-frame flash.
   */
  video: {
    src: '/images/products/hydrofoil/hydrofoil-review-loop.mp4',
    width: 1920,
    height: 1080,
    label: 'Hydrofoil on-water loop (product visualisation)',
    description:
      'Product visualisation of a titanium hydrofoil wing running on dark blue water, showing wing lift, planing glide and spray.',
  },
  entries: [
    {
      title: 'Hydrodynamic drag under load',
      finding:
        'A stepped fuselage profile produces drag at high attack angle — reduced glide and efficiency.',
      control:
        'Continuous 3/4/5-axis contouring from solid stock — no welded or bolted transitions on the wetted surface.',
      spec: 'Low-drag continuous section',
    },
    {
      title: 'Torsional stiffness under powered descent',
      finding:
        'A flexible body twists out of alignment during landing, felt as instability and noise.',
      control:
        'Wall thickness and rib placement reviewed in DFM against your load case, then machined as one body so the load path stays continuous.',
      spec: 'FEA-reviewed rib layout',
    },
    {
      title: 'Zero-play mast-to-wing connection',
      finding:
        'Micrometre-level mismatch in a non-monoblock connection turns a premium foiling system into a wobbly one.',
      control:
        'Connection interfaces cut on one machine in one setup, with a CMM report attached to the shipment.',
      spec: '±0.005 mm to ±0.05 mm · CMM report',
    },
    {
      title: 'Single-tool assembly in a beachside environment',
      finding:
        'Multiple drive sizes complicate beach assembly, and mixed hardware is easily lost between builds.',
      control:
        'Countersunk screws seat flush in the machined recess; T-nuts, barrel nuts and screws packed per brand configuration.',
      spec: 'Countersunk head · per brand pack',
    },
  ] as HydrofoilTimelineEntry[],
};
