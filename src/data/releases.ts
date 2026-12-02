export type Release = {
  artist: string;
  title: string;
  cover: string;
  href: string;
};

/** Newest first. */
export const releases: Release[] = [
  {
    artist: "STATELINES",
    title: "THE LIFE WE NEVER LIVED",
    cover: "/images/releases/statelines-the-life-we-never-lived.jpg",
    // TODO: swap for the official YouTube/Spotify link once the client sends it.
    href: "https://www.youtube.com/results?search_query=Statelines+The+Life+We+Never+Lived",
  },
];
