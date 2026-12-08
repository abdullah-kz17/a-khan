import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMeta({
  title: "Medical Disclaimer",
  description: "The health information on A-Khan Physiotherapy's website is educational and not a substitute for a professional assessment.",
  path: "/medical-disclaimer",
});

export default function MedicalDisclaimerPage() {
  return (
    <LegalPage title="Medical Disclaimer" path="/medical-disclaimer" updated="3 December 2026">
      <p>
        The articles, condition pages, exercise suggestions and answers on this website are written and reviewed by our physiotherapists for general
        education. They are <strong>not a diagnosis</strong> and not a substitute for an in-person assessment by a qualified clinician.
      </p>

      <h2>Everyone is different</h2>
      <p>
        Session numbers, recovery times and outcomes mentioned on this website are typical ranges, not promises. Your plan and results depend on your
        condition, general health and how consistently you follow your programme. Patient reviews describe individual experiences.
      </p>

      <h2>Exercises</h2>
      <p>
        Only do exercises that feel comfortable. Stop if pain becomes sharp, spreads down an arm or leg, or you feel dizzy or unwell, and get assessed.
      </p>

      <h2>When to seek urgent medical help</h2>
      <ul>
        <li>Sudden weakness of the face, arm or leg, slurred speech or confusion (possible stroke)</li>
        <li>Numbness around the groin or buttocks, or new loss of bladder or bowel control</li>
        <li>Chest pain, shortness of breath, or severe sudden headache</li>
        <li>Pain after a serious fall or accident, or a suspected fracture</li>
        <li>Pain with fever, unexplained weight loss, or a hot, swollen joint</li>
      </ul>
      <p><strong>In an emergency, call 1122 or go to the nearest hospital emergency department.</strong></p>

      <h2>Your doctor&apos;s advice comes first</h2>
      <p>
        If you are under the care of a doctor or surgeon, follow their advice and tell us about any precautions they&apos;ve given you. See also our{" "}
        <Link href="/terms">Terms of Use</Link>.
      </p>
    </LegalPage>
  );
}
