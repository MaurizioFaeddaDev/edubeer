---
name: EduBeer · Amarena & burro
description: A playful, curious beer atlas with a pop opening and calm, precise reading surfaces.
colors:
  background: "#fff5d6"
  paper: "#faf7f0"
  surface-1: "#fffdf8"
  surface-2: "#f2ede3"
  surface-3: "#e9e0d3"
  cream-highlight: "#fcf4df"
  foreground: "#482132"
  foreground-muted: "#6f5260"
  reading-ink: "#392e2b"
  reading-muted: "#6b5d55"
  border: "#9c827a"
  border-soft: "#e2d7c9"
  accent: "#7b193d"
  accent-hover: "#5b102c"
  on-accent: "#fff5d6"
  accent-ink: "#7b193d"
  accent-soft: "#f9e9e9"
  pop-yellow: "#f5ba42"
  pop-mauve: "#e4aed0"
  card-art-butter: "#fbe8b5"
  card-art-mauve: "#f3dce7"
  card-art-peach: "#f7e8d2"
  card-shadow: "#ead4be"
  foam: "#fff9e9"
  series-1: "#7b193d"
  series-2: "#a34c24"
  series-3: "#66528e"
  series-4: "#426935"
  series-5: "#a3315c"
typography:
  hero:
    fontFamily: "'Archivo Pop', 'Trebuchet MS', sans-serif"
    fontSize: "clamp(48px, 5.6vw, 79px)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-.065em"
  page-title:
    fontFamily: "'Archivo Pop', 'Trebuchet MS', sans-serif"
    fontSize: "clamp(32px, 4vw, 52px)"
    fontWeight: 800
    lineHeight: 1.1
  section:
    fontFamily: "'Archivo Pop', 'Trebuchet MS', sans-serif"
    fontSize: "clamp(27px, 3vw, 36px)"
    fontWeight: 800
    letterSpacing: "-.045em"
  title:
    fontFamily: "'Archivo Pop', 'Trebuchet MS', sans-serif"
    fontSize: "22px"
    fontWeight: 750
    lineHeight: 1.2
  body:
    fontFamily: "'Source Sans 3', 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  intro:
    fontFamily: "'Source Sans 3', 'Segoe UI', sans-serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Source Sans 3', 'Segoe UI', sans-serif"
    fontSize: "15px"
    fontWeight: 650
  caption:
    fontFamily: "'Source Sans 3', 'Segoe UI', sans-serif"
    fontSize: "13px"
    fontWeight: 400
rounded:
  control: "10px"
  card: "14px"
  panel: "16px"
  detail-head: "20px"
  search-band: "20px"
  pop-card: "28px"
  pill: "999px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "72px"
components:
  button-hero:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.background}"
    rounded: "14px"
    padding: "15px 22px"
    shadow: "4px 4px 0 {colors.pop-yellow}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
  button-secondary:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.accent}"
    rounded: "{rounded.control}"
  compare-selected:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    borderColor: "{colors.accent}"
    rounded: "{rounded.control}"
  family-tab-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
  style-entry:
    backgroundColor: "{colors.surface-1}"
    borderColor: "{colors.border-soft}"
    rounded: "{rounded.card}"
    padding: "22px 18px"
  pop-card:
    backgroundColor: "#fffbef"
    borderColor: "{colors.accent}"
    rounded: "{rounded.pop-card}"
    shadow: "4px 5px 0 {colors.card-shadow}"
---

# Design System: EduBeer · Amarena & burro

## Overview

**Creative North Star: "C'è un mondo dentro uno stile"**

EduBeer is an Italian beer atlas for curious enthusiasts, useful to tasters too. Since 10 November 2026 the public homepage uses the **Amarena & burro** template: a warm pop opening on a butter background, with amarena (sour cherry) for hierarchy and action, sunflower yellow and mauve as accents, and a heavy Archivo display face. Below the opening, reading and data surfaces calm down: neutral paper, brown reading ink, fine borders and amarena reserved for headings, selection and interaction.

The template is a skin over the same application. `src/main.tsx` renders `PopTemplate`, which wraps the shared `App` with the coordinated logo, the pop introduction and the rounded pop glasses. Data, routes, search, filters, comparison and CSV are unchanged and shared with the previous version.

**Key characteristics:**

- Two registers: an expressive opening (hero, search band, three intro cards) and quiet reading surfaces for the atlas, catalogue, detail pages and comparison.
- Amarena marks hierarchy and state, never a beer category or a quality judgement.
- Heavy Archivo headings, practical Source Sans 3 text, tabular numerals for data.
- Rounded SVG glasses with real SRM liquid colour and small, reduced-motion-aware sways.
- Exact intervals, visible units and source captions beside every number.

## Where the theme lives

| File | Role |
| --- | --- |
| `index.html` | Sets `data-pop-palette="amarena"` and the butter `theme-color`. |
| `src/main.tsx` | Public entry: loads `styles.css`, `pop.css`, `pop-palettes.css`, `amarena.css` and the Amarena logo. |
| `src/tokens.css` | Base tokens of the atlas (spacing, radii, durations, original petrol colours). Overridden by the files below. |
| `src/styles.css` | Shared layout, components and responsive rules. |
| `src/pop.css` | Pop structure: Archivo font, header, hero, search band, intro cards, base pop tokens. |
| `src/pop-palettes.css` | The nine studied palettes; the `amarena` block defines butter, amarena, yellow and mauve. |
| `src/amarena.css` | Amarena refinements scoped to `html[data-pop-palette='amarena']`: neutral reading surfaces, cards, controls, detail pages, comparison, glass motion. |
| `src/ui/PopTemplate.tsx`, `PopIntroduction.tsx` | Template wrapper and homepage opening. |
| `src/ui/BeerGlass.tsx` | Shared glass component; `PopGlassContext` switches to the rounded pop glass. |
| `output/branding/edubeer-pop-amarena.png` | Coordinated logo (hero art and header lockup). |

`original.html` (entry `src/legacy.tsx`) still ships the previous "porcellana e petrolio" identity with Source Serif 4 and the light/dark theme selector. `pop.html` is a local colour lab (dev server only) that compares the nine palettes. Neither defines the current design: this document does.

## Colors

The frontmatter records the effective values on the public homepage, after `pop-palettes.css` and `amarena.css` have been applied over `tokens.css` and `pop.css`.

### Brand

- **Amarena** (`accent`, `accent-ink`, `series-1`): logo, hero title, section and page headings, links, active navigation, selected family tab, primary buttons, focus outline, glass strokes.
- **Deep amarena** (`accent-hover`): hover on filled amarena actions.
- **Burro** (`background`, `on-accent`): page canvas of the opening and text on amarena fills.
- **Girasole** (`pop-yellow`): hard offset shadow of the hero button and the search-band submit button. Accent only, never text on butter.
- **Malva** (`pop-mauve`): the round hero sticker; a mauve tint (`card-art-mauve`) colours one intro-card illustration field.

### Reading surfaces

- **Paper** (`paper`): canvas of every page except the homepage atlas.
- **Cream white** (`surface-1`): list entries, beer cards, filters, panels, detail heads, chart cards.
- **Warm sand** (`surface-2`, `surface-3`): notes, tracks, hover states.
- **Cream highlight** (`cream-highlight`): beer-card hover, fact blocks, comparison table header, footer.
- **Reading ink** (`reading-ink`, `reading-muted`): body and supporting text on reading surfaces. The plum `foreground` stays in the header and opening.
- **Border** (`border`) for interactive edges; **soft border** (`border-soft`) for separators and card outlines.
- **Pale amarena** (`accent-soft`): selected comparison buttons and chips.

**The State Rule.** Controls stay neutral until selected. Amarena fill or pale amarena with an amarena border marks a state; it never encodes a family or category.

### Data colours

- **Chart series** (`series-1`…`series-5`): amarena, burnt copper, muted violet, leaf green and berry identify selection positions across charts and legends. They are categorical, not a quality scale.
- **SRM** colours are computed from the data by `src/lib/color.ts`, never chosen from the brand palette. Comparison SRM bars keep their real endpoint gradient and a thin high-contrast inset outline so pale beers remain visible.
- **Foam** (`foam`): glass foam, highlights and glass body fill.

Text contrast was checked at a minimum of 4.5:1 for primary text on the background, secondary text on cards and text on amarena fills.

## Typography

**Display:** Archivo, self-hosted as the `Archivo Pop` family (`src/assets/archivo-latin.woff2`, variable 100–900, OFL), with Trebuchet MS fallback. Used for `h1`–`h3` and the wordmark via `--font-display`.

**Body:** Source Sans 3 (local WOFF2, 400–700, OFL) for text, controls, data and captions.

Source Serif 4 is still bundled for `original.html` only. No remote font service is used.

- **Hero:** homepage title, 900 weight, tight tracking, amarena.
- **Page title:** `h1` on subpages, amarena, 800 weight.
- **Section:** opening and atlas section headings, 800 weight.
- **Title:** list entries and beer cards (22px, 750); intro cards (27px, 850); reading section headings (21px, amarena).
- **Body and intro:** long reading at 1.55 line height, detail prose at 1.75; the hero intro is 21px (18px under 1000px).
- **Labels and captions:** sentence case; metric labels 13px, values 15px semibold with tabular numerals.

## Layout

The main container is `min(1280px, 100% − 64px)` (16px gutters under 700px). Detail pages narrow to 1180px.

- **Opening:** two-column hero (1.2fr / 1fr) with copy on the left and the tilted logo on the right; a full-width amarena search band; three intro cards (German Pils 5D, American IPA 21A, Saison 25B) in a three-column grid.
- **Atlas:** list of style entries beside a sticky preview panel, with family tabs and filters above. On subpages, main content sits on paper with 40px top padding.
- **Catalogue and deep dives:** card grid with 18px gaps; 60 beers per group with a "Mostra altre" button.
- **Detail pages:** a contained head panel (numbers between two dividers, actions, source caption) followed by a reading column and a reference aside.
- **Comparison:** picker panel, chart cards and a scrollable exact-value table with zebra rows on paper.

Breakpoints: at 1000px the hero and cards tighten; at 760px the atlas preview disappears and reading stacks; at 700px the hero, search band and intro cards become one column and the navigation scrolls horizontally; at 480px grids become one column and detail specs use two columns. Touch targets keep a 44px minimum. No page overflows horizontally from 320px up.

## Elevation, shape and motion

The opening is allowed a graphic, poster-like depth; reading surfaces are flat.

- **Hard offset shadows** only in the opening: hero button (`4px 4px 0` yellow), logo art (`8px 8px 0` amarena), intro cards (`4px 5px 0` warm sand). The search popover keeps its soft shadow.
- **Corners:** controls 10px, list entries and beer cards 14px, filters, panels and asides 16px, detail heads and chart cards 18–20px, intro cards 28px, family tabs and the compare toggle on intro cards are pills. The hero logo uses an arched frame (44% top corners).
- **Borders:** 2px amarena on intro cards and their art fields; 1px soft border elsewhere. A selected style entry adds an amarena border and a 3px inset left bar.
- **Motion:** on hover or focus, a card's glass plays one of five short animations (sway, bloom, float, nod, bounce; 760ms), chosen at random by `PopTemplate`. The hero button lifts 2px. All motion is disabled under `prefers-reduced-motion: reduce`, and hover animations only run on hover-capable devices.

## Components

### Header and navigation

The header sits on butter with a 2px amarena bottom rule: the logo lockup (icon plus wordmark cut from the coordinated PNG), amarena navigation at 17px semibold with a 4px rounded indicator, and the global search. The comparison count is a filled amarena badge with tabular numerals. Under 700px search moves beside the logo and navigation scrolls on its own row. There is no theme selector in this template.

### Opening

Kicker, hero title, intro paragraph, the primary "Esplora l'atlante" button (scrolls to `#atlante`) and a secondary link to the comparison. The logo art is tilted 3° with a rotated mauve sticker. The search band is an amarena block with a cream input and a yellow submit; it writes `?q=` and scrolls to the atlas. Intro cards have a coloured illustration field (butter, mauve, peach), a tilted glass, a spark glyph, the style blurb, numbers and actions. A data note states that numbers describe the style, not a single beer.

### Buttons, chips and inputs

Secondary controls (`.mini`, `.compare-toggle`, `.chip`, `.select`, multiselect) are cream with amarena text, 10px corners and a 44px minimum height. Selected comparison buttons and chips use pale amarena with an amarena border and explicit text plus `aria-pressed`. Primary actions (`.big`, overview compare) are filled amarena. Family tabs are neutral pills that become filled amarena when selected. Focus is a 3px amarena outline with a 4px offset. Search, popovers and multiselect panels have 12px corners.

### Lists and cards

Style entries are cream cards with a soft border, a rounded glass, name, code, short introduction and labelled intervals. Beer cards repeat the language with a hover in cream highlight and a meta row under a divider. Filters live in a cream drawer with 16px corners; notes are warm sand with muted text.

### Detail pages

Style and beer pages open with a cream head panel; key numbers and big specs are amarena. The Italian summary is distinct from the official English BJCP text (`lang="en"`). Reading sections are separated by soft dividers with amarena headings; references sit in a contained aside; fact blocks use cream highlight.

### Glasses

In this template `BeerGlass` renders the pop glass: a rounded bowl or pint with a 5px amarena stroke, foam-coloured body, a light-to-real SRM gradient for the liquid, a highlight and a cloud of foam when full. Shapes (boccale, tulipano, calice, snifter) are illustrative and do not state a BJCP serving recommendation. Missing SRM gives an empty glass labelled "Colore non dichiarato".

### Ranges and comparison

ABV, IBU and SRM comparisons align names, shared scales (baselines ABV 0–14%, IBU 0–100, SRM 0–40, expanded to fit the data), min–max bars and exact visible values. The midpoint tick is labelled as the interval midpoint, not a measurement. The exact-value table includes OG and FG; the radar is a secondary native disclosure that describes a numeric summary, not a sensory profile. Text values carry the data; decorative tracks are hidden from assistive technology.

**The Missing-Value Rule.** Missing ranges stay missing: show a dash and context, draw no segment, never substitute zero.

## Do's and Don'ts

### Do

- **Do** keep amarena for hierarchy, links, focus and selection; keep reading surfaces neutral.
- **Do** keep the expressive treatment (fills, hard shadows, stickers, tilts) inside the opening.
- **Do** keep source context, units and exact interval values beside the data, with tabular numerals.
- **Do** preserve real SRM colours and the inset outline on comparison bars.
- **Do** pair colour with text, explicit selection states and accessible labels; respect reduced motion.
- **Do** scope new Amarena rules to `html[data-pop-palette='amarena']` in `src/amarena.css`.

### Don't

- **Don't** extend the hero fills (butter, yellow, mauve) to dense data views.
- **Don't** use colour to encode families, categories or quality, or SRM colour as a score.
- **Don't** attribute BJCP style ranges to a single commercial beer or present midpoints as measurements.
- **Don't** replace the SVG glasses with photography or invented imagery.
- **Don't** edit `pop-palettes.css` to restyle the site: other palettes in the lab depend on it.

## Open work

The user approved the opening and the logo. The application of the palette to cards and to the Birre section was not fully approved: a future pass may revise cards, catalogue and shared components, keeping the opening, content and behaviour. See `docs/pop-proposal.md` and `docs/palette-research.md` for the history of the choice.
