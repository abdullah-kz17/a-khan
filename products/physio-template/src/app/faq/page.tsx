import Link from "next/link";
import { GENERAL_FAQS } from "@/content/faqs";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, CtaBand, FaqList, PageHero } from "@/components/ui";

export const metadata = pageMeta({
  title: "Physiotherapy FAQ – Timings, Fees, Home Visits",
  description:
    "Answers about A-Khan Physiotherapy in Lahore: timings, location, female physiotherapist, home visits, fees, referrals, session length and more.",
  path: "/faq",
  languages: { "en-PK": "/faq", "ur-PK": "/urdu" },
});

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" intro="Can't find your answer? Message us on WhatsApp and we'll reply during clinic hours." />
      <Breadcrumbs items={[{ name: "FAQ", href: "/faq" }]} />
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <p className="mb-6 rounded-xl bg-brand-light px-5 py-4 text-slate-700">
            Urdu mein parhna chahte hain?{" "}
            <Link href="/urdu" className="link" lang="ur-Latn">Urdu aur Roman Urdu mein sawalat</Link>{" "}
            <span lang="ur" className="font-urdu">(اردو)</span>
          </p>
          <FaqList faqs={GENERAL_FAQS} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
