import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { faqJsonLd } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { OperatorDepth } from "@/components/sections/OperatorDepth";
import { Thesis } from "@/components/sections/Thesis";
import { PlatformSwitcher } from "@/components/sections/PlatformSwitcher";
import { SyntraScorecard } from "@/components/sections/SyntraScorecard";
import { FrameworkMatrix } from "@/components/sections/FrameworkMatrix";
import { EngagementModel } from "@/components/sections/EngagementModel";
import { FaqSection } from "@/components/sections/FaqSection";
import { InvertedCtaBand } from "@/components/sections/InvertedCtaBand";
import { ScrollCtaBar } from "@/components/islands/ScrollCtaBar";

type PageProps = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);

  return (
    <>
      <Hero locale={locale} t={t} />
      <OperatorDepth t={t} />
      <Thesis t={t} />
      <PlatformSwitcher locale={locale} t={t} />
      <SyntraScorecard locale={locale} t={t} />
      <FrameworkMatrix locale={locale} t={t} />
      <EngagementModel t={t} />
      <FaqSection locale={locale} t={t} />
      <InvertedCtaBand locale={locale} t={t} />
      <ScrollCtaBar locale={locale} t={t} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(t, locale)) }}
      />
    </>
  );
}
