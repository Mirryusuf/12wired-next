"use client";

import { useEffect } from "react";

/** Cards that lean toward the cursor, with a glare that follows it. */
const TILT = ".card-media, .hs-art, .feature-sleeve, .enquiry-card, .artist-hero-art";
/** Controls pulled a little toward the cursor. */
const MAGNETIC = ".btn-outline, .btn-solid, .header-cta, .hs-arrow, .copy-btn, .menu-btn";

/**
 * Site-wide pointer effects from ONE delegated listener, so no component needs
 * wiring and a page full of cards costs a single handler:
 *  - tilt: writes --rx / --ry (degrees) and --gx / --gy (glare position) on the
 *    hovered TILT element, plus data-hover while the pointer is on it;
 *  - magnetic: writes --mgx / --mgy (px; own names — --mx/--my belong to PointerGlow) on the hovered MAGNETIC element.
 * CSS (site.css, "Interactions") turns those into `transform` / `translate`.
 * Fine pointers only; touch keeps the plain hover-less layout. Reduced motion
 * keeps it at ~35% strength, like the rest of the site.
 */
export default function Interactions() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const amp = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.35 : 1;

    let tilted: HTMLElement | null = null;
    let pulled: HTMLElement | null = null;

    const release = (el: HTMLElement | null, vars: string[]) => {
      if (!el) return;
      for (const v of vars) el.style.removeProperty(v);
      delete el.dataset.hover;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = event.target as Element | null;

      const tilt = target?.closest<HTMLElement>(TILT) ?? null;
      if (tilt !== tilted) {
        release(tilted, ["--rx", "--ry", "--gx", "--gy"]);
        tilted = tilt;
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width;
        const y = (event.clientY - r.top) / r.height;
        tilt.style.setProperty("--rx", `${((0.5 - y) * 6 * amp).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${((x - 0.5) * 7 * amp).toFixed(2)}deg`);
        tilt.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        tilt.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
        tilt.dataset.hover = "";
      }

      const pull = target?.closest<HTMLElement>(MAGNETIC) ?? null;
      if (pull !== pulled) {
        release(pulled, ["--mgx", "--mgy"]);
        pulled = pull;
      }
      if (pull) {
        const r = pull.getBoundingClientRect();
        const dx = (event.clientX - (r.left + r.width / 2)) * 0.16 * amp;
        const dy = (event.clientY - (r.top + r.height / 2)) * 0.2 * amp;
        pull.style.setProperty("--mgx", `${dx.toFixed(1)}px`);
        pull.style.setProperty("--mgy", `${dy.toFixed(1)}px`);
      }
    };

    const onLeave = () => {
      release(tilted, ["--rx", "--ry", "--gx", "--gy"]);
      release(pulled, ["--mgx", "--mgy"]);
      tilted = pulled = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
