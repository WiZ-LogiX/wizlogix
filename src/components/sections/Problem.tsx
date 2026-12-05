import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { ArrowRight, TriangleAlert } from "lucide-react";
import { SectionAnchor } from "@/components/islands/SectionAnchor";

type Props = { locale: Locale; t: Messages };

export function Problem({ locale, t }: Props) {
  return (
    <section id="problem" className="wz-band relative border-b border-white/10">
      <div className="wz-container py-section">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="wz-kicker">{t.problem.kicker}</p>
            <h2 className="wz-h2 mt-5 max-w-[24ch] text-pretty text-white">{t.problem.title}</h2>
          </div>
          <p className="wz-body max-w-[46ch] text-zinc-400 lg:col-span-5">{t.problem.lead}</p>
        </div>

        <div className="mt-12 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
          {t.problem.cards.map((card, index) => (
            <article
              key={card.index}
              className="wz-rise group flex flex-col bg-obsidian p-6 transition-colors duration-200 sm:p-8 hover:bg-obsidian-2"
              style={{ ["--i" as string]: index }}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="wz-num text-[11px] tracking-[0.14em] text-zinc-400">
                  <span dir="ltr">{card.index}</span>
                </span>
                <TriangleAlert
                  className="h-4 w-4 text-zinc-600 transition-colors duration-200 group-hover:text-white"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
              <h3 className="wz-h3 mt-8 max-w-[20ch] text-white">{card.title}</h3>
              <p className="mt-4 flex-1 text-[14px] leading-[1.7] text-zinc-400">{card.body}</p>
              <p className="mt-8 border-t border-white/10 pt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-zinc-400">
                {card.signal}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <SectionAnchor
            locale={locale}
            href="#tracks"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-opacity duration-150 hover:opacity-70"
          >
            {t.problem.cta}
            <ArrowRight
              className="wz-arrow h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </SectionAnchor>
          <span className="wz-label">{t.meta.markets}</span>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="wz-label">{t.problem.evidence.label}</p>
          <dl className="mt-6 grid gap-8 md:grid-cols-3">
            {t.problem.evidence.items.map((item) => (
              <div key={item.value}>
                <dt
                  dir="ltr"
                  className="wz-num text-4xl leading-none text-white sm:text-5xl"
                >
                  {item.value}
                </dt>
                <dd className="mt-3 max-w-[34ch] text-[13px] leading-relaxed text-zinc-400">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-[80ch] text-[11px] leading-relaxed text-zinc-400">
            {t.problem.evidence.note}
          </p>
        </div>
      </div>
    </section>
  );
}
