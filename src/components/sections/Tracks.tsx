import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { ArrowRight, Check } from "lucide-react";
import { SectionAnchor } from "@/components/islands/SectionAnchor";
import { BidiText } from "@/components/wz/BidiText";

type Props = { locale: Locale; t: Messages };

function Conduit() {
  return (
    <div aria-hidden="true" className="relative mt-8 hidden md:block">
      <p className="mb-0 text-center font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
        01 · 02 · 03
      </p>
      <svg
        viewBox="0 0 1200 96"
        className="mt-2 h-24 w-full rtl:-scale-x-100"
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M600 0 V28" className="wz-conduit-line" />
        <path d="M200 28 H1000" className="wz-conduit-line" />
        <path d="M200 28 V96" className="wz-conduit-line wz-conduit-track-01" />
        <path d="M600 28 V96" className="wz-conduit-line wz-conduit-track-02" />
        <path d="M1000 28 V96" className="wz-conduit-line wz-conduit-track-03" />

        <path d="M600 0 V28 H200 V96" pathLength={220} className="wz-conduit-pulse" />
        <path d="M600 0 V28 H600 V96" pathLength={220} className="wz-conduit-pulse" />
        <path d="M600 0 V28 H1000 V96" pathLength={220} className="wz-conduit-pulse" />

        <circle cx="600" cy="28" r="2.5" fill="#ffffff" />
        <circle cx="200" cy="28" r="1.5" fill="#a1a1aa" />
        <circle cx="1000" cy="28" r="1.5" fill="#a1a1aa" />
      </svg>
    </div>
  );
}

export function Tracks({ locale, t }: Props) {
  return (
    <section id="tracks" className="wz-band relative border-b border-white/10">
      <div aria-hidden="true" className="wz-grid-bg wz-grid-bg--dark absolute inset-x-0 top-0 h-72 opacity-40" />

      <div className="wz-container relative py-section">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="wz-kicker">{t.tracks.kicker}</p>
            <h2 className="wz-h2 mt-5 max-w-[26ch] text-pretty text-white">{t.tracks.title}</h2>
          </div>
          <p className="wz-body max-w-[44ch] text-zinc-400 lg:col-span-5">{t.tracks.lead}</p>
        </div>

        <div className="mt-12 grid gap-px border border-white/15 bg-white/15 lg:grid-cols-12">
          <div className="bg-obsidian-2 p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <p className="wz-kicker flex items-center gap-3">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-white wz-pulse-dot" />
              {t.tracks.entry.step}
            </p>
            <h3 className="mt-5 max-w-[24ch] font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-white">
              {t.tracks.entry.title}
            </h3>
            <p className="mt-4 max-w-[52ch] text-[14.5px] leading-[1.7] text-zinc-400">
              {t.tracks.entry.body}
            </p>
          </div>

          <div className="bg-obsidian p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <ul className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2">
              {t.tracks.entry.deliverables.map((item, index) => (
                <li key={item} className="flex flex-col gap-2 bg-obsidian p-4">
                  <span className="wz-num text-[10px] tracking-[0.14em] text-zinc-400">
                    <span dir="ltr">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="text-[12.5px] leading-snug text-zinc-200">{item}</span>
                </li>
              ))}
            </ul>
            <SectionAnchor
              locale={locale}
              href="#intake"
              data-intake-preset="audit"
              className="wz-btn wz-btn--inverse mt-5 w-full"
            >
              {t.tracks.entry.cta}
              <ArrowRight className="wz-arrow h-4 w-4" aria-hidden="true" />
            </SectionAnchor>
          </div>
        </div>

        <Conduit />

        <div className="mt-8 grid gap-px border border-white/10 bg-white/10 md:mt-0 md:grid-cols-3">
          {t.tracks.items.map((item, index) => (
            <article
              key={item.id}
              id={item.id}
              data-track={item.id}
              className="wz-rise group flex scroll-mt-28 flex-col bg-obsidian p-6 transition-colors duration-200 hover:bg-obsidian-2 sm:p-8"
              style={{ ["--i" as string]: index }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="wz-num text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                  <span dir="ltr">{item.code}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 border border-white/15 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-300">
                  <span aria-hidden="true" className="h-1 w-1 bg-white" />
                  {item.tag}
                </span>
              </div>

              <h3 className="mt-7 font-display text-[1.35rem] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                {item.title}
              </h3>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400">
                {item.lead}
              </p>
              <p className="mt-5 text-[14px] leading-relaxed text-zinc-200">{item.sub}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-zinc-400">{item.body}</p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-5">
                {item.services.map((service) => (
                  <li key={service} className="flex items-start gap-2.5 text-[12.5px] leading-snug text-zinc-300">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400 transition-colors duration-200 group-hover:text-white"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <BidiText text={service} />
                  </li>
                ))}
              </ul>

              <a
                href="#intake"
                data-intake-track={item.id}
                className="mt-7 inline-flex min-h-11 items-center gap-2 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-opacity duration-150 hover:opacity-70"
              >
                {item.scope}
                <ArrowRight className="wz-arrow h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
