import type { CSSProperties } from "react";
import { allArtists, type Artist } from "@/data/artists";
import ArtistCard from "./ArtistCard";
import Reveal from "./Reveal";
import { stagger } from "./stagger";

/** Columns on large screens for a roster of `n`: two fill a row, four max. */
const lgCols = (n: number) => (n >= 4 ? 4 : n === 3 ? 3 : 2);

/**
 * Square artist cards, Sun Eater style. Demo copies render too (hidden by CSS
 * unless the footer toggle is on Demo), so the large-screen column count is
 * given for both cases and CSS picks one.
 */
export default function ArtistGrid({ list = allArtists, limit }: { list?: Artist[]; limit?: number }) {
  const shown = limit ? list.slice(0, limit) : list;
  const realCount = shown.filter((a) => !a.demo).length;

  return (
    <ul
      className="artist-grid"
      style={{ "--cols-real": lgCols(realCount || 1), "--cols-demo": lgCols(shown.length) } as CSSProperties}
    >
      {shown.map((artist, i) => (
        <Reveal key={artist.slug} as="li" variant="media" delay={stagger(i % 4, 120)} demo={artist.demo}>
          <ArtistCard artist={artist} />
        </Reveal>
      ))}
    </ul>
  );
}
