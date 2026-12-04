---
version: 1
slug: "src-components-homepage-astro"
primary_target: "src/components/HomePage.astro"
related_targets: ["src/components/AboutPage.astro","src/components/Header.astro","src/components/Footer.astro"]
---

# Home (Persuade)

Scope: home page in both languages; the world extends to header, footer and about. Visitor mode: Persuade.
Audience and job: developers, peers and potential collaborators arriving from a shared profile. They want to know who Kevin is and what he does, and to contact him if the profile interests them. The blog and newsletter are secondary.
Proof and content: bio.long, the four areas, the stance line, latest writing and talks when present. No projects for now. Never invent claims.
Constraints: brand tokens (pixel blue #1F6BFF, ink #0B0D12, surface #F6F6F3), Sora and JetBrains Mono, the logo files never retyped, WCAG 2.2 AA, works without JS, prefers-reduced-motion.

## Direction contract

THESIS: The page is the kevocodes pixel grid, and the blue square is the one live cell: it marks focus and leads to contact. It refuses the category default, which is a centred hero, skill-icon rows and project cards.

OWN-WORLD:
- A full-bleed square-cell lattice: 1px lines on the ink ground, with unlit ghost cells always visible.
- Content snaps to whole cells.
- Pixel blue appears only on live cells.
- Sora 700 at poster scale. JetBrains Mono coordinate labels on leader lines.
- Square corners, no radii, no shadows, no gradients.
- A light theme mirrors the dark one on #F6F6F3.

STORY: The visitor learns who Kevin is, what he does (four areas, each saying what it holds up) and how he thinks (the stance). Writing and talks come next. The page closes on a contact block: the email copies in one click, plus LinkedIn and GitHub.

FIRST VIEWPORT:
- Nav at the top left, set in Sora: a mono nav would be the craft floor's "technical costume".
- "kevin" in Sora 700, about 40% of the width, with the blue square parked after it as a cursor.
- The short bio and the long bio below the name.
- On the right, a 2x2 block of area cells with AI lit.
- At the bottom left, under the bio, the lit contact cell with the email and a copy action. This is the primary action. The trail drops from the logo square into it.
- The wordmark's square is snapped to the lattice, so the k stem sits about 0.4 cell right of the text column. This is kept on purpose: the snapped square is the thesis.

FORM: grounded candidate 5 of 7, The pixel grid; seed:c04a1417a2c4b771.
- Raises: ghost cells and fixed places (seven-segment); mono annotations on leader lines (tensegrity); one continuous lit trail from the intro to contact (neon); interactions displace their neighbours once (ebru).
- Signature interaction: the square jumps cell to cell, swapping instantly with no sliding, to mark the focused area and the current section.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
