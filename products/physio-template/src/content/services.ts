import type { ServiceContent } from "./types";

// Copy rules: plain words, no guaranteed outcomes, always "after an assessment".
// Each page answers: what it is, who it helps, what happens, how many sessions, is it safe.

export const SERVICES: ServiceContent[] = [
  {
    slug: "physiotherapy",
    illustration: "/images/illustrations/back-treatment.webp",
    name: "Physiotherapy",
    title: "Physiotherapy in Lahore",
    metaTitle: "Physiotherapy in Lahore – Fateh Garh Clinic",
    metaDescription:
      "Physiotherapy in Fateh Garh, Lahore by male and female DPT doctors. Assessment-led treatment for pain, injury and mobility. Home visits available.",
    summary: "Assessment-led treatment for pain, stiffness, weakness and injury, with a clear home-exercise plan.",
    icon: "activity",
    image: "/images/clinic/rehab-exercise-area.jpg",
    intro: [
      "Physiotherapy uses movement, hands-on treatment and exercise to reduce pain and restore how your body works. At A-Khan Physiotherapy, every plan starts with a proper assessment. We find out what is causing the problem rather than only easing the symptoms.",
      "Both of our physiotherapists hold a Doctor of Physical Therapy (DPT) degree. You can choose a male or female doctor.",
    ],
    sections: [
      {
        heading: "Who physiotherapy helps",
        list: [
          "Back pain, neck pain, sciatica and slipped disc",
          "Shoulder, knee, hip, ankle and elbow pain",
          "Arthritis and joint stiffness",
          "Sports and gym injuries, sprains and strains",
          "Recovery after surgery or a fracture",
          "Stroke, spinal cord injury and other neurological conditions",
          "Posture problems from desk work and phone use",
          "Muscle weakness and poor balance in older adults",
        ],
      },
      {
        heading: "What happens at your first session",
        steps: [
          "We take a history: when the pain started, what makes it better or worse, and your goals.",
          "We examine posture, movement, strength, joint range and nerve function, and review any X-ray or MRI reports you bring.",
          "We explain the likely cause in plain language, and what we expect treatment to achieve.",
          "Treatment usually begins the same day.",
          "You leave with a few simple exercises and advice for home.",
        ],
      },
      {
        heading: "Treatments we may use",
        list: [
          "Exercise therapy: stretching, strengthening and control exercises",
          "Manual therapy: joint mobilisation and soft-tissue release",
          "Chiropractic adjustment, where it is suitable",
          "Dry needling for tight, painful muscle knots",
          "Electrotherapy: TENS, therapeutic ultrasound and shockwave",
          "Kinesio taping for support",
          "Posture, ergonomics and activity advice",
        ],
      },
      {
        heading: "How many sessions will I need?",
        body: [
          "It depends on the problem, how long you have had it, and how consistently you do your home exercises. Many recent problems improve noticeably within 4–8 sessions. Long-standing conditions such as frozen shoulder or chronic back pain can take longer.",
          "We will give you an estimate after your assessment and review your progress regularly.",
        ],
      },
    ],
    conditionSlugs: ["lower-back-pain", "neck-pain", "sciatica", "knee-pain", "frozen-shoulder", "arthritis", "cervical-spondylosis", "pregnancy-back-pain", "posture-scoliosis", "carpal-tunnel-syndrome", "bells-palsy"],
    doctorSlugs: ["dr-moez-khan", "dr-aniqa-aslam"],
    faqs: [
      { q: "Do I need a doctor's referral for physiotherapy?", a: "No. You can book directly with us. If you have X-rays, MRI reports or a doctor's notes, please bring them to your first visit." },
      { q: "What should I wear?", a: "Loose, comfortable clothing that lets us see and move the painful area, such as a T-shirt and trousers you can roll up." },
      { q: "How long is a session?", a: "Most sessions last about 45–60 minutes. The first visit can take a little longer because it includes a full assessment." },
      { q: "Can I see a female physiotherapist?", a: "Yes. Dr. Aniqa Aslam (DPT) is available. Choose her when you book, or mention it on WhatsApp." },
    ],
  },
  {
    slug: "chiropractic-care",
    illustration: "/images/illustrations/leg-stretch-manipulation.webp",
    name: "Chiropractic Care",
    title: "Chiropractic Care & Spinal Adjustment in Lahore",
    metaTitle: "Chiropractor in Lahore – Spinal Adjustment",
    metaDescription:
      "Chiropractic adjustment in Lahore by Dr. Moez Khan (DPT, Chiropractor UK). Safe, assessment-led treatment for back pain, neck pain and stiffness.",
    summary: "Gentle, precise spinal and joint adjustments by Dr. Moez Khan to relieve back and neck pain and stiffness.",
    icon: "bone",
    image: "/images/clinic/treatment-bed-massage-chair.jpg",
    intro: [
      "Chiropractic care uses quick, precise movements called adjustments or manipulations. They restore movement to stiff joints of the spine and limbs, and many patients feel relief in pain and stiffness straight after an adjustment.",
      "Dr. Moez Khan is a physiotherapist with a DPT and a chiropractic qualification from the UK. He combines adjustments with exercise and manual therapy, so the improvement lasts.",
    ],
    sections: [
      {
        heading: "Conditions chiropractic care can help",
        list: [
          "Lower back pain and stiffness",
          "Neck pain and tension headaches",
          "Sciatica and nerve-related leg pain, after careful screening",
          "Upper back and rib pain",
          "Postural pain from long hours at a desk",
          "Stiff joints in the shoulder, hip and ankle",
        ],
      },
      {
        heading: "Is chiropractic adjustment safe?",
        body: [
          "When it is done by a trained clinician after a proper assessment, spinal manipulation is considered safe for most people. Before adjusting anyone, we screen for conditions where it is not suitable. These include fractures, severe osteoporosis, some inflammatory or bone diseases, recent trauma, and certain blood-thinning treatment.",
          "The \"click\" you may hear is gas releasing from the joint. It is not a bone \"going back into place\". Some people feel mild soreness for a day afterwards. If an adjustment isn't right for you, we use gentler mobilisation techniques instead.",
        ],
      },
      {
        heading: "What a chiropractic session looks like",
        steps: [
          "Assessment of your spine, posture and nerve function",
          "Soft-tissue work to relax tight muscles",
          "Targeted adjustments, explained to you before they are done",
          "Exercises to keep the joint moving and the muscles supporting it",
        ],
      },
    ],
    conditionSlugs: ["lower-back-pain", "neck-pain", "sciatica", "slip-disc", "cervical-spondylosis"],
    doctorSlugs: ["dr-moez-khan"],
    faqs: [
      { q: "Does a chiropractic adjustment hurt?", a: "Usually not. Most people feel a quick stretch or pressure. Mild soreness for 24 hours afterwards is normal, like after a workout." },
      { q: "How many chiropractic sessions will I need?", a: "Some people feel better after one or two adjustments. Lasting results usually come from a short course combined with exercises. We'll suggest a plan after assessing you." },
      { q: "Can I get an adjustment if I have a slipped disc?", a: "Sometimes, but only after a careful assessment. For some disc problems we use gentler techniques and exercise instead of manipulation." },
    ],
  },
  {
    slug: "sports-injury-rehab",
    illustration: "/images/illustrations/cricket-sports-rehab.webp",
    name: "Sports Injury Rehab",
    title: "Sports Physiotherapy & Injury Rehab in Lahore",
    metaTitle: "Sports Physiotherapist in Lahore – Injury Rehab",
    metaDescription:
      "Sports injury rehab in Lahore with FIFA-certified sports physiotherapist Dr. Aniqa Aslam (DPT, MS SPT). ACL, hamstring, shoulder and ankle injuries.",
    summary: "Return-to-sport rehab by FIFA-certified sports physiotherapist Dr. Aniqa Aslam, planned around your sport.",
    icon: "trophy",
    image: "/images/clinic/rehab-room-exercise-ball.jpg",
    intro: [
      "Sports injuries need more than rest and painkillers. Coming back too early, or without rebuilding strength, is the most common reason injuries return.",
      "Dr. Aniqa Aslam is a sports physiotherapist (DPT, MS Sports Physical Therapy). She is FIFA certified and holds a Level 2 Strength & Conditioning certification. She assesses how your sport loads your body and builds a step-by-step plan to get you back to play.",
    ],
    sections: [
      {
        heading: "Injuries we treat",
        list: [
          "ACL tears and meniscus injuries, before and after surgery",
          "Hamstring, calf and groin strains",
          "Ankle sprains and recurring instability",
          "Shoulder pain in cricketers, swimmers and gym-goers",
          "Tennis elbow and golfer's elbow",
          "Runner's knee, shin splints and Achilles pain",
          "Lower back pain in athletes",
        ],
      },
      {
        heading: "How sports rehab works",
        steps: [
          "Sport-specific assessment: how the injury happened, and what your sport demands",
          "Calm the injury down: pain relief, swelling control and protected movement",
          "Rebuild strength, flexibility and control with progressive exercises",
          "Sport-specific drills for speed, agility, throwing or kicking",
          "Return-to-play testing, so you go back when you're ready rather than when it stops hurting",
          "Prevention plan: warm-up, strength and load management",
        ],
      },
      {
        heading: "Who we work with",
        body: [
          "We see cricketers, footballers, runners, gym-goers and weekend players of all levels, including school and college athletes. If you prefer to see a female physiotherapist, Dr. Aniqa is available.",
        ],
      },
    ],
    conditionSlugs: ["acl-meniscus-injury", "knee-pain", "tennis-golfers-elbow", "plantar-fasciitis", "muscle-weakness"],
    doctorSlugs: ["dr-aniqa-aslam", "dr-moez-khan"],
    faqs: [
      { q: "How soon after an injury should I see a physiotherapist?", a: "Within the first few days if you can. Early, correct management reduces swelling and stiffness and usually shortens recovery. Go to an emergency department first if you suspect a fracture or dislocation." },
      { q: "Do you provide physiotherapy after ACL surgery?", a: "Yes. We guide rehab from the first week after surgery until you return to sport, following your surgeon's protocol." },
      { q: "Can you help me prevent injuries?", a: "Yes. We screen movement and strength and give you a targeted conditioning programme for your sport." },
    ],
  },
  {
    slug: "dry-needling",
    illustration: "/images/illustrations/shoulder-treatment.webp",
    name: "Dry Needling",
    title: "Dry Needling in Lahore",
    metaTitle: "Dry Needling in Lahore – Certified Therapists",
    metaDescription:
      "Dry needling in Lahore by certified practitioners (CDNP). Fast relief for muscle knots, trigger points, neck, shoulder and back pain. Sterile single-use needles.",
    summary: "Fine, sterile needles release tight trigger points and muscle knots that keep pain going.",
    icon: "syringe",
    intro: [
      "Dry needling places very fine, sterile, single-use needles into tight bands of muscle called trigger points. Releasing them can quickly reduce pain and muscle tightness and improve movement.",
      "Both our physiotherapists are Certified Dry Needling Practitioners (CDNP). We use dry needling as part of a full treatment plan, alongside exercise and manual therapy.",
    ],
    sections: [
      {
        heading: "What dry needling can help with",
        list: [
          "Neck and shoulder tension, and tension headaches",
          "Lower back and buttock pain",
          "Tennis elbow and forearm pain",
          "Muscle strains and tightness in athletes",
          "Plantar fasciitis and calf tightness",
          "Jaw (TMJ) muscle pain",
        ],
      },
      {
        heading: "Dry needling vs acupuncture",
        body: [
          "Both use similar thin needles, but the reasoning is different. Dry needling is based on modern anatomy and targets specific painful muscle points found during the examination. Acupuncture follows traditional points and meridians. We offer both, and will suggest which suits your problem.",
        ],
      },
      {
        heading: "Safety and what to expect",
        body: [
          "You may feel a brief twitch or deep ache when the needle reaches the muscle. That is a good sign the right spot has been found. Mild soreness or small bruises can last 24–48 hours.",
          "We always use sterile, single-use needles. Dry needling is not suitable during early pregnancy or over infected skin, and we take extra care if you take blood thinners or are afraid of needles.",
        ],
      },
    ],
    conditionSlugs: ["neck-pain", "lower-back-pain", "tennis-golfers-elbow", "plantar-fasciitis", "tmj-jaw-pain"],
    doctorSlugs: ["dr-moez-khan", "dr-aniqa-aslam"],
    faqs: [
      { q: "Does dry needling hurt?", a: "The needle itself is very thin and most people barely feel it go in. When it reaches a trigger point you may feel a short twitch or ache. Soreness afterwards usually settles within two days." },
      { q: "How many dry needling sessions do I need?", a: "Many people notice a change after the first session. A typical course is 2–6 sessions as part of a wider treatment plan." },
      { q: "Are the needles reused?", a: "Never. Every needle is sterile, single-use and disposed of safely after your session." },
    ],
  },
  {
    slug: "acupuncture",
    illustration: "/images/illustrations/body-anatomy-points.webp",
    name: "Acupuncture",
    title: "Acupuncture for Pain Relief in Lahore",
    metaTitle: "Acupuncture in Lahore – Pain Relief",
    metaDescription:
      "Acupuncture for back pain, neck pain, headaches and joint pain in Lahore. Sterile single-use needles, combined with physiotherapy for lasting relief.",
    summary: "Traditional needle points used alongside physiotherapy to ease chronic pain and tension.",
    icon: "sparkles",
    intro: [
      "Acupuncture places fine needles at specific points on the body. Research supports it as one option for some types of chronic pain, such as long-standing back pain, neck pain, knee osteoarthritis and tension headaches.",
      "At A-Khan Physiotherapy, acupuncture is used together with exercise and hands-on treatment, not as a stand-alone cure.",
    ],
    sections: [
      {
        heading: "Who acupuncture may help",
        list: [
          "Chronic lower back and neck pain",
          "Knee pain from osteoarthritis",
          "Tension-type headaches",
          "Shoulder pain",
          "People who want to reduce painkiller use",
        ],
      },
      {
        heading: "What happens in a session",
        steps: [
          "We assess your condition and check that acupuncture is suitable for you",
          "Fine sterile needles are placed and left for around 15–30 minutes while you rest",
          "The needles are removed and disposed of, and we continue with your physiotherapy plan",
        ],
      },
      {
        heading: "Safety",
        body: [
          "Acupuncture is generally very safe in trained hands. Minor bruising or brief light-headedness can happen. Tell us if you are pregnant, have a bleeding disorder, take blood thinners or have a pacemaker.",
        ],
      },
    ],
    conditionSlugs: ["lower-back-pain", "neck-pain", "arthritis", "knee-pain"],
    doctorSlugs: ["dr-moez-khan", "dr-aniqa-aslam"],
    faqs: [
      { q: "Is acupuncture the same as dry needling?", a: "No. They use similar needles but different methods. Dry needling targets painful muscle trigger points, while acupuncture uses traditional points. We'll recommend the better option for you." },
      { q: "How many acupuncture sessions are usually needed?", a: "For chronic pain, a course of around 4–8 sessions is common, with progress reviewed along the way." },
    ],
  },
  {
    slug: "hijama-cupping",
    illustration: "/images/illustrations/back-therapy-table.webp",
    name: "Hijama (Cupping)",
    title: "Hijama (Cupping Therapy) in Lahore",
    metaTitle: "Hijama in Lahore – Certified Cupping Therapist",
    metaDescription:
      "Hijama (cupping therapy) in Lahore, led by certified therapist Dr. Aniqa Aslam. Hygienic, single-use equipment. Combined with physiotherapy for muscle pain.",
    summary: "Hygienic dry and wet cupping by a certified Hijama therapist, often combined with physiotherapy.",
    icon: "droplet",
    intro: [
      "Hijama, or cupping therapy, uses cups to create suction on the skin. Many patients use it for muscle tightness and general well-being, and it has a long tradition in our culture.",
      "At A-Khan Physiotherapy, our Hijama service is led by Dr. Aniqa Aslam, a certified Hijama therapist and DPT physiotherapist. It is done with strict hygiene: sterile, single-use cups and blades. Female patients can be treated by a female therapist.",
    ],
    sections: [
      {
        heading: "Dry and wet cupping",
        list: [
          "Dry cupping: suction only, often used on tight back, neck and shoulder muscles",
          "Wet cupping (Hijama): light superficial scratches before cupping, done with sterile single-use blades",
          "Cupping can be combined with physiotherapy in the same visit",
        ],
      },
      {
        heading: "Before and after Hijama",
        list: [
          "Eat a light meal 2–3 hours before, and stay hydrated",
          "Round cup marks are normal and fade within a few days to two weeks",
          "Avoid very hot showers and strenuous exercise on the day of treatment",
        ],
      },
      {
        heading: "Who should avoid Hijama",
        body: [
          "Hijama is not suitable for everyone. Tell us if you are pregnant, anaemic, diabetic with poor healing, have a bleeding disorder, take blood thinners, have skin infections, or feel unwell. We check suitability before every session.",
          "We present Hijama honestly. It can help with muscle tension and comfort, but it is not a replacement for medical treatment of serious illness.",
        ],
      },
    ],
    conditionSlugs: ["neck-pain", "lower-back-pain", "muscle-weakness"],
    doctorSlugs: ["dr-aniqa-aslam"],
    faqs: [
      { q: "Is Hijama done hygienically at your clinic?", a: "Yes. We use sterile, single-use cups and blades and dispose of them after each patient." },
      { q: "Is a female therapist available for Hijama?", a: "Yes. Dr. Aniqa Aslam, a certified Hijama therapist, treats female patients." },
      { q: "Do the cupping marks hurt?", a: "The marks look like bruises but are usually painless. They fade within a few days to two weeks." },
    ],
  },
  {
    slug: "stroke-neuro-rehab",
    illustration: "/images/illustrations/stroke-walking-support.webp",
    name: "Stroke & Neuro Rehab",
    title: "Stroke & Neurological Rehabilitation in Lahore",
    metaTitle: "Stroke Rehabilitation in Lahore – Physiotherapy",
    metaDescription:
      "Stroke, paralysis and spinal cord injury physiotherapy in Lahore. Improve walking, balance and arm function. Clinic and home visits available.",
    summary: "Rehab after stroke, paralysis or spinal cord injury to rebuild walking, balance and arm function.",
    icon: "brain",
    image: "/images/clinic/shoulder-wheel-pulley-exercise.jpg",
    intro: [
      "After a stroke or nerve injury, the brain and body can relearn movement through repeated, well-guided practice. Starting physiotherapy early, and continuing consistently, gives the best chance of regaining independence.",
      "We treat patients at the clinic, and at home when travel is difficult.",
    ],
    sections: [
      {
        heading: "Conditions we treat",
        list: [
          "Stroke (paralysis or weakness on one side)",
          "Spinal cord injury",
          "Bell's palsy (facial weakness)",
          "Parkinson's disease",
          "Nerve injuries and neuropathy",
          "General muscle weakness after long illness or bed rest",
        ],
      },
      {
        heading: "What neuro rehab works on",
        list: [
          "Sitting balance, standing and safe transfers (bed to chair, chair to toilet)",
          "Walking practice, with or without walking aids",
          "Arm and hand function for daily tasks",
          "Reducing stiffness (spasticity) and preventing contractures",
          "Fall prevention and home safety advice",
          "Training family members to help safely with exercises",
        ],
      },
      {
        heading: "How long does stroke recovery take?",
        body: [
          "Recovery is different for everyone. The fastest gains usually happen in the first 3–6 months, but improvement can continue for much longer with regular practice. We set realistic goals with the patient and family and review them often.",
        ],
      },
    ],
    conditionSlugs: ["muscle-weakness", "bells-palsy"],
    doctorSlugs: ["dr-moez-khan", "dr-aniqa-aslam"],
    faqs: [
      { q: "When should physiotherapy start after a stroke?", a: "As soon as the treating doctor says the patient is medically stable, often within days. Early rehab helps prevent stiffness and complications." },
      { q: "Do you offer stroke physiotherapy at home?", a: "Yes. Home visits are available for patients who find it difficult to travel. Message us on WhatsApp to arrange one." },
      { q: "Can old stroke patients still improve?", a: "Often, yes. Even years after a stroke, focused practice can improve strength, balance and daily function, though progress is usually slower." },
    ],
  },
  {
    slug: "post-surgery-rehab",
    illustration: "/images/illustrations/injury-crutches-recovery.webp",
    name: "Pre & Post-Op Physio",
    title: "Pre & Post-Operative Physiotherapy in Lahore",
    metaTitle: "Post-Surgery Physiotherapy in Lahore",
    metaDescription:
      "Physiotherapy before and after surgery in Lahore: knee replacement, ACL reconstruction, fractures, spine and shoulder surgery. Clinic and home visits.",
    summary: "Structured rehab before and after knee, hip, spine, shoulder and fracture surgery.",
    icon: "stethoscope",
    image: "/images/clinic/rehab-room-treatment-table.jpg",
    intro: [
      "Surgery repairs the structure. Physiotherapy restores the function. A guided rehab plan reduces stiffness, rebuilds strength and helps you return to daily life safely.",
      "\"Prehab\" before surgery, building strength and learning your exercises in advance, can also make recovery smoother.",
    ],
    sections: [
      {
        heading: "Surgeries we provide rehab for",
        list: [
          "Total knee and hip replacement",
          "ACL reconstruction and meniscus repair",
          "Fracture fixation (plates, rods, screws) and plaster removal",
          "Spine surgery, such as discectomy or fixation",
          "Shoulder surgery, such as rotator cuff repair",
          "Tendon repairs",
        ],
      },
      {
        heading: "How post-op rehab works",
        steps: [
          "We follow your surgeon's protocol and precautions",
          "Early phase: pain and swelling control, safe movement and walking practice",
          "Middle phase: restore range of motion and rebuild strength",
          "Final phase: return to work, sport or full daily activity",
        ],
      },
    ],
    conditionSlugs: ["knee-pain", "acl-meniscus-injury", "arthritis"],
    doctorSlugs: ["dr-moez-khan", "dr-aniqa-aslam"],
    faqs: [
      { q: "How soon after surgery should physiotherapy start?", a: "Often within the first days or weeks, depending on the operation and your surgeon's advice. Bring your discharge notes to your first visit." },
      { q: "Can post-operative physiotherapy be done at home?", a: "Yes. For the first weeks after major surgery, home visits are often easier. Ask us on WhatsApp." },
    ],
  },
  {
    slug: "manual-therapy",
    illustration: "/images/illustrations/knee-manual-therapy.webp",
    name: "Manual Therapy",
    title: "Orthopedic Manual Therapy in Lahore",
    metaTitle: "Manual Therapy in Lahore – Hands-on Treatment",
    metaDescription:
      "Hands-on orthopedic manual therapy (COMT) in Lahore for joint stiffness, back, neck and shoulder pain. Mobilisation and soft-tissue release.",
    summary: "Skilled hands-on mobilisation and soft-tissue release by Certified Orthopedic Manual Therapists.",
    icon: "hand",
    intro: [
      "Manual therapy is skilled, hands-on treatment of joints, muscles and nerves. It can reduce pain and stiffness quickly, which makes it easier to do the exercises that keep you better.",
      "Both our physiotherapists are Certified Orthopedic Manual Therapists (COMT).",
    ],
    sections: [
      {
        heading: "Techniques we use",
        list: [
          "Joint mobilisation: gentle, graded movements to free stiff joints",
          "Soft-tissue and myofascial release for tight muscles",
          "Muscle energy techniques",
          "Nerve mobilisation for nerve-related pain",
          "Spinal manipulation (chiropractic adjustment) where suitable",
        ],
      },
      {
        heading: "Who it helps",
        list: [
          "Stiff, painful back or neck",
          "Frozen shoulder and other shoulder stiffness",
          "Joint stiffness after injury, plaster or surgery",
          "Headaches that come from the neck",
        ],
      },
    ],
    conditionSlugs: ["frozen-shoulder", "neck-pain", "lower-back-pain", "knee-pain", "cervical-spondylosis", "tmj-jaw-pain", "pregnancy-back-pain"],
    doctorSlugs: ["dr-moez-khan", "dr-aniqa-aslam"],
    faqs: [
      { q: "Is manual therapy just a massage?", a: "No. Manual therapy targets specific joints and tissues found during the assessment, and it is always combined with exercise." },
    ],
  },
  {
    slug: "pediatric-physiotherapy",
    illustration: "/images/illustrations/child-assessment.webp",
    name: "Child Physiotherapy",
    title: "Child (Pediatric) Physiotherapy in Lahore",
    metaTitle: "Child Physiotherapy in Lahore – Pediatric Physio",
    metaDescription:
      "Gentle physiotherapy for children in Lahore: developmental delay, cerebral palsy, torticollis, sports injuries and posture problems.",
    summary: "Gentle, play-based physiotherapy for children's development, posture and injuries.",
    icon: "baby",
    intro: [
      "Children aren't small adults. Their bodies are still growing, so treatment needs to be gentle, playful and centred on the family.",
      "We help children reach movement milestones and recover from injuries, and we show parents how to continue the exercises at home.",
    ],
    sections: [
      {
        heading: "Conditions we see in children",
        list: [
          "Delayed sitting, crawling or walking",
          "Cerebral palsy",
          "Torticollis (tight neck muscles in babies)",
          "Toe-walking and flat-foot concerns",
          "Posture problems and back pain in school children",
          "Sports injuries in teenagers",
          "Recovery after fractures",
        ],
      },
      {
        heading: "How sessions work",
        body: [
          "Sessions are built around play and achievable goals, and a parent stays with the child throughout. We give you simple home activities, because daily practice at home matters more than any single session.",
        ],
      },
    ],
    conditionSlugs: ["muscle-weakness", "posture-scoliosis"],
    doctorSlugs: ["dr-moez-khan", "dr-aniqa-aslam"],
    faqs: [
      { q: "From what age can a child have physiotherapy?", a: "From infancy. Babies with torticollis or delayed milestones often benefit from starting early." },
      { q: "Can a parent stay during the session?", a: "Yes. We encourage it, so you can learn the exercises to continue at home." },
    ],
  },
  {
    slug: "geriatric-physiotherapy",
    illustration: "/images/illustrations/elderly-band-exercise.webp",
    name: "Elderly Care Physio",
    title: "Physiotherapy for Older Adults in Lahore",
    metaTitle: "Elderly Physiotherapy in Lahore – Home Visits",
    metaDescription:
      "Physiotherapy for elderly parents in Lahore: balance, fall prevention, arthritis, weakness and post-fracture rehab. Home visits available.",
    summary: "Safe exercise for balance, strength and independence, at the clinic or at home.",
    icon: "heart",
    intro: [
      "Staying strong and steady is the key to independence in later life. Gentle, well-planned exercise can reduce pain, improve balance and lower the risk of falls.",
      "For elderly parents who find travel difficult, we offer physiotherapy home visits.",
    ],
    sections: [
      {
        heading: "How we help older adults",
        list: [
          "Balance training and fall prevention",
          "Knee and hip arthritis pain",
          "Weakness after illness, hospital stay or long bed rest",
          "Recovery after a hip fracture or joint replacement",
          "Parkinson's disease and stroke",
          "Back pain and stiffness",
          "Advice on walking aids and home safety",
        ],
      },
      {
        heading: "Our approach",
        body: [
          "We go at the patient's pace, explain everything clearly, and involve family members, so exercises continue safely between visits.",
        ],
      },
    ],
    conditionSlugs: ["arthritis", "knee-pain", "muscle-weakness", "lower-back-pain"],
    doctorSlugs: ["dr-moez-khan", "dr-aniqa-aslam"],
    faqs: [
      { q: "Do you provide physiotherapy at home for elderly patients?", a: "Yes. Home visits are available. Message us on WhatsApp with the patient's condition and location." },
      { q: "Is exercise safe for someone with arthritis?", a: "Yes, when it's the right type and amount. Strengthening and gentle movement are among the most effective treatments for arthritis pain." },
    ],
  },
  {
    slug: "kinesio-taping",
    illustration: "/images/illustrations/knee-brace-post-surgery.webp",
    name: "Kinesio Taping",
    title: "Kinesio Taping in Lahore",
    metaTitle: "Kinesio Taping in Lahore – Sports & Rehab",
    metaDescription:
      "Kinesio taping in Lahore for sports injuries, knee, shoulder and back support. Applied by DPT physiotherapists as part of your rehab plan.",
    summary: "Elastic therapeutic tape to support injured areas and help you move comfortably.",
    icon: "tape",
    intro: [
      "Kinesio tape is a stretchy cotton tape applied to the skin. It can give light support, help you feel more confident moving an injured area, and reduce discomfort during activity.",
      "We use taping as a helpful extra alongside exercise and treatment, not as a cure on its own.",
    ],
    sections: [
      {
        heading: "Common uses",
        list: [
          "Knee pain and kneecap tracking problems",
          "Shoulder pain and posture support",
          "Ankle sprains when returning to sport",
          "Lower back support",
          "Swelling management after injury",
        ],
      },
      {
        heading: "What to expect",
        body: [
          "Tape usually stays on for 2–4 days, and you can shower with it. Remove it if your skin itches or becomes red. We will show you how to take it off gently.",
        ],
      },
    ],
    conditionSlugs: ["knee-pain", "acl-meniscus-injury", "lower-back-pain", "pregnancy-back-pain", "carpal-tunnel-syndrome"],
    doctorSlugs: ["dr-aniqa-aslam", "dr-moez-khan"],
    faqs: [
      { q: "Can I play sport with kinesio tape on?", a: "Yes. Kinesio tape is designed to move with you, and many athletes play with it." },
    ],
  },
  {
    slug: "electrotherapy",
    illustration: "/images/illustrations/handheld-therapy-device.webp",
    name: "Electrotherapy",
    title: "Electrotherapy: TENS, Ultrasound & Shockwave in Lahore",
    metaTitle: "Electrotherapy in Lahore – TENS, Shockwave",
    metaDescription:
      "TENS, therapeutic ultrasound and shockwave therapy in Lahore, used with exercise for pain relief, tendon problems and plantar fasciitis.",
    summary: "TENS, ultrasound and shockwave machines used alongside exercise for pain relief and tendon healing.",
    icon: "zap",
    intro: [
      "Electrotherapy machines can ease pain and support healing, especially for stubborn tendon problems. We use them to support active treatment, never as a replacement for it. Lying under a machine on its own rarely fixes a problem.",
    ],
    sections: [
      {
        heading: "Machines we use",
        list: [
          "TENS: gentle electrical pulses that block pain signals",
          "Therapeutic ultrasound: deep heating and soft-tissue treatment",
          "Shockwave therapy: sound waves for long-standing tendon pain, such as plantar fasciitis, tennis elbow and Achilles problems",
        ],
      },
      {
        heading: "Who should avoid electrotherapy",
        body: [
          "Tell us if you have a pacemaker, are pregnant, have cancer, a metal implant in the area, or reduced skin sensation. Some machines are not suitable in these cases.",
        ],
      },
    ],
    conditionSlugs: ["plantar-fasciitis", "tennis-golfers-elbow", "lower-back-pain", "knee-pain", "cervical-spondylosis", "carpal-tunnel-syndrome"],
    doctorSlugs: ["dr-moez-khan", "dr-aniqa-aslam"],
    faqs: [
      { q: "Is shockwave therapy painful?", a: "It can be uncomfortable for a few minutes during treatment. We adjust the intensity to what you can tolerate. Sessions are short, usually 5–10 minutes." },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
