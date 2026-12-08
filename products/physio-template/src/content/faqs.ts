import type { Faq } from "./types";
import { CLINIC } from "./clinic";

// General questions — taken from what patients actually ask on WhatsApp.
// Answers lead with the direct answer in the first sentence (good for Google snippets and AI answers).

export const GENERAL_FAQS: Faq[] = [
  {
    q: "Where is A-Khan Physiotherapy located?",
    a: `We are at ${CLINIC.address.full}. Use the "Get directions" button on our Contact page to open Google Maps.`,
  },
  {
    q: "What are your clinic timings?",
    a: `We are open ${CLINIC.hours.days}, ${CLINIC.hours.display}. The clinic is closed on Sunday.`,
  },
  {
    q: "How do I book an appointment?",
    a: `Use the booking form on this website, message us on WhatsApp at ${CLINIC.whatsapp.display}, or call ${CLINIC.phone.display}. We confirm every booking on WhatsApp.`,
  },
  {
    q: "Is a female physiotherapist available?",
    a: "Yes. Dr. Aniqa Aslam (DPT, MS Sports Physical Therapy) is a female physiotherapist. You can choose her in the booking form or ask on WhatsApp.",
  },
  {
    q: "Do you offer home visits?",
    a: "Yes. Our physiotherapists visit patients at home, which suits elderly patients and people recovering from stroke or surgery. Message us on WhatsApp with the patient's condition and area.",
  },
  {
    q: "How much does a physiotherapy session cost?",
    a: "Fees depend on the treatment and whether it's a clinic or home visit. Message us on WhatsApp and we'll share the current fees right away.",
  },
  {
    q: "Do I need a doctor's referral?",
    a: "No. You can book directly. Please bring any X-rays, MRI reports or doctor's notes you have.",
  },
  {
    q: "What qualifications do your doctors have?",
    a: "Both physiotherapists hold a Doctor of Physical Therapy (DPT) degree. Dr. Moez Khan is also a Certified Orthopedic Manual Therapist, a Certified Dry Needling Practitioner and a UK-qualified chiropractor. Dr. Aniqa Aslam holds an MS in Sports Physical Therapy, is FIFA certified and AHPC certified, and is a certified Hijama therapist.",
  },
  {
    q: "How many sessions will I need?",
    a: "It depends on your condition. Many recent problems improve within 4–8 sessions, while long-standing problems such as frozen shoulder can need more. We give you an estimate after your first assessment.",
  },
  {
    q: "How long is each session?",
    a: "Usually 45–60 minutes. Your first visit may take a little longer because it includes a full assessment.",
  },
  {
    q: "What should I bring to my first appointment?",
    a: "Bring any medical reports (X-ray, MRI, surgery notes), a list of your medicines, and comfortable, loose clothing.",
  },
  {
    q: "Do you treat children?",
    a: "Yes. We provide gentle, play-based physiotherapy for children, including developmental delay, cerebral palsy, torticollis and sports injuries.",
  },
  {
    q: "Is chiropractic adjustment safe?",
    a: "For most people, yes, when it's done after a proper assessment by a trained clinician. We screen for conditions where it isn't suitable and use gentler techniques if needed.",
  },
  {
    q: "Do you offer Hijama (cupping)?",
    a: "Yes. Our Hijama service is led by Dr. Aniqa Aslam, a certified Hijama therapist, and we use sterile, single-use equipment. Female patients can be treated by a female therapist.",
  },
  {
    q: "Is parking available?",
    a: "Please ask us on WhatsApp for the easiest way to reach the clinic and where to park.",
  },
];
