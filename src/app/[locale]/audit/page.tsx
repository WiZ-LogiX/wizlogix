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
  const { meta } = getMessages(locale).booking;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${locale}/audit`,
      languages: {
        en: "/en/audit",
        ar: "/ar/audit",
        "x-default": "/en/audit",
      },
    },
    openGraph: {
      type: "website",
      url: `/${locale}/audit`,
      siteName: site.name,
      title: meta.title,
      description: meta.description,
      locale: locale === "ar" ? "ar_EG" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function AuditBookingPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const resolved: Locale = locale === "ar" ? "ar" : "en";
  return <WiznuxFlagship initialLocale={resolved} page="audit" />;
}
