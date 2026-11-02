---
name: moisesrj.dev
description: Personal portfolio of Moisés Rodríguez. One sentence that accumulates, set in a single variable grotesque on near-white paper.
colors:
  accent: "#E84016"
  ink: "#121212"
  ink-soft: "#4A4A46"
  unlit: "#898983"
  rule: "#D6D6CF"
  paper: "#F7F7F4"
  accent-dark: "#FF6038"
  ink-dark: "#F2F2EE"
  ink-soft-dark: "#B4B4AE"
  unlit-dark: "#7A7A74"
  rule-dark: "#2E2E2A"
  paper-dark: "#111110"
typography:
  hero:
    fontFamily: "\"Bricolage Grotesque Variable\", system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 8.6vw, 8.5rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 88"
  display:
    fontFamily: "\"Bricolage Grotesque Variable\", system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6.6vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 88"
  headline:
    fontFamily: "\"Bricolage Grotesque Variable\", system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 88"
  title:
    fontFamily: "\"Bricolage Grotesque Variable\", system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "\"Bricolage Grotesque Variable\", system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "\"Bricolage Grotesque Variable\", system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "\"Bricolage Grotesque Variable\", system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "\"Bricolage Grotesque Variable\", system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "\"tnum\" 1"
rounded:
  focus: "2px"
  pill: "999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "40px"
  gutter-lg: "64px"
  row: "24px"
  column-gap: "48px"
  title-to-list: "48px"
  section: "96px"
  section-lg: "128px"
  page-max: "88rem"
components:
  list-row:
    textColor: "{colors.ink}"
    padding: "24px 0"
  link:
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  stage-link:
    textColor: "{colors.unlit}"
    width: "6.5rem"
  stage-link-lit:
    textColor: "{colors.ink}"
  stage-link-now:
    textColor: "{colors.accent}"
  email-link:
    textColor: "{colors.ink}"
  email-link-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  monogram:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "5.5rem"
  now-dot:
    backgroundColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    size: "0.5rem"
---

# Design System: moisesrj.dev

## Overview

**Creative North Star: "The Sentence That Lights Up"**

The whole site is set in one variable grotesque on near-white paper, and the type carries all the energy. The signature move is the hero: a single line of three clauses that light up in order, each one shifting from pale, light and condensed to ink, heavy and wider, so the career reads as something adding up rather than starting over. Everything below that line is quiet hairline structure. Rows of facts sit on thin rules, with dates in a narrow left column and content on the right.

The page is sparse: large display type, generous section breaks, and no surfaces. Depth, colour and decoration are rationed so the type is never upstaged. The one vermilion means "now" or "this is me". Wit comes from microcopy, motion and a hidden alien, not from the visual system.

There are no cards, no drop shadows, no decorative colour gradients and no costume. The dark scheme follows the OS through `prefers-color-scheme`, with no toggle.

**Key Characteristics:**
- One variable family (Bricolage Grotesque) uses its weight, width and optical-size axes as expressive material.
- A near-monochrome neutral ramp with one vermilion accent kept for "now", the brand dot, selection and focus.
- Hairline-row grammar: content lives on 1px top rules, not in containers.
- Motion settles on an expo-out curve, and reduced motion always shows the final state.
- A two-column fact row (3fr meta / 9fr content) from 768px up, stacked below that.

## Colors

The palette is graphite on warm-neutral paper with one hot vermilion. Every colour is a space-separated RGB channel custom property (`--paper`, `--ink`, `--ink-soft`, `--unlit`, `--rule`, `--accent`), redefined under `prefers-color-scheme: dark` and consumed as `rgb(var(--x) / alpha)` through Tailwind.

### Primary
- **Signal Vermilion** (accent; dark scheme: accent-dark): Marks the present and nothing else. It is the brand dot in the nav, the "now" dot after the current employer, the lit "AI" stage in the hero index and the "AI" layer title in the approach section. It also underlines one word of the hero line ("software" / "Software"), fading in once the whole line is lit. It is also used for text selection and the focus outline. In the light scheme it reaches about 3.8:1 on paper, so use it only on large or bold type and on non-text marks.

### Neutral
- **Graphite Ink** (ink / ink-dark): Headlines, body, lit clauses, active nav underline wipes, and the email fill on hover.
- **Soft Graphite** (ink-soft / ink-soft-dark): Secondary text, including dates, locations, descriptions and the footer line.
- **Unlit Grey** (unlit / unlit-dark): The resting colour of clauses and stages that have not lit yet, plus the scrollbar thumb. It sits below body-text contrast on purpose (about 3.4:1 on light paper), so use it only for display-size or bold large type in a temporary state.
- **Hairline** (rule / rule-dark): Every 1px row rule, the 2px resting bar above stage links, the monogram ring and the link underline at rest.
- **Paper** (paper / paper-dark): The single ground. It also serves as reversed text on the email hover fill and on selection.

### Named Rules
**The Now Rule.** Vermilion means "present tense" or "this is the brand". Use it for the current stage, current employer, brand dot, selection and focus. Never use it for a decorative fill, a button or a section heading.

**The Unlit Rule.** Unlit grey is a state, not a text colour. It marks something that is about to become ink. Never use it to set body copy.

## Typography

**Display Font:** Bricolage Grotesque Variable (with system-ui, sans-serif), self-hosted via `@fontsource-variable/bricolage-grotesque` (standard axes: weight 200 to 800, width 75% to 100%)
**Body Font:** The same family, with `font-optical-sizing: auto`.

**Character:** A single grotesque does every job. Display sizes sit at weight 700, condensed to 88% width with tight negative tracking, so headlines read dense and loud. Text sizes relax to normal width and the family's small optical size.

### Hierarchy
- **Hero** (700, clamp(2.6rem, 8.6vw, 8.5rem), 0.96, 88% width): The home hero line only. Its three clauses each sit on their own line.
- **Display** (700, clamp(2.6rem, 6.6vw, 6rem), 0.98, -0.035em, 88% width): Page H1 on /projects, /talks and 404.
- **Headline** (700, clamp(2rem, 4vw, 3.25rem), 1, -0.03em, 88% width): Section titles (Experience, Projects, Latest talks, Education, contact "Let's talk.") and the three approach layer titles.
- **Title** (600, 1.5rem, tight, -0.02em): Company and project names in rows. **Title-sm** (600, 1.25rem, -0.015em) is for talk and education names.
- **Lead** (400, 1.2rem): The one-line page description under a display H1, max 48ch, in soft graphite.
- **Body** (400, 1.0625rem, 1.55): Running text. Measure is capped at 38ch to 68ch depending on context (52ch in rows, 68ch for detail lists).
- **Label** (400, 0.85rem, tabular figures): Small meta labels. Dates throughout (row meta, talk years) use tabular figures at body size.

### Named Rules
**The One Family Rule.** Contrast comes from the variable axes (weight, width, optical size), never from a second typeface. Do not add a serif, a mono or a second display face.

**The Lighting Rule.** On the home hero, clauses animate colour, weight and width together (unlit, 380, 78% to ink, 700, 88%) over 1.1s on `cubic-bezier(0.16, 1, 0.3, 1)`. Under 40rem the weight and width stay fixed at 700 and 88% and only the colour lights, so lines do not rewrap. Under reduced motion the line renders fully lit.

## Layout

Every horizontal band is one `page-x` container: centred, max width 88rem, with side padding of 20px, then 40px from 640px and 64px from 1024px. Nothing breaks out of it.

The page rhythm is vertical and generous. Sections open 96px apart (128px from 640px). The section title sits 48px above its list. The footer is set off by 128px to 160px and opens on its own hairline with 64px above the content. The home hero fills the viewport (100svh minus the nav) and pins identity bottom-left and the stage index bottom-right from 1024px; below that the stage index stacks under the identity. Below 40rem the hero line grows to fill the column (calc(15vw - 6px), so "product-minded" spans the width), the hero keeps the top/bottom split but caps at 36rem so no void opens on tall phones, and the monogram shrinks to 3.5rem, top-aligned with the identity text.

Fact rows use one grid: stacked on mobile, and from 768px a `3fr / 9fr` split with a 48px column gap. Meta (dates, status) goes on the left and content on the right. The approach section breaks the row grammar on purpose: from 768px it is three equal columns (Craft, + Product, + AI) divided by hairlines, each holding only a headline-size title and a one-line subtitle; on mobile the columns stack with a rule between them. Inside a row, the title block and its links sit on the same baseline and wrap with `space-between`.

Breakpoints are Tailwind defaults (640, 768, 1024px) plus a 40rem max-width query for component-level mobile changes.

## Elevation & Depth

The system is completely flat. There are no box-shadows, no tonal surface layers and no blur. Hierarchy comes from scale, weight and the hairline rules. The only things that rise are stroke weights on interaction (a 2px underline wipe and a 2px stage bar) and the email link's ink fill on hover.

### Named Rules
**The Hairline Rule.** Structure is a 1px top rule in the hairline colour on every row, plus a closing bottom rule on the list. When a group needs separating, add a rule, not a container.

## Shapes

Edges are square by default, because rows and sections have no corners to round. Rounding is used only in two places. Fully round pills (999px) are for small marks: the brand dot, the now dot, and the monogram or portrait disc. A 2px radius softens the focus outline. Lines are the main geometric material: 1px rules, 2px stage bars and underline wipes, and 1.5px strokes for the details plus/minus. Icons are one hand-drawn SVG arrow (16px viewBox, 1.6 stroke, round caps), rotated -45deg for external links.

## Components

### Links
- **Inline link:** Ink text with an underline in the hairline colour (0.06em thick, 0.18em offset). On hover the underline turns ink over 200ms.
- **Directional link** ("All projects"): An inline link plus the SVG arrow pointing right, which nudges 0.15em forward on hover.
- **External link:** Same as the inline link, plus the arrow rotated up-right and a screen-reader "(opens in a new tab)" suffix with row context.
- **Focus:** A 2px vermilion outline at 3px offset with a 2px radius, applied globally.

### Navigation
- **Brand:** A vermilion dot plus the name in weight 600. On hover or focus, the dot scales to zero, a 👽 spins in from scale 0 and -30deg, and a soft-graphite "Hi, earthling" slides in (hidden under 40rem). The motion uses `cubic-bezier(0.16, 1, 0.3, 1)` over 350ms to 450ms.
- **Nav links:** Body-size ink text with no underline at rest. A 2px ink bar wipes in from the left on hover and stays on for `aria-current="page"`.

### Fact Row (signature)
- **Structure:** A list item with a 1px hairline top rule, 24px vertical padding (28px for experience), and the 3fr/9fr meta/content grid.
- **Meta column:** Dates in soft graphite with tabular figures, or a status ("Active" / "Archived").
- **Content:** A title (or title-sm), a soft-graphite description capped at 52ch, and links aligned to the baseline on the right.
- **Experience variant:** Consecutive roles at one employer merge into a single row ("Role → Role"). The current employer gets a 0.5rem vermilion now-dot after the name. Details fold into a native `<details>` whose marker is a drawn plus that turns into a minus (1.5px bars, rotating 90deg).

### Stage Index (signature)
- **Structure:** Three stage links, each at least 6.5rem wide (under 40rem they share the row equally instead, so the index never forces sideways scroll), with a 2px top bar, and a name (1.35rem, 700), with no dates: the stages are layers of mindset that accumulate, not eras. They double as anchor navigation into the approach section, where every stage after the first is prefixed with an unlit "+".
- **States:** Unlit means unlit text over a hairline bar. Lit means ink text over an ink bar. The final stage, once lit, turns its name and bar vermilion. Lighting tracks the hero clause sequence (0.9s transitions), and hovering underlines the name at 2px.

### Email Link
- **Style:** The address at clamp(1.4rem, 3.4vw, 2.4rem), weight 600, -0.02em tracking, with a 0.08em ink underline drawn as a background.
- **Hover:** The underline grows into a full ink fill and the text turns to paper (400ms expo-out). It is the site's only filled interactive state.

### Monogram / Portrait
- A 5.5rem round slot. When no photo exists it shows the initials at 1.6rem/700 inside a hairline ring. It must never show a stock or generated face.

### Share Card
- `public/og.png` (1200×630) is the hero line on paper with the name and role, rendered from `scripts/og/card.html` by `node scripts/og/render.mjs` with the self-hosted Bricolage file. Re-render it whenever the hero copy changes.

### Easter Eggs
- The 👽 appears in only two places: the brand hover and the 404 page, where it floats 0.6rem up with a -4deg tilt on a 3.2s ease-in-out loop that stops under reduced motion. Keep it rare.

## Do's and Don'ts

### Do:
- **Do** build every new list as hairline fact rows: a 1px rule above each item, a closing rule below the list, and the 3fr/9fr grid from 768px.
- **Do** get hierarchy from Bricolage's axes: 700 at 88% width with negative tracking for display sizes, and 400 at normal width for text.
- **Do** keep vermilion to the present tense (the current stage or employer), the brand dot, selection and focus.
- **Do** use tabular figures for every date and year.
- **Don't** date the Craft / Product / AI stages; they are accumulated mindset, not periods.
- **Do** animate with `cubic-bezier(0.16, 1, 0.3, 1)` and give every animation a `prefers-reduced-motion` path that shows the final state.
- **Do** set every surface inside the `page-x` container (max 88rem; 20px, 40px and 64px gutters).
- **Do** use the single SVG arrow for direction and for external links, and inline it so it inherits `currentColor`.

### Don't:
- **Don't** wrap content in cards, tiles or panels with backgrounds, borders on all four sides, or radii.
- **Don't** use box-shadows, blur or decorative colour gradients. A single-colour `linear-gradient` used only to draw an underline wipe or fill is the allowed exception.
- **Don't** add a second typeface, an icon font or glyph icons. The arrow is the whole icon set.
- **Don't** use vermilion for buttons, headings, backgrounds or emphasis that does not mean "now".
- **Don't** set body copy in unlit grey, and don't put vermilion on small regular-weight text in the light scheme.
- **Don't** put small uppercase labels (eyebrows) above section titles. Sections open directly on their headline.
- **Don't** spread the 👽 beyond the brand hover and 404.
