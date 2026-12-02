import Image from "next/image";
import Link from "next/link";
import type { Artist } from "@/data/artists";
import Arrow from "./Arrow";
import Monogram from "./Monogram";

/**
 * Square artist portrait with the name large in the bottom-left corner
 * (Sun Eater's talent grid). Hover zooms the photo, draws the inner frame and
 * slides a "view artist" line in under the name.
 */
export default function ArtistCard({
  artist,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  artist: Artist;
  sizes?: string;
}) {
  return (
    <Link href={`/artists/${artist.slug}`} className="card group block">
      <span className="card-media media aspect-square">
        {artist.image ? (
          <Image src={artist.image} alt={artist.name} fill sizes={sizes} className="card-img object-cover" />
        ) : (
          <Monogram name={artist.name} />
        )}
        <span aria-hidden className="artist-shade" />
        <span aria-hidden className="card-frame" />
        <span className="artist-name">
          <span className="block">{artist.name}</span>
          <span className="artist-more label">
            View artist <Arrow dir="right" />
          </span>
        </span>
      </span>
    </Link>
  );
}
