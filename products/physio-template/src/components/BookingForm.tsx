"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock, User, Phone, Mail, ShieldCheck, HeartPulse, ChevronRight, MessageCircle, AlertCircle, Home, Building2, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import {
  BOOKING_SERVICES,
  DOCTOR_OPTIONS,
  LIMITS,
  MAX_DAYS_AHEAD,
  TIME_SLOTS,
  VISIT_TYPES,
  addDays,
  formatDateLong,
  todayInClinicTz,
  validateBooking,
  type BookingInput,
} from "@/lib/booking";

const CLINIC_PHONE_DISPLAY = "0315-4289654";
const CLINIC_PHONE_TEL = "+923154289654";
const CLINIC_WHATSAPP = "923084687707";

const EMPTY: BookingInput = {
  patientName: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  service: BOOKING_SERVICES[0].name,
  doctor: DOCTOR_OPTIONS[0],
  visitType: VISIT_TYPES[0],
  area: "",
  message: "",
};

const DOCTOR_BY_SLUG: Record<string, string> = {
  "dr-moez-khan": DOCTOR_OPTIONS[1],
  "dr-aniqa-aslam": DOCTOR_OPTIONS[2],
};

const inputBase =
  "w-full rounded-soft border-2 bg-slate-50 text-base font-medium text-brand-primary outline-none transition-colors focus:bg-white";
const labelBase = "mb-2 block text-sm font-bold text-slate-700";

export default function BookingForm({ heading = "Book Your Appointment" }: { heading?: string }) {
  const [form, setForm] = useState<BookingInput>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [minDate, setMinDate] = useState("");
  const [maxDate, setMaxDate] = useState("");
  const startedAt = useRef<number>(0);
  const started = useRef(false);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    const today = todayInClinicTz();
    setMinDate(today);
    setMaxDate(addDays(today, MAX_DAYS_AHEAD));

    // Pre-fill from links like /booking?service=sciatica&doctor=dr-aniqa-aslam&visit=home&concern=Knee%20pain
    const params = new URLSearchParams(window.location.search);
    const service = BOOKING_SERVICES.find((s) => s.slug === params.get("service"));
    const doctor = DOCTOR_BY_SLUG[params.get("doctor") ?? ""];
    const concern = params.get("concern")?.slice(0, 120);
    setForm((f) => ({
      ...f,
      ...(service ? { service: service.name } : {}),
      ...(doctor ? { doctor } : {}),
      ...(params.get("visit") === "home" ? { visitType: "Home visit" } : {}),
      ...(concern ? { message: `Concern: ${concern}` } : {}),
    }));
  }, []);

  const update = (field: keyof BookingInput, value: string) => {
    if (!started.current) {
      started.current = true;
      track("form_start");
    }
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: "" }));
  };

  const whatsappFallback = () => {
    const lines = [
      "Hello, I would like to book an appointment.",
      form.patientName && `Name: ${form.patientName}`,
      form.service && `Service: ${form.service}`,
      `Visit: ${form.visitType}${form.visitType === "Home visit" && form.area ? ` (${form.area})` : ""}`,
      form.doctor !== DOCTOR_OPTIONS[0] && `Doctor: ${form.doctor}`,
      form.date && `Date: ${formatDateLong(form.date)}`,
      form.time && `Time: ${form.time}`,
    ].filter(Boolean);
    return `https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMessage("");

    const found = Object.fromEntries(Object.entries(validateBooking(form)).filter(([, v]) => v));
    if (Object.keys(found).length > 0) {
      setErrors(found);
      document.getElementById(`booking-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, hp: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        track("booking_submitted", { service: form.service, visit_type: form.visitType, doctor: form.doctor });
        setStatus("done");
        return;
      }
      if (response.status === 400 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }
      track("booking_failed", { status: response.status });
      setServerMessage(data.error || "Something went wrong.");
      setStatus("failed");
    } catch {
      track("booking_failed", { status: 0 });
      setServerMessage("No internet connection, or the server could not be reached.");
      setStatus("failed");
    }
  };

  const fieldError = (field: string) =>
    errors[field] ? (
      <p id={`booking-${field}-error`} role="alert" className="mt-1.5 text-sm font-semibold text-red-700">
        {errors[field]}
      </p>
    ) : null;

  const describedBy = (field: string) => (errors[field] ? `booking-${field}-error` : undefined);
  const borderFor = (field: string) => (errors[field] ? "border-red-400" : "border-slate-200 focus:border-brand-green");

  const choice = (selected: boolean) =>
    cn(
      "flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-sm font-bold transition-colors",
      selected ? "border-brand-primary bg-brand-primary text-white" : "border-slate-200 bg-white text-slate-700 hover:border-brand-green"
    );

  return (
    <section id="booking" className="section-padding bg-brand-light" data-section="booking">
      <div className="container-custom">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          {/* Info panel */}
          <div className="flex flex-col justify-between gap-10 bg-brand-primary p-6 text-white sm:p-8 md:p-12 lg:col-span-5">
            <div className="space-y-5 lg:space-y-8">
              <p className="eyebrow-dark">Book an Appointment</p>
              <div>
                <h2 className="text-2xl leading-tight text-white sm:text-3xl md:text-4xl">{heading}</h2>
                <p className="mt-3 leading-relaxed text-white/80 sm:text-lg lg:mt-4">
                  Choose a time that suits you and we&apos;ll confirm it on WhatsApp.
                </p>
              </div>
              {/* Phones: short tags, so the form starts near the top of the screen */}
              <ul className="flex flex-wrap gap-2 lg:hidden">
                {["Male & female doctors", "Home visits", "Reply on WhatsApp"].map((t) => (
                  <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white">{t}</li>
                ))}
              </ul>
              <ul className="hidden space-y-6 lg:block">
                {[
                  { icon: HeartPulse, title: "Male & female doctors", desc: "Both DPT physiotherapists" },
                  { icon: Home, title: "Home visits available", desc: "For elderly, stroke and post-surgery patients" },
                  { icon: Clock, title: "Quick reply", desc: "We confirm on WhatsApp during clinic hours" },
                  { icon: ShieldCheck, title: "Private", desc: "Your details go only to the clinic" },
                ].map((item) => (
                  <li key={item.title} className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-secondary">
                      <item.icon size={24} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-bold text-white">{item.title}</span>
                      <span className="text-sm text-white/75">{item.desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden border-t border-white/15 pt-6 lg:block">
              <p className="text-sm text-white/75">Prefer to call? Mon–Sat, 4–10 PM</p>
              <a href={`tel:${CLINIC_PHONE_TEL}`} className="mt-1 inline-flex items-center gap-2 text-xl font-bold text-white hover:text-brand-secondary">
                <Phone size={18} aria-hidden="true" className="text-brand-secondary" />
                {CLINIC_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          {/* Form panel */}
          <div className="p-6 sm:p-10 md:p-12 lg:col-span-7">
            {status === "done" ? (
              <div className="flex h-full flex-col items-center justify-center space-y-6 py-10 text-center" role="status">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-green/10">
                  <CheckCircle2 size={48} aria-hidden="true" className="text-brand-green" />
                </span>
                <h3 className="text-3xl">Request received!</h3>
                <p className="max-w-md text-lg text-slate-700">
                  Thank you, {form.patientName.split(" ")[0]}. We&apos;ll message you on WhatsApp to confirm your{" "}
                  {form.visitType === "Home visit" ? "home visit" : "appointment"} on <strong>{formatDateLong(form.date)}</strong> at{" "}
                  <strong>{form.time}</strong>.
                </p>
                {form.email && <p className="text-slate-600">We&apos;ve also sent a copy to {form.email}.</p>}
                <button
                  type="button"
                  onClick={() => {
                    setForm(EMPTY);
                    setStatus("idle");
                    startedAt.current = Date.now();
                  }}
                  className="btn-outline"
                >
                  Book another appointment
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-6">
                {/* Honeypot: hidden from people, bots fill it in. The name and label must not look like
                    anything browsers autofill (company, website, address…), or real visitors' requests are dropped. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="bk-hp">Leave this empty</label>
                  <input
                    ref={honeypot}
                    id="bk-hp"
                    name="bk_hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    data-form-type="other"
                  />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="booking-patientName" className={labelBase}>Patient name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} aria-hidden="true" />
                      <input id="booking-patientName" name="patientName" type="text" autoComplete="name" maxLength={LIMITS.name}
                        placeholder="e.g. Ali Raza" value={form.patientName} onChange={(e) => update("patientName", e.target.value)}
                        aria-invalid={!!errors.patientName} aria-describedby={describedBy("patientName")}
                        className={cn(inputBase, borderFor("patientName"), "py-3.5 pl-11 pr-4")} />
                    </div>
                    {fieldError("patientName")}
                  </div>
                  <div>
                    <label htmlFor="booking-phone" className={labelBase}>WhatsApp number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} aria-hidden="true" />
                      <input id="booking-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={LIMITS.phone}
                        placeholder="0300 1234567" value={form.phone} onChange={(e) => update("phone", e.target.value)}
                        aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")}
                        className={cn(inputBase, borderFor("phone"), "py-3.5 pl-11 pr-4")} />
                    </div>
                    {fieldError("phone")}
                  </div>
                </div>

                <fieldset>
                  <legend id="booking-visitType" tabIndex={-1} className={cn(labelBase, "outline-none")}>Where should we see you?</legend>
                  <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-labelledby="booking-visitType">
                    {VISIT_TYPES.map((v) => (
                      <button key={v} type="button" role="radio" aria-checked={form.visitType === v} onClick={() => update("visitType", v)} className={choice(form.visitType === v)}>
                        {v === "Home visit" ? <Home size={18} aria-hidden="true" /> : <Building2 size={18} aria-hidden="true" />} {v === "Home visit" ? "Home visit" : "At the clinic"}
                      </button>
                    ))}
                  </div>
                  {fieldError("visitType")}
                </fieldset>

                {form.visitType === "Home visit" && (
                  <div>
                    <label htmlFor="booking-area" className={labelBase}>Your area / address in Lahore</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} aria-hidden="true" />
                      <input id="booking-area" name="area" type="text" autoComplete="street-address" maxLength={LIMITS.area}
                        placeholder="e.g. Harbanspura, near …" value={form.area} onChange={(e) => update("area", e.target.value)}
                        aria-invalid={!!errors.area} aria-describedby={describedBy("area")}
                        className={cn(inputBase, borderFor("area"), "py-3.5 pl-11 pr-4")} />
                    </div>
                    {fieldError("area")}
                  </div>
                )}

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="booking-service" className={labelBase}>What do you need help with?</label>
                    <select id="booking-service" name="service" value={form.service} onChange={(e) => update("service", e.target.value)}
                      aria-invalid={!!errors.service} aria-describedby={describedBy("service")}
                      className={cn(inputBase, borderFor("service"), "cursor-pointer p-3.5")}>
                      {BOOKING_SERVICES.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
                    </select>
                    {fieldError("service")}
                  </div>
                  <div>
                    <label htmlFor="booking-doctor" className={labelBase}>Preferred doctor</label>
                    <select id="booking-doctor" name="doctor" value={form.doctor} onChange={(e) => update("doctor", e.target.value)}
                      aria-invalid={!!errors.doctor} aria-describedby={describedBy("doctor")}
                      className={cn(inputBase, borderFor("doctor"), "cursor-pointer p-3.5")}>
                      {DOCTOR_OPTIONS.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                    {fieldError("doctor")}
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-date" className={labelBase}>Preferred date (Monday–Saturday)</label>
                  <input id="booking-date" name="date" type="date" min={minDate} max={maxDate} value={form.date}
                    onChange={(e) => update("date", e.target.value)} aria-invalid={!!errors.date} aria-describedby={describedBy("date")}
                    className={cn(inputBase, borderFor("date"), "p-3.5 md:max-w-xs")} />
                  {fieldError("date")}
                </div>

                <fieldset>
                  <legend id="booking-time" tabIndex={-1} className={cn(labelBase, "outline-none")}>Preferred time</legend>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-6" role="radiogroup" aria-labelledby="booking-time">
                    {TIME_SLOTS.map((s) => (
                      <button key={s} type="button" role="radio" aria-checked={form.time === s} onClick={() => update("time", s)} className={choice(form.time === s)}>
                        {s.replace(":00", "")}
                      </button>
                    ))}
                  </div>
                  {fieldError("time")}
                </fieldset>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="booking-email" className={labelBase}>
                      Email <span className="font-medium text-slate-500">(optional, for a copy)</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} aria-hidden="true" />
                      <input id="booking-email" name="email" type="email" autoComplete="email" maxLength={LIMITS.email}
                        placeholder="you@example.com" value={form.email} onChange={(e) => update("email", e.target.value)}
                        aria-invalid={!!errors.email} aria-describedby={describedBy("email")}
                        className={cn(inputBase, borderFor("email"), "py-3.5 pl-11 pr-4")} />
                    </div>
                    {fieldError("email")}
                  </div>
                  <div>
                    <label htmlFor="booking-message" className={labelBase}>
                      Your concern <span className="font-medium text-slate-500">(optional)</span>
                    </label>
                    <textarea id="booking-message" name="message" rows={1} maxLength={LIMITS.message}
                      placeholder="e.g. lower back pain for 2 weeks" value={form.message} onChange={(e) => update("message", e.target.value)}
                      aria-invalid={!!errors.message} aria-describedby={describedBy("message")}
                      className={cn(inputBase, borderFor("message"), "min-h-[54px] resize-y px-4 py-3.5")} />
                    {fieldError("message")}
                  </div>
                </div>

                {status === "failed" && (
                  <div role="alert" className="flex flex-col gap-4 rounded-2xl border-2 border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center">
                    <p className="flex flex-1 items-start gap-3 text-sm font-semibold text-red-800">
                      <AlertCircle className="mt-0.5 shrink-0" size={20} aria-hidden="true" />
                      {serverMessage} You can still book instantly on WhatsApp. Your details are already filled in.
                    </p>
                    <a href={whatsappFallback()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp whitespace-nowrap">
                      <MessageCircle size={18} aria-hidden="true" /> Book on WhatsApp
                    </a>
                  </div>
                )}

                <div className="space-y-3 pt-2">
                  <button type="submit" disabled={status === "sending"} className="btn-navy w-full !py-4 text-base disabled:cursor-wait disabled:opacity-70" data-cta="booking-submit">
                    {status === "sending" ? "Sending…" : <>Book Appointment <ChevronRight size={20} aria-hidden="true" /></>}
                  </button>
                  <p className="text-center text-sm text-slate-600">
                    By booking, you agree to be contacted on WhatsApp or phone about your appointment. See our{" "}
                    <a href="/privacy" className="link">Privacy Policy</a>.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
