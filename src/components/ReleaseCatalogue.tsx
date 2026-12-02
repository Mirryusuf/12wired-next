"use client";

import { useMemo, useState } from "react";
import { allReleases as releases } from "@/data/releases";
import ReleaseCard from "./ReleaseCard";
import Reveal from "./Reveal";
import { stagger } from "./stagger";

/**
 * The full catalogue, after Sun Eater: "Sort by" and "Artist" selects above a
 * grid of covers with title, artist and year underneath.
 */
export default function ReleaseCatalogue() {
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [artist, setArtist] = useState("ALL");
  const artists = useMemo(() => Array.from(new Set(releases.map((r) => r.artist))), []);

  const list = useMemo(() => {
    const filtered = artist === "ALL" ? releases : releases.filter((r) => r.artist === artist);
    // The data is kept newest-first, so "oldest" is simply the reverse.
    return sort === "newest" ? filtered : [...filtered].reverse();
  }, [sort, artist]);

  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-end gap-5 md:mb-14">
        <label className="select-field">
          <span className="label text-cream/45">Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as "newest" | "oldest")}>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </label>
        <label className="select-field">
          <span className="label text-cream/45">Artist</span>
          <select value={artist} onChange={(e) => setArtist(e.target.value)}>
            <option value="ALL">All artists</option>
            {artists.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((release, i) => (
          <Reveal key={`${sort}-${artist}-${release.title}-${i}`} as="li" variant="media" delay={stagger(i % 5)} demo={release.demo}>
            <ReleaseCard release={release} />
          </Reveal>
        ))}
      </ul>
    </>
  );
}
