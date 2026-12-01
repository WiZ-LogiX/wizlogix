type SectionHeadProps = {
  kicker: string;
  title: string;
  sub?: string;
  id?: string;
  className?: string;
};

export function SectionHead({ kicker, title, sub, id, className }: SectionHeadProps) {
  return (
    <div className={className}>
      <p className="wz-kicker flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-8 bg-line" />
        {kicker}
      </p>
      <h2 id={id} className="wz-h2 mt-5 max-w-[22ch]">
        {title}
      </h2>
      {sub ? <p className="wz-body mt-5 max-w-prose text-lg text-ink-3">{sub}</p> : null}
    </div>
  );
}
