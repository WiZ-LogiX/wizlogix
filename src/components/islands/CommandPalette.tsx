"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SearchGlyph } from "@/components/wz/Glyphs";

export type PaletteItem = {
  id: string;
  label: string;
  group: string;
  href: string;
};

type Props = {
  items: PaletteItem[];
  labels: { label: string; placeholder: string; empty: string; hint: string };
};

export function CommandPalette({ items, labels }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") close();
    };
    const onOpenEvent = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("wz:palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wz:palette", onOpenEvent);
    };
  }, [close]);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(timer);
      document.documentElement.style.overflow = previous;
      lastFocus.current?.focus?.();
    };
  }, [open]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      `${item.label} ${item.group}`.toLowerCase().includes(needle),
    );
  }, [items, query]);

  const activeIndex = filtered.length ? Math.min(active, filtered.length - 1) : 0;

  const go = (item: PaletteItem) => {
    close();
    router.push(item.href);
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => (filtered.length ? (value + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) =>
        filtered.length ? (value - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (event.key === "Enter") {
      const item = filtered[activeIndex];
      if (item) {
        event.preventDefault();
        go(item);
      }
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-obsidian/80 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={close}
      role="presentation"
    >
      <dialog
        open
        aria-modal="true"
        aria-label={labels.label}
        className="wz-card static m-0 w-full max-w-xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="wz-label border-b border-hairline px-4 py-2.5">{labels.label}</p>

        <div className="flex items-center gap-3 border-b border-hairline px-4">
          <SearchGlyph className="h-4 w-4 shrink-0 text-ink-3" />
          <input
            ref={inputRef}
            id="wz-palette-input"
            role="combobox"
            aria-expanded="true"
            aria-controls="wz-palette-list"
            aria-activedescendant={
              filtered[activeIndex] ? `wz-option-${filtered[activeIndex].id}` : undefined
            }
            aria-label={labels.label}
            placeholder={labels.placeholder}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKeyDown}
            className="h-14 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-3"
          />
          <kbd className="wz-chip shrink-0 px-2 py-1 text-[10px]">ESC</kbd>
        </div>

        <ul
          id="wz-palette-list"
          role="listbox"
          aria-label={labels.label}
          className="max-h-[52vh] overflow-y-auto py-2"
        >
          {filtered.length ? (
            filtered.map((item, index) => {
              const selected = index === activeIndex;
              return (
                <li key={item.id} role="none">
                  <button
                    type="button"
                    id={`wz-option-${item.id}`}
                    role="option"
                    aria-selected={selected}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(item)}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-start transition-colors duration-100 ${
                      selected ? "bg-wash text-ink" : "text-ink-2"
                    }`}
                  >
                    <span className="min-w-0 truncate text-[14px]">{item.label}</span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3">
                      {item.group}
                    </span>
                  </button>
                </li>
              );
            })
          ) : (
            <li className="px-4 py-6 text-[13px] text-ink-2">{labels.empty}</li>
          )}
        </ul>

        <p className="border-t border-hairline px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
          {labels.hint}
        </p>
      </dialog>
    </div>
  );
}
