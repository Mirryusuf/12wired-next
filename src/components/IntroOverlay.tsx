"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/data/site";
import { INTRO_DONE_EVENT } from "./intro-ready";

const LOGO = "/images/logo.png";

/** Number of silhouette slices stacked backwards in Z to build the extrusion. */
const DEPTH = 26;


export default function IntroOverlay() {
  // "idle" while the splash is up, "leaving" during the exit animation,
  // "done" once it is gone. Returning visitors jump straight to "done".
  const [phase, setPhase] = useState<"idle" | "leaving" | "done">("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const enter = useCallback(() => {
    setPhase((current) => {
      if (current !== "idle") return current;

      // Release the page mid-flight, while the logo fills the screen, so the
      // hero's own zoom and the reveals are already playing as the overlay
      // dissolves — the page appears from behind the letters, not after them.
      // Dropping the class unlocks body scroll and un-pauses every animation
      // held behind the overlay; the event releases the reveals.
      // (.is-leaving keeps the overlay displayed once the class is gone.)
      timer.current = setTimeout(() => {
        document.documentElement.classList.remove("intro-pending");
        document.dispatchEvent(new Event(INTRO_DONE_EVENT));
        timer.current = setTimeout(() => setPhase("done"), 500);
      }, 500); // 500 + 500 = the 1s .is-leaving animation in globals.css

      return "leaving";
    });
  }, []);

  useEffect(() => {
    // The boot script decides whether the intro is due; if it isn't, this
    // component should take itself out of the DOM entirely.
    if (!document.documentElement.classList.contains("intro-pending")) {
      setPhase("done");
      return;
    }

    buttonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") {
        enter();
        return;
      }
      // Only one control here, so keep Tab from reaching the page behind.
      if (event.key === "Tab") {
        event.preventDefault();
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      clearTimeout(timer.current);
    };
  }, [enter]);

  /**
   * Single rAF loop feeding --px / --py. The specular is deliberately not in
   * here — it runs on its own CSS loop so it reads as a sweep rather than
   * something the cursor drags around.
   */
  useEffect(() => {
    if (phase !== "idle") return;
    const root = rootRef.current;
    if (!root) return;
    if (!document.documentElement.classList.contains("intro-pending")) return;

    // Reduced motion keeps the pointer parallax (the user drives it) but drops
    // the amplitude, the autonomous idle drift and the entry glint sweep.
    const gentle = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const amp = gentle ? 0.35 : 1;

    let raf = 0;
    let lastPointer = Number.NEGATIVE_INFINITY;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    const start = performance.now();

    const onPointerMove = (event: PointerEvent) => {
      lastPointer = performance.now();
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const frame = (now: number) => {
      const t = (now - start) / 1000;

      // No pointer (touch, or the mouse has been still): drift on two sines
      // whose periods don't line up, so the motion never visibly repeats.
      // Kept small and ramped in over the zoom, so the camera move reads as
      // one calm glide rather than the logo wobbling on the way in.
      if (!gentle && now - lastPointer > 2500) {
        const ramp = Math.min(1, t / 5);
        targetX = ramp * (0.3 * Math.sin(t * 0.31) + 0.18 * Math.sin(t * 0.53));
        targetY = ramp * (0.22 * Math.sin(t * 0.23) + 0.12 * Math.sin(t * 0.47));
      }

      curX += (targetX - curX) * 0.045;
      curY += (targetY - curY) * 0.045;

      root.style.setProperty("--px", (curX * amp).toFixed(4));
      root.style.setProperty("--py", (curY * amp).toFixed(4));

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${site.name} intro`}
      className={`intro-root fixed inset-0 z-[200] flex-col items-center justify-center gap-10 overflow-hidden bg-black px-5 ${
        phase === "leaving" ? "is-leaving" : ""
      }`}
    >
      <div className="intro-stage relative">
        {/* Silver bloom, centred on the logo rather than the whole overlay so
            it doesn't wash out the tagline and button below. It drifts against
            the logo to deepen the parallax. */}
        <div aria-hidden className="intro-glow-layer pointer-events-none">
          <div className="intro-glow h-[32vmin] w-[76vmin] rounded-full bg-flame blur-[80px]" />
        </div>

        {/* Ring of light that rolls out when the face ignites. */}
        <div aria-hidden className="intro-ring" />

        {/* zoom = the one-shot glide in from depth; push = the slow creep after. */}
        <div className="intro-zoom">
          <div className="intro-push">
            <div className="intro-tilt">
              <div className="intro-logo">
                {/* Extruded body: darkened copies marching away from the
                    viewer. --i drives both the resting depth and the forge,
                    where the slices start far apart and converge. */}
                {Array.from({ length: DEPTH }, (_, i) => (
                  <div
                    key={i}
                    aria-hidden
                    className="intro-slab"
                    style={
                      {
                        "--i": i + 1,
                        // Steel side walls: a bright bevel just behind the
                        // face, falling off into shadow toward the back.
                        filter: `brightness(${(0.78 - (i / DEPTH) * 0.62).toFixed(3)})`,
                      } as CSSProperties
                    }
                  >
                    <img src={LOGO} alt="" draggable={false} />
                  </div>
                ))}

                {/* Front face. The img only gives the box its size and the alt
                    text (it is transparent); the layers on top paint it, in the
                    order the reveal plays: chrome, ignition flash, rim light,
                    glint, flare. */}
                <img
                  src={LOGO}
                  alt={site.name}
                  draggable={false}
                  fetchPriority="high"
                  className="intro-face"
                />
                <span aria-hidden className="intro-halo" />
                <span aria-hidden className="intro-dark" />
                <span aria-hidden className="intro-chrome">
                  <span className="intro-chrome-bands" />
                  <span className="intro-chrome-sheen" />
                </span>
                <span aria-hidden className="intro-flash" />
                <span aria-hidden className="intro-rim">
                  <span className="intro-rim-band" />
                  <span className="intro-rim-glint" />
                </span>
                <span aria-hidden className="intro-shine">
                  <span className="intro-shine-band" />
                </span>
                {/* Hot spot that rides with the shine and spills past the edges. */}
                <span aria-hidden className="intro-bloom">
                  <span className="intro-bloom-band" />
                </span>
                <span aria-hidden className="intro-hot intro-hot-a" />
                <span aria-hidden className="intro-hot intro-hot-b" />
                <span aria-hidden className="intro-flare" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="intro-drift">
        <p className="label intro-tagline text-center text-cream/70">{site.tagline}</p>
      </div>

      <div className="intro-drift">
        <button
          ref={buttonRef}
          type="button"
          onClick={enter}
          className="btn-sweep label intro-enter border border-cream px-9 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame"
        >
          Enter site
        </button>
      </div>
    </div>
  );
}
