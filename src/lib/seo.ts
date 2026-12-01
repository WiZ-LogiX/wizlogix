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
      icon: [{ url: "/brand/White%20Version%20symbol.png", type: "image/png", sizes: "937x490" }],
      apple: [
        { url: "/brand/White%20Version%20symbol.png", type: "image/png", sizes: "937x490" },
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
    },
    robots: { index: true, follow: true },
  };
}

export function organizationJsonLd(locale: Locale, t: Messages) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: t.meta.title.split(" — ")[0] ?? site.name,
    legalName: site.legalName,
    url: `${site.url}/${locale}`,
    email: site.email,
    description: t.meta.description,
    areaServed: ["EG", "SA", "AE", "KW", "OM"],
    knowsLanguage: ["en", "ar"],
    slogan: t.hero.sub,
  };
}

export function faqJsonLd(t: Messages, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: t.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
