import { type Locale } from "@/i18n/config";

type Local = Record<Locale, string>;

export type Pillar = {
  id: string;
  index: string;
  name: Local;
  signal: Local;
  body: Local;
  probes: Local[];
};

export const pillars: Pillar[] = [
  {
    id: "revenue-health",
    index: "01",
    name: { en: "Revenue Health", ar: "صحة الإيرادات" },
    signal: { en: "PIPELINE", ar: "خط الأنابيب" },
    body: {
      en: "Stalled handoffs, missed follow-ups, and the silent delay between intent and contact.",
      ar: "تسليمات متعطلة، ومتابعات فائتة، والتأخير الصامت بين النية والتواصل.",
    },
    probes: [
      {
        en: "Where does a qualified lead wait, and for how long?",
        ar: "أين ينتظر العميل المؤهل، ولكم من الوقت؟",
      },
      {
        en: "What percentage of quotes leave within 24 hours?",
        ar: "ما نسبة عروض الأسعار التي تُرسل خلال 24 ساعة؟",
      },
    ],
  },
  {
    id: "pricing-power",
    index: "02",
    name: { en: "Pricing Power", ar: "قدرة التسعير" },
    signal: { en: "MARGIN", ar: "الهامش" },
    body: {
      en: "Ad spend that is not tied to close rate or sales cycle, and prices built on guesswork rather than unit economics.",
      ar: "إنفاق إعلاني غير مربوط بمعدل الإغلاق أو دورة البيع، وعروض أسعار تُبنى على التقدير لا على هامش الوحدة.",
    },
    probes: [
      {
        en: "What is your margin after ad spend, per closed deal?",
        ar: "ما هامشك بعد الإنفاق الإعلاني لكل صفقة مغلقة؟",
      },
      {
        en: "Which price changes were tested last quarter?",
        ar: "أي تغييرات في السعر جُرّبت الربع الماضي؟",
      },
    ],
  },
  {
    id: "operations",
    index: "03",
    name: { en: "Operations & Margin Flow", ar: "سير العمليات وحماية الهامش" },
    signal: { en: "THROUGHPUT", ar: "التدفق" },
    body: {
      en: "Eliminating spreadsheet handoffs, manual quoting errors, and the rework that eats margin on every order.",
      ar: "إلغاء التسليمات عبر جداول إكسل، وأخطاء عروض الأسعار اليدوية، وإعادة العمل التي تلتهم الهامش في كل طلبية.",
    },
    probes: [
      {
        en: "How many handoffs does one order cross?",
        ar: "كم تسليمة تمر بها الطلبية الواحدة؟",
      },
      {
        en: "What is the rework rate per 100 orders?",
        ar: "ما معدل إعادة العمل لكل 100 طلبية؟",
      },
    ],
  },
  {
    id: "intelligence-readiness",
    index: "04",
    name: { en: "Intelligence Readiness", ar: "جاهزية الذكاء" },
    signal: { en: "DATA", ar: "البيانات" },
    body: {
      en: "A decision layer that cannot be trusted: stale dashboards, conflicting numbers, and decisions still made on gut feel.",
      ar: "طبقة قرار لا يمكن الثقة بها: لوحات قديمة، وأرقام متعارضة بين الأقسام، وقرارات تُتخذ حتى الآن بالحدس.",
    },
    probes: [
      {
        en: "Which number do two departments report differently?",
        ar: "أي رقم يُبلّغ عنه قسمان بشكل مختلف؟",
      },
      { en: "What is still decided on gut feel?", ar: "ما القرار الذي يُتخذ حتى الآن بالحدس؟" },
    ],
  },
];
