import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { negotiateLocale } from "@/i18n/negotiate";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * Root entry point: every page of the site lives under `/[locale]`, so `/`
 * forwards the visitor to the language matching their `NEXT_LOCALE` cookie or
 * `Accept-Language` header.
 */
export const instant = false;

export default async function RootPage() {
  const [cookieStore, headerList] = await Promise.all([cookies(), headers()]);
  const locale = negotiateLocale(
    cookieStore.get("NEXT_LOCALE")?.value,
    headerList.get("accept-language"),
  );
  redirect(`/${locale}`);
}
