import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { ArrowRight, Check } from "lucide-react";
import { SectionAnchor } from "@/components/islands/SectionAnchor";

type Props = { locale: Locale; t: Messages };

export function HowWeWork({ locale, t }: Props) {
  return (
    <section id="how" className="wz-band relative border-b border-white/10">
      <div className="wz-container py-section">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="wz-kicker">{t.how.kicker}</p>
            <h2 className="wz-h2 mt-5 max-w-[24ch] text-pretty text-white">{t.how.title}</h2>
          </div>
          <p className="wz-body max-w-[44ch] text-zinc-400 lg:col-span-5">{t.how.lead}</p>
        </div>

        <div className="mt-12 grid gap-px border border-white/15 bg-white/15 lg:grid-cols-2">
          {t.how.paths.map((path, index) => {
            const recommended = path.preset === "audit";
            return (
              <article
                key={path.preset}
                className={`wz-rise relative flex flex-col p-7 sm:p-9 lg:p-10 ${
                  recommended ? "bg-paper text-ink" : "wz-sheen wz-sheen--dark bg-obsidian-2 text-white"
                }`}
                style={{ ["--i" as string]: index }}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className={`wz-label ${recommended ? "" : "text-zinc-400"}`}>{path.label}</p>
                  <span
                    className={`shrink-0 border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] ${
                      recommended
                        ? "border-obsidian bg-obsidian text-white"
                        : "border-white/20 text-zinc-300"
                    }`}
                  >
                    {path.tag}
                  </span>
                </div>

                <h3
                  className={`mt-6 max-w-[22ch] font-display text-[1.6rem] font-medium leading-[1.15] tracking-[-0.025em] sm:text-[1.9rem] ${
                    recommended ? "text-obsidian" : "text-white"
                  }`}
                >
                  {path.title}
                </h3>
                <p
                  className={`mt-3 max-w-[46ch] text-[13.5px] leading-relaxed ${
                    recommended ? "text-ink-2" : "text-zinc-400"
                  }`}
                >
                  {path.body}
                </p>

                <ol
                  className={`mt-7 flex-1 divide-y ${
                    recommended ? "divide-line border-y border-line" : "divide-white/10 border-y border-white/10"
                  }`}
                >
                  {path.steps.map((step, stepIndex) => (
                    <li key={step} className="flex items-start gap-3 py-3.5">
                      <span
                        dir="ltr"
                        className={`wz-num mt-0.5 text-[10px] tracking-[0.1em] ${
                          recommended ? "text-ink-3" : "text-zinc-400"
                        }`}
                      >
                        {String(stepIndex + 1).padStart(2, "0")}
                      </span>
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          recommended ? "text-obsidian" : "text-zinc-400"
                        }`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span
                        className={`text-[13px] leading-snug ${
                          recommended ? "text-ink-2" : "text-zinc-300"
                        }`}
                      >
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>

                <SectionAnchor
                  locale={locale}
                  href="#intake"
                  data-intake-preset={path.preset}
                  className={`mt-7 w-full ${recommended ? "wz-btn wz-btn--primary" : "wz-btn wz-btn--dark-outline"}`}
                >
                  {path.cta}
                  <ArrowRight className="wz-arrow h-4 w-4" aria-hidden="true" />
                </SectionAnchor>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
