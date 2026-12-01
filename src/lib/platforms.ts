import { type Locale } from "@/i18n/config";

export type Local = Record<Locale, string>;

export type Platform = {
  id: string;
  index: string;
  name: string;
  desc: Local;
  status: "live" | "building";
  specs: Local[];
  tab: Local;
};

export const platforms: Platform[] = [
  {
    id: "syntra",
    index: "01",
    name: "SYNTRA",
    desc: { en: "acquisition & margin", ar: "الاكتساب والهامش" },
    status: "live",
    tab: { en: "01 // SYNTRA — acquisition & margin", ar: "01 // سينترا — الاكتساب والهامش" },
    specs: [
      {
        en: "Acquisition intelligence & lead scoring",
        ar: "استخبارات الاكتساب وتقييم العملاء",
      },
      { en: "Founders & growth leads", ar: "المؤسسون وقادة النمو" },
      {
        en: "Scores every inbound lead 0–100 before sales touches it",
        ar: "تقييم كل عميل وارد من 0 إلى 100 قبل أن يلمسه البيع",
      },
      {
        en: "Intent and fit scoring with a kill-switch",
        ar: "تقييم النية والملاءمة مع مفتاح إيقاف",
      },
      { en: "WhatsApp, forms, CRM webhooks", ar: "واتساب والنماذج ووصلات CRM" },
      { en: "LIVE", ar: "مباشر" },
    ],
  },
  {
    id: "planum",
    index: "02",
    name: "PLANUM",
    desc: { en: "distribution & throughput", ar: "التوزيع ومعدل التنفيذ" },
    status: "live",
    tab: {
      en: "02 // PLANUM — distribution & throughput",
      ar: "02 // بلانُم — التوزيع ومعدل التنفيذ",
    },
    specs: [
      {
        en: "Distribution operations & quote control",
        ar: "عمليات التوزيع والتحكم في عروض الأسعار",
      },
      { en: "Ops managers & sales engineers", ar: "مديرو التشغيل ومهندسو البيع" },
      {
        en: "One canonical quote lane, from enquiry to delivery",
        ar: "مسار واحد معتمد للعرض من الاستفسار إلى التسليم",
      },
      {
        en: "Pricing guardrails & margin alerts",
        ar: "ضوابط التسعير وتنبيهات الهامش",
      },
      { en: "ERP, inventory, pricing sheets", ar: "ERP والمخزون وجداول التسعير" },
      { en: "LIVE", ar: "مباشر" },
    ],
  },
  {
    id: "platform-03",
    index: "03",
    name: "PLATFORM 03",
    desc: { en: "operating intelligence", ar: "الذكاء التشغيلي" },
    status: "building",
    tab: {
      en: "03 // PLATFORM 03 — operating intelligence",
      ar: "03 // المنصة 03 — الذكاء التشغيلي",
    },
    specs: [
      { en: "Operating intelligence layer", ar: "طبقة الذكاء التشغيلي" },
      { en: "Owners & department heads", ar: "المالك ورؤساء الأقسام" },
      {
        en: "One weekly view of constraints, margin and throughput",
        ar: "رؤية أسبوعية واحدة للقيود والهامش ومعدل التنفيذ",
      },
      {
        en: "Anomaly detection & decision briefs",
        ar: "كشف الشذوذ وملخصات القرار",
      },
      {
        en: "Existing dashboards, sheets, WhatsApp",
        ar: "اللوحات الحالية والجداول وواتساب",
      },
      { en: "IN BUILD", ar: "تحت الإنشاء" },
    ],
  },
];
