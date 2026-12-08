export interface Faq {
  q: string;
  a: string;
}

export interface Section {
  heading: string;
  body?: string[];
  list?: string[];
  steps?: string[];
}

export interface ServiceContent {
  slug: string;
  name: string; // short name for cards, menus and the booking form
  title: string; // page H1
  metaTitle: string; // ≤ 60 chars incl. the site suffix
  metaDescription: string; // ≤ 155 chars
  summary: string; // card text
  icon: IconName;
  image?: string; // real clinic photo, shown in the article
  /** Card + page-hero illustration (public/images/illustrations). Swap for a real photo path any time. */
  illustration?: string;
  intro: string[];
  sections: Section[];
  conditionSlugs: string[];
  doctorSlugs: string[];
  faqs: Faq[];
}

export interface ConditionContent {
  slug: string;
  /** Card + page-hero illustration (public/images/illustrations). Swap for a real photo path any time. */
  illustration?: string;
  name: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string[];
  symptoms: string[];
  causes: string[];
  treatment: Section;
  sessions: string;
  selfCare: string[];
  redFlags: string[];
  serviceSlugs: string[];
  faqs: Faq[];
  /** What patients call it in Roman Urdu and Urdu script, e.g. "kamar dard", "کمر درد". Shown on the page and used as schema alternateName. */
  localNames?: string[];
  /** Date the content was last medically reviewed (YYYY-MM-DD). Defaults to the first review date. */
  reviewed?: string;
}

export type IconName =
  | "activity"
  | "bone"
  | "trophy"
  | "syringe"
  | "sparkles"
  | "droplet"
  | "brain"
  | "stethoscope"
  | "hand"
  | "baby"
  | "heart"
  | "zap"
  | "tape";
