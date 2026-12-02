import Reveal from "./Reveal";

/**
 * The shared section opener: an index and label on a line that draws itself,
 * then the 3D chrome title, with an optional note to the right.
 */
export default function SectionHead({
  index,
  label,
  title,
  aside,
  as = "h2",
  className = "",
}: {
  index: string;
  label: string;
  title: string;
  aside?: string;
  as?: React.ElementType;
  className?: string;
}) {
  return (
    <div className={`mb-12 md:mb-20 ${className}`}>
      <Reveal variant="fade" className="section-eyebrow mb-6 flex items-center gap-4">
        <span className="label text-flame">({index})</span>
        <span aria-hidden className="section-rule" />
        <span className="label text-cream/60">{label}</span>
      </Reveal>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <Reveal variant="split" split="3d" as={as} className="display-xl">
          {title}
        </Reveal>
        {aside ? (
          <Reveal variant="up" delay={350} as="p" className="label max-w-xs leading-relaxed text-cream/55 md:text-right">
            {aside}
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
