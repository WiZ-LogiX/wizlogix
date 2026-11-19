import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { caseStudiesFor } from "@/content/case-studies";
import { getDictionary, route } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const locale = "en" as const;
const dict = getDictionary(locale);

export const metadata: Metadata = pageMetadata({
  locale,
  pathname: "/work",
  title: "Work",
  description:
    "Case studies from Wiz Logix — AI systems & custom software, marketing & growth engineering, and data & workflow automation, with the challenge, the approach and the numbers.",
});

export default function WorkPage() {
  const studies = caseStudiesFor(locale);

  return (
    <section className="relative pt-32 pb-24 md:pt-40">
      {/* backdrop */}
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 20%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* header */}
        <Reveal className="max-w-3xl">
          <SectionLabel>{dict.work.label}</SectionLabel>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
            {dict.work.title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-silver md:text-lg">
            {dict.work.sub}
          </p>
        </Reveal>

        {/* ledger */}
        <div className="mt-16 border-t border-graphite">
          {studies.map((study, i) => (
            <Reveal key={study.slug} delay={0.06 * i}>
              <Link
                href={route(locale, `/work/${study.slug}`)}
                className="group grid grid-cols-1 items-center gap-6 border-b border-graphite py-8 transition-colors duration-500 hover:bg-surface md:grid-cols-[3rem_1.4fr_1fr_auto] md:gap-8 md:px-4"
              >
                {/* index */}
                <span className="font-mono text-xs text-muted" dir="ltr">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* title + summary */}
                <div>
                  <h2 className="font-display text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-bronze-light md:text-2xl">
                    {study.title}
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-silver line-clamp-2">
                    {study.summary}
                  </p>
                </div>

                {/* meta */}
                <div className="flex flex-wrap items-center gap-2">
                  {study.services.map((s) => (
                    <span
                      key={s}
                      className="facet-cut-sm border border-graphite-2 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-silver-2"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* year + arrow */}
                <div className="flex items-center justify-between gap-6 md:justify-end">
                  <span className="font-mono text-[11px] text-muted" dir="ltr">
                    {study.client} · {study.year}
                  </span>
                  <span className="text-silver-2 transition-all duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:text-bronze-light">
                    <Arrow className="rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}