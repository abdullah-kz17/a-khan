import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/content/clinic";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, CtaBand, FaqList, PageHero } from "@/components/ui";
import type { Faq } from "@/content/types";

export const metadata = pageMeta({
  title: "Your First Physiotherapy Visit – What to Expect",
  description:
    "What happens at your first physiotherapy appointment at A-Khan Physiotherapy: assessment, treatment, what to bring and wear, session length and fees.",
  path: "/first-visit",
});

const FAQS: Faq[] = [
  { q: "How much is the first consultation?", a: "Fees depend on the treatment needed. Message us on WhatsApp and we'll share the current consultation and session fees straight away." },
  { q: "Can I bring a family member?", a: "Yes. You're welcome to bring someone with you, and for children a parent should always attend." },
  { q: "What if I need to cancel or reschedule?", a: "Please let us know on WhatsApp as early as possible so we can offer the time to another patient." },
];

export default function FirstVisitPage() {
  return (
    <>
      <PageHero eyebrow="Your first visit" title="What to expect at your first appointment" intro="No surprises: here's exactly what happens, what to bring, and how long it takes." />
      <Breadcrumbs items={[{ name: "Your First Visit", href: "/first-visit" }]} />

      <section className="section-padding">
        <div className="container-custom grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl">Step by step</h2>
            <ol className="mt-6 space-y-6">
              {[
                ["Arrive and settle in", "Arrive 5–10 minutes early. You'll be welcomed by name, since your booking details are already with us."],
                ["Talk it through", "We ask when the problem started, what makes it better or worse, your work and activity, and what you want to get back to."],
                ["Examination", "We check posture, movement, strength, joints and nerves, and review your X-ray or MRI reports if you have them."],
                ["Clear explanation", "We explain what we think is causing the problem, in plain language, and what treatment can realistically achieve."],
                ["First treatment", "Treatment usually starts the same day: hands-on therapy, adjustment, dry needling or exercise, depending on your plan."],
                ["Home plan", "You leave with 2–4 simple exercises and an estimate of how many sessions you're likely to need."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="text-xl">{title}</h3>
                    <p className="mt-1 text-lg leading-relaxed text-slate-700">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-6">
            <div className="card">
              <h2 className="text-2xl">What to bring</h2>
              <ul className="mt-4 space-y-3">
                {["X-ray, MRI or ultrasound reports", "Surgery or discharge notes, if any", "A list of the medicines you take", "Comfortable, loose clothing (a T-shirt, and trousers you can roll up)"].map((item) => (
                  <li key={item} className="flex gap-3 text-lg text-slate-700"><CheckCircle2 size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-green" /> {item}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h2 className="text-2xl">Good to know</h2>
              <dl className="mt-4 space-y-3 text-lg">
                <div><dt className="font-bold text-brand-primary">Session length</dt><dd className="text-slate-700">About 45–60 minutes. The first visit may take a little longer.</dd></div>
                <div><dt className="font-bold text-brand-primary">Referral</dt><dd className="text-slate-700">Not needed. You can book directly.</dd></div>
                <div><dt className="font-bold text-brand-primary">Doctor</dt><dd className="text-slate-700">Choose a male or female physiotherapist when you book.</dd></div>
                <div>
                  <dt className="font-bold text-brand-primary">Fees</dt>
                  <dd className="text-slate-700">
                    Fees depend on your treatment.{" "}
                    <a href={whatsappLink("Hello, could you share your consultation and session fees?")} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                      <MessageCircle size={16} aria-hidden="true" /> Ask on WhatsApp
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <Link href="/booking" className="btn-navy w-full !py-4" data-cta="first-visit">Book your first visit</Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-custom max-w-4xl">
          <h2 className="mb-8 text-3xl">First visit questions</h2>
          <FaqList faqs={FAQS} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
