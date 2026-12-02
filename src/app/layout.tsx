import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Interactions from "@/components/Interactions";
import IntroOverlay from "@/components/IntroOverlay";
import PageTransition from "@/components/PageTransition";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { DEMO_FILL, DEMO_STORAGE_KEY } from "@/data/demo";
import { site } from "@/data/site";
import "./globals.css";

// One family, two moods: normal width for body and labels, expanded (wdth
// axis, see `type-wide` in globals.css) for display headings and marquees.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: {
    default: `HOME | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Rockstar Musik Indonesia — where talent meets opportunities. Founded in Jakarta in 2020, driven to illuminate Indonesia's most electrifying, diverse talents.",
  metadataBase: new URL(site.url),
  openGraph: {
    title: `HOME | ${site.name}`,
    description: "WHERE TALENT MEETS OPPORTUNITIES",
    url: site.url,
    siteName: site.name,
    images: ["/images/logo-og.png"],
  },
  icons: { icon: "/images/logo-icon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The boot script below stamps a class on <html> before React hydrates,
    // so the server markup intentionally differs here.
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <body className="overflow-x-hidden">
        {/* Runs before the rest of <body> paints, so the overlay is up on the
            first frame instead of flashing the home page first. Home only, and
            only on a real page load — clicking back to "/" from another route
            never re-runs this, which is the behaviour we want. No JS at all
            means no flag, so the site just loads. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(location.pathname==="/")document.documentElement.classList.add("intro-pending")}catch(e){}' +
              // Demo-data toggle (see data/demo.ts): on unless the visitor chose "real".
              (DEMO_FILL
                ? `try{if(localStorage.getItem("${DEMO_STORAGE_KEY}")!=="real")document.documentElement.classList.add("demo-on")}catch(e){document.documentElement.classList.add("demo-on")}`
                : ""),
          }}
        />

        {/* Without JS the reveal elements would never get data-visible, so pin
            them to their visible state. */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] .sx-char,[data-reveal] .row-in,[data-reveal] .curtain-caption{opacity:1!important;transform:none!important;filter:none!important;-webkit-mask:none!important;mask:none!important}[data-reveal] .tilt-card{clip-path:none!important}[data-reveal] .curtain-img{scale:none!important}[data-reveal=row]::after{transform:none!important}[data-reveal] .media{clip-path:none!important}[data-reveal] .media img{transform:none!important}`}</style>
        </noscript>

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-flame focus:text-ink focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <IntroOverlay />
        <Interactions />
        <SiteHeader />
        <main id="main" className="overflow-x-clip">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
