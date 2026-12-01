import type { Messages } from "@/i18n/messages";
import { SectionHead } from "@/components/wz/SectionHead";
import { RevealGroup } from "@/components/islands/RevealGroup";

type Props = { t: Messages };

export function OperatorDepth({ t }: Props) {
  return (
    <section
      id="depth"
      className="relative border-b border-hairline bg-obsidian-alt"
      aria-labelledby="depth-title"
    >
      <div className="wz-container grid gap-12 py-section lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionHead
            id="depth-title"
            kicker={t.ops.kicker}
            title={t.ops.h2}
            sub={t.ops.sub}
          />
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <RevealGroup className="border-t border-line" as="dl">
            {t.ops.stats.map((stat) => (
              <div
                key={stat.label}
                className="wz-reveal-item grid grid-cols-[auto_1fr] items-baseline gap-6 border-b border-hairline py-6 first:pt-5"
              >
                <dd className="wz-num text-4xl leading-none text-ink md:text-5xl">
                  {stat.value}
                </dd>
                <dt className="max-w-[28ch] text-[13px] leading-relaxed text-ink-3">
                  {stat.label}
                </dt>
              </div>
            ))}
          </RevealGroup>
          <p className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-ink-3">
            {t.ops.note}
          </p>
        </div>
      </div>
    </section>
  );
}
