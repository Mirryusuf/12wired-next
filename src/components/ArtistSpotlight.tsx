import Image from "next/image";
import { artists } from "@/data/artists";
import { releases } from "@/data/releases";
import { site } from "@/data/site";
import Card3D from "./Card3D";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import Arrow from "./Arrow";

/**
 * One spread per artist, alternating sides: a stack of their photos at
 * different depths and angles (each a tilt card), with the name in 3D chrome,
 * their releases and a booking link. Uses every photo in `artist.photos`.
 */
export default function ArtistSpotlight() {
  return (
    <div className="space-y-28 md:space-y-40">
      {artists.map((artist, i) => {
        const photos = artist.photos?.length ? artist.photos : artist.image ? [artist.image] : [];
        const [main, ...rest] = photos;
        const theirs = releases.filter((r) => r.artist === artist.name);
        const flip = i % 2 === 1;

        return (
          <section
            key={artist.name}
            aria-label={artist.name}
            className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-24"
          >
            {main ? (
              <div className={`spot-stack ${flip ? "lg:order-2" : ""}`}>
                <div className="spot-main">
                  <Reveal variant="rise3d">
                    <Card3D innerClassName="spot-photo">
                      <span className="spot-clip aspect-[4/5]">
                        <Image src={main} alt={artist.name} fill sizes="(min-width: 1024px) 34vw, 70vw" className="object-cover" />
                      </span>
                    </Card3D>
                  </Reveal>
                </div>
                {rest.slice(0, 2).map((src, j) => (
                  <div key={src} className={`spot-side spot-side-${j + 1}`}>
                    <Reveal variant="rise3d" delay={200 + j * 160}>
                      <Card3D innerClassName="spot-photo">
                        <span className="spot-clip aspect-square">
                          <Image src={src} alt="" fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
                        </span>
                      </Card3D>
                    </Reveal>
                  </div>
                ))}
              </div>
            ) : null}

            <div className={flip ? "lg:order-1" : ""}>
              <Reveal variant="fade" className="section-eyebrow mb-6 flex items-center gap-4">
                <span className="label text-flame">({String(i + 1).padStart(2, "0")})</span>
                <span aria-hidden className="section-rule" />
                <span className="label text-cream/60">Spotlight</span>
              </Reveal>
              <Reveal variant="split" split="3d" as="h2" className="spot-name">
                {artist.name}
              </Reveal>

              {theirs.length ? (
                <div className="mt-10">
                  <Reveal variant="fade" as="p" className="label mb-4 text-cream/45">
                    Releases
                  </Reveal>
                  <ul className="border-t border-cream/15">
                    {theirs.map((release, k) => (
                      <Reveal key={release.title} as="li" variant="row" delay={k * 80}>
                        <a
                          href={release.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          data-cursor="Play"
                          className="track row-in group"
                        >
                          <span className="track-thumb">
                            <Image src={release.cover} alt="" fill sizes="64px" className="object-cover" />
                          </span>
                          <span className="track-title min-w-0 flex-1">{release.title}</span>
                          <span aria-hidden className="track-arrow">
                            <Arrow />
                          </span>
                        </a>
                      </Reveal>
                    ))}
                  </ul>
                </div>
              ) : null}

              <Reveal variant="up" delay={250} className="mt-10">
                <Magnetic>
                  <a
                    href={`mailto:${site.email.toLowerCase()}?subject=${encodeURIComponent(`Booking: ${artist.name}`)}`}
                    className="btn-chrome label"
                  >
                    Book {artist.name} <Arrow dir="right" />
                  </a>
                </Magnetic>
              </Reveal>
            </div>
          </section>
        );
      })}
    </div>
  );
}
