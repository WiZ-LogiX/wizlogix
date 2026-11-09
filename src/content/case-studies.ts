/**
 * ============================================================
 * CASE STUDIES REGISTRY
 * ============================================================
 * ⚠️  PLACEHOLDER PROJECTS — these are illustrative samples.
 * ✏️  Replace with your real engagements when ready:
 *      1. Edit the entries below (title, client, metrics, summary)
 *      2. Replace the matching file in `case-studies/<slug>.mdx`
 *      with your long-form story (Challenge → Approach → Outcome)
 * No code changes needed. Keep `slug` in sync between the two.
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
    slug: "ai-support-automation",
    title: "Tier-1 support, fully automated",
    client: "Northbound (DTC retail)",
    sector: "E-commerce",
    year: "2025",
    services: ["Automation & AI", "Web & App Development"],
    summary:
      "A support team drowning in repetitive tickets. We built an AI agent that resolves tier-1 end-to-end and escalates with full context — wired into their existing helpdesk and order system.",
    metrics: [
      { value: "70%", label: "Tier-1 tickets auto-resolved" },
      { value: "4.2h → 3m", label: "First response time" },
      { value: "31h", label: "Saved per week" },
    ],
    featured: true,
  },
  {
    slug: "growth-pipeline-system",
    title: "A pipeline that runs itself",
    client: "Meridian Ops (B2B SaaS)",
    sector: "SaaS",
    year: "2025",
    services: ["Business Development", "Automation & AI"],
    summary:
      "Leads were leaking between spreadsheets, inboxes and a CRM nobody trusted. We rebuilt the pipeline as one automated system — capture, scoring, routing and follow-ups with zero manual chasing.",
    metrics: [
      { value: "3.1x", label: "Qualified pipeline in 90 days" },
      { value: "-42%", label: "Sales admin time" },
      { value: "6 wks", label: "Diagnosis to live" },
    ],
    featured: true,
  },
  {
    slug: "web-app-launch",
    title: "From zero to launched in 9 weeks",
    client: "Fieldnote (mobile startup)",
    sector: "Startup",
    year: "2024",
    services: ["Web & App Development"],
    summary:
      "A two-sided marketplace for field technicians, from blank repo to public launch. Design system, web app, payments and admin tooling — built to hand over on day one.",
    metrics: [
      { value: "9 wks", label: "Kickoff to launch" },
      { value: "40+", label: "Screens shipped" },
      { value: "2,400", label: "Jobs in first month" },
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
