"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Arrow from "./Arrow";

/**
 * Photo slider for an artist's page (Sun Eater shows one beside the music
 * player). Cross-fades with a slight settle-in zoom; arrows, dots, keyboard
 * and swipe. No autoplay — the visitor is looking at the photos.
 */
export default function PhotoCarousel({ photos, alt }: { photos: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const from = useRef<number | null>(null);
  const count = photos.length;
  const go = (next: number) => setIndex(((next % count) + count) % count);

  if (!count) return null;

  return (
    <div
      className="photo-carousel"
      aria-roledescription="carousel"
      aria-label={`Photos of ${alt}`}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") from.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (from.current === null) return;
        const dx = e.clientX - from.current;
        from.current = null;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {photos.map((src, i) => (
        <div key={src} aria-hidden={i !== index} className={`pc-slide ${i === index ? "is-active" : ""}`}>
          <Image
            src={src}
            alt={i === index ? `${alt} — photo ${i + 1}` : ""}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ))}

      {count > 1 ? (
        <>
          <button type="button" aria-label="Previous photo" onClick={() => go(index - 1)} className="pc-arrow is-prev">
            <Arrow dir="left" />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => go(index + 1)} className="pc-arrow is-next">
            <Arrow dir="right" />
          </button>
          <div className="pc-dots">
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Photo ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className={`hs-dot ${i === index ? "is-active" : ""}`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
