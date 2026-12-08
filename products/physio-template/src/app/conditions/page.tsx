import { CONDITIONS } from "@/content/conditions";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, ConditionCard, CtaBand, PageHero } from "@/components/ui";

export const metadata = pageMeta({
  title: "Conditions We Treat – Back Pain, Sciatica & More",
  description:
    "Physiotherapy in Lahore for back & neck pain, sciatica, slipped disc, cervical, frozen shoulder, knee pain, Bell's palsy, carpal tunnel and pregnancy pain.",
  path: "/conditions",
});

export default function ConditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Conditions we treat"
        title="What brings you to us?"
        intro="Choose your condition to learn about symptoms, causes, how we treat it, how many sessions it usually takes, and when to seek urgent care."
      />
      <Breadcrumbs items={[{ name: "Conditions", href: "/conditions" }]} />
      <section className="section-padding">
        <div className="container-custom grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CONDITIONS.map((c) => <ConditionCard key={c.slug} condition={c} />)}
        </div>
      </section>
      <CtaBand title="Don't see your condition?" text="We treat many more problems than listed here. Message us on WhatsApp and describe what you're feeling." />
    </>
  );
}
