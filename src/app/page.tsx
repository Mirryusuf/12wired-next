import About from "@/components/About";
import ArtistGrid from "@/components/ArtistGrid";
import ContactCta from "@/components/ContactCta";
import Events from "@/components/Events";
import HeroSlider, { type HeroSlide } from "@/components/HeroSlider";
import LatestRelease from "@/components/LatestRelease";
import NameStrip from "@/components/NameStrip";
import SectionTitle from "@/components/SectionTitle";
import { artistByName, artists } from "@/data/artists";
import { releases } from "@/data/releases";

/** Opening slides: the newest release first, then one per artist. */
function buildSlides(): HeroSlide[] {
  const slides: HeroSlide[] = [];
  const latest = releases[0];

  if (latest) {
    const artist = artistByName(latest.artist);
    slides.push({
      key: `release-${latest.title}`,
      eyebrow: "New release — out now",
      title: latest.title,
      subtitle: latest.artist,
      image: artist?.image ?? latest.cover,
      art: latest.cover,
      cta: { label: "Listen now", href: latest.href, external: true },
    });
  }

  // At most four artist slides, however big the roster gets.
  for (const artist of artists.slice(0, 4)) {
    const theirs = releases.filter((r) => r.artist === artist.name);
    const photos = artist.photos ?? [];
    slides.push({
      key: `artist-${artist.slug}`,
      eyebrow: "Artist",
      title: artist.name,
      subtitle: theirs.length ? `Latest release: ${theirs[0].title}` : "On the Rockstar Musik Indonesia roster",
      image: photos.find((p) => p !== artist.image) ?? artist.image ?? "",
      art: artist.image,
      artShape: "portrait",
      cta: { label: "View artist", href: `/artists/${artist.slug}` },
    });
  }

  return slides.filter((s) => s.image);
}

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={buildSlides()} />
      <LatestRelease />

      <section className="section pt-0">
        <div className="mx-auto max-w-[1400px]">
          <SectionTitle title="Artists" action={{ label: "View all artists", href: "/artists" }} />
          <ArtistGrid limit={8} />
        </div>
      </section>

      <NameStrip />
      <Events />
      <About />
      <ContactCta />
    </>
  );
}
