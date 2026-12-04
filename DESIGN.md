---
name: kevocodes.dev
description: The kevocodes pixel grid. A square-cell lattice where one blue square is the only live cell.
colors:
  pixel: "#1F6BFF"
  on-pixel: "#FFFFFF"
  link-light: "#1A5BE0"
  link-dark: "#6B9EFF"
  surface-light: "#F6F6F3"
  surface-dark: "#0B0D12"
  surface-raised-light: "#FFFFFF"
  surface-raised-dark: "#15181F"
  ink-light: "#111111"
  ink-dark: "#F6F6F3"
  ink-muted-light: "#5C606B"
  ink-muted-dark: "#8A8F9A"
  line-light: "#E4E5E8"
  line-dark: "#24272E"
  lattice-light: "#E9E9E4"
  lattice-dark: "#15181E"
typography:
  poster:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "calc(var(--cell) * 1.7)"
    fontWeight: 700
    lineHeight: "calc(var(--cell) * 2)"
    letterSpacing: "-0.04em"
  statement:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "calc(var(--cell) * 0.78)"
    fontWeight: 700
    lineHeight: "var(--cell)"
    letterSpacing: "-0.03em"
  h1:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 4vw + 0.5rem, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  bio:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: "calc(var(--cell) * 0.75)"
  nav:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1
  label-mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
  sm: "4px"
  md: "8px"
  lg: "16px"
  pixel: "8%"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  "12": "48px"
  "16": "64px"
components:
  live-cell:
    backgroundColor: "{colors.pixel}"
    size: "1 cell"
  ghost-cell:
    backgroundColor: "{colors.surface-light}"
    textColor: "{colors.line-light}"
  contact-cell:
    backgroundColor: "{colors.pixel}"
    textColor: "{colors.on-pixel}"
    rounded: "{rounded.none}"
    padding: "0 0.4 cell"
  area-cell:
    backgroundColor: "{colors.surface-raised-light}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.none}"
    padding: "0.3 cell"
  area-cell-selected:
    backgroundColor: "{colors.pixel}"
    textColor: "{colors.on-pixel}"
  net-cell:
    backgroundColor: "{colors.surface-raised-light}"
    textColor: "{colors.ink-light}"
  net-cell-hover:
    backgroundColor: "{colors.ink-light}"
    textColor: "{colors.surface-light}"
  copy-button:
    backgroundColor: "transparent"
    textColor: "{colors.on-pixel}"
    rounded: "{rounded.none}"
    padding: "6px 8px"
---

# Design System: kevocodes.dev

## Overview

**Creative North Star: "The Pixel Grid"**

The whole site sits on one square-cell lattice, the kevocodes pixel grid. Every page is drawn on 1px lattice lines with unlit "ghost" cells always visible. Content snaps to whole cells, and the blue square from the wordmark is the one live cell: it marks where the reader is and leads to contact. Everything else is quiet ink on a neutral surface.

The system replaces an older plain look. It is flat and square: no radii on lattice blocks, no shadows (apart from two 1px hairlines framing the reading column), no gradients. Pixel blue is rationed to live cells, the contact block, the selected area and small square markers. Type is Sora at poster scale for statements, with JetBrains Mono only for coordinates, stacks and dates.

Home runs full-bleed on the lattice. Every other page reads in a solid column snapped to the same lattice.

**Key Characteristics:**
- One lattice for every page, driven by `--cols`, `--cell`, `--off`.
- Light and dark themes share one structure; only tokens change.
- Pixel blue marks "live"; it never fills long-text backgrounds.
- Filled blocks sit 1px inside their cells so the lattice line stays visible.
- Motion is stepped (instant swaps, no sliding) and fully gated by reduced motion.

## Colors

A neutral-first palette with one strong blue, taken from the kevocodes-brand tokens. Dark is selected by `prefers-color-scheme` or `data-theme="dark"`; `data-theme="light"` forces light. Names below point at the frontmatter tokens, which are normative.

### Primary
- **Pixel Blue** (`pixel`): the live cell, contact block, selected area cell, trail cells, focus ring, text selection, caret, square bullets and the wordmark's square. Same value in both themes.
- **On Pixel White** (`on-pixel`): text and icons on a Pixel Blue fill.
- **Link Blue** (`link-light` / `link-dark`): links and hover text. Use this, not `pixel`, for normal-size blue text.

### Neutral
- **Surface** (`surface-light` / `surface-dark`): page ground and the reading column.
- **Raised Surface** (`surface-raised-light` / `surface-raised-dark`): area cells at rest and social cells.
- **Ink** (`ink-light` / `ink-dark`): main text; also the hover fill of social cells and the close-mail hover.
- **Muted Ink** (`ink-muted-light` / `ink-muted-dark`): secondary text, mono annotations, scrollbar.
- **Line** (`line-light` / `line-dark`): the ghost outline of the unlit slot cell.
- **Lattice** (`lattice-light` / `lattice-dark`): the 1px grid lines and the reading-column hairlines. Barely off the surface on purpose.

### Named Rules
**The Live Cell Rule.** Pixel Blue means "live": the reader's position, the primary action, the selected item. If a blue block is not one of those, remove it.
**The Rationed Blue Rule.** Blue never becomes a large ground behind long text. The only large blue fills are the contact cell and the selected area cell, both short copy.

## Typography

**Display and Body Font:** Sora (fallback system-ui, sans-serif), loaded as `--font-sora`.
**Label/Mono Font:** JetBrains Mono (fallback ui-monospace), loaded as `--font-jetbrains`.

**Character:** Sora is the logo's own face, so the page reads as one voice. Mono appears only where the content is a coordinate, a stack or a date.

### Hierarchy
- **Poster** (700, `calc(--cell * 1.7)`, line `2 cells`, -0.04em): the closing "contact" heading.
- **Statement** (700, `calc(--cell * 0.78)`, line `1 cell`, -0.03em): the stance lead.
- **H1** (600, `clamp(1.75rem, 4vw + 0.5rem, 2.5rem)`, 1.15): reading-page titles.
- **H2** (600, 1.75rem, 1.2): reading-page sections; on home, section headings use `max(1.25rem, cell * 0.5)`.
- **Title** (600, 1rem, 1.25): area names.
- **Body / Bio** (400, 1rem at 1.625 on reading pages; 0.9375rem, 1.0625rem from 700px, on home, with line height of 0.75 cell, 0.5 cell from 1024px so lines fall on cell fractions).
- **Nav** (400, 0.875rem).
- **Mono label** (400, 0.75rem to 0.875rem, tabular-nums for dates and readouts).

### Named Rules
**The Cell Baseline Rule.** On home, line heights are fractions of `--cell` so text rows land on the lattice. Reading pages use ordinary line heights inside a column snapped to whole cells.
**The Mono Is Data Rule.** JetBrains Mono is for stacks, dates, addresses and lattice readouts only, never for navigation or headings.

## Layout

The lattice is `.world`: background lines drawn with two 1px linear gradients.

- `--cols` per breakpoint: 12 (default), 22 (700px+), 24 (1200px+), 28 (1600px+), 34 (2100px+).
- `--cell: round(down, 100cqi / --cols, 1px)`: a whole number of pixels so lines never blur. `body` is the inline-size container.
- `--off: (100cqi - cols * cell) / 2` centres the grid; the line background is offset by `--off`.
- `--lattice` is the line colour.
- `.cells` is a row of the lattice: `grid-template-columns: repeat(--cols, --cell)`, rows of one cell, width `cols * cell`, left margin `--off`.

Home is `main.bleed`, with sections (`hero`, `stance`, `writing`, `close`) each a `.cells` grid. First viewport: wordmark, who line, bio, the lit contact cell at bottom left, social cells, a 2x2 block of area cells. From 1200px text sits left and areas right, and the trail drops from the logo square to contact. Reading pages are `main.reading`: a solid-surface column `min((cols - 2) * cell, round-down 72rem to cells)`, centred on a cell boundary, with `1px` lattice hairlines on both sides, one cell of padding, a lit cell at the top-left, and a script that rounds its height up to whole cells so the footer stays on the lattice.

Spacing tokens (`--space-1` to `--space-16`: 4, 8, 12, 16, 24, 32, 48, 64px) serve small gaps and reading-page rhythm; lattice work uses cells.

### Cell-snapping rules
- Every block occupies whole cells (grid column and row spans).
- Filled blocks (contact, area, social, close-mail, ghost slot) get `margin: 1px 0 0 1px` so the fill sits 1px inside its cell and the lattice line remains visible.
- Text inside cells is inset by fractions of a cell (0.3 for areas, 0.4 for the contact cell).

### The live cell and gutter slot
Column 1 of each section holds a `.slot`. At rest it is a ghost (inset 1px `--line` outline). The `.on` slot is a solid Pixel Blue cell. An IntersectionObserver (root margin `-45% 0`) lights exactly one section's slot at a time, swapping instantly. Hero starts lit. Footer carries an `end-mark` slot in its right gutter.

### Wordmark geometry
The hero wordmark is the real SVG, inlined; letters use `currentColor`, the square gets `var(--pixel)`. It is placed in cell units: width `k * 10.40449 cells`, left `sq-col * cell - k * 3.53652 cells`, top `sq-row * cell - k * 0.479401 cells`. Below 700px `k = 1`, `sq-col = 4`: the square is snapped to 1x1 cell. From 700px `k = 2`, `sq-col = 8`: the square is 2x2 cells. Snapping the square leaves the "k" stem about 0.4 cell right of the text column; this is kept on purpose. On non-home pages the header shows the wordmark as an image (120x18 attributes, 112px wide) with a dark-theme reversed file.

## Elevation & Depth

Flat. Depth comes from tonal steps only: surface, raised surface, ink, pixel. The sole box-shadows are the 1px `--lattice` hairlines beside the reading column and the inset 1px outline of the ghost slot. Hover shifts fill, never lifts.

### Named Rules
**The Flat Cell Rule.** No drop shadows, glows or gradients. A cell is either lit, raised, or ghost.

## Shapes

Square. Lattice blocks have no radius and are 1px inset in their cells. The one exception is the small square marker (list bullet 8x8, separator 6x6, `border-radius: 8%`), which follows the wordmark square's 8% corner. Active nav link gets a 6x6 square at its bottom-left. Arrows and icons use square line caps.

## Components

### Contact cell
The primary action. A Pixel Blue block (2 cells tall, 8 to 9 cells wide) with an arrow call to action in Sora 700 and the address in mono. Arrow nudges 4px right on hover. Focus: 2px `on-pixel` outline inset 6px. A `copy` button (hidden until the clipboard API exists) sits bottom right: transparent with 45% `on-pixel` border, inverts to white on blue on hover and while `data-state="done"` (1.6s, label swaps to the "copied" text).

### Social cells
LinkedIn and GitHub are raised-surface cells with an icon; hover inverts to ink fill with surface icon.

### Area cells
Four radio-driven cells (product, backend, infra, AI) in a 2x2 block. Rest: raised surface with Sora 600 name and mono stack. Hover: 14% blue mixed into raised surface. Selected: Pixel Blue fill, `on-pixel` text. Focus: 2px ink outline inset 4px. Choosing an area shows its note below with a leader-square marker. Works without JS.

### Navigation
Sora 0.875rem links in ink; hover to Link Blue; current page gets the 6x6 square. On home the nav sits top-left in place of the wordmark. Tools: language switch (uppercase code, 600) and a 36px theme toggle (half-filled square icon). The theme choice is stored in localStorage as `theme`.

### Writing list and close
Post rows are one cell tall: title left, mono date right; hover turns the row Link Blue. The close block is a poster-size heading plus a Pixel Blue mail cell that inverts to ink on hover.

### Annotations (home, 1200px+)
Mono readouts report real lattice measurements (`cols x cellpx`, and the square's size in px) beside a short leader line, populated by script from the computed lattice.

### Footer
A row of ink links on the lattice, with the end-mark slot in the last gutter cell.

### Motion
- **Blink:** the wordmark square blinks once, 1.1s `steps(1, end)`.
- **Trail:** seven cells in column 10 (1200px+, row 4+i, alpha 16% to 76% of Pixel Blue) each flash full blue once, 140ms steps, delay `700ms + i * 90ms`.
- **Note nudge:** a revealed area note enters from 0.5 cell right, 180ms `steps(2, end)`.
- **Hover:** color transitions 120ms `cubic-bezier(0.23, 1, 0.32, 1)`; arrow translate 200ms same curve.
- **Reduced motion:** blink, trail flash, note nudge and color transitions are wrapped in `prefers-reduced-motion: no-preference`. With reduced motion everything is static; the trail stays visible at rest.

## Do's and Don'ts

### Do:
- **Do** place every block on whole cells and inset filled blocks 1px (`margin: 1px 0 0 1px`).
- **Do** express sizes as fractions of `--cell` on home so text lands on the lattice.
- **Do** use the real wordmark SVG files; recolour only through the inlined `currentColor` and `var(--pixel)` hooks.
- **Do** keep exactly one lit gutter slot per page view, swapping instantly.
- **Do** gate every animation in `prefers-reduced-motion: no-preference` and keep the page usable without JS.
- **Do** use Link Blue for blue text and Pixel Blue only for fills and markers.

### Don't:
- **Don't** add radii to lattice blocks, drop shadows, glows or gradients.
- **Don't** fill large areas or long text backgrounds with Pixel Blue.
- **Don't** retype the wordmark in a font, or recolour its square or letters with other colours.
- **Don't** use mono for navigation or headings.
- **Don't** slide or ease the live cell between positions; it jumps.
- **Don't** put a section off the lattice: a reading column or footer that ends mid-cell is a defect.
- **Don't** use the older plain look: centred hero, skill-icon rows, project cards.
