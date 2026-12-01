"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { LocaleSwitch } from "./LocaleSwitch";
import { ArrowUpRight, CloseGlyph, MenuGlyph, WhatsAppGlyph } from "@/components/wz/Glyphs";
import { WolfEmblem } from "@/components/wz/WolfEmblem";

type Props = {
  locale: Locale;
  links: { href: string; label: string }[];
  cta: { href: string; label: string };
  wa: { href: string; label: string };
  labels: {
    menu: string;
    close: string;
    brand: string;
    lang: string;
    langLabels: { en: string; ar: string; label: string };
    localeNote: string;
  };
};

export function MobileNav({ locale, links, cta, wa, labels }: Props) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);

  const show = useCallback(() => {
    setRendered(true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (rendered && !dialog.open) {
      dialog.showModal();
      setOpen(true);
    }
    if (!rendered && dialog.open) dialog.close();
  }, [rendered]);

  const close = useCallback(() => {
    setRendered(false);
    setOpen(false);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={show}
        aria-label={labels.menu}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="grid h-11 w-11 place-items-center rounded-card border border-line text-ink transition-colors duration-150 hover:bg-wash"
      >
        <MenuGlyph className="h-5 w-5" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={labels.menu}
        onClose={() => {
          setRendered(false);
          setOpen(false);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-obsidian p-0 text-ink backdrop:bg-obsidian/90"
      >
        <div className="flex min-h-dvh flex-col">
          {rendered && (
            <>
              <div className="flex h-nav items-center justify-between border-b border-hairline px-outer">
                <Link
                  href={`/${locale}`}
                  onClick={close}
                  className="flex items-center gap-3"
                  aria-label={labels.brand}
                >
                  <WolfEmblem className="h-7 w-auto text-ink" />
                  <span className="font-display text-[15px] font-semibold tracking-[0.22em] -me-[0.22em]">
                    WIZNUX
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={close}
                  aria-label={labels.close}
                  className="grid h-11 w-11 place-items-center rounded-card border border-line text-ink transition-colors duration-150 hover:bg-wash"
                >
                  <CloseGlyph className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 px-outer py-6" aria-label={labels.menu}>
                <ul className="divide-y divide-hairline">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={`/${locale}${link.href}`}
                        onClick={close}
                        className="flex min-h-[64px] items-center justify-between gap-4 py-4 font-display text-2xl tracking-[-0.01em] text-ink"
                      >
                        {link.label}
                        <ArrowUpRight className="h-5 w-5 text-ink-3" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 grid gap-3">
                  <Link
                    href={`/${locale}${cta.href}`}
                    onClick={close}
                    className="wz-btn wz-btn--primary w-full"
                  >
                    {cta.label}
                  </Link>
                  <a
                    href={wa.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wz-btn wz-btn--outline w-full"
                  >
                    <WhatsAppGlyph />
                    {wa.label}
                  </a>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-hairline pt-6">
                  <span className="wz-label">{labels.localeNote}</span>
                  <LocaleSwitch locale={locale} labels={labels.langLabels} size="lg" />
                </div>
              </nav>

              <p className="px-outer pb-8 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
                {labels.brand}
              </p>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
