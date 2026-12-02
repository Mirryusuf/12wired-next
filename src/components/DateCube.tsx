/**
 * A 3D date block. The front face shows the day and month; when an ancestor
 * `.group` is hovered the cube rolls forward to reveal the top face (the
 * weekday on a chrome face). Pure CSS — see `.date-cube` in redesign.css.
 */
export default function DateCube({
  dateLabel,
  dayLabel,
  size = "md",
}: {
  /** e.g. "29 Mar" */
  dateLabel: string;
  /** e.g. "Sab" */
  dayLabel: string;
  size?: "md" | "lg";
}) {
  const [day, month] = dateLabel.split(" ");

  return (
    <span aria-hidden className={`date-cube ${size === "lg" ? "date-cube-lg" : ""}`}>
      <span className="date-cube-inner">
        <span className="date-face date-front">
          <span className="date-day">{day}</span>
          <span className="label text-cream/60">{month}</span>
        </span>
        <span className="date-face date-top">
          <span className="label">{dayLabel}</span>
          <span className="date-day">{day}</span>
        </span>
      </span>
    </span>
  );
}
