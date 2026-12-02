"use client";

import Image from "next/image";
import Link from "next/link";
import { artists as roster } from "@/data/artists";
import { useEffect, useMemo, useRef, useState } from "react";
import { releases } from "@/data/releases";
import Card3D from "./Card3D";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { stagger } from "./stagger";
import Arrow from "./Arrow";

/**
 * "Record player": the selected release sits on the left as a sleeve with
 * its vinyl pulled out and spinning; the tracklist on the right picks what
 * is on the platter (hover or focus a row). Artist chips filter the list,
 * with a chrome pill that slides to the active chip.
 */
export default function Releases() {
  const artists = useMemo(() => ["All", ...Array.from(new Set(releases.map((r) => r.artist)))], []);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(0);
  const chipsRef = useRef<HTMLDivElement>(null);

  const list = filter === "All" ? releases : releases.filter((r) => r.artist === filter);
  const current = list[selected] ?? list[0];

  // Slide the pill under the active chip (and keep it there on resize).
  useEffect(() => {
    const place = () => {
      const bar = chipsRef.current;
      const chip = bar?.querySelector<HTMLElement>(`[data-chip="${filter}"]`);
      if (!bar || !chip) return;
      bar.style.setProperty("--cx", `${chip.offsetLeft}px`);
      bar.style.setProperty("--cy", `${chip.offsetTop}px`);
      bar.style.setProperty("--cw", `${chip.offsetWidth}px`);
      bar.style.setProperty("--ch", `${chip.offsetHeight}px`);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [filter]);

  return (
    <section id="releases" className="relative scroll-mt-20 px-5 py-24 md:px-10 md:py-36">
      <div aria-hidden className="section-glow section-glow-left" />
      <div className="relative mx-auto max-w-[1400px]">
        <SectionHead
          index="01"
          label="Discography"
          title="Releases"
          aside={`${releases.length} release${releases.length === 1 ? "" : "s"}${
            artists.length > 2 ? ` from ${artists.length - 1} artists` : ""
          }. Hover a track to put it on the platter.`}
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
          {/* Platter */}
          <Reveal variant="rise3d" className="self-start lg:sticky lg:top-28">
            <div className="player">
              <div key={current.title} className="player-stage">
                <div aria-hidden className="vinyl player-vinyl">
                  <div className="vinyl-spin is-spinning">
                    <span className="vinyl-label">
                      <Image src={current.cover} alt="" fill sizes="120px" className="object-cover" />
                    </span>
                  </div>
                </div>
                <Card3D className="player-sleeve-wrap" innerClassName="player-sleeve">
                  <span className="player-sleeve-clip">
                    <Image
                      src={current.cover}
                      alt={`${current.artist} — ${current.title}`}
                      fill
                      sizes="(min-width: 1024px) 34vw, 78vw"
                      className="object-cover"
                    />
                  </span>
                </Card3D>
              </div>

              <div className="mt-8 flex items-end justify-between gap-6">
                <div key={current.title} className="player-meta min-w-0">
                  <p className="label text-cream/50">{current.artist}</p>
                  <p className="player-title type-wide">{current.title}</p>
                </div>
                <Magnetic strength={0.4}>
                  <a
                    href={current.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Play ${current.artist} — ${current.title}`}
                    className="play-btn"
                    data-cursor="Play"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 translate-x-[1px]">
                      <path d="M7 4.5v15l13-7.5z" fill="currentColor" />
                    </svg>
                  </a>
                </Magnetic>
              </div>
            </div>
          </Reveal>

          {/* Tracklist */}
          <div>
            {/* Filters only earn their place with more than one artist. */}
            <div
              ref={chipsRef}
              role="tablist"
              aria-label="Filter by artist"
              className={`chips mb-10 ${artists.length > 2 ? "" : "hidden"}`}
            >
              <span aria-hidden className="chip-pill" />
              {artists.map((artist) => (
                <button
                  key={artist}
                  type="button"
                  role="tab"
                  aria-selected={artist === filter}
                  data-chip={artist}
                  onClick={() => {
                    setFilter(artist);
                    setSelected(0);
                  }}
                  className={`chip label ${artist === filter ? "is-active" : ""}`}
                >
                  {artist}
                </button>
              ))}
            </div>

            <ol className="tracklist border-t border-cream/15">
              {list.map((release, i) => (
                <Reveal key={`${filter}-${release.title}`} as="li" variant="row" delay={stagger(i, 60)}>
                  <a
                    href={release.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    data-cursor="Play"
                    onPointerEnter={() => setSelected(i)}
                    onFocus={() => setSelected(i)}
                    className={`track row-in group ${i === selected ? "is-active" : ""}`}
                  >
                    <span className="track-no label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="track-thumb">
                      <Image src={release.cover} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="track-title block">{release.title}</span>
                      <span className="label mt-1 block text-cream/45">{release.artist}</span>
                    </span>
                    <span aria-hidden className="eq track-eq">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span aria-hidden className="track-arrow">
                      <Arrow />
                    </span>
                  </a>
                </Reveal>
              ))}
            </ol>

            {/* Short catalogue: introduce the roster under the tracklist. */}
            {releases.length < 4 ? (
              <div className="mt-14">
                <Reveal variant="fade" as="p" className="label mb-6 text-cream/45">
                  On the roster
                </Reveal>
                <ul className="grid grid-cols-2 gap-5">
                  {roster.map((artist, i) => (
                    <Reveal key={artist.name} as="li" variant="rise3d" delay={stagger(i, 120)}>
                      <Link href="/artists" className="group block" data-cursor="Meet">
                        <Card3D innerClassName="roster-card">
                          <span className="roster-card-clip">
                            {artist.image ? (
                              <Image
                                src={artist.image}
                                alt={artist.name}
                                fill
                                sizes="(min-width: 1024px) 22vw, 45vw"
                                className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-110"
                              />
                            ) : null}
                            <span aria-hidden className="roster-card-shade" />
                          </span>
                          <span className="roster-card-name type-wide depth-1">{artist.name}</span>
                        </Card3D>
                      </Link>
                    </Reveal>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
