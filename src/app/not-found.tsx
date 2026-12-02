import Link from "next/link";
import Arrow from "@/components/Arrow";
import Reveal from "@/components/Reveal";

export default function NotFound() {
  return (
    <section className="section flex min-h-[70svh] flex-col items-center justify-center gap-8 text-center">
      <Reveal variant="split" split="words" as="h1" className="error-code">
        404
      </Reveal>
      <Reveal variant="up" delay={200} as="p" className="label text-cream/60">
        This page is off the setlist
      </Reveal>
      <Reveal variant="up" delay={350}>
        <Link href="/" className="btn-outline">
          Back home <Arrow dir="right" />
        </Link>
      </Reveal>
    </section>
  );
}
