import Link from "next/link";
import Arrow from "./Arrow";
import Reveal from "./Reveal";

/**
 * Section heading in the label-site style: centred with a short silver rule
 * under it (Juni), or left-aligned with a "view all" link on the right
 * (Sun Eater). The rule draws in when the heading reveals.
 */
export default function SectionTitle({
  title,
  eyebrow,
  align = "left",
  action,
  as = "h2",
  className = "",
}: {
  title: string;
  eyebrow?: string;
  align?: "left" | "center";
  action?: { label: string; href: string };
  as?: React.ElementType;
  className?: string;
}) {
  const center = align === "center";

  return (
    <div
      className={`mb-10 flex gap-x-10 gap-y-5 md:mb-14 ${
        center ? "flex-col items-center text-center" : "flex-wrap items-end justify-between"
      } ${className}`}
    >
      <div className={center ? "flex flex-col items-center" : ""}>
        {eyebrow ? (
          <Reveal variant="fade" as="p" className="label mb-4 text-flame">
            {eyebrow}
          </Reveal>
        ) : null}
        <Reveal variant="split" split="words" as={as} className={`title-xl ${center ? "is-center" : ""}`}>
          {title}
        </Reveal>
      </div>
      {action ? (
        <Reveal variant="fade" delay={250}>
          <Link href={action.href} className="link-arrow label">
            {action.label} <Arrow dir="right" />
          </Link>
        </Reveal>
      ) : null}
    </div>
  );
}
