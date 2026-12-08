import { pageMeta } from "@/lib/seo";
import BookingForm from "@/components/BookingForm";
import { Breadcrumbs, FaqList } from "@/components/ui";
import { GENERAL_FAQS } from "@/content/faqs";

export const metadata = pageMeta({
  title: "Book a Physiotherapy Appointment in Lahore",
  description:
    "Book physiotherapy, chiropractic or a home visit online. Choose a male or female doctor and a time, Mon–Sat 4–10 PM. We confirm on WhatsApp.",
  path: "/booking",
});

const BOOKING_FAQS = [2, 5, 6, 9, 10].map((i) => GENERAL_FAQS[i]);

export default function BookingPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Book Appointment", href: "/booking" }]} />
      <h1 className="sr-only">Book a physiotherapy appointment</h1>
      <BookingForm heading="Book a physiotherapy appointment" />
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <h2 className="mb-8 text-3xl">Before you book</h2>
          <FaqList faqs={BOOKING_FAQS} />
        </div>
      </section>
    </>
  );
}
