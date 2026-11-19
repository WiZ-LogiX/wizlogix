import type { Metadata } from "next";
import { Arrow } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CtaBand } from "@/components/sections/CtaBand";
import { getDictionary, route } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const locale = "en" as const;
const dict = getDictionary(locale);

export const metadata: Metadata = pageMetadata({
  locale,
  pathname: "/services",
  title: "Services",
  description:
    "AI automation, business development systems, and web & app engineering — three disciplines, one system. No pricing games.",
});

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-32 pb-24 md:pt-40">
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
          <Reveal className="max-w-3xl">
            <SectionLabel>{dict.servicesPage.label}</SectionLabel>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
              {dict.servicesPage.title}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-silver md:text-lg">
              {dict.servicesPage.sub}
            </p>
          </Reveal>

          {/* service blocks */}
          <div className="mt-16 space-y-px border-t border-graphite">
            {dict.services.items.map((item, i) => (
              <Reveal key={item.num} delay={0.06 * i}>
                <div className="group grid gap-8 border-b border-graphite py-12 transition-colors duration-500 hover:bg-surface md:grid-cols-[1fr_1.2fr] md:gap-16 md:px-4">
                  <div>
                    <span className="font-mono text-[11px] text-muted">
                      {item.num}
                    </span>
                    <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
                      {item.title}
                    </h2>
                  </div>
                  <div>
                    <p className="text-base leading-relaxed text-silver md:text-lg">
                      {item.desc}
                    </p>
                    <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                      {item.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-silver-2"
                        >
                          <span
                            aria-hidden
                            className="inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-silver-2"
                          />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* engagement models */}
          <Reveal delay={0.1} className="mt-24">
            <SectionLabel>{dict.servicesPage.engagementLabel}</SectionLabel>
            <div className="mt-8 grid gap-px border border-graphite bg-graphite md:grid-cols-3">
              {dict.servicesPage.engagements.map((e) => (
                <div
                  key={e.name}
                  className="flex h-full flex-col bg-void p-8 transition-colors duration-500 hover:bg-surface"
                >
                  <h3 className="font-display text-lg font-bold tracking-tight text-white">
                    {e.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-silver">
                    {e.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-white">
                  {dict.servicesPage.ctaTitle}
                </p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {dict.servicesPage.ctaDesc}
                </p>
              </div>
              <ButtonLink
                href={route(locale, "/contact")}
                size="lg"
              >
                {dict.servicesPage.ctaButton}
                <Arrow className="rtl:rotate-180" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} />
    </>
  );
}