import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] flex-col items-center justify-center gap-8 overflow-hidden px-5 pt-24 text-center">
      <div aria-hidden className="section-glow section-glow-center" />
      <Reveal variant="split" split="3d" as="h1" className="error-code">
        404
      </Reveal>
      <Reveal variant="up" delay={300} as="p" className="label text-cream/60">
        This page is off the setlist
      </Reveal>
      <Reveal variant="up" delay={450}>
        <Magnetic>
          <Link href="/" className="btn-chrome label">
            Back home <Arrow dir="right" />
          </Link>
        </Magnetic>
      </Reveal>
    </section>
  );
}
