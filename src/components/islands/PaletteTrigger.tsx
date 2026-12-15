"use client";

import { CommandGlyph, SearchGlyph } from "@/components/wz/Glyphs";

export function PaletteTrigger({ label, text }: { label: string; text: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("wz:palette"))}
      aria-label={label}
      className="hidden h-9 items-center gap-2 rounded-card border border-line px-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3 transition-colors duration-150 hover:border-ink-3 hover:text-ink md:flex"
    >
      <SearchGlyph className="h-3.5 w-3.5" />
      <span className="hidden xl:inline">{text}</span>
      <kbd className="flex items-center gap-0.5 text-[10px] text-ink-3">
        <CommandGlyph className="h-3 w-3" />K
      </kbd>
    </button>
  );
}
