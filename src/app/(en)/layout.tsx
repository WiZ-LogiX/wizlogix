import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/content/site";
import { dirForLocale, getDictionary, ogLocale } from "@/lib/i18n";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const locale = "en" as const;
const dir = dirForLocale(locale);
const dict = getDictionary(locale);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: dict.meta.siteTitle,
    template: `%s — ${site.name}`,
  },
  description: dict.meta.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: ogLocale[locale],
    url: site.url,
    siteName: site.name,
    title: dict.meta.siteTitle,
    description: dict.meta.description,
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: dict.meta.siteTitle,
    description: dict.meta.description,
    images: ["/og.png"],
  },
  /* Tight X-mark favicon (crop of /brand/x-logo.png) — cache-busted. */
  icons: { icon: "/brand/x-favicon.png?v=1", apple: "/brand/x-favicon.png?v=1" },
};

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/wolf-wordmark-transparent.png`,
  description: dict.meta.description,
  slogan: dict.footer.tagline,
  sameAs: site.socials.filter((s) => s.href).map((s) => s.href),
};

export default function LocaleLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang={locale}
      dir={dir}
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-void">
        <MotionConfig reducedMotion="user">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-70 focus:border focus:border-white focus:bg-void focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-white"
          >
            {dict.common.skipToContent}
          </a>
          <Header locale={locale} dict={dict} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer locale={locale} dict={dict} />
        </MotionConfig>
      </body>
    </html>
  );
}