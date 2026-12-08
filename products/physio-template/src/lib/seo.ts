import type { Metadata } from "next";
import { CLINIC, SITE_URL } from "@/content/clinic";

/**
 * Per-page metadata: unique title + description, self-referencing canonical,
 * and matching Open Graph / Twitter tags. The 1200×630 share image comes from
 * app/opengraph-image.tsx automatically.
 */
export function pageMeta({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  noindex = false,
  locale = "en_PK",
  languages,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  noindex?: boolean;
  /** Open Graph locale, e.g. "ur_PK" for the Urdu page */
  locale?: string;
  /** hreflang alternates, e.g. { "en-PK": "/faq", "ur-PK": "/urdu" } */
  languages?: Record<string, string>;
}): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: { type, locale, siteName: CLINIC.name, url, title, description },
    twitter: { card: "summary_large_image", title, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
