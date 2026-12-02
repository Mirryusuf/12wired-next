"use client";

import type { PointerEvent as ReactPointerEvent } from "react";

let reducedQuery: MediaQueryList | null = null;
const amplitude = () => {
  reducedQuery ??= window.matchMedia("(prefers-reduced-motion: reduce)");
  return reducedQuery.matches ? 0.35 : 1;
};

/**
 * A card that lives in 3D: it leans toward the cursor and a soft glare tracks
 * the pointer across its face. Children can sit at different depths with the
 * `depth-*` classes (translateZ), because the inner element keeps
 * preserve-3d — so never give `.c3d` itself overflow:hidden (that flattens
 * it); clip an inner wrapper instead.
 *
 * The transform is written straight from the pointer event and a short CSS
 * transition smooths it, so a page full of these needs no rAF loop. The vars
 * live on the outer element; never put a CSS animation on `.c3d`.
 */
export default function Card3D({
  children,
  className = "",
  innerClassName = "",
  glare = true,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  glare?: boolean;
}) {
  const move = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = (event.clientX - r.left) / r.width;
    const y = (event.clientY - r.top) / r.height;
    const amp = amplitude();
    el.style.setProperty("--tx", ((x * 2 - 1) * amp).toFixed(3));
    el.style.setProperty("--ty", ((y * 2 - 1) * amp).toFixed(3));
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    el.dataset.active = "";
  };

  const leave = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    el.style.setProperty("--tx", "0");
    el.style.setProperty("--ty", "0");
    delete el.dataset.active;
  };

  return (
    <div className={`c3d-wrap ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <div className={`c3d ${innerClassName}`}>
        {children}
        {glare ? <span aria-hidden className="c3d-glare" /> : null}
      </div>
    </div>
  );
}
