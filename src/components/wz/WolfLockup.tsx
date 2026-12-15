/**
 * Stacked brand lockup (symbol over the WIZNUX name) as the real transparent
 * PNG from `/public/brand`. The dark artwork is for the white CTA band.
 */
const LOCKUP_SRC = "/brand/Black%20Version%20with%20name.png";

export function WolfLockup({ className }: { className?: string }) {
  return (
    <img
      src={LOCKUP_SRC}
      alt="WIZNUX"
      width={937}
      height={771}
      decoding="async"
      className={className}
      style={{ objectFit: "contain" }}
    />
  );
}
