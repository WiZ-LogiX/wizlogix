import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { ArrowUpRight } from "lucide-react";
import { LeakPulse } from "@/components/islands/LeakPulse";

type Props = { locale: Locale; t: Messages };

export function Sectors({ locale, t }: Props) {
  return (
    <section id="pulse" className="relative border-b border-line bg-paper text-ink">
      <div className="wz-container py-section">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="wz-kicker">{t.pulse.kicker}</p>
            <h2 className="wz-h2 mt-5 max-w-[22ch] text-pretty">{t.pulse.title}</h2>
          </div>
          <p className="wz-lede max-w-[46ch] lg:col-span-5">{t.pulse.sub}</p>
        </div>

        <div className="mt-10">
          <LeakPulse t={t.pulse} groups={t.pulse.groups} />
        </div>

        <div id="sectors" className="mt-20 scroll-mt-28">
          <div className="flex flex-col gap-5 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="wz-kicker">{t.sectors.kicker}</p>
              <h2 className="wz-h2 mt-4 max-w-[24ch] text-pretty">{t.sectors.title}</h2>
            </div>
            <p className="wz-body max-w-[42ch] md:text-end">{t.sectors.lead}</p>
          </div>

          <div className="mt-8 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-6">
            {t.sectors.items.map((sector, index) => (
              <article
                key={sector.id}
                id={sector.id}
                className={`wz-sheen wz-rise group relative flex scroll-mt-28 flex-col bg-paper p-6 transition-colors duration-200 hover:bg-paper-2 sm:p-7 ${
                  index < 3 ? "lg:col-span-2" : "lg:col-span-3"
                }`}
                style={{ ["--i" as string]: index }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="wz-num text-[10px] tracking-[0.16em] text-ink-3">
                    <span dir="ltr">{sector.index}</span>
                  </span>
                  <ArrowUpRight
                    className="wz-arrow h-4 w-4 text-zinc-300 transition-colors duration-200 group-hover:text-obsidian"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 font-display text-[1.2rem] font-medium leading-[1.25] tracking-[-0.02em] text-ink">
                  {sector.name}
                </h3>
                <p className="mt-3 max-w-[40ch] text-[13px] leading-relaxed text-ink-3">
                  {sector.desc}
                </p>

                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="wz-label">{t.sectors.leaksLabel}</dt>
                    <dd className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">
                      {sector.leak}
                    </dd>
                  </div>
                  <div className="border-t border-line pt-4">
                    <dt className="wz-label">{t.sectors.fixLabel}</dt>
                    <dd className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">
                      {sector.fix}
                    </dd>
                  </div>
                </dl>

                <a
                  href="#intake"
                  data-intake-preset="audit"
                  className="mt-auto inline-flex min-h-11 items-end gap-2 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-opacity duration-150 hover:opacity-60"
                >
                  {t.sectors.cta}
                  <ArrowUpRight className="wz-arrow h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
