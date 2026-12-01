"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import {
  demoStates,
  total,
  verdictOf,
  weights,
  type DemoState,
  type ScoreKey,
} from "@/lib/scorecard";

type Props = {
  t: Messages["score"];
  locale: Locale;
};

const keys: ScoreKey[] = ["budget", "urgency", "intent", "completeness"];

/** Counts 0–100 in 650ms on an ease-out-expo curve, synced with the bars. */
function useCountUp(target: number, duration = 650) {
  const [value, setValue] = useState(target);
  const shown = useRef(target);
  const frame = useRef(0);

  useEffect(() => {
    const from = shown.current;
    if (from === target) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame.current = requestAnimationFrame(() => {
        shown.current = target;
        setValue(target);
      });
      return;
    }

    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const next = Math.round(from + (target - from) * eased);
      shown.current = next;
      setValue(next);
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };

    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [target, duration]);

  return value;
}

export function ScorecardDemo({ t, locale }: Props) {
  const [stateId, setStateId] = useState<DemoState["id"]>("qualified");
  const [killOverride, setKillOverride] = useState<boolean | null>(null);

  const state = demoStates.find((item) => item.id === stateId) ?? demoStates[0];

  const raw = total(state.points);
  const autoKill = state.points.intent === 0;
  const killed = killOverride ?? !state.killArmed;
  const killTripped = autoKill || killed;
  const score = killTripped ? Math.min(15, raw) : raw;
  const verdict = verdictOf(score, killTripped);
  const displayScore = useCountUp(score);

  const verdictLabel = useMemo(() => {
    if (verdict === "cold") return t.chips.cold;
    if (verdict === "escalated") return t.chips.escalated;
    return t.chips.qualified;
  }, [verdict, t]);

  const selectState = (id: DemoState["id"]) => {
    setStateId(id);
    setKillOverride(null);
  };

  return (
    <div className="wz-card wz-sheen relative overflow-hidden">
      <div className="flex h-16 items-center justify-between gap-4 border-b border-hairline px-5 sm:px-6">
        <p className="wz-label flex items-center gap-2">
          <span aria-hidden="true">SYN-01</span>
          <span aria-hidden="true" className="text-line">
            /
          </span>
          SCORECARD
        </p>
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
          <span className="wz-pulse" aria-hidden="true" />
          {t.total}
        </p>
      </div>

      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-3 gap-1" role="group" aria-label={t.caption}>
          {demoStates.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === stateId}
              onClick={() => selectState(item.id)}
              className={`min-h-11 rounded-[10px] px-2 font-mono text-[10px] uppercase leading-tight tracking-[0.08em] transition-colors duration-150 sm:text-[10px] ${
                item.id === stateId
                  ? "bg-ink text-obsidian"
                  : "text-ink-3 hover:bg-wash hover:text-ink"
              }`}
            >
              {t.demoStates[item.id]}
            </button>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
          <p className="flex items-end gap-2">
            <output
              aria-label={`${t.total}: ${score} / 100`}
              className="wz-num block text-[64px] leading-[0.85] text-ink [font-variant-numeric:tabular-nums]"
            >
              {displayScore}
            </output>
            <span className="wz-label pb-1.5">/100</span>
          </p>
          <p key={verdictLabel} className="wz-flip wz-chip border-ink-3 text-ink" aria-live="polite">
            {verdictLabel}
          </p>
        </div>

        <dl className="mt-8 space-y-4">
          {keys.map((key) => {
            const value = state.points[key];
            const weight = weights[key];
            return (
              <div key={key}>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[13px] text-ink-2">{t.labels[key]}</dt>
                  <dd className="wz-num text-[11px] text-ink-3">
                    {value}
                    <span className="text-ink-3"> / {weight}</span>
                  </dd>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-2 h-px w-full overflow-hidden bg-line"
                >
                  <div
                    className="h-full w-full bg-ink transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      transform: `scaleX(${value / weight})`,
                      transformOrigin: locale === "ar" ? "right" : "left",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </dl>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-hairline pt-5">
          <div>
            <p className="wz-label">{t.kill}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
              {killTripped ? t.tripped : t.armed}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={!killTripped}
            aria-label={t.kill}
            disabled={autoKill}
            onClick={() => setKillOverride(!killTripped)}
            className={`relative h-6 w-11 rounded-pill border transition-colors duration-150 ${
              killTripped ? "border-ink-3 bg-obsidian" : "border-ink bg-ink"
            } disabled:opacity-40`}
          >
            <span
              className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full transition-[inset-inline-start] duration-200 ${
                killTripped
                  ? "start-1 bg-ink-3"
                  : "end-1 bg-obsidian"
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {killTripped ? (
          <p className="mt-4 border-s border-line ps-4 text-[12px] leading-relaxed text-ink-3">
            {t.killNote}
          </p>
        ) : null}
      </div>

      <p className="border-t border-hairline px-5 py-3 font-mono text-[10px] leading-relaxed text-ink-3 sm:px-6">
        {t.caption}
      </p>
    </div>
  );
}
