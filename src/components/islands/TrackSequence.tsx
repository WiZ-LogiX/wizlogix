"use client";

import { useId, useRef, useState } from "react";
import type { Messages } from "@/i18n/messages";

type Entry = Messages["tracks"]["entry"];
type Item = Messages["tracks"]["items"][number];

type Step = {
  id: string;
  code: string;
  index: string;
  title: string;
  tag: string;
  body: string;
  rows: string[];
  rowsLabel: string;
};

type Props = {
  entry: Entry;
  items: Item[];
  serviceLabel: string;
  auditLabel: string;
  hint: string;
};

export function TrackSequence({ entry, items, serviceLabel, auditLabel, hint }: Props) {
  const baseId = useId();
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const steps: Step[] = [
    {
      id: "step-00",
      code: entry.code,
      index: entry.index,
      title: entry.title,
      tag: entry.tag,
      body: entry.body,
      rows: entry.facts,
      rowsLabel: auditLabel,
    },
    ...items.map((item) => ({
      id: item.id,
      code: item.code,
      index: item.index,
      title: item.title,
      tag: item.tag,
      body: item.body,
      rows: item.services,
      rowsLabel: serviceLabel,
    })),
  ];

  const [openId, setOpenId] = useState(steps[0].id);
  const open = steps.find((step) => step.id === openId) ?? steps[0];

  return (
    <div className="mt-14">
      <div role="group" aria-label={hint} className="grid border-t border-hairline-soft md:grid-cols-4">
        {steps.map((step) => {
          const active = step.id === openId;
          return (
            <button
              key={step.id}
              id={`${baseId}-${step.id}`}
              ref={(node) => {
                buttonRefs.current[step.id] = node;
              }}
              type="button"
              aria-expanded={active}
              aria-controls={`${baseId}-panel`}
              onClick={() => setOpenId(step.id)}
              className={`group relative flex min-h-[112px] w-full flex-col items-start gap-3 border-b border-hairline-soft px-0 py-6 text-start transition-colors duration-200 md:border-b-0 md:border-s md:px-6 md:first:border-s-0 md:first:ps-0 md:last:pe-0 ${
                active ? "text-ink" : "text-ink-3 hover:text-ink-2"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 hidden h-px md:block ${
                  active ? "bg-ink" : "bg-transparent transition-colors duration-200 group-hover:bg-ink-3"
                }`}
              />
              <span className="flex w-full items-center justify-between gap-3">
                <span className="wz-num text-xs tracking-[0.08em]">{step.code}</span>
                <span className="wz-num text-2xs text-ink-3">
                  {active ? "−" : "+"}
                </span>
              </span>
              <span className="font-[family-name:var(--font-display)] text-lg leading-tight tracking-[-0.01em] text-balance">
                {step.title}
              </span>
              <span className="wz-num text-2xs uppercase tracking-[0.12em] text-ink-3">
                {step.tag}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="region"
        aria-labelledby={`${baseId}-${open.id}`}
        className="wz-card mt-6 overflow-hidden"
      >
        <div key={open.id} className="wz-anim-rise grid gap-8 p-6 md:grid-cols-12 md:p-8">
          <div className="md:col-span-5">
            <p className="wz-num text-xs text-ink-3">{open.code}</p>
            <h3 className="wz-h3 mt-4 text-2xl text-balance">{open.title}</h3>
            <p className="wz-body mt-4 max-w-[44ch]">{open.body}</p>
          </div>
          <div className="md:col-span-7">
            <p className="wz-label border-b border-hairline-soft pb-3">{open.rowsLabel}</p>
            <ol className="divide-y divide-hairline-soft">
              {open.rows.map((row, index) => (
                <li key={row} className="flex items-baseline gap-4 py-3">
                  <span className="wz-num text-2xs text-ink-3" dir="ltr">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed text-ink-2">{row}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
