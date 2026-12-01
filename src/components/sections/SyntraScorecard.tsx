import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { SectionHead } from "@/components/wz/SectionHead";
import { ScorecardDemo } from "@/components/islands/ScorecardDemo";

type Props = { locale: Locale; t: Messages };

export function SyntraScorecard({ locale, t }: Props) {
  return (
    <section
      id="scorecard"
      className="border-b border-hairline bg-obsidian-alt"
      aria-labelledby="scorecard-title"
    >
      <div className="wz-container grid gap-12 py-section lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionHead
            id="scorecard-title"
            kicker={t.score.kicker}
            title={t.score.h2}
            sub={t.score.sub}
          />

          <div className="mt-10 border-t border-line pt-5">
            <p className="wz-label">{t.score.rubric}</p>
            <p className="mt-3 max-w-[44ch] text-[13px] leading-relaxed text-ink-3">
              {t.score.rubricNote}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ScorecardDemo t={t.score} locale={locale} />
        </div>
      </div>
    </section>
  );
}
