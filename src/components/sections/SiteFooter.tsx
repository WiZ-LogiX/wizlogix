import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { fill } from "@/i18n/messages";
import { site, waHref } from "@/lib/site";
import { SectionAnchor } from "@/components/islands/SectionAnchor";
import { LocaleSwitch } from "@/components/islands/LocaleSwitch";
import { WolfEmblem } from "@/components/wz/WolfEmblem";
import { ArrowUpRight, Mail } from "lucide-react";
import { WhatsAppGlyph } from "@/components/wz/Glyphs";

type Props = { locale: Locale; t: Messages };

export function SiteFooter({ locale, t }: Props) {
  const year = process.env.BUILD_YEAR ?? String(new Date().getFullYear());
  const base = `/${locale}`;
  const wa = waHref(t.wa.shortPrefill);

  const sections = [
    { href: "#problem", label: t.nav.problem },
    { href: "#tracks", label: t.nav.tracks },
    { href: "#pulse", label: t.nav.pulse },
    { href: "#sectors", label: t.nav.sectors },
    { href: "#how", label: t.nav.how },
    { href: "#founders", label: t.nav.founders },
  ];

  return (
    <footer className="wz-band border-t border-white/10">
      <div className="wz-container py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link href={base} aria-label={t.meta.name} className="inline-flex items-center gap-3">
              <WolfEmblem tone="onDark" className="h-8 w-auto" />
              <span className="font-display text-base font-semibold tracking-[0.22em] -me-[0.22em] text-white">
                WIZNUX
              </span>
            </Link>
            <p className="mt-5 max-w-[40ch] text-[13px] leading-relaxed text-zinc-400">
              {t.foot.blurb}
            </p>
            <p className="wz-label mt-6">{t.meta.slogan}</p>
          </div>

          <nav className="lg:col-span-3" aria-label={t.foot.sections}>
            <p className="wz-label text-zinc-400">{t.foot.sections}</p>
            <ul className="mt-4 space-y-2.5">
              {sections.map((link) => (
                <li key={link.href}>
                  <SectionAnchor
                    locale={locale}
                    href={link.href as `#${string}`}
                    className="inline-flex min-h-8 items-center text-[13px] text-zinc-400 transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </SectionAnchor>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="wz-label text-zinc-400">{t.foot.contact}</p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li>
                <SectionAnchor
                  locale={locale}
                  href="#intake"
                  data-intake-preset="audit"
                  className="inline-flex min-h-8 items-center gap-2 text-white transition-opacity duration-150 hover:opacity-70"
                >
                  <ArrowUpRight className="wz-arrow h-3.5 w-3.5" aria-hidden="true" />
                  {t.nav.cta}
                </SectionAnchor>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-8 items-center gap-2 text-zinc-400 transition-colors duration-150 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-2 text-zinc-400 transition-colors duration-150 hover:text-white"
                >
                  <WhatsAppGlyph className="h-3.5 w-3.5" />
                  {t.wa.button}
                </a>
              </li>
            </ul>
            <p className="mt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-zinc-400">
              {t.meta.markets}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] leading-relaxed text-zinc-400">
            {fill(t.cta.rights, { year })}
          </p>
          <div className="flex items-center gap-4">
            <span className="wz-label text-zinc-400">{t.a11y.lang}</span>
            <LocaleSwitch
              locale={locale}
              tone="dark"
              labels={{ en: t.lang.en, ar: t.lang.ar, label: t.a11y.lang }}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
