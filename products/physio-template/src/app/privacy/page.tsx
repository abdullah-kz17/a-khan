import Link from "next/link";
import { CLINIC } from "@/content/clinic";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How A-Khan Physiotherapy collects, uses and protects the personal information you share through our website, WhatsApp and phone.",
  path: "/privacy",
});

// Plain-language policy that matches how the site actually works. Have it reviewed by a local lawyer before relying on it.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy" updated="3 December 2026">
      <p>
        This policy explains how {CLINIC.name} (&quot;we&quot;, &quot;us&quot;) handles your personal information when you use akhanphysio.com, message us on
        WhatsApp, or call us. We keep it short and plain on purpose.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Booking form:</strong> your name, phone/WhatsApp number, optional email, preferred date and time, the service and doctor you choose, clinic or home visit (and your area for home visits), and anything you write about your concern.</li>
        <li><strong>WhatsApp and phone:</strong> the messages and details you choose to share with us.</li>
        <li><strong>At the clinic:</strong> health information needed to assess and treat you, such as your history, examination findings and reports you bring.</li>
        <li><strong>Website usage:</strong> if analytics are switched on, anonymous information about how the site is used (pages visited, device type, approximate location). See &quot;Cookies and analytics&quot; below.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To arrange, confirm and provide your appointment or home visit</li>
        <li>To contact you about your appointment on WhatsApp, by phone or by email</li>
        <li>To provide safe, appropriate treatment and keep clinical records</li>
        <li>To understand and improve how our website works</li>
      </ul>
      <p>We do not sell your information, and we do not use it for advertising without your permission.</p>

      <h2>How booking requests are handled</h2>
      <p>
        When you submit the booking form, your details are sent by email to the clinic&apos;s inbox using our email delivery provider (Resend). The website
        itself does not keep a database of bookings. If you give your email address, we also send you a copy of your request.
      </p>

      <h2>Who can see your information</h2>
      <ul>
        <li>Our doctors and staff, only as needed to arrange and provide your care</li>
        <li>Service providers that help us run the clinic: email (Resend and Google), WhatsApp (Meta), website hosting (Vercel), and analytics (Google Analytics and Microsoft Clarity, if enabled). They process data on our behalf.</li>
        <li>Anyone else only if the law requires it, or with your consent (for example, sharing a report with your doctor)</li>
      </ul>

      <h2>Cookies and analytics</h2>
      <p>
        If enabled, we use Google Analytics and Microsoft Clarity to understand how visitors use the site, for example which pages are helpful and where
        people have trouble. These tools may set cookies. We don&apos;t use them to identify you personally. You can block cookies in your browser settings.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep booking messages and clinical records only as long as needed to provide your care and keep reasonable medical records, then delete them
        securely.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what information we hold about you, ask us to correct it, or ask us to delete it where we are not required to keep it. Contact us
        at <a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a> or on WhatsApp at {CLINIC.whatsapp.display}.
      </p>

      <h2>Children</h2>
      <p>Bookings for children should be made by a parent or guardian, who should attend appointments with the child.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update this page and the date at the top.</p>

      <p>
        See also our <Link href="/terms">Terms of Use</Link> and <Link href="/medical-disclaimer">Medical Disclaimer</Link>.
      </p>
    </LegalPage>
  );
}
