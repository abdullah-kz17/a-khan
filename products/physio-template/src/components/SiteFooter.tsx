import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle, Clock, Facebook, Instagram, Navigation, CalendarCheck } from "lucide-react";
import { CLINIC, whatsappLink } from "@/content/clinic";
import { SERVICES } from "@/content/services";
import { CONDITIONS } from "@/content/conditions";

const FOOTER_SERVICES = ["physiotherapy", "chiropractic-care", "sports-injury-rehab", "dry-needling", "hijama-cupping", "stroke-neuro-rehab", "post-surgery-rehab"];
const FOOTER_CONDITIONS = ["lower-back-pain", "neck-pain", "sciatica", "frozen-shoulder", "knee-pain", "slip-disc"];

export default function SiteFooter() {
  const services = SERVICES.filter((s) => FOOTER_SERVICES.includes(s.slug));
  const conditions = CONDITIONS.filter((c) => FOOTER_CONDITIONS.includes(c.slug));

  return (
    <footer className="bg-brand-dark text-white/80" data-section="footer">
      <div className="container-custom grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white">
              <Image src="/images/logo.png" alt="" width={48} height={48} />
            </span>
            <span className="font-heading text-lg font-bold leading-tight text-white">
              A-Khan Physiotherapy
              <span className="block text-sm font-semibold text-white/70">&amp; Kinetic Expert Clinic</span>
            </span>
          </Link>
          <p className="leading-relaxed">“{CLINIC.tagline}.” Physiotherapy, chiropractic care and rehab in Fateh Garh, Lahore. Male and female DPT doctors. Home visits available.</p>
          <div className="flex gap-3">
            <a href={CLINIC.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="A-Khan Physiotherapy on Facebook" className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 hover:bg-brand-secondary hover:text-brand-primary">
              <Facebook size={20} aria-hidden="true" />
            </a>
            <a href={CLINIC.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Dr. Moez Khan on Instagram" className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 hover:bg-brand-secondary hover:text-brand-primary">
              <Instagram size={20} aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="mb-4 text-base font-bold uppercase tracking-wider text-white">Services</h2>
          <ul className="space-y-2.5">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-brand-secondary">{s.name}</Link></li>
            ))}
            <li><Link href="/home-visits" className="hover:text-brand-secondary">Home Visits</Link></li>
            <li><Link href="/services" className="font-semibold text-brand-secondary hover:underline">All services →</Link></li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-conditions">
          <h2 id="footer-conditions" className="mb-4 text-base font-bold uppercase tracking-wider text-white">Conditions</h2>
          <ul className="space-y-2.5">
            {conditions.map((c) => (
              <li key={c.slug}><Link href={`/conditions/${c.slug}`} className="hover:text-brand-secondary">{c.name}</Link></li>
            ))}
            <li><Link href="/conditions" className="font-semibold text-brand-secondary hover:underline">All conditions →</Link></li>
          </ul>
          <h2 className="mb-4 mt-8 text-base font-bold uppercase tracking-wider text-white">Clinic</h2>
          <ul className="space-y-2.5">
            <li><Link href="/doctors" className="hover:text-brand-secondary">Our Doctors</Link></li>
            <li><Link href="/about" className="hover:text-brand-secondary">About</Link></li>
            <li><Link href="/first-visit" className="hover:text-brand-secondary">Your First Visit</Link></li>
            <li><Link href="/reviews" className="hover:text-brand-secondary">Patient Reviews</Link></li>
            <li><Link href="/gallery" className="hover:text-brand-secondary">Clinic Photos</Link></li>
            <li><Link href="/blog" className="hover:text-brand-secondary">Health Guides</Link></li>
            <li><Link href="/faq" className="hover:text-brand-secondary">FAQ</Link></li>
            <li><Link href="/urdu" className="hover:text-brand-secondary">Urdu mein maloomat <span lang="ur" className="font-urdu">(اردو)</span></Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-base font-bold uppercase tracking-wider text-white">Visit or Contact</h2>
          <address className="space-y-4 not-italic">
            <a href={CLINIC.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
              <MapPin size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-secondary" />
              <span>{CLINIC.address.full}<span className="mt-1 flex items-center gap-1 text-sm font-semibold text-brand-secondary"><Navigation size={14} aria-hidden="true" /> Get directions</span></span>
            </a>
            <a href={`tel:${CLINIC.phone.tel}`} className="flex items-center gap-3 font-semibold hover:text-white">
              <Phone size={20} aria-hidden="true" className="shrink-0 text-brand-secondary" /> Call {CLINIC.phone.display}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold hover:text-white">
              <MessageCircle size={20} aria-hidden="true" className="shrink-0 text-brand-secondary" /> WhatsApp {CLINIC.whatsapp.display}
            </a>
            <a href={`mailto:${CLINIC.email}`} className="flex items-center gap-3 break-all hover:text-white">
              <Mail size={20} aria-hidden="true" className="shrink-0 text-brand-secondary" /> {CLINIC.email}
            </a>
            <p className="flex gap-3">
              <Clock size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-secondary" />
              <span>{CLINIC.hours.days}<br />{CLINIC.hours.display}<br /><span className="text-white/60">{CLINIC.hours.closedNote}</span></span>
            </p>
          </address>
          <Link href="/booking" className="btn-primary mt-6 w-full" data-cta="footer">
            <CalendarCheck size={18} aria-hidden="true" /> Book Appointment
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom flex flex-col gap-4 py-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {CLINIC.name}. Not an emergency service. In an emergency, call 1122.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Use</Link>
            <Link href="/medical-disclaimer" className="hover:text-white">Medical Disclaimer</Link>
            <a href="https://storyset.com/people" target="_blank" rel="noopener" className="hover:text-white">Illustrations by Storyset</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
