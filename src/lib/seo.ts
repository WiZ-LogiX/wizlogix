/**
 * ============================================================
 * SEO — canonical + hreflang alternates for both locales
 * ============================================================
 * Every page (EN and AR) publishes the full language set so
 * search engines and social crawlers resolve the counterpart.
 */

import type { Metadata } from "next";
import { site } from "@/content/site";
import {
  getDictionary,
  locales,
  localizedPath,
  ogLocale,
  type Locale,
} from "@/lib/i18n";

/** Localized site title ("Wiz Logix | …") for the layout / home OpenGraph. */
export function siteTitleFor(locale: Locale): string {
  return getDictionary(locale).meta.siteTitle;
}

/** Absolute URL for a pathname in a locale (www host, no trailing slash). */
export function absoluteUrl(locale: Locale, pathname: string): string {
  return `${site.url.replace(/\/$/, "")}${localizedPath(locale, pathname)}`;
}

export type LanguageAlternates = Record<string, string>;

/** en / ar / x-default links for a pathname. */
export function languageAlternates(
  pathname: string,
): LanguageAlternates {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = absoluteUrl(locale, pathname);
  }
  languages["x-default"] = absoluteUrl("en", pathname);
  return languages;
}

export function canonical(locale: Locale, pathname: string): string {
  return absoluteUrl(locale, pathname);
}

type PageMetaInput = {
  locale: Locale;
  /** English pathname, e.g. "/work/planum-erp" */
  pathname: string;
  title: string;
  description: string;
  ogType?: "website" | "article";
};

/* Next does NOT merge `openGraph` per-key — a page-level block replaces the
   layout's — so every helper below emits the complete set: type, locale,
   url, title, description, siteName and the share image (WhatsApp needs all). */
function openGraphBlock(
  locale: Locale,
  pathname: string,
  title: string,
  description: string,
  ogType: "website" | "article",
): NonNullable<Metadata["openGraph"]> {
  return {
    type: ogType,
    locale: ogLocale[locale],
    url: canonical(locale, pathname),
    title,
    description,
    siteName: site.name,
    images: ["/og.png"],
  };
}

/** Twitter/X card for a page. Emitted explicitly because Next shallow-merges
 *  metadata: a page-level `openGraph` does NOT update the layout's `twitter`. */
function twitterBlock(title: string, description: string) {
  return {
    card: "summary_large_image" as const,
    title,
    description,
    images: ["/og.png"],
  };
}

/**
 * Page-level metadata with canonical + hreflang alternates baked in.
 */
export function pageMetadata({
  locale,
  pathname,
  title,
  description,
  ogType = "website",
}: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: canonical(locale, pathname),
      languages: languageAlternates(pathname),
    },
    openGraph: openGraphBlock(
      locale,
      pathname,
      `${title} — ${site.name}`,
      description,
      ogType,
    ),
    twitter: twitterBlock(`${title} — ${site.name}`, description),
  };
}

/**
 * Home-page metadata: no `title`, so the layout's localized default title
 * still applies; the OpenGraph block is emitted in full.
 */
export function homeMetadata(locale: Locale, description: string): Metadata {
  return {
    description,
    alternates: {
      canonical: canonical(locale, "/"),
      languages: languageAlternates("/"),
    },
    openGraph: openGraphBlock(
      locale,
      "/",
      siteTitleFor(locale),
      description,
      "website",
    ),
    twitter: twitterBlock(siteTitleFor(locale), description),
  };
}