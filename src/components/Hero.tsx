import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { releases } from "@/data/releases";
import CrossMarquee from "./CrossMarquee";
import Magnetic from "./Magnetic";
import PointerField from "./PointerField";
import Reveal from "./Reveal";

export default function Hero() {
  const orbit = releases.slice(0, 10);
  const featured = releases[0];

  return (
    <section className="relative">
      <PointerField className="hero relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        {/* Atmosphere: graded photo far back (scroll drift > pointer
            parallax > entrance zoom, one job per wrapper), a veil, beams. */}
        <div aria-hidden className="hero-scroll-bg absolute inset-0">
          <div className="hero-par-bg photo-grade absolute -inset-[5%]">
            <Image
              src="/images/hero-still-young.jpg"
              alt=""
              fill
              priority
              sizes="110vw"
              className="animate-hero-zoom object-cover opacity-30"
            />
          </div>
        </div>
        <div aria-hidden className="hero-veil absolute inset-0" />
        <div aria-hidden className="hero-beams absolute inset-0">
          <span />
          <span />
          <span />
        </div>

        {/* A ring of covers turning in 3D. Pointer tilts the ring (outer),
            a CSS loop spins it (inner) — never both on one element. */}
        <div aria-hidden className="hero-orbit pointer-events-none absolute">
          <div className="orbit-tilt">
            <div className="orbit-spin">
              {orbit.map((release, i) => (
                <div
                  key={release.title}
                  className="orbit-item"
                  style={{ "--i": i, "--n": orbit.length } as CSSProperties}
                >
                  <Image src={release.cover} alt="" fill sizes="220px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Now playing, top right on desktop. */}
        <Reveal variant="rise3d" delay={1100} className="absolute right-10 top-32 z-10 hidden lg:block">
          <a
            href={featured.href}
            target="_blank"
            rel="noreferrer noopener"
            className="now-playing group"
            data-cursor="Play"
          >
            <span className="now-cover">
              <Image src={featured.cover} alt="" fill sizes="56px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="label block text-cream/50">Now playing</span>
              <span className="mt-1 block text-sm font-semibold uppercase">
                {featured.artist} — {featured.title}
              </span>
            </span>
            <span aria-hidden className="eq">
              <i />
              <i />
              <i />
              <i />
            </span>
          </a>
        </Reveal>

        <div className="hero-scroll-out relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-12 pt-36 md:px-10 md:pb-16">
          <Reveal variant="fade" className="mb-6 flex items-center gap-3 md:mb-8">
            <span aria-hidden className="live-dot" />
            <span className="label text-cream/70">Rockstar Musik Indonesia — Jakarta, est. 2020</span>
          </Reveal>

          <h1 className="hero-title">
            <Reveal as="span" variant="split" split="3d" className="block">
              Where talent
            </Reveal>
            <Reveal as="span" variant="split" split="3d" delay={180} className="sx-outline block md:pl-[14vw]">
              meets
            </Reveal>
            <Reveal as="span" variant="split" split="3d" delay={360} className="block">
              opportunities
            </Reveal>
          </h1>

          <div className="mt-10 flex flex-wrap items-center gap-4 md:mt-14">
            <Reveal variant="up" delay={800}>
              <Magnetic>
                <Link href="/artists" className="btn-chrome label">
                  Explore artists <span aria-hidden>→</span>
                </Link>
              </Magnetic>
            </Reveal>
            <Reveal variant="up" delay={900}>
              <Magnetic>
                <a
                  href="#releases"
                  className="btn-sweep label inline-block rounded-full border border-cream/40 px-7 py-4"
                >
                  Latest releases
                </a>
              </Magnetic>
            </Reveal>
          </div>
        </div>

        <div aria-hidden className="scroll-cue absolute bottom-12 right-5 z-10 hidden md:right-10 md:flex">
          <span className="label">Scroll</span>
          <span className="scroll-cue-line" />
        </div>
      </PointerField>

      <CrossMarquee a="Still Young — out now" b="Rockstar Musik Indonesia" />
    </section>
  );
}
