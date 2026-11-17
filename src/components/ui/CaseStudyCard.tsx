import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import type { CaseStudy } from "@/content/case-studies";
import { getDictionary } from "@/lib/i18n";

const dict = getDictionary();

export function CaseStudyCard({
  study,
  index,
}: {
  study: CaseStudy;
  index: number;
}) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="facet-cut group relative flex h-full flex-col border border-graphite bg-surface p-7 transition-all duration-500 hover:border-bronze/45 hover:bg-surface-2 md:p-9"
    >
      {/* index + meta */}
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
        <span>{String(index + 1).padStart(2, "0")} / {study.sector}</span>
        <span>{study.year}</span>
      </div>

      {/* title */}
      <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-tight text-white md:text-[1.7rem]">
        {study.title}
      </h3>
      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-silver-2">
        {study.client}
      </p>

      {/* summary */}
      <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-silver">
        {study.summary}
      </p>

      {/* metrics */}
      <div className="mt-7 grid grid-cols-3 gap-px border border-graphite bg-graphite">
        {study.metrics.map((m) => (
          <div key={m.label} className="bg-surface px-3 py-4 text-center">
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {m.value}
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              {m.label}
            </p>
          </div>
        ))}
      </div>

      {/* cta row */}
      <div className="mt-7 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver-2 transition-colors duration-300 group-hover:text-bronze-light">
          {dict.featuredWork.viewCase}
        </span>
        <span className="text-silver-2 transition-all duration-300 group-hover:translate-x-1 group-hover:text-bronze-light">
          <Arrow />
        </span>
      </div>

      {/* hover accent — bronze corner glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-px -right-px h-10 w-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(212,180,131,0.18), transparent 70%)",
        }}
      />
    </Link>
  );
}
