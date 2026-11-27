/**
 * src/data/hydrofoil/timeline.ts — Module 3: on-water field review timeline.
 */
import type { HydrofoilTimelineEntry } from './types';

export const HYDROFOIL_TIMELINE = {
  title: 'Field Review Timeline — What On-Water Testing Exposes',
  intro:
    'Bench inspection cannot show you ride feel. These are the moments that separate a compliant part from a competitive one in on-water review footage — and the manufacturing control we apply to each.',
  poster: '/images/products/hydrofoil/hydrofoil-review-timeline-poster.webp',
  posterAlt:
    'Poster frame of a hydrofoil on-water review used as the timeline module background',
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
  /**
   * Reference footage used for the engineering analysis of this module.
   * Third-party on-water review (linked from the approved source brief);
   * it is NOT a BOZE production asset and is not claimed as one.
   */
  referenceVideo: {
    name: 'Hydrofoil on-water field review (reference footage)',
    url: 'https://www.youtube.com/watch?v=0_MqysNkI0o',
    description:
      'Third-party on-water field review footage used as the engineering reference for the hydrodynamic and structural pain points listed in this module.',
    thumbnailUrl: '/images/products/hydrofoil/hydrofoil-review-timeline-poster.webp',
  },
  entries: [
    {
      timecode: '0:46',
      title: 'Hydrodynamic drag under load',
      finding:
        'A stepped fuselage profile produces measurable drag at high attack angle, and the rider feels it as reduced glide and efficiency.',
      control:
        'Continuous 5-axis contouring from solid stock — no welded or bolted profile transitions on the wetted surface.',
      spec: 'Low-drag continuous section',
    },
    {
      timecode: '3:45',
      title: 'Torsional stiffness under powered descent',
      finding:
        'Low torsional stiffness shows up as the nose twisting out of alignment during landing, which the rider feels as instability and noise.',
      control:
        'Wall thickness and rib placement are reviewed in DFM against your load case, then machined as a single body so the load path stays continuous.',
      spec: 'FEA-reviewed rib layout',
    },
    {
      timecode: '4:26',
      title: 'Zero-play mast-to-wing connection',
      finding:
        'Micrometre-level mismatch in a non-monoblock connection is what turns a premium foiling system into a wobbly one.',
      control:
        'Connection interfaces are cut on one machine in one setup and inspected with a CMM report attached to the shipment.',
      spec: '±0.005 mm · CMM report',
    },
    {
      timecode: '4:49',
      title: 'Single-tool assembly in a beachside environment',
      finding:
        'Multiple drive sizes complicate assembly at the beach, and mixed hardware is easily lost between two builds.',
      control:
        'Countersunk screws seat flush in the machined recess, and T-nuts, barrel nuts and screws are packed per brand configuration.',
      spec: 'Countersunk head · per brand pack',
    },
  ] as HydrofoilTimelineEntry[],
};
