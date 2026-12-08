import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { CLINIC, SITE_URL } from "@/content/clinic";
import { clinicSchema, websiteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactShortcuts from "@/components/ContactShortcuts";
import Analytics from "@/components/Analytics";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Physiotherapist in Lahore – A-Khan Physio & Chiropractic",
    template: "%s | A-Khan Physio",
  },
  description:
    "Physiotherapy & chiropractic clinic in Fateh Garh, Lahore. Male & female DPT doctors for back pain, sciatica, sports injuries & stroke rehab. Home visits.",
  applicationName: CLINIC.shortName,
  authors: [{ name: "Dr. Moez Khan", url: `${SITE_URL}/doctors/dr-moez-khan` }],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: CLINIC.name,
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    // Paste the code from Google Search Console → Settings → Ownership verification → HTML tag
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined,
  },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#153e75",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PK">
      <body className={cn(outfit.variable, plusJakarta.variable)}>
        <a href="#main" className="skip-link">Skip to main content</a>
        <JsonLd data={[clinicSchema(), websiteSchema()]} />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <ContactShortcuts />
        <Analytics />
      </body>
    </html>
  );
}
