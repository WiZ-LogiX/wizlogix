import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { MessageCircle } from "lucide-react";
import { IntakeForm } from "@/components/islands/IntakeForm";
import { waHref } from "@/lib/site";

type Props = { locale: Locale; t: Messages };

export function IntakeSection({ locale, t }: Props) {
  const wa = waHref(t.wa.shortPrefill);

  return (
    <section
      id="intake"
      className="relative scroll-mt-20 border-b border-line bg-paper text-ink"
    >
      <div className="wz-container py-section">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="wz-kicker">{t.intake.kicker}</p>
              <h2 className="wz-h2 mt-5 max-w-[18ch] text-pretty">{t.intake.title}</h2>
              <p className="wz-lede mt-5 max-w-[44ch]">{t.intake.lead}</p>

              <div className="mt-8 border border-line bg-paper-2">
                <p className="wz-label border-b border-line px-4 py-3">{t.intake.marketsLabel}</p>
                <p className="px-4 py-4 text-[13.5px] leading-relaxed text-ink-2">
                  {t.meta.markets}
                </p>
              </div>

              <div className="mt-5 border border-line bg-paper p-5">
                <p className="font-display text-[1.05rem] font-medium leading-snug text-obsidian">
                  {t.intake.waTitle}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-2">{t.intake.waBody}</p>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wz-btn wz-btn--outline mt-4 w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t.wa.button}
                </a>
              </div>

              <p className="mt-6 max-w-[44ch] border-t border-line pt-5 text-[11.5px] leading-relaxed text-ink-3">
                {t.intake.note}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-line bg-paper">
              <div className="flex items-center justify-between gap-4 border-b border-line bg-paper-2 px-5 py-4 sm:px-6">
                <p className="wz-label">{t.intake.step}</p>
                <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/Black%20Version%20Symbol.png"
                    alt=""
                    width={895}
                    height={479}
                    className="h-5 w-auto object-contain"
                  />
                  WIZNUX
                </span>
              </div>
              <div className="p-5 sm:p-6 lg:p-8">
                <IntakeForm locale={locale} t={t.intake} waLabel={t.wa.button} wa={wa} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
