export type Event = {
  slug: string;
  dayLabel: string;
  dateLabel: string;
  title: string;
  venue: string;
  city: string;
  schedule: string;
  address: string;
  description?: string[];
};

/**
 * Tour dates, newest first. Each entry gets its own /event-details/<slug> page
 * and sitemap entry. While this list is empty the Events section, the EVENTS
 * nav link and the "Live dates" stat are hidden automatically.
 *
 * Shape of an entry:
 *   {
 *     slug: "statelines-at-some-venue",
 *     dayLabel: "Sab",                     // weekday shown on the date cube
 *     dateLabel: "29 Mar",                 // "DD Mon"
 *     title: "Statelines at Some Venue, Jakarta",
 *     venue: "Some Venue",
 *     city: "Kota Jakarta Selatan",
 *     schedule: "29 Mar 2026, 19.00 – 23.00 WIB",
 *     address: "Full street address",
 *     description: ["Optional paragraph.", "Another one."],
 *   }
 */
export const events: Event[] = [];

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}
