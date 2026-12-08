// Shared booking rules — imported by both the form (client) and the API route (server),
// so the options a patient sees are exactly the ones the server accepts.
// Kept free of large content imports so the client bundle stays small.

export const CLINIC_TIMEZONE = "Asia/Karachi";

// Clinic hours: Mon–Sat, 4:00 PM – 10:00 PM. Last appointment starts at 9:00 PM.
export const TIME_SLOTS = [
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
  "09:00 PM",
] as const;

// slug → name must match src/content/services.ts
export const BOOKING_SERVICES = [
  { slug: "physiotherapy", name: "Physiotherapy" },
  { slug: "chiropractic-care", name: "Chiropractic Care" },
  { slug: "sports-injury-rehab", name: "Sports Injury Rehab" },
  { slug: "dry-needling", name: "Dry Needling" },
  { slug: "acupuncture", name: "Acupuncture" },
  { slug: "hijama-cupping", name: "Hijama (Cupping)" },
  { slug: "stroke-neuro-rehab", name: "Stroke & Neuro Rehab" },
  { slug: "post-surgery-rehab", name: "Pre & Post-Op Physio" },
  { slug: "manual-therapy", name: "Manual Therapy" },
  { slug: "pediatric-physiotherapy", name: "Child Physiotherapy" },
  { slug: "geriatric-physiotherapy", name: "Elderly Care Physio" },
  { slug: "kinesio-taping", name: "Kinesio Taping" },
  { slug: "electrotherapy", name: "Electrotherapy" },
  { slug: "not-sure", name: "Not sure – need advice" },
] as const;

export const SERVICE_NAMES = BOOKING_SERVICES.map((s) => s.name) as readonly string[];

export const DOCTOR_OPTIONS = [
  "No preference",
  "Dr. Moez Khan (male)",
  "Dr. Aniqa Aslam (female)",
] as const;

export const VISIT_TYPES = ["Clinic visit", "Home visit"] as const;

export const MAX_DAYS_AHEAD = 60;
export const MIN_FILL_MS = 3000; // faster than this is almost certainly a bot

export const LIMITS = { name: 80, phone: 20, email: 120, message: 1000, area: 160 } as const;

export interface BookingInput {
  patientName: string;
  phone: string;
  email?: string;
  date: string; // YYYY-MM-DD
  time: string;
  service: string;
  doctor: string;
  visitType: string;
  area?: string; // required for home visits
  message?: string;
}

/** Today's date in Lahore as YYYY-MM-DD, regardless of the server's or visitor's timezone. */
export function todayInClinicTz(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: CLINIC_TIMEZONE }).format(now);
}

export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function isSunday(isoDate: string): boolean {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 0;
}

export function formatDateLong(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const PHONE_RE = /^\+?\d{10,15}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, "");
}

/**
 * Validates a booking. Returns a map of field -> error message (empty when valid).
 * Used on the client for inline errors and on the server as the source of truth.
 */
export function validateBooking(input: Partial<BookingInput>): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = (input.patientName ?? "").trim();
  const phone = normalizePhone(input.phone ?? "");
  const email = (input.email ?? "").trim();
  const date = (input.date ?? "").trim();
  const message = (input.message ?? "").trim();
  const area = (input.area ?? "").trim();

  if (name.length < 2) errors.patientName = "Please enter your name.";
  else if (name.length > LIMITS.name) errors.patientName = "Name is too long.";

  if (!PHONE_RE.test(phone)) errors.phone = "Please enter a valid phone number, e.g. 0300 1234567.";

  if (email && (email.length > LIMITS.email || !EMAIL_RE.test(email)))
    errors.email = "Please enter a valid email or leave it empty.";

  const today = todayInClinicTz();
  if (!DATE_RE.test(date)) errors.date = "Please choose a date.";
  else if (date < today) errors.date = "Please choose today or a future date.";
  else if (date > addDays(today, MAX_DAYS_AHEAD))
    errors.date = `Please choose a date within the next ${MAX_DAYS_AHEAD} days.`;
  else if (isSunday(date)) errors.date = "The clinic is closed on Sundays. Please pick Monday–Saturday.";

  if (!(TIME_SLOTS as readonly string[]).includes(input.time ?? "")) errors.time = "Please choose a time.";

  if (!SERVICE_NAMES.includes(input.service ?? "")) errors.service = "Please choose what you need help with.";

  if (!(DOCTOR_OPTIONS as readonly string[]).includes(input.doctor ?? "")) errors.doctor = "Please choose a doctor preference.";

  if (!(VISIT_TYPES as readonly string[]).includes(input.visitType ?? "")) errors.visitType = "Please choose clinic or home visit.";
  else if (input.visitType === "Home visit" && area.length < 3)
    errors.area = "Please enter your area or address for the home visit.";
  if (area.length > LIMITS.area) errors.area = "Address is too long.";

  if (message.length > LIMITS.message) errors.message = "Message is too long.";

  return errors;
}
