import Link from "next/link";
import { allArtists } from "@/data/artists";
import Reveal from "./Reveal";
import { stagger } from "./stagger";

/**
 * The roster as a row of names between two hairlines — the spot where Juni
 * shows its artists' logos. Each name links to the artist's page. A long
 * roster wraps into centred rows; demo copies follow the footer toggle.
 */
export default function NameStrip() {
  return (
    <section aria-label="Roster" className="border-y border-cream/10 px-5 py-14 md:px-10 md:py-20">
      <ul className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-10 gap-y-5 md:gap-x-16 md:gap-y-7">
        {allArtists.map((artist, i) => (
          <Reveal key={artist.slug} as="li" variant="up" delay={stagger(i % 6, 90)} demo={artist.demo}>
            <Link href={`/artists/${artist.slug}`} className="name-strip-link">
              {artist.name}
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
