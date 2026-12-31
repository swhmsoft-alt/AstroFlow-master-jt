/**
 * src/data/sensor-housings/faqs.ts — Module 10: FAQ.
 *
 * The same array feeds the visible accordion and the BaseLayout faqItems
 * prop, so the FAQPage JSON-LD is always in parity with the rendered text.
 * Answers stay inside what BOZE can actually verify: no depth rating, no
 * pressure rating, no invented documentation guarantee.
 */
import type { SensorHousingFaq } from './types';

export const SENSOR_HOUSING_FAQS: SensorHousingFaq[] = [
  {
    question: 'Can you manufacture custom titanium sensor housings from drawings?',
    answer:
      'Yes. BOZE manufactures custom titanium components based on customer-supplied drawings and approved specifications. Send a 3D model or dimensioned 2D drawing together with the grade, tolerances and any inspection requirements, and we return a manufacturability review and quotation against that drawing and its approved revision.',
  },
  {
    question: 'Which titanium grades are suitable for sensor housings?',
    answer:
      'Grade 2 (commercially pure titanium) and Grade 5 (Ti-6Al-4V) are both potential material options. Selection depends on mechanical requirements, the corrosion environment and the component design: Grade 2 is considered where corrosion resistance, material compatibility and formability drive the choice, Grade 5 where higher mechanical strength and structural performance are required. We machine to the grade called out on your drawing rather than recommending a grade in place of your design authority.',
  },
  {
    question: 'Can you machine subsea sensor housings?',
    answer:
      'BOZE can manufacture titanium housing components and precision interfaces for subsea applications — housing bodies, end caps, bores, O-ring grooves, threaded interfaces and connector features. Pressure qualification must be defined separately: pressure and leak testing are customer-defined activities with acceptance criteria approved before execution, and a dimensional inspection report does not certify pressure resistance or operating depth.',
  },
  {
    question: 'How are O-ring grooves inspected?',
    answer:
      'Groove dimensions and locations are checked against drawing requirements using suitable calibrated measuring equipment — groove width, groove depth and groove position are measured with a coordinate measuring machine or calibrated gauges, depending on the feature size and the tolerance on the drawing. The inspection method for each groove is agreed during drawing review.',
  },
  {
    question: 'Can you provide material traceability and dimensional inspection reports?',
    answer:
      'Documentation can be arranged according to the applicable material and order requirements. Depending on the project this may include material certificates, heat / lot traceability records, dimensional inspection reports, first-article inspection records and surface inspection records. Documentation scope is confirmed during drawing review and order preparation.',
  },
  {
    question: 'Do you accept prototype and small-batch orders?',
    answer:
      'Project feasibility and order quantities are reviewed based on component geometry, material availability and manufacturing requirements. Prototype and small-batch quantities are evaluated per drawing rather than against a fixed minimum, so send the drawing and the quantity you need and the review will state what is feasible for that part.',
  },
];
