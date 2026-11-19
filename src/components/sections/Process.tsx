import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/dictionaries/en";

type ProcessProps = {
  dict: Dictionary;
};

export function Process({ dict }: ProcessProps) {
  const phases = [dict.process.phase1, dict.process.phase2];

  return (
    <section className="relative overflow-hidden border-t border-graphite py-24 md:py-32">
      {/* faint wolf watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 left-1/2 w-[42rem] max-w-[90vw] -translate-x-1/2 opacity-[0.04]"
      >
        <Image
          src="/brand/wolf-logo-transparent.png"
          alt=""
          width={464}
          height={503}
          className="h-auto w-full grayscale"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <SectionLabel>{dict.process.label}</SectionLabel>
          <h2 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            {dict.process.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-silver md:text-lg">
            {dict.process.sub}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px border border-graphite bg-graphite md:grid-cols-2">
          {phases.map((phase, pi) => (
            <Reveal
              key={phase.name}
              delay={0.12 * pi}
              className="relative bg-void p-8 md:p-11"
            >
              {/* phase header */}
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-graphite-2 font-mono text-xs text-silver">
                  {pi + 1}
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
                    {dict.process.phaseLabel} 0{pi + 1}
                  </p>
                  <h3 className="font-display text-xl font-bold tracking-tight text-white md:text-2xl">
                    {phase.name}
                  </h3>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-silver md:text-[15px]">
                {phase.desc}
              </p>

              {/* steps */}
              <div className="mt-9 space-y-px bg-graphite">
                {phase.steps.map((step, si) => (
                  <div
                    key={step.name}
                    className="group flex gap-5 bg-void p-5 transition-colors duration-500 hover:bg-surface"
                  >
                    <span className="font-mono text-[11px] text-silver-2" dir="ltr">
                      {pi + 1}.{si + 1}
                    </span>
                    <div>
                      <h4 className="font-display text-base font-semibold tracking-tight text-white">
                        {step.name}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-silver">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}