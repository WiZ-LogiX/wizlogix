import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { waHref } from "@/lib/site";
import { ArrowUpRight, WhatsAppGlyph } from "@/components/wz/Glyphs";
import { WolfLockup } from "@/components/wz/WolfLockup";

type Props = { locale: Locale; t: Messages };

export function InvertedCtaBand({ locale, t }: Props) {
  return (
    <section
      id="contact"
      className="wz-band relative overflow-hidden bg-white text-obsidian"
      aria-labelledby="contact-title"
    >
      <div className="wz-container grid items-center gap-14 py-section lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-line">
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            {t.cta.kicker}
          </p>
          <h2 id="contact-title" className="wz-display mt-6 max-w-[18ch] text-obsidian">
            {t.cta.h2}
          </h2>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-line">{t.cta.sub}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={waHref(t.wa.shortPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="wz-btn wz-btn--dark"
            >
              <WhatsAppGlyph />
              {t.cta.primary}
            </a>
            <Link href={`/${locale}/diagnostic`} className="wz-btn wz-btn--dark-outline">
              {t.cta.secondary}
              <ArrowUpRight />
            </Link>
          </div>

          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-line">
            {t.cta.note}
          </p>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <div className="border border-line p-2">
            <div className="border border-line px-6 py-10 sm:px-10 sm:py-12">
              <WolfLockup className="mx-auto block h-auto w-full max-w-[240px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
