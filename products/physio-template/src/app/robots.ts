import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/clinic";

// Search engines AND AI answer engines (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended…)
// are all allowed — being quoted in AI answers is a traffic source for local clinics.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
