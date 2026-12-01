export function ArchGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className ?? ""}`}
    >
      <div className="wz-grid-bg absolute inset-0" />
      <div className="absolute inset-0">
        <div className="wz-container h-full">
          <div className="h-full border-x border-hairline-soft" />
        </div>
      </div>
      <div className="wz-beam top-[62%]" />
    </div>
  );
}
