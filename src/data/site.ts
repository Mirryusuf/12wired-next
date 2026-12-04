import { events } from "./events";

export const site = {
  name: "Rockstar Musik Indonesia",
  tagline: "WHERE TALENT MEETS OPPORTUNITIES",
  /**
   * Canonical origin, used by metadataBase, sitemap.xml and robots.txt.
   * Vercel preview deployments get their own hostname, so this is overridable
   * via NEXT_PUBLIC_SITE_URL — without it every preview would advertise the
   * production URL as its canonical.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_ENV === "production"
      ? "https://www.12wired.com"
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://www.12wired.com"),
  phone: "+62 811-8490-904",
  email: "INFO@ROCKSTARMUSIKINDONESIA.COM",
  address: "Gedung Sastra Graha Lt.7, Jl. Perjuangan No.21, Kebon Jeruk, Jakarta Barat",
  copyright: `© 2020–${new Date().getFullYear()} BY ROCKSTAR MUSIK INDONESIA`,
};

/**
 * Main menu. The header splits it around the centred logo (which is the way
 * home): the first half sits left of the logo, the rest on the right. The
 * mobile menu adds HOME itself.
 */
export const nav = [
  { label: "RELEASES", href: "/releases" },
  { label: "ARTISTS", href: "/artists" },
  // Only while there are dates to show (the Events section hides itself too).
  ...(events.length ? [{ label: "EVENTS", href: "/#events" }] : []),
  { label: "ABOUT", href: "/#about" },
  { label: "CONTACT", href: "/#contact" },
];

export const socials = [
  { label: "FACEBOOK", href: "https://www.facebook.com/rockstarmusikindonesia" },
  { label: "INSTAGRAM", href: "https://www.instagram.com/rockstarmusikindonesia" },
  { label: "TIKTOK", href: "https://www.tiktok.com/@rockstarmusikindonesia" },
  { label: "YOUTUBE", href: "https://www.youtube.com/@rockstarmusikindonesia" },
];
