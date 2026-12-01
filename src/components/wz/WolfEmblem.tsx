export function WolfEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 110"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M76 6 L87 21 L112 21 L123 6 L130 22 L132 49 L121 71 L98 104 L94 104 L71 71 L67 49 L69 22 Z" />
      <path d="M71 40 L99 55 L129 39" />
      <path d="M92 55 L106 55 L99 85 Z" />
      <g>
        <path d="M7 20 L60 36 L59 54 L23 36 Z" />
        <path d="M26 54 L60 53 L71 71 L35 67 Z" />
      </g>
      <g transform="scale(-1 1) translate(-200 0)">
        <path d="M7 20 L60 36 L59 54 L23 36 Z" />
        <path d="M26 54 L60 53 L71 71 L35 67 Z" />
      </g>
    </svg>
  );
}
