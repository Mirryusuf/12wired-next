import Image from "next/image";
import Link from "next/link";
import { artistByName } from "@/data/artists";
import { demoReleases, releases } from "@/data/releases";
import Arrow from "./Arrow";
import ReleaseCard from "./ReleaseCard";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { stagger } from "./stagger";

/**
 * "New Releases": the newest release as a feature (sleeve with the record
 * sliding out on hover, details beside it), then the next few as a cover grid
 * in Juni's overlay style. Works from one release up.
 */
export default function LatestRelease() {
  const [latest, ...rest] = releases;
  if (!latest) return null;
  const artist = artistByName(latest.artist);
  const more = [...rest, ...demoReleases].slice(0, 4);
  // With no real releases beyond the feature, the whole grid is demo content.
  const gridIsDemo = !rest.length;

  return (
    <section id="releases" className="section scroll-mt-24">
      <div className="mx-auto max-w-[1400px]">
        <SectionTitle title="New releases" align="center" />

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-20">
          <Reveal variant="media">
            <a
              href={latest.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Listen to ${latest.title} by ${latest.artist}`}
              className="feature-sleeve group"
            >
              <span aria-hidden className="feature-vinyl">
                <span className="feature-vinyl-label">
                  <Image src={latest.cover} alt="" fill sizes="120px" className="object-cover" />
                </span>
              </span>
              <span className="media feature-cover">
                <Image
                  src={latest.cover}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="card-img object-cover"
                />
                <span aria-hidden className="card-frame" />
              </span>
            </a>
          </Reveal>

          <div>
            <Reveal variant="fade" as="p" className="label text-flame">
              Latest release
            </Reveal>
            <Reveal variant="split" split="words" as="h3" className="feature-title mt-4">
              {latest.title}
            </Reveal>
            <Reveal variant="up" delay={150} className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-cream/70">
              {artist ? (
                <Link href={`/artists/${artist.slug}`} className="link-line font-semibold text-cream">
                  {latest.artist}
                </Link>
              ) : (
                <span className="font-semibold text-cream">{latest.artist}</span>
              )}
              {latest.year ? <span>{latest.year}</span> : null}
            </Reveal>
            <Reveal variant="up" delay={250} className="mt-9 flex flex-wrap gap-3">
              <a href={latest.href} target="_blank" rel="noreferrer noopener" className="btn-solid">
                Listen now <Arrow />
              </a>
              {artist ? (
                <Link href={`/artists/${artist.slug}`} className="btn-outline">
                  Artist page <Arrow dir="right" />
                </Link>
              ) : null}
            </Reveal>
          </div>
        </div>

        {more.length ? (
          <ul className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6" data-demo={gridIsDemo ? "" : undefined}>
            {more.map((release, i) => (
              <Reveal key={`${release.title}-${i}`} as="li" variant="media" delay={stagger(i)} demo={release.demo}>
                <ReleaseCard release={release} variant="overlay" />
              </Reveal>
            ))}
          </ul>
        ) : null}

        <Reveal variant="fade" className="mt-16 flex justify-center">
          <Link href="/releases" className="btn-outline">
            View all releases <Arrow dir="right" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
