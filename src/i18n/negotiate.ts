import { defaultLocale, isLocale, type Locale } from "./config";

/**
 * Picks a locale for a request that carries no locale in its path. The
 * `NEXT_LOCALE` cookie (set by the proxy after a visit) wins over the
 * `Accept-Language` header, and the default locale is the final fallback.
 * Shared by `src/proxy.ts` and `src/app/page.tsx` so `/` and unprefixed deep
 * links resolve to the same language.
 */
export function negotiateLocale(
  cookie: string | null | undefined,
  acceptLanguage: string | null | undefined,
): Locale {
  if (cookie && isLocale(cookie)) return cookie;

  const first = (acceptLanguage ?? "")
    .split(",")
    .map((part) => part.trim().split(";")[0]?.toLowerCase() ?? "")
    .find((tag) => tag.startsWith("ar") || tag.startsWith("en"));

  if (first?.startsWith("ar")) return "ar";
  if (first?.startsWith("en")) return "en";
  return defaultLocale;
}
