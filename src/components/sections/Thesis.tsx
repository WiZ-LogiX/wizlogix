import type { Messages } from "@/i18n/messages";
import { SectionHead } from "@/components/wz/SectionHead";
import { RevealGroup } from "@/components/islands/RevealGroup";

type Props = { t: Messages };

export function Thesis({ t }: Props) {
  return (
    <section
      id="thesis"
      className="border-b border-hairline"
      aria-labelledby="thesis-title"
    >
      <div className="wz-container grid gap-14 py-section lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <SectionHead
            id="thesis-title"
            kicker={t.thesis.kicker}
            title={t.thesis.h2}
            sub={t.thesis.sub}
          />

          <div className="mt-12">
            <p className="wz-label border-t border-line pt-4">{t.thesis.antiEyebrow}</p>
            <RevealGroup className="mt-5 space-y-6" as="ul">
              {t.thesis.anti.map((item) => (
                <li key={item.title} className="wz-reveal-item border-s border-line ps-5">
                  <h3 className="text-[15px] font-medium text-ink">{item.title}</h3>
                  <p className="mt-1.5 max-w-[46ch] text-[13px] leading-relaxed text-ink-3">
                    {item.body}
                  </p>
                </li>
              ))}
            </RevealGroup>
          </div>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <div className="space-y-10">
            {t.thesis.groups.map((group) => (
              <div key={group.title}>
                <h3 className="wz-label border-t border-line pt-4">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 text-[15px] text-ink-2"
                    >
                      <span aria-hidden="true" className="text-ink-3">
                        +
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
