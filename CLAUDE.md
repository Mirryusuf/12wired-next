# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev            # http://localhost:3000
npm run build          # production build — also the type gate
npm run start          # serve the build
npx tsc --noEmit       # typecheck on its own
```

There is **no test suite and no ESLint config** — nothing is installed for either, and
`next build` skips linting as a result. `npx tsc --noEmit` plus a clean `next build` is
the full automated check. Don't go looking for a test runner.

See `README.md` for content-editing instructions and known content gaps.

## Architecture

Static Next.js 15 App Router site (React 19, Tailwind v4). No database, no API routes,
no runtime data fetching — every route prerenders.

### Content is data, not markup

Everything the site displays comes from `src/data/`. `events.ts` is the one with reach:
each entry generates its own detail page via `generateStaticParams` **and** its
`sitemap.xml` entry. `src/app/sitemap.ts` and `robots.ts` read the same modules, so
adding an event is a one-file change.
While `events` is empty the Events section, the EVENTS nav link and the "Live dates"
stat all hide themselves, so re-adding dates needs no component changes. `artists.ts`
works the same way: each entry gets a card, a `/artists/<slug>` page and a sitemap
entry; `photos` feeds that page's photo slider and the home slider's art. A release
links to its artist page when its `artist` matches an artist's `name`.

**Demo data (`src/data/demo.ts`).** While `DEMO_FILL` is true, `demoArtists` /
`demoReleases` are copies of the real entries (nothing invented) rendered after them in
`allArtists` / `allReleases`, each flagged `demo` → `data-demo`. A footer toggle flips
`demo-on` on `<html>` (remembered in localStorage, applied pre-paint by the boot script)
and CSS hides `[data-demo]` without it, `[data-real]` with it. Grids and counts must be
rendered for both states at once (see `ArtistGrid`'s two column counts). The hero and the
sitemap use the real lists only. **Set `DEMO_FILL = false` before launch.**

The layout follows three Indonesian label sites the client chose as references (Juni
Records, Alfa Records, Sun Eater): opening slider, cover and artist grids, a catalogue
page with sort/filter, artist pages, black footer. The header is our own.

### Tailwind v4, no config file

There is no `tailwind.config.js`. Theme tokens (`--color-flame`, `--ease-out-expo`,
`--animate-*`) are declared in `@theme` in `src/app/globals.css`; `display-xl` and
`label` are `@utility` blocks there. A `--animate-foo` token becomes the `animate-foo`
class. Note v4 emits `scale:`/`translate:` as standalone properties, not `transform:` —
`transition-transform` covers them, but hand-written CSS must not assume `transform`.

**Utilities beat `@layer components`.** Tailwind puts utilities in a later cascade layer,
so a rule in `@layer components` cannot override an `animate-*` utility on the same
element — and because `animation` is a shorthand, the utility also re-asserts
`animation-play-state: running`, silently defeating any pause rule. Either declare the
`animation` inside the component class instead of using an `animate-*` utility, or use
`!important` (which is why the reduced-motion overrides all carry it).

Section styles live in `src/app/site.css` (imported at the top of `globals.css`, all
inside `@layer components`); `globals.css` keeps the theme, the intro overlay, the reveal
rules and the shared motion system. **Give every grid an explicit base column**
(`grid-cols-1`, or `minmax(0,…)` tracks): a grid with no template sizes its implicit
column to min-content, so one unbreakable line (an email address) widens the whole phone
layout past the screen — that shipped once.

### The animation system

Kept deliberately calm — the client wanted elegant, not showy:

1. **Scroll reveals** — `<Reveal>` stamps `data-reveal="<variant>"` and adds
   `data-visible` on intersection; the from/to pairs are `[data-reveal]` rules in
   `globals.css` (base variants) and `site.css` (`media`). All instances share **one**
   module-level `IntersectionObserver`. Variants: `up`, `fade`, `row` (the divider draws,
   then `.row-in` rises), `media` (the `.media` child wipes open upward while its image
   settles from a zoom) and `split` (string children: `split="words"` masks each word).
   Descendant transitions read `--reveal-delay`, which `<Reveal>` sets alongside
   `transitionDelay`. **Never put clip-path on the observed element itself**: Chrome's
   IntersectionObserver intersects against the clipped area, so a fully clipped target
   never fires and stays hidden — that is why `media` clips a child.
2. **Hover** — cards (`.card`/`.group`) zoom the image with the `scale` property, dim it
   and draw a thin inner frame (`.card-frame`, after Juni). Media images keep **one**
   transition list (`.media img`: transform for the reveal, scale for hover, filter), so
   don't add another `transition` on them or one of the three loses its easing.
3. **Keyframes** — entry/ambient only (hero settle-zoom, header slide-in, intro).

`<HeroSlider>` autoplays only after the intro is dismissed (`whenIntroReady`) and pauses
on hover/focus and in a hidden tab. Its timer is the active dot in the bottom control
bar, filling via CSS (`.hero-slider.is-ready .hs-dot.is-active::after`); `is-paused`
freezes it. The header is deliberately *not* Juni's centred-logo layout — the client
found that too close to the reference — so keep it as logo + wordmark left, menu and
Contact pill right. `<PageTransition>` adds the route curtain (skipped on
first load).

**Shimmer + pointer effects.** Headings shimmer per word (`.title-xl .sx-char` etc. —
background-clip:text can't reach into transformed children, so the gradient sits on
each word, staggered by `--ci`). `<Interactions>` (mounted once in the layout) is ONE
delegated pointermove listener: it tilts `.card-media, .hs-art, .feature-sleeve,
.enquiry-card, .artist-hero-art` (`--rx/--ry`, glare `--gx/--gy`, `data-hover`) and
pulls buttons with `--mgx/--mgy` → `translate`. Keep those names unique: `--mx/--my`
already belong to `<PointerGlow>` on the contact section, and a shared name made every
button inside it inherit a percentage offset. A rule that sets `transition` on one of
these elements must re-list `transform` (or `translate`), or the effect loses easing.
Keep it subtle — the client asked for elegant first.

Arrows are the `<Arrow>` SVG component, never the ↗ → ← ↑ characters: iOS Safari draws
some of them (↗) as a colour emoji in a blue box.

**Sticky needs an unclipped ancestor chain.** `overflow: hidden` on any ancestor makes it
the sticky element's scroll container, which silently offsets or breaks `position:
sticky`. Use `overflow-x-clip` (clip does not create a scroll container); `<main>`
carries it so decorative overflow never widens the page. The header is `sticky`, in flow.

**Never put a CSS animation and a var-driven transform on the same element.** The
animation wins and the parallax silently dies. Wrap instead: the parallax translate goes
on an outer div, the keyframe animation on the inner one. The glow, the hero background
and the intro tagline/button are all structured this way for exactly this reason.

**`stagger()` lives in `src/components/stagger.ts`, not in `Reveal.tsx`.** Server
components render `<Reveal>` and call `stagger()`; a server component may render a client
*component* but cannot call a function exported from a `"use client"` module. Moving it
back breaks the build at prerender time, not at compile time.

### Intro overlay lifecycle

`<IntroOverlay>` sits in the root layout but is driven from outside React:

- An inline script in `layout.tsx` adds `intro-pending` to `<html>` **before first paint**,
  on `location.pathname === "/"` only, on every real page load. Doing this in React
  instead would flash the home page first. Client-side navigation back to `/` does not
  re-trigger it, which is intended.
- `<html>` carries `suppressHydrationWarning` **because of that script** — the server
  markup intentionally differs from the hydrated DOM. Removing it reintroduces a
  hydration error.
- CSS keyed on `html.intro-pending` does the gating: shows the overlay, locks body
  scroll, and sets `animation-play-state: paused` across `main`/`header`/`footer` so the
  page's entrance animations don't play out behind the splash.
- Dismissing removes the class and dispatches `12w:intro-done`. `whenIntroReady()` in
  `intro-ready.ts` is how `<Reveal>` waits for it; anything else that must start "when
  the page is actually visible" should use it too.

The 3D logo is 26 copies of the wordmark PNG stacked backwards in Z under
`transform-style: preserve-3d`, darkened by a `filter` gradient. `--intro-slice` scales
slice depth with the viewport so the extrusion stays ~20% of the logo width everywhere.

What makes it read as solid rather than as a rotating picture is **`perspective-origin`
on `.intro-stage` tracking the cursor** — moving the viewpoint is the cue the eye reads
as walking around an object, and rotation alone never got there. Two supporting choices:
the camera is close (`perspective: 900px`; 1400px looked almost flat), and the glow sits
at `translateZ(-160px)` so the perspective genuinely projects it further away instead of
sliding it around on the logo's own plane.

The specular is one gradient masked to the logo's alpha, swept by the `intro-shine`
keyframes on a plain loop — **deliberately not tied to the pointer**, which was tried and
read as the cursor dragging the highlight around. Its endpoints are calibrated against
`background-size: 220%`: the band centre sits at `1.1 - 1.2*(position/100)` of the logo
width, so `142%` and `-42%` are just off the left and right edges. Change the size and
the endpoints must be recomputed or the glint never crosses the letters.

### Reduced motion softens, it does not stop

`prefers-reduced-motion: reduce` does **not** switch animation off here. The owner's
explicit decision for this site is that the running text, the glint and the hero settle
are part of its identity, so under the preference they keep running at roughly half
speed, reveals travel a fraction of the distance, and pointer parallax drops to ~35%
amplitude (scaled in JS inside `IntroOverlay`). The
override lives in one `@media` block at the bottom of `globals.css`.

This was arrived at after two stricter versions: a blanket `*` rule that killed every
transition site-wide, and a targeted `animation: none` list. Both left the site looking
dead rather than calm on machines with the OS setting on. If you need strict behaviour
back, swap the duration overrides in that block for `animation: none !important` and zero
the JS amplitude — but don't do it silently, it is a deliberate product decision.

## Verifying visual work

Two traps that cost real time here:

- **Headless Chrome reports `prefers-reduced-motion: reduce` by default**, so
  `--screenshot` captures the static fallback and animations look broken when they are
  fine. Drive Chrome over CDP instead (Node 22 has a global `WebSocket`): launch with
  `--remote-debugging-port`, `PUT /json/new`, then `Emulation.setEmulatedMedia` with
  `prefers-reduced-motion: no-preference`. `Input.dispatchMouseEvent` drives the pointer
  effects and `Runtime.evaluate` reads back `getComputedStyle(...).transform` — comparing
  that at two cursor positions proves an effect is live far better than eyeballing.
- **Don't pipe `next build` into `head`.** Closing the pipe early SIGPIPEs the build
  mid-write, leaving a `.next` that looks complete but is missing chunks; `next start`
  then dies with `Cannot find module './770.js'`. Redirect to a file and tail it instead.
- **Never leave `next dev` running while testing `next start`.** Dev recompiles into the
  same `.next`, silently clobbering the production build; `next start` then 500s on
  routes with nothing in its own log. Free the port first
  (`Get-NetTCPConnection -LocalPort <p> -State Listen` → `Stop-Process`), then
  `rm -rf .next && npm run build`.
