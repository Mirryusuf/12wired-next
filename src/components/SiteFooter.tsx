import Image from "next/image";
import Link from "next/link";
import { events } from "@/data/events";
import { nav, site, socials } from "@/data/site";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import Arrow from "./Arrow";

export default function SiteFooter() {
  const mail = `mailto:${site.email.toLowerCase()}`;

  return (
    <footer className="site-footer relative overflow-clip border-t border-cream/10 px-5 pt-24 md:px-10 md:pt-36">
      <div aria-hidden className="footer-glow" />

      <div className="relative mx-auto max-w-[1400px]">
        <Reveal variant="fade" className="section-eyebrow mb-6 flex items-center gap-4">
          <span className="label text-flame">({events.length ? "05" : "04"})</span>
          <span aria-hidden className="section-rule" />
          <span className="label text-cream/60">Get in touch</span>
        </Reveal>

        <div className="flex flex-wrap items-end justify-between gap-10">
          <Reveal variant="split" split="3d" as="p" className="display-xl max-w-4xl">
            Let&apos;s work together
          </Reveal>
          <Reveal variant="rise3d" delay={300}>
            <Magnetic strength={0.45}>
              <a href={mail} className="footer-orb" data-cursor="Email" aria-label={`Email ${site.email.toLowerCase()}`}>
                <svg viewBox="0 0 24 24" aria-hidden className="h-7 w-7">
                  <path d="M5 19 19 5M9 5h10v10" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <Reveal variant="up" delay={200} className="mt-10">
          <a href={mail} className="footer-email">
            {site.email.toLowerCase()}
          </a>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-cream/10 pt-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <Reveal variant="up" className="space-y-5">
            <Image src="/images/logo.png" alt={site.name} width={805} height={734} className="h-14 w-auto object-contain" />
            <div className="space-y-1 text-sm text-cream/65">
              <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="link-line block w-fit">
                {site.phone}
              </a>
              <p className="max-w-xs pt-2 leading-relaxed">{site.address}</p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={120} as="nav" className="flex flex-col gap-3">
            <span className="label mb-2 text-cream/35">Navigate</span>
            {nav.map((item) => (
              <Link key={item.label} href={item.href} className="link-line label w-fit">
                {item.label}
              </Link>
            ))}
          </Reveal>

          <Reveal variant="up" delay={220} className="flex flex-col gap-3">
            <span className="label mb-2 text-cream/35">Follow</span>
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                className="link-line label w-fit text-cream/70"
              >
                {item.label} <Arrow />
              </a>
            ))}
          </Reveal>
        </div>
      </div>

      {/* Giant wordmark, letters flipping up as the footer arrives. */}
      <div aria-hidden className="footer-word">
        <Reveal variant="split" split="3d" as="span">
          Rockstar
        </Reveal>
      </div>

      <div className="relative mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-cream/10 py-8">
        <p className="label text-cream/40">{site.copyright}</p>
        <a href="#main" className="link-line label text-cream/60">
          Back to top <Arrow dir="up" />
        </a>
      </div>
    </footer>
  );
}
