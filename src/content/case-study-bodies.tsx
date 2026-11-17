import PlanumErp from "@/content/case-studies/planum-erp.mdx";
import AiLeadGrowthEngine from "@/content/case-studies/ai-lead-growth-engine.mdx";
import OpsBiCommandCenter from "@/content/case-studies/ops-bi-command-center.mdx";

/**
 * MDX body registry — maps case-study slugs to their long-form content.
 * ✏️  When you add a case study in `case-studies.ts`, add its `.mdx`
 *     import + a branch here with the same slug.
 */
export function CaseStudyBody({ slug }: { slug: string }) {
  if (slug === "planum-erp") return <PlanumErp />;
  if (slug === "ai-lead-growth-engine") return <AiLeadGrowthEngine />;
  if (slug === "ops-bi-command-center") return <OpsBiCommandCenter />;
  return null;
}
