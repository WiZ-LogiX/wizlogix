import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cairo, IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import "../globals.css";
import "@/styles/flagship.css";
import "@/styles/preloader.css";

import { Preloader } from "@/components/wz/Preloader";

import { dirFor, isLocale, locales } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { buildMetadata, organizationJsonLd } from "@/lib/seo";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-cairo",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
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
      style={{
        backgroundColor: "#09090b",
        colorScheme: "dark",
        scrollbarGutter: "stable",
        overflowY: "scroll",
      }}
      className={`${display.variable} ${body.variable} ${cairo.variable} ${mono.variable}`}
    >
      <head>
        {/* First painted frame is black: inline in the head, before the CSS chunks load. */}
        <style
          dangerouslySetInnerHTML={{
            __html:
              "html{background:#09090b;color-scheme:dark;overflow-y:scroll;scrollbar-gutter:stable}",
          }}
        />
      </head>
      <body className="font-sans" suppressHydrationWarning>
        {/* Runs before the preloader paints: on a replay it hides the overlay
            without a black frame. Key matches PRELOADER_SESSION_KEY in
            src/components/wz/Preloader.tsx. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(sessionStorage.getItem("wz:preloader:v2")==="1")document.documentElement.setAttribute("data-preloader","skip")}catch(e){}',
          }}
        />
        <Preloader />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[200] focus:rounded-card focus:bg-obsidian focus:px-4 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider focus:text-white"
        >
          {t.a11y.skip}
        </a>

        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
