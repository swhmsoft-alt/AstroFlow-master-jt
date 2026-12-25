/**
 * src/data/snowmobile-parts/faqs.ts — Module 5b: engineering & procurement FAQ.
 *
 * The same array feeds the visible accordion and the BaseLayout faqItems
 * prop, so the FAQPage JSON-LD is always in parity with the rendered text.
 */
import type { SnowmobileFaq } from './types';

export const SNOWMOBILE_FAQS: SnowmobileFaq[] = [
  {
    question:
      'Why use Grade 5 titanium instead of chromoly steel or 7075 aluminium on mountain snowmobiles?',
    answer:
      'Grade 5 titanium (Ti-6Al-4V) is roughly 42% lighter than an equivalent alloy-steel part while keeping a yield strength in the 880 MPa class, so it removes unsprung and rotating mass without trading away strength. 7075-T6 aluminium is lighter still, but its strength and fracture toughness fall as temperature drops and it needs protection against road brine. Grade 5 titanium is self-passivating, so it resists brine without plating, and stays notch-tolerant in the -40 °C window a mountain sled actually sees. For non-structural, formability-driven parts we quote Grade 9 (Ti-3Al-2.5V) tube, and for exhaust canisters Grade 1 / Grade 2 sheet.',
  },
  {
    question:
      'Do you produce cold-rolled threads on titanium primary clutch bolts and ski bolts?',
    answer:
      'Yes. Clutch bolts, ski spindle bolts and chassis hardware are threaded by cold rolling rather than cutting wherever the thread callout allows it, because rolling keeps the grain flow continuous around the thread root instead of severing it. Under-head fillets are ground to the drawing radius rather than left as a turning step, and threads are verified with go/no-go gauges before the lot is released.',
  },
  {
    question:
      'Can you machine both Metric (DIN/ISO) and Imperial (UNC/UNF) threads for Ski-Doo, Polaris, and Arctic Cat platforms?',
    answer:
      'Yes. We machine both systems to the thread callout on your drawing — Metric DIN/ISO threads on drivetrain hardware and Inch UNC/UNF series on chassis and ski hardware — so one supplier can cover a kit that mixes both standards across Ski-Doo (REV Gen4/Gen5, pDrive), Polaris (Matryx, Axys, RMK, P22) and Arctic Cat (Ascender/Catalyst) platforms.',
  },
  {
    question: 'How do you prevent galling on titanium snowmobile fasteners?',
    answer:
      'Galling is a real risk when titanium runs dry against titanium, so we control the two halves we own: mating surfaces are finished to a controlled Ra and we recommend a PVD or anodized finish on running threads, which hardens the surface and lowers the friction coefficient. The assembly side belongs to the installer — end users must follow the chassis OEM torque specification and anti-seize guidelines. We do not publish friction or torque K-factor values, because the correct value depends on the mating material, the finish actually applied and the lubricant the installer uses.',
  },
  {
    question: 'What are your MOQ and lead times for pre-season aftermarket production runs?',
    answer:
      'Prototyping starts at 1 pc, delivered in 7–12 business days with an EN 10204 3.1 material certificate and a CMM report. Production batches from 50 to 1,000+ pcs run 4–6 weeks after drawing sign-off. Because snowmobile programs ship ahead of the season, batch slots are scheduled for the March–July build window; a 24-hour DFM review and a signed quotation within 48 hours are returned before any slot is committed.',
  },
  {
    question: 'Do you sell retail kits directly to individual riders, and will you sign an NDA?',
    answer:
      'We are strictly a B2B contract manufacturer: custom CNC machining and OEM fabrication for powersports aftermarket brands, distributors and race teams. We do not sell retail kits to individual riders. A mutual NDA is signed before any drawing is reviewed, your files are used only for the quotation and the order it belongs to, and they are never reused for other customers or added to a catalogue.',
  },
];
