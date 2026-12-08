import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, CheckCircle2, Clock } from "lucide-react";
import { CONDITIONS, getCondition } from "@/content/conditions";
import { SERVICES } from "@/content/services";
import { DOCTORS } from "@/content/clinic";
import { pageMeta } from "@/lib/seo";
import { conditionSchema } from "@/lib/schema";
import { Breadcrumbs, CtaBand, DoctorCard, FaqList, JsonLd, MedicalDisclaimer, PageHero, RedFlags, ServiceCard } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CONDITIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const condition = getCondition((await params).slug);
  if (!condition) return {};
  return pageMeta({ title: condition.metaTitle, description: condition.metaDescription, path: `/conditions/${condition.slug}` });
}

export default async function ConditionPage({ params }: Props) {
  const condition = getCondition((await params).slug);
  if (!condition) notFound();

  const services = SERVICES.filter((s) => condition.serviceSlugs.includes(s.slug)).slice(0, 4);
  const bookHref = `/booking?service=${condition.serviceSlugs[0]}&concern=${encodeURIComponent(condition.name)}`;

  return (
    <>
      <JsonLd data={conditionSchema(condition)} />
      <PageHero eyebrow="Condition" title={condition.title} intro={condition.summary} illustration={condition.illustration}>
        <Link href={bookHref} className="btn-primary mt-8" data-cta={`condition-hero-${condition.slug}`}>
          <CalendarCheck size={18} aria-hidden="true" /> Book for {condition.name.toLowerCase()}
        </Link>
      </PageHero>
      <Breadcrumbs items={[{ name: "Conditions", href: "/conditions" }, { name: condition.name, href: `/conditions/${condition.slug}` }]} />

      <div className="container-custom grid gap-12 py-12 lg:grid-cols-12 lg:py-16">
        <article className="lg:col-span-8">
          {condition.localNames?.length ? (
            <p className="mb-6 flex flex-wrap items-center gap-2 text-slate-600">
              <span className="font-semibold text-slate-700">Also known as:</span>
              {condition.localNames.map((n) => {
                const urduScript = /[؀-ۿ]/.test(n);
                return (
                  <span
                    key={n}
                    lang={urduScript ? "ur" : "ur-Latn"}
                    dir={urduScript ? "rtl" : undefined}
                    className={`rounded-full bg-brand-light px-3 py-1 text-sm text-brand-primary ${urduScript ? "font-urdu text-base" : ""}`}
                  >
                    {n}
                  </span>
                );
              })}
            </p>
          ) : null}
          <div className="prose-clinic">
            {condition.intro.map((p) => <p key={p.slice(0, 40)} className="text-xl">{p}</p>)}

            <h2>Common symptoms</h2>
            <ul>{condition.symptoms.map((s) => <li key={s}>{s}</li>)}</ul>

            <h2>Common causes</h2>
            <ul>{condition.causes.map((s) => <li key={s}>{s}</li>)}</ul>

            <h2>{condition.treatment.heading}</h2>
            <ul>{condition.treatment.list?.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>

          <div className="my-10 flex gap-4 rounded-2xl border border-brand-green/20 bg-brand-green/5 p-6">
            <Clock size={28} aria-hidden="true" className="shrink-0 text-brand-green" />
            <div>
              <h2 className="text-xl">How many sessions will I need?</h2>
              <p className="mt-2 text-lg leading-relaxed text-slate-700">{condition.sessions}</p>
              <p className="mt-2 text-sm text-slate-600">This is a general guide. We give you a personal estimate after your assessment.</p>
            </div>
          </div>

          <div className="prose-clinic">
            <h2>What you can do at home</h2>
          </div>
          <ul className="mt-2 space-y-3">
            {condition.selfCare.map((s) => (
              <li key={s} className="flex gap-3 text-lg text-slate-700">
                <CheckCircle2 size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-green" /> {s}
              </li>
            ))}
          </ul>

          <RedFlags items={condition.redFlags} />

          <section className="mt-12">
            <h2 className="mb-6 text-2xl md:text-3xl">Treatments for {condition.name.toLowerCase()}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="mb-6 text-2xl md:text-3xl">{condition.name}: frequently asked questions</h2>
            <FaqList faqs={condition.faqs} />
          </section>
          <MedicalDisclaimer />
        </article>

        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl bg-brand-primary p-6 text-white">
            <h2 className="text-xl text-white">Get help with {condition.name.toLowerCase()}</h2>
            <p className="mt-2 text-white/80">Mon – Sat, 4–10 PM. Male &amp; female doctors. Home visits available.</p>
            <Link href={bookHref} className="btn-primary mt-5 w-full" data-cta={`condition-sidebar-${condition.slug}`}>Book Appointment</Link>
          </div>
          {DOCTORS.map((d) => <DoctorCard key={d.slug} doctor={d} />)}
        </aside>
      </div>

      <CtaBand bookHref={bookHref} whatsappMessage={`Hello, I would like to book an appointment for ${condition.name.toLowerCase()}.`} section={`condition-cta-${condition.slug}`} />
    </>
  );
}
