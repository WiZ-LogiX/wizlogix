import AiSupportAutomation from "@/content/case-studies/ai-support-automation.mdx";
import GrowthPipelineSystem from "@/content/case-studies/growth-pipeline-system.mdx";
import WebAppLaunch from "@/content/case-studies/web-app-launch.mdx";

/**
 * MDX body registry — maps case-study slugs to their long-form content.
 * ✏️  When you add a case study in `case-studies.ts`, add its `.mdx`
 *     import + a branch here with the same slug.
 */
export function CaseStudyBody({ slug }: { slug: string }) {
  if (slug === "ai-support-automation") return <AiSupportAutomation />;
  if (slug === "growth-pipeline-system") return <GrowthPipelineSystem />;
  if (slug === "web-app-launch") return <WebAppLaunch />;
  return null;
}
