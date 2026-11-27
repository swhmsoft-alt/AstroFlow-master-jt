/**
 * src/data/hydrofoil/faqs.ts — Module 5b: engineering & procurement FAQ.
 */
import type { HydrofoilFaq } from './types';

export const HYDROFOIL_FAQS: HydrofoilFaq[] = [
  {
    question:
      'Why choose Grade 5 Titanium (Ti-6Al-4V) over 7075 aluminium or carbon for hydrofoil fuselages?',
    answer:
      'Grade 5 titanium offers nearly twice the stiffness of aluminium, allowing a much thinner, lower-drag hydrodynamic profile without flexing under high-aspect wing loads. Unlike aluminium, titanium is immune to saltwater corrosion and eliminates galvanic corrosion when mated directly to carbon fibre masts and wings.',
  },
  {
    question:
      'Can you machine custom connection interfaces to match our proprietary carbon mast and front wing?',
    answer:
      'Yes. We manufacture strictly to your 3D CAD drawings (STEP, X_T, SLDPRT, IGES). Whether your system uses tapered sockets, interlocking slots or flat-mount saddles, our 5-axis CNC centres hold ±0.005 mm tolerances for a zero-play, plug-and-play fit.',
  },
  {
    question: 'What is your minimum order quantity (MOQ) for new hydrofoil fuselage prototypes?',
    answer:
      'We support a 1-piece MOQ for R&D prototyping and on-water testing. Once your design is finalised, the standard production batch MOQ starts at 30 pieces for fuselages and 100 pieces for T-nuts and hardware.',
  },
  {
    question: 'Do you supply complete hardware kits with unified drive sizes (e.g. all T30 Torx)?',
    answer:
      'Yes. Many premium foil brands consolidate all fuselage, mast and track bolts to a single drive size such as T30 Torx for rider convenience. We custom-machine matching titanium bolts, barrel nuts and track T-nuts, packed as ready-to-sell kits.',
  },
  {
    question: 'Which titanium grades can be used for hydrofoil hardware?',
    answer:
      'Grade 5 (Ti-6Al-4V) is the standard for structural fuselage and load-bearing hardware. Grade 2 (commercially pure) is available for non-structural corrosion-critical parts where maximum ductility matters, and Grade 23 (Ti-6Al-4V ELI) can be quoted where extended biocompatibility or lower-impurity traceability is required.',
  },
  {
    question: 'How is galvanic corrosion with a carbon fibre mast prevented?',
    answer:
      'Titanium is electrochemically compatible with carbon fibre, so a fully titanium joint does not create a galvanic couple. We use rolled and cut threads rather than formed threads, control the surface finish to limit crevices, and can supply PVD or anodized coatings for additional isolation. Mixed-metal fittings in the same seawater joint should still be avoided.',
  },
  {
    question: 'What documentation ships with each order?',
    answer:
      'Every shipment includes EN 10204 3.1 material test certificates linked to the heat number, a dimensional inspection report for the features you specified, and a certificate of conformance. First articles additionally carry a first article inspection report.',
  },
  {
    question: 'Can you protect our drawings under NDA?',
    answer:
      'Yes. A mutual NDA is executed before any geometry is reviewed. Drawings are used only for the quotation and the order it belongs to, and are not reused for other customers or added to any catalogue.',
  },
];
