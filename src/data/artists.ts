import { DEMO_TOTAL, demoCopies } from "./demo";

/**
 * The Rockstar Musik Indonesia roster. Each artist gets a card on /artists and
 * the home page, and its own page at /artists/<slug> (generateStaticParams +
 * sitemap read this list).
 */
export type Artist = {
  slug: string;
  name: string;
  /** Main portrait: cards, page hero. */
  image?: string;
  /** Every photo of the artist, main one first — the photo slider on their page. */
  photos?: string[];
  /** Optional biography paragraphs; the section hides itself when empty. */
  bio?: string[];
  /** A demo-data copy (see demo.ts): rendered with data-demo, hidden by the toggle. */
  demo?: boolean;
};

const roster: Artist[] = [
  {
    slug: "gia-sabila",
    name: "GIA SABILA",
    image: "/images/artists/gia-sabila-1.jpg",
    photos: ["/images/artists/gia-sabila-1.jpg", "/images/artists/gia-sabila-2.jpg"],
  },
  {
    slug: "statelines",
    name: "STATELINES",
    image: "/images/artists/statelines-2.jpg",
    photos: [
      "/images/artists/statelines-1.jpg",
      "/images/artists/statelines-2.jpg",
      "/images/artists/statelines-3.jpg",
    ],
  },
];

/** The real roster — edit this list. */
export const artists: Artist[] = roster;

/** Demo copies (gia-sabila-2, …), each with its own page. Empty when DEMO_FILL is off. */
export const demoArtists: Artist[] = demoCopies(roster, DEMO_TOTAL.artists, (a, n) => ({
  ...a,
  slug: `${a.slug}-${n + 1}`,
  demo: true,
}));

/** Real roster followed by the demo copies — what the grids render. */
export const allArtists: Artist[] = [...artists, ...demoArtists];

export function getArtist(slug: string) {
  return allArtists.find((a) => a.slug === slug);
}

/** The artist whose `name` matches a release's `artist` field, if any. */
export function artistByName(name: string) {
  return artists.find((a) => a.name === name);
}
