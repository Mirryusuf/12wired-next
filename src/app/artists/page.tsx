import type { Metadata } from "next";
import ArtistRoster from "@/components/ArtistRoster";
import ArtistSpotlight from "@/components/ArtistSpotlight";
import CrossMarquee from "@/components/CrossMarquee";
import SectionHead from "@/components/SectionHead";
import { artists } from "@/data/artists";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "ARTISTS",
};

export default function ArtistsPage() {
  return (
    <>
      <section className="relative overflow-hidden px-5 pb-20 pt-36 md:px-10 md:pb-28 md:pt-48">
        <div aria-hidden className="section-glow section-glow-right" />
        <div className="relative mx-auto max-w-[1400px]">
          <SectionHead
            as="h1"
            index="01"
            label="The roster"
            title="Artists"
            aside={`${artists.length} artists on the roster. Hover a name to meet them.`}
          />
          <ArtistRoster />
        </div>
      </section>
      <CrossMarquee
        a={artists.map((a) => a.name).join(" ✦ ")}
        b={site.tagline}
      />
      <section className="relative overflow-x-clip px-5 py-24 md:px-10 md:py-36">
        <div aria-hidden className="section-glow section-glow-left" />
        <div className="relative mx-auto max-w-[1400px]">
          <ArtistSpotlight />
        </div>
      </section>
    </>
  );
}
