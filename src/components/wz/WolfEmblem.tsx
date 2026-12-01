/**
 * Brand symbol, drawn from the real transparent PNG in `/public/brand`.
 * The artwork is white, so it sits on the obsidian surfaces (nav, footer, 404).
 */
const SYMBOL_SRC = "/brand/White%20Version%20symbol.png";

export function WolfEmblem({ className }: { className?: string }) {
  return (
    <img
      src={SYMBOL_SRC}
      alt=""
      aria-hidden="true"
      width={937}
      height={490}
      decoding="async"
      className={className}
      style={{ objectFit: "contain" }}
    />
  );
}
