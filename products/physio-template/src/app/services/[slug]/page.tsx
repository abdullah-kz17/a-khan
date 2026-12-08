import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck } from "lucide-react";
import { SERVICES, getService } from "@/content/services";
import { CONDITIONS } from "@/content/conditions";
import { DOCTORS } from "@/content/clinic";
import { pageMeta } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { Breadcrumbs, ContentSections, CtaBand, DoctorCard, FaqList, JsonLd, MedicalDisclaimer, PageHero, ServiceCard, ConditionCard } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMeta({ title: service.metaTitle, description: service.metaDescription, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const conditions = CONDITIONS.filter((c) => service.conditionSlugs.includes(c.slug));
  const doctors = DOCTORS.filter((d) => service.doctorSlugs.includes(d.slug));
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const bookHref = `/booking?service=${service.slug}`;

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <PageHero eyebrow="Service" title={service.title} intro={service.summary} illustration={service.illustration}>
        <Link href={bookHref} className="btn-primary mt-8" data-cta={`service-hero-${service.slug}`}>
          <CalendarCheck size={18} aria-hidden="true" /> Book {service.name}
        </Link>
      </PageHero>
      <Breadcrumbs items={[{ name: "Services", href: "/services" }, { name: service.name, href: `/services/${service.slug}` }]} />

      <div className="container-custom grid gap-12 py-12 lg:grid-cols-12 lg:py-16">
        <article className="lg:col-span-8">
          <div className="prose-clinic">
            {service.intro.map((p) => <p key={p.slice(0, 40)} className="text-xl">{p}</p>)}
            {service.image && (
              <div className="relative my-8 aspect-[16/9] overflow-hidden rounded-2xl">
                <Image src={service.image} alt={`${service.name} at A-Khan Physiotherapy, Lahore`} fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" />
              </div>
            )}
            <ContentSections sections={service.sections} />
          </div>

          {conditions.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-6 text-2xl md:text-3xl">Conditions we treat with {service.name.toLowerCase()}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {conditions.map((c) => <ConditionCard key={c.slug} condition={c} />)}
              </div>
            </section>
          )}

          <section className="mt-12">
            <h2 className="mb-6 text-2xl md:text-3xl">{service.name}: frequently asked questions</h2>
            <FaqList faqs={service.faqs} />
          </section>
          <MedicalDisclaimer />
        </article>

        <aside className="space-y-6 lg:col-span-4">
          <div className="space-y-6">
            <div className="rounded-2xl bg-brand-primary p-6 text-white">
              <h2 className="text-xl text-white">Book {service.name}</h2>
              <p className="mt-2 text-white/80">Mon – Sat, 4–10 PM. Male &amp; female doctors. Home visits available.</p>
              <Link href={bookHref} className="btn-primary mt-5 w-full" data-cta={`service-sidebar-${service.slug}`}>Book Appointment</Link>
            </div>
            {doctors.map((d) => <DoctorCard key={d.slug} doctor={d} />)}
          </div>
        </aside>
      </div>

      <section className="section-padding bg-brand-light">
        <div className="container-custom">
          <h2 className="mb-8 text-3xl">Other services</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {others.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>
      <CtaBand bookHref={bookHref} whatsappMessage={`Hello, I would like to book ${service.name}.`} section={`service-cta-${service.slug}`} />
    </>
  );
}
