// JSON-LD (schema.org) builders. Linked by @id so Google and AI engines see one connected entity graph:
// Clinic ← employs → Doctors, Clinic → offers → Services, pages → about → Clinic.

import { CLINIC, DOCTORS, SITE_URL, type Doctor } from "@/content/clinic";
import type { Faq, ServiceContent, ConditionContent } from "@/content/types";
import type { Post } from "@/content/posts";

export const CLINIC_ID = `${SITE_URL}/#clinic`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const doctorId = (slug: string) => `${SITE_URL}/doctors/${slug}#person`;

export function clinicSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "Physiotherapy"],
    "@id": CLINIC_ID,
    name: CLINIC.name,
    alternateName: [CLINIC.googleName, CLINIC.shortName],
    slogan: CLINIC.tagline,
    description: CLINIC.description,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: [`${SITE_URL}/images/clinic/rehab-exercise-area.jpg`, `${SITE_URL}/images/clinic/dr-moez-khan.jpg`],
    telephone: CLINIC.phone.international,
    email: CLINIC.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.address.street,
      addressLocality: CLINIC.address.city,
      addressRegion: CLINIC.address.region,
      addressCountry: CLINIC.address.country,
    },
    hasMap: CLINIC.google.mapsUrl,
    areaServed: { "@type": "City", name: "Lahore" },
    medicalSpecialty: ["PhysicalTherapy", "Musculoskeletal", "SportsMedicine", "Neurologic"],
    isAcceptingNewPatients: true,
    availableLanguage: ["English", "Urdu"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: CLINIC.hours.schemaDays,
        opens: CLINIC.hours.open,
        closes: CLINIC.hours.close,
      },
    ],
    contactPoint: [
      { "@type": "ContactPoint", telephone: CLINIC.phone.international, contactType: "appointments", availableLanguage: ["English", "Urdu"] },
      { "@type": "ContactPoint", telephone: CLINIC.whatsapp.international, contactType: "customer service", description: "WhatsApp" },
    ],
    employee: DOCTORS.map((d) => ({ "@id": doctorId(d.slug) })),
    founder: { "@id": doctorId("dr-moez-khan") },
    sameAs: [CLINIC.social.facebook, CLINIC.social.instagram, CLINIC.google.mapsUrl],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: CLINIC.name,
    publisher: { "@id": CLINIC_ID },
    inLanguage: "en-PK",
  };
}

export function doctorSchema(d: Doctor) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": doctorId(d.slug),
    name: d.name,
    honorificPrefix: "Dr.",
    jobTitle: d.role,
    gender: d.gender === "male" ? "Male" : "Female",
    url: `${SITE_URL}/doctors/${d.slug}`,
    image: d.photo ? `${SITE_URL}${d.photo}` : undefined,
    worksFor: { "@id": CLINIC_ID },
    hasCredential: d.credentialList.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.full,
      alternateName: c.short,
    })),
    knowsAbout: d.focus,
    sameAs: d.sameAs.length ? d.sameAs : undefined,
  };
}

export function serviceSchema(s: ServiceContent) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalTherapy",
    name: s.name,
    alternateName: s.title,
    description: s.metaDescription,
    url: `${SITE_URL}/services/${s.slug}`,
    provider: { "@id": CLINIC_ID },
  };
}

export function conditionSchema(c: ConditionContent) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: c.title,
    url: `${SITE_URL}/conditions/${c.slug}`,
    description: c.metaDescription,
    about: {
      "@type": "MedicalCondition",
      name: c.name,
      ...(c.localNames?.length ? { alternateName: c.localNames } : {}),
      signOrSymptom: c.symptoms.map((s) => ({ "@type": "MedicalSignOrSymptom", name: s })),
    },
    audience: { "@type": "PeopleAudience", audienceType: "Patient" },
    publisher: { "@id": CLINIC_ID },
    reviewedBy: { "@id": doctorId("dr-moez-khan") },
    lastReviewed: c.reviewed ?? "2026-12-03",
  };
}

export function articleSchema(p: Post) {
  return {
    "@context": "https://schema.org",
    "@type": ["Article", "MedicalWebPage"],
    headline: p.title,
    description: p.metaDescription,
    url: `${SITE_URL}/blog/${p.slug}`,
    image: p.image ? `${SITE_URL}${p.image}` : `${SITE_URL}/opengraph-image`,
    datePublished: p.published,
    dateModified: p.updated,
    author: { "@id": doctorId(p.authorSlug) },
    reviewedBy: { "@id": doctorId(p.reviewerSlug) },
    lastReviewed: p.updated,
    publisher: { "@id": CLINIC_ID },
    inLanguage: "en-PK",
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}
