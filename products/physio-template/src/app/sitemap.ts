import type { MetadataRoute } from "next";
import { SITE_URL, DOCTORS } from "@/content/clinic";
import { SERVICES } from "@/content/services";
import { CONDITIONS } from "@/content/conditions";
import { POSTS } from "@/content/posts";

// Generated from the content files, so every new service, condition, doctor or guide is listed automatically.
// CONTENT_UPDATED is a real date: bump it when you edit page content (Google ignores lastModified that changes on every request).
const CONTENT_UPDATED = "2026-12-07";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified = CONTENT_UPDATED): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    priority,
  });

  return [
    page("", 1),
    page("/booking", 0.9),
    page("/services", 0.9),
    page("/conditions", 0.9),
    page("/home-visits", 0.8),
    page("/doctors", 0.8),
    page("/contact", 0.8),
    page("/reviews", 0.7),
    page("/first-visit", 0.7),
    page("/faq", 0.7),
    page("/urdu", 0.7),
    page("/about", 0.6),
    page("/gallery", 0.5),
    page("/blog", 0.6),
    ...SERVICES.map((s) => page(`/services/${s.slug}`, 0.8)),
    ...CONDITIONS.map((c) => page(`/conditions/${c.slug}`, 0.8)),
    ...DOCTORS.map((d) => page(`/doctors/${d.slug}`, 0.7)),
    ...POSTS.map((p) => page(`/blog/${p.slug}`, 0.6, p.updated)),
    page("/privacy", 0.2),
    page("/terms", 0.2),
    page("/medical-disclaimer", 0.2),
  ];
}
