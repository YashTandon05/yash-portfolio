/**
 * The page's few glyphs, drawn as SVG in one stroke weight so they line up with
 * the text instead of depending on whichever font has an arrow character.
 */

type IconProps = { className?: string };

const base = {
  "aria-hidden": true,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function ArrowRightIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M3 8h9.5M8.5 4 12.5 8l-4 4" />
    </svg>
  );
}

export function ExternalIcon({ className = "h-3 w-3" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 3.5H3.5v9h9V10M9 3h4v4M13 3 7.5 8.5" />
    </svg>
  );
}

export function CheckIcon({ className = "h-3 w-3" }: IconProps) {
  return (
    <svg {...base} strokeWidth={2} className={className}>
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}
