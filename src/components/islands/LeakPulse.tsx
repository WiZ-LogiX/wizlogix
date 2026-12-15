"use client";

import { useId, useMemo, useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import type { Messages } from "@/i18n/messages";

type Symptom = Messages["pulse"]["symptoms"][number];

type Props = {
  t: Messages["pulse"];
  groups: Messages["pulse"]["groups"];
};

const RADIUS = 64;
const CIRC = 2 * Math.PI * RADIUS;

export function LeakPulse({ t, groups }: Props) {
  const [selected, setSelected] = useState<string[]>(t.defaultIds);
  const labelId = useId();

  const total = t.symptoms.length;
  const count = selected.length;
  const health = Math.round(100 * (1 - count / total));
  const status = count === 0 ? "healthy" : count <= 2 ? "leaking" : "critical";
  const offset = CIRC * (1 - health / 100);

  const byGroup = useMemo(() => {
    const bucket: Record<string, Symptom[]> = {};
    for (const symptom of t.symptoms) {
      bucket[symptom.track] = bucket[symptom.track] ?? [];
      bucket[symptom.track].push(symptom);
    }
    return bucket;
  }, [t.symptoms]);

  const toggle = (id: string) => {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const reset = () => setSelected(t.defaultIds);

  const send = () => {
    const labels = t.symptoms
      .filter((symptom) => selected.includes(symptom.id))
      .map((symptom) => symptom.label);
    document.dispatchEvent(
      new CustomEvent("wz:leakpulse", { detail: { labels, health, status } }),
    );
  };

  return (
    <div className="border border-line bg-paper-2">
      <div className="grid lg:grid-cols-12">
        <div className="relative overflow-hidden bg-obsidian p-6 text-white sm:p-8 lg:col-span-4">
          <div
            aria-hidden="true"
            className="wz-grid-bg wz-grid-bg--dark absolute inset-0 opacity-50"
          />
          <div className="relative">
            <p className="wz-label text-zinc-400">{t.ringLabel}</p>

            <div className="mt-5 flex items-center gap-6 sm:gap-8 lg:flex-col lg:items-start">
              <div className="relative h-[132px] w-[132px] shrink-0">
                <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="80"
                    cy="80"
                    r={RADIUS}
                    fill="none"
                    stroke="#ffffff1f"
                    strokeWidth="5"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r={RADIUS}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="5"
                    strokeLinecap="butt"
                    strokeDasharray={CIRC}
                    strokeDashoffset={offset}
                    className="wz-ring"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    dir="ltr"
                    className="wz-num text-[34px] leading-none tracking-[-0.04em] text-white"
                  >
                    {health}%
                  </span>
                  <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-400">
                    {t.status[status]}
                  </span>
                </div>
              </div>

              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 border border-white/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-white wz-pulse-dot" />
                  {t.status[status]}
                </span>
                <p
                  className="mt-4 max-w-[32ch] text-[12.5px] leading-relaxed text-zinc-400"
                  id={labelId}
                >
                  {t.statusNote[status]}
                </p>
              </div>
            </div>

            <p className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400">
              <span>{t.selectedLabel}</span>
              <bdi className="wz-num text-white">
                {count} {t.of} {total}
              </bdi>
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-[13px] text-ink-2">{t.hint}</p>
            <button
              type="button"
              onClick={reset}
              disabled={count === t.defaultIds.length && t.defaultIds.every((id) => selected.includes(id))}
              className="inline-flex min-h-9 items-center gap-1.5 border-b border-transparent font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3 transition-colors duration-150 hover:border-obsidian hover:text-ink disabled:cursor-default disabled:opacity-40 disabled:hover:border-transparent"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              {t.reset}
            </button>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {(["track-01", "track-02", "track-03"] as const).map((track) => (
              <fieldset key={track} className="min-w-0">
                <legend className="wz-label">{groups[track]}</legend>
                <div className="mt-3 space-y-2">
                  {(byGroup[track] ?? []).map((symptom) => {
                    const active = selected.includes(symptom.id);
                    return (
                      <button
                        key={symptom.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggle(symptom.id)}
                        className={`flex min-h-[52px] w-full items-start gap-2.5 border px-3 py-2.5 text-start transition-colors duration-150 ${
                          active
                            ? "border-obsidian bg-obsidian text-white"
                            : "border-line bg-paper text-ink-2 hover:border-obsidian"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center border ${
                            active ? "border-white bg-white" : "border-zinc-300 bg-transparent"
                          }`}
                        >
                          {active ? (
                            <Check className="h-3 w-3 text-obsidian" strokeWidth={3} />
                          ) : null}
                        </span>
                        <span className="text-[12px] leading-snug">{symptom.label}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <p aria-live="polite" className="sr-only">
            {`${count} ${t.of} ${total} · ${health}% · ${t.status[status]}`}
          </p>

          <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[42ch] text-[11px] leading-relaxed text-ink-3">{t.note}</p>
            <a
              href="#intake"
              onClick={send}
              className="wz-btn wz-btn--primary shrink-0"
              aria-describedby={labelId}
            >
              {t.cta}
              <ArrowRight className="wz-arrow h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
