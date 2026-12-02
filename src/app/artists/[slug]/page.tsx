import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import ArtistGrid from "@/components/ArtistGrid";
import ContactCta from "@/components/ContactCta";
import Monogram from "@/components/Monogram";
import PhotoCarousel from "@/components/PhotoCarousel";
import ReleaseCard from "@/components/ReleaseCard";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { stagger } from "@/components/stagger";
import { allArtists, getArtist } from "@/data/artists";
import { allReleases } from "@/data/releases";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allArtists.map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtist(slug);
  return { title: artist?.name ?? "ARTIST" };
}

/**
 * An artist's page, after Sun Eater's talent pages: a full-width photo with
 * the name over it, the bio (when there is one), then their music beside a
 * photo slider, booking, and the rest of the roster.
 */
export default async function ArtistPage({ params }: Params) {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) notFound();

  const theirs = allReleases.filter((r) => r.artist === artist.name);
  const photos = artist.photos?.length ? artist.photos : artist.image ? [artist.image] : [];
  const others = allArtists.filter((a) => a.slug !== artist.slug);

  return (
    <>
      <section className="artist-hero">
        <div aria-hidden className="artist-hero-bg">
          {artist.image ? (
            <Image src={artist.image} alt="" fill priority sizes="100vw" className="object-cover" />
          ) : (
            <Monogram name={artist.name} />
          )}
        </div>
        <div aria-hidden className="artist-hero-veil" />
        {/* Sharp portrait over the blurred backdrop on desktop: the source
            photos are small, so they never get stretched full-width there. */}
        {artist.image ? (
          <Reveal variant="media" className="hidden lg:block">
            <span className="media artist-hero-art">
              <Image src={artist.image} alt="" fill sizes="30vw" className="object-cover" />
            </span>
          </Reveal>
        ) : null}
        <div className="relative mx-auto flex h-full max-w-[1400px] items-end px-5 pb-12 md:px-10 md:pb-16">
          <div>
            <Reveal variant="fade">
              <Link href="/artists" className="link-line label inline-flex items-center gap-2 text-cream/70">
                <Arrow dir="left" /> All artists
              </Link>
            </Reveal>
            <Reveal variant="split" split="words" as="h1" className="artist-hero-name mt-6">
              {artist.name}
            </Reveal>
          </div>
        </div>
      </section>

      {artist.bio?.length ? (
        <section className="section pb-0">
          <div className="mx-auto max-w-[1400px] space-y-5 text-lg leading-relaxed text-cream/75">
            {artist.bio.map((paragraph, i) => (
              <Reveal key={paragraph} as="p" variant="up" delay={stagger(i, 90)}>
                {paragraph}
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle title="Music" />
            {theirs.length ? (
              <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6">
                {theirs.map((release, i) => (
                  <Reveal key={`${release.title}-${i}`} as="li" variant="media" delay={stagger(i % 4)} demo={release.demo}>
                    <ReleaseCard release={release} sizes="(min-width: 1024px) 24vw, 45vw" />
                  </Reveal>
                ))}
              </ul>
            ) : (
              <Reveal variant="fade" as="p" className="text-cream/55">
                No releases listed yet.
              </Reveal>
            )}
          </div>

          {photos.length ? (
            <div>
              <SectionTitle title="Photos" />
              <Reveal variant="media">
                <span className="media block">
                  <PhotoCarousel photos={photos} alt={artist.name} />
                </span>
              </Reveal>
            </div>
          ) : null}
        </div>
      </section>

      <ContactCta title="Book" accent={artist.name} subject={artist.name} />

      {others.length ? (
        <section className="section">
          <div className="mx-auto max-w-[1400px]">
            <SectionTitle title="More artists" action={{ label: "View all artists", href: "/artists" }} />
            <ArtistGrid list={others} limit={4} />
          </div>
        </section>
      ) : null}
    </>
  );
}
