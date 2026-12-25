/**
 * src/data/snowmobile-parts/products.ts — Module 3: seven verified
 * CNC-machined titanium snowmobile parts, plus the three part families
 * offered in the finish configurator.
 *
 * Data discipline: only the fields supplied by the verified product list are
 * populated (name / subtitle / grade / image / imageAlt). No standard, process,
 * MOQ or lead-time value is written here unless it came from that list — the
 * card markup hides any row that is not populated.
 */
import type { SnowmobileHardwarePart, SnowmobileProductFamily } from './types';

export const SNOWMOBILE_PRODUCTS = {
  title: 'Seven Snowmobile Parts, One Titanium Supply Chain',
  intro:
    'Drivetrain, chassis, cockpit and tooling hardware machined from certified titanium bar and billet — one drawing standard, one material certificate chain, one pre-season delivery schedule.',
  families: [
    {
      slug: 'cnc-machined-splined-drive-shaft-with-bearings',
      name: 'CNC-Machined Splined Drive Shaft with Bearings',
      subtitle: 'Ti-6Al-4V / 17-4PH · Precision Gear Splines & Sealed Bearings',
      grade: 'Ti-6Al-4V / 17-4PH',
      image: '/images/products/snowmobile/cnc-titanium-splined-drive-shaft-bearings.webp',
      imageAlt: 'CNC-machined titanium splined drive shafts with sealed ball bearings',
    },
    {
      slug: 'superlight-billet-titanium-handlebar-riser',
      name: 'Superlight Billet Titanium Handlebar Riser',
      subtitle: 'Grade 5 (Ti-6Al-4V) · Compatible with BRP Ski-Doo, Lynx & Arctic Cat',
      grade: 'Grade 5 (Ti-6Al-4V)',
      image: '/images/products/snowmobile/billet-grade5-titanium-snowmobile-handlebar-riser.webp',
      imageAlt: 'Skeletonized billet Grade 5 titanium snowmobile handlebar risers',
    },
    {
      slug: 'titanium-12-point-flanged-shafts-tie-rod-bolts',
      name: 'Titanium 12-Point Flanged Shafts & Tie Rod Bolts',
      subtitle: 'Grade 5 Titanium · Bi-Hex Flange Head & Rolled Precision Threads',
      grade: 'Grade 5 Titanium',
      image: '/images/products/snowmobile/cnc-titanium-12-point-flanged-shafts-tie-rods.webp',
      imageAlt: 'CNC-machined titanium 12-point flanged shafts and tie rod bolts',
    },
    {
      slug: 'superlight-titanium-metric-socket-set-5pc',
      name: '5-Piece Superlight Titanium Metric Socket Set',
      subtitle: 'Grade 5 Titanium · Sizes 8, 10, 13, 15, 17mm with Laser Markings',
      grade: 'Grade 5 Titanium',
      image: '/images/products/snowmobile/superlight-titanium-metric-socket-set-5pc.webp',
      imageAlt: '5-piece superlight Grade 5 titanium metric socket set 8mm to 17mm',
    },
    {
      slug: 'billet-titanium-handlebar-riser-block-set',
      name: 'Billet Titanium Handlebar Riser Block Set',
      subtitle: 'Grade 5 Titanium · Compatible with Polaris Chassis, Includes Torx Bolts',
      grade: 'Grade 5 Titanium',
      image: '/images/products/snowmobile/cnc-titanium-handlebar-riser-block-torx-set.webp',
      imageAlt: 'CNC-machined titanium handlebar riser blocks with Torx fasteners',
    },
    {
      slug: 'titanium-hex-flange-clutch-cover-bolt-kit',
      name: 'Titanium Hex Flange Clutch Cover Bolt Kit (6-Pc)',
      subtitle: 'Grade 5 Titanium · Compatible with Polaris P22 Patriot Boost / 9R (#7519036)',
      grade: 'Grade 5 Titanium',
      image: '/images/products/snowmobile/grade5-titanium-hex-flange-clutch-cover-bolts.webp',
      imageAlt: '6-piece Grade 5 titanium hex flange clutch cover bolt kit',
    },
    {
      slug: 'titanium-button-head-torx-governor-cup-bolts',
      name: 'Titanium Button-Head Torx Governor Cup Bolts (6-Pc)',
      subtitle: 'Grade 5 Titanium · Compatible with Ski-Doo / Lynx / BRP Clutch Systems',
      grade: 'Grade 5 Titanium',
      image: '/images/products/snowmobile/grade5-titanium-button-head-torx-governor-bolts.webp',
      imageAlt: '6-piece Grade 5 titanium button-head Torx governor cup screws',
    },
  ] as SnowmobileProductFamily[],
  hardwareParts: [
    {
      id: 'clutch-bolt',
      label: 'Snowmobile Clutch Bolts (Rolled Thread)',
      drives: 'Hex socket / hex head per drawing',
      thread: 'Metric or UNC/UNF',
      grade: 'Grade 5',
      image: '/images/products/titanium-socket-head-cap-screw-iso-4762.webp',
      imageAlt: 'Grade 5 titanium socket head cap screw ISO 4762',
    },
    {
      id: 'ski-spindle-bolt',
      label: 'Ski Spindle Bolts',
      drives: 'Hex head per drawing',
      thread: 'Metric or UNC/UNF',
      grade: 'Grade 5',
      image: '/images/products/titanium-hex-bolt-iso-4014.webp',
      imageAlt: 'Grade 5 titanium hex bolt ISO 4014',
    },
    {
      id: 'chassis-kit',
      label: 'Chassis Bolt Kits',
      drives: 'Mixed per kit bill of materials',
      thread: 'M4–M24 / Imperial',
      grade: 'Grade 5',
      image: '/images/products/titanium-linkage-pivot-bolt.webp',
      imageAlt: 'Grade 5 titanium linkage pivot bolt',
    },
  ] as SnowmobileHardwarePart[],
};
