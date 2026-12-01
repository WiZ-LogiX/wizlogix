"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Platform } from "@/lib/platforms";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

type Props = {
  platforms: Platform[];
  locale: Locale;
  headers: Messages["plat"]["headers"];
  rowLabels: readonly string[];
  statusLive: string;
  statusBuilding: string;
};

export function PlatformTabs({
  platforms,
  locale,
  headers,
  rowLabels,
  statusLive,
  statusBuilding,
}: Props) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const applyHash = () => {
      const id = window.location.hash.replace("#", "");
      const index = platforms.findIndex((platform) => platform.id === id);
      if (index >= 0) setActive(index);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [platforms]);

  const select = (index: number, moveFocus = false) => {
    setActive(index);
    const platform = platforms[index];
    if (platform) {
      window.history.replaceState(null, "", `#${platform.id}`);
    }
    if (moveFocus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const nextKey = locale === "ar" ? "ArrowLeft" : "ArrowRight";
    const prevKey = locale === "ar" ? "ArrowRight" : "ArrowLeft";
    if (event.key === nextKey) {
      event.preventDefault();
      select((active + 1) % platforms.length, true);
    } else if (event.key === prevKey) {
      event.preventDefault();
      select((active - 1 + platforms.length) % platforms.length, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      select(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      select(platforms.length - 1, true);
    }
  };

  const current = platforms[active] ?? platforms[0];

  return (
    <div>
      <div
        role="tablist"
        aria-label={headers.spec}
        className="wz-tab-rail flex overflow-x-auto border border-line bg-obsidian-alt"
        style={
          {
            "--tab-count": platforms.length,
            "--tab-index": active,
          } as CSSProperties
        }
      >
        <span className="wz-tab-indicator" aria-hidden="true" />
        {platforms.map((platform, index) => {
          const selected = index === active;
          return (
            <button
              key={platform.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              role="tab"
              id={`tab-${platform.id}`}
              aria-selected={selected}
              aria-controls={`panel-${platform.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={onKeyDown}
              className={`relative flex min-h-12 flex-1 items-center gap-2 whitespace-nowrap border-e border-line px-4 text-start font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-200 last:border-e-0 ${
                selected ? "bg-wash text-ink" : "text-ink-3 hover:bg-wash hover:text-ink"
              }`}
            >
              <span aria-hidden="true" className={selected ? "opacity-80" : "opacity-50"}>
                {platform.index}
              </span>
              {platform.name}
            </button>
          );
        })}
      </div>

      {current ? (
        <div
          key={current.id}
          role="tabpanel"
          id={`panel-${current.id}`}
          aria-labelledby={`tab-${current.id}`}
          tabIndex={0}
          className="wz-panel-in wz-sheen border border-t-0 border-line bg-obsidian-alt"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline px-5 py-5 sm:px-6">
            <div className="flex items-baseline gap-4">
              <span className="wz-num text-[11px] text-ink-3" aria-hidden="true">
                {current.index}
              </span>
              <h3 className="wz-h3 text-2xl">{current.name}</h3>
              <p className="wz-label">{current.desc[locale]}</p>
            </div>
            <p
              className={`wz-chip ${
                current.status === "live" ? "border-ink-3 text-ink" : "text-ink-3"
              }`}
            >
              <span
                className={current.status === "live" ? "wz-beacon" : "h-1.5 w-1.5 rounded-full border border-ink-3"}
                aria-hidden="true"
              />
              {current.status === "live" ? statusLive : statusBuilding}
            </p>
          </div>

          <dl>
            {current.specs.map((spec, index) => (
              <div
                key={rowLabels[index] ?? index}
                className="wz-cascade grid gap-2 border-b border-hairline-soft bg-obsidian-alt px-5 py-4 last:border-b-0 md:grid-cols-12 md:gap-6 md:px-6"
                style={{ "--i": index } as CSSProperties}
              >
                <dt className="wz-label md:col-span-3 md:pt-0.5">{rowLabels[index]}</dt>
                <dd className="text-[15px] leading-relaxed text-ink-2 md:col-span-9">
                  {spec[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </div>
  );
}
