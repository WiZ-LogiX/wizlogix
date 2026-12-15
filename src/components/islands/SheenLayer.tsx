"use client";

import { useEffect } from "react";

/**
 * Edge sheen: rAF pointer tracking that drives `--mx` / `--my` on every
 * `.wz-sheen` surface, so CSS can paint a 220px radial highlight on the 1px
 * border plus a quiet inner glow. One delegated listener for the whole page.
 */
export function useEdgeSheen() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let last: { x: number; y: number; el: HTMLElement } | null = null;

    const apply = () => {
      if (!last) return;
      const rect = last.el.getBoundingClientRect();
      last.el.style.setProperty("--mx", `${last.x - rect.left}px`);
      last.el.style.setProperty("--my", `${last.y - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const el = target?.closest<HTMLElement>(".wz-sheen");
      if (!el) return;
      last = { x: event.clientX, y: event.clientY, el };
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
}

export function SheenLayer() {
  useEdgeSheen();
  return null;
}
