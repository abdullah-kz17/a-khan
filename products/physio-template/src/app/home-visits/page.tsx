import Link from "next/link";
import { CalendarCheck, MessageCircle, CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/content/clinic";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, CtaBand, FaqList, PageHero } from "@/components/ui";
import type { Faq } from "@/content/types";

export const metadata = pageMeta({
  title: "Physiotherapy at Home in Lahore – Home Visits",
  description:
    "Physiotherapy home service in Lahore for elderly, stroke, paralysis and post-surgery patients. Male and female DPT physiotherapists. Book on WhatsApp.",
  path: "/home-visits",
});

const WHO = [
  "Elderly parents who find travel tiring or unsafe",
  "Stroke, paralysis and spinal cord injury patients",
  "Recovery after knee or hip replacement, fractures or spine surgery",
  "Bed-bound patients, and those at risk of bed sores or stiffness",
  "Parkinson's disease and balance problems",
  "Patients who prefer a female physiotherapist at home",
];

const FAQS: Faq[] = [
  { q: "Which areas of Lahore do you cover for home visits?", a: "We visit patients across Lahore. Travel time depends on distance from Fateh Garh, so message us your area on WhatsApp and we'll confirm availability." },
  { q: "How much does a physiotherapy home visit cost?", a: "Home visit fees depend on the treatment and distance. Message us on WhatsApp and we'll tell you the fee before booking." },
  { q: "What equipment do you bring?", a: "We bring what's needed for your treatment, such as exercise bands and portable pain-relief devices. We'll also advise on any simple equipment worth having at home." },
  { q: "Can a family member learn the exercises?", a: "Yes, and we encourage it. Family support between visits makes recovery faster and safer." },
];

export default function HomeVisitsPage() {
  const waHome = whatsappLink("Hello, I would like to book a physiotherapy home visit. Area: ");
  return (
    <>
      <PageHero
        eyebrow="Home visits"
        title="Physiotherapy home visits in Lahore"
        intro="A physiotherapy home service across Lahore: professional treatment in the comfort of your home, by the same DPT doctors who treat patients at our clinic."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={waHome} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !py-4">
            <MessageCircle size={18} aria-hidden="true" /> Book home visit on WhatsApp
          </a>
          <Link href="/booking?visit=home" className="btn-primary !py-4" data-cta="home-visits-hero">
            <CalendarCheck size={18} aria-hidden="true" /> Book online
          </Link>
        </div>
      </PageHero>
      <Breadcrumbs items={[{ name: "Home Visits", href: "/home-visits" }]} />

      <section className="section-padding">
        <div className="container-custom grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl">Who home physiotherapy helps</h2>
            <ul className="mt-6 space-y-3">
              {WHO.map((w) => (
                <li key={w} className="flex gap-3 text-lg text-slate-700">
                  <CheckCircle2 size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-green" /> {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">How it works</h2>
            <ol className="mt-6 space-y-5">
              {[
                "Send us the patient's condition, area and preferred time on WhatsApp, or use the booking form.",
                "We confirm the visit time and fee, and a male or female physiotherapist, as you prefer.",
                "At the first visit we assess the patient, check home safety, and start treatment.",
                "We leave a simple exercise plan and teach family members how to help.",
              ].map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary font-bold text-white">{i + 1}</span>
                  <span className="pt-1 text-lg text-slate-700">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-custom max-w-4xl">
          <h2 className="mb-8 text-3xl">Home visit questions</h2>
          <FaqList faqs={FAQS} />
        </div>
      </section>
      <CtaBand title="Book a home visit" bookHref="/booking?visit=home" whatsappMessage="Hello, I would like to book a physiotherapy home visit. Area: " section="home-visits-cta" />
    </>
  );
}
