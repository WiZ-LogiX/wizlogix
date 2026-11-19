/**
 * ============================================================
 * CASE STUDIES REGISTRY — English + Arabic (same slugs)
 * ============================================================
 * ✏️  EDIT THIS FILE to update titles, clients, metrics and summaries.
 *      1. Edit the entries below (title, client, metrics, summary)
 *      2. Replace the matching file in `case-studies/<slug>.mdx`
 *         (English) or `case-studies/ar/<slug>.mdx` (Arabic)
 *      3. Add the matching import + branch in `case-study-bodies.tsx`
 * No component code changes needed. Keep `slug` in sync across all three.
 * ============================================================
 */

import { defaultLocale, type Locale } from "@/lib/i18n";

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  sector: string;
  year: string;
  services: string[];
  summary: string;
  metrics: { value: string; label: string }[];
  /** Show on the home page Featured Work strip */
  featured: boolean;
};

const en: CaseStudy[] = [
  {
    slug: "planum-erp",
    title: "Planum — Unified Operational Intelligence & ERP Platform",
    client: "Planum",
    sector: "Industrial & Distribution",
    year: "2026",
    services: ["AI Systems & Custom Software", "Data & Workflow Automation"],
    summary:
      "A React 19 + TypeScript ERP running on Cloudflare Workers with a PostgreSQL/Drizzle core — dynamic costing, Arabic and English PDF quotations in 60 seconds, production workflows and live inventory in one system.",
    metrics: [
      { value: "60 Sec", label: "Quotation turnaround" },
      { value: "100%", label: "Costing automated" },
      { value: "34 Tables", label: "Per-client data schema" },
    ],
    featured: true,
  },
  {
    slug: "ai-lead-growth-engine",
    title: "Full-Funnel Meta Ads & 15-Second AI Lead Qualifier",
    client: "Wiz Logix Growth Engine",
    sector: "Paid Media & Lead Generation",
    year: "2026",
    services: ["Marketing & Growth Engineering", "Data & Workflow Automation"],
    summary:
      "A Meta Ads funnel, conversion landing page and n8n + Gemini AI WhatsApp qualifier — every lead answered and scored in about 15 seconds, with a live ROAS dashboard behind it.",
    metrics: [
      { value: "15 Sec", label: "Lead qualification" },
      { value: "< 20 Sec", label: "First response time" },
      { value: "Live", label: "ROAS dashboard" },
    ],
    featured: true,
  },
  {
    slug: "ops-bi-command-center",
    title: "Enterprise Operations & Workforce BI Command Center",
    client: "Enterprise Operations Group",
    sector: "Workforce Management",
    year: "2025",
    services: ["Data & Workflow Automation", "AI Systems & Custom Software"],
    summary:
      "An automated analytics engine tracking 15,600+ interval records across 325+ staff — surfacing adherence, shrinkage and margin KPIs continuously instead of in monthly spreadsheets.",
    metrics: [
      { value: "15,600+", label: "Interval records tracked" },
      { value: "325+", label: "Staff measured" },
      { value: "0 Hours", label: "Manual report assembly" },
    ],
    featured: true,
  },
];

const ar: CaseStudy[] = [
  {
    slug: "planum-erp",
    title: "Planum — منصة الذكاء التشغيلي ونظام ERP متكامل",
    client: "Planum",
    sector: "أنظمة مخصصة و ERP",
    year: "2026",
    services: ["أنظمة الذكاء الاصطناعي والبرمجيات", "أتمتة البيانات وسير العمل"],
    summary:
      "نظام سحابي متكامل لشركات التصنيع والمطابخ والتشطيبات يحسب تكلفة الخامات والإكسسوارات تلقائياً، ويصدر عروض أسعار PDF باللغتين العربية والإنجليزية في 60 ثانية، ويحول الطلبات المعتمدة مباشرةً لأوامر تشغيل وخصم مخزني لحظي.",
    metrics: [
      { value: "60 ثانية", label: "إصدار عرض السعر" },
      { value: "100%", label: "دقة التسعير والهامش" },
      { value: "34 جدولاً", label: "بنية بيانات معزولة لكل عميل" },
    ],
    featured: true,
  },
  {
    slug: "ai-lead-growth-engine",
    title: "محرك النمو عبر Meta Ads ومؤهل العملاء بالذكاء الاصطناعي",
    client: "محرك نمو Wiz Logix",
    sector: "هندسة النمو والذكاء الاصطناعي",
    year: "2026",
    services: ["هندسة التسويق والنمو", "أتمتة البيانات وسير العمل"],
    summary:
      "منظومة استحواذ وتحويل متكاملة تجمع بين حملات Meta Ads المباشرة وصفحات الهبوط ووكيل واتساب ذكي يرد في أقل من 20 ثانية، يؤهل العملاء، ويحجز المواعيد مع لوحة تتبع لحظية لعائد الإعلانات.",
    metrics: [
      { value: "< 20 ثانية", label: "سرعة الاستجابة" },
      { value: "24/7", label: "تأهيل تلقائي ثنائي اللغة" },
      { value: "تتبع حي", label: "قياس عائد الإعلانات ROAS" },
    ],
    featured: true,
  },
  {
    slug: "ops-bi-command-center",
    title: "مركز قيادة العمليات وتحليلات الأداء المؤسسي (BI)",
    client: "مجموعة العمليات المؤسسية",
    sector: "أتمتة البيانات و BI",
    year: "2025",
    services: ["أتمتة البيانات وسير العمل", "أنظمة الذكاء الاصطناعي والبرمجيات"],
    summary:
      "محرك تحليلات وتقارير آلي يعالج أكثر من 15,600 سجل فترة تشغيلية لـ 325+ موظفاً لمتابعة الالتزام بالجداول، نسب الانكماش، ومؤشرات الأداء والربحية لحظياً دون تجميع يدوي.",
    metrics: [
      { value: "15,600+", label: "سجل تشغيلي محلل" },
      { value: "325+", label: "موظف تحت المتابعة" },
      { value: "0 ساعات", label: "تجميع يدوي للتقارير" },
    ],
    featured: true,
  },
];

/** Locale registry — identical slugs, localized copy. */
const byLocale: Record<Locale, CaseStudy[]> = { en, ar };

export function caseStudiesFor(locale: Locale): CaseStudy[] {
  return byLocale[locale] ?? byLocale[defaultLocale];
}

/** All slugs (same in both locales) — used by sitemap + static params. */
export const caseStudySlugs: readonly string[] = en.map((c) => c.slug);

export function getCaseStudy(
  slug: string,
  locale: Locale = defaultLocale,
): CaseStudy | undefined {
  return caseStudiesFor(locale).find((c) => c.slug === slug);
}

export function featuredCaseStudies(locale: Locale = defaultLocale): CaseStudy[] {
  return caseStudiesFor(locale).filter((c) => c.featured);
}