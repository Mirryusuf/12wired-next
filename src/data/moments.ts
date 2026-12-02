/**
 * Photos on the MOMENTS gallery wall (home page). The wall has four slots,
 * each with its own shape — see `.gallery-slot-*` in redesign.css.
 */
export type Moment = { src: string; alt: string };

export const moments: Moment[] = [
  { src: "/images/artists/statelines-3.jpg", alt: "Statelines" },
  { src: "/images/artists/statelines-1.jpg", alt: "Statelines" },
  { src: "/images/artists/gia-sabila-2.jpg", alt: "Gia Sabila" },
  { src: "/images/artists/gia-sabila-1.jpg", alt: "Gia Sabila" },
];
