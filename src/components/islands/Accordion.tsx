"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PlusGlyph } from "@/components/wz/Glyphs";

export type AccordionItem = {
  id: string;
  index?: string;
  title: string;
  tag?: string;
  body: string;
  probes?: string[];
};

type Props = {
  items: AccordionItem[];
  variant: "pillar" | "faq";
  probeLabel?: string;
};

export function Accordion({ items, variant, probeLabel }: Props) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const rows = Array.from(root.querySelectorAll<HTMLElement>(".wz-reveal-item"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rows.forEach((row) => {
        row.dataset.shown = "true";
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const row = entry.target as HTMLElement;
          row.style.setProperty("--reveal-delay", `${Number(row.dataset.revealIndex ?? 0) * 50}ms`);
          row.dataset.shown = "true";
          observer.unobserve(row);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.12 },
    );

    rows.forEach((row, index) => {
      row.dataset.revealIndex = String(index);
      observer.observe(row);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={variant === "pillar" ? "border-b border-hairline" : "border-t border-hairline"}
    >
      {items.map((item) => {
        const open = openId === item.id;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id} className="wz-reveal-item border-t border-hairline first:border-t-0">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className={`group flex w-full items-center gap-4 py-5 text-start transition-colors duration-150 hover:bg-wash-soft ${
                  variant === "pillar" ? "md:grid md:grid-cols-12 md:gap-6" : ""
                }`}
              >
                {variant === "pillar" ? (
                  <>
                    <span className="wz-num w-8 shrink-0 text-[11px] text-ink-3">
                      {item.index}
                    </span>
                    <span className="flex-1 text-[17px] leading-snug text-ink md:col-span-5">
                      {item.title}
                    </span>
                    <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3 md:col-span-4 md:block">
                      {item.tag}
                    </span>
                    <span className="ms-auto text-ink-3 md:col-span-1 md:justify-self-end">
                      <PlusGlyph
                        className={`h-4 w-4 transition-transform duration-200 ${
                          open ? "rotate-45" : ""
                        }`}
                      />
                    </span>
                  </>
                ) : (
                  <>
                    <span className="flex-1 text-[16px] leading-snug text-ink">{item.title}</span>
                    <span className="ms-4 text-ink-3">
                      <PlusGlyph
                        className={`h-4 w-4 transition-transform duration-200 ${
                          open ? "rotate-45" : ""
                        }`}
                      />
                    </span>
                  </>
                )}
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out)]"
              style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className="pb-6 md:ps-12">
                  <p className="wz-body max-w-prose">{item.body}</p>
                  {item.probes?.length ? (
                    <dl className="mt-5 space-y-3">
                      {item.probes.map((probe) => (
                        <div key={probe} className="flex gap-3">
                          <dt className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                            {probeLabel}
                          </dt>
                          <dd className="text-[14px] leading-relaxed text-ink-2">{probe}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
