import Link from "next/link";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/content/clinic";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section-padding">
      <div className="container-custom max-w-2xl text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-4xl md:text-5xl">Sorry, we couldn&apos;t find that page</h1>
        <p className="mt-4 text-lg text-slate-700">The link may be old or mistyped. Here are the most useful places to go next:</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/booking" className="btn-navy" data-cta="404"><CalendarCheck size={18} aria-hidden="true" /> Book Appointment</Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><MessageCircle size={18} aria-hidden="true" /> WhatsApp Us</a>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {[["Home", "/"], ["Services", "/services"], ["Conditions", "/conditions"], ["Our Doctors", "/doctors"], ["Contact", "/contact"]].map(([name, href]) => (
            <li key={href}><Link href={href} className="link">{name}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
