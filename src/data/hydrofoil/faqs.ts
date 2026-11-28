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
      'Yes. We manufacture strictly to your 3D CAD drawings (STEP, X_T, SLDPRT, IGES). Whether your system uses tapered sockets, interlocking slots or flat-mount saddles, our 3/4/5-axis CNC centres hold ±0.005 mm to ±0.05 mm tolerances for a zero-play, plug-and-play fit.',
  },
  {
    question: 'What is your minimum order quantity (MOQ) for new hydrofoil fuselage prototypes?',
    answer:
      'The standard MOQ is 30 pieces. Samples are accepted for evaluation and on-water testing before you commit to a batch, and OEM/ODM production is quoted per project against your drawing.',
  },
  {
    question:
      'Do you supply complete foil hardware sets — track T-nuts, barrel nuts and countersunk screws?',
    answer:
      'Yes. We supply the foil hardware set alongside the fuselage: titanium quick-lock T-nuts for hydrofoil box, titanium T-nuts for hydrofoil track system, titanium barrel nut for hydrofoils and eFoils, and hexagon socket countersunk head cap titanium screws. Parts can be packed per brand configuration, including washers, thread-locking prep and a matching hex driver.',
  },
  {
    question: 'Why are DIN 7991 countersunk screws used on hydrofoil systems?',
    answer:
      'A countersunk head sits completely flush inside the machined recess, so the screw contributes no drag, no snagging hazard and no exposed fastener edge on the wetted surface. DIN 7991 also standardises the head angle, head diameter and hex socket across the size range, so one hex key fits every fastener in the system.',
  },
  {
    question: 'Are the titanium track T-nuts sold individually or as a kit?',
    answer:
      'They come as a standard pack of 4 — the exact quantity required to secure most hydrofoil mast baseplates to a track box.',
  },
  {
    question: 'Which thread size should I select for my foil setup?',
    answer:
      'Check your mast bolts. Most standard hydrofoils use M8, while some lighter wind, kite and wing setups use M6. Select the matching option before ordering.',
  },
  {
    question: 'What are the payment terms and delivery time?',
    answer:
      'Standard payment terms are 30% advance payment with the balance settled before delivery. Quick-lock track T-nuts have a 100-piece MOQ and a 10–15 day delivery time; fuselages and the remaining hardware families are quoted per project against your drawing.',
  },
  {
    question: 'Why choose titanium track T-nuts over brass or stainless steel?',
    answer:
      'Brass nuts are soft and deform under high-torque tightening, and stainless steel can cold-weld or rust inside a track box. Grade 5 titanium handles extreme clamping loads without thread stripping, forms a permanent protective oxide layer that makes removal effortless, and at roughly 45% of the weight of steel it cuts unnecessary tail weight for better pumping efficiency and board agility.',
  },
  {
    question: 'Can I leave the T-nuts inside my track box between sessions?',
    answer:
      'Yes. Grade 5 titanium is completely resistant to saltwater corrosion and electrolysis, so the nuts can stay in the board tracks between sessions without risk of rusting or fusing.',
  },
  {
    question: 'Which titanium grades can be used for hydrofoil hardware?',
    answer:
      'Grade 5 (Ti-6Al-4V) is the standard for structural fuselage and load-bearing hardware. Grade 2 (commercially pure) is available for non-structural corrosion-critical parts where maximum ductility matters, and Grade 23 (Ti-6Al-4V ELI) can be quoted where extended biocompatibility or lower-impurity traceability is required.',
  },
  {
    question: 'How is galvanic corrosion with a carbon fibre mast prevented?',
    answer:
      'Titanium is electrochemically compatible with carbon fibre, so a fully titanium joint does not create a galvanic couple. We use rolled and cut threads rather than formed threads, and control the surface finish to limit crevices. Mixed-metal fittings in the same seawater joint should still be avoided.',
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
