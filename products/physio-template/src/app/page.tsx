import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, MessageCircle, Home as HomeIcon, Users, Clock, Award, ClipboardList, Stethoscope, TrendingUp, ArrowRight } from "lucide-react";
import { CLINIC, DOCTORS, whatsappLink } from "@/content/clinic";
import { SERVICES } from "@/content/services";
import { CONDITIONS } from "@/content/conditions";
import { REVIEWS, REVIEW_TOPICS } from "@/content/reviews";
import { GENERAL_FAQS } from "@/content/faqs";
import { GALLERY } from "@/content/gallery";
import { pageMeta } from "@/lib/seo";
import BookingForm from "@/components/BookingForm";
import { ConditionCard, DoctorCard, FaqList, GoogleRating, RatingSummary, ReviewCard, SectionHeading, ServiceCard } from "@/components/ui";

export const metadata = pageMeta({
  title: "Physiotherapist in Lahore – A-Khan Physio & Chiropractic",
  absoluteTitle: true,
  description:
    "Physiotherapy & chiropractic clinic in Fateh Garh, Lahore. Male & female DPT doctors for back pain, sciatica, sports injuries & stroke rehab. Home visits.",
  path: "/",
});

const HOME_SERVICES = ["physiotherapy", "chiropractic-care", "sports-injury-rehab", "dry-needling", "hijama-cupping", "stroke-neuro-rehab", "post-surgery-rehab", "geriatric-physiotherapy"];
const HOME_FAQS = [0, 1, 3, 4, 5, 6].map((i) => GENERAL_FAQS[i]);

export default function HomePage() {
  const services = HOME_SERVICES.map((slug) => SERVICES.find((s) => s.slug === slug)!);
  const conditions = CONDITIONS.slice(0, 8);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-brand-primary" data-section="hero">
        <div className="pointer-events-none absolute -left-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-brand-secondary/10 blur-3xl" />
        <div className="container-custom relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow-dark">“{CLINIC.tagline}”</p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] text-white md:text-5xl xl:text-6xl">
              Physiotherapy &amp; Chiropractic Clinic in <span className="text-brand-secondary">Fateh Garh, Lahore</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
              Get rid of pain and start living freely. Assessment-led treatment for back pain, sciatica, frozen shoulder, sports injuries and stroke
              recovery, with male and female DPT doctors and home visits.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/booking" className="btn-primary !px-8 !py-4 text-base" data-cta="hero">
                <CalendarCheck size={20} aria-hidden="true" /> Book Appointment
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !px-8 !py-4 text-base">
                <MessageCircle size={20} aria-hidden="true" /> WhatsApp Us
              </a>
            </div>
            <div className="mt-8">
              <GoogleRating dark />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/clinic/dr-moez-khan.jpg"
                alt="Dr. Moez Khan, physiotherapist and chiropractor, founder of A-Khan Physiotherapy"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-primary via-brand-primary/70 to-transparent p-6 pt-20">
                <p className="text-2xl font-bold text-white">Dr. Moez Khan</p>
                <p className="text-sm font-semibold text-brand-secondary">DPT, COMT, CDNP · Chiropractor (UK)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust strip ──────────────────────────────────────── */}
      <section aria-label="Why patients choose us" className="border-b border-slate-200 bg-white">
        <ul className="container-custom grid grid-cols-2 gap-x-4 gap-y-6 py-8 md:grid-cols-4 md:gap-6">
          {[
            { icon: Award, title: `${CLINIC.google.rating} ★ on Google`, sub: `${CLINIC.google.reviewCount} patient reviews` },
            { icon: Users, title: "Male & female doctors", sub: "Both DPT physiotherapists" },
            { icon: HomeIcon, title: "Home visits", sub: "Across Lahore" },
            { icon: Clock, title: CLINIC.hours.daysShort, sub: CLINIC.hours.display },
          ].map((item) => (
            <li key={item.title} className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green sm:h-12 sm:w-12">
                <item.icon size={24} aria-hidden="true" />
              </span>
              <span className="min-w-0 break-words">
                <span className="block text-[15px] font-bold leading-snug text-brand-primary sm:text-base">{item.title}</span>
                <span className="block text-sm leading-snug text-slate-600">{item.sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Conditions ───────────────────────────────────────── */}
      <section className="section-padding bg-brand-light" data-section="home-conditions">
        <div className="container-custom">
          <SectionHeading eyebrow="Conditions we treat" title="What's causing your pain?" intro="Choose your problem to see how we treat it, how many sessions it usually takes, and what you can do at home." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {conditions.map((c) => <ConditionCard key={c.slug} condition={c} />)}
          </div>
          <Link href="/conditions" className="btn-outline mt-8">See all conditions <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────── */}
      <section className="section-padding" data-section="home-services">
        <div className="container-custom">
          <SectionHeading eyebrow="Treatments" title="Physiotherapy, chiropractic and rehab under one roof" intro="Every plan starts with an assessment, then combines the treatments that suit your condition." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
          <Link href="/services" className="btn-outline mt-8">All {SERVICES.length} services <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      {/* ── Doctors ──────────────────────────────────────────── */}
      <section className="section-padding bg-brand-light" data-section="home-doctors">
        <div className="container-custom">
          <SectionHeading eyebrow="Meet your doctors" title="Qualified male and female physiotherapists" intro="Both of our doctors hold a Doctor of Physical Therapy (DPT) degree, with further certifications in manual therapy, dry needling, sports physiotherapy and chiropractic care." />
          <div className="grid gap-6 md:grid-cols-2">
            {DOCTORS.map((d) => <DoctorCard key={d.slug} doctor={d} />)}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section className="section-padding" data-section="home-how">
        <div className="container-custom">
          <SectionHeading eyebrow="How it works" title="Three steps to feeling better" center />
          <ol className="grid gap-6 md:grid-cols-3">
            {[
              { icon: CalendarCheck, title: "1. Book", text: "Book online, on WhatsApp or by phone. We confirm your time on WhatsApp." },
              { icon: Stethoscope, title: "2. Assessment", text: "We examine you, review any reports, explain the cause in plain words and start treatment the same day." },
              { icon: TrendingUp, title: "3. Recover", text: "You get a personal treatment plan and home exercises, and we track your progress at every visit." },
            ].map((step) => (
              <li key={step.title} className="card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary text-brand-secondary">
                  <step.icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-center">
            <Link href="/first-visit" className="link inline-flex items-center gap-1"><ClipboardList size={18} aria-hidden="true" /> What to expect at your first visit</Link>
          </p>
        </div>
      </section>

      {/* ── Reviews ──────────────────────────────────────────── */}
      <section className="section-padding bg-brand-light" data-section="home-reviews">
        <div className="container-custom">
          <SectionHeading eyebrow="Patient reviews" title="What our patients say on Google" intro="Real reviews, quoted as written. Names are shortened for privacy." />
          <div className="grid gap-8 lg:grid-cols-[340px_1fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <RatingSummary topics={REVIEW_TOPICS.slice(0, 6)} />
            </div>
            <div>
              <div className="gap-5 md:columns-2">
                {REVIEWS.slice(0, 6).map((r) => <ReviewCard key={r.author} review={r} />)}
              </div>
              <Link href="/reviews" className="btn-outline mt-3">Read all {REVIEWS.length} reviews <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Home visits ──────────────────────────────────────── */}
      <section className="section-padding" data-section="home-visits-band">
        <div className="container-custom grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/clinic/shoulder-wheel-pulley-exercise.jpg" alt="Shoulder wheel and pulley exercise equipment at A-Khan Physiotherapy" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <p className="eyebrow mb-4">Home visits</p>
            <h2 className="text-3xl leading-tight md:text-4xl">Can&apos;t come to the clinic? We&apos;ll come to you.</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Physiotherapy at home for elderly parents, stroke and paralysis patients, and people recovering from surgery or a fracture. A female
              physiotherapist is available.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/home-visits" className="btn-navy">How home visits work</Link>
              <a href={whatsappLink("Hello, I would like to ask about a physiotherapy home visit.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Clinic photos ────────────────────────────────────── */}
      <section className="section-padding bg-brand-light" data-section="home-gallery">
        <div className="container-custom">
          <SectionHeading eyebrow="Inside the clinic" title="A clean, well-equipped space" />
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {GALLERY.slice(0, 4).map((img) => (
              <li key={img.src} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </li>
            ))}
          </ul>
          <Link href="/gallery" className="btn-outline mt-8">View all photos <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="section-padding" data-section="home-faq">
        <div className="container-custom max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="Common questions" center />
          <FaqList faqs={HOME_FAQS} />
          <p className="mt-6 text-center"><Link href="/faq" className="link">See all questions</Link></p>
        </div>
      </section>

      <BookingForm />
    </>
  );
}
