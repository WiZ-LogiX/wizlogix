"use client";

import Link from "next/link";
import { useEffect } from "react";
import type { Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  labels: { en: string; ar: string; label: string };
  size?: "sm" | "lg";
  rest?: string;
  tone?: "light" | "dark";
};

export const LOCALE_STORAGE_KEY = "wiznux.locale";

export function LocaleSwitch({ locale, labels, size = "sm", rest = "", tone = "light" }: Props) {
  const target =
    size === "lg" ? "min-h-11 px-3 text-[13px]" : "min-h-9 px-2 text-[11px]";

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(LOCALE_STORAGE_KEY)) {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
      }
    } catch {
      /* storage can be blocked; the NEXT_LOCALE cookie still carries the choice */
    }
  }, [locale]);

  const remember = (next: Locale) => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
  };

  const go = (event: React.MouseEvent<HTMLAnchorElement>, next: Locale) => {
    remember(next);
    const parts = window.location.pathname.split("/");
    if (parts[1] === "en" || parts[1] === "ar") {
      parts[1] = next;
      event.preventDefault();
      window.location.assign(parts.join("/") || `/${next}`);
    }
  };

  const dark = tone === "dark";

  return (
    <nav
      aria-label={labels.label}
      className={`flex items-center rounded-pill border px-1 py-0.5 ${
        dark ? "border-white/20" : "border-line"
      }`}
    >
      {(["en", "ar"] as const).map((code, index) => {
        const current = code === locale;
        return (
          <span key={code} className="flex items-center">
            {index > 0 ? (
              <span
                aria-hidden="true"
                className={`wz-num px-0.5 text-[10px] ${dark ? "text-white/30" : "text-line"}`}
              >
                |
              </span>
            ) : null}
            <Link
              href={`/${code}${rest}`}
              hrefLang={code}
              lang={code}
              dir={code === "ar" ? "rtl" : "ltr"}
              onClick={(event) => go(event, code)}
              aria-current={current ? "page" : undefined}
              className={`inline-flex items-center justify-center rounded-pill transition-colors duration-150 ${target} ${
                current
                  ? dark
                    ? "text-white"
                    : "text-ink"
                  : dark
                    ? "text-zinc-400 hover:text-white"
                    : "text-ink-3 hover:text-ink"
              }`}
            >
              {labels[code]}
            </Link>
          </span>
        );
      })}
    </nav>
  );
}
