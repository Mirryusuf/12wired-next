import Link from "next/link";
import { events } from "@/data/events";
import { site } from "@/data/site";
import Card3D from "./Card3D";
import DateCube from "./DateCube";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { stagger } from "./stagger";
import Arrow from "./Arrow";

/**
 * Tour dates as a bento of 3D tickets: the next show is a double-size
 * ticket, the rest fill the grid. Each ticket tilts toward the cursor and
 * its date cube rolls over on hover.
 */
export default function Events() {
  // No dates yet: leave the section out entirely (nav hides EVENTS too).
  if (!events.length) return null;

  return (
    <section id="events" className="relative scroll-mt-20 px-5 py-24 md:px-10 md:py-36">
      <div aria-hidden className="section-glow section-glow-right" />
      <div className="relative mx-auto max-w-[1400px]">
        <SectionHead
          index="02"
          label="On tour"
          title="Upcoming tours"
          aside={`${events.length} dates — from Jakarta to Bangkok and Kaohsiung`}
        />

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {events.map((event, i) => {
            const featured = i === 0;
            return (
              <Reveal
                key={event.slug}
                as="li"
                variant="rise3d"
                delay={stagger(i, 80)}
                className={featured ? "md:col-span-2 lg:row-span-2" : ""}
              >
                <Link
                  href={`/event-details/${event.slug}`}
                  data-cursor="View"
                  className={`ticket group block h-full ${featured ? "is-featured" : ""}`}
                >
                  <Card3D className="h-full" innerClassName="ticket-inner relative overflow-visible">
                    {featured ? (
                      <span aria-hidden className="ticket-ghost">
                        {event.dateLabel.split(" ")[0]}
                      </span>
                    ) : null}
                    <span className="ticket-top relative z-[1]">
                      <DateCube dateLabel={event.dateLabel} dayLabel={event.dayLabel} size={featured ? "lg" : "md"} />
                      <span className="label text-cream/50">{featured ? "Next up" : `No. ${String(i + 1).padStart(2, "0")}`}</span>
                    </span>

                    <span aria-hidden className="ticket-perf" />

                    <span className="ticket-body depth-1 relative z-[1]">
                      <span className="sr-only">
                        {event.dayLabel}, {event.dateLabel}:{" "}
                      </span>
                      <span className="ticket-title block">{event.title}</span>
                      <span className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="ticket-tag label">{event.city}</span>
                        {event.venue ? <span className="text-sm text-cream/50">{event.venue}</span> : null}
                      </span>
                    </span>

                    <span className="ticket-foot relative z-[1]">
                      <span className="label text-cream/60">Event details</span>
                      <span aria-hidden className="arrow-orb">
                        <Arrow />
                      </span>
                    </span>
                  </Card3D>
                </Link>
              </Reveal>
            );
          })}

          {/* Closes the bento grid: a booking tile in the last cell. */}
          <Reveal as="li" variant="rise3d" delay={stagger(events.length, 80)}>
            <a href={`mailto:${site.email.toLowerCase()}`} data-cursor="Email" className="ticket group block h-full">
              <Card3D className="h-full" innerClassName="ticket-inner ticket-cta">
                <span className="label text-cream/50">Bookings</span>
                <span className="ticket-cta-title type-wide depth-1">Book an artist</span>
                <span className="ticket-foot">
                  {/* Not the address itself: it can't wrap, and one unbreakable
                      line is enough to push a phone layout past the screen. */}
                  <span className="label text-cream/60">Email us</span>
                  <span aria-hidden className="arrow-orb">
                    <Arrow />
                  </span>
                </span>
              </Card3D>
            </a>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
