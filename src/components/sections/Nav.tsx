import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { otherLocale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { waHref } from "@/lib/site";
import { platforms } from "@/lib/platforms";
import { WolfEmblem } from "@/components/wz/WolfEmblem";
import { LocaleSwitch } from "@/components/islands/LocaleSwitch";
import { MobileNav } from "@/components/islands/MobileNav";
import { CommandPalette, type PaletteItem } from "@/components/islands/CommandPalette";
import { NavScroll } from "@/components/islands/NavScroll";
import { PaletteTrigger } from "@/components/islands/PaletteTrigger";

type Props = { locale: Locale; t: Messages };

export function Nav({ locale, t }: Props) {
  const wa = waHref(t.wa.shortPrefill);
  const base = `/${locale}`;

  const navLinks = [
    { href: "#platforms", label: t.nav.platforms },
    { href: "#framework", label: t.nav.framework },
    { href: "#engagement", label: t.nav.engagement },
    { href: "#faq", label: t.nav.faq },
  ];

  const items: PaletteItem[] = [
    {
      id: "diagnostic",
      label: t.nav.cta,
      group: t.palette.groups.action,
      href: `${base}/diagnostic`,
    },
    { id: "whatsapp", label: t.nav.wa, group: t.palette.groups.action, href: wa },
    ...navLinks.map((link) => ({
      id: link.href.slice(1),
      label: link.label,
      group: t.palette.groups.section,
      href: `${base}${link.href}`,
    })),
    ...platforms.map((platform) => ({
      id: platform.id,
      label: `${platform.index} // ${platform.name} — ${platform.desc[locale]}`,
      group: t.palette.groups.platform,
      href: `${base}#${platform.id}`,
    })),
    {
      id: "language",
      label:
        locale === "ar"
          ? "Switch to English"
          : "التبديل إلى العربية",
      group: t.palette.groups.language,
      href: `/${otherLocale(locale)}`,
    },
  ];

  return (
    <header
      data-nav
      data-scrolled="false"
      className="sticky top-0 z-50 border-b border-hairline bg-obsidian transition-transform duration-300 ease-out focus-within:translate-y-0 data-[hidden=true]:-translate-y-full"
    >
      <NavScroll />
      <div className="wz-container flex h-nav items-center justify-between gap-4">
        <Link
          href={base}
          aria-label="WIZNUX"
          className="flex shrink-0 items-center gap-3"
        >
          <WolfEmblem className="h-7 w-auto sm:h-8" />
          <span className="font-display text-[15px] font-semibold tracking-[0.22em] -me-[0.22em] sm:text-base">
            WIZNUX
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={t.nav.menu}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={`${base}${link.href}`}
              className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-3 transition-colors duration-150 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <PaletteTrigger label={t.a11y.palette} text={t.nav.palette} />

          <div className="hidden sm:block">
            <LocaleSwitch
              locale={locale}
              labels={{ en: t.lang.en, ar: t.lang.ar, label: t.a11y.lang }}
            />
          </div>

          <Link
            href={`${base}/diagnostic`}
            className="wz-btn wz-btn--primary px-3 text-[10px] tracking-[0.08em] sm:px-5 sm:text-xs sm:tracking-[0.1em]"
          >
            {t.nav.ctaShort}
          </Link>

          <MobileNav
            locale={locale}
            links={navLinks}
            cta={{ href: "/diagnostic", label: t.nav.cta }}
            wa={{ href: wa, label: t.nav.wa }}
            labels={{
              menu: t.a11y.menu,
              close: t.a11y.close,
              brand: "WIZNUX",
              lang: t.a11y.lang,
              langLabels: { en: t.lang.en, ar: t.lang.ar, label: t.a11y.lang },
              localeNote: t.foot.locale,
            }}
          />
        </div>
      </div>

      <CommandPalette
        items={items}
        labels={{
          label: t.palette.label,
          placeholder: t.palette.placeholder,
          empty: t.palette.empty,
          hint: t.palette.hint,
        }}
      />
    </header>
  );
}
