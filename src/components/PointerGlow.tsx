"use client";

import type { PointerEvent as ReactPointerEvent } from "react";

/**
 * A <section> that publishes the pointer position as --mx / --my (in %), so
 * CSS can light a soft glow under the cursor. Written straight from the event;
 * the glow's own transition smooths it. Touch never sets it, so the glow
 * simply rests at its default position there.
 */
export default function PointerGlow({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const move = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const el = event.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(((event.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(((event.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };

  return (
    <section id={id} className={className} onPointerMove={move}>
      {children}
    </section>
  );
}
