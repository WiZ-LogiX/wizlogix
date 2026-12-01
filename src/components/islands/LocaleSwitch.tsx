import Link from "next/link";
import type { Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  labels: { en: string; ar: string; label: string };
  size?: "sm" | "lg";
  rest?: string;
};

export function LocaleSwitch({ locale, labels, size = "sm", rest = "" }: Props) {
  const base =
    size === "lg"
      ? "min-h-11 min-w-[72px] px-4 text-[13px]"
      : "min-h-9 min-w-[44px] px-2.5 text-[11px]";

  return (
    <nav
      aria-label={labels.label}
      className="flex items-center gap-0.5 rounded-pill border border-line p-0.5"
    >
      {(["en", "ar"] as const).map((target) => {
        const current = target === locale;
        return (
          <Link
            key={target}
            href={`/${target}${rest}`}
            hrefLang={target}
            lang={target}
            aria-current={current ? "page" : undefined}
            className={`inline-flex items-center justify-center rounded-pill font-mono uppercase tracking-[0.08em] transition-colors duration-150 ${base} ${
              current ? "bg-ink text-obsidian" : "text-ink-3 hover:text-ink"
            }`}
          >
            {labels[target]}
          </Link>
        );
      })}
    </nav>
  );
}
