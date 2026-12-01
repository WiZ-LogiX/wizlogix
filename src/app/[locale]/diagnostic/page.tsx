import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { pillars } from "@/lib/framework";
import { waHref } from "@/lib/site";
import { DiagnosticForm } from "@/components/islands/DiagnosticForm";
import { ArchGrid } from "@/components/wz/ArchGrid";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getMessages(locale);
  const brand = t.meta.title.split(" — ")[0];

  return {
    title: `${t.diag.h1} — ${brand}`,
    description: t.diag.intro,
    alternates: {
      canonical: `/${locale}/diagnostic`,
      languages: {
        en: "/en/diagnostic",
        ar: "/ar/diagnostic",
        "x-default": "/en/diagnostic",
      },
    },
  };
}

export default async function DiagnosticPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);

  return (
    <section className="relative overflow-hidden border-b border-hairline">
      <ArchGrid />
      <div className="wz-container relative grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="wz-kicker flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            {t.diag.kicker}
          </p>
          <h1 className="wz-display mt-5 max-w-[15ch] text-4xl sm:text-5xl">
            {t.diag.h1}
          </h1>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-ink-3">
            {t.diag.intro}
          </p>

          <ul className="mt-8 space-y-3 border-t border-line pt-5">
            {pillars.map((pillar) => (
              <li
                key={pillar.id}
                className="flex items-baseline gap-3 text-[13px] text-ink-2"
              >
                <span className="wz-num text-[10px] text-ink-3">{pillar.index}</span>
                {pillar.name[locale]}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <DiagnosticForm
            locale={locale}
            t={t.diag}
            pillars={pillars.map((pillar) => ({
              id: pillar.id,
              label: pillar.name[locale],
            }))}
            wa={waHref(t.wa.shortPrefill)}
          />
        </div>
      </div>
    </section>
  );
}
