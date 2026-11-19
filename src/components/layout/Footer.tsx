import Image from "next/image";
import Link from "next/link";
import { contactReady, site, whatsappLink } from "@/content/site";
import { homePath, navItems, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries/en";

type FooterProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Footer({ locale, dict }: FooterProps) {
  const wa = whatsappLink();
  const links = navItems(locale);
  const hours = dict.contact.hours;

  return (
    <footer className="relative border-t border-graphite bg-void">
      {/* hairline top glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-graphite-2 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          {/* brand */}
          <div className="flex flex-col items-center text-center">
            <Link href={homePath(locale)} aria-label={`${site.name} — home`}>
              <span className="relative block h-28 w-40">
                <Image
                  src="/brand/wolf-wordmark-transparent.png"
                  alt={site.name}
                  fill
                  sizes="160px"
                  className="object-contain"
                />
              </span>
            </Link>
            <p className="mt-6 max-w-xs font-display text-lg font-semibold tracking-tight text-white">
              {dict.footer.tagline}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {dict.meta.description}
            </p>
          </div>

          {/* nav */}
          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.28em] text-silver-2">
              {dict.footer.navTitle}
            </p>
            <ul className="space-y-3">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors duration-300 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.28em] text-silver-2">
              {dict.footer.contactTitle}
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                {contactReady ? (
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-silver transition-colors duration-300 hover:text-bronze-light"
                    dir="ltr"
                  >
                    {site.contact.email}
                  </a>
                ) : (
                  <span className="text-muted">
                    {site.contact.email || "Email — coming soon"}
                  </span>
                )}
              </li>
              <li>
                {wa ? (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-silver transition-colors duration-300 hover:text-bronze-light"
                  >
                    {dict.contact.whatsappLabel}
                  </a>
                ) : (
                  <span className="text-muted">
                    {dict.contact.whatsappLabel} — قريباً
                  </span>
                )}
              </li>
              {site.contact.linkHub && (
                <li>
                  <a
                    href={site.contact.linkHub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-silver transition-colors duration-300 hover:text-bronze-light"
                  >
                    {dict.footer.linkHubLabel}
                  </a>
                </li>
              )}
              {hours && <li className="text-muted">{hours}</li>}
            </ul>

            {/* socials (rendered only when configured) */}
            {site.socials.some((s) => s.href) && (
              <div className="mt-6 flex gap-4">
                {site.socials
                  .filter((s) => s.href)
                  .map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-white"
                    >
                      {s.label}
                    </a>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-graphite pt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {dict.common.year} {site.name}. {dict.footer.rights}
          </p>
          <p className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-silver-2" />
            {dict.footer.langNote}
            <span className="text-graphite-2">/</span>
            {dict.footer.langNoteSoon}
          </p>
          <p className="normal-case tracking-normal text-silver-2">
            {dict.footer.colophon}
          </p>
        </div>
      </div>
    </footer>
  );
}