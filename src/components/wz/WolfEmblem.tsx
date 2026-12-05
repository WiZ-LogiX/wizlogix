/**
 * Brand symbol from `/public/brand`. The artwork ships in two tones: the dark
 * mark for white surfaces, the white mark for obsidian surfaces. It is wide
 * (937x490), so callers always constrain it by height.
 */
const SYMBOL_SRC = {
  onLight: "/brand/Black%20Version%20Symbol.png",
  onDark: "/brand/White%20Version%20symbol.png",
} as const;

type Props = {
  className?: string;
  tone?: keyof typeof SYMBOL_SRC;
};

export function WolfEmblem({ className, tone = "onLight" }: Props) {
  return (
    <img
      src={SYMBOL_SRC[tone]}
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
