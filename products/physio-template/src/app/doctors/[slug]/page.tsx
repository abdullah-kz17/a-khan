import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, CalendarCheck } from "lucide-react";
import { DOCTORS, getDoctor } from "@/content/clinic";
import { SERVICES } from "@/content/services";
import { REVIEWS } from "@/content/reviews";
import { pageMeta } from "@/lib/seo";
import { doctorSchema } from "@/lib/schema";
import { Breadcrumbs, CtaBand, DoctorAvatar, JsonLd, ReviewCard, ServiceCard } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props) {
  const d = getDoctor((await params).slug);
  if (!d) return {};
  return pageMeta({
    title: `${d.name} – ${d.role.split(" · ")[0]} in Lahore`,
    description: `${d.name} (${d.credentials}) at A-Khan Physiotherapy, Fateh Garh, Lahore. ${d.focus.slice(0, 4).join(", ")}. Book online or on WhatsApp.`.slice(0, 158),
    path: `/doctors/${d.slug}`,
  });
}

export default async function DoctorPage({ params }: Props) {
  const doctor = getDoctor((await params).slug);
  if (!doctor) notFound();

  const services = SERVICES.filter((s) => doctor.serviceSlugs.includes(s.slug));
  const reviews = REVIEWS.filter((r) => r.doctor === doctor.name || r.doctor === "Both").slice(0, 4);
  const bookHref = `/booking?doctor=${doctor.slug}`;

  return (
    <>
      <JsonLd data={doctorSchema(doctor)} />
      <Breadcrumbs items={[{ name: "Our Doctors", href: "/doctors" }, { name: doctor.name, href: `/doctors/${doctor.slug}` }]} />

      <section className="section-padding">
        <div className="container-custom grid items-start gap-10 lg:grid-cols-12">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-brand-light lg:col-span-5">
            <DoctorAvatar doctor={doctor} />
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow">{doctor.gender === "female" ? "Female physiotherapist" : "Male physiotherapist"}</p>
            <h1 className="mt-4 text-4xl md:text-5xl">{doctor.name}</h1>
            <p className="mt-2 text-xl font-semibold text-slate-700">{doctor.role}</p>
            <p className="mt-1 font-semibold text-brand-green">{doctor.credentials}</p>

            <div className="prose-clinic mt-6">
              {doctor.bio.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </div>

            <h2 className="mt-8 text-2xl">Qualifications &amp; certifications</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {[...doctor.credentialList.map((c) => `${c.full} (${c.short})`), ...doctor.extraCertifications].map((c) => (
                <li key={c} className="flex gap-2 text-slate-700">
                  <BadgeCheck size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-green" /> {c}
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-2xl">Areas of focus</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {doctor.focus.map((f) => (
                <li key={f} className="rounded-full bg-brand-light px-4 py-2 text-sm font-semibold text-brand-primary">{f}</li>
              ))}
            </ul>

            <Link href={bookHref} className="btn-navy mt-8" data-cta={`doctor-page-${doctor.slug}`}>
              <CalendarCheck size={18} aria-hidden="true" /> Book with {doctor.shortName}
            </Link>
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section-padding bg-brand-light">
          <div className="container-custom">
            <h2 className="mb-8 text-3xl">What patients say about {doctor.shortName}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {reviews.map((r) => <ReviewCard key={r.author} review={r} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding">
        <div className="container-custom">
          <h2 className="mb-8 text-3xl">Treatments by {doctor.shortName}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>
      <CtaBand bookHref={bookHref} whatsappMessage={`Hello, I would like to book an appointment with ${doctor.name}.`} section={`doctor-cta-${doctor.slug}`} />
    </>
  );
}
