import Image from "next/image";
import { site } from "@/data/site";
import Marquee from "./Marquee";
import PointerField from "./PointerField";

export default function Hero() {
  return (
    <section className="relative">
      <PointerField className="relative flex min-h-[72svh] items-end overflow-hidden sm:min-h-[80svh] lg:min-h-[88svh]">
        {/* Inset past the edges so the parallax shift never exposes a gap. */}
        {/* Three wrappers, three jobs: scroll drift, pointer parallax (plus
            the colour grade), and the entrance zoom/unblur on the image. */}
        <div className="hero-scroll-bg absolute inset-0">
          <div className="hero-par-bg photo-grade absolute -inset-[5%]">
            {/* Opens out of a dark blur and settles from an overscale. */}
            <Image
              src="/images/hero-still-young.jpg"
              alt=""
              fill
              priority
              sizes="110vw"
              className="animate-hero-zoom object-cover object-[50%_30%] md:object-center"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/60" />

        <div className="hero-scroll-out relative w-full px-5 pb-12 sm:pb-16 md:px-10 md:pb-24">
          <div className="hero-par-mark mx-auto max-w-[1400px]">
            <Image
              src="/images/logo.png"
              alt={site.name}
              width={805}
              height={734}
              priority
              className="w-[min(44vw,220px)] animate-mark-in object-contain [animation-delay:500ms] sm:w-[min(36vw,260px)] lg:w-[300px]"
            />
            <p className="label mt-4 animate-track-in text-cream/70 [animation-delay:900ms] sm:mt-6">
              Where talent meets opportunities
            </p>
          </div>
        </div>

      </PointerField>

      <Marquee
        text="STILL YOUNG OUT NOW"
        className="border-y border-ink/20 bg-chrome py-3 text-base type-wide font-medium uppercase tracking-tight text-ink sm:py-4 sm:text-xl md:py-5 md:text-3xl"
      />
    </section>
  );
}
