/**
 * ============================================================
 * I18N PLUMBING — ready for Arabic (RTL), English-only for now.
 * ============================================================
 * To ship Arabic later:
 *   1. Copy `src/dictionaries/en.ts` → `ar.ts` and translate.
 *   2. Add "ar" to the registry below + map its direction.
 *   3. Add locale-prefixed routes (or next-intl middleware) and
 *      read `dir` from `dirForLocale(locale)` in the layout.
 * Components already consume the dictionary — no changes needed.
 * ============================================================
 */

import en from "@/dictionaries/en";

export const locales = ["en"] as const;
export const defaultLocale: Locale = "en";
export type Locale = (typeof locales)[number];

const dictionaries: Record<Locale, typeof en> = { en };

/** Direction map — add "ar": "rtl" here when shipping Arabic. */
const dirs: Record<string, "ltr" | "rtl"> = { en: "ltr", ar: "rtl" };

export function dirForLocale(locale: Locale): "ltr" | "rtl" {
  return dirs[locale] ?? "ltr";
}

export function getDictionary(locale: Locale = defaultLocale): typeof en {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}
