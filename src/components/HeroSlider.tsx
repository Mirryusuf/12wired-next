"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Arrow from "./Arrow";
import { whenIntroReady } from "./intro-ready";

export type HeroSlide = {
  key: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Full-bleed background (blurred on desktop, so low-res photos hold up). */
  image: string;
  /** Sharp picture in a frame on the right, desktop only. */
  art?: string;
  artShape?: "square" | "portrait";
  cta: { label: string; href: string; external?: boolean };
};

const DURATION = 6500;

/**
 * The home page's opening slider, after Juni and Alfa: one slide per release
 * or artist, a big name, a line of copy and a button. Slides cross-fade while
 * the background settles from a slow zoom and the copy rises line by line.
 *
 * Autoplay waits for the intro to be dismissed and pauses on hover/focus and
 * in a background tab. The active dot fills up as the slide's timer (pure CSS,
 * keyed on `is-ready` / `is-paused` here). Arrows, dots, keyboard arrows and
 * swipe all work.
 */
export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const swipeFrom = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => whenIntroReady(() => setReady(true)), []);

  // Autoplay.
  useEffect(() => {
    if (!ready || paused || count < 2) return;
    const id = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(id);
  }, [ready, paused, index, count, go]);

  // Pause while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") go(index + 1);
    if (event.key === "ArrowLeft") go(index - 1);
  };

  const onPointerDown = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse") return;
    swipeFrom.current = event.clientX;
  };
  const onPointerUp = (event: React.PointerEvent) => {
    if (swipeFrom.current === null) return;
    const dx = event.clientX - swipeFrom.current;
    swipeFrom.current = null;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="Featured"
      className={`hero-slider ${ready && count > 1 ? "is-ready" : ""} ${paused ? "is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {slides.map((slide, i) => {
        const active = i === index;
        const Heading = i === 0 ? "h1" : "h2";
        return (
          <div
            key={slide.key}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={!active}
            inert={!active}
            className={`hs-slide ${active ? "is-active" : ""}`}
          >
            <div aria-hidden className="hs-bg">
              <Image
                src={slide.image}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div aria-hidden className="hs-veil" />

            <div className="hs-inner mx-auto grid h-full max-w-[1400px] grid-cols-1 items-end gap-10 lg:items-center px-5 md:px-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
              <div className="hs-copy">
                <p className="hs-line">
                  <span className="label inline-flex items-center gap-3 text-cream/75">
                    <span aria-hidden className="hs-dash" />
                    {slide.eyebrow}
                  </span>
                </p>
                <Heading className="hs-line hs-title">
                  <span className="block">{slide.title}</span>
                </Heading>
                <p className="hs-line hs-sub">
                  <span className="block">{slide.subtitle}</span>
                </p>
                <div className="hs-line pt-2">
                  <span className="block">
                    {slide.cta.external ? (
                      <a href={slide.cta.href} target="_blank" rel="noreferrer noopener" className="btn-outline">
                        {slide.cta.label} <Arrow />
                      </a>
                    ) : (
                      <Link href={slide.cta.href} className="btn-outline">
                        {slide.cta.label} <Arrow dir="right" />
                      </Link>
                    )}
                  </span>
                </div>
              </div>

              {slide.art ? (
                <div aria-hidden className={`hs-art hidden lg:block ${slide.artShape === "portrait" ? "is-portrait" : ""}`}>
                  <Image src={slide.art} alt="" fill sizes="34vw" className="object-cover" />
                </div>
              ) : null}
            </div>
          </div>
        );
      })}

      {/* One control bar, bottom centre: prev · counter · dots · next. */}
      {count > 1 ? (
        <div className="hs-controls">
          <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)} className="hs-arrow">
            <Arrow dir="left" />
          </button>
          <span className="hs-count label tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <span className="flex items-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.key}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className={`hs-dot ${i === index ? "is-active" : ""}`}
                style={{ "--slide-ms": `${DURATION}ms` } as React.CSSProperties}
              />
            ))}
          </span>
          <button type="button" aria-label="Next slide" onClick={() => go(index + 1)} className="hs-arrow">
            <Arrow dir="right" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
