type MarqueeProps = {
  text: string;
  /** Number of copies per track — more copies = tighter repetition. */
  repeat?: number;
  slow?: boolean;
  /** Run right-to-left instead of left-to-right. */
  reverse?: boolean;
  className?: string;
};

/**
 * Infinite horizontal ticker. The track holds two identical halves and slides
 * by exactly -50%, so the loop is seamless with no JS.
 */
export default function Marquee({
  text,
  repeat = 4,
  slow = false,
  reverse = false,
  className = "",
}: MarqueeProps) {
  const half = Array.from({ length: repeat }, (_, i) => (
    <span key={i} className="flex shrink-0 items-center gap-6 px-6">
      {text}
      <span aria-hidden className="marquee-star">✦</span>
    </span>
  ));

  return (
    <div className={`marquee-band overflow-hidden ${className}`}>
      {/* The visual track repeats the text many times; expose it to screen
          readers exactly once. */}
      <span className="sr-only">{text}</span>
      <div
        aria-hidden
        className={`flex w-max ${slow ? "animate-marquee-slow" : "animate-marquee"} ${reverse ? "[animation-direction:reverse]" : ""}`}
      >
        <div className="flex shrink-0">{half}</div>
        <div className="flex shrink-0">{half}</div>
      </div>
    </div>
  );
}
