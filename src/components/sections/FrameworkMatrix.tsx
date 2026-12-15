import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { pillars } from "@/lib/framework";
import { SectionHead } from "@/components/wz/SectionHead";
import { Accordion, type AccordionItem } from "@/components/islands/Accordion";

type Props = { locale: Locale; t: Messages };

export function FrameworkMatrix({ locale, t }: Props) {
  const items: AccordionItem[] = pillars.map((pillar) => ({
    id: pillar.id,
    index: pillar.index,
    title: pillar.name[locale],
    tag: pillar.signal[locale],
    body: pillar.body[locale],
    probes: pillar.probes.map((probe) => probe[locale]),
  }));

  return (
    <section
      id="framework"
      className="border-b border-hairline"
      aria-labelledby="framework-title"
    >
      <div className="wz-container py-section">
        <SectionHead
          id="framework-title"
          kicker={t.fw.kicker}
          title={t.fw.h2}
          sub={t.fw.sub}
          className="max-w-3xl"
        />

        <div className="mt-12">
          <div className="hidden grid-cols-12 gap-6 border-t border-line pb-2 pt-2 md:grid">
            <span className="wz-label col-span-1">#</span>
            <span className="wz-label col-span-5">{t.fw.headers.pillar}</span>
            <span className="wz-label col-span-4">{t.fw.headers.signal}</span>
            <span className="wz-label col-span-2 text-end">{t.fw.headers.probe}</span>
          </div>

          <Accordion items={items} variant="pillar" probeLabel={t.fw.headers.probe} />
        </div>
      </div>
    </section>
  );
}
