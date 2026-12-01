import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Mono, IBM_Plex_Sans_Arabic, Space_Grotesk } from "next/font/google";
import "../globals.css";

import { dirFor, isLocale, locales } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { buildMetadata, organizationJsonLd } from "@/lib/seo";
import { Nav } from "@/components/sections/Nav";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { MobileCtaBar } from "@/components/sections/MobileCtaBar";
import { SheenLayer } from "@/components/islands/SheenLayer";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-ibm-plex-sans-arabic",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090B",
  colorScheme: "dark",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata(locale, getMessages(locale));
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getMessages(locale);
  const dir = dirFor(locale);
  const jsonLd = organizationJsonLd(locale, t);

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${display.variable} ${mono.variable} ${arabic.variable}`}
    >
      <body>
        <noscript>
          <style>{`.wz-reveal-item{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[200] focus:rounded-card focus:bg-ink focus:px-4 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider focus:text-obsidian"
        >
          {t.a11y.skip}
        </a>

        <Nav locale={locale} t={t} />

        <main id="main" className="pb-24 lg:pb-0">
          {children}
        </main>

        <SiteFooter locale={locale} t={t} />
        <MobileCtaBar t={t} />
        <SheenLayer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
