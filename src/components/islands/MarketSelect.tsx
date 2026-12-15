"use client";

import { useEffect, useId, useRef, useState } from "react";

type Option = { value: string; label: string };

type Props = {
  id: string;
  name: string;
  options: Option[];
  placeholder: string;
  defaultValue?: string;
  invalid?: boolean;
  describedBy?: string;
};

export function MarketSelect({
  id,
  name,
  options,
  placeholder,
  defaultValue = "",
  invalid,
  describedBy,
}: Props) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null;

  useEffect(() => {
    if (!open) return;

    const onDocumentClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [open]);

  const commit = (index: number) => {
    const option = options[index];
    if (option) setValue(option.value);
  };

  const openWith = (index: number) => {
    setOpen(true);
    const next = index < 0 ? 0 : index;
    setActive(next);
    commit(next);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        if (!open) {
          openWith(selectedIndex >= 0 ? selectedIndex + step : step > 0 ? 0 : last);
          return;
        }
        const next = active < 0 ? (step > 0 ? 0 : last) : Math.min(last, Math.max(0, active + step));
        setActive(next);
        commit(next);
        return;
      }
      case "Home":
      case "End": {
        if (!open) return;
        event.preventDefault();
        const next = event.key === "Home" ? 0 : last;
        setActive(next);
        commit(next);
        return;
      }
      case "Enter":
      case " ":
      case "Spacebar": {
        if (open) {
          event.preventDefault();
          if (active >= 0) commit(active);
          setOpen(false);
          return;
        }
        return;
      }
      case "Escape":
      case "Tab": {
        if (!open) return;
        event.preventDefault();
        setOpen(false);
        return;
      }
      default:
        return;
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        className="wz-field flex cursor-pointer items-center justify-between gap-3 text-start text-sm"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={describedBy}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        onClick={() => {
          if (open) {
            setOpen(false);
            return;
          }
          openWith(selectedIndex);
        }}
        onKeyDown={onKeyDown}
      >
        <span className={selected ? "" : "text-zinc"}>{selected ? selected.label : placeholder}</span>
        <span
          aria-hidden="true"
          className={`wz-num shrink-0 text-2xs text-zinc transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-labelledby={id}
          className="mt-2 overflow-hidden rounded-card border border-hairline-light bg-ink py-1 shadow-[0_24px_60px_-40px_#000000]"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isSelected}
                className={`flex min-h-[44px] cursor-pointer items-center px-4 py-2 text-sm text-obsidian transition-colors duration-150 ${
                  index === active ? "bg-surface-light" : ""
                } ${isSelected ? "font-medium" : ""}`}
                onMouseEnter={() => setActive(index)}
                onClick={() => {
                  commit(index);
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
              >
                {option.label}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
