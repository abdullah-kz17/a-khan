import { Star } from "lucide-react";
import { CLINIC } from "@/content/clinic";
import { REVIEWS, REVIEW_TOPICS } from "@/content/reviews";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, CtaBand, GoogleRating, PageHero, RatingSummary, ReviewCard } from "@/components/ui";

export const metadata = pageMeta({
  title: `Patient Reviews – ${CLINIC.google.rating} on Google`,
  description: `Real Google reviews of A-Khan Physiotherapy, Lahore: rated ${CLINIC.google.rating} from ${CLINIC.google.reviewCount} reviews for back pain, frozen shoulder, sports injuries and more.`,
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Patient reviews"
        title={`Rated ${CLINIC.google.rating} by patients on Google`}
        intro={`Real reviews from our Google Business Profile (${CLINIC.google.reviewCount} reviews as of ${CLINIC.google.asOf}). Quoted as written, with names shortened for privacy.`}
      >
        <div className="mt-8"><GoogleRating dark /></div>
      </PageHero>
      <Breadcrumbs items={[{ name: "Reviews", href: "/reviews" }]} />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[340px_1fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <RatingSummary topics={REVIEW_TOPICS} />
            </div>
            <div className="gap-5 md:columns-2">
              {REVIEWS.map((r) => <ReviewCard key={r.author} review={r} />)}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl bg-brand-light p-8 text-center">
            <h2 className="text-2xl">Were you treated at A-Khan Physiotherapy?</h2>
            <p className="max-w-xl text-lg text-slate-700">Your review helps other patients in Lahore find the right care. It takes less than a minute.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={CLINIC.google.reviewUrl} target="_blank" rel="noopener noreferrer" className="btn-navy" data-cta="leave-review">
                <Star size={18} aria-hidden="true" /> Leave a Google review
              </a>
              <a href={CLINIC.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">Read all reviews on Google</a>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
