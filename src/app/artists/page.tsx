import type { Metadata } from "next";
import ArtistGrid from "@/components/ArtistGrid";
import ContactCta from "@/components/ContactCta";
import NameStrip from "@/components/NameStrip";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = { title: "ARTISTS" };

export default function ArtistsPage() {
  return (
    <>
      <section className="section">
        <div className="mx-auto max-w-[1400px]">
          <SectionTitle as="h1" eyebrow="The roster" title="Artists" />
          <ArtistGrid />
        </div>
      </section>
      <NameStrip />
      <ContactCta title="Book an" accent="artist" />
    </>
  );
}
