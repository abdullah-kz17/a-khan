import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { CLINIC, whatsappLink } from "@/content/clinic";

/** Sticky bottom bar on phones and tablets (Call · WhatsApp · Book), plus a floating WhatsApp button on desktop. */
export default function ContactShortcuts() {
  return (
    <>
      <nav
        aria-label="Quick contact"
        data-section="mobile-action-bar"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <a href={`tel:${CLINIC.phone.tel}`} className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-bold text-brand-primary">
          <Phone size={22} aria-hidden="true" /> Call
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-bold text-[#178a43]">
          <MessageCircle size={22} aria-hidden="true" /> WhatsApp
        </a>
        <Link href="/booking" className="flex flex-col items-center justify-center gap-1 bg-brand-primary py-2.5 text-xs font-bold text-white" data-cta="mobile-action-bar">
          <CalendarCheck size={22} aria-hidden="true" /> Book
        </Link>
      </nav>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp: ${CLINIC.whatsapp.display}`}
        data-section="whatsapp-float"
        className="fixed bottom-6 right-6 z-40 hidden h-16 w-16 items-center justify-center rounded-full bg-[#1da851] text-white shadow-lg transition-transform hover:scale-105 lg:flex"
      >
        <MessageCircle size={30} aria-hidden="true" />
      </a>
    </>
  );
}
