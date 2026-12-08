import { DOCTORS } from "@/content/clinic";
import { pageMeta } from "@/lib/seo";
import { doctorSchema } from "@/lib/schema";
import { Breadcrumbs, CtaBand, DoctorCard, JsonLd, PageHero } from "@/components/ui";

export const metadata = pageMeta({
  title: "Our Physiotherapists – Male & Female DPT Doctors",
  description:
    "Meet Dr. Moez Khan (DPT, COMT, CDNP, Chiropractor UK) and Dr. Aniqa Aslam (DPT, MS SPT, FIFA certified sports physiotherapist) in Lahore.",
  path: "/doctors",
});

export default function DoctorsPage() {
  return (
    <>
      <JsonLd data={DOCTORS.map(doctorSchema)} />
      <PageHero
        eyebrow="Our doctors"
        title="Male and female physiotherapists you can trust"
        intro="Both of our doctors hold a Doctor of Physical Therapy (DPT) degree, with further certifications in manual therapy, dry needling, sports physiotherapy, chiropractic care and Hijama."
      />
      <Breadcrumbs items={[{ name: "Our Doctors", href: "/doctors" }]} />
      <section className="section-padding">
        <div className="container-custom grid gap-8 md:grid-cols-2">
          {DOCTORS.map((d) => <DoctorCard key={d.slug} doctor={d} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
