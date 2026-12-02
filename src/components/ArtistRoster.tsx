"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { artists } from "@/data/artists";
import { releases } from "@/data/releases";
import Monogram from "./Monogram";
import Reveal from "./Reveal";
import { stagger } from "./stagger";

/**
 * The roster as a typographic list. On fine pointers a 3D photo card follows
 * the cursor and swaps to whichever name is hovered, leaning into the
 * direction of travel; the other names dim. Touch gets an inline thumbnail
 * per row instead.
 */
export default function ArtistRoster() {
  const [hovered, setHovered] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const preview = previewRef.current;
    const root = rootRef.current;
    if (!preview || !root || hovered === null) return;

    let raf = 0;
    let x = target.current.x;
    let y = target.current.y;

    const frame = () => {
      const dx = target.current.x - x;
      const dy = target.current.y - y;
      x += dx * 0.14;
      y += dy * 0.14;
      // Lean into the direction of travel, like a card on a string.
      const lean = Math.max(-14, Math.min(14, dx * 0.12));
      preview.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${lean}deg)`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [hovered]);

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const r = rootRef.current?.getBoundingClientRect();
    if (!r) return;
    target.current = { x: event.clientX - r.left, y: event.clientY - r.top };
  };

  return (
    <div
      ref={rootRef}
      className={`roster relative ${hovered !== null ? "is-hovering" : ""}`}
      onPointerMove={onMove}
      onPointerLeave={() => setHovered(null)}
    >
      <ol className="border-t border-cream/15">
        {artists.map((artist, i) => {
          const count = releases.filter((r) => r.artist === artist.name).length;
          return (
            <Reveal key={artist.name} as="li" variant="row" delay={stagger(i, 70)}>
              <div
                className={`roster-row row-in ${hovered === i ? "is-active" : ""}`}
                onPointerEnter={() => setHovered(i)}
              >
                <span className="label tabular-nums text-cream/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="roster-thumb md:hidden">
                  {artist.image ? (
                    <Image src={artist.image} alt="" fill sizes="56px" className="object-cover" />
                  ) : (
                    <Monogram name={artist.name} />
                  )}
                </span>
                <span className="roster-name type-wide">{artist.name}</span>
                <span className="label hidden text-cream/45 sm:block">
                  {count ? `${count} release${count > 1 ? "s" : ""}` : "Live act"}
                </span>
              </div>
            </Reveal>
          );
        })}
      </ol>

      <div ref={previewRef} aria-hidden className="roster-preview hidden md:block">
        <div className="roster-preview-card">
          {artists.map((artist, i) => (
            <div key={artist.name} className={`roster-shot ${hovered === i ? "is-active" : ""}`}>
              {artist.image ? (
                <Image src={artist.image} alt="" fill sizes="320px" className="object-cover" />
              ) : (
                <Monogram name={artist.name} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
