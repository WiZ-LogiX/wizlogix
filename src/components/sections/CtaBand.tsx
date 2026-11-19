import { Arrow } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { contactReady, site } from "@/content/site";
import type { Dictionary } from "@/dictionaries/en";
import { route, type Locale } from "@/lib/i18n";

type CtaBandProps = {
  locale: Locale;
  dict: Dictionary;
};

export function CtaBand({ locale, dict }: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-graphite py-28 md:py-36">
      {/* backdrop */}
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-0 opacity-30"
        style={{
          maskImage: "radial-gradient(ellipse 70% 90% at 50% 50%, black 10%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 90% at 50% 50%, black 10%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <SectionLabel className="justify-center">
            {dict.cta.label}
          </SectionLabel>
          <h2 className="mt-7 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
            {dict.cta.title}{" "}
            <span className="text-silver-gradient">
              {dict.cta.titleAccent}
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-silver md:text-lg">
            {dict.cta.sub}
          </p>

          <div className="mt-11 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <ButtonLink href={route(locale, "/contact")} size="lg">
              {dict.cta.primary}
              <Arrow className="rtl:rotate-180" />
            </ButtonLink>
            {contactReady && (
              <a
                href={`mailto:${site.contact.email}`}
                className="font-mono text-xs uppercase tracking-[0.2em] text-silver-2 transition-colors duration-300 hover:text-white"
                dir="ltr"
              >
                {site.contact.email}
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}