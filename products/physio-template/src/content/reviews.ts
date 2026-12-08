// Real Google reviews, quoted as written (trimmed with "…" where long).
// Source: the clinic's Google Business Profile, December 2026.
// Only first name + initial are shown. When updating, copy new reviews verbatim — never write or edit reviews.

export interface Review {
  author: string;
  text: string;
  topic: string;
  doctor?: "Dr. Moez Khan" | "Dr. Aniqa Aslam" | "Both";
  when: string;
}

export const REVIEWS: Review[] = [
  {
    author: "Muneeb A.",
    text: "My mother has Frozen shoulder from last 1 year and she was helpless because of pain and Totally no movement but after only 20 sessions with Dr Moez Khan she is completely fine now…",
    topic: "Frozen shoulder",
    doctor: "Dr. Moez Khan",
    when: "2026",
  },
  {
    author: "Muhammad H.",
    text: "As a cricketer, I was experiencing pain while throwing, and sometimes my arm would feel completely dead for a minute. I had to stop practicing for almost 3 months. Then I consulted Dr. Aniqa, who did a thorough assessment based on my sport…",
    topic: "Cricket shoulder injury",
    doctor: "Dr. Aniqa Aslam",
    when: "2026",
  },
  {
    author: "Ayesha A.",
    text: "We recently took my father to physiotherapist DR Moez Khan and We're really impressed. He is very professional and truly knows his work. We saw noticeable improvement in my father's condition after just a few sessions. Highly recommend him to everyone who needs genuine care and treatment. 10/10!",
    topic: "Elderly care",
    doctor: "Dr. Moez Khan",
    when: "2026",
  },
  {
    author: "Ahmed A.",
    text: "I got a hamstring injury while running during a match. I consulted Dr. Aniqa, and she properly assessed my injury and planned my rehab according to my condition. The exercises were specific to my injury, not just routine treatment…",
    topic: "Hamstring injury",
    doctor: "Dr. Aniqa Aslam",
    when: "2026",
  },
  {
    author: "Umer I.",
    text: "Had a really good experience with Dr. Moez Khan at A Khan Physiotherapy Clinic. My pain was bothering me for days, and his chiropractic adjustment gave me instant relief. Very cooperative doctor and clean clinic. Highly recommended!",
    topic: "Chiropractic adjustment",
    doctor: "Dr. Moez Khan",
    when: "2026",
  },
  {
    author: "Maira K.",
    text: "I took 10 session at A-khan clinic from Dr Moez for My Knee Pain and I Highly recommend because He was Skilled at work, Environment was Good , Safe And Clean.",
    topic: "Knee pain",
    doctor: "Dr. Moez Khan",
    when: "2026",
  },
  {
    author: "Aslam K.",
    text: "I have severe low back pain from 2 months , I appreciate doctor Moez Khan diagnosis and treatment skills. I am satisfied and healthy after taking sessions from him .",
    topic: "Lower back pain",
    doctor: "Dr. Moez Khan",
    when: "2025",
  },
  {
    author: "Aiza J.",
    text: "I visited A Khan clinic in October for my Post operative physio. I Highly recommend to everyone Facing Issue in finding a Good Clinic with Good team of doctors in Helping during recovery…",
    topic: "Post-operative rehab",
    doctor: "Both",
    when: "2026",
  },
  {
    author: "Mohib A.",
    text: "Best ever experience of the therapy and Hijama very cooperative staff specifically Dr. Moeez one of the best doctors and kind of a personality i have met.",
    topic: "Therapy & Hijama",
    doctor: "Dr. Moez Khan",
    when: "2026",
  },
  {
    author: "Danish K.",
    text: "Excellent teamwork by Dr Mooez Khan and Dr Aniqa. I am really thankful for there combined effort in my rehab. Highly recommend This clinic to everyone",
    topic: "Rehabilitation",
    doctor: "Both",
    when: "2026",
  },
  {
    author: "Muhammad Z.",
    text: "I was struggling with Extreme Back Pain with pain radiating to my inner thighs but after taking treatment from Dr Moez I am left insane with His skills…",
    topic: "Back pain & sciatica",
    doctor: "Dr. Moez Khan",
    when: "2026",
  },
  {
    author: "Rabi Z.",
    text: "Suggested esp for your Elderly parents.GBU Dr.Moiz",
    topic: "Elderly care",
    doctor: "Dr. Moez Khan",
    when: "2026",
  },
];

/** Unique conditions mentioned in the reviews, for the rating panel. */
export const REVIEW_TOPICS = [...new Set(REVIEWS.map((r) => r.topic))];
