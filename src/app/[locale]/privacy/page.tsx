import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { site } from "@/lib/site";
import WiznuxFlagship, { type Locale } from "@/components/WiznuxFlagship";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getMessages(locale).legal;

  return {
    title: meta.privacyTitle,
    description: meta.privacyDescription,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: {
        en: "/en/privacy",
        ar: "/ar/privacy",
        "x-default": "/en/privacy",
      },
    },
    openGraph: {
      type: "website",
      url: `/${locale}/privacy`,
      siteName: site.name,
      title: meta.privacyTitle,
      description: meta.privacyDescription,
      locale: locale === "ar" ? "ar_EG" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.privacyTitle,
      description: meta.privacyDescription,
    },
  };
}

export default async function PrivacyPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const resolved: Locale = locale === "ar" ? "ar" : "en";

  return <WiznuxFlagship initialLocale={resolved} page="privacy" />;
}
