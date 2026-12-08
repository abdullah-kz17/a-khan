import { GALLERY } from "@/content/gallery";
import { pageMeta } from "@/lib/seo";
import GalleryGrid from "@/components/GalleryGrid";
import { Breadcrumbs, CtaBand, PageHero } from "@/components/ui";

export const metadata = pageMeta({
  title: "Clinic Photos – Inside A-Khan Physiotherapy",
  description:
    "Photos of A-Khan Physiotherapy in Fateh Garh, Lahore: treatment rooms, rehab and exercise equipment, consultation room and waiting area.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Clinic photos" title="Inside the clinic" intro="Real photos of our treatment rooms, rehab equipment and waiting area in Fateh Garh, Lahore." />
      <Breadcrumbs items={[{ name: "Clinic Photos", href: "/gallery" }]} />
      <section className="section-padding">
        <div className="container-custom">
          <GalleryGrid images={GALLERY} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
