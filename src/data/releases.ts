import { DEMO_TOTAL, demoCopies } from "./demo";

export type Release = {
  /** Must match an artist's `name` in artists.ts to link to their page. */
  artist: string;
  title: string;
  cover: string;
  href: string;
  /** Release year; shown on cards and used by the catalogue's sort. */
  year?: number;
  /** A demo-data copy (see demo.ts): rendered with data-demo, hidden by the toggle. */
  demo?: boolean;
};

/** The real catalogue, newest first — edit this list. */
export const releases: Release[] = [
  {
    artist: "STATELINES",
    title: "THE LIFE WE NEVER LIVED",
    cover: "/images/releases/statelines-the-life-we-never-lived.jpg",
    // TODO: swap for the official YouTube/Spotify link once the client sends it.
    href: "https://www.youtube.com/results?search_query=Statelines+The+Life+We+Never+Lived",
    // TODO: add `year` once confirmed.
  },
];

/** Demo copies of the catalogue. Empty when DEMO_FILL is off. */
export const demoReleases: Release[] = demoCopies(releases, DEMO_TOTAL.releases, (r) => ({ ...r, demo: true }));

/** Real catalogue followed by the demo copies — what the grids render. */
export const allReleases: Release[] = [...releases, ...demoReleases];
