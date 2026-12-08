import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  LIMITS,
  MIN_FILL_MS,
  formatDateLong,
  normalizePhone,
  validateBooking,
  type BookingInput,
} from "@/lib/booking";
import { CLINIC, whatsappLink } from "@/content/clinic";

// Bookings are NOT stored anywhere. Each one is emailed to the clinic inbox and then forgotten.
//
// Env vars (set in Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY      required  – from resend.com, after verifying akhanphysio.com
//   BOOKING_TO_EMAIL    optional  – inbox that receives bookings
//   BOOKING_FROM_EMAIL  optional  – sender on the verified domain
const TO_EMAIL = process.env.BOOKING_TO_EMAIL || CLINIC.email;
const FROM_EMAIL = process.env.BOOKING_FROM_EMAIL || "A-Khan Physiotherapy <bookings@akhanphysio.com>";

// --- Best-effort rate limit (per server instance): 5 requests / 10 min / IP ---------------
// For a hard limit across all instances, swap this for @upstash/ratelimit.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** 0300-1234567 → 923001234567 (for wa.me links). Leaves international numbers as-is. */
function toWhatsAppNumber(phone: string): string {
  const digits = normalizePhone(phone).replace(/^\+/, "");
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0")) return "92" + digits.slice(1);
  return digits;
}

function clip(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Single-line fields (used in the email subject): drop line breaks and other control characters. */
function clipLine(value: unknown, max: number): string {
  return clip(typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]+/g, " ") : value, max);
}

/**
 * First name for the patient's acknowledgement email. Anyone can type any email address into the form,
 * so only a plain name is echoed back: otherwise a spammer could make the clinic's domain send their text or links.
 */
function safeFirstName(name: string): string | null {
  const first = name.split(/\s+/)[0] ?? "";
  return /^[\p{L}][\p{L}\p{M}'-]{0,29}$/u.test(first) ? first : null;
}

function emailShell(heading: string, sub: string, inner: string, footer: string) {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#0f172a">
    <div style="background:#153e75;color:#fff;padding:20px 24px;border-radius:12px 12px 0 0">
      <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#a3e07a">${heading}</div>
      <div style="font-size:20px;font-weight:bold;margin-top:6px">${sub}</div>
    </div>
    ${inner}
    <p style="font-size:12px;color:#64748b;text-align:center;margin-top:16px">${footer}</p>
  </div>`;
}

function rowsTable(rows: [string, string][]) {
  return `<table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-top:0">
    ${rows
      .map(
        ([label, value]) => `<tr>
        <td style="padding:10px 16px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px;width:38%;vertical-align:top">${label}</td>
        <td style="padding:10px 16px;border-top:1px solid #e2e8f0;font-size:15px;white-space:pre-wrap">${escapeHtml(value)}</td>
      </tr>`
      )
      .join("")}
  </table>`;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes or message us on WhatsApp.", fallback: true },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Spam traps: hidden "hp" field must stay empty, and humans take a few seconds to fill the form.
  // Bots get a fake success; the log line lets the clinic see in Vercel → Logs why no email arrived.
  const startedAt = Number(body.startedAt);
  const trap = clip(body.hp, 200)
    ? "hidden field filled"
    : !startedAt
      ? "missing start time"
      : Date.now() - startedAt < MIN_FILL_MS
        ? "submitted too fast"
        : null;
  if (trap) {
    console.warn(`Booking dropped as spam (${trap}). No email sent.`);
    return NextResponse.json({ success: true }, { status: 200 }); // pretend success; tell bots nothing
  }

  const booking: BookingInput = {
    patientName: clipLine(body.patientName, LIMITS.name),
    phone: clipLine(body.phone, LIMITS.phone),
    email: clipLine(body.email, LIMITS.email) || undefined,
    date: clip(body.date, 10),
    time: clip(body.time, 20),
    service: clip(body.service, 100),
    doctor: clip(body.doctor, 60),
    visitType: clip(body.visitType, 30),
    area: clipLine(body.area, LIMITS.area) || undefined,
    message: clip(body.message, LIMITS.message) || undefined,
  };

  const errors = validateBooking(booking);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set — booking email cannot be sent.");
    return NextResponse.json({ error: "Online booking is temporarily unavailable.", fallback: true }, { status: 503 });
  }

  const dateLong = formatDateLong(booking.date);
  const isHome = booking.visitType === "Home visit";
  const waNumber = toWhatsAppNumber(booking.phone);
  const waText = encodeURIComponent(
    `Assalam o Alaikum ${booking.patientName}, this is A-Khan Physiotherapy confirming your ${isHome ? "home visit" : "appointment"} on ${dateLong} at ${booking.time}.`
  );

  const rows: [string, string][] = [
    ["Name", booking.patientName],
    ["Phone / WhatsApp", booking.phone],
    ["Email", booking.email ?? "—"],
    ["Visit type", booking.visitType],
    ...(isHome ? ([["Home visit area", booking.area ?? "—"]] as [string, string][]) : []),
    ["Service", booking.service],
    ["Doctor preference", booking.doctor],
    ["Preferred date", dateLong],
    ["Preferred time", booking.time],
    ["Notes", booking.message ?? "—"],
  ];

  const clinicHtml = emailShell(
    isHome ? "New HOME VISIT request" : "New appointment request",
    `${escapeHtml(booking.patientName)} · ${escapeHtml(dateLong)}, ${escapeHtml(booking.time)}`,
    `${rowsTable(rows)}
    <div style="padding:20px 0;text-align:center">
      <a href="https://wa.me/${waNumber}?text=${waText}" style="display:inline-block;background:#1da851;color:#fff;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:bold;margin:4px">Confirm on WhatsApp</a>
      <a href="tel:${escapeHtml(normalizePhone(booking.phone))}" style="display:inline-block;background:#153e75;color:#fff;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:bold;margin:4px">Call patient</a>
    </div>`,
    "Sent from the booking form on akhanphysio.com. Not confirmed until the clinic contacts the patient.<br/>After treatment, ask the patient for a Google review: akhanphysio.com/review"
  );

  const clinicText = [
    isHome ? "New HOME VISIT request" : "New appointment request",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `WhatsApp: https://wa.me/${waNumber}`,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      replyTo: booking.email,
      subject: `${isHome ? "Home visit" : "New booking"}: ${booking.patientName} – ${dateLong}, ${booking.time}`,
      html: clinicHtml,
      text: clinicText,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "We couldn't send your request.", fallback: true }, { status: 502 });
    }
    console.info(`Booking email sent to clinic (Resend id ${data?.id ?? "unknown"}).`);

    // Optional acknowledgement to the patient. A failure here must not fail the booking.
    if (booking.email) {
      const patientRows: [string, string][] = [
        ["Requested", `${dateLong}, ${booking.time}`],
        ["Visit type", booking.visitType],
        ["Service", booking.service],
      ];
      const patientHtml = emailShell(
        "Request received",
        (() => {
          const first = safeFirstName(booking.patientName);
          return first ? `Thank you, ${escapeHtml(first)}` : "Thank you";
        })(),
        `<div style="border:1px solid #e2e8f0;border-top:0;padding:16px 16px 4px">
          <p style="font-size:15px;line-height:1.6;margin:0 0 12px">We've received your appointment request. We'll message you on WhatsApp during clinic hours (${CLINIC.hours.daysShort}, ${CLINIC.hours.display}) to confirm the time.</p>
        </div>
        ${rowsTable(patientRows)}
        <div style="padding:16px;font-size:14px;line-height:1.6">
          <strong>Clinic address:</strong> ${escapeHtml(CLINIC.address.full)}<br/>
          <a href="${CLINIC.google.directionsUrl}" style="color:#3b7d1e">Get directions on Google Maps</a><br/>
          <strong>Call:</strong> ${CLINIC.phone.display} · <strong>WhatsApp:</strong> <a href="${whatsappLink()}" style="color:#3b7d1e">${CLINIC.whatsapp.display}</a>
        </div>`,
        "Please bring any X-ray or MRI reports and wear comfortable clothing."
      );
      const { error: ackError } = await resend.emails.send({
        from: FROM_EMAIL,
        to: [booking.email],
        replyTo: TO_EMAIL,
        subject: `We've received your request – ${CLINIC.shortName}`,
        html: patientHtml,
        text: `We've received your appointment request for ${dateLong}, ${booking.time}. We'll confirm on WhatsApp during clinic hours.\n\n${CLINIC.address.full}\nCall: ${CLINIC.phone.display} · WhatsApp: ${CLINIC.whatsapp.display}`,
      });
      if (ackError) console.error("Patient acknowledgement failed:", ackError);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Booking email failed:", err);
    return NextResponse.json({ error: "We couldn't send your request.", fallback: true }, { status: 502 });
  }
}
