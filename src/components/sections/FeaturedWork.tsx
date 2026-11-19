import { Arrow } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { featuredCaseStudies } from "@/content/case-studies";
import type { Dictionary } from "@/dictionaries/en";
import { route, type Locale } from "@/lib/i18n";

type FeaturedWorkProps = {
  locale: Locale;
  dict: Dictionary;
};

export function FeaturedWork({ locale, dict }: FeaturedWorkProps) {
  const studies = featuredCaseStudies(locale);

  return (
    <section className="relative border-t border-graphite py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionLabel>{dict.featuredWork.label}</SectionLabel>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              {dict.featuredWork.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-silver md:text-lg">
              {dict.featuredWork.sub}
            </p>
          </div>
          <ButtonLink
            href={route(locale, "/work")}
            variant="ghost"
            className="shrink-0"
          >
            {dict.featuredWork.viewAll}
            <Arrow className="rtl:rotate-180" />
          </ButtonLink>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {studies.map((study, i) => (
            <Reveal key={study.slug} delay={0.1 * i}>
              <CaseStudyCard
                study={study}
                index={i}
                locale={locale}
                dict={dict}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}