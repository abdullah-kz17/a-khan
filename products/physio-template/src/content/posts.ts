import type { Faq, Section } from "./types";

export interface Post {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  published: string; // YYYY-MM-DD
  updated: string;
  authorSlug: string;
  reviewerSlug: string;
  readMinutes: number;
  image?: string;
  keyTakeaways: string[];
  sections: Section[];
  faqs: Faq[];
  relatedConditions: string[];
  relatedServices: string[];
}

export const POSTS: Post[] = [
  {
    slug: "physiotherapy-vs-chiropractic",
    title: "Physiotherapy vs Chiropractic: Which One Do You Need?",
    metaTitle: "Physiotherapy vs Chiropractic: Which Do You Need?",
    metaDescription:
      "The difference between physiotherapy and chiropractic care, what each treats best, and how to choose. Explained by a DPT and UK-qualified chiropractor.",
    excerpt:
      "Both treat pain and stiffness, but they work differently. Here is how to choose, and why the best results often come from combining them.",
    published: "2026-12-03",
    updated: "2026-12-03",
    authorSlug: "dr-moez-khan",
    reviewerSlug: "dr-aniqa-aslam",
    readMinutes: 5,
    image: "/images/clinic/treatment-bed-massage-chair.jpg",
    keyTakeaways: [
      "Chiropractic focuses on joint adjustments, mainly of the spine. Physiotherapy uses a wider mix of exercise, hands-on treatment and education.",
      "Adjustments can give quick relief. Exercise is what keeps the problem from coming back.",
      "For most back and neck pain, a combination of both works best.",
      "Whoever treats you should assess you first and screen for conditions where adjustment is unsafe.",
    ],
    sections: [
      {
        heading: "What is physiotherapy?",
        body: [
          "Physiotherapy (physical therapy) restores movement and function using exercise, manual therapy, education and sometimes electrotherapy. A physiotherapist looks at the whole picture: how you move, your strength and flexibility, your daily habits and your goals.",
          "Physiotherapy covers a very wide range of problems. That includes back pain and sports injuries, and also stroke rehabilitation, recovery after surgery, arthritis and children's development.",
        ],
      },
      {
        heading: "What is chiropractic care?",
        body: [
          "Chiropractic care focuses on the spine and joints, mainly through quick, precise movements called adjustments or manipulations. Many people feel immediate relief from stiffness and pain after an adjustment.",
          "Chiropractic is most often used for lower back pain, neck pain and tension headaches.",
        ],
      },
      {
        heading: "The key differences",
        list: [
          "Approach: chiropractic centres on adjustments. Physiotherapy centres on exercise and rehab, with hands-on treatment as one tool.",
          "Range: physiotherapy also treats neurological, post-surgical, sports and age-related problems.",
          "Speed vs durability: adjustments can relieve pain quickly. Strengthening and movement retraining make the change last.",
        ],
      },
      {
        heading: "Which one should you choose?",
        body: [
          "If you have a stiff, painful back or neck, an adjustment may help you feel better quickly. But if the cause is weak muscles, poor posture or overload, the pain often returns without exercise.",
          "That's why at our clinic we combine the two. As a DPT physiotherapist with a chiropractic qualification, I can adjust a stiff joint when it is appropriate, then give you the exercises that keep it moving well.",
        ],
      },
      {
        heading: "When adjustment is not the right choice",
        body: [
          "Spinal manipulation is not suitable for everyone. We avoid it, or use gentler techniques, in cases of fracture, severe osteoporosis, some disc and nerve problems, inflammatory joint disease, certain blood-thinning treatment, and after recent trauma. A proper assessment always comes first.",
        ],
      },
    ],
    faqs: [
      { q: "Is a chiropractor or physiotherapist better for back pain?", a: "Both can help. Adjustments can give quick relief, while physiotherapy exercises prevent recurrence. Combining them is often the most effective approach." },
      { q: "Can a physiotherapist do chiropractic adjustments?", a: "Physiotherapists trained in manipulation can. Dr. Moez Khan is a DPT physiotherapist with a chiropractic qualification from the UK." },
    ],
    relatedConditions: ["lower-back-pain", "neck-pain", "sciatica"],
    relatedServices: ["chiropractic-care", "physiotherapy", "manual-therapy"],
  },
  {
    slug: "lower-back-pain-exercises-at-home",
    title: "6 Gentle Exercises for Lower Back Pain You Can Do at Home",
    metaTitle: "6 Lower Back Pain Exercises to Do at Home",
    metaDescription:
      "Six safe, gentle exercises for lower back pain, explained by a physiotherapist, plus warning signs that mean you should see a doctor.",
    excerpt:
      "Simple movements that help most people with everyday back pain, and the signs that mean you should get checked first.",
    published: "2026-12-03",
    updated: "2026-12-03",
    authorSlug: "dr-moez-khan",
    reviewerSlug: "dr-aniqa-aslam",
    readMinutes: 6,
    image: "/images/clinic/rehab-exercise-area.jpg",
    keyTakeaways: [
      "Gentle movement usually helps back pain recover faster than bed rest.",
      "Start slowly: 5–10 repetitions, once or twice a day, within comfort.",
      "Mild discomfort is OK. Sharp or spreading pain means stop.",
      "Some symptoms, like numbness in the groin or bladder changes, need urgent medical care.",
    ],
    sections: [
      {
        heading: "Before you start",
        body: [
          "These exercises suit most people with common, non-specific lower back pain. Move slowly, breathe normally and stay within a comfortable range. If any exercise makes your pain sharper, or sends pain down your leg, stop and get assessed.",
          "Don't start these exercises if you have any of the warning signs listed at the end of this article.",
        ],
      },
      {
        heading: "1. Knee-to-chest stretch",
        body: [
          "Lie on your back with your knees bent. Gently bring one knee towards your chest, hold for 20 seconds, then switch. Repeat 3 times each side. This eases tension in the lower back and buttocks.",
        ],
      },
      {
        heading: "2. Pelvic tilts",
        body: [
          "Lie on your back with your knees bent. Gently flatten your lower back into the floor by tightening your tummy muscles, hold for 5 seconds, and relax. Repeat 10 times. This wakes up the deep core muscles.",
        ],
      },
      {
        heading: "3. Cat–camel",
        body: [
          "On your hands and knees, slowly round your back towards the ceiling, then let it gently sag towards the floor. Move within comfort, 10 times. This restores gentle movement to a stiff spine.",
        ],
      },
      {
        heading: "4. Glute bridge",
        body: [
          "Lie on your back with your knees bent. Squeeze your buttocks and lift your hips until your body forms a straight line from knees to shoulders. Hold 3 seconds and lower slowly. Repeat 10 times. Strong glutes take load off the back.",
        ],
      },
      {
        heading: "5. Bird-dog",
        body: [
          "On your hands and knees, extend your right arm forward and left leg back, keeping your back level. Hold 5 seconds, return, and switch sides. Repeat 8 times each side. This builds core stability.",
        ],
      },
      {
        heading: "6. Walking",
        body: [
          "A 10–20 minute walk at a comfortable pace is one of the best things you can do for back pain. If you sit for work, take a short walk every 30–45 minutes.",
        ],
      },
      {
        heading: "When to see a physiotherapist",
        body: [
          "See us if your pain hasn't improved after 1–2 weeks, keeps coming back, wakes you at night, or spreads down your leg. We will find the cause and give you a plan that fits your body and routine.",
        ],
      },
      {
        heading: "Warning signs: seek medical care urgently",
        list: [
          "Numbness around the groin or buttocks, or new bladder or bowel problems",
          "Weakness in your legs or difficulty walking",
          "Back pain after a fall or accident",
          "Back pain with fever, unexplained weight loss or a history of cancer",
        ],
      },
    ],
    faqs: [
      { q: "How often should I do back pain exercises?", a: "Once or twice a day is a good start. Little and often works better than one long session." },
      { q: "Should exercises hurt?", a: "Mild stretching discomfort is fine. Sharp pain, or pain spreading down the leg, means stop and get assessed." },
    ],
    relatedConditions: ["lower-back-pain", "sciatica", "slip-disc"],
    relatedServices: ["physiotherapy", "chiropractic-care"],
  },
  {
    slug: "how-many-physiotherapy-sessions-do-i-need",
    title: "How Many Physiotherapy Sessions Will I Need?",
    metaTitle: "How Many Physiotherapy Sessions Do I Need?",
    metaDescription:
      "Typical physiotherapy session numbers for back pain, sciatica, frozen shoulder, sports injuries and stroke, and what speeds up recovery.",
    excerpt:
      "Typical ranges for common conditions, and the five things that make the biggest difference to how quickly you recover.",
    published: "2026-12-03",
    updated: "2026-12-03",
    authorSlug: "dr-aniqa-aslam",
    reviewerSlug: "dr-moez-khan",
    readMinutes: 5,
    keyTakeaways: [
      "Many recent problems improve within 4–8 sessions.",
      "Long-standing or complex problems (frozen shoulder, stroke, post-surgery) take longer.",
      "Doing your home exercises is the biggest factor you control.",
      "Your physiotherapist should give you an estimate after the first assessment.",
    ],
    sections: [
      {
        heading: "The honest answer: it depends",
        body: [
          "Recovery depends on what the problem is, how long you've had it, your general health, and how consistently you follow your plan. A good physiotherapist gives you an estimate after the first assessment and reviews it as you progress.",
        ],
      },
      {
        heading: "Typical ranges by condition",
        list: [
          "Recent back or neck pain: about 4–6 sessions",
          "Sciatica: about 6–10 sessions; full recovery can take a few months",
          "Frozen shoulder: often 10–20 sessions over a few months",
          "Sprains and muscle strains: about 4–8 sessions",
          "Tennis elbow and other tendon problems: about 6–10 sessions over 6–12 weeks",
          "ACL reconstruction: regular rehab over 9–12 months",
          "Stroke rehabilitation: ongoing, with the fastest gains in the first 3–6 months",
        ],
        body: [
          "These are general guides, not promises. Your plan will be based on your assessment.",
        ],
      },
      {
        heading: "5 things that speed up recovery",
        steps: [
          "Doing your home exercises every day. This matters more than anything else.",
          "Starting treatment early rather than waiting months.",
          "Staying active within comfort instead of resting completely.",
          "Good sleep, nutrition and stress management.",
          "Coming back for follow-ups, so your plan can progress.",
        ],
      },
      {
        heading: "How often should I attend?",
        body: [
          "In the early phase, 2–3 sessions a week is common. As you improve, sessions become less frequent and you do more on your own.",
        ],
      },
    ],
    faqs: [
      { q: "Can I stop physiotherapy once the pain is gone?", a: "Pain often settles before strength and control fully return. Finishing your plan reduces the chance of the problem coming back." },
    ],
    relatedConditions: ["sciatica", "frozen-shoulder", "lower-back-pain", "acl-meniscus-injury"],
    relatedServices: ["physiotherapy", "sports-injury-rehab", "stroke-neuro-rehab"],
  },
  {
    slug: "frozen-shoulder-recovery-guide",
    title: "Frozen Shoulder: Stages, Treatment and Recovery Time",
    metaTitle: "Frozen Shoulder Stages, Treatment & Recovery",
    metaDescription:
      "The three stages of frozen shoulder, how physiotherapy helps at each one, realistic recovery times and gentle home exercises.",
    excerpt:
      "Why the shoulder freezes, what to expect at each stage, and how physiotherapy helps you get movement back.",
    published: "2026-12-03",
    updated: "2026-12-03",
    authorSlug: "dr-moez-khan",
    reviewerSlug: "dr-aniqa-aslam",
    readMinutes: 6,
    image: "/images/clinic/shoulder-wheel-pulley-exercise.jpg",
    keyTakeaways: [
      "Frozen shoulder moves through freezing, frozen and thawing stages.",
      "It's more common between 40 and 60, and in people with diabetes.",
      "Physiotherapy helps control pain and restore movement at every stage.",
      "Recovery takes months. Regular home exercise makes a big difference.",
    ],
    sections: [
      {
        heading: "What is frozen shoulder?",
        body: [
          "Frozen shoulder (adhesive capsulitis) happens when the capsule around the shoulder joint becomes inflamed, thickened and tight. The shoulder becomes painful, then increasingly stiff in every direction.",
        ],
      },
      {
        heading: "The three stages",
        list: [
          "Freezing: pain builds, often worse at night, and movement starts to reduce",
          "Frozen: pain may ease, but stiffness is at its worst",
          "Thawing: movement gradually returns",
        ],
        body: ["Without treatment, the whole process can last a year or more."],
      },
      {
        heading: "How physiotherapy helps",
        list: [
          "Freezing stage: pain relief, gentle movement and sleep-position advice",
          "Frozen stage: joint mobilisation and progressive stretching with pulleys and the shoulder wheel",
          "Thawing stage: strengthening and getting back to full daily activity",
        ],
      },
      {
        heading: "Gentle exercises (only if they're comfortable)",
        list: [
          "Pendulum: lean forward and let the arm swing gently in small circles, 1 minute",
          "Table slides: sit at a table and slide your hand forward on a towel, 10 times",
          "Wall walk: walk your fingers up a wall as far as is comfortable, 10 times",
        ],
        body: ["Stop if pain becomes sharp. Your physiotherapist will adjust exercises to your stage."],
      },
      {
        heading: "How long does recovery take?",
        body: [
          "With regular physiotherapy, many patients regain much better movement within a few months, often over 10–20 sessions. People with diabetes may recover more slowly.",
        ],
      },
    ],
    faqs: [
      { q: "Is frozen shoulder permanent?", a: "No. It usually improves with time and treatment, though recovery can take several months." },
      { q: "Should I force my frozen shoulder to move?", a: "No. Forcing through sharp pain can make it worse. Gentle, regular stretching guided by a physiotherapist works best." },
    ],
    relatedConditions: ["frozen-shoulder"],
    relatedServices: ["physiotherapy", "manual-therapy"],
  },
  {
    slug: "dry-needling-vs-acupuncture",
    title: "Dry Needling vs Acupuncture: What's the Difference?",
    metaTitle: "Dry Needling vs Acupuncture: The Difference",
    metaDescription:
      "Dry needling and acupuncture use the same fine needles but work differently. What each treats, whether it hurts, safety, and how to choose.",
    excerpt:
      "Same needles, different thinking. What each one is for, what it feels like, and which is right for your pain.",
    published: "2026-12-07",
    updated: "2026-12-07",
    authorSlug: "dr-moez-khan",
    reviewerSlug: "dr-aniqa-aslam",
    readMinutes: 6,
    image: "/images/clinic/consultation-room-skeleton-model.jpg",
    keyTakeaways: [
      "Both use the same very fine, sterile, single-use needles.",
      "Dry needling targets tight knots (trigger points) in muscles, based on modern anatomy.",
      "Acupuncture uses set points on the body, based on traditional Chinese medicine and modern medical acupuncture.",
      "Neither is a stand-alone cure. Both work best alongside exercise and hands-on treatment.",
      "Tell your therapist if you are pregnant, take blood thinners or have a bleeding disorder.",
    ],
    sections: [
      {
        heading: "The short answer",
        body: [
          "Dry needling and acupuncture both place very fine needles through the skin, and to a patient they can look almost identical. The difference is in why the needle goes where it goes.",
          "In dry needling, the physiotherapist feels for a tight, tender band in a muscle (a trigger point) and needles that exact spot to release it. In acupuncture, needles are placed at established points on the body, chosen according to the pattern of symptoms.",
        ],
      },
      {
        heading: "What is dry needling?",
        body: [
          "Dry needling is a physiotherapy technique for muscle pain. A trigger point is a small, irritable knot in a muscle that can cause local pain and pain felt elsewhere, such as a headache that comes from the neck muscles.",
          "When the needle reaches the trigger point, the muscle often gives a quick twitch, and then relaxes. Patients usually feel the tightness ease and can move more freely straight away. It is called \"dry\" because nothing is injected.",
        ],
      },
      {
        heading: "What is acupuncture?",
        body: [
          "Acupuncture comes from traditional Chinese medicine, where points on the body are linked by channels called meridians. Modern medical acupuncture uses the same points but explains their effect through the nervous system, for example by changing how pain signals are processed.",
          "Research supports acupuncture as one option for some long-standing pain, such as chronic low back pain, neck pain, knee osteoarthritis and tension-type headaches. Needles are usually left in place for 15–30 minutes while you relax.",
        ],
      },
      {
        heading: "The key differences",
        list: [
          "Thinking behind it: dry needling is based on muscle anatomy and trigger points. Acupuncture is based on traditional points and meridians, or their modern medical explanation.",
          "Where the needle goes: dry needling goes into the tight spot you can feel. Acupuncture points can be away from the painful area.",
          "How long needles stay in: in dry needling, often seconds to a few minutes. In acupuncture, usually 15–30 minutes.",
          "What it's best for: dry needling suits muscle tightness, knots and sports strains. Acupuncture is often used for long-standing pain and headaches.",
          "Sensation: dry needling can cause a brief twitch and a deep ache. Acupuncture usually feels like a dull, heavy or tingling sensation.",
        ],
      },
      {
        heading: "Does it hurt?",
        body: [
          "The needles are much thinner than an injection needle, so most people barely feel them go in. In dry needling, the muscle twitch can feel like a short, deep cramp. Muscles can feel sore, like after exercise, for a day or two afterwards. This is normal and usually settles quickly.",
        ],
      },
      {
        heading: "Is it safe?",
        body: [
          "In trained hands both are very safe. Side effects are usually minor, such as soreness, a small bruise or feeling light-headed. Serious problems are rare. They are avoided by careful technique, especially when needling around the chest and upper back.",
          "At our clinic we use only sterile, single-use needles, and both our physiotherapists are Certified Dry Needling Practitioners (CDNP).",
        ],
        list: [
          "Tell us if you are pregnant. Some points and areas are avoided in pregnancy.",
          "Tell us if you take blood thinners or have a bleeding disorder.",
          "Needling is not done over infected skin, open wounds or swelling of unknown cause.",
          "If you are afraid of needles, say so. We can start gently, or use other treatments.",
        ],
      },
      {
        heading: "Which one should you choose?",
        body: [
          "You don't need to decide before you come. We assess you first. If your pain comes from tight, overworked muscles, such as neck and shoulder tension from desk work, a stiff lower back or a sports strain, dry needling is often the better fit. For long-standing pain or tension headaches, acupuncture may be added.",
          "Whichever we use, it is one part of the plan. The exercises and habits that follow are what stop the pain from coming back.",
        ],
      },
    ],
    faqs: [
      { q: "Is dry needling the same as acupuncture?", a: "No. Both use the same fine needles, but dry needling targets trigger points in tight muscles, while acupuncture uses established points on the body. They are used for different reasons." },
      { q: "How many dry needling sessions will I need?", a: "Many people feel a difference after the first session. A course of 3–6 sessions, alongside exercise, is common." },
      { q: "Can I exercise after dry needling?", a: "Light activity and walking are fine, and gentle movement helps the soreness settle. Avoid very heavy training for the rest of the day." },
      { q: "Is dry needling safe in pregnancy?", a: "Some areas and points are avoided in pregnancy, and many therapists avoid needling in the first trimester. Always tell your therapist if you are pregnant." },
    ],
    relatedConditions: ["neck-pain", "lower-back-pain", "tennis-golfers-elbow", "tmj-jaw-pain"],
    relatedServices: ["dry-needling", "acupuncture", "physiotherapy"],
  },
  {
    slug: "desk-work-neck-back-pain",
    title: "Neck and Back Pain from Desk Work: Setup Fixes and 7 Exercises",
    metaTitle: "Desk Neck & Back Pain: Setup + 7 Exercises",
    metaDescription:
      "Why desk work and phone use cause neck and back pain, how to set up your desk or laptop, and seven simple exercises to do at work.",
    excerpt:
      "How to set up your desk, laptop and phone, plus seven quick exercises you can do at work to ease neck and back pain.",
    published: "2026-12-07",
    updated: "2026-12-07",
    authorSlug: "dr-aniqa-aslam",
    reviewerSlug: "dr-moez-khan",
    readMinutes: 7,
    image: "/images/clinic/consultation-room-desk.jpg",
    keyTakeaways: [
      "Sitting still for a long time is the main problem, more than any single \"bad\" posture.",
      "Move every 30–45 minutes, even for one minute.",
      "Raise your screen so the top is at eye level. On a laptop, use a stand and a separate keyboard.",
      "Seven short exercises, done a few times a day, ease most desk-related aches.",
      "Arm numbness, weakness or pain that wakes you at night needs an assessment.",
    ],
    sections: [
      {
        heading: "Why desk work causes neck and back pain",
        body: [
          "Your spine is built to move. When you sit in one position for hours, the same muscles and joints take the load all day. Muscles tire, tighten and start to ache. Looking down at a laptop or phone adds to it: the further your head moves forward, the harder your neck and upper back muscles have to work to hold it up.",
          "The good news is that small, regular changes make a big difference. The best posture is the next one: changing position often matters more than finding one perfect position.",
        ],
      },
      {
        heading: "Set up your desk in 5 minutes",
        list: [
          "Screen: the top of the screen at about eye level, an arm's length away.",
          "Laptop: put it on a stand or a stack of books and use a separate keyboard and mouse. Working directly on a laptop all day keeps your head bent forward.",
          "Chair: sit back in the chair, with your lower back supported. A small cushion or rolled towel works.",
          "Feet: flat on the floor or on a footrest, with your knees about level with your hips.",
          "Arms: elbows close to your sides and bent at about 90 degrees, with relaxed shoulders.",
          "Phone: hold it up closer to eye level, or use a stand. For long calls, use earphones instead of holding the phone with your shoulder.",
        ],
      },
      {
        heading: "The 30-minute rule",
        body: [
          "Set a reminder to change position every 30–45 minutes. Stand up, walk to get water, do one of the exercises below, or take a call standing. One minute of movement is enough to give your muscles a break.",
        ],
      },
      {
        heading: "1. Chin tucks",
        body: [
          "Sit tall. Gently slide your chin straight back, as if making a double chin, without tipping your head down. Hold for 3 seconds. Repeat 10 times. This switches on the deep neck muscles that support your head.",
        ],
      },
      {
        heading: "2. Shoulder blade squeezes",
        body: [
          "Sit or stand tall. Draw your shoulder blades back and slightly down, as if putting them in your back pockets. Hold for 5 seconds. Repeat 10 times. This works the upper back muscles that pull you out of a slouch.",
        ],
      },
      {
        heading: "3. Upper trapezius stretch",
        body: [
          "Sit on your right hand. Gently tilt your left ear towards your left shoulder until you feel a stretch on the right side of your neck. Hold for 20–30 seconds, then switch sides. Repeat twice on each side.",
        ],
      },
      {
        heading: "4. Doorway chest stretch",
        body: [
          "Stand in a doorway with your forearms on the frame, elbows at shoulder height. Step one foot forward until you feel a stretch across your chest. Hold for 20–30 seconds. Repeat twice. Tight chest muscles pull the shoulders forward.",
        ],
      },
      {
        heading: "5. Seated upper back extension",
        body: [
          "Sit in a chair with a firm backrest. Put your hands behind your head and gently lean back over the top of the backrest, looking slightly up. Hold for 3 seconds. Repeat 8–10 times. This loosens a stiff upper back.",
        ],
      },
      {
        heading: "6. Standing back extension",
        body: [
          "Stand with your feet hip-width apart and your hands on your lower back. Gently lean backwards within comfort, then return. Repeat 5–10 times. This reverses the forward bend of sitting.",
        ],
      },
      {
        heading: "7. A short walk",
        body: [
          "Walk for 5–10 minutes during your lunch break or between tasks. Walking is one of the best things you can do for both neck and back pain.",
        ],
      },
      {
        heading: "Other habits that help",
        list: [
          "Sleep with one pillow that keeps your neck level with your body.",
          "On a motorbike, take breaks on long rides and keep your back upright rather than leaning forward.",
          "Stay active outside work: walking, swimming or the gym all help your back cope with sitting.",
          "Manage stress. Tension often shows up first in the neck and shoulders.",
        ],
      },
      {
        heading: "When to see a physiotherapist",
        body: [
          "See us if the pain keeps coming back, lasts more than a couple of weeks, or stops you working comfortably. We find what is driving the pain, treat it with hands-on treatment, dry needling or adjustment where suitable, and give you a plan that fits your workday.",
        ],
      },
      {
        heading: "Warning signs: get checked promptly",
        list: [
          "Pain, numbness, tingling or weakness spreading into the arm or hand",
          "Clumsiness in both hands, or unsteady walking",
          "Severe headache with dizziness, double vision or trouble speaking. Call 1122.",
          "Neck or back pain with fever, unexplained weight loss, or pain that wakes you every night",
        ],
      },
    ],
    faqs: [
      { q: "What is the best sitting posture?", a: "There is no single perfect posture. Sit with your back supported and your screen at eye level, and change position often. Movement matters more than holding one position." },
      { q: "Is a standing desk better?", a: "Standing all day isn't better than sitting all day. A standing desk helps because it lets you switch between sitting and standing through the day." },
      { q: "Can using my phone cause neck pain?", a: "Yes. Looking down at a phone for long periods strains the neck and upper back. Hold the phone higher and take regular breaks." },
      { q: "How quickly do these exercises work?", a: "Many people feel looser within a few days. If the pain hasn't improved after two weeks, get assessed." },
    ],
    relatedConditions: ["neck-pain", "lower-back-pain", "cervical-spondylosis", "posture-scoliosis"],
    relatedServices: ["physiotherapy", "manual-therapy", "dry-needling"],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
