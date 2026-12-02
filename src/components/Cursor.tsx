"use client";

import { useEffect, useRef } from "react";

/**
 * Silver cursor: a dot that tracks the pointer exactly and a ring that trails
 * it on an eased rAF loop. The ring grows over anything clickable, and over an
 * element with `data-cursor="Label"` it fills and shows that label.
 *
 * Fine pointers only — touch devices never get it, and the native cursor is
 * only hidden (html.has-cursor) once this has actually mounted. The loop
 * stops itself whenever the ring has caught up.
 */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    const spot = spotRef.current;
    if (!ring || !dot || !label || !spot) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let raf = 0;

    const place = (el: HTMLElement, px: number, py: number) => {
      el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    };

    const frame = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      place(ring, rx, ry);
      // A faint pool of light rides with the ring.
      place(spot, rx, ry);
      if (Math.abs(x - rx) + Math.abs(y - ry) > 0.1) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = 0;
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      place(dot, x, y);
      root.classList.add("cursor-on");
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const clickable = target?.closest("a, button, [role='button'], label");
      if (labelled) {
        label.textContent = labelled.dataset.cursor ?? "";
        ring.classList.add("is-label");
        ring.classList.remove("is-link");
      } else {
        ring.classList.remove("is-label");
        ring.classList.toggle("is-link", Boolean(clickable));
      }
    };

    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");
    const onLeave = () => root.classList.remove("cursor-on");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor", "cursor-on");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={spotRef} aria-hidden className="cursor-spot" />
      <div ref={ringRef} aria-hidden className="cursor-ring">
        <div className="cursor-ring-inner">
          <span ref={labelRef} className="cursor-label" />
        </div>
      </div>
      <div ref={dotRef} aria-hidden className="cursor-dot" />
    </>
  );
}
