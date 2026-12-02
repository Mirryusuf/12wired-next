"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { whenIntroReady } from "./intro-ready";

type Variant =
  | "up"
  | "fade"
  | "scale"
  | "clip"
  | "left"
  | "right"
  /** Image cards: the card wipes open upward while the photo settles from a zoom. */
  | "curtain"
  /** List rows: the divider draws across, then the row rises. */
  | "row"
  /** Text split into words/letters that animate individually — see `split`. */
  | "split"
  /** Rises toward the viewer out of a backward tilt (cards, panels). */
  | "rise3d"
  /** Image wipes open upward from its `.media` child while the picture settles. */
  | "media";

type RevealProps = {
  children: React.ReactNode;
  /** Entrance style — see the [data-reveal] rules in globals.css. */
  variant?: Variant;
  /**
   * With variant="split" and a plain-string child:
   *  - "words": each word rises out of its own line mask (body copy, titles)
   *  - "3d":    each letter is a 3D chrome glyph that flips up into place, and
   *             the heading answers the cursor (tilt, hover wave, light sweep)
   */
  split?: "words" | "3d";
  /** Transition delay in ms. Use an index-based value to stagger siblings. */
  delay?: number;
  /** Element to render. Defaults to a div; pass "li" inside lists. */
  as?: React.ElementType;
  className?: string;
  /** Marks demo-data copies (data-demo): hidden unless the footer toggle is on Demo. */
  demo?: boolean;
};

/**
 * One IntersectionObserver for the whole page rather than one per element —
 * every <Reveal> registers with it and unsubscribes after firing once.
 *
 * Never put clip-path on the observed element itself: Chrome intersects
 * against the clipped area, so a fully clipped target never fires. Variants
 * that clip do it on a descendant (see "curtain").
 */
let observer: IntersectionObserver | null = null;
const onVisible = new Map<Element, () => void>();

function observe(el: Element, callback: () => void) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        onVisible.get(entry.target)?.();
        onVisible.delete(entry.target);
        observer?.unobserve(entry.target);
      }
    },
    // Fire a little before the element is fully on screen.
    { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
  );

  onVisible.set(el, callback);
  observer.observe(el);

  return () => {
    onVisible.delete(el);
    observer?.unobserve(el);
  };
}

/** Per-letter stagger for the 3D headings, and the cap on it. */
const CHAR_STEP = 55;
const CHAR_CAP = 900;

function splitText(text: string, mode: "words" | "3d") {
  let index = 0;
  const words = text.split(" ");

  return words.map((word, w) => (
    <Fragment key={w}>
      <span className="sx-word">
        {mode === "3d" ? (
          [...word].map((char, c) => (
            <span key={c} className="sx-char" style={{ "--ci": index++ } as CSSProperties}>
              {char}
              {/* Chrome face laid exactly over the extruded glyph beneath. */}
              <span className="sx-face">{char}</span>
            </span>
          ))
        ) : (
          <span className="sx-char" style={{ "--ci": index++ } as CSSProperties}>
            {word}
          </span>
        )}
      </span>
      {w < words.length - 1 ? " " : null}
    </Fragment>
  ));
}

export default function Reveal({
  children,
  variant = "up",
  split,
  delay = 0,
  as,
  className,
  demo,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  // Set once the entrance has fully played, so hover can switch to its own
  // short per-letter delays instead of inheriting the long entrance ones.
  const [settled, setSettled] = useState(false);
  const Tag: React.ElementType = as ?? "div";

  const text = typeof children === "string" && variant === "split" && split ? children : null;
  const is3d = text !== null && split === "3d";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Hold off while the intro covers the page — otherwise everything above
    // the fold reveals behind the overlay and is already done on arrival.
    let unobserve: (() => void) | undefined;
    const cancel = whenIntroReady(() => {
      unobserve = observe(el, () => setVisible(true));
    });

    return () => {
      cancel();
      unobserve?.();
    };
  }, []);

  useEffect(() => {
    if (!visible || !text) return;
    const letters = is3d ? [...text.replace(/ /g, "")].length : text.split(" ").length;
    const total = delay + Math.min(letters * CHAR_STEP, CHAR_CAP) + 1400;
    const id = setTimeout(() => setSettled(true), total);
    return () => clearTimeout(id);
  }, [visible, text, is3d, delay]);

  // 3D headings lean toward the cursor. Written straight from the event; a
  // CSS transition smooths it (same approach as <TiltCard>).
  const tilt = is3d
    ? {
        onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
          const el = event.currentTarget;
          const r = el.getBoundingClientRect();
          const amp = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.35 : 1;
          el.style.setProperty("--tx", ((((event.clientX - r.left) / r.width) * 2 - 1) * amp).toFixed(3));
          el.style.setProperty("--ty", ((((event.clientY - r.top) / r.height) * 2 - 1) * amp).toFixed(3));
        },
        onPointerLeave: (event: React.PointerEvent<HTMLElement>) => {
          event.currentTarget.style.setProperty("--tx", "0");
          event.currentTarget.style.setProperty("--ty", "0");
        },
      }
    : {};

  const style: CSSProperties | undefined = delay
    ? ({ transitionDelay: `${delay}ms`, "--reveal-delay": `${delay}ms` } as CSSProperties)
    : undefined;

  return (
    <Tag
      ref={ref}
      className={`${is3d ? "sx-3d " : ""}${className ?? ""}`.trim() || undefined}
      data-reveal={variant}
      data-split={text ? split : undefined}
      data-visible={visible ? "" : undefined}
      data-settled={settled ? "" : undefined}
      data-demo={demo ? "" : undefined}
      style={style}
      {...tilt}
    >
      {text ? (
        <>
          {/* Screen readers get the sentence once, not letter by letter. */}
          <span className="sr-only">{text}</span>
          <span aria-hidden>{splitText(text, split!)}</span>
        </>
      ) : (
        children
      )}
    </Tag>
  );
}
