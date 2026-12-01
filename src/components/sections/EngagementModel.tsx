import type { Messages } from "@/i18n/messages";
import { SectionHead } from "@/components/wz/SectionHead";
import { RevealGroup } from "@/components/islands/RevealGroup";

type Props = { t: Messages };

export function EngagementModel({ t }: Props) {
  return (
    <section
      id="engagement"
      className="border-b border-hairline bg-obsidian-alt"
      aria-labelledby="engagement-title"
    >
      <div className="wz-container py-section">
        <SectionHead
          id="engagement-title"
          kicker={t.eng.kicker}
          title={t.eng.h2}
          sub={t.eng.sub}
          className="max-w-3xl"
        />

        <RevealGroup className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8" as="ol">
          {t.eng.steps.map((step, index) => (
            <li
              key={step.title}
              className="wz-reveal-item wz-sheen relative border-t border-line px-1 pb-2 pt-6"
            >
              <p className="wz-num text-[11px] text-ink-3" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="wz-h3 mt-4 text-2xl">{step.title}</h3>
              <p className="mt-3 max-w-[38ch] text-[14px] leading-relaxed text-ink-3">
                {step.body}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {step.chips.map((chip) => (
                  <li key={chip} className="wz-chip">
                    {chip}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </RevealGroup>

        <div className="mt-14 grid gap-4 border-t border-hairline pt-6 md:grid-cols-12">
          <p className="wz-label md:col-span-3">{t.eng.footTerm}</p>
          <p className="max-w-[62ch] text-[14px] leading-relaxed text-ink-3 md:col-span-8">
            {t.eng.foot}
          </p>
        </div>
      </div>
    </section>
  );
}
