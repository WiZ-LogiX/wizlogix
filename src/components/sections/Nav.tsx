import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { otherLocale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { waHref } from "@/lib/site";
import { SectionAnchor } from "@/components/islands/SectionAnchor";
import { WolfEmblem } from "@/components/wz/WolfEmblem";
import { LocaleSwitch } from "@/components/islands/LocaleSwitch";
import { MobileNav } from "@/components/islands/MobileNav";
import { ScrollProgress } from "@/components/islands/ScrollProgress";
import { CommandPalette, type PaletteItem } from "@/components/islands/CommandPalette";

type Props = { locale: Locale; t: Messages };

export function Nav({ locale, t }: Props) {
  const wa = waHref(t.wa.shortPrefill);
  const base = `/${locale}`;

  const navLinks = [
    { href: "#problem", label: t.nav.problem },
    { href: "#tracks", label: t.nav.tracks },
    { href: "#pulse", label: t.nav.pulse },
    { href: "#how", label: t.nav.how },
    { href: "#founders", label: t.nav.founders },
  ];

  const items: PaletteItem[] = [
    {
      id: "audit",
      label: t.nav.cta,
      group: t.palette.groups.action,
      href: `${base}#intake`,
    },
    { id: "whatsapp", label: t.nav.wa, group: t.palette.groups.action, href: wa },
    ...navLinks.map((link) => ({
      id: link.href.slice(1),
      label: link.label,
      group: t.palette.groups.section,
      href: `${base}${link.href}`,
    })),
    {
      id: "language",
      label: locale === "ar" ? "Switch to English" : "التبديل إلى العربية",
      group: t.palette.groups.language,
      href: `/${otherLocale(locale)}`,
    },
  ];

  return (
    <header
      data-nav
      className="sticky top-0 z-50 h-16 border-b border-white/10 bg-obsidian/95 backdrop-blur-md supports-[backdrop-filter]:bg-obsidian/85"
    >
      <div className="wz-container flex h-full items-center justify-between gap-3">
        <Link
          href={base}
          aria-label={t.meta.name}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <WolfEmblem
            tone="onDark"
            className="h-7 w-auto object-contain transition-opacity duration-200 group-hover:opacity-80 md:h-8"
          />
          <span className="font-display text-[14px] font-semibold tracking-[0.2em] -me-[0.2em] text-white sm:text-[15px]">
            WIZNUX
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label={t.nav.menu}>
          {navLinks.map((link) => (
            <SectionAnchor
              key={link.href}
              locale={locale}
              href={link.href as `#${string}`}
              className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400 transition-colors duration-150 hover:text-white rtl:text-[12.5px] rtl:tracking-[0.01em]"
            >
              {link.label}
            </SectionAnchor>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <LocaleSwitch
              locale={locale}
              tone="dark"
              labels={{ en: t.lang.en, ar: t.lang.ar, label: t.a11y.lang }}
            />
          </div>

          <SectionAnchor
            locale={locale}
            href="#intake"
            data-intake-preset="audit"
            className="wz-btn wz-btn--inverse px-3 text-[10px] tracking-[0.08em] sm:px-4"
          >
            {t.nav.ctaShort}
          </SectionAnchor>

          <MobileNav
            locale={locale}
            links={navLinks}
            cta={{ href: "#intake", label: t.nav.cta }}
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

      <ScrollProgress />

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
