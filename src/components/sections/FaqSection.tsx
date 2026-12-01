import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { Accordion, type AccordionItem } from "@/components/islands/Accordion";

type Props = { locale: Locale; t: Messages };

export function FaqSection({ locale, t }: Props) {
  const items: AccordionItem[] = t.faq.items.map((item, index) => ({
    id: `faq-${index + 1}`,
    title: item.q,
    body: item.a,
  }));

  return (
    <section id="faq" className="border-b border-hairline" aria-labelledby="faq-title">
      <div className="wz-container grid gap-10 py-section lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="wz-kicker flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            {t.faq.kicker}
          </p>
          <h2 id="faq-title" className="wz-h2 mt-5 max-w-[16ch]">
            {t.faq.h2}
          </h2>
          <p className="mt-6 max-w-[32ch] text-[13px] leading-relaxed text-ink-3">
            {t.diag.intro}
          </p>
          <Link
            href={`/${locale}/diagnostic`}
            className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink underline decoration-line underline-offset-8 transition-colors hover:decoration-ink"
          >
            {t.nav.ctaShort}
          </Link>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion items={items} variant="faq" />
        </div>
      </div>
    </section>
  );
}
