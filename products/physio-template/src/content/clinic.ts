// ─────────────────────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for clinic facts. Every page, the footer, the JSON-LD
// schema and llms.txt read from here — change a fact once and it updates
// everywhere. Keep it identical to the Google Business Profile.
// ─────────────────────────────────────────────────────────────────────────────

// Must match the primary domain in Vercel → Domains (akhanphysio.com 308-redirects to www).
// Canonical tags, the sitemap and schema all use this; a mismatch makes Google index both hosts.
export const SITE_URL = "https://www.akhanphysio.com";

export const CLINIC = {
  name: "A-Khan Physiotherapy & Kinetic Expert Clinic",
  shortName: "A-Khan Physiotherapy",
  // Exact name as listed on Google Maps — used in schema `alternateName`
  googleName: "A Khan Physiotherapy And Kinetic Expert Clinic",
  tagline: "We treat the disease, not the symptoms",
  description:
    "Physiotherapy and chiropractic clinic in Fateh Garh, Lahore, with male and female DPT physiotherapists. Treatment for back and neck pain, sciatica, frozen shoulder, sports injuries, stroke rehab and post-surgery recovery. Home visits available.",

  address: {
    street: "House 14, Mehar Fiaz Colony, BB Block, Fateh Garh",
    city: "Lahore",
    region: "Punjab",
    country: "PK",
    countryName: "Pakistan",
    full: "House 14, Mehar Fiaz Colony, BB Block, Fateh Garh, Lahore",
  },

  phone: {
    display: "0315-4289654",
    international: "+92 315 4289654",
    tel: "+923154289654",
  },
  whatsapp: {
    display: "0308-4687707",
    international: "+92 308 4687707",
    number: "923084687707", // wa.me format
    tel: "+923084687707",
  },
  email: "a.khanphysioandkinetic@gmail.com",

  hours: {
    days: "Monday – Saturday",
    daysShort: "Mon – Sat",
    open: "16:00",
    close: "22:00",
    display: "4:00 PM – 10:00 PM",
    closedNote: "Sunday: closed",
    schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  },

  homeVisits: true,
  femaleDoctorAvailable: true,
  yearsInPractice: "6+",

  google: {
    rating: 4.9,
    reviewCount: 32,
    asOf: "December 2026", // update these three when the Google numbers change
    // Opens the clinic's Google Maps listing (CID from the original map embed)
    mapsUrl: "https://maps.google.com/?cid=17328822695756022363",
    // "Ask for reviews" link from Google Business Profile. Also reachable as akhanphysio.com/review
    reviewUrl: "https://g.page/r/CVvCQwRuWHzwEBM/review",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=A+Khan+Physiotherapy+And+Kinetic+Expert+Clinic+Fateh+Garh+Lahore",
    embedUrl:
      "https://maps.google.com/maps?q=A%20Khan%20Physiotherapy%20And%20Kinetic%20Expert%20Clinic%2C%20Fateh%20Garh%2C%20Lahore&z=16&output=embed",
  },

  social: {
    facebook: "https://www.facebook.com/share/1CEMJEnaL6/",
    instagram: "https://www.instagram.com/dr.moezkhan",
  },
} as const;

export const whatsappLink = (message = "Hello, I would like to book an appointment at A-Khan Physiotherapy.") =>
  `https://wa.me/${CLINIC.whatsapp.number}?text=${encodeURIComponent(message)}`;

export interface Doctor {
  slug: string;
  name: string;
  shortName: string;
  gender: "male" | "female";
  role: string;
  credentials: string; // as printed on clinic posters
  credentialList: { short: string; full: string }[];
  extraCertifications: string[];
  photo?: string; // undefined → initials avatar
  initials: string;
  bio: string[];
  focus: string[];
  serviceSlugs: string[];
  sameAs: string[];
}

export const DOCTORS: Doctor[] = [
  {
    slug: "dr-moez-khan",
    name: "Dr. Moez Khan",
    shortName: "Dr. Moez",
    gender: "male",
    role: "Physiotherapist & Chiropractor · Clinic Founder",
    credentials: "DPT, COMT, CDNP, Chiropractor (UK)",
    credentialList: [
      { short: "DPT", full: "Doctor of Physical Therapy" },
      { short: "COMT", full: "Certified Orthopedic Manual Therapist" },
      { short: "CDNP", full: "Certified Dry Needling Practitioner" },
      { short: "Chiropractor (UK)", full: "Chiropractic qualification, United Kingdom" },
    ],
    extraCertifications: [],
    photo: "/images/clinic/dr-moez-khan.jpg",
    initials: "MK",
    bio: [
      "Dr. Moez Khan is the founder of A-Khan Physiotherapy & Kinetic Expert Clinic, with more than six years of clinical experience.",
      "He combines physiotherapy with chiropractic adjustment, orthopedic manual therapy and dry needling. Every plan starts with a proper assessment to find the cause of the pain, in line with the clinic's motto: we treat the disease, not the symptoms.",
      "Patients most often see him for back and neck pain, sciatica and slipped discs, frozen shoulder, knee pain and arthritis, and rehabilitation after a stroke or surgery.",
    ],
    focus: ["Back & neck pain", "Sciatica & slipped disc", "Frozen shoulder", "Chiropractic adjustment", "Stroke & neuro rehab", "Post-surgery rehab"],
    serviceSlugs: ["chiropractic-care", "manual-therapy", "physiotherapy", "dry-needling", "stroke-neuro-rehab", "post-surgery-rehab"],
    sameAs: ["https://www.instagram.com/dr.moezkhan"],
  },
  {
    slug: "dr-aniqa-aslam",
    name: "Dr. Aniqa Aslam",
    shortName: "Dr. Aniqa",
    gender: "female",
    role: "Sports Physiotherapist",
    credentials: "DPT, MS SPT, CDNP, COMT, AHPC Certified",
    credentialList: [
      { short: "DPT", full: "Doctor of Physical Therapy" },
      { short: "MS SPT", full: "MS in Sports Physical Therapy" },
      { short: "CDNP", full: "Certified Dry Needling Practitioner" },
      { short: "COMT", full: "Certified Orthopedic Manual Therapist" },
      { short: "AHPC", full: "Certified by the Allied Health Professionals Council, Pakistan" },
    ],
    extraCertifications: ["FIFA Certified", "Strength & Conditioning Level 2", "Certified Hijama Therapist"],
    photo: undefined, // TODO(clinic): add a professional photo at /images/clinic/dr-aniqa-aslam.jpg
    initials: "AA",
    bio: [
      "Dr. Aniqa Aslam is a sports physiotherapist with a master's degree in Sports Physical Therapy. She is FIFA certified and holds a Level 2 Strength & Conditioning certification.",
      "She assesses each athlete's sport, position and movement before planning rehab. Exercise plans are specific to the injury and the demands of the game, not a generic routine. She also treats office workers with neck and back pain, and women who prefer to see a female physiotherapist.",
      "Dr. Aniqa is also a certified dry needling practitioner, orthopedic manual therapist and Hijama (cupping) therapist.",
    ],
    focus: ["Sports injuries", "ACL & meniscus rehab", "Hamstring & muscle strains", "Strength & conditioning", "Neck pain from desk work", "Hijama (cupping)"],
    serviceSlugs: ["sports-injury-rehab", "hijama-cupping", "dry-needling", "kinesio-taping", "manual-therapy", "physiotherapy"],
    sameAs: [],
  },
];

export const getDoctor = (slug: string) => DOCTORS.find((d) => d.slug === slug);

// Navigation used by the header, mobile menu and footer
export const NAV_LINKS = [
  { name: "Services", href: "/services" },
  { name: "Conditions", href: "/conditions" },
  { name: "Our Doctors", href: "/doctors" },
  { name: "Home Visits", href: "/home-visits" },
  { name: "Reviews", href: "/reviews" },
  { name: "Contact", href: "/contact" },
] as const;
