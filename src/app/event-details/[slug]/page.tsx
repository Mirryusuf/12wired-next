import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { events, getEvent } from "@/data/events";
import Card3D from "@/components/Card3D";
import DateCube from "@/components/DateCube";
import Reveal from "@/components/Reveal";
import { stagger } from "@/components/stagger";
import { site } from "@/data/site";
import Arrow from "@/components/Arrow";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return { title: "EVENT" };
  return {
    title: event.title,
    description: event.description?.[0] ?? `${event.schedule} — ${event.address}`,
  };
}

export default async function EventDetailsPage({ params }: Params) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const index = events.findIndex((e) => e.slug === event.slug);
  const next = events[(index + 1) % events.length];

  const shareUrl = `${site.url}/event-details/${event.slug}`;
  const shareText = "Check out this event. Hope to see you there!";
  const shares = [
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}`,
    },
  ];

  const facts = [
    { label: "Time", value: event.schedule },
    { label: "Location", value: event.address },
  ];

  return (
    <article className="relative overflow-x-clip px-5 pb-24 pt-32 md:px-10 md:pb-36 md:pt-44">
      <div aria-hidden className="section-glow section-glow-right" />

      <div className="relative mx-auto grid grid-cols-1 max-w-[1400px] gap-14 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
        {/* Left rail: stays put while the details scroll. */}
        <aside className="self-start lg:sticky lg:top-32">
          <Reveal variant="fade">
            <Link href="/#events" className="link-line label group text-cream/60">
              <span aria-hidden className="inline-block transition-transform duration-500 ease-out-expo group-hover:-translate-x-1.5">
                <Arrow dir="left" />
              </span>{" "}
              All events
            </Link>
          </Reveal>

          <Reveal variant="rise3d" delay={120} className="group mt-10 flex items-center gap-6">
            <DateCube dateLabel={event.dateLabel} dayLabel={event.dayLabel} size="lg" />
            <div>
              <p className="label text-flame">
                {event.dayLabel}, {event.dateLabel}
              </p>
              <p className="label mt-2 text-cream/50">{event.city}</p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={260} className="mt-12 hidden flex-wrap items-center gap-3 lg:flex">
            <span className="label mr-2 text-cream/50">Share</span>
            {shares.map((share) => (
              <a
                key={share.label}
                href={share.href}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-sweep label rounded-full border border-cream/30 px-4 py-2"
              >
                {share.label}
              </a>
            ))}
          </Reveal>
        </aside>

        <div>
          <Reveal
            variant="split"
            split="words"
            delay={180}
            as="h1"
            className="type-wide text-3xl font-semibold uppercase leading-[1.05] md:text-5xl lg:text-6xl"
          >
            {event.title}
          </Reveal>

          <dl className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {facts.map((fact, i) => (
              <Reveal key={fact.label} variant="rise3d" delay={260 + i * 100}>
                <Card3D innerClassName="glass-card h-full">
                  <dt className="label text-cream/45">{fact.label}</dt>
                  <dd className="mt-3 leading-relaxed">{fact.value}</dd>
                </Card3D>
              </Reveal>
            ))}
          </dl>

          {event.description?.length ? (
            <div className="mt-12 space-y-5 text-lg leading-relaxed text-cream/80">
              {event.description.map((paragraph, i) => (
                <Reveal key={paragraph} as="p" variant="up" delay={stagger(i, 90)}>
                  {paragraph}
                </Reveal>
              ))}
            </div>
          ) : null}

          <Reveal variant="up" className="mt-12 flex flex-wrap items-center gap-3 lg:hidden">
            <span className="label mr-2 text-cream/50">Share</span>
            {shares.map((share) => (
              <a
                key={share.label}
                href={share.href}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-sweep label rounded-full border border-cream/30 px-4 py-2"
              >
                {share.label}
              </a>
            ))}
          </Reveal>

          {/* Next show, as a ticket. */}
          <Reveal variant="rise3d" className="mt-20">
            <Link href={`/event-details/${next.slug}`} data-cursor="Next" className="ticket group block">
              <Card3D innerClassName="ticket-inner ticket-inline">
                <span className="ticket-top">
                  <DateCube dateLabel={next.dateLabel} dayLabel={next.dayLabel} />
                  <span className="label text-cream/50">Next event</span>
                </span>
                <span className="ticket-body depth-1">
                  <span className="ticket-title block">{next.title}</span>
                  <span className="ticket-tag label mt-4 inline-block">{next.city}</span>
                </span>
                <span aria-hidden className="arrow-orb">
                  <Arrow />
                </span>
              </Card3D>
            </Link>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
