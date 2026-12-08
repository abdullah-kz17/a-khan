import type { NextConfig } from "next";

// Content-Security-Policy: allow only what the site uses —
// Google Analytics/Tag Manager, Microsoft Clarity, the Google Maps embed (contact page) and Resend (server-side only).
// 'unsafe-inline' is needed for Next.js inline scripts and the JSON-LD tags without per-request nonces.
// The dev server (npm run dev) evaluates code with eval() for fast refresh, so only development gets 'unsafe-eval'.
// Production builds never use eval, so the live site keeps the strict policy.
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com https://maps.gstatic.com https://*.googleapis.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com",
  "frame-src https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]), // would break http://localhost
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // Old anchor-style URLs and likely guesses → real pages
    return [
      { source: "/appointment", destination: "/booking", permanent: true },
      { source: "/team", destination: "/doctors", permanent: true },
      { source: "/dr-moez-khan", destination: "/doctors/dr-moez-khan", permanent: true },
      { source: "/dr-aniqa-aslam", destination: "/doctors/dr-aniqa-aslam", permanent: true },
      { source: "/admin/:path*", destination: "/", permanent: false },
      // Short link to share with patients after treatment (WhatsApp, printed card, QR code at reception)
      { source: "/review", destination: "https://g.page/r/CVvCQwRuWHzwEBM/review", permanent: false },
    ];
  },
};

export default nextConfig;
