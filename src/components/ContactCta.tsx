import { site } from "@/data/site";
import Arrow from "./Arrow";
import CopyEmail from "./CopyEmail";
import PointerGlow from "./PointerGlow";
import Reveal from "./Reveal";
import { stagger } from "./stagger";

/** The three ways in; each opens an email with its subject already filled. */
const ENQUIRIES = [
  { label: "Bookings", line: "Live shows and appearances", subject: "Booking enquiry" },
  { label: "Collaborations", line: "Brands, partnerships and features", subject: "Collaboration enquiry" },
  { label: "Press", line: "Interviews and media requests", subject: "Press enquiry" },
];

/** Concentric arcs echoing the rings in the RMI mark; each turns at its own pace. */
const RINGS = [
  { r: 46, dash: "60 30", dur: "70s" },
  { r: 38, dash: "40 22", dur: "52s", reverse: true },
  { r: 30, dash: "90 40", dur: "86s" },
  { r: 22, dash: "26 18", dur: "40s", reverse: true },
];

/**
 * Closing call to action, anchored as #contact for the menu. Brand rings turn
 * slowly behind a two-tone headline, a soft light follows the cursor, three
 * enquiry cards pre-fill the email subject, and the address can be copied.
 */
export default function ContactCta({
  title = "Let's work",
  accent = "together",
  subject,
}: {
  /** Headline, first part (white). */
  title?: string;
  /** Headline, second part (chrome). */
  accent?: string;
  /** Artist pages pass e.g. "Booking: Statelines"; it prefixes each card's subject. */
  subject?: string;
}) {
  const email = site.email.toLowerCase();
  const mail = (s: string) => `mailto:${email}?subject=${encodeURIComponent(subject ? `${subject} — ${s}` : s)}`;

  return (
    <PointerGlow id="contact" className="contact-cta scroll-mt-24 px-5 py-24 md:px-10 md:py-36">
      <span aria-hidden className="contact-glow" />
      <svg aria-hidden viewBox="0 0 100 100" className="contact-rings">
        {RINGS.map((ring) => (
          <circle
            key={ring.r}
            cx="50"
            cy="50"
            r={ring.r}
            strokeDasharray={ring.dash}
            style={{ animationDuration: ring.dur, animationDirection: ring.reverse ? "reverse" : "normal" }}
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <Reveal variant="fade" as="p" className="label inline-flex items-center gap-3 text-cream/60">
            <span aria-hidden className="hs-dash" />
            Get in touch
            <span aria-hidden className="hs-dash" />
          </Reveal>

          <h2 className="contact-title mt-6">
            {title ? (
              <Reveal variant="split" split="words" as="span" className="block">
                {title}
              </Reveal>
            ) : null}
            <Reveal variant="up" delay={250} as="span" className="contact-title-chrome block">
              {accent}
            </Reveal>
          </h2>

          <Reveal variant="up" delay={350} as="p" className="mt-7 max-w-xl leading-relaxed text-cream/60">
            Bookings, collaborations and press enquiries. Pick one and we&apos;ll take it from there.
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {ENQUIRIES.map((item, i) => (
            <Reveal key={item.label} as="li" variant="up" delay={450 + stagger(i, 110)}>
              <a href={mail(item.subject)} className="enquiry-card group">
                <span className="flex items-start justify-between gap-4">
                  <span className="label text-cream/40 tabular-nums">0{i + 1}</span>
                  <span aria-hidden className="enquiry-go">
                    <Arrow />
                  </span>
                </span>
                <span className="enquiry-label">{item.label}</span>
                <span className="text-sm text-cream/55">{item.line}</span>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal variant="up" delay={700} className="mt-14 flex flex-col items-center gap-4 md:mt-16">
          <span className="label text-cream/40">Or write to us directly</span>
          <span className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <a href={`mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`} className="email-big">
              {email}
            </a>
            <CopyEmail email={email} />
          </span>
        </Reveal>
      </div>
    </PointerGlow>
  );
}
