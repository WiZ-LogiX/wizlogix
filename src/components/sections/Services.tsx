import { Arrow } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/dictionaries/en";
import { route, type Locale } from "@/lib/i18n";

type ServicesProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Services({ locale, dict }: ServicesProps) {
  return (
    <section className="relative border-t border-graphite py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* header */}
        <Reveal className="max-w-3xl">
          <SectionLabel>{dict.services.label}</SectionLabel>
          <h2 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            {dict.services.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-silver md:text-lg">
            {dict.services.sub}
          </p>
        </Reveal>

        {/* cards */}
        <div className="mt-14 grid gap-px border border-graphite bg-graphite md:grid-cols-3">
          {dict.services.items.map((item, i) => (
            <Reveal
              key={item.num}
              delay={0.08 * i}
              className="group relative flex h-full flex-col bg-void p-8 transition-colors duration-500 hover:bg-surface md:p-10"
            >
              {/* ghost index */}
              <span
                aria-hidden
                className="pointer-events-none absolute end-6 top-6 font-display text-6xl font-bold leading-none text-graphite-2/40 transition-colors duration-500 group-hover:text-graphite-2/70"
              >
                {item.num}
              </span>

              <h3 className="max-w-[15rem] font-display text-xl font-bold tracking-tight text-white md:text-2xl">
                {item.title}
              </h3>

              <p className="mt-5 text-sm leading-relaxed text-silver md:text-[15px]">
                {item.desc}
              </p>

              <ul className="mt-8 space-y-3">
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

              {/* bottom hairline that fills on hover */}
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px w-0 bg-white transition-all duration-700 group-hover:w-full"
              />
            </Reveal>
          ))}
        </div>

        {/* cta */}
        <Reveal
          delay={0.2}
          className="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-md text-sm leading-relaxed text-muted">
            {dict.services.ctaNote}
          </p>
          <ButtonLink
            href={route(locale, "/services")}
            variant="ghost"
            size="lg"
          >
            {dict.services.cta}
            <Arrow className="rtl:rotate-180" />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}