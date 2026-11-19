import { WolfMark } from "@/components/sections/WolfMark";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/dictionaries/en";
import { route, type Locale } from "@/lib/i18n";

type HeroProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Hero({ locale, dict }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* backdrop: hairline grid + vignette */}
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 30%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 30%, black 20%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* --- copy --- */}
        <div className="max-w-2xl">
          <SectionLabel>{dict.hero.eyebrow}</SectionLabel>

          <h1 className="mt-7 font-display text-[2.9rem] font-bold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-[4.4rem]">
            {dict.hero.line1}
            <br />
            <span className="text-silver-gradient">{dict.hero.line2}</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-silver md:text-lg">
            {dict.hero.sub}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href={route(locale, "/contact")} size="lg">
              {dict.hero.ctaPrimary}
            </ButtonLink>
            <ButtonLink href={route(locale, "/work")} variant="ghost" size="lg">
              {dict.hero.ctaSecondary}
            </ButtonLink>
          </div>

          {/* discipline chips */}
          <div className="mt-12 flex flex-wrap gap-3">
            {[dict.hero.badge1, dict.hero.badge2, dict.hero.badge3].map(
              (badge) => (
                <span
                  key={badge}
                  className="facet-cut-sm border border-graphite-2 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-silver-2"
                >
                  {badge}
                </span>
              ),
            )}
          </div>
        </div>

        {/* --- the wolf --- */}
        <div className="relative">
          <WolfMark locale={locale} dict={dict} />
        </div>
      </div>

      {/* scroll hint */}
      <div className="relative mx-auto mt-16 max-w-7xl px-5 md:px-8">
        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
          <span className="h-px w-10 bg-graphite-2" />
          {dict.hero.scroll}
          <span aria-hidden className="animate-bounce text-silver-2">
            ↓
          </span>
        </div>
      </div>
    </section>
  );
}