type SectionLabelProps = {
  children: string;
  className?: string;
};

/**
 * Mono micro-label with the node glyph — the recurring
 * "//" motif of the design system.
 */
export function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.28em] text-silver-2 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 10 10"
        className="h-2 w-2 animate-pulse-node fill-silver"
      >
        <rect x="1" y="1" width="8" height="8" transform="rotate(45 5 5)" />
      </svg>
      {children}
    </span>
  );
}
