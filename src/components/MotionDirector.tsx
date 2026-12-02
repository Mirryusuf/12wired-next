"use client";

import { useEffect } from "react";

/**
 * Makes the marquee bands answer the scroll: the faster you scroll, the
 * further they lean (--sv on each .marquee-band, read by a skewX in
 * globals.css) and the faster they run; scrolling up fast reverses them.
 *
 * One eased rAF loop that only runs while there is velocity to settle, and
 * writes to the three or four band elements directly rather than to <html>,
 * so a scroll never restyles the whole document. Renders nothing.
 */
export default function MotionDirector() {
  useEffect(() => {
    const amp = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.35 : 1;

    let lastY = window.scrollY;
    let target = 0;
    let current = 0;
    let raf = 0;

    const bands = () => Array.from(document.querySelectorAll<HTMLElement>(".marquee-band"));

    const frame = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;

      // ~45px per frame is a hard flick; clamp to -1..1, then let it decay.
      target = Math.max(-1, Math.min(1, dy / 45)) * amp;
      current += (target - current) * 0.12;

      const settled = Math.abs(current) < 0.002 && dy === 0;
      const v = settled ? 0 : current;

      for (const band of bands()) {
        band.style.setProperty("--sv", v.toFixed(4));
        const track = band.querySelector<HTMLElement>("[aria-hidden]");
        for (const animation of track?.getAnimations() ?? []) {
          animation.playbackRate = 1 + v * 4;
        }
      }

      raf = settled ? 0 : requestAnimationFrame(frame);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
