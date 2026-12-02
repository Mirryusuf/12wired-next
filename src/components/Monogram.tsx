/** Chrome initials on a slowly turning light, for artists without a photo yet. */
export default function Monogram({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <span aria-hidden className="monogram">
      <span className="monogram-text">{initials}</span>
    </span>
  );
}
