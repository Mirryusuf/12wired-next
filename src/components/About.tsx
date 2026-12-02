import Link from "next/link";
import { allArtists, artists } from "@/data/artists";
import { events } from "@/data/events";
import { allReleases, releases } from "@/data/releases";
import Arrow from "./Arrow";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { stagger } from "./stagger";

// "Live dates" only once there are some; until then the founding year fills
// the third slot.
type Stat = { label: string; value: number; demo?: number };

const stats: Stat[] = [
  { label: "Artists", value: artists.length, demo: allArtists.length },
  { label: "Releases", value: releases.length, demo: allReleases.length },
  events.length ? { label: "Live dates", value: events.length } : { label: "Founded", value: 2020 },
];

export default function About() {
  return (
    <section id="about" className="section scroll-mt-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-24">
        <SectionTitle eyebrow="The label" title="About us" className="lg:mb-0" />

        <div>
          <Reveal variant="split" split="words" as="p" className="about-lead">
            Founded in Jakarta in 2020, Rockstar Musik Indonesia is driven to illuminate Indonesia&apos;s most
            electrifying, diverse talents.
          </Reveal>

          <dl className="mt-12 grid grid-cols-3 border-t border-cream/10">
            {stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                variant="up"
                delay={stagger(i, 120)}
                className={`pt-8 ${i ? "border-l border-cream/10 pl-5 md:pl-8" : "pr-5"}`}
              >
                <dt className="label text-cream/50">{stat.label}</dt>
                <dd className="stat-num mt-3">
                  {stat.demo !== undefined && stat.demo !== stat.value ? (
                    <>
                      <span data-real="">
                        <CountUp to={stat.value} />
                      </span>
                      <span data-demo="">
                        <CountUp to={stat.demo} />
                      </span>
                    </>
                  ) : (
                    <CountUp to={stat.value} />
                  )}
                </dd>
              </Reveal>
            ))}
          </dl>

          <Reveal variant="up" delay={200} className="mt-12">
            <Link href="/artists" className="btn-outline">
              Meet the roster <Arrow dir="right" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
