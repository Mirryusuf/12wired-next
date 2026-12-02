/**
 * DEMO DATA — repeats the client's real assets so the layout can be judged
 * with a full catalogue (many artists, many releases) before the real content
 * exists. Every copy is a copy of a real entry; nothing is invented.
 *
 * While DEMO_FILL is on, the copies are rendered alongside the real entries
 * (marked `demo`), and a "Real / Demo" toggle in the footer shows or hides
 * them at runtime: it puts `demo-on` on <html> (remembered in localStorage,
 * applied before first paint by the boot script in layout.tsx), and CSS hides
 * every `[data-demo]` element without it.
 *
 * TODO: set to `false` before launch — the copies and the toggle disappear and
 * the site shows exactly the entries in artists.ts and releases.ts.
 */
export const DEMO_FILL = true;

/** Total list length while demo data is shown (real entries included). */
export const DEMO_TOTAL = { artists: 8, releases: 12 } as const;

/** localStorage key for the toggle. "real" = demo copies hidden. */
export const DEMO_STORAGE_KEY = "rmi-data";

/**
 * Copies of `items`, looping over the list (A, B, A, B, …), to bring it up
 * to `total` entries. Returns only the extra copies.
 */
export function demoCopies<T>(items: T[], total: number, map: (item: T, n: number) => T): T[] {
  if (!DEMO_FILL || !items.length) return [];
  const out: T[] = [];
  for (let n = items.length; n < total; n++) out.push(map(items[n % items.length], Math.floor(n / items.length)));
  return out;
}
