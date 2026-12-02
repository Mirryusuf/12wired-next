/**
 * Arrow icon as inline SVG. Use this instead of the ↗ → ← ↑ characters:
 * iOS Safari renders some of them (↗ in particular) as a colour emoji in a
 * blue box, so the same page looks different on an iPhone than on a laptop.
 * Sized in em and drawn with currentColor, so it follows the text around it.
 */
const PATHS = {
  "up-right": "M7 17 17 7M8 7h9v9",
  right: "M4 12h15M13 6l6 6-6 6",
  left: "M20 12H5M11 6l-6 6 6 6",
  up: "M12 20V5M6 11l6-6 6 6",
} as const;

export default function Arrow({
  dir = "up-right",
  className = "",
}: {
  dir?: keyof typeof PATHS;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block h-[1em] w-[1em] shrink-0 align-[-0.125em] ${className}`}
    >
      <path d={PATHS[dir]} />
    </svg>
  );
}
