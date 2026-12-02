"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { nav, site, socials } from "@/data/site";
import Arrow from "./Arrow";

/**
 * Header: the logo with a two-line wordmark on the left, the menu on the
 * right with a separate Contact pill. Menu labels roll up to a brighter copy
 * on hover; the current page carries a small dot. Below lg the menu folds
 * into a full-screen panel.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href.startsWith("/#") ? false : pathname === href || pathname.startsWith(`${href}/`);
  const links = nav.filter((item) => item.label !== "CONTACT");
  const contact = nav.find((item) => item.label === "CONTACT") ?? { label: "CONTACT", href: "/#contact" };

  return (
    <>
      <header className={`site-header ${scrolled || open ? "is-scrolled" : ""}`}>
        <div className="site-header-bar mx-auto flex h-20 max-w-[1400px] items-center justify-between gap-6 px-5 md:h-24 md:px-10">
          <Link href="/" aria-label={`${site.name} — home`} className="brand relative z-10">
            <Image
              src="/images/logo.png"
              alt=""
              width={805}
              height={734}
              priority
              className="brand-mark h-10 w-auto object-contain md:h-12"
            />
            <span aria-hidden className="brand-name">
              <span className="brand-top">Rockstar</span>
              <span className="brand-bottom">Musik Indonesia</span>
            </span>
          </Link>

          <div className="flex items-center gap-4 md:gap-8 lg:gap-10">
            <nav aria-label="Main" className="hidden items-center gap-8 lg:flex xl:gap-10">
              {links.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`nav-roll label ${active ? "is-active" : ""}`}
                  >
                    <span className="nav-roll-inner">
                      <span>{item.label}</span>
                      <span aria-hidden>{item.label}</span>
                    </span>
                  </Link>
                );
              })}
            </nav>

            <Link href={contact.href} className="header-cta hidden md:inline-flex">
              {contact.label.toLowerCase()} <Arrow />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              data-open={open || undefined}
              className="menu-btn relative z-10 lg:hidden"
            >
              <span aria-hidden className="menu-lines">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/*
        A sibling of <header>, never a child: the header's backdrop-filter
        would make position:fixed resolve against the header bar.
      */}
      <div className={`mobile-menu lg:hidden ${open ? "is-open" : ""}`} inert={!open}>
        <div className="flex min-h-full flex-col justify-between gap-12 px-5 pb-10 pt-28 md:px-10">
          <nav aria-label="Mobile" className="flex flex-col">
            {[{ label: "HOME", href: "/" }, ...nav].map((item, i) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ "--i": i } as CSSProperties}
                className="mobile-link"
              >
                {item.label}
                <Arrow dir="right" className="text-cream/30" />
              </Link>
            ))}
          </nav>

          <div className="mobile-meta space-y-5" style={{ "--i": nav.length + 1 } as CSSProperties}>
            <a href={`mailto:${site.email.toLowerCase()}`} className="block break-all text-cream/80">
              {site.email.toLowerCase()}
            </a>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label inline-flex items-center gap-1.5 text-cream/60"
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
