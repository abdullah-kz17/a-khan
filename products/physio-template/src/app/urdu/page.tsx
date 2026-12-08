import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { CLINIC, whatsappLink } from "@/content/clinic";
import { CONDITIONS } from "@/content/conditions";
import { ROMAN_URDU_FAQS, URDU_FAQS } from "@/content/urdu";
import { pageMeta } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { Breadcrumbs, CtaBand, FaqList, JsonLd, PageHero } from "@/components/ui";

export const metadata = pageMeta({
  title: "Physiotherapy Urdu FAQ – Kamar Dard ka Ilaj",
  description:
    "Lahore mein kamar, gardan aur ghutnon ke dard ka ilaj. Lady physiotherapist aur ghar par ilaj ki sahulat. Timings aur booking ki maloomat Urdu mein.",
  path: "/urdu",
  locale: "ur_PK",
  languages: { "en-PK": "/faq", "ur-PK": "/urdu" },
});

export default function UrduPage() {
  // Conditions listed by the name patients use in Roman Urdu, linking to the full English pages
  const conditions = CONDITIONS.filter((c) => c.localNames?.length);

  return (
    <div lang="ur-Latn">
      {/* One FAQPage block for the whole page (two FaqLists below render without their own schema) */}
      <JsonLd data={{ ...faqSchema([...ROMAN_URDU_FAQS, ...URDU_FAQS]), inLanguage: "ur" }} />
      <PageHero
        eyebrow="Urdu · اردو"
        title="Physiotherapy ke baare mein aam sawalat"
        intro="Fateh Garh, Lahore mein kamar, gardan, ghutnon aur kandhe ke dard ka ilaj. Male aur female DPT doctors. Ghar par physiotherapy ki sahulat bhi mojood hai."
      >
        <div className="mt-8 flex flex-wrap gap-3" lang="en">
          <a href={whatsappLink("Assalam o Alaikum, mujhe appointment chahiye.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" data-cta="urdu-hero-whatsapp">
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp {CLINIC.whatsapp.display}
          </a>
          <a href={`tel:${CLINIC.phone.tel}`} className="btn-outline" data-cta="urdu-hero-call">
            <Phone size={18} aria-hidden="true" /> Call {CLINIC.phone.display}
          </a>
        </div>
      </PageHero>
      <Breadcrumbs items={[{ name: "Urdu", href: "/urdu" }]} />

      <section className="section-padding">
        <div className="container-custom max-w-4xl space-y-14">
          <div>
            <h2 className="mb-6 text-2xl md:text-3xl">Aam sawalat (Roman Urdu)</h2>
            <FaqList faqs={ROMAN_URDU_FAQS} withSchema={false} />
          </div>

          <div lang="ur" dir="rtl" className="font-urdu">
            <h2 className="mb-6 text-2xl md:text-3xl">اکثر پوچھے جانے والے سوالات</h2>
            <FaqList faqs={URDU_FAQS} withSchema={false} />
          </div>

          <div>
            <h2 className="mb-2 text-2xl md:text-3xl">Hum in takaleef ka ilaj karte hain</h2>
            <p className="mb-6 text-slate-600" lang="en">Each link opens the full page (in English) with symptoms, treatment, number of sessions and warning signs.</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {conditions.map((c) => {
                const roman = c.localNames!.find((n) => !/[؀-ۿ]/.test(n));
                const urdu = c.localNames!.find((n) => /[؀-ۿ]/.test(n));
                return (
                  <li key={c.slug}>
                    <Link href={`/conditions/${c.slug}`} className="card flex items-center justify-between gap-3 !p-4">
                      <span>
                        <span className="block font-bold capitalize text-brand-primary">{roman}</span>
                        <span className="block text-sm text-slate-600" lang="en">{c.name}</span>
                      </span>
                      {urdu && <span lang="ur" dir="rtl" className="font-urdu text-lg text-brand-green">{urdu}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="text-slate-600" lang="en">
            Read in English: <Link href="/faq" className="link">Frequently asked questions</Link>
          </p>
        </div>
      </section>

      <div lang="en">
        <CtaBand
          title="Appointment ke liye rabta karein"
          text="WhatsApp par message karein ya call karein. Peer se Hafta, sham 4 se raat 10 baje tak."
          whatsappMessage="Assalam o Alaikum, mujhe appointment chahiye."
          section="urdu-cta"
        />
      </div>
    </div>
  );
}
