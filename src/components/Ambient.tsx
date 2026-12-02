/**
 * Site-wide atmosphere: a fine film grain over everything and a silver scroll
 * progress hairline at the top (scroll-driven CSS; hidden where unsupported).
 * Pure CSS, renders nothing interactive.
 */
export default function Ambient() {
  return (
    <>
      <div aria-hidden className="grain" />
      <div aria-hidden className="scroll-progress" />
    </>
  );
}
