"use client";

import type { Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  onSwitch: (next: Locale) => void;
  className?: string;
};

/* The single language switch for the site: the home header pill.
   Two buttons, white filled active state, 4px radius, 24px buttons. */
export function LanguageSwitch({ locale, onSwitch, className = "" }: Props) {
  return (
    <div
      className={`inline-flex items-center rounded-md border border-zinc-700 bg-zinc-900 p-0.5 text-xs ${className}`}
    >
      <button
        type="button"
        onClick={() => onSwitch("en")}
        aria-pressed={locale === "en"}
        className={`px-2 py-1 rounded transition-colors cursor-pointer ${
          locale === "en" ? "bg-white text-[#09090B] font-semibold" : "text-zinc-300 hover:text-white"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onSwitch("ar")}
        aria-pressed={locale === "ar"}
        className={`px-2 py-1 rounded transition-colors cursor-pointer ${
          locale === "ar" ? "bg-white text-[#09090B] font-semibold" : "text-zinc-300 hover:text-white"
        }`}
      >
        عربي
      </button>
    </div>
  );
}
