import { CLINIC, DOCTORS, SITE_URL } from "@/content/clinic";
import { SERVICES } from "@/content/services";
import { CONDITIONS } from "@/content/conditions";
import { POSTS } from "@/content/posts";

// /llms.txt — a plain-text summary of the clinic for AI assistants (https://llmstxt.org).
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${CLINIC.name}`,
    "",
    `> ${CLINIC.description}`,
    "",
    "## Key facts",
    `- Address: ${CLINIC.address.full}, ${CLINIC.address.countryName}`,
    `- Hours: ${CLINIC.hours.days}, ${CLINIC.hours.display}. Sunday closed.`,
    `- Phone: ${CLINIC.phone.international} · WhatsApp: ${CLINIC.whatsapp.international}`,
    `- Email: ${CLINIC.email}`,
    `- Google rating: ${CLINIC.google.rating} from ${CLINIC.google.reviewCount} reviews (${CLINIC.google.asOf})`,
    "- Male and female physiotherapists available; home visits available across Lahore",
    `- Booking: ${SITE_URL}/booking`,
    "",
    "## Doctors",
    ...DOCTORS.map((d) => `- [${d.name}](${SITE_URL}/doctors/${d.slug}): ${d.role}. ${d.credentials}${d.extraCertifications.length ? `; ${d.extraCertifications.join(", ")}` : ""}.`),
    "",
    "## Services",
    ...SERVICES.map((s) => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.summary}`),
    `- [Home visits](${SITE_URL}/home-visits): physiotherapy at home for elderly, stroke and post-surgery patients.`,
    "",
    "## Conditions treated",
    ...CONDITIONS.map((c) => `- [${c.name}](${SITE_URL}/conditions/${c.slug})${c.localNames?.length ? ` (also called ${c.localNames.join(", ")})` : ""}: ${c.summary}`),
    "",
    "## Guides",
    ...POSTS.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`),
    "",
    "## More",
    `- [FAQ](${SITE_URL}/faq)`,
    `- [FAQ in Urdu and Roman Urdu](${SITE_URL}/urdu)`,
    `- [Your first visit](${SITE_URL}/first-visit)`,
    `- [Patient reviews](${SITE_URL}/reviews)`,
    `- [Contact & directions](${SITE_URL}/contact)`,
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
