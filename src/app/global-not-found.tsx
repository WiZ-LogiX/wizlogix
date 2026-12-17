import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Cairo, IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "@/styles/flagship.css";

import WiznuxFlagship from "@/components/WiznuxFlagship";
import { dirFor, isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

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

export const instant = false;

export const metadata: Metadata = {
  title: "Page not found — WIZNUX",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default async function GlobalNotFound() {
  const requestHeaders = await headers();
  const raw = requestHeaders.get("x-wz-locale") ?? "";
  const locale = isLocale(raw) ? raw : "en";

  return (
    <html
      lang={locale}
      dir={dirFor(locale)}
      suppressHydrationWarning
      style={{
        backgroundColor: "#09090b",
        colorScheme: "dark",
      }}
      className={`${display.variable} ${body.variable} ${cairo.variable} ${mono.variable}`}
    >
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: "html{background:#09090b;color-scheme:dark}",
          }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#09090B]"
        >
          {getMessages(locale).a11y.skip}
        </a>
        <WiznuxFlagship initialLocale={locale} page="notfound" />
      </body>
    </html>
  );
}
