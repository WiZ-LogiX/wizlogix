import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { waHref } from "@/lib/site";
import { ArchGrid } from "@/components/wz/ArchGrid";
import { ArrowUpRight, WhatsAppGlyph } from "@/components/wz/Glyphs";
import { StateToggle } from "@/components/islands/StateToggle";

type Props = { locale: Locale; t: Messages };

export function Hero({ locale, t }: Props) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-hairline">
      <ArchGrid />
      <div className="wz-container relative">
        <div className="grid gap-12 pb-section pt-12 lg:grid-cols-12 lg:gap-8 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="wz-kicker flex items-start gap-3">
              <span aria-hidden="true" className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-ink" />
              {t.hero.kicker}
            </p>

            <h1 className="wz-display mt-6 max-w-[16ch]">
              {t.hero.h1}
              <span aria-hidden="true" className="wz-caret ms-2" />
            </h1>

            <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink-3 md:text-xl">
              {t.hero.sub}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={`/${locale}/diagnostic`} className="wz-btn wz-btn--primary">
                {t.hero.ctaPrimary}
                <ArrowUpRight />
              </Link>
              <a
                href={waHref(t.wa.shortPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="wz-btn wz-btn--outline"
              >
                <WhatsAppGlyph />
                {t.hero.ctaSecondary}
              </a>
            </div>

            <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-hairline pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
              {t.hero.geo}
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <StateToggle t={t.toggle} ledger={t.ledger} />
          </div>
        </div>
      </div>
    </section>
  );
}
