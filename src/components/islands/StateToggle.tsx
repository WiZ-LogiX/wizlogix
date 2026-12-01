"use client";

import { useState } from "react";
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
        <div className="grid grid-cols-1 gap-1 min-[420px]:grid-cols-2" role="group" aria-label={t.live}>
          <button
            type="button"
            aria-pressed={mode === "without"}
            onClick={() => select("without")}
            className={`min-h-11 rounded-[10px] px-2 text-center font-mono text-[10px] uppercase leading-tight tracking-[0.12em] transition-colors duration-150 ${
              mode === "without"
                ? "bg-ink text-obsidian"
                : "text-ink-3 hover:bg-wash hover:text-ink"
            }`}
          >
            <span className="block">{t.without}</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === "with"}
            onClick={() => select("with")}
            className={`min-h-11 rounded-[10px] px-2 text-center font-mono text-[10px] uppercase leading-tight tracking-[0.12em] transition-colors duration-150 ${
              mode === "with"
                ? "bg-ink text-obsidian"
                : "text-ink-3 hover:bg-wash hover:text-ink"
            }`}
          >
            <span className="block">{t.with}</span>
          </button>
        </div>
      </div>

      <div className="hidden grid-cols-2 gap-x-2 border-y border-hairline-soft px-5 py-2.5 md:grid lg:grid-cols-[1.4fr_1fr_1fr]">
        <span className="hidden text-[10px] lg:block">&nbsp;</span>
        <span className="wz-label min-w-0 text-[10px] leading-tight">{t.without}</span>
        <span className="wz-label min-w-0 text-[10px] leading-tight">{t.with}</span>
      </div>

      <ul>
        {ledger.rows.map((row) => (
          <li
            key={row.label}
            className="border-b border-hairline-soft px-5 py-3 last:border-b-0 lg:grid lg:grid-cols-[1.4fr_1fr_1fr] lg:items-center lg:gap-x-2"
          >
            <span className="block text-[13px] leading-relaxed text-ink-2 lg:min-w-0">
              {row.label}
            </span>
            <div className="mt-3 grid grid-cols-1 gap-y-1.5 lg:contents">
              <span
                className={`wz-num block min-w-0 rounded px-1.5 py-1 text-[11px] leading-normal transition-colors duration-200 ${
                  mode === "without" ? "bg-wash text-ink" : "text-ink-3 opacity-45"
                }`}
              >
                {row.without}
              </span>
              <span
                className={`wz-num block min-w-0 rounded px-1.5 py-1 text-[11px] leading-normal transition-colors duration-200 ${
                  mode === "with" ? "bg-wash text-ink" : "text-ink-3 opacity-45"
                }`}
              >
                {row.with}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-4 border-t border-hairline px-5 py-3">
        <span className="wz-label text-[9px]">{ledger.meta}</span>
        <span className="wz-label text-[9px]">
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
