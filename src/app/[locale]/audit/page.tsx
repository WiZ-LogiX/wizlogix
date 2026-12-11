import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuditForm } from "@/components/islands/AuditForm";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { site } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getMessages(locale).audit;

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

export default async function AuditPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getMessages(locale);
  const a = t.audit;
  const toggleClass = (active: boolean) =>
    active
      ? "min-h-11 min-w-11 inline-flex items-center justify-center px-2.5 font-semibold text-white"
      : "min-h-11 min-w-11 inline-flex items-center justify-center px-2.5 text-zinc-400 hover:text-white transition-colors";

  return (
    <div className="min-h-screen bg-[#09090B]">
      {/* Minimal shell: brand mark and language toggle only — no section nav, no footer */}
      <header className="border-b border-zinc-800 bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href={`/${locale}`} className="flex items-center gap-3 text-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/White Version symbol.png"
              alt="WIZNUX"
              width={32}
              height={32}
              className="h-8 w-auto object-contain shrink-0"
            />
            <span className="flex flex-col leading-none">
              <span
                dir="ltr"
                className="font-bold text-sm tracking-[0.14em] text-white"
              >
                WIZNUX
              </span>
              <span className="text-2xs text-zinc-400 uppercase tracking-[0.16em] mt-1 whitespace-nowrap">
                {a.brandSub}
              </span>
            </span>
          </Link>

          <nav aria-label={t.a11y.lang} dir="ltr" className="flex items-center font-mono text-2xs">
            <Link
              href="/en/audit"
              hrefLang="en"
              aria-current={locale === "en" ? "page" : undefined}
              className={toggleClass(locale === "en")}
            >
              {t.lang.en}
            </Link>
            <span aria-hidden="true" className="text-zinc-700">
              /
            </span>
            <Link
              href="/ar/audit"
              hrefLang="ar"
              aria-current={locale === "ar" ? "page" : undefined}
              className={toggleClass(locale === "ar")}
            >
              {t.lang.ar}
            </Link>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero: one focal point — the URL field, above the fold on both sizes */}
        <section
          data-tone="dark"
          className="bg-[#09090B] text-white border-b border-zinc-800"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-9 pb-12 lg:pt-12 lg:pb-16">
            <div className="max-w-3xl">
              <p className="flex items-center gap-2.5 font-mono text-2xs uppercase tracking-[0.16em] text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                {a.eyebrow}
              </p>
              <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08]">
                <span className="block">{a.h1Line1}</span>
                <span className="block text-zinc-400 mt-1">{a.h1Line2}</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-zinc-300 leading-relaxed">
                {a.intro}
              </p>
            </div>

            <div className="mt-7 lg:mt-8 max-w-2xl">
              <AuditForm locale={locale} t={a} />
            </div>
          </div>
        </section>

        {/* What you get */}
        <section className="bg-white text-[#09090B] border-b border-zinc-200 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-2xs uppercase tracking-[0.16em] text-zinc-500">
                {a.what.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {a.what.title}
              </h2>
            </div>

            <ul className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200 rounded-card overflow-hidden">
              {a.what.items.map((item) => (
                <li key={item.num} className="bg-white p-6 lg:p-7">
                  <span dir="ltr" className="wz-ltr-mono font-mono text-2xs text-zinc-500">
                    {item.num}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section
          data-tone="dark"
          className="bg-[#09090B] text-white border-b border-zinc-800 py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-2xs uppercase tracking-[0.16em] text-zinc-400">
                {a.how.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {a.how.title}
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">{a.REPLY_WINDOW}</p>
            </div>

            <ol className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {a.how.steps.map((step) => (
                <li key={step.num} className="border-t border-zinc-800 pt-5">
                  <span dir="ltr" className="wz-ltr-mono font-mono text-2xs text-zinc-400">
                    {step.num}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Honesty note and closing line */}
        <section className="bg-[#FAFAFA] text-[#09090B] py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="max-w-3xl border-s-2 border-[#09090B] ps-5 sm:ps-6">
              <p className="font-mono text-2xs uppercase tracking-[0.16em] text-zinc-500">
                {a.honest.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {a.honest.title}
              </h2>
              <p className="mt-3 text-base text-zinc-700 leading-relaxed">{a.honest.body}</p>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-t border-zinc-200 pt-6">
              <span className="text-sm text-zinc-600">{a.closing.line}</span>
              <a
                href={`mailto:${site.email}`}
                dir="ltr"
                className="wz-ltr-mono text-sm font-medium text-[#09090B] underline underline-offset-4 decoration-zinc-300 hover:decoration-[#09090B] transition-colors"
              >
                {site.email}
              </a>
              <a
                href={`tel:+${site.whatsapp}`}
                dir="ltr"
                className="wz-ltr-mono text-sm font-medium text-[#09090B] underline underline-offset-4 decoration-zinc-300 hover:decoration-[#09090B] transition-colors"
              >
                {a.closing.wa}
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
