"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { nav, site, socials } from "@/data/site";
import Magnetic from "./Magnetic";
import Arrow from "./Arrow";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Tucks away while scrolling down, comes back on any scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > last + 4 && y > 160) setHidden(true);
      else if (y < last - 4 || y < 160) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  // The capsule's highlight slides under whichever link the pointer is on.
  const point = (el: HTMLElement | null) => {
    const bar = navRef.current;
    if (!bar) return;
    if (!el) {
      bar.style.setProperty("--io", "0");
      return;
    }
    bar.style.setProperty("--ix", `${el.offsetLeft}px`);
    bar.style.setProperty("--iw", `${el.offsetWidth}px`);
    bar.style.setProperty("--io", "1");
  };

  const mail = `mailto:${site.email.toLowerCase()}`;

  return (
    <>
      <header
        className={`site-header ${hidden && !open ? "is-hidden" : ""} ${scrolled || open ? "is-scrolled" : ""}`}
      >
        <div className="site-header-bar mx-auto flex h-20 max-w-[1400px] items-center justify-between gap-6 px-5 md:h-24 md:px-10">
          <Link href="/" className="header-logo relative z-10" aria-label={`${site.name} — home`}>
            <Image
              src="/images/logo-icon.png"
              alt=""
              width={48}
              height={48}
              priority
              className="h-10 w-10 object-contain md:h-12 md:w-12"
            />
          </Link>

          <nav
            ref={navRef}
            aria-label="Main"
            onPointerLeave={() => point(null)}
            className="nav-capsule hidden md:flex"
          >
            <span aria-hidden className="nav-indicator" />
            {nav.map((item) => {
              const active = item.href === pathname;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onPointerEnter={(event) => point(event.currentTarget)}
                  onFocus={(event) => point(event.currentTarget)}
                  aria-current={active ? "page" : undefined}
                  className={`nav-item label ${active ? "is-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic className="hidden md:inline-block">
              <a href={mail} className="btn-chrome btn-chrome-sm label">
                Let&apos;s talk
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="menu-btn relative z-10 md:hidden"
              data-open={open || undefined}
            >
              <span aria-hidden className="menu-lines">
                <i />
                <i />
              </span>
              <span className="label">{open ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/*
        Mobile menu — a sibling of <header>, never a child: the header has a
        transform (hide on scroll) and backdrop-filter, and either makes
        position:fixed resolve against the header instead of the viewport.
        It opens as a circle growing out of the menu button, then the links
        swing up into place in 3D.
      */}
      <div className={`mobile-menu md:hidden ${open ? "is-open" : ""}`} inert={!open}>
        <div className="flex min-h-full flex-col justify-between gap-12 px-5 pb-10 pt-28">
          <nav aria-label="Mobile" className="mobile-nav flex flex-col gap-2">
            {nav.map((item, i) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ "--i": i } as CSSProperties}
                className="mobile-link type-wide"
              >
                <span className="label text-cream/40">0{i + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mobile-meta space-y-6" style={{ "--i": nav.length } as CSSProperties}>
            <a href={mail} className="block text-lg text-cream/80">
              {site.email.toLowerCase()}
            </a>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label text-cream/60 transition-colors hover:text-cream"
                >
                  {item.label} <Arrow />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
