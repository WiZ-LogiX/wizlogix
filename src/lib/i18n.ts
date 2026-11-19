/**
 * ============================================================
 * WIZ LOGIX — I18N PLUMBING (English + Arabic, RTL)
 * ============================================================
 * Bilingual routing:
 *   English  →  /              (route group `(en)`)
 *   Arabic   →  /ar            (route group `ar`, dir="rtl")
 *
 *  1. Dictionaries live in `src/dictionaries/{en,ar}.ts`
 *     (`ar` is typed against the widened `Dictionary` type).
 *  2. `locales` / `dirs` below drive `lang` + `dir` on <html>.
 *  3. `localizedPath()` maps any English pathname to its Arabic
 *     counterpart (and back) for the language switcher, hreflang
 *     alternates and the sitemap.
 * ============================================================
 */

import en from "@/dictionaries/en";
import ar from "@/dictionaries/ar";
import type { Dictionary } from "@/dictionaries/en";

export const locales = ["en", "ar"] as const;
export const defaultLocale: Locale = "en";
export type Locale = (typeof locales)[number];

/** OG locale tags — Arabic is Egypt-first (Cairo business hours). */
export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  ar: "ar_EG",
};

const dictionaries: Record<Locale, Dictionary> = { en, ar };

const dirs: Record<Locale, "ltr" | "rtl"> = { en: "ltr", ar: "rtl" };

export function dirForLocale(locale: Locale): "ltr" | "rtl" {
  return dirs[locale] ?? "ltr";
}

export function isRtl(locale: Locale): boolean {
  return dirForLocale(locale) === "rtl";
}

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "ar" : "en";
}

/**
 * Maps an English pathname to the same page in `locale` and back.
 *   localizedPath("ar", "/work/planum-erp") → "/ar/work/planum-erp"
 *   localizedPath("en", "/ar/services")     → "/services"
 */
export function localizedPath(locale: Locale, pathname: string): string {
  let bare = pathname || "/";
  if (bare === "/ar") bare = "/";
  else if (bare.startsWith("/ar/")) bare = bare.replace(/^\/ar/, "");
  if (locale === "ar") return bare === "/" ? "/ar" : `/ar${bare}`;
  return bare;
}

export type NavItem = { key: string; label: string; href: string };

/** Locale-prefixed internal route: route("ar", "/work") → "/ar/work". */
export const route = localizedPath;

/** Home page for a locale — "/" or "/ar". */
export function homePath(locale: Locale): string {
  return localizedPath(locale, "/");
}

/** Header/footer navigation, localized and locale-prefixed. */
export function navItems(locale: Locale): NavItem[] {
  const dict = getDictionary(locale);
  const prefix = locale === "ar" ? "/ar" : "";
  return [
    { key: "work", label: dict.nav.work, href: `${prefix}/work` },
    { key: "services", label: dict.nav.services, href: `${prefix}/services` },
    { key: "about", label: dict.nav.about, href: `${prefix}/about` },
    { key: "contact", label: dict.nav.contact, href: `${prefix}/contact` },
  ];
}