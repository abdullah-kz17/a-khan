import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { CLINIC, DOCTORS } from "@/content/clinic";
import { GALLERY } from "@/content/gallery";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, CtaBand, DoctorCard, GoogleRating, PageHero } from "@/components/ui";

export const metadata = pageMeta({
  title: "About A-Khan Physiotherapy & Kinetic Expert Clinic",
  description:
    "A-Khan Physiotherapy in Fateh Garh, Lahore: founded by Dr. Moez Khan, with male and female DPT doctors. Our approach: treat the cause, not just the symptoms.",
  path: "/about",
});

const PRINCIPLES = [
  { title: "Assessment first", text: "Every patient is examined properly before treatment begins, so we treat the cause and not just the pain." },
  { title: "Hands-on and active", text: "We combine manual therapy and chiropractic adjustment with exercise, because lasting results come from both." },
  { title: "Honest advice", text: "We tell you what treatment can realistically achieve, roughly how long it will take, and when you need a different specialist." },
  { title: "Comfort and dignity", text: "Male and female physiotherapists, a clean and private clinic, and home visits for patients who can't travel." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the clinic"
        title={`“${CLINIC.tagline}.”`}
        intro={`${CLINIC.name} is a physiotherapy and chiropractic clinic in Fateh Garh, Lahore, founded by Dr. Moez Khan.`}
      />
      <Breadcrumbs items={[{ name: "About", href: "/about" }]} />

      <section className="section-padding">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="prose-clinic">
              <h2 className="!mt-0">Our story</h2>
              <p>
                A-Khan Physiotherapy was founded by Dr. Moez Khan around one principle, summed up in the clinic&apos;s motto:{" "}
                <strong>we treat the disease, not the symptoms.</strong>
              </p>
              <p>
                That means every patient gets a proper assessment, a clear explanation of what is causing the problem, and a personal plan that
                combines hands-on treatment with exercise.
              </p>
              <p>
                Today the clinic has two DPT physiotherapists, Dr. Moez Khan and sports physiotherapist Dr. Aniqa Aslam. Together they treat back
                and neck pain, sports injuries, stroke and post-surgery recovery, and much more, at the clinic and in patients&apos; homes.
              </p>
            </div>
            <div className="mt-6"><GoogleRating /></div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={GALLERY[0].src} alt={GALLERY[0].alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-light">
        <div className="container-custom">
          <h2 className="mb-10 text-3xl md:text-4xl">How we work</h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="card flex gap-4">
                <CheckCircle2 size={26} aria-hidden="true" className="shrink-0 text-brand-green" />
                <div>
                  <h3 className="text-xl">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <h2 className="mb-10 text-3xl md:text-4xl">Our doctors</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {DOCTORS.map((d) => <DoctorCard key={d.slug} doctor={d} />)}
          </div>
          <p className="mt-8"><Link href="/gallery" className="link">See photos of the clinic</Link></p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
