import type { MetadataRoute } from "next";
import { defaultLocale, locales } from "@/i18n/config";

export const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://wiznux.xyz"
).replace(/\/+$/, "");

/**
 * Locale-relative public paths. Each one must resolve to a 200 page built from
 * `src/app/[locale]/page.tsx` or `src/app/[locale]/audit/page.tsx`.
 * The bare `/` is excluded: `src/proxy.ts` 307-redirects it to `/[locale]`, and a
 * sitemap should list canonical final URLs. `/[locale]/[...rest]` is the no-index
 * 404 page and `/api/*` is not crawlable content. The retired `/[locale]/diagnostic`
 * route is not listed: `src/proxy.ts` 308-redirects it to `/[locale]/audit`.
 */
const localizedPaths = ["", "/audit", "/teardown"] as const;

/**
 * Metadata route served at `/sitemap.xml`. Next.js serialises the returned array
 * to `<urlset>` and expands `alternates.languages` into one
 * `<xhtml:link rel="alternate" hreflang="…" href="…"/>` per language inside that
 * `<url>` entry. A metadata route is not a page, so it must not list itself.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return localizedPaths.flatMap((path) => {
    const isHome = path === "";
    const languages: Record<string, string> = Object.fromEntries([
      ...locales.map((locale) => [locale, `${BASE_URL}/${locale}${path}`]),
      ["x-default", `${BASE_URL}/${defaultLocale}${path}`],
    ]);

    return locales.map(
      (locale): MetadataRoute.Sitemap[number] => ({
        url: `${BASE_URL}/${locale}${path}`,
        lastModified,
        changeFrequency: isHome ? "weekly" : "monthly",
        priority: isHome ? 1 : 0.7,
        alternates: { languages },
      }),
    );
  });
}
