import Image from "next/image";
import Reveal from "./Reveal";

/**
 * A wide photo in a frame that starts tipped back in 3D and stands up as it
 * scrolls into view, while the photo pans inside it (scroll-driven CSS — it
 * simply sits flat where scroll timelines aren't supported).
 */
export default function StageWindow() {
  return (
    <section aria-label="Live" className="relative overflow-hidden px-5 py-10 md:px-10 md:py-16">
      <div className="stage-window mx-auto max-w-[1400px]">
        <div className="stage-frame relative aspect-[4/5] overflow-hidden sm:aspect-[16/10] md:aspect-[21/9]">
          <Image
            src="/images/break-manja.jpg"
            alt="MANJA on stage"
            fill
            sizes="(min-width: 1400px) 1400px, 100vw"
            className="stage-img photo-grade object-cover object-[36%_30%]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/40" />
          <div aria-hidden className="stage-scan absolute inset-0" />

          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-6 p-5 md:p-12">
            <Reveal variant="split" split="3d" as="p" className="stage-word">
              Live
            </Reveal>
            <Reveal variant="up" delay={300} as="p" className="label max-w-xs leading-relaxed text-cream/75 md:text-right">
              From Jakarta stages to festivals across Asia
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
