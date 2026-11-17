import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "ghost" | "quiet";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 font-mono uppercase tracking-[0.18em] transition-all duration-300 facet-cut-sm select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-bronze text-void hover:bg-bronze-light shadow-[0_0_0_1px_rgba(197,155,109,0.18)] hover:shadow-[0_0_28px_-8px_rgba(197,155,109,0.5)]",
  ghost:
    "border border-graphite-2 text-silver hover:border-bronze hover:text-bronze-light hover:bg-bronze/[0.04]",
  quiet:
    "text-silver-2 hover:text-bronze-light after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-bronze after:transition-all after:duration-300 hover:after:w-full",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[11px]",
  md: "h-11 px-6 text-xs",
  lg: "h-14 px-8 text-[13px]",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

/** Arrow glyph that slides on hover — used across CTAs. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: CommonProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  ...props
}: CommonProps & { href: string } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href"
  >) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
