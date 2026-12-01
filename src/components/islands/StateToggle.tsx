"use client";

import { useState, type CSSProperties } from "react";
import type { Messages } from "@/i18n/messages";
import { fill } from "@/i18n/messages";

type Props = {
  t: Messages["toggle"];
  ledger: Messages["ledger"];
};

export function StateToggle({ t, ledger }: Props) {
  const [mode, setMode] = useState<"without" | "with">("with");


  const activeCopy = mode === "with" ? t.with : t.without;
  const [hasToggled, setHasToggled] = useState(false);
  const select = (next: "without" | "with") => {
    setMode(next);
    setHasToggled(true);
  };

  return (
    <div className="wz-card wz-sheen relative overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-4">
        <p className="wz-label">{ledger.eyebrow}</p>
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
          <span className="wz-pulse" aria-hidden="true" />
          {t.live}
        </p>
      </div>

      <div className="p-2">
        <div className="wz-toggle" role="group" aria-label={t.live}>
          <button
            type="button"
            aria-pressed={mode === "without"}
            onClick={() => select("without")}
            className={`min-h-11 rounded-[10px] px-2 text-center font-mono text-[10px] uppercase leading-tight tracking-[0.12em] transition-colors duration-200 ${
              mode === "without"
                ? "bg-ink text-obsidian"
                : "text-ink-2 hover:bg-wash hover:text-ink"
            }`}
          >
            <span className="block min-w-0 [overflow-wrap:anywhere]">{t.without}</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === "with"}
            onClick={() => select("with")}
            className={`min-h-11 rounded-[10px] px-2 text-center font-mono text-[10px] uppercase leading-tight tracking-[0.12em] transition-colors duration-200 ${
              mode === "with"
                ? "bg-ink text-obsidian"
                : "text-ink-2 hover:bg-wash hover:text-ink"
            }`}
          >
            <span className="block min-w-0 [overflow-wrap:anywhere]">{t.with}</span>
          </button>
        </div>
      </div>

      <div className="hidden gap-x-3 border-y border-hairline-soft px-5 py-2.5 sm:grid sm:grid-cols-[1.4fr_1fr_1fr]">
        <span aria-hidden="true" />
        <span className="wz-label min-w-0 text-[10px] leading-tight !text-ink-2">{t.without}</span>
        <span className="wz-label min-w-0 text-[10px] leading-tight !text-ink-2">{t.with}</span>
      </div>

      <ul key={mode}>
        {ledger.rows.map((row, i) => (
          <li
            key={row.label}
            className="wz-cascade grid grid-cols-[1fr_1fr] gap-x-3 gap-y-1.5 border-b border-hairline-soft px-5 py-3 last:border-b-0 sm:grid-cols-[1.4fr_1fr_1fr] sm:items-center"
            style={{ "--i": i } as CSSProperties}
          >
            <span className="col-span-2 min-w-0 text-[13px] leading-relaxed text-ink-2 sm:col-span-1">
              {row.label}
            </span>
            <span
              className={`wz-num block min-w-0 overflow-hidden rounded px-1.5 py-1 text-[11px] leading-normal transition-colors duration-200 [overflow-wrap:anywhere] ${
                mode === "without" ? "bg-wash text-ink" : "text-ink-2"
              }`}
            >
              {row.without}
            </span>
            <span
              className={`wz-num block min-w-0 overflow-hidden rounded px-1.5 py-1 text-[11px] leading-normal transition-colors duration-200 [overflow-wrap:anywhere] ${
                mode === "with" ? "bg-wash text-ink" : "text-ink-2"
              }`}
            >
              {row.with}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-4 border-t border-hairline px-5 py-3">
        <span className="wz-label text-[10px]">{ledger.meta}</span>
        <span className="wz-label text-[10px]">
          <span aria-hidden="true">{mode === "with" ? "02" : "01"}</span> / 02
        </span>
      </div>

      {hasToggled && (
        <p aria-live="polite" className="sr-only">
          {fill(t.announce, { state: activeCopy })}
        </p>
      )}
    </div>
  );
}
