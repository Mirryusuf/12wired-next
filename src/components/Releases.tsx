import Image from "next/image";
import { releases } from "@/data/releases";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { stagger } from "./stagger";

export default function Releases() {
  return (
    <section id="releases" className="scroll-mt-20 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <Reveal variant="split" split="3d" as="h2" className="display-xl mb-12 md:mb-16">
          Releases
        </Reveal>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {releases.map((release, i) => (
            <Reveal
              key={`${release.artist}-${release.title}`}
              as="li"
              variant="curtain"
              delay={stagger(i)}
            >
              <a
                href={release.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group block"
                data-cursor="Play"
              >
                <TiltCard className="card-sheen relative aspect-square overflow-hidden bg-ink-soft">
                  <div className="curtain-img absolute inset-0">
                    <Image
                      src={release.cover}
                      alt={`${release.artist} — ${release.title}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-110"
                    />
                  </div>
                  {/* Dims on hover; the cursor itself says "Play". Touch keeps
                      the plain cover, since there is no hover to read it on. */}
                  <div className="absolute inset-0 bg-ink/35 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </TiltCard>

                <div className="curtain-caption mt-4 space-y-1">
                  <p className="label text-cream/55">{release.artist}</p>
                  <p className="text-sm font-medium uppercase leading-snug transition-colors group-hover:text-flame md:text-base">
                    {release.title}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
