# Berit Alasmäki — Portfolio Design System

Single source of truth for the portfolio site. Values originate from the built design
files (`Portfolio Hero.dc.html`, `Case Study - Industrial Data.dc.html`), with two
categories of deliberate departure from them, both called out inline below: WCAG AA
contrast corrections (the Muted, Accent dark and Accent hero tokens), and real interactivity that
those static files explicitly deferred to code (the filmstrip gallery's lightbox,
the sticky TOC's scroll-spy, focus/selection states). Use these exact values — do not
introduce new colors, sizes or radii without adding them here first.

---

## 1. Color

### Core palette

| Token | Hex | Use |
|---|---|---|
| Ink | `#222222` | All primary text, headlines, dark panels, filled buttons. **Never pure black.** |
| Body | `#4a4a4a` | Body copy, secondary paragraphs |
| Muted | `#6b6660` | Mono labels, captions, eyebrows, meta text, copyright line. **Supersedes `#8a8580`** — that value is only 3.65:1 on white, which fails WCAG AA (4.5:1) at the small sizes this token is used for everywhere. `#6b6660` passes at 5.69:1. (Absorbs the old separate "Footer meta" token — same value, one name now.) |
| Accent | `#FC890C` | Orange from the logo flourish. Underlines, markers, dots, borders, the contact block's link underlines — **decorative use only.** Never used as text color on a light background: raw accent is ~2.4:1 contrast, which fails WCAG AA even at large-text sizes. |
| Accent dark | `#A45B0B` | Accent-colored **text** at normal (non-large) sizes on light backgrounds — the sticky TOC's active-item text (15px). Passes AA at 5.15:1 (needs 4.5:1 at these sizes). |
| Accent hero | `#D9770C` | Accent-colored **text** at large-bold sizes only — currently the contact block's "better?" (part of an 800-weight heading; the hero H1 used it for "forward." until the hero rewrite). WCAG AA only requires 3:1 for large/bold text, so this stays closer to the true brand orange than Accent dark while still passing at ~3.2:1. Not for use at normal text sizes — use Accent dark there instead. |
| Background | `#fffaf4` cream + glow orbs | Page background: a light cream ground with soft brand-orange orbs drifting behind every page. See "Background texture & glass" below. |
| Cream | `#fff8ef` | Warm translucent surfaces, always used at an opacity (`bg-cream/30`–`/70`): panes inside glass cards, hovered tabs. Pure white films read cool and grey over the warm background. |
| Glass | `rgb(255 251 245 / .62)` + `blur(16px) saturate(140%)` | Cards (the `.glass` utility). Replaces `panel` / white + `rule` border as the card surface. |
| Glass clear | `rgb(255 251 245 / .34)` + `blur(8px) saturate(150%)` | See-through glass (`.glass .glass-clear`), currently the MindTabs question card |
| Glass bar | `rgb(255 248 239 / .55)` + `blur(20px) saturate(160%)` | The fixed header (`.glass-bar`) |
| Panel | `#f5f3ee` | Legacy card fill. Cards are now `.glass`, and panes inside a glass card use `bg-cream/NN` tints. |
| Panel alt | `#f0eee9` | Legacy inactive-tab fill (tabs are now transparent on glass, `bg-cream/60` on hover/focus) |
| Soft | `#fbfaf7` | Very light fills (image frames, nested blocks) |
| Rule | `#eeece7` | Hairline dividers, light card borders |
| Rule strong | `#e2ded6` | Medium borders, inner card dividers, pill outlines |
| Ink alt | `#3a3a3a` | Dark-on-dark separators inside the dark tab column; also the body-text color for the highlight-quote callout inside each tab pane |
| Overlay | `rgba(34, 34, 34, 0.8)` | Lightbox backdrop (Ink at 80%) |
| ~~Success~~ | ~~`#3F7A54`~~ | **Retired, removed from `tailwind.config.ts`.** Was the availability badge's dot while the badge lived in the header on white. The badge now sits on the contact block's accent orange, where this green measures **2.12:1** — invisible on a 6px dot — so the dot is `ink` (6.61:1) there instead. Reintroduce only alongside a real use on a light ground. |
| ~~Success bg~~ | ~~`#E9F3EA`~~ | **Retired, removed from `tailwind.config.ts`.** Was the badge's pill fill; the badge no longer has one (see the Availability badge entry for why). |

### Rules
- Two neutral background tones maximum per page (`#ffffff` + `#f5f3ee`).
- Accent orange is used sparingly: markers, underlines, active states, borders, and
  exactly one large closing block (the contact section) — **never as text color on a
  light background** (see Accent dark above).
- Text on any orange surface is `#222222`, never white.
- Client / customer logos are normalized to `#222222`.

### Background texture & glass
- **Glow orbs** (`GlowOrbs.tsx`, `.glow-orb` / `orb-drift-*` in globals.css):
  7 soft orbs of brand orange drift slowly behind every page, fixed to the
  screen, on a `#fffaf4` cream ground (also `html`'s background).
  - **Tones:** brand orange `#FC890C`, peach `#FFB566`, amber `#E8730A` and
    apricot `#FFD3A1`.
  - **Golden-ratio composition:** sizes step by φ (60 → 37 → 23 → 14vmax),
    and centers sit on the golden-section lines (38.2% / 61.8%, then
    23.6% / 85.4%), following a golden spiral from the large faint orb right
    of center down into the corners.
  - **Opacity:** the large orbs peak at 0.12–0.3, so the middle of the page,
    where content lives, stays cream. Two small brand-orange accents are
    brighter (0.5–0.55) and sit in calm zones away from text: the far right
    gutter (94%, 38.2%) and the bottom-left corner (4%, 92%).
  - **Softness:** comes from each orb's radial gradient fading to
    transparent, not from `filter: blur()`. The orbs only move by
    `transform`, so they composite on the GPU instead of re-blurring the
    screen every frame.
  - **Motion, flowing:** each orb has its own drift path, 28–44s per leg,
    `alternate`, kept within about ±8vmax so the composition holds, plus a
    slower uneven stretch (`orb-breathe`, the individual `scale` property,
    ~0.47× the drift period) like a drop of liquid. Negative delays keep
    them out of sync. (It was 75–120s per leg, too slow to notice.)
  - **Scroll sway** (`OrbScroll.tsx`): as the page scrolls, each orb sways
    a little on a slow wave of the eased scroll position, set through the
    individual `translate` property. It's bounded (at most ~40px, for the
    small near orbs; ~10px for the largest), so it never drifts away
    however long the page. It glides on briefly after the scroll stops.
    Off under reduced motion.
  - It replaced the floral-linen background video (and its `--bg-veil`
    white layer). The page no longer downloads ~2.6–3.8 MB of video.
- **The Line** (`HeroLine.tsx`, `lib/line.ts`): the site's one motion motif,
  a brand-orange line drawn by a **shooting star**: a glowing head (soft
  glow, four fine rays, a bright core) with a tail that tapers and fades out
  behind it. It turns chaos into a smooth path. Every motion on the site
  follows it; don't add a second visual language.
  - *Rule: nothing exists ahead of the star.* The line only appears where
    the star has been. No faint guide track, no pre-drawn tangle.
  - *Hero (lg+, right column):* the second half of the hero's story (see
    Homepage entrance sequence), driven by its events. `line:plan`: a goal
    ring fades in at the top right and a faint dashed route (the plan)
    draws itself to it. `line:metrics`: hollow checkpoints appear along the
    route. `line:handoff`: the star travels the route (4.2s,
    `easeInOutSine`), filling each checkpoint as it passes. Partway along,
    the real path dips off the dashed plan and back onto it: a visible
    course correction. On arrival the goal fills and pulses, and the star
    rests in it.
  - *It swells as it travels:* every width is scaled from 55% as it sets
    off to 100% as it arrives. The tail is up to ~5.5 units wide at the
    head. It leaves a line 2.8 units wide at 60% opacity, which fades in
    over 170 units from its start.
  - *Afterwards:* the resting star twinkles gently, and every 9s a softer
    star runs down the river and brightens it on arrival.
  - *Below lg:* `variant="strip"`, a slim version under the lead, telling
    the short version: the star slithers through two loops (they fade out
    behind its tail) into a calm wave. It starts from rest as the
    signature finishes, with the headline.
  - *Mechanics:* it's drawn on a canvas, because the tail is a gradient
    along a curve, which SVG strokes can't do. The curve (Catmull-Rom
    through anchors) is sampled every 1.5 units, so the star moves at a
    steady speed, and the tail is many tiny segments, each brighter and
    wider than the last. The loop only runs while the canvas is on screen.
    Earlier versions (a morphing line, an aurora, rolling blobs) read as
    amateurish or messy.
- **Case-study menu star** (`case-study/TableOfContents.tsx`, `.toc-node`):
  the Line on case studies lives in the "On this page" menu (lg+). It
  replaced both the menu's per-link left bars and a separate river line in
  the content gutter, which together were too much.
  - One thin orange line runs down the links' left edge, drawn by a star
    that glides through the menu as you read. Between two links it sits in
    proportion to how far you are between those two sections, so it moves
    continuously with the page.
  - Nothing ahead of the star: each link's dot grows in (opacity and scale,
    400ms) as the star reaches it. The line fades in from just above the
    first link, and a 64px tail fades out behind the star.
  - It follows on a critically damped spring (settles in ~250ms, no
    overshoot) and glides in from the top on page load.
  - The current section is read from the scroll position every frame: the
    last section whose top has passed 35% down the viewport, or the last
    one at the very bottom of the page. So the highlighted link changes
    exactly when a section arrives. An IntersectionObserver band lagged on
    tall sections such as the screenshot gallery.
  - Mobile uses the collapsed "Navigate to..." menu (no star), with the same
    current section. Reduced motion: the star sits exactly at the reading
    position, with no glide.
- **Liquid tabs** (`useLiquidIndicator.ts`): every tab-like control's
  selection marker is one shared shape that flows to the new tab like
  liquid reaching out and joining another drop, instead of jumping. Used by
  the process "What kind of project?" tabs (orange underline) and the
  homepage question tabs (the dark selected fill). (The case-study menu
  uses the star instead, see above.)
  - The leading edge reaches first (420ms, slight overshoot), the trailing
    edge lets go 110ms later (480ms), so it stretches across the gap. It
    thins mid-move (cross-axis squeeze, 600ms) and settles with a soft
    bulge. The edge timings swap with the direction of travel.
  - Text colour on the dark fill waits ~120ms, so it turns white as the
    fill arrives.
  - It keeps a static selected style until it has placed itself (no flash
    before hydration, still a visible selection without JS). Resizes
    mid-flow don't cut the flow short. Under reduced motion it just moves.
- **Ripple entrances** (`[data-ripple]`, set in `Reveal.tsx`): inside a
  revealing section, cards and logos rise in one after another, 70ms apart,
  left → right, so a row rolls in like a gentle wave.
- **Briefing motion changes:** describe them with this template, so they
  can land right the first time, and ask for a frame strip or recording
  before merging (motion can't be judged from stills).
  1. Feeling, in three words (e.g. calm, effortless, precise).
  2. Story beats in order, with rough timing, and what happens after.
  3. Must not happen (e.g. no line before the star; nothing crosses text).
  4. Reference: what to copy from it, and what to ignore.
  5. Look: colour, thickness, glow, head size; brand constraints.
  6. Where: desktop, mobile (same or simpler?), reduced motion.
  7. Done when: how you'll judge it (e.g. "the star never jumps").
- **Reduced motion:** the global reduced-motion rule collapses the
  animations, so the orbs rest at their starting positions as a still glow,
  the Line is drawn once as its settled river with the star at rest, and the
  case-study river is drawn in full with every node lit.
- **Glass cards** (`.glass`): a light, translucent cream fill (62%, so cards
  read clearly lighter than the background), backdrop blur, a 1px `white/75` edge with an inset top highlight, and the frame shadow. Inner
  panes inside a glass card use plain `bg-cream/NN` tints, never a nested
  `.glass`. Without `backdrop-filter` support, the fill falls back to 90%
  cream. Add `.glass-clear` for a see-through variant.
- **Flat glass buttons and pills:** one flat translucent fill, a 12px
  backdrop blur and the shared 1px light edge (`--glass-edge`,
  `rgb(255 255 255 / .85)`, the same edge the cards use), so cards, pills and
  buttons read as one family. There's no gradient, sheen or inset shadow: an
  earlier glossy version read as 2000s 3D. Interactive ones rise 1px on
  hover/focus and their fill firms up.
  - `.glass-pill`: static tags and labels (case-study category and skill
    tags, the Process timeline pill).
  - `.glass-button`: the light, interactive version ("See the work", the
    header's LinkedIn/GitHub icons, the mobile menu's pills and the menu
    toggle).
  - `.glass-button-ink`: flat ink at 92% with a faint `white/12` edge, for
    primary actions (hero "Get in touch", header Contact, the About CTA)
    and Back to top.
- **Case-study thumbnails** (`/case/*-card.png`): the mockup compositions
  with their old flat `#EEE` backdrop made transparent and trimmed. Only the
  backdrop connected to the image edge was removed, and drop shadows became
  semi-transparent, so the glass card shows through around the UI.
- **Case-study hero stack** (`SneakPeekHero`): each card takes its
  screenshot's own aspect ratio and shows it uncropped, with gentle tilts.
- **Header** (`.glass-bar`): `fixed`, with an in-flow spacer of its full
  height, so resizing it never moves the page content. The row height and the
  logo mark interpolate continuously over the first 160px of scroll by
  `--shrink` (a smoothstep-eased 0 → 1), not as a two-state toggle:
  - row: 96 → 64px below `sm`, 116 → 72px from `sm`, 124 → 72px from `xl`
    (`--hdr-full`, `--hdr-compact`)
  - mark: 52 → 40px from `sm`, 60 → 40px from `xl` (`--mark-full`,
    `--mark-compact`); below `sm` it stays at its 32px floor

  The header mark is smaller than the footer's, with more air above and
  below. On narrow screens the logo is the part that gives way: the link is
  `min-w-0` and the name and role lines truncate with "…", so Android text
  scaling or display zoom (common on Samsung phones) can't push the menu
  button off-screen. It stays visible with 150% text and at 280px. `html` has `scroll-padding-top: 96px` so anchor jumps clear the
  header. The sticky TOC sits at `top-28` for the same reason.
- **Contact block:** a `.glass` card (`rounded-card`, `px-pane-pad
  py-contact-y`), no longer a full-bleed orange band, which read as a
  different site next to the glass. Orange stays as an accent: the
  heading's last word ("better?", in `accent-hero`, large bold) and the
  email/LinkedIn underlines.
- **Footer** (`.glass-footer`, compact: a 40px mark from `sm`, `py-6`):
  full-width frost like the header, but a
  warm taupe tint (`rgb(214 198 180 / .28)`, 4px blur) with the shared light
  top edge. It's a shade deeper than the header, so the page ends on its own
  band, but still see-through: at 60% with a 20px blur it read as a solid slab. Its meta line is `text-body`,
  since `footer-meta` falls under AA on the deeper tint.
- **Liquid hover** (`LiquidHover.tsx`): only the hero line (7px) and the hero
  photo (4px) ripple faintly while hovered, like they're seen through
  slow-moving water. An SVG filter displaces them by smoothed, slowly flowing
  noise (one octave, low frequency, a 12s cycle), with a 0.6px blur after to
  anti-alias the warped edges. Strength eases in over 900ms and out over
  1100ms. It's kept deliberately subtle and off the client logos: at 20px,
  with a fast flow and on every logo, it made the page feel busy. The
  filter is only applied while active, and it's off for reduced motion.
- **Icons** (`icons.tsx`): 16px line icons, 1.6px stroke, `currentColor`,
  `aria-hidden`.
  - Buttons end in a right arrow that nudges 2px on hover/focus.
  - Nav links lead with a themed icon (grid = case studies, person = About,
    connected steps = My Process). On the desktop nav these show from `xl`
    only; at `lg` they wrapped the one-line nav.
  - "Back to work" leads with a left arrow.
- Screenshot frames and the lightbox stay solid.

---

## 2. Typography

### Families

```
Headings, labels & UI:  Quicksand (500, 600, 700) — Google Fonts, via next/font
Reading text:           Nunito (400, 600, 700, 800) — Google Fonts, via next/font
Fallbacks:              Helvetica, Arial, sans-serif
```

> **Changed with the home page redesign (Figma "Berit.A – Portfolio 2026").** The site used
> Manrope + IBM Plex Mono; it now uses Quicksand (headings, labels, UI) and Nunito (text).
> The old "mono label" style is now Quicksand Bold, uppercase, 0.08em tracking
> (`.font-mono-label` / `text-mono-label`; the class names are kept). Quicksand tops out at 700,
> so the 800-weight rows below render at 700.

### Type scale (fluid, identical on every page)

| Role | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| Hero H1 | `clamp(40px, 6.2vw, 84px)` | 800 | 1.02 | -0.03em |
| Contact H2 | `clamp(34px, 5vw, 76px)` | 800 | 1.02 | -0.03em |
| Section H2 | `clamp(30px, 3.6vw, 52px)` | 800 | 1.05 | -0.025em |
| Card / pane H3 | `clamp(22px, 2.3vw, 32px)` | 800 | 1.1 | -0.02em |
| Sub-heading H4 | `clamp(19px, 1.7vw, 24px)` | 700 | 1.2 | -0.015em |
| Step numeral | `clamp(30px, 3vw, 42px)` | 800 | 1 | -0.03em |
| Lead paragraph | `clamp(16px, 1.35vw, 19px)` | 400 | 1.55–1.6 | — |
| Body | `clamp(15px, 1.15vw, 17px)` | 400 | 1.6 | — |
| Body emphasis | `clamp(15px, 1.2vw, 17px)` | 600–700 | 1.4 | — |
| Small body | `clamp(14px, 1.1vw, 16px)` | 400 | 1.6 | — |
| Closing banner | `clamp(16px, 1.4vw, 20px)` | 700 | 1.45 | — |
| Nav link | `15px` | 600 (700 in the contact block's closing links) | — | 0.01em |
| Mono label (section) | `11px` | 400 | — | 0.14em, uppercase |
| Mono label (emphasis) | `12px` | 500 | — | 0.14em, uppercase |
| Pill / button label | `13–15px` | 600 | — | 0.01–0.06em |
| Footer meta | `13px` | 400 | — | — |

### Rules
- `text-wrap: pretty` on every heading and paragraph.
- `white-space: nowrap` on all nav items, buttons, pills and captions — except
  the sticky TOC's items, which wrap (see Sticky TOC below).
- Never break words mid-character; no hyphenation.
- Body copy `max-width: 30–36em` — except case-study page body text
  (hero intro, impact intro, text sections, challenges), which reads at a
  fixed `800px`: that layout has a sticky TOC eating into the gutter, so
  the content column has more width to spare than the homepage's simpler
  stacked sections do.
- Mono is used only for labels, eyebrows, captions and numbering — never for body copy.

### Section numbering
**Homepage sections carry a numbered mono eyebrow** in the pattern
`NN / lowercase label`, running in document order with no gaps:

| | |
|---|---|
| `01 / experience with well-known organisations` | ClientLogos |
| `02 / your next move` | MindTabs |
| `03 / selected case studies` | CaseStudyCards |
| `04 / about` | AboutSection |
| `05 / my process` | ProcessTimeline (nested inside About, but a section in its own right — it has its own `<h2>`, its own `id`, and a nav link pointing at it) |

The numbers are a running order for the page, so **adding or reordering a
homepage section means renumbering the ones after it.** Only top-level section
eyebrows are numbered — labels on cards, rows and controls inside a section
(e.g. ProcessTimeline's "What kind of project?") stay unnumbered.

One exception on the number's accessibility: ClientLogos' eyebrow is a real
`<h2>` doing double duty as that section's accessible name via
`aria-labelledby`, so its number is wrapped in `aria-hidden` — "01 slash
Experience with…" is a worse accessible name than the sentence alone. Every
other numbered eyebrow is a plain `<p>` sitting beside its own `<h2>`, so the
number is free to be read there.

**Case-study sections are not numbered. They keep their eyebrow, but it says
something the heading doesn't** — a short kicker naming what the section is
*for*:

| Eyebrow | Heading |
|---|---|
| `The brief` | Starting Point |
| `Selected screens` | *(`<h2>` is `sr-only`)* |
| `Results` | The Impact |
| `Background` | How it started |
| `The hard parts` | Challenges & Problem-Solving |
| `In hindsight` | What I would do differently |
| `Keep reading` | Other case studies |

Each of these was previously set to its own section's title, so the page read
"WHAT I WOULD DO DIFFERENTLY / What I would do differently" — a line of
vertical space that told the reader nothing. **The rule is that an eyebrow has
to earn its line: never a second printing of the heading.** That applies to
`AccordionSection`'s `label` prop too, which is what fed three of these.
The hero's "Case study" kicker and ScreenshotGallery's "Selected screens" /
"Desktop and mobile, one platform" pair already followed the rule and are
unchanged.

Emphasized variants (inside tab panes) are **Ink** at 12px/500 — matching the
Mono label (emphasis) row above — preceded by a 24×2px accent rule.

---

## 3. Spacing

One scale. Every padding, margin and gap is one of these values:

```
8 · 16 · 24 · 32 · 48        (everyday spacing)
4                            (fine icon-to-label nudges only)
64 · 96                      (large section spacing only)
```

In Tailwind units: `1, 2, 4, 6, 8, 12, 16, 24`. Nothing else: no 12px
(`-3`), 20px (`-5`), 40px (`-10`) or 56/72/88/120px. Fluid values
(`clamp()`) run between two values on the scale, at both ends. Pill buttons
that sit beside 44px icon buttons take a fixed `h-11` (44px, the touch
target) with `px-6`, rather than 12px vertical padding.

Not spacing, so not on the scale: centring offsets equal to half an
element's size (`-ml-[22px]` on a 44px ring), optical nudges of an icon
inside its disc, and word spacing in `em`.

### Standard values

| Purpose | Value |
|---|---|
| Page gutter | `clamp(24px, 5vw, 64px)` |
| Section rhythm (between sections) | `clamp(64px, 9vw, 96px)` |
| Card padding | `clamp(24px, 2.6vw, 32px)` |
| Pane padding (large) | `clamp(24px, 3vw, 32px)` |
| Card footer padding | `clamp(16px, 2vw, 24px) clamp(24px, 2.6vw, 32px)` |
| Grid gap (cards) | `clamp(16px, 2vw, 32px)` |
| Grid gap (columns) | `clamp(24px, 4vw, 64px)` |
| Stack gap (in-card) | `16px` |
| Stack gap (label → value) | `8px` |
| Header page-link gap | `clamp(24px, 2.2vw, 32px)` |
| Icon → label (nav links, buttons) | `8px` |
| Contact block padding | `clamp(48px, 7vw, 96px) clamp(24px, 5vw, 64px)` |

### Section rhythm is uniform — every break, no exceptions
Every top-level section on the homepage carries `mt-rhythm`, so all five
section breaks measure identically at a given width (verified 64px at
360/390/414, 92px at 1024, 96px at 1440). `ClientLogos` was the one
offender: it opened with `border-t` + `pt-8` and no top margin, seating its
divider rule flush against the hero — a 0px break where every other section
got the full rhythm. It now takes `mt-rhythm` as well, with `pt-8` kept as
internal space between the rule and its heading.

> **Measuring this correctly:** `Reveal`-wrapped sections start at
> `translateY(28px) scale(0.97)` and only settle once their
> IntersectionObserver fires. Screenshotting or measuring before a section
> has actually been scrolled into view reports its *pre-reveal* box, which
> reads as a phantom 50–80px of extra spacing that grows the further down
> the page you look. Scroll the full page (re-reading `scrollHeight` as you
> go, since it grows as wrappers pop back to full size), then assert
> `getComputedStyle(wrapper).transform === "none"` on every wrapper before
> trusting any vertical measurement.

### Exception
- **Minimum touch target: 44px.** Icon-only interactive controls (e.g. the mobile
  nav toggle) size to 44×44px regardless of the 8px scale — this is the WCAG 2.5.5
  / platform-standard minimum tap target, not a spacing value.

---

## 4. Radii & elevation

| Token | Value | Use |
|---|---|---|
| Pill | `999px` | Buttons, tags, LinkedIn/GitHub pills |
| Card | `20px` | Cards, step cards, quote blocks |
| Frame | `14px` | Screenshot frames |
| Small | `10–12px` | Lightbox chrome, small blocks |
| Image inner | `6px` | Image inside a frame |

| Shadow | Value | Use |
|---|---|---|
| Frame default | `0 8px 22px rgba(34, 34, 34, 0.06)` | Screenshot frames |
| Frame accent | `0 16px 34px rgba(34, 34, 34, 0.16)` | One "clickable example" frame per gallery |
| Lightbox | `0 12px 30px rgba(34, 34, 34, 0.22)` | Expanded image |

Borders are always `1px solid` — `#eeece7` (light) or `#e2ded6` (medium).

---

## 5. Components

### Button — primary (filled)
```
background: #222222; color: #ffffff;
font-size: 15px; font-weight: 600; letter-spacing: 0.01em;
border-radius: 999px; padding: 16px 32px;   /* nav variant: 12px 24px */
white-space: nowrap;
```

### Button — secondary (outlined)
```
border: 1px solid #e2ded6; color: #222222;
font-size: 15px; font-weight: 600;
border-radius: 999px; padding: 16px 32px;
white-space: nowrap;
```

### Pill — tertiary (LinkedIn, GitHub)
```
font-family: 'IBM Plex Mono', monospace;
font-size: 12px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase;
color: #4a4a4a; /* surface: .glass-button (liquid glass), not an outline */
border-radius: 999px; padding: 12px 20px;
white-space: nowrap;
gap: 6px; /* between the brand mark and the label */
```
Matches the primary button's height. LinkedIn then GitHub sit 8px apart, then 8px
from the Contact button, separated from the page links by a `1px × 20px` `#e2ded6`
divider. Each pill carries its brand's icon (14×14px, `fill: currentColor` so it
tracks the pill's text color through hover/focus) before the label — purely
reinforcing, since the label text already says where the link goes, so the icon
itself is `aria-hidden`.

### Text link — accent underline
```
font-size: 15px; font-weight: 600; color: #222222;
border-bottom: 1px solid #FC890C; padding-bottom: 8px;
align-self: flex-start; white-space: nowrap;
```
Used for "Explore the case", "See the project behind the answer", "Get to know me on LinkedIn".

### Card (content / step / case study)
```
background: #f5f3ee; border-radius: 20px; overflow: hidden;
display: flex; flex-direction: column;      /* stretch in a grid row */
```
- Body: `padding: clamp(24px, 2.6vw, 32px)`, `gap: 16px`
- Optional footer: `margin-top: auto; border-top: 1px solid #e2ded6;`
  with a mono `Outcome` label + bold value
- Case-study cards: the image sits flush at the top with **no gap** — image and text
  form one seamless card (image `border-radius: 0`, card clips it via `overflow: hidden`)
- Cards in the same grid row are always equal height (`align-items: stretch`)
- **Industry pill:** a small solid pill (`bg-ink`, white mono label, with a
  1px white/70 ring and a soft shadow so its edge stays crisp where it
  overlaps a dark screenshot header) sits absolute top-left of every
  case-study thumbnail, naming the industry the project was for in one to
  three words: Industrial, Higher education, Public education,
  Environmental research. It's the `industry` field on the case study
  (required; not the same as `categoryTag`, which names the kind of product
  on the detail page), and is shared by the homepage grid and the "Other
  case studies" cross-links via one `CaseStudyThumbnail` component so the
  two don't drift. There is no "Customer project" tag: every study is
  client work, so it would say nothing.
- **In-progress case study (no screenshot yet):** the thumbnail area can
  render a dashed-border placeholder box (`border: 1px dashed` rule-strong,
  inset ~16px from the image edges) with a centered mono label (e.g.
  "Currently in process") instead of an `<Image>`, set by `placeholderLabel`
  (none uses it right now). A case study can also carry a `liveUrl`; when
  set, the hero renders a "Visit live project ↗" secondary-pill link
  (`target="_blank" rel="noopener noreferrer"`) under the description,
  whether or not the case study has full content yet.
- **Homepage case studies: one row each, under each other.** Each study is
  one glass card laid out as a row: the thumbnail on the left (a third of the
  row from `lg`, 40% at `md`) and the text beside it, vertically centered:
  the mono label, the headline, the description and the link. Below `md` the
  thumbnail sits above the text. The thumbnail keeps its own `aspect-[16/13]`
  proportions rather than stretching to the text's height. The mono label
  carries the engagement's project count after the years, from the
  `projectCount` field ("INDUSTRIAL DATA TOOLS · 2020–2023 · 2 PROJECTS";
  "1 PROJECT" when exactly "1"; "5+" when it was five or more); the count
  never splits across lines. Previously the four sat 4 across from 1280px;
  the stacked rows give the screenshots room to be read.
- **Isolated last card in "Other case studies"** (`OtherCaseStudies`, the
  row at the bottom of a case-study page; each page shows the other three).
  The last card can end up alone in its row, so it is handled where it
  happens: at `sm:` (2 columns) an odd count leaves it beside nothing, so it
  spans both columns and goes horizontal, thumbnail on the left at 40% and
  text centered on the right, back to a normal third-width card at `lg:`
  (3 columns, one row). At `lg:` a count that leaves one over (4 others)
  spans all three columns, horizontal. The thumbnail's `aspect-[16/13]` box
  is relative to its own, narrower width, so it keeps normal proportions
  instead of stretching. Computed per-render from the actual array length,
  not hardcoded, so it stays correct as case studies are added.

### Tabs (homepage "your next move")
- Single joined block, `border-radius: 20px; overflow: hidden`, no gap between column
  and pane
- Tab column: inactive `#f0eee9`, **active `#222222`** with `#ffffff` text
- Tabs stretch to fill the block height equally
- Every question row reserves `min-height: 2.75em` on its own text (em-based,
  so it scales with the row's fluid `clamp()` font-size) regardless of that
  question's actual length — rows read as a uniform list instead of hugging
  each question's own line count, so nothing reflows as the selection moves
  between a one-line and a two-line question
- Pane background matches the tab column tone so the two read as one surface
- React state (`useState`), not CSS-only — selecting a question re-renders the
  shared pane's content directly, no page reload
- Pane content fades in on every selection via `.panel-fade-item` (340ms,
  opacity only — see "Detail-panel cross-fade" below), keyed to the active
  question so React remounts the node and the animation restarts each click
- **Below `md`, this becomes an accordion instead** — two separate markup
  blocks (desktop tablist+pane hidden, mobile accordion shown), not one
  responsive layout. Each question is its own disclosure button (`4px` left
  border, same active-state ink/white treatment as the desktop tab column);
  its answer — same body/highlight/link content as the desktop pane —
  renders directly below that question when expanded, not in a shared panel
  after the full list. `aria-expanded` + `aria-controls` on the
  button, `role="region"` on the panel, panel conditionally rendered (not the
  `hidden` attribute) — each expand is a genuine mount, so the same
  `.panel-fade-item` fade applies with no extra key needed.
- **One open at a time, and all four start closed.** The first answer used to
  be open by default, mirroring the desktop panel, which always has an active
  answer — but the two are not the same situation. On desktop the answer sits
  *beside* the list, so an open one costs nothing; on mobile it pushes the
  other three questions down past the fold. Closed by default keeps all four
  readable at once (verified: the whole block is 296px and every question is
  on screen at 360/390/414), which is the point of a section built around the
  questions themselves.
- **The open answer's surface is white, not `panel`, and it carries a
  hairline.** The collapsed question rows are `panel-alt` (#f0eee9) and the
  panel was `panel` (#f5f3ee) — 1.046:1 against each other, which read as one
  flat surface, so an open answer didn't separate from the questions stacked
  under it. White is the lightest surface in the palette and takes that to
  1.159:1 (3.5× the contrast step), with the open question's own `ink` header
  framing the answer from the top.
  White alone wasn't enough, though: the panel runs flush to its container's
  edges, so its sides met the *page's* white background and the block
  dissolved there. It takes `border-x border-b border-rule-strong` —
  `rule-strong` (#e2ded6) rather than the usual `rule` (#eeece7) because this
  border's whole job is separating white from white, where `rule` manages only
  1.09:1 against it and `rule-strong` 1.17:1. No top border (the `ink` header
  states that edge); the bottom one stays even though it lands against the
  container's `divide-y` for every panel but the last — the two stack to 2px
  of near-identical grey and read as one separator. The last panel has no
  `divide-y` beneath it, its bottom *being* the container's bottom edge, so
  without that border it would dissolve the way the sides did.
  **General rule this is an instance of: a white surface needs a border
  wherever it can end up adjacent to the page background, which is also
  white.** All of this is mobile only; the desktop pane stays `panel`, where
  it sits beside a `panel-alt` tab column rather than above more rows.

### Detail-panel cross-fade (`.panel-fade-item`)
For a detail panel whose content swaps in place on click (MindTabs' answer
pane, WorkingWithMe's expanding rows) rather than appearing once on page load:
```
opacity: 0; animation: panel-fade 340ms cubic-bezier(0.4, 0, 0.2, 1) forwards;  /* opacity only, no translateY */
```
Lighter than `.fade-up-item` (700ms, fades *and* rises) by design — that
class is a once-per-page entrance; this one re-fires on every click, so it's
tuned as an unhurried, relaxed settle (a smooth ease-in-out curve) rather
than a repeated flourish or an instant snap.
Requires the panel to remount per selection (`key={activeIndex}` on desktop;
the mobile accordion's conditional rendering already remounts it) — a prop
change on a persisted DOM node won't restart a CSS animation.

### About Me (About section, "About Me")
Two cards side by side (`md:grid-cols-2`, `items-stretch`), replacing the
section's earlier one-paragraph intro entirely (`AboutMe.tsx`, rendered
before `ProcessTimeline`):
- **Left, bio card** (`bg-panel`): photo (reuses the Hero's `/photo.png`,
  already carrying its own hand-drawn orange-ring treatment — no separate
  "placeholder" asset), an italic greeting line (plain `Manrope` italic, not
  a second typeface — a whole extra web font for one line of copy wasn't
  worth it), three body paragraphs, then a `Connect on LinkedIn` pill button
  in the site's primary filled-pill style (`bg-ink`/`hover:bg-ink-alt`,
  matching Hero's primary CTA and Header's "Contact" button), and finally a
  **Spotify playlist embed** under a "MUSIC I KEEP LISTENING TO" mono eyebrow.
  The paragraphs above it are the professional story; this closes the column
  with a bit of personality, and the eyebrow keeps it reading as a caption on
  the card rather than a section of its own.
  - The iframe carries a real `title` — without one a screen reader announces
    nothing but "frame" (WCAG 4.1.2) — plus `loading="lazy"`, since it sits
    well below the fold and there's no reason for Spotify's player to be on
    the critical path. `rounded-chrome` (12px) and `border-0` rather than the
    deprecated `frameborder` attribute from the copied snippet.
  - The share-tracking `si` parameter that Spotify's copy-embed adds is
    dropped: it identifies the share event that produced the snippet, and the
    player works without it.
  - **Not verifiable in this sandbox.** The agent proxy denies CONNECT to
    non-allowlisted hosts, so `open.spotify.com` returns
    `ERR_TUNNEL_CONNECTION_FAILED` and the slot renders as Chromium's broken-
    frame placeholder locally. The markup, sizing and layout are verified; the
    player itself has to be confirmed on a deployed build.
- **Right, "Working with me" card** (`bg-white border border-rule` — a subtle
  white-vs-cream distinction from the left card, not the dark/light contrast
  of the reference layout this was built from; DESIGN-SYSTEM.md's "existing
  light theme" always wins over a visual reference's own color choices).
  Five rows (`bg-panel` chips, icon badge + statement + a grey hint label in
  the standard mono eyebrow style — `font-mono-label text-mono-label
  uppercase text-muted`, matching "03 / ABOUT"; it replaced a "⌄" chevron,
  which said less about what the interaction actually is), each
  revealing a short explanation:
  - **The hint names the gesture that actually works**: "hover for more" on a
    mouse, **"press for more" on touch**, read off the very same
    `hoverCapable` flag that decides which gesture opens the row, so the two
    can't drift apart. Telling a phone to "hover" asks for something the
    device cannot do.
  - **The hint stacks under the statement below `xl:`**, sitting beside it
    only from `xl:` up. Its ~130px of nowrap mono is a large share of a
    narrow card: side by side it left the statement about 85px in the
    one-column mobile card, wrapping "I'll make the coffee and bring the
    snacks." to roughly one word per line, and it also overflowed the card's
    right edge (fixed with `min-w-0` on the text column, without which a flex
    child refuses to shrink below its content width). `xl` and not `lg`:
    from `md` the About grid makes this a half-width column, so at 1024 a
    side-by-side hint left the statement just 173px — *narrower* than the
    224px it gets stacked on a 414px phone. Measured statement widths beside:
    173px @1024, 290px @1280, 346px @1440; stacked: 200px @390, 405px @1279.
  - Desktop (an actual mouse): reveals on **hover**, detected via
    `(hover: hover) and (pointer: fine)` — not a viewport-width guess.
    Touch devices reveal on **tap** instead (tap again to collapse).
  - Every row is a real `<button>`; clicking/Enter/Space **pins** it open
    (persists after blur/mouse-leave) — the same mechanism drives both the
    mouse-hover preview and the keyboard/touch toggle, just OR'd together
    (`pinned || (hoverCapable && hovered)`), rather than two separate code
    paths.
  - **Hover state is local to each row**, not lifted to a shared parent
    index. Hovering row N must never programmatically force row N-1 to
    close — only that row's own real mouseenter/mouseleave should. (Lifting
    it to a single shared index was tried and reverted: closing the
    previous row on every new hover caused *that row's own collapse* to
    still be resizing page content for another ~150-300ms right as the
    cursor arrived at the new row, occasionally shifting the new row's
    hoverable area out from under an otherwise-stationary pointer —
    confirmed with Playwright, not just theoretical.)
  - **The reveal sits directly on top of its own row** (`absolute inset-0`,
    the exact footprint of the row's button), not in the space above or
    below it: hovering/focusing/pinning a row cross-fades its icon +
    statement out and a white detail card in, with a slow, soft transition
    — a blur filter was tried here first and read as fussy/distracting
    rather than calm, so it's gone. Because the detail card never leaves
    its own row's box, it can never encroach on a neighboring row, so every
    row (including the last) behaves identically — no "last row has
    nowhere to open into" special case the way an adjacent-space reveal
    would need. Each row has a `min-h-[124px]` floor so the longer detail
    sentences have room to wrap without the box needing to resize on hover
    (resizing on hover was the thing that caused real, Playwright-confirmed
    hover loss on adjacent rows in an earlier version of this component —
    see the note above).
  - **Only the overlay scales in (`scale-[0.98] -> scale-100`); the button
    itself only fades (`opacity` alone, no transform).** Scaling the button
    too was tried first and broke hover almost immediately — confirmed by
    sampling `aria-expanded` every 50ms after a synthetic hover, it flips
    back to `false` at ~100ms and stays there. Shrinking the very element
    whose `onMouseLeave` drives the hover state shrinks its own
    hit-tested area out from under a perfectly stationary cursor, firing
    that `onMouseLeave` before the transition even finishes — a
    self-inflicted version of the exact "element moves out from under the
    cursor" bug class this component was already built to avoid (see the
    note above on lifted hover state). The overlay has no such risk since
    it's `pointer-events-none` (below), so it's free to scale.
  - The overlay is `pointer-events-none` in **every** state, not just while
    collapsed. It sits precisely on top of the button that controls it, so
    if it ever accepted pointer events, the instant it faded in the cursor
    would be "over" the overlay instead of the button beneath — firing that
    button's `mouseleave`, hiding the overlay, handing hover back to the
    button, re-firing `mouseenter`... a flicker loop. Passing every pointer
    event through to the button underneath avoids it outright.
  - Deliberately relaxed transition: `duration-500 ease-out` on both
    layers (slower than the site's usual `duration-150`/`duration-300`
    hover timings) — a soft, unhurried settle rather than a snap, applied
    via the "duration/easing live on whichever class list is active" CSS
    trick (no keyframes needed for a plain two-state toggle).

### What I do (About section, `WhatIDo`)
Four areas of work as a scannable grid, between the About Me cards and the
process timeline. **Part of About (04), not a section of its own** — no
eyebrow and no number, so the page sequence still reads 04 About → 05 My
process. An `<h3>` (`text-card-h3`), matching "Working with me"; the section's
own `<h2>` stays "About Me".

- Same `bg-panel rounded-card p-card-pad` card as the bio block directly above
  it, full width beneath the two-up About Me grid, so it reads as one more
  part of About rather than a new section.
- Inside the card the four groups carry no borders or cards of their own. Each
  is marked by a 24×2px `bg-accent` rule above its title — the same accent
  rule the type scale already uses to mark an emphasized label — and that plus
  the weight jump from `sub-h4` title (19–24px/700, ink) to `body-lg` copy
  (15–17px/400, body) is what makes the four areas pickable at a glance
  without reading the paragraphs. The rule is `aria-hidden`.
- `grid-cols-1 md:grid-cols-2`, the same breakpoint AboutMe uses, so the whole
  About section switches to one column at once instead of in stages.
- Row gap (`gap-y-8`) is deliberately wider than the column gap
  (`gap-x-grid-gap`): at two columns the vertical space is what separates the
  rows, and matching the two gaps made it read as a loose four-cell table
  rather than four distinct blocks.

### Process timeline (About section, "My process")
Imported from a Claude Design canvas component (`ProcessTimeline.tsx`) and
reimplemented as a real React component — the `.dc.html` export's own
template DSL only runs inside the Claude Design canvas. Replaces the earlier
static three-card "Find the right problem / Make possibilities tangible /
Help the work ship" list entirely (`ProcessSteps.tsx`, deleted). Sits inside
`<section id="about">`, right after the existing bio paragraph, as its own
nested `<section aria-labelledby="process-heading">` with its own eyebrow
("My process") + h2 — a second beat within the About section (identity, then
process), not a new top-level numbered section.
- **Tabs** — one per project type (0→1 Product, Rapid Prototype, Design
  System, Redesign), horizontal underline style: `3px` `accent` bottom
  border + bold ink text when active, `muted` text + transparent border
  otherwise. Real `role="tablist"`/`role="tab"` with roving tabindex,
  `←`/`→`/Home/End — the horizontal counterpart to the vertical
  `ArrowUp`/`ArrowDown` pattern the homepage tabs use.
- **One joined surface, not two cards** — the timeline and detail halves
  share a single outer `border border-rule-strong rounded-card
  overflow-hidden` (`grid-cols-[3fr_2fr]` at `lg`, detail narrower than the
  timeline), with a `border-l` (`border-t` when stacked below `lg`) as the
  only seam between them — same "single joined block, no gap" treatment as
  the homepage tabs (MindTabs' tablist+pane), just split into unequal
  widths instead of a fixed tablist column.
- **Typical timeline half** (`bg-panel`, `p-card-pad`) — a week ruler
  (`W1…Wn`) above stacked rows of stage blocks, each block's width/position
  computed as a percentage of the tab's total weeks. Blocks are packed
  left-to-right per row (each one's gap from the previous block's right
  edge becomes its own left margin) so they can never overlap. Six semantic
  category colors (Research/Design/Code/Testing/Systems/Ship) —
  content-intrinsic categorical coding, not part of the site's brand
  palette, kept as component-local constants. A legend row lists all six
  regardless of which appear in the active tab.
- **Detail half** (`bg-white`, `p-card-pad`) — clicking a stage block
  toggles it open (click again to close); switching tabs always resets it
  to the closed/prompt state. Prompt state: small hand-drawn accent
  squiggle icon + "Click a step to see how I work." Open state: a category
  tag pill (`rounded-pill`, that category's own fill/text color) above the
  stage name, "When I use this" + body copy, "I skip this when…" in a
  `border-l-4 border-accent` / `bg-soft` callout. Swapping between two already-open stages re-renders
  the same panel in place (no unmount/remount), so there's no flash — only
  a genuine prompt↔detail transition changes which branch renders.
- **Mobile**: the week ruler + stage rows scroll horizontally within the
  timeline card (legend stays outside the scroll region, always visible)
  rather than compress illegibly or overflow the page — the source export
  was only previewed at a fixed 1200px canvas width and didn't account for
  narrow viewports; this is linear time-ordered content that can't reflow
  the way a card grid can, so a contained horizontal scroll is the correct
  fix, not a design deviation.
- **No load-time animation of its own** — sits inside the homepage's
  existing per-section `<Reveal>` scroll-entrance (grows in once scrolled
  into view, same as every other homepage section) and has nothing that
  could compete with the hero's own logo/line/text load sequence, which
  is scoped to `Header.tsx`/`Hero.tsx` and finishes long before this
  below-the-fold section is ever visible.
- One reconciliation from the export: its focus-visible outline used accent
  orange; left as the site's global ink `:focus-visible` default instead,
  consistent with the WCAG 1.4.11 reasoning already documented for every
  other interactive element (`globals.css`).

### Screenshot frame — filmstrip gallery (case study pages)
```
background: #ffffff; border: 1px solid #eeece7; border-radius: 14px; padding: 8px;
box-shadow: 0 8px 22px rgba(34, 34, 34, 0.06);
img { border-radius: 6px; display: block; }
```
Single-row "filmstrip": every thumbnail is a uniform **210px tall**, width follows
each image's own aspect ratio (desktop shots read wider, mobile shots narrower) —
not the two-tier desktop/mobile CSS Grid an earlier draft of this doc described.
- `flex-wrap: wrap` — never horizontal-scroll; thumbnails wrap onto the next row on
  narrow viewports
- Hover/focus: shadow steps up to Frame accent (see Radii & elevation)
- Caption: mono 11px `#6b6660`, uppercase, nowrap, sits below the frame
- Clicking a thumbnail opens the Lightbox (below) — real click-to-expand
  functionality, not a static mockup affordance

### Lightbox (case study images)
Real interactive component (not the design files' CSS-only `:target` version):
- Backdrop `rgba(34, 34, 34, 0.8)`, `position: fixed; inset: 0`
- Header bar `#222222`, `border-radius: 12px` (within the general Small radius
  range, 10–12px), `padding: 12px 16px`; shows the caption, an image counter
  (`· N/M`) when there's more than one image, Previous/Next pill buttons, and a
  Close pill button
- Cursor `zoom-in` on the thumbnail, `zoom-out` on the backdrop
- Click-to-zoom on the expanded image itself: opens at 60% of its actual
  (natural) pixel size — cursor `zoom-in` — click (or Enter/Space, it's a
  real button) to jump to 100% true size — cursor `zoom-out` — click again
  to return to 60%. Resets to 60% every time a new image opens or Previous/
  Next changes the image. The image sits in its own scrollable region below
  the header bar, so a 100%-size image taller or wider than the viewport
  scrolls inside that region while the header (caption, Previous/Next,
  Close) stays fixed in place.
- Keyboard: `Escape` closes, `←`/`→` navigate between images, `Tab` is trapped
  inside the dialog (now including the zoom toggle, on viewports where it
  exists). Focus moves to Close on open and returns to the thumbnail that
  opened it on close.
- Expanded image: `border-radius: 12px`, `box-shadow` = Lightbox shadow (see Radii & elevation above)
- **Click-to-zoom is desktop-only** (`≥768px`, checked via `matchMedia`).
  This used to be described as "the same breakpoint the header's mobile nav
  uses"; it no longer is — the header's desktop nav moved to 1024px, and
  these two thresholds are answering different questions (is there room for a
  nav row, vs. is there pixel detail worth zooming into). Below that, there's no toggle at
  all: the expanded image just renders at one fit-to-width size
  (`width: 100%; height: auto`, no `zoom-in`/`zoom-out` cursor, no button
  wrapper) — a tap-to-zoom toggle only fights with pinch-zoom/scroll on a
  touch viewport, and there's no pixel-detail gain from jumping to 100% on a
  small screen the way there is on desktop.
- **Navigation below `sm:` is swipe, not buttons.** The Previous/Next pills
  are `hidden sm:block`; on a phone, caption + counter + two arrows + Close
  could not share the header bar, and the overflow cut the Close button in
  half at 390px. Swiping the image region left/right steps the gallery
  instead, and a `‹ swipe to see more ›` hint sits under the image (mobile
  only, `aria-hidden` — the counter already conveys position to assistive
  tech, and keyboard/SR users navigate with `←`/`→`, which are unchanged).
  The header bar also drops to `gap-3` and the caption `truncate`s rather
  than `whitespace-nowrap`, so a long caption can never push Close off-screen
  again.
- Swipe implementation notes: **touch events, not pointer events** — they
  fire only for genuine touch input, so a desktop mouse-drag across the image
  can't be mistaken for a swipe. A gesture counts only if it travels ≥50px
  horizontally *and* further horizontally than vertically, so scrolling a
  tall screenshot never flips to the next image; a second finger (pinch-zoom)
  cancels the gesture outright. Verified: swipe left/right steps ±1, a
  vertical drag and a short tap both leave the image unchanged.

### Sticky TOC (case study pages)
- Two-column layout under the top header: TOC left (`280px`), content right
- `position: sticky; top: 32px` — **the sticky element's wrapper must not
  carry `self-start`/shrink-to-fit at the breakpoint where TOC and the
  main content share a grid row.** A sticky element's "stick range" is
  bounded by its own containing block; `self-start` shrinks that block to
  the nav's own short content height, so the nav stops sticking after a
  couple hundred pixels instead of for the whole page (found and fixed via
  Playwright: without this, the nav's on-screen position tracked scroll
  1:1 — not sticky at all — for all but the very top of the page). Let the
  wrapper use the grid's default `align-items: stretch` instead, so it
  matches the main content column's full height and the nav can travel the
  whole way down it, stopping naturally at the wrapper's own bottom edge —
  which is also how it stays clear of the footer (`<main>`, and therefore
  this grid, ends before `<Footer />` begins) without any extra scroll-math.
- `background: #ffffff`, `border: 1px solid #eeece7`, `border-radius: 20px`, `padding: 24px`
- Items: 15px/600, 16px gap. **Exception to the general nav `white-space: nowrap`
  rule** (§2): TOC labels wrap onto a second line instead of overflowing the
  column — some section headings (e.g. "Challenges & Problem-Solving") are too
  long to fit one line even at this width.
- **Active item:** Accent dark (`#A45B0B`) text + `font-weight: 700` + `4px` left
  border in `#FC890C` + a 6px accent dot before the label (both together, not
  either/or) + `border-radius: 0 16px 16px 0`
- Inactive items: `#4a4a4a`, `font-weight: 600`, flat `4px` `#eeece7` left border
  (an always-present track the active state highlights against)
- Real scroll-spy (IntersectionObserver) drives `activeId` — not the static
  single-example the design files show
- No logo, contact info or back-link inside the TOC — those live only in the top header
- **Below `lg`, this collapses into a dropdown** instead of the always-expanded
  sidebar (which would otherwise push the whole article down): a native
  `<details>` disclosure, summary label "Navigate to...", chevron rotates
  180° open. Same link list, same scroll-spy `activeId` highlighting, as the
  desktop sidebar — both are driven by one shared IntersectionObserver.
  Selecting a link closes the dropdown. `<details>` chosen over a custom
  JS-toggled panel for its built-in keyboard/screen-reader disclosure
  semantics with no extra wiring.
- **Item list (full case studies):** Starting Point, Examples of UI-screens,
  The Impact, How it started, Challenges & Problem-Solving, What I would do
  differently, Other case studies, Back to main page. Minimal
  (summary-only) case studies keep their own shorter list unchanged (About
  the project, Other case studies).
- **Opens the matching accordion section on click:** every section-anchor
  TOC link click dispatches a `cs:open-section` window `CustomEvent` with
  the clicked id (see `AccordionSection`) in addition to its normal anchor
  navigation — a harmless no-op for ids nothing is listening for.
- **"Back to main page" renders separately and looks different on
  purpose** (`pageLinks()`, vs. the section anchors' `sectionLinks()`) — a
  real link to `/` (`TocItem.href` overrides the default `#id` anchor;
  same destination as the header's own "← Back to work", offered again
  here since scrolling deep into a long case study puts the header's link
  off-screen), so it's styled as leaving the page rather than one more
  stop within it: a `←` prefix, bold ink text (not the section anchors'
  left-border-tab treatment), separated from the list above by its own
  `border-t` divider.

### Sneak-peek hero (full case studies, above "Starting Point")
Replaces `CaseStudyHero` entirely for the four full case studies — that
component now renders only for the minimal (summary-only) template.
Two-column (`lg:grid-cols-[1.15fr_0.85fr]`), left column stacked `gap-6`:
- Eyebrow "Case study" (plain mono-label, same as before)
- Category pill: `bg-panel border border-rule-strong rounded-pill`, accent-dark
  mono-label text — a short 2-3 word tag (e.g. "AI Search Platform"),
  `categoryTag` on the case study, distinct from the mono eyebrow `label`
  field (which keeps its own "INDUSTRIAL DATA TOOLS · 2020–2023" job)
- `<h1>` (`text-hero`, reused verbatim from the old hero) + one-sentence
  summary (`description` — the homepage-card copy, not `intro`)
- **Role/Focus box:** single `bg-panel border border-rule-strong rounded-card`
  box, two lines ("Role:" / "Focus:" bold inline, not the old hero's two
  separate side-by-side cards)
- "~N min read" with a small clock icon (muted, not accent — a meta
  indicator, not a content highlight). Computed from actual word count
  across the sections a visitor would read (Starting Point, Impact,
  accordions) at ~200wpm, not a hand-maintained number that could drift
  out of sync with the copy
- Six skill-tag pills (`skillTags`): `bg-white border border-rule-strong
  rounded-pill`, mono-label text, each with a `title` tooltip carrying its
  one-line elaboration (not shown inline — the pill itself stays a short
  label). A distinct list from `methods` at the page bottom: skill tags are
  project-specific contribution areas ("AI Search Flow"), `methods` is
  general research methodology ("User interviews") reused across projects
- No CTA button — "explore full case study" would be redundant on the
  page it's already the top of

Right column: exactly 2 stacked, overlapping, rotated screenshot cards
(`sneakPeekImages` — hand-picked `gallery` entries, not just its first N;
**desktop shots only, never mobile** — a mobile screenshot's own header
crops to something far less recognizable at this card size than a desktop
one does, and prioritize whatever reads clearly at a glance over anything
text-dense in general, since these render small and cropped). Each card is
a fixed `aspect-[3/4]`
box regardless of the source image's real aspect ratio (mixed desktop/
mobile shots) — `next/image` `fill` + `object-cover object-top` crops to
fit, favoring the top of the shot (its most recognizable part) over
showing the whole thing. Position/rotation/z-index per card index is
hand-tuned (`CARD_POSITION`) so every card gets its own corner and nothing
is fully hidden underneath another.

### Section cards (full case studies)
Every titled content section below the sneak-peek hero — Starting Point,
The Impact, and the three accordions — shares one card treatment:
`rounded-card border border-rule bg-white p-card-pad`. Plain white, not the
`bg-panel` cream fill used elsewhere on the site (that's reserved for
content *inside* a card — the Role/Focus box, ImpactSection's individual
number cards — not the section chrome itself). This replaced an earlier
version where only the accordion buttons got a `bg-panel` box: that read
as its own separately-styled control rather than a section like its
neighbors, so the card moved to the whole section instead and the fill
was dropped in favor of a plain border. Applying it to the plain sections
too (not just the accordions) is what makes the page read as one
consistent "each section is a card" system rather than the accordions
looking singled out.

### Case-study sections render per field, not all-or-nothing
`hasFullContent` still decides the **hero** — a sneak-peek needs a gallery to
peek at — but every section below it renders on its own data being present.
The route was previously a binary: a study either had everything (hero,
Starting Point, gallery, Impact, three accordions) or it got the minimal
hero-plus-cross-links template.

That binary made a half-written case study impossible: the then in-progress
design-system study (since removed) had an intro and a "How it started" but no
gallery yet, and under the old gate showed neither. A study like that now
renders exactly the sections it has, keeps the minimal `CaseStudyHero` (with
its "Visit live project" outline-pill link), and the fully-written studies
are untouched — verified identical section lists and TOCs before and after.

The TOC is built from the same presence checks, so it can never offer a link to
a section that isn't on the page. The JSX gates on the fields inline
(`study.gallery !== undefined && …`) rather than on the `has*` consts above it:
only the inline form narrows the optional props for TypeScript.

### Starting Point
Plain (non-accordion) section card directly below the hero,
same eyebrow+`<h2>` chrome as any other plain section (eyebrow "The brief" —
see Section numbering for the no-repeating rule). Renders
`study.intro` — the field name didn't change (`hasFullContent`
type-guards on its presence), only where it's displayed: previously
inline in the old hero right under the `<h1>`, now its own card.

`intro` is `string[]`, one paragraph per entry, matching `heroIntro` and
`howItStarted`. It was a bare `string` until a second paragraph was needed on a
study (since removed); widening the field beat both alternatives (a `\n` inside one
string, which `ParagraphList` would have printed as a single run-on paragraph,
and a second field for the overflow). The four prose studies each wrap their
one existing paragraph in an array and render identically.

### Hero intro (`heroIntro`)
A case study's detail-page hero shows `heroIntro` (one paragraph per entry,
`gap-4` between them) when the field is set, and falls back to `description`
when it isn't. A homepage card has room for one tight paragraph; the page it
links to can afford two and a line that sets up what follows. No study
sets it right now — the hero prints the card copy.

### Findings list (`FindingsList`)
A numbered, scannable set inside a section body — a bold body-size lead-in per
item, then the explanation. Built for sections that build to a specific set
rather than running as prose (no study uses it right now).

Deliberately lighter than `ChallengesSection`, which renders the same
`{title, body}` shape: that one gives each item a `card-h3` heading and its own
rule because those *are* sub-sections you can land on from the TOC. These read
straight down as one set, so the lead-in is `body-em` bold and the rules are
hairlines between items.

A real `<ol>` carries the ordinal; the visible `01`, `02`, … is `aria-hidden`,
the same convention `ChallengesSection` and `ImpactSection` already use for
their numbers, so a screen reader doesn't announce the position twice.

The data shape is three fields rather than one mixed array — `howItStarted`
(opening prose), `howItStartedFindings`, `howItStartedClosing` — so the
ordering is stated by the shape itself and the four prose case studies, which
supply only the first, need no changes. Both new fields are optional **inside**
`CaseStudyFullContent`, not merely via the `Partial<>` on `CaseStudy`:
`hasFullContent` asserts a study satisfies that whole type, so anything
required there would be a claim those four don't actually meet.

`SectionBody` is that three-part body (prose → findings → closing prose) as one
component, so "How it started" and every content-defined section below share
one layout: `gap-8` between the three blocks against `ParagraphList`'s `gap-6`
between paragraphs *within* one, which is what makes the list read as its own
block rather than as two more paragraphs.

### Content-defined sections (`additionalSections`)
A study can keep going past the standard outline without the route growing a
branch per section. `additionalSections: ProseSection[]` — `id`, eyebrow
`label`, `heading`, optional shorter `navLabel`, then the `SectionBody` fields
— renders in array order as **collapsed** accordions after "How it started",
and the TOC entries are generated from the same array, so nav order and content
order cannot drift apart. Clicking one scrolls to it *and* expands it: it is an
`AccordionSection` like any other, so the existing `cs:open-section` event
already covers it.

`navLabel` exists because the sidebar is 280px: a long heading such as "Rules
are not enough: what an AI-ready design system actually needs" (from the
since-removed design-system study) is listed as "Rules are not enough" and
prints in full as the section's own `<h2>`. It falls back to `heading`.

Optional inside `CaseStudyFullContent` for the same `hasFullContent` reason as
the findings fields above.

### Accordion sections (`AccordionSection`, full case studies)
"How it started", "Challenges & Problem-Solving", "What I would do
differently", and any `additionalSections` a study defines — everything else on
a case study page (sneak-peek hero, Role/Focus box, Starting Point, Impact
cards) stays permanently visible.
- Same section-card wrapper as every other titled section (see above), and
  the same eyebrow+`<h2>` chrome, but the `<h2>` itself *is* the toggle
  button (`<h2><button aria-expanded aria-controls>`, matching MindTabs'
  mobile accordion precedent of a heading wrapping a button rather than a
  heading nested inside one)
- **The button itself carries no background or border of its own** — it's
  just the heading, full width, inside the card. A "Show more"/"Show less"
  mono-label next to the chevron (which rotates 180° open) is what marks it
  as a clickable control with more underneath — learned the hard way twice
  over: with only the chevron as a cue, a collapsed section read as if it
  simply had no content under the title; giving the button its own shaded
  box then made accordions look like a visually distinct, separately-styled
  control instead of a section like its neighbors
- When open, a `border-t border-rule` divider separates the heading from
  the revealed content — it lives inside the same `overflow-hidden`
  wrapper the panel collapses to zero height, so it's invisible while
  closed and only appears once there's content underneath it
- **Independent per section, not a single exclusive accordion** — opening
  one never closes another. Each section owns its own `useState`, matching
  this codebase's established preference for state to live as close to the
  thing it controls as possible (see AboutMe's per-row independent hover
  state for the same call made previously)
- **The heading and the "Show more" control sit side by side while both fit,
  and the control drops to its own row — still on the card's right edge —
  once the heading needs the full width** (`flex-wrap` on the button,
  `ml-auto` on the control). Without it the heading keeps a fixed ~60% column
  no matter how long it is: "Rules are not enough: what an AI-ready design
  system actually needs" shredded into eight lines of one or two words at
  360px. The side-by-side row is unchanged wherever it still fits, which is
  every heading at desktop width; on a phone every accordion header now costs
  one extra ~31px row and reads far better for it
- "How it started" starts open (`defaultOpen`), everything else starts closed
- Panel is always in the DOM (not conditionally rendered) and animates via
  the `grid-template-rows: 0fr -> 1fr` technique — animates to an
  intrinsic, unmeasured height in pure CSS, the same pattern as AboutMe's
  WorkingWithMe rows. Unlike those rows, no absolute-overlay trick is
  needed here: a click-toggled, page-level accordion pushing the sections
  below it down as it opens is expected, normal behavior, not an accidental
  side effect competing with a hovering mouse
- Listens for the TOC's `cs:open-section` event and opens if its own id
  matches — see the Sticky TOC entry above

### Header (all pages)
Single row, one hairline below:
```
[logo 80px]  ————————  [page links]  |  [LinkedIn icon]  [GitHub icon]  [Contact button]
```
- Page links carry animated icons (`icons.tsx`, styles under "Nav icons"
  in globals.css), inspired by a tab bar where each icon fills in its own
  way. At rest an icon is a 16px outline; on hover, focus, or while its
  section is in view, the outline gives way to a filled brand-orange icon
  whose pieces arrive with a motion that fits it:
  - **Case studies:** the four tiles pop in one after another, from dots to
    full tiles.
  - **About:** the shoulders rise from the bottom and the head bobs in on
    top.
  - **My Process:** the steps light up in order and the links between them
    draw on.
  It's a calm crossfade, not a pop, because the glass pill arrives at
  the same moment. The outline stays until the pieces have mostly arrived
  (it fades over 700ms after 250ms), so the icon never blanks or flashes.
  The pieces grow from part size (tiles from 60%, shoulders from 45%) with
  only a slight overshoot (900ms, 150ms apart, about 1.5s in all), and each
  deepens from light peach (`#FFC98F`) to the brand orange over 1.2s. The
  filled tiles are 5.4px with a clear 1.6px gap, so they never read as
  touching. Leaving, it all eases back quickly, without delay.
  Reduced motion shows the filled state at once.
- No underline. The link being pointed at or focused, or otherwise the
  current section's, sits on a frosted-glass pill (white/70, a hairline
  white edge, a soft shadow, backdrop blur) that flows like liquid from
  link to link (`useLiquidIndicator`, as in the tabs, squeeze 0.8). The
  pill reaches 16px past each side of the link and 8px above and below
  (`outset`), so it never changes the links' spacing. Moving away, it
  flows back to the current section, or fades out if there is none.
  Keyboard focus keeps its focus ring as well.
- The current section's link (`aria-current="location"`) stays filled, its
  label in `accent-dark`. "Current" is the last nav section whose top has
  passed a line 35% down the viewport while its bottom hasn't. Over the
  hero or the contact block, no link is current.
- Spacing: 8px from icon to label, `nav-gap` (24px, growing to 32px)
  between links. Below xl the first link reads "Case studies" instead of
  "Selected case studies", so the row, now with icons, still fits on one
  line at 1024px. The logo-to-nav minimum is 24px at lg and 32px from xl.
- Logo: real vector mark (blob + signature paths, exact 1:1-scale overlay
  measured against the original `berit-logo.png`) + real text ("Berit
  Alasmäki" / "UX & Product Designer"), not a flat image — `height: 32px`
  below `sm`, `64px` at `sm:`, `80px` at `xl:` and up (same in header and
  footer), large enough that the role line under the wordmark stays legible.
  The mark's height is the site's shock absorber for the header row: the
  wordmark beside it *cannot* shrink (its role line is `whitespace-nowrap`
  mono at a fixed 11px), and the row doesn't wrap, so when the row runs out
  of width the mark is what gives way. Fixed at 80px everywhere it overflowed
  by ~22px at 390px; at 64px it still overflowed by ~26px at 360px, pushing
  the mobile menu button off-screen. Both confirmed with Playwright
  (`scrollWidth` > `clientWidth`) and fixed by stepping the mark's own height
  down rather than touching the row layout. The sub-`sm` size was 48px, which
  cleared 360px and up but still overflowed **320px** (iPhone SE) by 17px,
  scrolling *every* page sideways — the widths tested at the time started at
  360, so it went unnoticed until a 320px profile was checked. At 320 the row
  has 272px of content box plus the 8px the menu button's `-mr-2` reaches into
  the gutter, and the wordmark alone is 171px, leaving the mark roughly 100px
  including both gaps. Measured at 320: 40px overflows by 4, 36px clears by 3,
  32px clears by 9, 28px by 16. **32px** is the size in use — enough margin
  that a font-metric change cannot put it back over, and still close to the
  wordmark block's own 43px height, where 28px reads as undersized beside it.
  **Test the header at 320px, not just 360px**, whenever anything in that row
  changes. The full 80px now waits for `xl:`
  rather than `md:` for the same reason at the other end: the row is tightest
  just after the desktop nav switches on at `lg:`, and the mark's extra 26px
  of width was a large share of the margin between the nav fitting on one line
  and wrapping. Header row gap is also `gap-3` below `lg:` (`gap-8` from
  `lg:`): it is a `justify-between` row, so the gap only acts as a minimum,
  but a 32px minimum alone was enough to push the button past the right gutter
  at 360px. Measured slack between the logo and the menu button after both
  changes: 19px @360, 49px @390, 73px @414. See `Logo.tsx` and the Entrance
  sequence below.

- **The desktop nav appears at `lg:` (1024px), not `md:` (768px), and it
  never wraps.** The full row is three page links + a divider + two icon
  buttons + Contact — about 565px of content. At 768px only ~347px is left
  after the logo, so from `md:` this nav wrapped to two lines and *stayed*
  wrapped all the way to ~1100px. No amount of gap-tightening closes a 218px
  gap, so the rule is: show this nav only where it fits on one line, and let
  the mobile menu — which is built for exactly this — cover everything below.
  Everything below 1024 therefore gets the menu button rather than a wrapped
  row (`lg:hidden` / `hidden lg:flex`, applied to the toggle, the panel and
  the desktop nav together so they can never both show or both hide).
  Getting 1024 itself to fit took two small savings on top of the breakpoint
  move: the logo's `xl:h-20` step above (~26px) and dropping an `ml-2` from
  the divider, which was pure asymmetry on top of the nav's own gap (8px).
  **Measured budget at 1024: 575px of content in 604px of space, ~29px
  spare.** Verified no wrap and no overflow at 1024 / 1100 / 1279 / 1280 /
  1440 / 1920, and the boundary is exact — menu button at 1023, desktop nav
  at 1024.
- **Wordmark lockup: the two text lines are the same width.** "Berit
  Alasmäki" (22px/800 Manrope) naturally paints 151.97px while "UX &
  PRODUCT DESIGNER" (11px IBM Plex Mono + 0.14em tracking) paints
  170.95px, so the name read as noticeably short over a wider subtitle.
  The name carries `tracking-[0.0616em]` to close that 18.98px gap across
  its 14 characters, bringing both lines flush at 170.95px (verified to
  within 0.01px in header, footer, case-study header and mobile). It's a
  hand-measured constant — the same convention as the mark's own
  transforms — because no CSS mechanism letter-spaces text to fit a
  width: `text-align: justify` only widens *word* gaps (this name has one
  space, so it would read "Berit          Alasmäki") and can never shrink
  the role line, `text-justify: inter-character` isn't reliably
  supported, and measuring in JS would force `Logo` to become a client
  component when the footer renders it as a server one. `Logo.tsx`
  carries the derivation to recompute from if `site.name`/`site.role`
  ever change.
- `border-bottom: 1px solid #eeece7; padding-bottom: 16px`
- Homepage links: Selected case studies · About · My Process (scrolls to
  `ProcessTimeline`'s `#process`)
- Case-study pages: `← Back to work` in place of the page links
- Contact button scrolls to `#contact` on the same page (`html { scroll-behavior: smooth }`)
- **LinkedIn/GitHub are icon-only buttons** (`IconLink` in `Header.tsx`), not
  labeled pills — a 44px circle, `border-rule-strong`, with a custom
  `aria-hidden` tooltip (not the native `title` attribute: `title` only
  shows on mouse hover after a browser delay, with inconsistent
  screen-reader support, so it can't give keyboard users the same
  hover/focus parity everything else on this site gets). The tooltip shows
  on both `group-hover` and `group-focus-within`; the accessible name comes
  from the link's own `aria-label` regardless of whether the tooltip is
  even rendered. On touch there's no hover/focus-within to trigger it — a
  tap just navigates. The mobile nav panel keeps the original labeled
  pills unchanged (plenty of vertical room there; an icon alone reads
  less clearly in a full-screen stacked menu).
- The rotating **availability badge** used to end this cluster. It has moved
  to the contact block — see **Availability badge** under Contact block below.
- `nav-gap` (the fluid gap between page links) tightened to
  `clamp(10px, 1.8vw, 32px)` — down from `clamp(16px, 2.2vw, 32px)` — once
  a third nav link (My Process) joined "Selected case studies" and "About"
  competing for the same row as the icon buttons and Contact. Shrinking the
  gap first, rather than letting the row wrap to a second line, is the
  explicit priority; `flex-wrap` stays on the nav as a last-resort safety
  net, not the primary narrow-viewport behavior.

### Motion (Base motion rules)

UI motion follows the Base design system's motion guidance (Quintic easing,
atomic enter/exit/transform patterns). Where an older note elsewhere in this
document gives different durations or curves for UI transitions, this section
wins.

| Use | Easing | Duration | Tailwind |
| --- | --- | --- | --- |
| Opacity, color, border, shadow (non-moving properties) | linear | 200ms in, 100ms out | `ease-linear duration-200` |
| Move, scale, rotate (starts and ends in view) | accelerate/decelerate `cubic-bezier(0.83, 0, 0.17, 1)` | 500ms | `ease-accel-decel duration-500` |
| Enter (starts out of view / hidden) | decelerate `cubic-bezier(0.22, 1, 0.36, 1)` | 500ms | `ease-decelerate duration-500` |
| Passive exit | accelerate `cubic-bezier(0.64, 0, 0.78, 0)` | 400ms | `ease-accelerate duration-400` |
| Exit after direct dismissal | responsive accelerate `cubic-bezier(0.11, 0, 0.5, 0)` | 200ms | `ease-responsive-accelerate duration-200` |

- **Position/scale + opacity entrances** (Reveal, ripple items, hero fade-up,
  logo ball, TOC nodes): the opacity fades linearly over 200ms while the
  movement decelerates over 500ms. Mixed transitions pair per property:
  `duration-[200ms,500ms] ease-[linear,cubic-bezier(0.22,1,0.36,1)]`.
- No overshoot curves; no diagonal tweens; one direction of movement at a time.
- **Reduced motion:** hover/focus changes are instant; entrances become a
  100ms linear fade with no movement; decorative looping motion stops.
- **Looping ambient motion** (glow orbs, logo marquee, hero play ring,
  status dot) is kept as designed.
- **Kept on purpose, not Base-timed:** the Line / logo signature draw-in and
  hero chaos choreography, the header shrink and page veil, and the liquid
  hover filter. They are brand choreography with their own timing.

### Focus & selection state
Not covered by the original design files (no interactive states there) — added in
code and applies site-wide:
```
:focus-visible { outline: 2px solid #222222; outline-offset: 2px; border-radius: 4px; }
::selection { background: #FC890C; color: #222222; }
```

### Homepage entrance sequence
Plays once on load (homepage only — `Header`'s `animateLogo` prop). It is
one continuous opening: the ball appears, the signature writes itself, and
with the headline a tangle of shapes appears beside it, with a button that
plays the story of how Berit works, from the tangle to a reached goal.
`prefers-reduced-motion: reduce` shows every element in its finished state
immediately (no shapes, the river already drawn).
1. **Ball, then signature** (`Logo.tsx`): the orange ball fades and settles
   in first (`.logo-blob-in`, 0–450ms, from 90% scale), so it never sits
   there empty, and the signature starts writing over it right away
   (`.logo-mask-wipe`, 150–1850ms). The signature is revealed left to right
   by a bar with a *feathered* right edge sliding across an SVG `<mask>`,
   like ink flowing from a pen, at a steady pace (`cubic-bezier(0.35, 0, 0.65,
   1)`; an ease-out finished early and then sat still). (The
   mark is a filled silhouette, so stroking it would only outline it.)
2. **Text with the chaos** (byline 1550ms, H1 1650ms, lead 1830ms, buttons
   2010ms): the headline comes out together with the shapes. Keep these
   delays in step with `.logo-mask-wipe` and `T0` in `HeroChaos.tsx`.
3. **The story: how Berit works** (`HeroChaos.tsx` + `HeroLine.tsx`, lg+,
   Anime.js). Six beats in the hero's right column. **The visitor chooses
   to play it:** on load only the first beat shows, and keeps going (the
   tangle wanders on endlessly, its line above it), with a play button in
   the middle of the tangle, "Turn chaos into clarity" (ink pill, orange
   play disc, a soft ring breathing out from it, `.hero-play`). Pressing it
   (mouse or keyboard) plays the rest from wherever the tangle is.
   - *The story's text* sits above the animation, where it's seen first:
     a glowing orange dot (like the star), then the line in the body font
     (semibold, 17–20px), its key word in `accent-dark`. Lines arrive word
     by word out of a soft blur, drifting in like a breath of wind, and
     blow away onward the same way when the next one comes; the last one
     stays. Long lines wrap upward, never into the animation.
   1. "Every project starts in a *tangle.*" (on load, with the headline)
      14 bold brand shapes pop in and wander restlessly (up to 150px, ±200°,
      a scale wobble, 1.6–2.4s per move, clamped to the column).
   2. "First, I *map* where things stand." (on play) Berit's logo ball drops
      in, the shapes hold still, and a scan ripples out from the middle of
      the tangle (growing only as far as the column's top edge, 2.2s).
      Thin lines between each shape and its two nearest neighbours draw
      themselves on (1.1s each), from the end nearer the centre, starting
      as the ripple reaches them: the mess becomes a map, in a visible
      wave.
   3. "Then we *plan* what's needed, the system and the goal." (+5.8s) The
      map fades, the shapes sort into rows by kind under the ball, and
      `line:plan` brings in the goal and the dashed planned route.
   4. "We set up the *systems* and how we'll measure progress." (+11.6s) The
      rows deal out onto the route as small dots, which become its
      checkpoints (`line:metrics`); the ball moves to the start.
   5. "We *move,* learning and adjusting as we go." (+17.2s) The ball blooms
      into the shooting star (`line:handoff`), which travels the route
      (5.2s) and corrects its course once.
   6. "And we reach the *goal,* together." (+22.4s) The goal fills and
      pulses. The line stays. The last frame (+25s): the route fades out
      and "Play again" (the same dark pill as the play button, with a
      replay icon) appears in its place, inside a soft blurred bubble
      shaped like Berit's ball (peach to orange, `blur-lg`, breathing).
      Pressing it blows the line and bubble away, rebuilds the story
      (`line:reset` clears HeroLine), brings the tangle back and plays the
      story again after 3s, with no button.
   - The story text and its progress bar sit 16px apart, and the bar sits
     32px above the animation's top edge, which nothing crosses: the ball
     (centre at least 48px down, dropping in only 12px), the tangle (its
     moves allow for the shapes at full scale and tilt), and the scan
     ripple (centred on the tangle and sized to stop 8px inside the top
     edge). Measured: at least 44px of air at 1024px.
   - One focus area: everything that moves stays in the middle of the
     column. The tangle is pulled in toward the centre (`SPREAD` 0.62) and
     roams at most 90px inside a central box (`FOCUS`, 14–86% × 12–88%);
     the ball and sorted rows sit just above the centre, clear of the
     route; and the route itself is scaled in around the centre (0.72).
     The story text and progress bar stay above the animation.
   - A progress bar sits under the story line once it plays: five short
     segments (map, plan, systems, move, goal), each filling linearly over
     its step's length, the last until "Play again" appears. It tells the visitor how long each step lasts and how many
     are left. Decorative (`aria-hidden`); hidden under reduced motion.
   - Built with Anime.js inside `createScope({ root })`, reverted on
     unmount: an intro timeline on the page's clock (so the tangle arrives
     with the headline whenever hydration finishes), endless wandering
     moves, and the story as a scope method run from the click. No
     `composition: 'blend'`: blended tweens add up, so later beats couldn't
     land shapes exactly in rows or on the checkpoints. The hero star never
     starts on its own.
   - On phones and tablets (below lg) the story sits under the hero text
     and buttons, in place of the old slim signature strip, since
     recruiters often look on a phone. Everything sized in px (shapes,
     borders, ball, rows, roaming distance, checkpoint dots, the Play again
     bubble) scales with the column via `--chaos-k` (column width / 600,
     capped at 1), and the story text is 15px on 24px lines, so the longest
     line wraps to two. Checked at 360, 390 and 768px: no sideways scroll,
     no overlap with the buttons, and the shapes stay 60px+ below the
     progress bar. Under reduced motion nothing moves and there's no
     button: the finished route, lit checkpoints and filled goal are drawn,
     and only the last line shows.
4. **The route and the star** (`HeroLine.tsx`), see The Line.

Dependency: `animejs` (v4). It adds ~16 kB to the homepage's First Load JS
(137 → 153 kB) and is used only by `HeroChaos.tsx`.

### Scroll reveal (`Reveal.tsx`)
Below-the-fold content "grows in" as the user scrolls to it, rather than
just appearing: every major section on the homepage (except `Hero`, which
has its own load-in sequence above) and every section of a case-study page
is wrapped in a shared `<Reveal>` component.
- Starts `opacity: 0`, `translateY(20px)`; swells to `opacity: 1`,
  `translateY(0)` over `900ms cubic-bezier(0.22,1,0.36,1)`: a soft rise
  with no scale, in the Line's unhurried rhythm. `[data-ripple]` items
  inside follow 70ms apart (see Ripple entrances).
- Driven by a real `IntersectionObserver` (`threshold: 0`,
  `rootMargin: "0px 0px -10% 0px"`), not a scroll listener. The rootMargin is
  what sets the trigger point: the reveal starts when the section's top edge
  reaches 90% of the way down the viewport, so it grows in as it approaches
  rather than only once fully on screen
- **Never use a ratio threshold here.** An intersection ratio is capped at
  (root height ÷ element height), so a section taller than `1/threshold`
  viewports can never reach it and stays hidden forever. This was
  `threshold: 0.15`, and it broke exactly that way: the About section — one
  `Reveal` wrapping the bio, "What I do" and the whole process timeline —
  grew to 4195px, and on a 664px-tall iPhone viewport (598px of root after
  the bottom margin) its ratio peaked at 0.142. About and the timeline were
  invisible on short phones while rendering normally on taller ones, which is
  why it read as a mobile-only bug. `threshold: 0` is height-independent and
  fires the moment any part of the section crosses the line. Verified down to
  a 360px-tall viewport, where the About section is 12× the viewport height
- If `IntersectionObserver` is missing entirely (very old browser), the
  section reveals immediately rather than staying hidden
- **Fires once per section** — the observer disconnects after the first
  reveal, so scrolling back up and down never replays it; this is a one-time
  entrance, not a repeating effect
- **Progressive enhancement, not a requirement**: the hidden pre-reveal state
  is only ever applied client-side after mount (via a layout effect, so
  there's no flash of the visible state first). Server-rendered HTML, and
  any visitor whose JS fails or hasn't hydrated yet, sees the section fully
  visible from the start — content is never gated on JS to become visible
- `prefers-reduced-motion: reduce` collapses the transition to effectively
  instant via the site-wide kill-switch in `globals.css`, same as every
  other animation on the site — the section still becomes visible, it just
  doesn't visibly move
- Implemented as a single wrapping `<div>` around each section (not a hook
  each section calls, and not `cloneElement` onto the child) — the wrapper
  carries no box of its own (no padding/border/background) and sits in
  normal block/flex flow, so it doesn't disturb the `mt-rhythm` /
  `gap-[...]` spacing between sections
- Section-level only in this pass — individual cards within a grid (case
  study cards, impact cards, process steps) reveal together with their
  parent section rather than staggering card-by-card

### Hero copy
- **Byline** (kicker, above the H1): a 44px photo plus "Hi, I'm Berit ·
  Senior UX & Product Designer" (`text-body-em`, the role in `text-body`).
  The photo is small so it reads as a signature, not a second hero image.
- **H1** (`text-hero`): "Your partner in / untangling / complexity.", three
  lines at every width (360–1440px).
- **Stat line + lead** (one block, 32px under the H1, one fade-up): proof
  first, then the promise. A stat line, "10+ years · 25+ projects · 10+
  clients" (`text-body-em`, semibold, `text-ink`), with the numbers in
  `accent-dark` (the AA-safe orange for text) and 4px `bg-accent` dots
  between the items (decorative, `aria-hidden`; screen readers get
  visually hidden commas instead, so it reads "10+ years, 25+ projects,
  10+ clients."). Each item is `whitespace-nowrap`, so on a narrow phone
  the line breaks between items, never mid-item. Below it, 16px down, the
  lead in `text-lead text-body`: "I help teams turn complex products and
  services into experiences that are easier to use and easier to build."
  The numbers match the site: About Me says "more than 25 projects", and
  the client-logo strip shows 11 logos. This block replaced the old lead,
  "Good design moves you forward. I help teams turn…".
- Entrance stagger: byline 700ms, H1 800ms, lead 980ms, buttons 1160ms.

### Back to top
Fixed bottom-right, links to `#page-top`. Ink liquid glass
(`.glass-button-ink`) with a mono label. Its `white/14` rim and top highlight
separate the dark pill from dark content scrolling beneath it, the job the old
`ring-1 ring-white/25` did.

Because it floats, it will always cover *something*; three rules keep that
from landing on content the reader needs:

1. **Appears only after a full viewport height of scrolling** (was `0.6 ×
   innerHeight`). The whole first screen is now free of it, so it never sits
   over hero/intro content still being read.
2. **Icon-only 48×48 circle below `sm:`**, full pill from `sm:` up. The pill
   is 138px wide — 38% of a 360px viewport, wide enough to lie across a
   heading. The circle is 13%.
3. **The footer reserves room for it on the right, not underneath.** At the
   end of the page the button lands inside the compact footer band, so the
   footer keeps its text out of the button's column instead of adding tall
   bottom padding:
   - `sm:pr-48` (192px) clears the ~138px pill;
   - `pr-[84px]` below `sm` clears the 48px circle.

   The old `pb-24` reserve made the footer ~210px tall; it's now 92px on
   desktop and 143px on phones, with no overlap at 320–1440px.
   **Keep `Footer.tsx`'s padding and this button's size/offset in step.**

### Contact block (page closer)
```
background: #FC890C;
margin: clamp(64px, 9vw, 120px) calc(-1 * clamp(24px, 5vw, 72px)) 0;
padding: clamp(48px, 7vw, 96px) clamp(24px, 5vw, 72px);
```
Full-bleed. All text `#222222`. Left column is the headline; right column is
the availability badge, subtext, email (`berit.alasmaki@gmail.com`, 2px ink
underline) and a LinkedIn link.

#### Availability badge (`StatusPill.tsx`)
A small dot plus rotating text — "Open to work" / "Open to networking" /
"Open to brainstorming" — cross-fading on a 4.5s `setInterval` with a
`duration-700` opacity transition. Filename kept, but it is not a pill.

**It sits at the top of the contact block's right column**, as a kicker above
the invitation: by the time someone is reading "tell me what you're building",
whether I'm actually free is the next thing they want to know. It previously
lived in the header beside Contact, which was the worst of both worlds — it
sat in the busiest row on the page competing with the nav, *and* it had to be
`hidden` below 1300px because the header ran out of width, so the people most
likely to be scanning for availability on a phone never saw it. Nothing in the
contact column is width-constrained, so **it now shows at every size**
(verified visible 360 → 1920 with no overflow).

- **The dot is `ink`, not green.** The `success` sage green that carried the
  "available" signal on white measures **2.12:1** on the block's accent
  orange — effectively invisible at 6px. Ink is 6.61:1 and matches the
  block's own "every element is ink" rule; the breathing animation is what
  still reads as "live". Both `success` tokens are retired as a result.
- **Typography is the standard mono eyebrow** — `font-mono-label
  text-mono-label uppercase`, same as every other label on the site — in
  `ink` here rather than `muted` grey, for the same contrast reason.
- **No pill chrome.** It began as a rounded filled pill, but the fill is what
  made the fixed width below *visible*: a short status left a wide stretch of
  empty fill, and the box read as heavy chrome for what is really a caption.
- **Fixed `172px` text box, left-aligned**, so only opacity crossfades and
  the block never twitches as the text swaps (verified frozen across
  rotations). Left-aligned rather than centered keeps the dot tight against
  the first glyph instead of stranding it ~50px away on a short status.
  Height is a fixed `h-4` so the box doesn't depend on inherited font-size.
- **The dot breathes rather than pulses.** `animate-status-breathe` (a
  keyframe in `tailwind.config.ts`) fades it 1 → 0.3 → 1 over the same 4.5s
  as the rotation, replacing Tailwind's stock `animate-pulse` (0.5 dip over
  2s), which is barely perceptible on a 6px dot and runs on an unrelated
  rhythm. The keyframe ends at full opacity so the reduced-motion kill-switch
  in `globals.css` settles it to a solid dot rather than a dimmed one.
- `prefers-reduced-motion` stops the interval outright (checked in JS, not
  just a CSS duration kill — the requirement is "no rotation happens", not
  "the rotation happens instantly"), leaving it on the first message.
- The rotation is `aria-hidden`; one static `sr-only` label ("Open to work,
  networking, and brainstorming") covers all three states, rather than an
  `aria-live` region re-announcing every few seconds.

---

## 6. Layout

- Content max width: the page uses full width with gutters; text blocks cap at 30–36em
- Two-column sections: `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))`
- Card grids: `repeat(auto-fit, minmax(280px, 1fr))`
- All grids wrap; nothing scrolls horizontally
- Fluid everywhere except fixed-size assets — use `max-width`, never fixed `width`

---

## 7. Voice & copy

- Colleague describing how they work inside a team, not a consultant pitching services
- Concrete over generic: name the domain and the outcome, skip taglines
- No "fresh energy", "clarity not deliverables", or CV-style phrasing
- Sentence case in headlines; mono labels are lowercase after the number
- Availability is stated once, quietly, near the contact info
- **Plain language, readable by someone who neither codes nor designs.** A
  recruiter, a hiring manager or a client should be able to read any page top
  to bottom without a glossary.
- **Keep the design-system vocabulary; define it once, then use it.** *Token*
  and *component* are the right words and they stay — a designer reading this
  site expects them, and swapping in "named values" and "reusable parts" made
  the writing vaguer, not clearer. The rule is: the first time a term appears
  on a page, say what it means in the same sentence ("saved as a token: a
  named value, such as 'accent colour', that the rest of the system refers to
  by name"), then use that one word everywhere after. Never rotate synonyms
  for the same thing.
  Terms that carry no meaning for the reader get the ordinary word instead:
  "calculation window" not "modal", "outdated systems" not "legacy systems",
  "handing a design over" not "handoff", "released" not "shipped", "the list
  of work waiting to be done" not "the backlog".
- **No idioms, no wordplay, no figurative phrasing.** Berit's English is
  fluent but not native, and the copy has to sound like her. Write the literal
  sentence: "they build up, and cleaning them up later costs more time than
  the fast start saved", not "they compound into the kind of debt that costs
  more than the speed was worth". Avoid "under the hood", "move the needle",
  "slips past", "end to end", "out of the box", "pull off", "take a hit",
  "like-for-like" and the rest of that family.

### The editing rules the copy is held to
From Berit's own AI Content Reviser brief (`b6850d52`, Sep 2026). Applied to
every page during the September 2026 copy pass and binding on new copy:

- **Cut formulaic openings.** Start on information the reader needs, not
  scene-setting.
- **No manufactured contrast.** "It is not about X, but Y" and "the real
  question is not X" stage an insight instead of stating one. Say the point
  directly; keep a contrast only when the two things genuinely need
  distinguishing, and then only once.
- **No packaged conclusions.** No habitual three-part lists, no dramatic final
  item, no slogan closing a section. A section may simply end.
- **No performed candor.** "Honestly", "let's talk about the elephant in the
  room", "perhaps the most important thing". Real qualifiers ("may",
  "probably") stay when the uncertainty is real.
- **No buzzwords or stock metaphors:** resonate, deep dive, catalyst, navigate
  the landscape, delve, pivotal, crucial, robust, valuable insights, leverage.
  Do not trade one cliché for another.
- **No artificially dramatic formatting.** Isolated fragments and one-line
  paragraphs used for effect become ordinary sentences in ordinary paragraphs.
- **No repetition dressed up as development.** Cut a sentence that restates
  the previous one without adding evidence or a distinction.
- **Preserve** the claim's strength and scope, the first person, the humour,
  and any technical term needed for accuracy. Do not invent facts, numbers or
  examples to make a passage more concrete — if a claim needs a detail the
  source doesn't have, leave the claim as it is and ask.

---

## 8. Assets

```
assets/berit-logo.png     Logo: orange flourish + "Berit Alasmäki" + "UX & PRODUCT DESIGNER"
assets/berit-photo.png    Profile photo on the orange organic blob
assets/<client>.png        Client logos, normalized to #222222 on a transparent
                            background (alpha computed from source luminance,
                            not a hard cutout) — never redraw
case/kem-*.png             Industrial data case screenshots (original source files,
                            full resolution)
case/uni-*.png              University case screenshots
case/edu-*.png               Education platform case screenshots
case/syke-*.png               Environmental data case screenshots
```

All four case studies have full detail content (`hasFullContent()` is true
for each). A study without a gallery would keep the minimal hero and render
only the sections it has — see "Case-study sections render per field" above.
Industrial Data's gallery
(`kem-*.png`) came from original, full-resolution source screenshots; the other
three case studies' galleries (`uni-*`, `edu-*`, `syke-*`) were cropped from the
screenshots embedded in the case-study PDFs the client provided, since no separate
hi-res originals existed for those — noticeably softer than `kem-*` as a result.
Swap in sharper originals for any of them if/when available; no layout change
needed, `GalleryImage.width`/`height` just needs updating to match.

Client logo row: Kemira, University of Helsinki, Syke, Digione, Espoo, Vantaa,
Fintraffic, Cardiff University, CSC, Vero, Volkswagen — `#222222`, transparent
PNG (source files came in on an opaque white background; converted once so the
mark sits directly on the page, no visible card behind it).
Grid of uniform, evenly padded cells (3 cols mobile / 4 cols `sm` / 11 cols `lg`,
fixed height per breakpoint) rather than one bare row of differently-sized
logos — no card box (no background/border/radius) behind each cell, just
even spacing. Each logo scales to fit its cell via `object-fit: contain`
(Next Image `fill` + `object-contain`, `16px` padding baked into the image's
content-box), so every cell reads as the same size regardless of that logo's
own aspect ratio.

---

## 9. Technical constraints

- Static HTML + CSS. No JS, no frameworks, no animations, no hover/interactive states
  in the design files (interactivity is added later in code)
- Real HTML text everywhere — no text baked into images
- Inline styles in the design components; only `@font-face`, `@keyframes` and body
  resets belong in a style block
- `a` and `a:hover` colors are always declared (`#222222`) so links never render
  browser-default blue
