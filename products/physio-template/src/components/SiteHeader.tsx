"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MapPin, Clock, MessageCircle, CalendarCheck } from "lucide-react";
import { CLINIC, NAV_LINKS, whatsappLink } from "@/content/clinic";
import { cn } from "@/lib/utils";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Close the menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  // Escape closes, focus moves into the menu, background doesn't scroll, Tab stays inside
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(panel.current?.querySelectorAll<HTMLElement>("a, button") ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === "Tab") {
        const items = focusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      {/* Top info bar (desktop) */}
      <div className="hidden bg-brand-primary text-sm text-white/85 lg:block" data-section="top-bar">
        <div className="container-custom flex items-center justify-between py-2">
          <div className="flex items-center gap-6">
            <a href={CLINIC.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
              <MapPin size={15} aria-hidden="true" className="text-brand-secondary" />
              {CLINIC.address.full}
            </a>
            <span className="flex items-center gap-2">
              <Clock size={15} aria-hidden="true" className="text-brand-secondary" />
              {CLINIC.hours.daysShort}: {CLINIC.hours.display}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href={`tel:${CLINIC.phone.tel}`} className="flex items-center gap-2 font-semibold hover:text-white">
              <Phone size={15} aria-hidden="true" className="text-brand-secondary" />
              {CLINIC.phone.display}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold hover:text-white">
              <MessageCircle size={15} aria-hidden="true" className="text-brand-secondary" />
              WhatsApp {CLINIC.whatsapp.display}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur" data-section="header">
        <div className="container-custom flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-3" aria-label={`${CLINIC.shortName} – home`}>
            <Image src="/images/logo.png" alt="" width={52} height={52} priority className="h-12 w-12" />
            <span className="flex flex-col leading-none">
              <span className="font-heading text-lg font-bold tracking-tight text-brand-primary md:text-xl">
                A-Khan <span className="text-brand-green">Physiotherapy</span>
              </span>
              <span className="mt-1 text-xs font-semibold text-slate-600">&amp; Kinetic Expert Clinic</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-[15px] font-semibold transition-colors",
                  isActive(link.href) ? "bg-brand-green/10 text-brand-green" : "text-brand-primary hover:bg-slate-50 hover:text-brand-green"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/booking" className="btn-navy ml-3 !py-3" data-cta="header">
              <CalendarCheck size={17} aria-hidden="true" /> Book Appointment
            </Link>
          </nav>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-lg p-2 text-brand-primary hover:bg-slate-50 lg:hidden"
          >
            {open ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 top-[73px] z-40 overflow-y-auto bg-white lg:hidden"
        data-section="mobile-menu"
      >
        <nav aria-label="Mobile" className="container-custom flex flex-col py-4">
          <Link href="/" className="border-b border-slate-100 py-4 text-xl font-bold text-brand-primary">Home</Link>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn("border-b border-slate-100 py-4 text-xl font-bold", isActive(link.href) ? "text-brand-green" : "text-brand-primary")}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/about" className="border-b border-slate-100 py-4 text-xl font-bold text-brand-primary">About the Clinic</Link>
          <div className="mt-6 grid gap-3">
            <Link href="/booking" className="btn-navy w-full !py-4 text-base" data-cta="mobile-menu">
              <CalendarCheck size={18} aria-hidden="true" /> Book Appointment
            </Link>
            <a href={`tel:${CLINIC.phone.tel}`} className="btn-outline w-full !py-4 text-base">
              <Phone size={18} aria-hidden="true" /> Call {CLINIC.phone.display}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full !py-4 text-base">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp {CLINIC.whatsapp.display}
            </a>
          </div>
          <p className="mt-6 text-sm text-slate-600">
            {CLINIC.hours.daysShort}: {CLINIC.hours.display} · {CLINIC.address.full}
          </p>
        </nav>
      </div>
    </>
  );
}
