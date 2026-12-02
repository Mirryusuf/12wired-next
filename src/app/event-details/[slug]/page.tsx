import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import Reveal from "@/components/Reveal";
import { stagger } from "@/components/stagger";
import { events, getEvent } from "@/data/events";
import { site } from "@/data/site";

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
  const next = events.length > 1 ? events[(index + 1) % events.length] : undefined;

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

  return (
    <article className="section">
      <div className="mx-auto max-w-3xl">
        <Reveal variant="fade">
          <Link href="/#events" className="link-line label inline-flex items-center gap-2 text-cream/60">
            <Arrow dir="left" /> All events
          </Link>
        </Reveal>

        <Reveal variant="up" delay={100} as="p" className="label mt-10 text-flame">
          {event.dayLabel}, {event.dateLabel}
        </Reveal>
        <Reveal variant="split" split="words" delay={150} as="h1" className="title-xl mt-4">
          {event.title}
        </Reveal>

        <dl className="mt-10 grid grid-cols-1 gap-6 border-y border-cream/10 py-8 text-sm sm:grid-cols-[120px_minmax(0,1fr)]">
          <dt className="label text-cream/45">Time</dt>
          <dd>{event.schedule}</dd>
          <dt className="label text-cream/45">Location</dt>
          <dd className="leading-relaxed">{event.address}</dd>
        </dl>

        {event.description?.length ? (
          <div className="mt-10 space-y-5 text-lg leading-relaxed text-cream/80">
            {event.description.map((paragraph, i) => (
              <Reveal key={paragraph} as="p" variant="up" delay={stagger(i, 90)}>
                {paragraph}
              </Reveal>
            ))}
          </div>
        ) : null}

        <Reveal variant="up" className="mt-12 flex flex-wrap items-center gap-3">
          <span className="label mr-2 text-cream/45">Share</span>
          {shares.map((share) => (
            <a key={share.label} href={share.href} target="_blank" rel="noreferrer noopener" className="btn-outline btn-sm">
              {share.label}
            </a>
          ))}
        </Reveal>

        {next ? (
          <Reveal variant="up" className="mt-16 border-t border-cream/10 pt-8">
            <Link href={`/event-details/${next.slug}`} className="group flex items-center justify-between gap-6">
              <span className="min-w-0">
                <span className="label block text-cream/45">Next event · {next.dateLabel}</span>
                <span className="event-title mt-2 block">{next.title}</span>
              </span>
              <span aria-hidden className="event-go">
                <Arrow dir="right" />
              </span>
            </Link>
          </Reveal>
        ) : null}
      </div>
    </article>
  );
}
