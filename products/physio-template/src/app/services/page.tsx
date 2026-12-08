import { SERVICES } from "@/content/services";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, CtaBand, PageHero, ServiceCard } from "@/components/ui";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata = pageMeta({
  title: "Physiotherapy & Chiropractic Services in Lahore",
  description:
    "Physiotherapy, chiropractic care, sports rehab, dry needling, acupuncture, Hijama, stroke and post-surgery rehab in Fateh Garh, Lahore. Home visits.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Physiotherapy, Chiropractic & Rehab Services"
        intro="Every treatment plan starts with an assessment. We then combine the services below to treat the cause of your pain, not just the symptoms."
      />
      <Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => <ServiceCard key={s.slug} service={s} />)}
            <Link href="/home-visits" className="card group flex h-full flex-col border-brand-green/30 bg-brand-green/5">
              <span className="relative mb-5 block aspect-[16/10] overflow-hidden rounded-xl bg-white">
                <Image src="/images/illustrations/home-visit.webp" alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain p-2 transition-transform duration-300 group-hover:scale-105" />
              </span>
              <h2 className="text-xl group-hover:text-brand-green">Home Visits</h2>
              <p className="mt-2 flex-1 leading-relaxed text-slate-600">Physiotherapy at home for elderly, stroke and post-surgery patients across Lahore.</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-green">Learn more <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </div>
      </section>
      <CtaBand title="Not sure which treatment you need?" text="Book an assessment, or describe your problem on WhatsApp and we'll advise you." />
    </>
  );
}
