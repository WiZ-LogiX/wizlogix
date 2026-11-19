import PlanumErpEn from "@/content/case-studies/planum-erp.mdx";
import AiLeadGrowthEngineEn from "@/content/case-studies/ai-lead-growth-engine.mdx";
import OpsBiCommandCenterEn from "@/content/case-studies/ops-bi-command-center.mdx";
import PlanumErpAr from "@/content/case-studies/ar/planum-erp.mdx";
import AiLeadGrowthEngineAr from "@/content/case-studies/ar/ai-lead-growth-engine.mdx";
import OpsBiCommandCenterAr from "@/content/case-studies/ar/ops-bi-command-center.mdx";
import type { Locale } from "@/lib/i18n";

/**
 * MDX body registry — maps (locale, slug) to its long-form content.
 * ✏️  When you add a case study in `case-studies.ts`, add its `.mdx`
 *     import + a branch here with the same slug — in BOTH locales.
 */
export function CaseStudyBody({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  if (locale === "ar") {
    if (slug === "planum-erp") return <PlanumErpAr />;
    if (slug === "ai-lead-growth-engine") return <AiLeadGrowthEngineAr />;
    if (slug === "ops-bi-command-center") return <OpsBiCommandCenterAr />;
    return null;
  }

  if (slug === "planum-erp") return <PlanumErpEn />;
  if (slug === "ai-lead-growth-engine") return <AiLeadGrowthEngineEn />;
  if (slug === "ops-bi-command-center") return <OpsBiCommandCenterEn />;
  return null;
}