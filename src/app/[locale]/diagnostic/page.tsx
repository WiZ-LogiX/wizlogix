import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { buildMetadata } from "@/lib/seo";
import { IntakeSection } from "@/components/sections/IntakeSection";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getMessages(locale);
  const base = buildMetadata(locale, t);
  const title = `${t.diag.h1} — ${t.meta.name}`;
  return {
    ...base,
    title,
    alternates: {
      canonical: `/${locale}/diagnostic`,
      languages: {
        en: "/en/diagnostic",
        ar: "/ar/diagnostic",
        "x-default": "/en/diagnostic",
      },
    },
    openGraph: {
      ...base.openGraph,
      url: `/${locale}/diagnostic`,
      title,
      description: t.diag.intro,
    },
  };
}

export default async function DiagnosticPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);

  return (
    <>
      <section className="border-b border-line bg-paper pb-12 pt-12 text-ink lg:pt-16">
        <div className="wz-container">
          <p className="wz-kicker">{t.diag.kicker}</p>
          <h1 className="wz-h2 mt-6 max-w-[24ch] text-balance text-[clamp(2rem,4.2vw,3.25rem)]">
            {t.diag.h1}
          </h1>
          <p className="wz-lede mt-5 max-w-[54ch]">{t.diag.intro}</p>
        </div>
      </section>

      <IntakeSection locale={locale} t={t} />
    </>
  );
}
