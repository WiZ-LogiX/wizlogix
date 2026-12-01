"use client";

import { useEffect, useRef, type RefObject } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ol" | "ul" | "dl";
  /** Delay between consecutive items, in ms. */
  stagger?: number;
};

/**
 * Reveals `.wz-reveal-item` descendants once on entry: 18px lift over 650ms,
 * 60ms apart, and instantly when the visitor prefers reduced motion.
 */
export function RevealGroup({ children, className, as: Tag = "div", stagger = 60 }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>(".wz-reveal-item"));
    if (!items.length) return;

    const revealAll = () => {
      items.forEach((item) => {
        item.dataset.shown = "true";
      });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const item = entry.target as HTMLElement;
          const index = Number(item.dataset.revealIndex ?? 0);
          item.style.setProperty("--reveal-delay", `${index * stagger}ms`);
          item.dataset.shown = "true";
          observer.unobserve(item);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.12 },
    );

    items.forEach((item, index) => {
      item.dataset.revealIndex = String(index);
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, [stagger]);

  const ordered = ref as RefObject<HTMLOListElement | null>;
  const unordered = ref as RefObject<HTMLUListElement | null>;
  const described = ref as RefObject<HTMLDListElement | null>;
  const plain = ref as RefObject<HTMLDivElement | null>;

  if (Tag === "ol") {
    return (
      <ol ref={ordered} className={className}>
        {children}
      </ol>
    );
  }

  if (Tag === "ul") {
    return (
      <ul ref={unordered} className={className}>
        {children}
      </ul>
    );
  }

  if (Tag === "dl") {
    return (
      <dl ref={described} className={className}>
        {children}
      </dl>
    );
  }

  return (
    <div ref={plain} className={className}>
      {children}
    </div>
  );
}
