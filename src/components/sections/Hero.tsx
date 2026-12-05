import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SectionAnchor } from "@/components/islands/SectionAnchor";

type Props = {
  locale: Locale;
  t: Messages;
};

export function Hero({ locale, t }: Props) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-obsidian text-white"
    >
      <div aria-hidden="true" className="wz-grid-bg wz-grid-bg--dark absolute inset-0" />
      <div aria-hidden="true" className="wz-vignette absolute inset-0" />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/White%20Version%20symbol.png"
        alt=""
        aria-hidden="true"
        width={937}
        height={490}
        className="pointer-events-none absolute inset-y-0 start-1/2 my-auto h-auto w-[80vw] max-w-[340px] -translate-x-1/2 select-none object-contain opacity-[0.08] [filter:drop-shadow(0_0_70px_rgba(255,255,255,0.16))] rtl:translate-x-1/2 lg:start-auto lg:end-8 lg:w-[420px] lg:max-w-[42vw] lg:translate-x-0 xl:end-16 xl:w-[520px]"
      />

      <div className="wz-container relative pb-0 pt-14 lg:pt-20">
        <div className="lg:max-w-[58%]">
          <p className="wz-kicker flex items-center gap-3 text-zinc-400">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-white wz-pulse-dot" />
            {t.hero.kicker}
          </p>

          <h1 className="wz-display mt-7 text-pretty text-white">
            {t.hero.titleLines.map((line, index) => (
              <span
                key={line}
                className={`block ${index === 1 ? "text-zinc-400" : ""}`}
                style={{ ["--i" as string]: index }}
              >
                {line}
              </span>
            ))}
          </h1>

          <p className="wz-lede mt-7 max-w-[56ch] text-pretty text-zinc-300">{t.hero.sub}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <SectionAnchor
              locale={locale}
              href="#intake"
              data-intake-preset="audit"
              className="wz-btn wz-btn--inverse"
            >
              {t.hero.ctaPrimary}
              <ArrowRight className="wz-arrow h-4 w-4" aria-hidden="true" />
            </SectionAnchor>
            <SectionAnchor
              locale={locale}
              href="#intake"
              data-intake-preset="direct"
              className="wz-btn wz-btn--dark-outline"
            >
              {t.hero.ctaSecondary}
            </SectionAnchor>
          </div>

          <p className="mt-9 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 rtl:text-[12px]">
            {t.hero.markets}
          </p>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-px border border-white/10 bg-white/10 md:mt-16 md:grid-cols-4">
          {t.hero.proof.map((item, index) => (
            <div
              key={item.unit}
              className="wz-rise bg-obsidian p-5 sm:p-6"
              style={{ ["--i" as string]: index }}
            >
              <span
                dir="ltr"
                className="wz-num block text-3xl leading-none text-white sm:text-4xl"
              >
                {item.value}
              </span>
              <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                {item.unit}
              </span>
              <span className="mt-3 block text-[13px] leading-snug text-zinc-400">
                {item.label}
              </span>
            </div>
          ))}
        </dl>

        <p className="wz-num mt-4 text-[10px] uppercase tracking-[0.18em] text-zinc-400 rtl:text-[12px]">
          {t.hero.slogan}
        </p>
      </div>

      <div className="relative mt-10 border-t border-white/10">
        <div className="wz-container flex h-12 items-center justify-end gap-4">
          <SectionAnchor
            locale={locale}
            href="#problem"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 transition-colors duration-150 hover:text-white"
          >
            {t.hero.scroll}
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </SectionAnchor>
        </div>
      </div>
    </section>
  );
}
