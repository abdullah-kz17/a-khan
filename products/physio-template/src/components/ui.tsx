// Small server-rendered building blocks shared by all pages.

import Link from "next/link";
import Image from "next/image";
import {
  Activity, Bone, Trophy, Syringe, Sparkles, Droplet, Brain, Stethoscope, Hand, Baby, Heart, Zap, Bandage,
  ArrowRight, Star, ChevronRight, Quote, MessageCircle, CalendarCheck, AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import type { Faq, IconName, Section } from "@/content/types";
import type { ServiceContent, ConditionContent } from "@/content/types";
import { CLINIC, whatsappLink, type Doctor } from "@/content/clinic";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import type { Review } from "@/content/reviews";

// ── JSON-LD ────────────────────────────────────────────────────────────────
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: content is our own; "<" is escaped to avoid breaking out of the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

// ── Icons ──────────────────────────────────────────────────────────────────
const ICONS: Record<IconName, LucideIcon> = {
  activity: Activity, bone: Bone, trophy: Trophy, syringe: Syringe, sparkles: Sparkles, droplet: Droplet,
  brain: Brain, stethoscope: Stethoscope, hand: Hand, baby: Baby, heart: Heart, zap: Zap, tape: Bandage,
};
export function ServiceIcon({ name, size = 24 }: { name: IconName; size?: number }) {
  const Icon = ICONS[name] ?? Activity;
  return <Icon size={size} aria-hidden="true" />;
}

// ── Page hero (no JS animation → instant LCP) ─────────────────────────────
export function PageHero({ eyebrow, title, intro, illustration, children }: { eyebrow: string; title: string; intro?: string; illustration?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-brand-primary">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-secondary/10 blur-3xl" />
      <div className={`container-custom relative py-14 md:py-20 ${illustration ? "grid items-center gap-10 md:grid-cols-[1fr_260px] lg:grid-cols-[1fr_340px]" : ""}`}>
        <div>
          <p className="eyebrow-dark mb-5">{eyebrow}</p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/80 md:text-xl">{intro}</p>}
          {children}
        </div>
        {illustration && (
          <div className="relative hidden aspect-square w-full overflow-hidden rounded-[2rem] bg-white shadow-xl md:block">
            <Image src={illustration} alt="" fill priority sizes="(max-width: 1024px) 260px, 340px" className="object-contain p-4" />
          </div>
        )}
      </div>
    </section>
  );
}

// ── Breadcrumbs (+ BreadcrumbList schema) ──────────────────────────────────
export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="border-b border-slate-100 bg-brand-light">
      <ol className="container-custom flex flex-wrap items-center gap-1 py-3 text-sm text-slate-600">
        {all.map((item, i) => (
          <li key={item.href} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} aria-hidden="true" className="text-slate-400" />}
            {i === all.length - 1 ? (
              <span aria-current="page" className="font-semibold text-brand-primary">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:text-brand-green hover:underline">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbSchema(all)} />
    </nav>
  );
}

// ── Section heading ────────────────────────────────────────────────────────
export function SectionHeading({ eyebrow, title, intro, center = false, id }: { eyebrow?: string; title: string; intro?: string; center?: boolean; id?: string }) {
  return (
    <div className={center ? "mx-auto mb-12 max-w-3xl text-center" : "mb-10 max-w-3xl"}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 id={id} className="text-3xl leading-tight md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-slate-600">{intro}</p>}
    </div>
  );
}

// ── Long-form content sections ─────────────────────────────────────────────
export function ContentSections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.body?.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          {s.list && (
            <ul>
              {s.list.map((li) => <li key={li}>{li}</li>)}
            </ul>
          )}
          {s.steps && (
            <ol>
              {s.steps.map((li) => <li key={li}>{li}</li>)}
            </ol>
          )}
        </section>
      ))}
    </>
  );
}

// ── FAQ (all answers in the HTML; <details> needs no JS) ──────────────────
export function FaqList({ faqs, withSchema = true }: { faqs: Faq[]; withSchema?: boolean }) {
  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group p-5 md:p-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-bold text-brand-primary [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg">{f.q}</h3>
            <ChevronRight size={20} aria-hidden="true" className="mt-1 shrink-0 text-brand-green transition-transform group-open:rotate-90" />
          </summary>
          <p className="mt-3 leading-relaxed text-slate-700">{f.a}</p>
        </details>
      ))}
      {withSchema && <JsonLd data={faqSchema(faqs)} />}
    </div>
  );
}

// ── Cards ──────────────────────────────────────────────────────────────────
function CardVisual({ src, icon }: { src?: string; icon?: IconName }) {
  return (
    <span className="relative mb-5 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-brand-light text-brand-green">
      {src ? (
        <Image src={src} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain p-2 transition-transform duration-300 group-hover:scale-105" />
      ) : (
        <ServiceIcon name={icon ?? "activity"} size={48} />
      )}
    </span>
  );
}

export function ServiceCard({ service }: { service: ServiceContent }) {
  return (
    <Link href={`/services/${service.slug}`} className="card group flex h-full flex-col">
      <CardVisual src={service.illustration} icon={service.icon} />
      <h3 className="text-xl group-hover:text-brand-green">{service.name}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-slate-600">{service.summary}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-green">
        Learn more <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function ConditionCard({ condition }: { condition: ConditionContent }) {
  return (
    <Link href={`/conditions/${condition.slug}`} className="card group flex h-full flex-col">
      <CardVisual src={condition.illustration} />
      <h3 className="text-lg group-hover:text-brand-green">{condition.name}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600">{condition.summary}</p>
      <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-green">
        Treatment <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function DoctorAvatar({ doctor, className = "" }: { doctor: Doctor; className?: string }) {
  return doctor.photo ? (
    <Image src={doctor.photo} alt={`${doctor.name}, ${doctor.role}`} fill sizes="(max-width: 768px) 100vw, 400px" className={`object-cover object-top ${className}`} />
  ) : (
    <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-primary to-[#1f5aa6] ${className}`} role="img" aria-label={`${doctor.name}, ${doctor.role}`}>
      <span className="font-heading text-6xl font-bold text-white/90">{doctor.initials}</span>
    </div>
  );
}

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="card flex flex-col overflow-hidden p-0">
      <div className="relative aspect-[4/3] bg-brand-light">
        <DoctorAvatar doctor={doctor} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-green">{doctor.gender === "female" ? "Female physiotherapist" : "Male physiotherapist"}</p>
        <h3 className="mt-1 text-2xl">{doctor.name}</h3>
        <p className="mt-1 font-semibold text-slate-700">{doctor.role}</p>
        <p className="mt-2 text-sm font-semibold text-slate-600">{doctor.credentials}</p>
        {doctor.extraCertifications.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {doctor.extraCertifications.map((c) => (
              <li key={c} className="rounded-full bg-brand-green/10 px-3 py-1 text-xs font-bold text-brand-green">{c}</li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex flex-wrap gap-3 pt-2">
          <Link href={`/doctors/${doctor.slug}`} className="btn-outline">View profile</Link>
          <Link href={`/booking?doctor=${doctor.slug}`} className="btn-navy" data-cta={`doctor-card-${doctor.slug}`}>Book with {doctor.shortName}</Link>
        </div>
      </div>
    </article>
  );
}

// ── Reviews ────────────────────────────────────────────────────────────────
export function Stars({ size = 16 }: { size?: number }) {
  return (
    <span className="flex gap-0.5 text-amber-500" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={size} className="fill-current" />)}
    </span>
  );
}

export function GoogleRating({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href={CLINIC.google.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 rounded-xl px-4 py-2.5 ${dark ? "bg-white/10 text-white hover:bg-white/15" : "border border-slate-200 bg-white text-brand-primary hover:border-brand-green"}`}
    >
      <Stars />
      <span className="text-sm">
        <strong className="text-base">{CLINIC.google.rating}</strong> on Google · {CLINIC.google.reviewCount} reviews
      </span>
    </a>
  );
}

// Avatar colour picked from the name, so each reviewer keeps the same colour
const AVATAR_COLOURS = ["bg-brand-primary", "bg-brand-green", "bg-teal-700", "bg-amber-700", "bg-sky-700", "bg-rose-700"];
function avatarColour(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_COLOURS[h % AVATAR_COLOURS.length];
}

export function ReviewCard({ review }: { review: Review }) {
  const treatedBy = review.doctor === "Both" ? "Dr. Moez & Dr. Aniqa" : review.doctor;
  return (
    <figure className="relative mb-5 break-inside-avoid rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <Quote size={44} aria-hidden="true" className="absolute right-5 top-5 rotate-180 text-brand-secondary/20" />
      <figcaption className="flex items-center gap-3 pr-12">
        <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-heading text-lg font-bold text-white ${avatarColour(review.author)}`}>
          {review.author.charAt(0)}
        </span>
        <span>
          <span className="block font-bold text-brand-primary">{review.author}</span>
          <span className="block text-xs text-slate-500">Posted on Google · {review.when}</span>
        </span>
      </figcaption>
      <div className="mt-4 flex items-center gap-2">
        <Stars />
        <span className="sr-only">5 out of 5 stars</span>
      </div>
      <blockquote className="mt-3 leading-relaxed text-slate-700">“{review.text}”</blockquote>
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 text-sm">
        <span className="rounded-full bg-brand-secondary/15 px-3 py-1 font-semibold text-brand-green">{review.topic}</span>
        {treatedBy && <span className="text-slate-600">Treated by {treatedBy}</span>}
      </div>
    </figure>
  );
}

/** Rating panel: big score, review count, leave-a-review CTA and what patients came in for. */
export function RatingSummary({ topics = [] }: { topics?: string[] }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-brand-primary p-7 text-white md:p-8">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-secondary/15 blur-2xl" />
      <p className="relative text-sm font-semibold uppercase tracking-wider text-white/70">Google rating</p>
      <div className="relative mt-3 flex items-end gap-2">
        <span className="font-heading text-6xl font-bold leading-none">{CLINIC.google.rating}</span>
        <span className="mb-1 text-white/70">/ 5</span>
      </div>
      <div className="relative mt-3"><Stars size={22} /></div>
      <p className="relative mt-3 text-white/80">
        Based on <strong className="text-white">{CLINIC.google.reviewCount} reviews</strong> on Google ({CLINIC.google.asOf})
      </p>
      <div className="relative mt-6 flex flex-col gap-3">
        <a href={CLINIC.google.reviewUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" data-cta="rating-leave-review">
          <Star size={18} aria-hidden="true" /> Leave a review
        </a>
        <a href={CLINIC.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1 text-sm font-semibold text-white/80 hover:text-white">
          Read all reviews on Google <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
      {topics.length > 0 && (
        <div className="relative mt-7 border-t border-white/15 pt-5">
          <p className="text-sm font-semibold text-white/70">Patients came to us for</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {topics.map((t) => <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-sm text-white">{t}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

// ── Call-to-action band ────────────────────────────────────────────────────
export function CtaBand({ title = "Ready to get rid of pain?", text, bookHref = "/booking", whatsappMessage, section = "cta-band" }: { title?: string; text?: string; bookHref?: string; whatsappMessage?: string; section?: string }) {
  return (
    <section className="bg-brand-primary" data-section={section}>
      <div className="container-custom flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center md:py-16">
        <div className="max-w-2xl">
          <h2 className="text-3xl text-white md:text-4xl">{title}</h2>
          <p className="mt-3 text-lg text-white/80">
            {text ?? `Book online or message us on WhatsApp. Open ${CLINIC.hours.daysShort}, ${CLINIC.hours.display}. Male and female doctors available.`}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href={bookHref} className="btn-primary" data-cta={section}>
            <CalendarCheck size={18} aria-hidden="true" /> Book Appointment
          </Link>
          <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Red-flag / medical safety box ──────────────────────────────────────────
export function RedFlags({ items }: { items: string[] }) {
  return (
    <aside className="my-10 rounded-2xl border-2 border-red-200 bg-red-50 p-6" aria-labelledby="red-flags-title">
      <h2 id="red-flags-title" className="flex items-center gap-2 text-xl text-red-800">
        <AlertTriangle size={22} aria-hidden="true" /> Get urgent medical help if you have:
      </h2>
      <ul className="mt-3 space-y-2 text-red-900">
        {items.map((r) => <li key={r} className="flex gap-2"><span aria-hidden="true">•</span>{r}</li>)}
      </ul>
      <p className="mt-4 text-sm font-semibold text-red-900">In an emergency, call 1122 or go to the nearest hospital emergency department.</p>
    </aside>
  );
}

export function MedicalDisclaimer() {
  return (
    <p className="mt-10 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
      This page is for general information and is not a diagnosis or a substitute for a medical assessment. Results vary from person to person.
      See our <Link href="/medical-disclaimer" className="link">medical disclaimer</Link>.
    </p>
  );
}
