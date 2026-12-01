import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { fill } from "@/i18n/messages";
import { platforms } from "@/lib/platforms";
import { waHref } from "@/lib/site";
import { WolfEmblem } from "@/components/wz/WolfEmblem";

type Props = { locale: Locale; t: Messages };

export function SiteFooter({ locale, t }: Props) {
  const base = `/${locale}`;
  const year = process.env.BUILD_YEAR ?? "2026";

  return (
    <footer className="bg-obsidian">
      <div className="wz-container pb-10 pt-14">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href={base} aria-label="WIZNUX" className="inline-flex items-center gap-3">
              <WolfEmblem className="h-8 w-auto text-ink" />
              <span className="font-display text-base font-semibold tracking-[0.22em] -me-[0.22em]">
                WIZNUX
              </span>
            </Link>
            <p className="mt-5 max-w-[34ch] text-[13px] leading-relaxed text-ink-3">
              {t.foot.blurb}
            </p>
          </div>

          <div className="md:col-span-8">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <nav aria-label={t.foot.platforms}>
                <h2 className="wz-label">{t.foot.platforms}</h2>
                <ul className="mt-4 space-y-3">
                  {platforms.map((platform) => (
                    <li key={platform.id}>
                      <Link
                        href={`${base}#${platform.id}`}
                        className="text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink"
                      >
                        {platform.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label={t.foot.studio}>
                <h2 className="wz-label">{t.foot.studio}</h2>
                <ul className="mt-4 space-y-3">
                  {[
                    { href: "#framework", label: t.nav.framework },
                    { href: "#engagement", label: t.nav.engagement },
                    { href: "#faq", label: t.nav.faq },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        href={`${base}${link.href}`}
                        className="text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label={t.foot.connect}>
                <h2 className="wz-label">{t.foot.connect}</h2>
                <ul className="mt-4 space-y-3">
                  <li>
                    <Link
                      href={`${base}/diagnostic`}
                      className="text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink"
                    >
                      {t.nav.ctaShort}
                    </Link>
                  </li>
                  <li>
                    <a
                      href={waHref(t.wa.shortPrefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink"
                    >
                      {t.nav.wa}
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-hairline pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3 md:flex-row md:items-center md:justify-between">
          <p>{fill(t.cta.rights, { year })}</p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <span>{t.foot.legal}</span>
            <span>{t.foot.legal2}</span>
            <span>{t.foot.locale}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
