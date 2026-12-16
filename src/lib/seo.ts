import { type Locale } from "@/i18n/config";
import { type Messages } from "@/i18n/messages";
import { site } from "./site";

export function buildMetadata(locale: Locale, t: Messages) {
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: site.name,
    icons: {
      icon: [
        {
          url: "/brand/icon-dark-32.png?v=6",
          sizes: "32x32",
          type: "image/png",
          media: "(prefers-color-scheme: light)",
        },
        {
          url: "/brand/icon-light-32.png?v=6",
          sizes: "32x32",
          type: "image/png",
          media: "(prefers-color-scheme: dark)",
        },
        { url: "/brand/favicon.ico?v=6", type: "image/x-icon", sizes: "any" },
      ],
      shortcut: "/brand/favicon.ico?v=6",
      apple: [
        { url: "/brand/icon-light-192.png?v=6", sizes: "192x192", type: "image/png" },
      ],
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        ar: "/ar",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website" as const,
      url: `/${locale}`,
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [
        {
          url: `/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: t.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: t.meta.title,
      description: t.meta.description,
      images: [`/${locale}/opengraph-image`],
    },
    robots: { index: true, follow: true },
  };
}

export function organizationJsonLd(locale: Locale, t: Messages) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    legalName: site.legalName,
    url: `${site.url}/${locale}`,
    email: site.email,
    telephone: `+${site.whatsapp}`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${site.whatsapp}`,
      email: site.email,
    },
    description: t.meta.description,
    areaServed: ["EG", "SA", "AE", "KW", "OM", "JO"],
    knowsLanguage: ["en", "ar"],
    knowsAbout: t.tracks.items.map((track) => track.title),
  };
}

export function servicesJsonLd(locale: Locale, t: Messages) {
  const offers = [t.tracks.entry, ...t.tracks.items].map((item) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: item.title,
      description: "body" in item ? item.body : "",
    },
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.tracks.title,
    serviceType: t.meta.name,
    inLanguage: locale,
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      email: site.email,
    },
    areaServed: ["EG", "SA", "AE", "KW", "OM", "JO"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.meta.name,
      itemListElement: offers,
    },
  };
}
