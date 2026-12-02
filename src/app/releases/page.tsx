import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import ReleaseCatalogue from "@/components/ReleaseCatalogue";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = { title: "RELEASES" };

export default function ReleasesPage() {
  return (
    <>
      <section className="section">
        <div className="mx-auto max-w-[1400px]">
          <SectionTitle as="h1" eyebrow="Catalogue" title="Releases" />
          <ReleaseCatalogue />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
