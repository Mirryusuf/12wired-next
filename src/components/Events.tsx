import Link from "next/link";
import { events } from "@/data/events";
import Arrow from "./Arrow";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { stagger } from "./stagger";

/**
 * Tour dates as a plain schedule: date, title and venue, city, link. Hidden
 * entirely while the list is empty (the menu drops EVENTS too).
 */
export default function Events() {
  if (!events.length) return null;

  return (
    <section id="events" className="section scroll-mt-24">
      <div className="mx-auto max-w-[1400px]">
        <SectionTitle title="Upcoming shows" align="center" />
        <ul className="border-t border-cream/10">
          {events.map((event, i) => {
            const [day, month] = event.dateLabel.split(" ");
            return (
              <Reveal key={event.slug} as="li" variant="row" delay={stagger(i, 70)}>
                <Link href={`/event-details/${event.slug}`} className="event-row row-in group">
                  <span className="event-date">
                    <span className="event-day">{day}</span>
                    <span className="label text-cream/55">
                      {month} · {event.dayLabel}
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="event-title block">{event.title}</span>
                    {event.venue ? <span className="mt-1 block text-sm text-cream/50">{event.venue}</span> : null}
                  </span>
                  <span className="label hidden text-cream/55 md:block">{event.city}</span>
                  <span aria-hidden className="event-go">
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
