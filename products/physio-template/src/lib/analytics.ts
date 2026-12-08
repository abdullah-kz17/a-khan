// Tiny analytics helper. Sends GA4 events when GA is loaded; does nothing otherwise.
// Event names used across the site (mark booking_submitted, phone_click and whatsapp_click
// as "Key events" in GA4 → Admin → Events):
//   booking_submitted, booking_failed, form_start, phone_click, whatsapp_click, directions_click, cta_click

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  window.clarity?.("event", event);
}
