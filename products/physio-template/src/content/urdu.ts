import type { Faq } from "./types";
import { CLINIC } from "./clinic";

// Urdu and Roman-Urdu answers for the /urdu page.
// Many patients in Lahore search in Roman Urdu ("kamar dard ka ilaj", "lady physiotherapist Lahore")
// or Urdu script. Keep facts identical to clinic.ts and the English FAQ.

export const ROMAN_URDU_FAQS: Faq[] = [
  {
    q: "A-Khan Physiotherapy clinic kahan hai?",
    a: `Hamara clinic ${CLINIC.address.full} mein hai. Contact page par "Get directions" dabayen, Google Maps par rasta khul jayega.`,
  },
  {
    q: "Clinic ke timings kya hain?",
    a: "Peer se Hafta (Monday se Saturday) sham 4 baje se raat 10 baje tak. Itwar (Sunday) ko clinic band hota hai.",
  },
  {
    q: "Appointment kaise book karein?",
    a: `Website ke booking form se, WhatsApp ${CLINIC.whatsapp.display} par message kar ke, ya ${CLINIC.phone.display} par call kar ke. Har booking ki tasdeeq WhatsApp par ki jati hai.`,
  },
  {
    q: "Kya lady doctor (female physiotherapist) mojood hain?",
    a: "Ji haan. Dr. Aniqa Aslam (DPT, MS Sports Physical Therapy) female physiotherapist hain. Booking form mein unka naam chunein ya WhatsApp par batayen.",
  },
  {
    q: "Kya ghar par physiotherapy (home visit) ki sahulat hai?",
    a: "Ji haan. Buzurg mareezon, falij (stroke) aur operation ke baad ke mareezon ke liye hamare physiotherapist ghar aa kar ilaj karte hain. WhatsApp par mareez ki halat aur apna ilaqa batayen.",
  },
  {
    q: "Kamar dard ka ilaj kaise hota hai?",
    a: "Pehle mukammal muaina kar ke dard ki asal wajah maloom ki jati hai. Phir zaroorat ke mutabiq manual therapy, chiropractic adjustment, dry needling aur exercises karwai jati hain, aur ghar ke liye exercises di jati hain taake dard dobara na ho.",
  },
  {
    q: "Kya irq-un-nisa (sciatica) mein physiotherapy faida deti hai?",
    a: "Ji haan. Aksar mareezon ko bina operation ke physiotherapy aur sahi exercises se aaram mil jata hai. Agar tang mein kamzori barh rahi ho, ya peshab ya pakhane par control kam ho jaye, to foran hospital jayen.",
  },
  {
    q: "Kya mohra khisakne (slip disc) ka ilaj bina operation ke mumkin hai?",
    a: "Zyada tar mareezon mein haan. Slip disc ke aksar mareez physiotherapy, exercises aur rozmarra ki aadaton mein tabdeeli se behtar ho jate hain. Operation sirf chand khaas suraton mein zaroori hota hai.",
  },
  {
    q: "Kandhe ka jam jana (frozen shoulder) kitne din mein theek hota hai?",
    a: "Frozen shoulder theek hone mein kuch maheene lag sakte hain. Baqaida physiotherapy aur ghar par exercises se aksar mareezon ki harkat 10 se 20 sessions mein kafi behtar ho jati hai. Diabetes ke mareezon mein zyada waqt lag sakta hai.",
  },
  {
    q: "Ghutnon ke dard mein kya karein?",
    a: "Ghutnon ke dard mein mukammal aaram ke bajaye halki harkat aur pattho ko mazboot karne wali exercises sab se zyada faida deti hain. Physiotherapy se dard kam hota hai aur chalna, seerhiyan charhna aur namaz parhna asaan hota hai.",
  },
  {
    q: "Laqwa (Bell's palsy) mein physiotherapy kab shuru karein?",
    a: "Laqwa hone par pehle 72 ghante ke andar doctor ko zaroor dikhayen, kyunke shuru mein di gayi dawai sab se zyada asar karti hai aur falij ko rule out karna zaroori hai. Is ke baad chehre ki exercises aur aankh ki hifazat ke liye physiotherapy shuru ki ja sakti hai.",
  },
  {
    q: "Kitne sessions lagenge?",
    a: "Ye marz par munhasir hai. Naye masail aksar 4 se 8 sessions mein behtar ho jate hain, jab ke purane masail mein zyada waqt lag sakta hai. Pehle muaine ke baad aap ko andaza bata diya jata hai.",
  },
  {
    q: "Fees kitni hai?",
    a: "Fees ilaj ki qism aur clinic ya ghar ke visit par munhasir hai. Mojooda fees janne ke liye WhatsApp par message karein, hum foran bata dete hain.",
  },
  {
    q: "Kya haddi bithana (chiropractic adjustment) mehfooz hai?",
    a: "Zyada tar logon ke liye haan, jab ye mukammal muaine ke baad tarbiyat yafta mahir kare. Jin mareezon ke liye ye munasib nahi, un ke liye naram techniques istemal ki jati hain.",
  },
  {
    q: "Kya Hijama ki sahulat hai?",
    a: "Ji haan. Hijama Dr. Aniqa Aslam karti hain, jo certified Hijama therapist hain. Sirf sterile, ek dafa istemal hone wala saman istemal hota hai, aur khawateen ka ilaj khatoon therapist karti hain.",
  },
  {
    q: "Pehli visit par kya saath layein?",
    a: "Apni X-ray, MRI ya operation ki reports, dawaiyon ki list, aur khule, aaramdeh kapre saath layein. Doctor ke referral ki zaroorat nahi.",
  },
];

// Urdu script. Rendered right-to-left with lang="ur".
export const URDU_FAQS: Faq[] = [
  {
    q: "اے خان فزیوتھراپی کلینک کہاں ہے؟",
    a: "ہمارا کلینک مکان نمبر 14، مہر فیاض کالونی، بی بی بلاک، فتح گڑھ، لاہور میں ہے۔ راستہ معلوم کرنے کے لیے رابطہ والے صفحے پر \"Get directions\" کا بٹن دبائیں۔",
  },
  {
    q: "کلینک کے اوقات کیا ہیں؟",
    a: "پیر سے ہفتہ، شام 4 بجے سے رات 10 بجے تک۔ اتوار کو کلینک بند ہوتا ہے۔",
  },
  {
    q: "اپائنٹمنٹ کیسے بک کریں؟",
    a: `ویب سائٹ کے بکنگ فارم سے، واٹس ایپ ${CLINIC.whatsapp.display} پر پیغام بھیج کر، یا ${CLINIC.phone.display} پر کال کر کے۔ ہر بکنگ کی تصدیق واٹس ایپ پر کی جاتی ہے۔`,
  },
  {
    q: "کیا لیڈی ڈاکٹر موجود ہیں؟",
    a: "جی ہاں۔ ڈاکٹر عنیقہ اسلم (DPT، ایم ایس اسپورٹس فزیکل تھراپی) خاتون فزیوتھراپسٹ ہیں۔",
  },
  {
    q: "کیا گھر پر فزیوتھراپی کی سہولت ہے؟",
    a: "جی ہاں۔ بزرگ مریضوں، فالج اور آپریشن کے بعد کے مریضوں کے لیے ہمارے فزیوتھراپسٹ گھر آ کر علاج کرتے ہیں۔ مریض کی حالت اور اپنا علاقہ واٹس ایپ پر بتائیں۔",
  },
  {
    q: "کمر درد کا علاج کیسے ہوتا ہے؟",
    a: "پہلے مکمل معائنہ کر کے درد کی اصل وجہ معلوم کی جاتی ہے۔ پھر ضرورت کے مطابق مینول تھراپی، کائروپریکٹک ایڈجسٹمنٹ، ڈرائی نیڈلنگ اور ورزشیں کروائی جاتی ہیں تاکہ درد دوبارہ نہ ہو۔",
  },
  {
    q: "کتنے سیشن درکار ہوں گے؟",
    a: "یہ مرض پر منحصر ہے۔ نئی تکالیف اکثر 4 سے 8 سیشن میں بہتر ہو جاتی ہیں، جبکہ پرانی تکالیف جیسے فروزن شولڈر میں زیادہ وقت لگ سکتا ہے۔ پہلے معائنے کے بعد آپ کو اندازہ بتا دیا جاتا ہے۔",
  },
  {
    q: "فیس کتنی ہے؟",
    a: "فیس علاج کی قسم اور کلینک یا گھر کے وزٹ پر منحصر ہے۔ موجودہ فیس جاننے کے لیے واٹس ایپ پر پیغام بھیجیں۔",
  },
  {
    q: "کیا ڈاکٹر کے ریفرل کی ضرورت ہے؟",
    a: "نہیں، آپ براہِ راست بکنگ کر سکتے ہیں۔ اپنی ایکسرے اور ایم آر آئی رپورٹس ساتھ لائیں۔",
  },
];
