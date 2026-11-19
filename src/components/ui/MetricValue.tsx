/**
 * Renders a metric value ("5 أيام", "< 20 ثانية", "15,600+", "100%") with
 * the numerals isolated LTR + mono, while Arabic words stay in the natural
 * RTL flow — so `< 20` never mirrors and `15,600+` keeps its grouping.
 */

/** Numeric runs: optional comparison operator, digits, grouping/misc symbols. */
const NUMERIC_RUN = /([<>]?\s*\d[\d.,+%\u2013\-/]*)/;

type MetricValueProps = {
  value: string;
  className?: string;
};

export function MetricValue({ value, className = "" }: MetricValueProps) {
  const parts = value.split(NUMERIC_RUN).filter((part) => part !== "");

  return (
    <span className={className}>
      {parts.map((part, i) =>
        NUMERIC_RUN.test(part) && /\d/.test(part) ? (
          <span key={i} dir="ltr" className="font-mono">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  );
}