"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { whenIntroReady } from "./intro-ready";

// useLayoutEffect warns during SSR; this component only needs it in the browser.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Counts from 0 up to `to` the first time it scrolls into view. The server
 * renders the real number (so no-JS and crawlers see it); the client resets
 * to 0 before first paint and counts up once visible.
 */
export default function CountUp({ to, duration = 1800 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useIsoLayoutEffect(() => {
    setValue(0);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let io: IntersectionObserver | undefined;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(2, -10 * t); // ease-out-expo
        setValue(Math.round(to * (t === 1 ? 1 : eased)));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const cancel = whenIntroReady(() => {
      io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io?.disconnect();
          run();
        },
        { threshold: 0.4 },
      );
      io.observe(el);
    });

    return () => {
      cancel();
      io?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(value).padStart(2, "0")}
    </span>
  );
}
