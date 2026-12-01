import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";
import { MetricValue } from "@/components/ui/MetricValue";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { caseStudiesFor, getCaseStudy } from "@/content/case-studies";
import { CaseStudyBody } from "@/content/case-study-bodies";
import { getDictionary, route } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const locale = "en" as const;
const dict = getDictionary(locale);

/**
 * Opts this segment out of instant-UI / static-shell validation.
 * (Per Next 16 docs, `false` is an opt-out — not a statement about params.)
 * `params` is resolved statically via generateStaticParams, so removing this
 * flag only buys dev-time validation warnings; keeping it avoids them.
 *
 * NOTE: `dynamicParams = false` cannot be used here — it is rejected when
 * `cacheComponents` is enabled. Consequence (documented, not fixed): the first
 * (cold) request to an unknown slug returns a postponed 200 shell rather than
 * a 404 — a crawlable soft-404. Mitigate with a middleware/edge guard if it
 * matters in production.
 */
export const instant = false;

export function generateStaticParams() {
  return caseStudiesFor(locale).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug, locale);
  if (!study) return { title: "Not found" };
  return pageMetadata({
    locale,
    pathname: `/work/${slug}`,
    title: study.title,
    description: study.summary,
    ogType: "article",
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug, locale);
  if (!study) notFound();

  const studies = caseStudiesFor(locale);
  const index = studies.findIndex((c) => c.slug === slug);
  const next = studies[(index + 1) % studies.length];

  return (
    <article className="relative pt-32 pb-24 md:pt-40">
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* back */}
        <Reveal>
          <Link
            href={route(locale, "/work")}
            className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-silver-2 transition-colors duration-300 hover:text-white"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1 rtl:group-hover:translate-x-1">
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 rtl:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M14 8H2M7 3L2 8l5 5" />
              </svg>
            </span>
            {dict.work.back}
          </Link>
        </Reveal>

        {/* header */}
        <Reveal className="mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-silver-2">
            <span className="text-white">{study.sector}</span>
            <span className="h-1 w-1 rotate-45 bg-silver-2" />
            <span dir="ltr">{study.year}</span>
          </div>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
            {study.title}
          </h1>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-silver-2">
            {study.client}
          </p>
        </Reveal>

        {/* metrics band */}
        <Reveal delay={0.1} className="mt-12">
          <div className="grid gap-px border border-graphite bg-graphite sm:grid-cols-3">
            {study.metrics.map((m) => (
              <div key={m.label} className="bg-surface px-6 py-8 text-center">
                <MetricValue
                  value={m.value}
                  className="block font-display text-3xl font-bold tracking-tight text-white md:text-4xl"
                />
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* body + sidebar */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_18rem] lg:gap-16">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-display text-lg leading-relaxed text-silver md:text-xl">
                {study.summary}
              </p>
              <div className="mt-10 border-t border-graphite pt-10">
                <CaseStudyBody slug={slug} locale={locale} />
              </div>
            </div>
          </Reveal>

          {/* sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel>{dict.work.scopeLabel}</SectionLabel>
            <ul className="mt-5 space-y-3">
              {study.services.map((s) => (
                <li
                  key={s}
                  className="border-s border-graphite-2 ps-4 text-sm text-silver"
                >
                  {s}
                </li>
              ))}
            </ul>

            <dl className="mt-8 space-y-4 border-t border-graphite pt-8">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {dict.work.clientLabel}
                </dt>
                <dd className="mt-1 text-sm text-silver">{study.client}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {dict.work.sectorLabel}
                </dt>
                <dd className="mt-1 text-sm text-silver">{study.sector}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {dict.work.yearLabel}
                </dt>
                <dd className="mt-1 text-sm text-silver" dir="ltr">
                  {study.year}
                </dd>
              </div>
            </dl>

            <div className="mt-8 border border-graphite bg-surface p-6">
              <p className="font-display text-sm font-semibold text-white">
                {dict.work.ctaLabel}
              </p>
              <ButtonLink
                href={route(locale, "/contact")}
                size="sm"
                className="mt-4 w-full"
              >
                {dict.work.ctaButton}
              </ButtonLink>
            </div>
          </aside>
        </div>

        {/* next case study */}
        <Reveal delay={0.1} className="mt-20 border-t border-graphite pt-10">
          <Link href={route(locale, `/work/${next.slug}`)} className="group block">
            <SectionLabel>{dict.work.nextLabel}</SectionLabel>
            <div className="mt-4 flex items-center justify-between gap-6">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-bronze-light md:text-4xl">
                {next.title}
              </h2>
              <span className="shrink-0 text-silver-2 transition-all duration-300 group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5 group-hover:text-bronze-light">
                <Arrow className="rtl:rotate-180" />
              </span>
            </div>
            <p className="mt-3 line-clamp-2 max-w-2xl text-sm leading-relaxed text-silver">
              {next.summary}
            </p>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}