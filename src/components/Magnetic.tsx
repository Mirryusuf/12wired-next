"use client";

import type { PointerEvent as ReactPointerEvent } from "react";

/**
 * Pulls its child toward the cursor while the pointer is over it, and lets it
 * spring back on leave. The offset is a var on the outer span; the inner span
 * carries the transform (so the child can keep its own transforms).
 */
export default function Magnetic({
  children,
  className = "",
  strength = 0.3,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const move = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse") return;
    const el = event.currentTarget;
    const r = el.getBoundingClientRect();
    const amp = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.35 : 1;
    const dx = (event.clientX - (r.left + r.width / 2)) * strength * amp;
    const dy = (event.clientY - (r.top + r.height / 2)) * strength * amp;
    el.style.setProperty("--mx", `${dx.toFixed(1)}px`);
    el.style.setProperty("--my", `${dy.toFixed(1)}px`);
  };

  const leave = (event: ReactPointerEvent<HTMLSpanElement>) => {
    event.currentTarget.style.setProperty("--mx", "0px");
    event.currentTarget.style.setProperty("--my", "0px");
  };

  return (
    <span className={`magnetic ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <span className="magnetic-inner">{children}</span>
    </span>
  );
}
