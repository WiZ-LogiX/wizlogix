import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CtaBand } from "@/components/sections/CtaBand";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary();

export const metadata: Metadata = {
  title: "About",
  description:
    "Wiz Logix is named for intelligence — the wolf hunts in systems. Strategic thinking, systematic execution, and operating principles that keep systems running long after launch.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-32 pb-24 md:pt-40">
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <Reveal className="max-w-3xl">
            <SectionLabel>{dict.about.label}</SectionLabel>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
              {dict.about.title}
            </h1>
          </Reveal>

          {/* philosophy — text + wolf */}
          <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <Reveal>
              <SectionLabel>{dict.about.philosophyLabel}</SectionLabel>
              <p className="mt-6 font-display text-xl leading-relaxed text-white md:text-2xl">
                {dict.about.philosophy1}
              </p>
              <p className="mt-6 text-base leading-relaxed text-silver md:text-lg">
                {dict.about.philosophy2}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative mx-auto max-w-md">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(198,202,209,0.06), transparent 60%)",
                  }}
                />
                <Image
                  src="/brand/wolf-logo-transparent.png"
                  alt=""
                  width={464}
                  height={503}
                  className="relative w-full h-auto grayscale"
                />
              </div>
            </Reveal>
          </div>

          {/* operating principles */}
          <Reveal delay={0.1} className="mt-24">
            <SectionLabel>{dict.about.valuesLabel}</SectionLabel>
            <div className="mt-8 grid gap-px border border-graphite bg-graphite sm:grid-cols-2">
              {dict.about.values.map((v) => (
                <div
                  key={v.name}
                  className="group bg-void p-8 transition-colors duration-500 hover:bg-surface md:p-10"
                >
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden
                      className="inline-block h-2.5 w-2.5 shrink-0 rotate-45 bg-silver-2 transition-colors duration-500 group-hover:bg-white"
                    />
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">
                      {v.name}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-silver md:text-[15px]">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
