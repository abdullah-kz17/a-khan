import { Phone, MessageCircle, Mail, MapPin, Clock, Navigation, CalendarCheck } from "lucide-react";
import Link from "next/link";
import { CLINIC, whatsappLink } from "@/content/clinic";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, PageHero } from "@/components/ui";

export const metadata = pageMeta({
  title: "Contact & Directions – Fateh Garh, Lahore",
  description: `Visit A-Khan Physiotherapy at ${CLINIC.address.full}. Call ${CLINIC.phone.display}, WhatsApp ${CLINIC.whatsapp.display}. Open ${CLINIC.hours.daysShort}, ${CLINIC.hours.display}.`,
  path: "/contact",
});

export default function ContactPage() {
  const items = [
    { icon: Phone, label: "Call", value: CLINIC.phone.display, href: `tel:${CLINIC.phone.tel}` },
    { icon: MessageCircle, label: "WhatsApp", value: CLINIC.whatsapp.display, href: whatsappLink(), external: true },
    { icon: Mail, label: "Email", value: CLINIC.email, href: `mailto:${CLINIC.email}` },
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="Visit or contact the clinic" intro="The fastest way to reach us is WhatsApp. We reply during clinic hours." />
      <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />

      <section className="section-padding" data-section="contact-page">
        <div className="container-custom grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <address className="card not-italic">
              <h2 className="flex items-center gap-2 text-xl"><MapPin size={22} aria-hidden="true" className="text-brand-green" /> Address</h2>
              <p className="mt-3 text-lg text-slate-700">{CLINIC.name}<br />{CLINIC.address.full}</p>
              <a href={CLINIC.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-navy mt-5">
                <Navigation size={18} aria-hidden="true" /> Get directions
              </a>
            </address>

            <div className="card">
              <h2 className="flex items-center gap-2 text-xl"><Clock size={22} aria-hidden="true" className="text-brand-green" /> Opening hours</h2>
              <dl className="mt-3 space-y-2 text-lg">
                <div className="flex justify-between gap-4"><dt className="text-slate-600">{CLINIC.hours.days}</dt><dd className="font-bold text-brand-primary">{CLINIC.hours.display}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-600">Sunday</dt><dd className="font-bold text-brand-primary">Closed</dd></div>
              </dl>
              <p className="mt-3 text-sm text-slate-600">Home visits are arranged by appointment. This is not an emergency service. In an emergency, call 1122.</p>
            </div>

            <ul className="grid gap-3">
              {items.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="card flex items-center gap-4 !p-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                      <item.icon size={22} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-slate-600">{item.label}</span>
                      <span className="break-all font-bold text-brand-primary">{item.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <Link href="/booking" className="btn-primary w-full !py-4 text-base" data-cta="contact-page">
              <CalendarCheck size={18} aria-hidden="true" /> Book Appointment Online
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <iframe
                src={CLINIC.google.embedUrl}
                title={`Map showing ${CLINIC.name}, Fateh Garh, Lahore`}
                width="100%"
                height="520"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Map not loading? <a href={CLINIC.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="link">Open the clinic on Google Maps</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
