import Image from "next/image";
import type { CSSProperties } from "react";
import { events } from "@/data/events";
import { moments } from "@/data/moments";
import Card3D from "./Card3D";
import PointerField from "./PointerField";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/** How far each photo floats — bigger is nearer, so it moves more. */
const DEPTHS = [1, 0.45, 1.35, 0.75];

/**
 * A floating gallery wall: the photos hang at different depths, drift with
 * the cursor (pointer parallax, scaled by depth) and slide past each other
 * as the page scrolls (scroll-driven, also scaled by depth). One job per
 * wrapper: parallax > scroll float > reveal > tilt card.
 */
export default function Moments() {
  return (
    <section id="moments" className="relative scroll-mt-20 overflow-hidden px-5 py-24 md:px-10 md:py-36">
      <div aria-hidden className="absolute inset-0">
        <Image src="/images/artists/statelines-2.jpg" alt="" fill sizes="100vw" className="photo-grade object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <SectionHead
          index={events.length ? "03" : "02"}
          label="Gallery"
          title="Moments"
          aside="Move your cursor — the wall moves with you"
        />

        <PointerField className="gallery">
          {moments.map((moment, i) => (
            <div
              key={moment.src}
              className={`gallery-slot gallery-slot-${i}`}
              style={{ "--d": DEPTHS[i % DEPTHS.length] } as CSSProperties}
            >
              <div className="gallery-par">
                <div className="gallery-float">
                  <Reveal variant="rise3d" delay={i * 140}>
                    <figure className="group">
                      <Card3D innerClassName="gallery-card">
                        <span className="gallery-clip">
                          <Image
                            src={moment.src}
                            alt={moment.alt}
                            fill
                            sizes="(min-width: 768px) 40vw, 90vw"
                            className="photo-grade object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-110"
                          />
                        </span>
                        <figcaption className="gallery-cap depth-1">
                          <span className="label text-cream/50">{String(i + 1).padStart(2, "0")}</span>
                          <span className="label">{moment.alt}</span>
                        </figcaption>
                      </Card3D>
                    </figure>
                  </Reveal>
                </div>
              </div>
            </div>
          ))}
        </PointerField>
      </div>
    </section>
  );
}
