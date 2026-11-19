import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MetricValue } from "@/components/ui/MetricValue";
import type { Dictionary } from "@/dictionaries/en";

type StatsProps = {
  dict: Dictionary;
};

export function Stats({ dict }: StatsProps) {
  return (
    <section className="border-t border-graphite py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionLabel>{dict.stats.label}</SectionLabel>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-px border border-graphite bg-graphite md:grid-cols-4">
          {dict.stats.items.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={0.08 * i}
              className="bg-void px-6 py-9 text-center"
            >
              <MetricValue
                value={stat.value}
                className="block font-display text-4xl font-bold tracking-tight text-white md:text-5xl"
              />
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}