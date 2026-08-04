# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A **demo/mockup website for the Argentine trap artist C.R.O.** (Tomás Manuel Campos).
Despite the repo name, "CRO" here is the artist — **not** conversion-rate optimization.

It is a demonstration piece, not an official site. No real assets are used: all
imagery is generated placeholder gradients, and show dates are fictional (flagged
as such in `src/data/shows.ts`).

Visual reference: the YSY A official site — dark one-page layout, sticky nav,
long scroll, heavy display type, single accent color.

## Commands

```bash
npm run dev     # dev server on :3000
npm run build   # production build
npm run lint    # eslint
```

There are no tests yet.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP.

> Pin `next` to `^16.2.10`. A previous scaffold resolved it to `9.3.3`, which
> silently breaks App Router, React 19 and Tailwind v4.

## Architecture

One page (`src/app/page.tsx`) composing anchor-linked sections. There is no
routing beyond `/`.

- `src/components/AnnouncementBar.tsx` — the promo strip **above** the nav
  (`fixed top-0`, `h-9`, `z-[60]`): a CSS marquee (content duplicated, animated to
  `-50%` so the loop is seamless; static under reduced-motion) linking to the store,
  with the discount code highlighted in accent. Text lives in i18n (`ann.text` /
  `ann.code`). **Its height is baked into three other places** — `Nav` sits at
  `top-9`, `scroll-padding-top` in `globals.css` is `7.25rem`, and `NAV_OFFSET` in
  `SmoothScroll` is `108`. Change the bar height and you must update all three, or
  anchor jumps land under the header.
- `src/components/sections/` — one component per page section, in render order:
  `Nav · Hero · Novedades · Shows · NuevosLanzamientos · Music · Barderos · Press · Photos · TuFoto · Shop · Footer`
  (there is **no Bio section** — it was removed on purpose: visitors already know
  the artist; don't reintroduce an "about" block). The subscribe dialog lives in
  `components/NewsletterModal.tsx`, which exports **`NewsletterProvider`** (wraps
  the app in `layout.tsx`, inside `I18nProvider`) and **`useNewsletter()`**. It opens
  **after the opening animation** (waits for the `INTRO_DONE` event + 600 ms, with a
  6 s fallback) *and* the nav's "Suscribirse" button reopens it via
  `useNewsletter().open()` — that button is a `<button>`, not a link to `#registro`.
  Keep the provider above anything that calls the hook.
- `src/components/hero/` — the hero portrait and WebGL backdrop (see below)
- `src/hooks/usePrefersReducedMotion.ts` — media-query subscription via
  `useSyncExternalStore`; `useMediaQuery.ts` is the generic version of the same
  pattern. Both return `false` on the server, so use them to pick *animation
  values*, never to decide which HTML renders (that would be a hydration mismatch).
- `src/components/NoDrag.tsx` — kills native dragging of images and links
  site-wide. **Two layers, both required**: `-webkit-user-drag: none` in
  `globals.css` (WebKit-only — Firefox ignores it) *plus* a capture-phase
  `dragstart` listener on `document` (covers Firefox, and any element added later
  without anyone remembering a class). Mounted unconditionally in `layout.tsx` —
  not gated on pointer type or reduced-motion. Nothing on the site uses native
  drag & drop; sliders and the carousel swipe run on pointer events and are
  unaffected.
- `src/components/ui/Placeholder.tsx` — deterministic gradient blocks standing in
  for real imagery; the same `seed` always yields the same gradient, so server and
  client render identically. Swap for `next/image` when assets exist.
- `src/data/*.ts` — all content lives here as typed modules, imported by sections.
  Edit content here, never inside components.
- `src/types/index.ts` — shared types for all data modules.

Most sections are now **Client Components** — the ES/EN toggle needs live locale,
which is client state (see i18n below). Purely static leaf helpers can still be
server, but anything calling `useI18n` (i.e. anything with visible text) is client.

### i18n (ES/EN toggle)

`src/lib/i18n.tsx` — a small client context. `<I18nProvider>` wraps everything in
`layout.tsx`; components call `useI18n()` → `{ locale, setLocale, t }`. Strings live
in one `es`/`en` dictionary keyed by dotted names (`"nav.shows"`, `"shows.seeAll"`
with a `{n}` var). `MONTHS` is exported per-locale for date formatting.

- Locale is **in-memory only** (defaults `"es"`, no localStorage) — avoids SSR/
  hydration/compiler issues; the toggle switches live without reload. The only
  effect just mirrors `locale` to `<html lang>` (no `setState` in effect).
- **Don't translate proper nouns / real data**: album & show titles, venues, the
  Bardero$ quote, press article titles, ISO dates, URLs. Only chrome + descriptive
  copy is in the dictionary. Nav items carry a `key` (not a label) → `t(\`nav.${key}\`)`.
- Adding a string: add the key to **both** `es` and `en`, then `t("...")` in the
  component (make it `"use client"` if it wasn't).

### Favicon (`src/app/icon.svg`)

The C.R.O logo, **black under a light theme and white under a dark one**, so it
reads in the tab either way. It ships as an SVG holding **two base64 PNGs** with a
`prefers-color-scheme` block flipping `display` between them.

> ⚠️ The obvious smaller version — one black PNG plus `filter: invert(1)` in dark
> mode — **does not work**: Chrome's favicon renderer ignores the filter and the
> logo came out black on the dark tab bar, i.e. invisible. Toggling `display` does
> work (verified in the engine, both branches). Don't "optimize" it back.

The white PNG is the black one inverted with the alpha left alone:
`ffmpeg -i logo-negro.png -vf negate -y logo-blanco.png`. Next's default
`favicon.ico` was deleted — it was still the scaffold's Next.js mark. Note browsers
cache favicons hard; a plain reload often won't show a change.

### Design tokens

Defined once in `src/app/globals.css` under Tailwind v4's `@theme`. The site is
dark-only — do not add `prefers-color-scheme` branches.

**`color-scheme: dark` is set in two places and both are needed**: on `html` in
`globals.css`, and as `colorScheme` in the `viewport` export of `layout.tsx`. The
site's own colours were always fixed, but the widgets the *browser* draws are not:
the `<select>` dropdown in "¿Te vimos?", scrollbars, the hero volume slider and the
newsletter e-mail field followed the OS theme and turned up light for anyone running
a light system. `themeColor: "#000000"` goes with it so mobile browser chrome
doesn't leave a white band above the page. (The favicon is the deliberate exception
— it *should* follow the user's theme.) `--color-accent` is the
single brand color; changing it re-skins the site. It is **red `#e50914`** (it used
to be an orange `#e5471b` — the site should read red, never orange). A handful of
gradients/glows hardcode it as `rgba(229,9,20,…)` (globals cursor glow, HeroCanvas,
Novedades, CinematicRelease) and `ParticleField` as a `THREE.Color` — if you change
the accent, grep for those too, they don't read the CSS var.

`body` **and `html`** use `overflow-x: clip`, **not** `hidden`. `hidden` forces
`overflow-y` to compute to `auto`, which turns the element into a scroll container;
ScrollTrigger then measures against the full page height instead of each section's,
and every scrubbed animation silently reads the wrong progress. `html` also needs
`clip` because `fixed`/transformed/pinned elements escape the body's clip and made
the document scroll horizontally (a black strip on mobile). `clip` recorta sin
crear scroller — safe for ScrollTrigger.

> Guard against horizontal overflow on mobile: it's the #1 way this layout breaks.
> The worst offender found was a `<select>` with `min-w-72` and no max — it grew to
> its longest `<option>` (~546px) and blew past the viewport. Rule: width-cap any
> `<select>` (`w-full max-w-*` + `truncate`), and prefer intrinsic widths over
> `min-w-*` for anything holding long text.

### Smooth scroll (Lenis)

`src/components/SmoothScroll.tsx` — Lenis, mounted in `layout.tsx`. Gives the page
a soft "delayed" scroll feel and smooths the scrubbed animations. Integration is
the standard one: `lenis.on("scroll", ScrollTrigger.update)` + drive `lenis.raf`
from `gsap.ticker` (single clock) + `gsap.ticker.lagSmoothing(0)`; cleanup restores
`lagSmoothing(500,33)`. **Desktop only** (`pointer: fine`) and off under
reduced-motion — mobile keeps native scroll (smoothing touch feels wrong and would
risk the overflow fix). Lenis scrolls the real window, so pins/scrubs and the
`ResizeObserver → refresh` in the cinematic keep working.

**`ScrollTrigger.addEventListener("refresh", () => lenis.resize())` is required, not
decorative.** `refresh()` reverts the cinematic pin (the document briefly loses the
~2900px `.pin-spacer`), re-measures and re-pins, writing scroll straight to the
window. Lenis sees none of it, and both halves of the damage are permanent:
its `limit` — which hard-clamps via `clamp(0, target, limit)` — can end up measured
*with the pin reverted*, and its internal `animatedScroll` desyncs from the real
position (`onNativeScroll` only reconciles when `isScrolling` is `false`/`"native"`,
so a smooth scroll in progress ignores the correction). Lenis's own ResizeObserver
doesn't save you: 250 ms debounce, and a refresh changes the height twice in a row,
restarting it. `lenis.resize()` re-measures *and* resets
`animatedScroll = targetScroll = actualScroll`; hanging it off `"refresh"` guarantees
the last measurement happens with the pin applied.
> Symptom this fixes: pick a date in "¿Te vimos?" (the grid adds ~800 px, which
> trips the cinematic's ResizeObserver → `refresh()`) and the wheel stops scrolling
> down. Measured A/B: without the listener Lenis refuses the last 800 px; with it,
> 0 px lost.

It also **animates anchor links** (`#shows`, `#musica`, …): a delegated `click`
listener on `document` intercepts `a[href^="#"]` and calls `lenis.scrollTo(target,
{ offset: -NAV_OFFSET })` — the offset keeps the fixed nav from covering the
section. Being delegated, it covers nav, footer and any new link for free. On touch
(no Lenis) the same job is done in CSS: `scroll-behavior: smooth` under
`@media (pointer: coarse)` plus `scroll-padding-top` on `html`. Don't set
`scroll-behavior: smooth` globally — on desktop it fights Lenis.

### Custom cursor

`src/components/CustomCursor.tsx` (+ `.cursor-dot` / `.cursor-ring` in
`globals.css`). An accent **dot at the exact pointer position** plus an accent ring
with a glow that **chases it with a slight delay** (rAF lerp 0.2) — that lag is the
whole point of the effect, keep it. The ring scales up + fills over interactive
elements (`.cursor-ring--active`). Desktop only — on `pointer: coarse` neither is
rendered and the native cursor stays. When mounted it adds `.has-custom-cursor` to
`<html>`, which hides the native cursor via `@media (pointer: fine)`.

### Animation

`src/components/Reveal.tsx` wraps a group and staggers its **direct children** in
on scroll.

Two rules hold throughout:
- It uses `gsap.from()`, so content is visible in the HTML and GSAP hides it on
  mount. If JS fails, the page still reads.
- Every animation sits inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`.
  Honor this in any new animation.

Use `useGSAP` from `@gsap/react` (not bare `useEffect`) — it handles cleanup and
ScrollTrigger teardown automatically.

### Hero

**The hero is a full-bleed VIDEO** of the Movistar Arena show, with the bat swarm
over it and the type on the left. It replaced a static cutout photo — that read as
flat ("media chota"), the video is what gives the home its movement.

**Two videos, one per screen shape.** The `<video>` carries two `<source>`s and the
browser picks by `media` — *before* it requests anything:
```html
<source src="/hero/hero-loop.mp4"   media="(min-width: 768px)" type="video/mp4" />
<source src="/hero/hero-mobile.mp4"                            type="video/mp4" />
```
- **Don't switch this to a JS-chosen `src`.** The server HTML would ship one src and
  a phone would start pulling the 24 MB horizontal file before JS could correct it.
  Verified: on a 425px viewport the page requests **zero** bytes of `hero-loop.mp4`.
- **Desktop goes first and carries the `media`.** Order matters for browsers that
  ignore `media` inside `<video>` (Firefox): they keep the first source, and a
  mobile over-download beats a desktop showing the vertical clip stretched.
- A `useEffect` in `Hero.tsx` is the safety net for that case *and* for crossing the
  breakpoint live (source selection only runs once, so rotating a phone wouldn't
  re-pick). ⚠️ **It must read `matchMedia` live, not a `useMediaQuery` value** — the
  hook returns `false` through the hydration render, and using it there made the
  effect overwrite the browser's correct mobile pick with the desktop file. That bug
  was real and measured; don't reintroduce it.
- **The poster is CSS (`.hero-poster` in `globals.css`), not the `poster`
  attribute.** `poster` is a single value, and choosing it in JS lands after first
  paint — a phone flashed the horizontal framing on the most important frame of the
  site. The media query also means the unused poster is never downloaded. It doubles
  as the reduced-motion still, so no `next/image` is needed here any more.

Assets in `/public/hero/`:
- **`hero-mobile.mp4` (7.6 MB)** — vertical **720×1280**, 31 s, served under 768px.
  A 16:9 clip in a tall viewport was cropped to almost nothing by `object-cover`.
  Keeps its audio track, same as the desktop cut — the sound controls are shared.
  Its first frame is `hero-mobile-poster.jpg`.
- **`hero-loop.mp4` (24 MB)** — the **full 90 s aftermovie at original quality**:
  produced with `-c copy` (no re-encode) + `+faststart`, so it streams progressively.
  It **must keep its audio track**: the hero has sound controls, so exporting with
  `-an` would silently break them.
  > ⚠️ **Don't "optimize" this by re-encoding.** The source is already compressed
  > (2171 kb/s); encoding it at visually-lossless settings makes it *bigger*
  > (measured: crf 21 → 33 MB, crf 23 → 28 MB, crf 25 → 24 MB, all for the same
  > 24 MB source). Earlier cuts at `crf 28/32` were visibly soft — that was the
  > "se ve con poca calidad" complaint. If the 24 MB ever has to come down, shorten
  > the clip with `-c copy` rather than lowering quality.
- **`hero-poster.jpg`** — the loop's *first* frame, so `poster` → video has no jump.
- **`video-hero.mp4` (25 MB)** — the untouched original the user dropped in. It is
  **not referenced**; never point the hero at it, it stalls first paint. Kept only
  as the source to re-cut from (it also ships in `public/`, so delete it if deploy
  size matters).

The `<video>` is `muted + loop + playsInline + autoPlay` — all four are required for
iOS autoplay. Under `prefers-reduced-motion` the video isn't rendered at all and the
`.hero-poster` background is what shows.

**Player controls** (bottom-right, hidden under reduced-motion): play/pause, sound
on/off and a **volume slider**, driven by `videoRef` with `muted`/`playing`/`volume`
state. The slider and the button stay in sync: dragging above 0 unmutes, dragging to
0 mutes, and the button restores the last chosen volume (never 0). It **must start
muted** — browsers block autoplay with sound, so audio can only be enabled by a user
gesture; don't "fix" this by dropping `muted` from the tag, that would stop the video
from autoplaying at all. Labels live in i18n (`hero.play/pause/mute/unmute/volume`).

Layers, back to front: `.hero-media` (video, animated) → dark wash `bg-bg/45` +
radial vignette → top/bottom scrims (`z-[2]`).
- **The WebGL bat swarm used to sit over the video and was removed on request.**
  Nothing renders `HeroCanvas` any more — the hero is just the video. Don't hang it
  back on.
- The wash + vignette are load-bearing: the raw footage has stage lights bright
  enough to swallow white type. The type also carries a `drop-shadow`.
- `Nav` text is **light always** (`text-fg`); the top scrim keeps it legible.
- The **nav brand is the logo**, not text: `/public/cro-logo.png` (the iconic bat +
  halo "c.r.o", black on transparent) rendered white via
  `[filter:brightness(0)_invert(1)]` — theme-independent, and it echoes the bats.
- **No text sits on the video.** The big "C.R.O" and the "Malos cantores" tagline
  were both removed on request; the name is delivered by the opening animation
  instead. The hero keeps an `sr-only` `<h1>` for document structure. There is no
  scroll cue either.

### Opening (`components/HeroIntro.tsx`)

Just a **fade in**: a black veil that holds 0.45 s and then fades out over 1.8 s
(`power2.inOut`). Nothing else. The hold + the long fade are what make it read as an
opening rather than a blink — the first, shorter version was asked to be made more
present.

> The hero's entry zoom (`Hero.tsx`, timeline 1) carries a matching `delay: 0.5` so
> it plays *through* the fade instead of finishing behind the veil. Retime one and
> you have to retime the other.

> A more elaborate intro (logo + red glow + light sweep + zoom toward the camera)
> was built and **rejected on sight** — the user wanted only the fade. Don't
> reintroduce it.

- On finish it fires **`INTRO_DONE` (`cro:intro-done`) on `window`**; the subscribe
  dialog listens for it so it never lands on top of the fade.
- **Two independent safety nets, both required.** The intro has a 4 s `setTimeout`
  that force-finishes it, and `NewsletterProvider` has its own 6 s fallback. Reason:
  browsers freeze `requestAnimationFrame` in background tabs, so a page opened in a
  background tab (very common — "open link in new tab" from an email) would leave
  the black veil covering the site forever. Don't remove them.
- Under `prefers-reduced-motion` nothing renders and the event fires immediately.

> Deleted in the pre-deploy cleanup: `hero/HeroPortrait.tsx`, `icons/dsp.tsx`, the
> `Dsp`/`DspLinks`/`BioContent`/`Milestone` types, `site.heroImage` + `site.tagline`,
> and the unused source videos/images (`hero/video-hero.mp4`,
> `portada/video-novedades.mp4`, `store-video/video-store.mp4`,
> `portada/cro-png-sin-fondo.png`, `cro-hero.png`, `hero.jpg`) — 37 MB, `public/`
> went 101 MB → 64 MB. All recoverable from git history. `hero.jpg` once forced a
> whole light-hero era (light veil, black nav text) — don't go back.

Two GSAP timelines in `sections/Hero.tsx`:
1. **Intro** — a slow zoom-in on the video (scale 1.12 → 1 over 2.6s), type
   staggered behind it. The bat swarm converges separately (see below).
2. **Scroll-out** — scrubbed over `+=40%`: the video keeps zooming (→ 1.26), sinks
   (yPercent 8) and fades to `opacity 0.1` while the type fades out. `ease:
   "power2.out"` front-loads the zoom so it's felt in the first scrolls.

Two bugs cost real time here. Both are easy to reintroduce:

- **Never nest `gsap.matchMedia()` inside `useGSAP()`.** Two overlapping GSAP
  contexts, each with its own cleanup, left the ScrollTrigger alive and correctly
  tracking scroll while its timeline sat frozen at whatever progress it had when
  created. Read reduced-motion with the hook instead and pass it as a `useGSAP`
  dependency with `revertOnUpdate: true`.
- **Use `scrub: true`, not a number.** Numeric scrub interposes an inertia tween
  that was created but never advanced.

Also: `document.fonts.ready` triggers a `ScrollTrigger.refresh()`, because the
fonts load async and shift the layout after the triggers are measured.

### Hero WebGL bat swarm — DELETED

> ⚠️ **This is gone from the repo.** The swarm was taken off the hero on request,
> which orphaned the whole chain, so `HeroCanvas.tsx`, `hero/HeroScene.tsx`,
> `hero/ParticleField.tsx` **and the `three` / `@react-three/fiber` / `@types/three`
> dependencies were removed**. The site no longer renders a single `<canvas>`
> (verified). Recover it from git history if it ever comes back — the notes below
> are kept because they cost real debugging time and would be re-paid from scratch.

`HeroCanvas.tsx` → `hero/HeroScene.tsx` → `hero/ParticleField.tsx` (Three.js +
React Three Fiber). This was the hero backdrop: a swarm of ~80 little bats
(`murciélagos`) drifting behind the cutout figure. It was orphaned for a while
(when a full-bleed opaque photo hid it); the transparent cutout brought it back
and repurposed the point field from dust into bats.

The bats are `THREE.Points` with a **custom `ShaderMaterial`**, not `PointsMaterial`:
- **Sprite = a canvas-drawn bat.** `makeBatTexture()` draws a 2-frame atlas
  (128×128 each: wings-down | wings-up) as a white silhouette on transparent. The
  fragment shader alternates frames per-bat (`step(0.5, fract(uTime·rate + seed))`)
  → the wings flap. `gl_PointCoord.y` is flipped so ears point up.
- **Per-bat `size` and `seed`** are real vertex attributes (`attributes-size`,
  `attributes-seed`), which is *why* it needs a ShaderMaterial — `PointsMaterial`
  ignores a size attribute and can't drive the flap. Size attenuation is done in
  the vertex shader (`240.0 / -mv.z`).
- Colour is a desaturated grey so the bats read as silhouettes against pure black;
  a few (`step(0.9, seed)`) are tinted accent for spark.

Load-bearing constraints (several were paid for in debugging):
- `HeroScene` is imported via `next/dynamic` with `ssr: false`. WebGL has no
  server equivalent, and this keeps `three` out of the initial chunk.
- Positions/sizes/seeds come from a **seeded PRNG** (`mulberry32`), never
  `Math.random()` — the React Compiler rejects impure calls in render, and a fixed
  seed keeps the swarm reproducible.
- **Animate uniforms through the material ref, not the memoized `uniforms` object.**
  `useFrame` does `materialRef.current.uniforms.uOpacity.value = …`. Mutating the
  `useMemo`-returned `uniforms` object directly trips the compiler's
  `react-hooks/immutability` rule ("value passed as an argument to a hook"). It is
  the same object by a different reference — the lint rule is static, per-identifier.
- `useMemo(() => makeBatTexture(), [])`, **not** `useMemo(makeBatTexture, [])` —
  `react-hooks/use-memo` requires an inline function expression.
- Reduced motion is read with `useSyncExternalStore` (compiler flags
  `set-state-in-effect`). When reduced, `frameloop` drops to `"demand"`, the swarm
  renders one static frame at full opacity, and there is no flap or drift.
- A CSS gradient (low accent glow + vignette) sits behind the canvas and is always
  painted, so a WebGL failure or lost context degrades to a finished-looking dark
  hero rather than a black box.
- DPR is capped at 1.75; the shader also clamps `uPixelRatio` to 1.75.

The intro (converge + fade-in) is a GSAP tween on an `intro` ref inside
`ParticleField` (`spread` 1.8 → 1, `alpha` 0 → 0.62); scroll opens the swarm
(`burst`) and pushes it back (`depth`), and the pointer repels nearby bats.

Known: R3F emits a `THREE.Clock is deprecated` warning from its internals. There
is no context-restore handler — on `webglcontextlost` the canvas goes blank and
the gradient shows through.

> **Debugging gotcha (browser automation):** on a **hidden/backgrounded tab** the
> browser pauses `requestAnimationFrame`, which freezes *both* the R3F render loop
> and GSAP's ticker. Symptom: the bats don't show (stuck at `uOpacity` 0, intro
> tween never advances) and `Reveal` content stays invisible (the `gsap.from` reveal
> never completes) — while static figure/type still paint. This is **not** a code
> bug; it resolves the instant the tab is foregrounded. Check
> `document.visibilityState` before chasing a phantom. To eyeball a `Reveal`
> section anyway, force its children's inline `opacity:1; transform:none` via JS.
> The same applies to the hero `<video>`: on a hidden tab it stays `paused` at
> `t=0` and even an explicit `play()` resolves without advancing. That is *not* an
> autoplay block — a real block rejects the promise, so check `playError` before
> touching the video config.

### Novedades — full-screen news/video section

`sections/Novedades.tsx`, rendered right after the hero. A single-focus,
full-viewport (`h-svh`) block for "the one thing to announce" — currently the
**real, sourced** Estadio Malvinas Argentinas show (30/10/2026). Data in
`src/data/novedades.ts` (`Novedad` type).

- **The event info is real and verifiable** (see `source` URL in the data file) —
  keep it accurate, same rule as `press.ts`. The video is
  `/public/portada/novedades-loop.mp4` (autoplay, muted, loop, `object-cover`),
  set via `novedad.videoUrl`. It's the original trimmed to 23.2 s with
  **`-c copy` (no re-encode → identical quality)**: the last ~4 s were a *vertical
  flyer* that `object-cover` cropped badly on mobile. If you re-cut it, stop before
  ~23.5 s or the flyer comes back. `video-novedades.mp4` is the untouched source
  and is not referenced. If `videoUrl` is cleared the component falls back to a
  `Placeholder` poster + stage-light gradient + a centered play button.
- The top `from-bg` gradient is the "pro shadow" that bridges the hero's black into
  this section without a hard seam.
- The play button sits in the **upper third** (`top-[26%]`), not dead-center, so it
  never collides with the big bottom-left title.

### NuevosLanzamientos — pinned cinematic section + Música

`sections/NuevosLanzamientos.tsx` is a thin wrapper: it passes `latestRelease` to
**`ui/CinematicRelease.tsx`**, the real component — an adaptation of 21st.dev's
"cinematic landing hero" (easemize) to this site. It is a **pinned scroll
experience** placed right before `Music`: the section pins at `top top` for
**+=300%** of scroll and a single scrubbed timeline runs the choreography:

1. The giant intro text ("Lo nuevo de C.R.O / ya está disponible.") has **no entry
   animation** — it renders visible. Its only motion is a **slow zoom driven by
   scroll** (`scale 1 → 1.5`, `ease: "none"` so it tracks the scroll 1:1), and it
   only blurs/fades near the end to hand off to the stage. Don't reintroduce the
   old blur-in + `clip-path` reveal: it was removed on request.
2. On scroll the intro blurs back and the **stage fades in** — a full-bleed layer
   with an accent-tinted skin and a top shadow gradient. It used to also have a
   mouse-following white "sheen" — **removed on request** (it read as a white light
   stuck to the cursor). Don't bring it back; the mouse only drives the 3D tilt now.
   ⚠️ It is deliberately NOT the original's rounded card rising from below: on an
   all-black page that block read as an ugly rectangle. If you re-add a card,
   you're regressing an explicit user call.
3. The album cover in a hardware-style bezel flies in with 3D rotation (the
   original's iPhone became the record sleeve) and the side texts slide in. No
   floating badges and no ring/counter — removed by request; the availability
   line ("Ya disponible en todas las plataformas") lives in the left description.
4. It **stays assembled** until the pin releases into `Music`. ⚠️ There is
   deliberately **no fade-out at the end**: the timeline used to finish with the
   stage and sleeve at `autoAlpha: 0`, which made the last stretch of the pin a
   **full black screen** between this section and Música. Leaving everything
   visible lets the pin release and the section scroll away normally — that *is*
   the transition. Don't add a closing fade.
   There is **no final CTA phase** — it repeated the listen button and was cut.

Adaptation decisions that must hold:
- **No shadcn / `cn()` / lucide** — plain template classes, site tokens, inline
  Spotify icon (`components/icons/spotify.tsx`, shared with `Music`/`Barderos`).
- **No `visibility:hidden` in CSS** (the original's `.gsap-reveal`): all initial
  hidden states are `gsap.set` in runtime, so without JS the stage content renders
  visible. With `prefers-reduced-motion` the intro overlay isn't rendered at all
  and the stage shows statically.
- `useGSAP` + reduced hook + `revertOnUpdate` + `scrub: true` (never numeric) +
  `document.fonts.ready → refresh()`, per the rules above. Mouse tilt lives in a
  separate `useEffect` (rAF-throttled, only while the section is on screen).
- The pin adds ~1.8 viewports to page height (`end: "+=180%"`; ScrollTrigger's
  `.pin-spacer`). It was `+=300%` but the card took too long to appear/leave.
  `anticipatePin: 1` avoids the jump on entry.
- **Content below can change height** (e.g. Shows' "Ver toda la gira" expands 30+
  rows). ScrollTrigger only auto-refreshes on window resize, so a stale pin left
  the card mispositioned (the title overlapped). Fixed with a `ResizeObserver` on
  `document.body` that calls `ScrollTrigger.refresh()`. Also `invalidateOnRefresh:
  true` on the trigger.
  > ⚠️ That observer is **feedback-prone and must stay guarded**: `refresh()`
  > rewrites the `.pin-spacer` height, which resizes the body, which fires the
  > observer again → a refresh loop that makes scrolling feel stuck ("it doesn't
  > move unless I force it"), since `refresh()` is expensive and recomputes every
  > trigger. Three guards, all required: only react when `scrollHeight` actually
  > **changed**, debounce **250ms** (not one rAF), and **`ro.disconnect()` around
  > the `refresh()` call**, re-observing after. Don't simplify this back.
- The description references «Galáctico» and «Aquafina» — his actual previous
  singles (Apr/May 2026). An earlier draft claimed the single followed the EP
  directly, which was wrong; keep release chronology accurate here.

`sections/Music.tsx` has two parts, each headed by the **same big display `<h2>`**
(`text-4xl md:text-6xl`, centered — there are deliberately **no** small
accent/muted eyebrow labels here, and no "Música" heading any more; the nav still
links to `#musica`):
1. **"Últimos lanzamientos"** — a coverflow (`ui/feature-carousel.tsx`, adapted
   from 21st.dev @ravikatiyar162; no shadcn/lucide, `cn` local, **horizontal 16:9
   cards** vs the original's portrait, dark theme, auto-advance off under
   reduced-motion, each card links to Spotify).
2. **"Discografía"** — the grid of all `releases` (square covers, Spotify links).

Coverflow data: `data/lanzamientos.ts` — **all 19**: the 17 from
`cro.tix.to/lanzamientos` in that page's order, preceded by «Aquafina» (may 2026)
and «Galáctico» (abr 2026), which are newer than that list. Horizontal art is each
track's **YouTube thumbnail** in `/public/lanzamientos/`. The tix entries link to
their exact Spotify track/album; the two newest fall back to a Spotify **search**
URL (their IDs weren't scrapeable — song.link had them unindexed).
Two `next/image` gotchas here, both cost debugging time and both showed up as
**black cards**:
- The carousel images need **`loading="eager"`**. Cards are stacked on top of each
  other and rotated in 3D, so the default lazy-loading never fires when the slide
  changes — only whatever happened to be visible on mount ever loaded.
- **Never pass `quality` here.** Next 16 rejects any value not listed in
  `images.qualities` (default `[75]`) and the image fails outright. The dev-server
  log says `is using quality "N" which is not configured` — check it first when
  images vanish.
> Note: the cards use `rotateY` (3D) — like the fotos gallery, the transformed
> image layer is flaky to capture in automation screenshots. It works in a real
> browser; verify load state via the DOM (`img.complete && img.naturalWidth`)
> rather than trusting a screenshot, and give it a few seconds — the dev-mode
> image optimizer processes them serially.

### Bardero$ · TuFoto · Shop · Press

- **Barderos**: no bio/narrative (same "people already know them" rule as Bio's
  removal). Just the duo credit, the quote «Esto no es música.», two real album
  covers (`/covers/barderos-pure-drug.jpg`, `/covers/barderos-me-sueltan.jpg` —
  official art via Deezer) and listen links. The Ferné con Grego link is the real
  Bardero$ episode.
- **TuFoto** (`#tu-foto`, client): modeled on YSY A's DEMOLEDORES — pick a past
  show date, get the crowd-photo grid. Dates come from the real `shows.ts` past
  entries (meet & greets filtered out); photos are `Placeholder`s and the section
  says so. Named "¿Te vimos?" because C.R.O's fandom has **no verifiable
  established name** — don't invent one, and don't call it "barderos" (collides
  with the duo).
- **Shop**: it's the Bardero$ shop — **ESTILO CABRON**, real store (official merch
  for C.R.O, Homer El Mero Mero and Bardero$). The "logo" is the BARDERO$ wordmark
  in display type; the real logo asset isn't in the repo — if it ever is, swap it
  in. The background is a **merch/lifestyle video**
  (`/public/store-video/store-loop.mp4`, ~1.2 MB, re-encoded with ffmpeg from the
  original the user dropped in `video-store.mp4`; that original is unused) with a
  `poster`, `muted+loop+playsInline+autoPlay`, plus a dark wash + vignette so the
  wordmark stays readable. It replaced a `Placeholder` collage.
- **Press** (`#prensa`): the full, real press list from `cro.tix.to/prensa` (21
  items) in the **exact same order** as that page (newest→oldest, notes and
  interviews interleaved — do NOT re-group by kind). `press.ts` holds
  `{outlet, title, kind, url}`; `kind:"video"` shows a "Video" badge. Rendered as a
  single ordered list collapsed to 8 with a "Ver todas (21)" button. All URLs
  verified; the CMTV one needs its `?bnid&nid` query to resolve, and the Página 12
  slug is stored truncated on the source (its numeric ID still resolves).

### Footer

Deliberately **tall and airy** (the user liked the spacing of Duki's site — the
rhythm was borrowed, not the design). Three blocks separated by `border-t`:
1. Newsletter, centred (mockup: no backend, just a success line) + the **official
   platform links** — Spotify, YouTube, Apple Music — as icon buttons.
2. The full nav, centred and wrapping.
3. The `cro-logo` (white via filter) + credits.

Platform URLs live in `site.socials` (`data/site.ts`) and are **real, verified**
profiles; icons are inline SVG in `components/icons/social.tsx` (+ the shared
`SpotifyMark`), mapped by `key` — add a platform by extending `SocialKey`, the
`socials` array and `SOCIAL_ICON`.

### Search engines: blocked on purpose

This is an **unofficial demo of a real artist**, so it must not be indexed — it
would show up searching "C.R.O" next to the real thing. Two layers, they cover
different moments: `robots: { index: false, … }` in `layout.tsx`'s `metadata` (the
meta tag, for a crawler already on the page) and `app/robots.ts` → `/robots.txt`
(asking it not to come). **Don't remove either while this is a mockup.** If it ever
becomes official, delete `robots.ts` and drop the `robots` key.

## Content constraints

There is no bio data module any more (`bio.ts` was deleted with the Bio section).
Biographical claims anywhere else (e.g. Barderos credit line) must stay accurate —
do not invent achievements, chart positions or collaborations.

`src/data/shows.ts` is now **real data**, extracted from C.R.O's official
ticketing page (`cro.tix.to/tickets`): the "Otra Vez en Tus Ruinas" tour plus the
upcoming dates. Keep it accurate. The one inference is the **year** — the source
lists day/month only; 2026 is derived (see the header comment in the file). If you
re-scrape, preserve that reasoning. `src/data/novedades.ts` is likewise real.

**Photos** (`#fotos`): a **scroll-animated 3D gallery** of all 27 real show photos
(`/public/fotos/foto-01..27.jpg`). Adapted from 21st.dev's `animated-scroll-gallery`
(`components/ui/animated-gallery.tsx`, built on **`motion/react`** — the one place
the site uses framer-motion instead of GSAP). As you scroll into it the grid
"stands up" (rotateX 75→0 + scale) and the 3 columns parallax at different speeds
to reveal every photo. `photos.ts` holds `{src,w,h}` (natural ratios via
`next/image`); `photoColumns` splits them round-robin into 3 columns. Reduced-motion
renders a plain responsive grid instead. `src/lib/utils.ts` has a tiny `cn`.
Tapping any tile opens **`ui/PhotoLightbox.tsx`** — a fullscreen viewer (big
centered photo, prev/next + ← →/Esc, a thumbnail filmstrip that centers the active
one, counter) with a **Descargar** button that links to the *original* file in
`/public/fotos` (`download` attr, full quality). It's a static fixed overlay (z-95,
above nav, below the custom cursor) so it renders fine — unlike the scroll gallery.
**The gallery is capped at `max-w-[1150px]`, and that cap is functional, not
cosmetic.** Full-bleed, a third of a wide screen is a ~680px column → ~735px-tall
tiles in a ~970px viewport → **1.3 tiles visible at a time**, so you never saw a
whole photo, only slices ("se cortaron las fotos en Desktop"). Mobile was always
fine because its columns are ~170px → ~4 tiles visible. At 1150px the desktop
column is ~360px and **2.6 tiles** are visible.

⚠️ **`COL_YRANGE` is calibrated against both the section height (`h-[400vh]`) and
the column width — none of the three are independent knobs.** The scroll that moves
the columns is `0.75 × (sectionHeight − 1vh)`. Two limits, both mandatory:
1. `speed = (columnHeight × pct) / (0.75 × (sectionHeight − 1vh))` must stay **≲1.3**.
   Above that the photos travel *faster than the pointer*: the original `-70/-82%`
   ran at **2–2.4×**, which reads as "the scroll is stuck" (the page is scrolling —
   it's the sticky viewport not moving in a way that matches your hand).
2. `pct ≤ (columnHeight − 1vh) / columnHeight`, or the column runs out and leaves a
   **black gap** below it.

Limit 2 depends on the viewport, which is why there are **two sets of ranges**
(`COL_YRANGE_DESKTOP` / `COL_YRANGE_MOBILE`, picked with `useMediaQuery`
`(min-width: 768px)`). Desktop columns tolerate 73% of travel, mobile only 57% — one
hardcoded value can't serve both: the desktop figure leaves a black gap on mobile,
the mobile figure wastes desktop. Measured after the width cap: speed 1.04–1.12 and
**95–99% of each column traversed** (it used to be 65%, i.e. a third of the photos
never appeared), 0px of gap on either breakpoint.

> Verification caveat: this + the cinematic pin are scroll-driven; the automation
> browser here would not **paint** them for screenshots (DOM state was correct:
> images loaded, columns transforming). Confirm visually in a real browser, and
> consider 2 columns on mobile if 3 feels cramped.

`src/data/releases.ts` is also **real**: C.R.O's actual discography (albums/EPs)
and the latest single (`latestRelease`, feeds NuevosLanzamientos). Titles/years/art
come from the public discography (Spotify artist `4puAp107dCehraE47QXVQX`, matched
via Deezer's open API for the same official art). **Covers are real files** in
`public/covers/*.jpg` (downloaded, official album art — the site already ships the
artist's photos, same footing). Album links go to a Spotify search by title (no
per-album Spotify IDs were scraped). If you add releases, download the cover to
`public/covers/` and keep the title/year accurate.
> The three 2018 MDB-era albums (`C.R.O - Rock`, `MDBCrew, Vol. 1`, `Vol. 2`)
> genuinely **share one cover** (the MDB logo) on Deezer/Spotify — identical tiles
> in the grid are correct, not a data bug.

Still placeholder: any remaining `#` hrefs (e.g. `Shop`, newsletter). Mark those.
The old multi-DSP icon set (`components/icons/dsp`, `Dsp`/`DspLinks` types) is no
longer used by `Music` — left in place, not wired up.

`src/data/press.ts` is the strict case: every URL there is a real, verified
article or interview. Never add a fabricated link to it. `date` is omitted rather
than guessed when the publication date is unknown.
