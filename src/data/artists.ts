/**
 * The Rockstar Musik Indonesia roster. `image` is optional — an artist
 * without one gets a chrome monogram until a photo is added.
 */
export type Artist = {
  name: string;
  /** Main portrait (roster hover card, release-section cards). */
  image?: string;
  /** Every photo of the artist, main one first — used by the spotlight on /artists. */
  photos?: string[];
};

export const artists: Artist[] = [
  {
    name: "GIA SABILA",
    image: "/images/artists/gia-sabila-1.jpg",
    photos: ["/images/artists/gia-sabila-1.jpg", "/images/artists/gia-sabila-2.jpg"],
  },
  {
    name: "STATELINES",
    image: "/images/artists/statelines-2.jpg",
    photos: [
      "/images/artists/statelines-1.jpg",
      "/images/artists/statelines-2.jpg",
      "/images/artists/statelines-3.jpg",
    ],
  },
];
