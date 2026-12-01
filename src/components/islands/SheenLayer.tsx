"use client";

import { useEffect } from "react";

/** Cursor-following sheen for `.wz-sheen` cards. One pointer listener for the page. */
export function SheenLayer() {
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

  return null;
}
