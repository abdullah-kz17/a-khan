import Link from "next/link";
import { CLINIC } from "@/content/clinic";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMeta({
  title: "Terms of Use",
  description: "Terms for using the A-Khan Physiotherapy website and booking appointments online, on WhatsApp or by phone.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" path="/terms" updated="3 December 2026">
      <p>By using akhanphysio.com you agree to these terms. If you don&apos;t agree, please don&apos;t use the website.</p>

      <h2>Booking requests</h2>
      <ul>
        <li>Submitting the booking form sends a <strong>request</strong>. Your appointment is confirmed only when we contact you on WhatsApp or by phone.</li>
        <li>Please give accurate contact details so we can reach you.</li>
        <li>If you need to cancel or reschedule, let us know as early as possible on WhatsApp ({CLINIC.whatsapp.display}) or by phone ({CLINIC.phone.display}).</li>
        <li>Fees are shared before your appointment and may differ for clinic visits, home visits and different treatments.</li>
      </ul>

      <h2>Not an emergency service</h2>
      <p>
        Our clinic and website are not for emergencies. If you have a medical emergency, call <strong>1122</strong> or go to the nearest hospital emergency
        department.
      </p>

      <h2>Health information on this website</h2>
      <p>
        The information on this website is general and educational. It is not a diagnosis or a substitute for an assessment by a qualified clinician.
        Read our <Link href="/medical-disclaimer">Medical Disclaimer</Link>.
      </p>

      <h2>Reviews</h2>
      <p>Reviews shown on this website are quoted from our Google Business Profile, with names shortened for privacy. Individual results vary.</p>

      <h2>Content and trademarks</h2>
      <p>The text, photos and logo on this website belong to {CLINIC.name}. Please don&apos;t copy them without permission.</p>

      <h2>Links to other websites</h2>
      <p>We link to services such as Google Maps, WhatsApp, Facebook and Instagram. We are not responsible for their content or privacy practices.</p>

      <h2>Changes</h2>
      <p>We may update these terms. The date at the top shows the latest version.</p>

      <h2>Contact</h2>
      <p>
        {CLINIC.name}, {CLINIC.address.full}. Phone {CLINIC.phone.display}. Email <a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>.
      </p>
    </LegalPage>
  );
}
