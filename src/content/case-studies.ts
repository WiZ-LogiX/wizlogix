/**
 * ============================================================
 * CASE STUDIES REGISTRY
 * ============================================================
 * ✏️  EDIT THIS FILE to update titles, clients, metrics and summaries.
 *      1. Edit the entries below (title, client, metrics, summary)
 *      2. Replace the matching file in `case-studies/<slug>.mdx`
 *         with the long-form story (Challenge → Approach → Outcome)
 *      3. Add the matching import + branch in `case-study-bodies.tsx`
 * No component code changes needed. Keep `slug` in sync across all three.
 * ============================================================
 */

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

export const caseStudies: CaseStudy[] = [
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
      { value: "24/7", label: "Live inventory visibility" },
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
      { value: "3 KPIs", label: "Adherence, shrinkage, margin" },
    ],
    featured: true,
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function featuredCaseStudies(): CaseStudy[] {
  return caseStudies.filter((c) => c.featured);
}
