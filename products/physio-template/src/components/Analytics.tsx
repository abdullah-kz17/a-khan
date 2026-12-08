"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

// Set these in Vercel → Settings → Environment Variables (see .env.example).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

/**
 * Loads GA4 and Microsoft Clarity (only when their IDs are set) and records
 * conversion clicks site-wide: tel: links, WhatsApp links, Google Maps directions,
 * and any element with data-cta="<location>".
 */
export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest("a, button") as HTMLElement | null;
      if (!el) return;
      const href = el.getAttribute("href") ?? "";
      const location = el.closest("[data-section]")?.getAttribute("data-section") ?? window.location.pathname;

      if (href.startsWith("tel:")) track("phone_click", { location, number: href.slice(4) });
      else if (href.includes("wa.me/")) track("whatsapp_click", { location });
      else if (href.includes("google.com/maps/dir") || href.includes("maps.google.com")) track("directions_click", { location });

      const cta = el.getAttribute("data-cta");
      if (cta) track("cta_click", { cta, location });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {CLARITY_ID && (
        <Script id="clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
      )}
    </>
  );
}
