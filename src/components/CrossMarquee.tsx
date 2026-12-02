import Marquee from "./Marquee";

/**
 * Two marquee bands crossing in an X: a chrome band one way, an outlined dark
 * band the other. The rotation lives on the wrappers, because .marquee-band
 * itself carries the scroll-velocity skew (see MotionDirector).
 */
export default function CrossMarquee({ a, b }: { a: string; b: string }) {
  return (
    <div className="cross-marquee relative z-10 overflow-hidden">
      <div className="cross-a">
        <Marquee
          text={a}
          className="bg-chrome type-wide py-3 text-base font-semibold uppercase tracking-tight text-ink md:py-4 md:text-2xl"
        />
      </div>
      <div className="cross-b">
        <Marquee
          text={b}
          reverse
          slow
          className="text-outline type-wide border-y border-cream/15 bg-ink py-3 text-base font-semibold uppercase tracking-tight md:py-4 md:text-2xl"
        />
      </div>
    </div>
  );
}
