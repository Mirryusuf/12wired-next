import Image from "next/image";
import type { Release } from "@/data/releases";
import Arrow from "./Arrow";

/**
 * A release cover. Two looks from the references:
 *  - "overlay": title laid over the bottom of the cover (Juni's new releases)
 *  - "caption": title, artist and year underneath (Sun Eater's catalogue)
 * Hover dims the cover, zooms it slightly and draws a thin frame inside it.
 */
export default function ReleaseCard({
  release,
  variant = "caption",
  sizes = "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw",
}: {
  release: Release;
  variant?: "overlay" | "caption";
  sizes?: string;
}) {
  return (
    <a
      href={release.href}
      target="_blank"
      rel="noreferrer noopener"
      className="card group block"
      aria-label={`${release.title} — ${release.artist}`}
    >
      <span className="card-media media aspect-square">
        <Image src={release.cover} alt="" fill sizes={sizes} className="card-img object-cover" />
        <span aria-hidden className="card-shade" />
        <span aria-hidden className="card-frame" />
        <span aria-hidden className="card-play">
          <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-[1px]">
            <path d="M7 4.5v15l13-7.5z" fill="currentColor" />
          </svg>
        </span>
        {variant === "overlay" ? (
          <span className="card-overlay-title">
            <span className="block">{release.title}</span>
            <span className="label mt-1 block text-cream/70">{release.artist}</span>
          </span>
        ) : null}
      </span>

      {variant === "caption" ? (
        <span className="mt-4 block">
          <span className="card-title block">{release.title}</span>
          <span className="mt-1 block text-sm font-semibold text-cream/80">{release.artist}</span>
          <span className="mt-1 flex items-center justify-between gap-3 text-sm text-cream/45">
            <span>{release.year ?? ""}</span>
            <span className="card-listen label">
              Listen <Arrow />
            </span>
          </span>
        </span>
      ) : null}
    </a>
  );
}
