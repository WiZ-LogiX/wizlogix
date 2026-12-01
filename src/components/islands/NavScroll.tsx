"use client";

import { useEffect } from "react";

export function NavScroll() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("[data-nav]");
    if (!nav) return;
    let last = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      nav.dataset.scrolled = y > 8 ? "true" : "false";
      // Collapse the bar while reading downward, reveal it on the way back up.
      const goingDown = y > last + 4;
      const goingUp = y < last - 4;
      if (y <= 160) nav.dataset.hidden = "false";
      else if (goingDown) nav.dataset.hidden = "true";
      else if (goingUp) nav.dataset.hidden = "false";
      last = y;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return null;
}
