import Image from "next/image";
import Link from "next/link";
import { allArtists, artists } from "@/data/artists";
import { DEMO_FILL } from "@/data/demo";
import { allReleases, releases } from "@/data/releases";
import { nav, site, socials } from "@/data/site";
import Arrow from "./Arrow";
import DataToggle from "./DataToggle";
import Reveal from "./Reveal";

/** Black footer in Sun Eater's layout: logo, contact, links, menu, legal. */
export default function SiteFooter() {
  return (
    <footer className="site-footer border-t border-cream/10 px-5 pt-16 md:px-10 md:pt-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]">
        <Reveal variant="up">
          <Link href="/" aria-label={`${site.name} — home`} className="inline-block">
            <Image src="/images/logo.png" alt={site.name} width={805} height={734} className="h-16 w-auto object-contain" />
          </Link>
          <p className="label mt-6 max-w-[16rem] leading-relaxed text-cream/45">{site.tagline}</p>
        </Reveal>

        <Reveal variant="up" delay={100} className="space-y-3 text-sm leading-relaxed text-cream/70">
          <p className="footer-head">Contact</p>
          <p className="text-cream">{site.name}</p>
          <p className="max-w-[16rem]">{site.address}</p>
          <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="link-line inline-block">
            {site.phone}
          </a>
        </Reveal>

        <Reveal variant="up" delay={180} className="flex flex-col items-start gap-3 text-sm text-cream/70">
          <p className="footer-head">Follow</p>
          <a href={`mailto:${site.email.toLowerCase()}`} className="link-line break-all">
            {site.email.toLowerCase()}
          </a>
          {socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer noopener"
              className="link-line inline-flex items-center gap-1.5 capitalize"
            >
              {item.label.toLowerCase()} <Arrow className="text-cream/40" />
            </a>
          ))}
        </Reveal>

        <Reveal variant="up" delay={260} className="flex flex-col items-start gap-3 text-sm text-cream/70">
          <p className="footer-head">Menu</p>
          <Link href="/" className="link-line capitalize">
            home
          </Link>
          {nav.map((item) => (
            <Link key={item.label} href={item.href} className="link-line capitalize">
              {item.label.toLowerCase()}
            </Link>
          ))}
        </Reveal>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-cream/10 py-8 md:mt-20">
        <p className="label text-cream/40">{site.copyright}</p>
        {DEMO_FILL ? (
          <DataToggle
            real={`${artists.length} artists · ${releases.length} release${releases.length === 1 ? "" : "s"}`}
            demo={`${allArtists.length} artists · ${allReleases.length} releases (repeated)`}
          />
        ) : null}
        <a href="#main" className="link-line label inline-flex items-center gap-2 text-cream/60">
          Back to top <Arrow dir="up" />
        </a>
      </div>
    </footer>
  );
}
