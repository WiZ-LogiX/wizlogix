import { WolfEmblem } from "./WolfEmblem";

/**
 * Stacked brand lockup: emblem above WIZNUX above DIGITAL SERVICES.
 * Inherits its colour from `currentColor`, so it works on the white band.
 */
export function WolfLockup({ className }: { className?: string }) {
  return (
    <div
      className={className}
      role="img"
      aria-label="WIZNUX Digital Services"
    >
      <WolfEmblem className="mx-auto h-[clamp(3.5rem,8vw,5rem)] w-auto" />
      <span className="mt-6 block text-center font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-none tracking-[0.3em] -me-[0.3em]">
        WIZNUX
      </span>
      <span className="mt-3 block text-center font-mono text-[0.625rem] uppercase leading-none tracking-[0.42em] -me-[0.42em]">
        Digital Services
      </span>
    </div>
  );
}
