import Image from "next/image";
import Link from "next/link";
import { artists } from "@/data/artists";
import { events } from "@/data/events";
import { releases } from "@/data/releases";
import { site } from "@/data/site";
import Card3D from "./Card3D";
import CountUp from "./CountUp";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { stagger } from "./stagger";
import Arrow from "./Arrow";

// "Live dates" only once there are some; until then the founding year fills
// the third slot (00 live dates would read as a dead label).
const stats = [
  { label: "Artists", value: artists.length },
  { label: "Releases", value: releases.length },
  events.length ? { label: "Live dates", value: events.length } : { label: "Founded", value: 2020 },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden px-5 py-24 md:px-10 md:py-36">
      <div aria-hidden className="section-glow section-glow-left" />
      <div className="relative mx-auto max-w-[1400px]">
        <SectionHead index={events.length ? "04" : "03"} label="About" title="The label" aside={site.name} />

        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-24">
          <div>
            <Reveal
              variant="split"
              split="words"
              as="p"
              className="text-2xl font-medium uppercase leading-tight md:text-4xl"
            >
              Founded in Jakarta in 2020,
            </Reveal>
            <Reveal
              variant="split"
              split="words"
              delay={200}
              as="p"
              className="mt-3 text-2xl font-medium uppercase leading-tight text-cream/55 md:text-4xl"
            >
              driven to illuminate Indonesia&apos;s most electrifying, diverse talents
            </Reveal>

            <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-cream/15 pt-10 md:mt-16">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} variant="rise3d" delay={stagger(i, 140)}>
                  <dt className="label text-cream/50">{stat.label}</dt>
                  <dd className="stat-num type-wide mt-3">
                    <CountUp to={stat.value} />
                  </dd>
                </Reveal>
              ))}
            </dl>

            <Reveal variant="up" delay={300} className="mt-12 flex flex-wrap gap-4">
              <Magnetic>
                <Link href="/artists" className="btn-chrome label">
                  Meet the roster <Arrow dir="right" />
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={`mailto:${site.email.toLowerCase()}`}
                  className="btn-sweep label inline-block rounded-full border border-cream/40 px-7 py-4"
                >
                  Work with us
                </a>
              </Magnetic>
            </Reveal>
          </div>

          {/* Layered portrait: an offset frame behind, the photo, and a
              spinning badge floating in front — each at its own depth. */}
          <Reveal variant="rise3d" delay={150} className="relative mx-auto w-full max-w-md">
            <Card3D innerClassName="portrait">
              <span aria-hidden className="portrait-frame" />
              <span className="portrait-clip">
                <Image
                  src="/images/artists/gia-sabila-2.jpg"
                  alt="Gia Sabila"
                  fill
                  sizes="(min-width: 1024px) 30vw, 90vw"
                  className="object-cover"
                />
              </span>
              <span aria-hidden className="portrait-badge depth-2">
                <svg viewBox="0 0 120 120" className="badge-ring">
                  <defs>
                    <path id="about-badge-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                  </defs>
                  <text className="badge-text">
                    <textPath href="#about-badge-path" textLength="289" lengthAdjust="spacing">
                      WHERE TALENT MEETS OPPORTUNITIES •
                    </textPath>
                  </text>
                </svg>
                <Image src="/images/logo-icon.png" alt="" width={40} height={40} className="badge-logo" />
              </span>
              <span className="portrait-caption depth-1 label">Gia Sabila</span>
            </Card3D>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
