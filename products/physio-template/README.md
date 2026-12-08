# A-Khan Physiotherapy & Kinetic Expert Clinic — website

Next.js 15 (App Router) site for akhanphysio.com. Almost everything is server-rendered and static; the only client
JavaScript is the mobile menu, booking form, gallery lightbox and analytics.

## Run locally

```bash
npm install
cp .env.example .env.local   # add RESEND_API_KEY to test real booking emails
npm run dev                  # http://localhost:3000
npm run lint && npm run build
```

## Where to edit content

All facts and copy live in `src/content/` — pages read from these files, so you rarely touch page code.

| File | What it holds |
| --- | --- |
| `clinic.ts` | **Single source of truth**: name, address, phones, WhatsApp, hours, Google rating, map links, doctors, navigation. Keep identical to Google Business Profile. |
| `services.ts` | One entry per service → `/services/[slug]` |
| `conditions.ts` | One entry per condition → `/conditions/[slug]` (includes red-flag warnings) |
| `posts.ts` | Health guides → `/blog/[slug]` (author, medical reviewer, dates) |
| `faqs.ts` | General FAQ → `/faq` and the home page |
| `reviews.ts` | Real Google reviews, copied verbatim. Never write or edit reviews. |
| `gallery.ts` | Clinic photos + alt text (files in `public/images/clinic/`) |

Adding a service, condition, doctor or guide automatically adds its page, sitemap entry, schema and `llms.txt` line.
If you add a **service**, also add its slug/name to `BOOKING_SERVICES` in `src/lib/booking.ts`.

Common updates:
- **Google rating/count** → `CLINIC.google` in `clinic.ts`
- **Hours** → `CLINIC.hours` in `clinic.ts` **and** `TIME_SLOTS` in `src/lib/booking.ts`
- **Dr. Aniqa's photo** → save as `public/images/clinic/dr-aniqa-aslam.jpg` and set `photo` in `clinic.ts`
- **Review link** → replace `CLINIC.google.reviewUrl` with the "Ask for reviews" link from Google Business Profile
- After editing page content, bump `CONTENT_UPDATED` in `src/app/sitemap.ts`
- **Service / condition images** → each entry's `illustration` field in `services.ts` / `conditions.ts`. It shows on the card and in the page hero. To use a real clinic photo instead, save it in `public/images/clinic/` and point `illustration` at it.

## Illustrations

`public/images/illustrations/` holds two kinds of image:
- **Storyset** (free licence, credit required): kept by the "Illustrations by Storyset" link in the footer. Don't remove that link while any of them is used. Don't bundle them into a template sold to other clinics.
- **Clinic's own** (`heel-pain`, `elbow-pain`, `facial-palsy`, `jaw-pain`): drawn as SVG in `design-assets/illustrations-src/build.mjs`. Edit and run `node design-assets/illustrations-src/build.mjs` to rebuild them. Replace any of them with a Storyset PNG when a good match turns up.
- Original Storyset PNGs are kept in `design-assets/unused-illustrations/` and `design-assets/storyset-added/` (not deployed). Convert new ones to WebP (≈800px) before adding them to `public/`.

## Bookings

`POST /api/booking` validates the request and emails it to the clinic inbox through Resend. **Nothing is stored on
the website.** If the patient gives an email, they get an acknowledgement. Spam protection: honeypot field, minimum
fill time, per-IP rate limit. If sending fails, the form offers a pre-filled WhatsApp message instead.

## Environment variables

See `.env.example`. Required in production: `RESEND_API_KEY` (after verifying akhanphysio.com in Resend).
Optional: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION`.

## Analytics events

`booking_submitted`, `booking_failed`, `form_start`, `phone_click`, `whatsapp_click`, `directions_click`, `cta_click`.
In GA4 → Admin → Events, mark `booking_submitted`, `phone_click` and `whatsapp_click` as **Key events**.

## SEO built in

Per-page titles/descriptions/canonicals (`src/lib/seo.ts`), JSON-LD graph (`src/lib/schema.ts`: MedicalClinic +
Physiotherapy, Person for each doctor, MedicalTherapy, MedicalWebPage, Article, FAQPage, BreadcrumbList),
generated `sitemap.xml`, `robots.txt`, `llms.txt`, 1200×630 Open Graph image, icons and web manifest.
Security headers (CSP, HSTS, etc.) are in `next.config.ts`.

`design-assets/` holds archived images and the previous components; it is not deployed.
