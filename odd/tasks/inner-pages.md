Objective: bring every page other than the home up to the home's pixel-grid design, and render the RSS feed as a branded page in browsers.
Branch: feat/site (fast-forward main, deploy through Dokploy) · Delivery: ask-on-risk · Checks: pnpm check, pnpm test, pnpm build, Playwright at 360/390/768/1440 in EN and ES, light and dark.

## Specs

- S1. Scope, user words (2026-12-04): "siento que elhome esta excelente, ahora al resto de la web quiero hacerlo asi de ogual de impresionante!" Approved direction: "Dale demosle asi, para que toda la app sea increible!"
- S2. Shared inner-page system, built once and used by every inner page:
  - A giant title snapped to the cell grid that ends in the pixel square, like the wordmark.
  - The blue route line with the pixel head that follows scroll.
  - The same two-way scroll reveals as the home (`data-rv`, `.in` / `.on`).
  - Respects prefers-reduced-motion and works without JavaScript.
- S3. Blog index and post:
  - On the post, the route line shows reading progress, passes the end mark and turns into the subscribe block right after it.
  - The table of contents uses the pixel marker.
  - A blue-block subscribe call, in the style of the home's contact block.
- S4. Designed empty states for Blog and Talks; production has no posts and no talks yet. Each empty state includes the newsletter signup. Never invent talks or posts. Also fix the empty table rows on Talks, which look like an error.
- S5. Newsletter page: the form in the style of the home's blue block. The confirmation page matches it.
- S6. 404: a visual play on the grid, with the square out of its cell. It currently shows both languages at once.
- S7. RSS, user words: "aqui ver que pasa con esta pagina". Today /rss.xml shows "This XML file does not appear to have any style information associated with it." Browsers must render a branded page that explains the feed and lists the posts; feed readers keep getting valid RSS. Applies to /rss.xml and /es/rss.xml.
- S8. The projects pages (/projects and /projects/[slug]) use the same system. They are not linked from the nav until the owner picks real projects.

## Tasks

- [x] T1 (S7) RSS: /rss and /es/rss pages in the new system, footer and blog links point there, and the raw feeds get a CSS stylesheet (XSLT is gone from Chrome 158). Route: inline.
- [x] T2 (S2) Shared inner-page system: page hero, route line, reveals. Route: inline. Commit cb6cc66.
- [x] T3 (S3, S4) Blog index with its empty state, plus the post page. Route: inline.
- [x] T4 (S4) Talks with its empty state. Route: inline.
- [x] T5 (S5) Newsletter page and its confirmation page. Route: inline.
- [x] T6 (S6) 404 page. Route: inline.
- [x] T7 (S8) Projects index and project page. Route: inline.

Route evidence: one parent session, units of one component each, sequential; no writer trigger applies (no parallel units launched together, no context backstop yet).

## Log

- L1 (2026-12-04) User: "si, hacelo vos cuando cambie el CV. Ahora bien, siento que elhome esta excelente, ahora al resto de la web quiero hacerlo asi de ogual de impresionante!"
- L2 Audit: the inner pages share a plain H1 + rule + panel. They lack the grid-snapped type, route line, reveals and blue blocks. In production, Blog, Talks and Projects are empty, so the empty state is the first impression. Talks renders empty table rows.
- L3 (2026-12-04) User approved the direction: "Dale demosle asi, para que toda la app sea increible! nada más que aqui ver que pasa con esta pagina" (screenshots: footer RSS link, then the raw XML at kevocodes.dev/rss.xml).
- L4 Finding: Chrome removed XSLT in Chrome 158 (2026-11-17, https://developer.chrome.com/docs/web-platform/deprecating-xslt), so an XSL feed page would not render in Brave or Chrome. Decision: an HTML /rss page plus a CSS stylesheet on the raw XML (XML + CSS still works). S7 now reads accordingly.
- L5 (2026-12-04) User mid-task: "Quitale el (pdf)" (CV link). Done in 6c2733b and deployed.
- L6 T2 done: lib/motion.ts holds reveal() and route(); the home uses route() with unchanged geometry (verified by path and arrival at 1440 and 390). Inner titles are 1.7 cells on a 2-cell line and end in .sq. Posts and projects use .page-head.long.
- L7 T3 done: the newsletter CTA is a blue block marked data-route-end; on a page with a route it waits as an outline and fills when the route arrives. Blog index has a lede, rows with a pixel that lands by the date, and always ends in the subscribe block. Empty state: a "// drafting" line with a blinking pixel cursor plus the existing empty copy, set big. Search is hidden when there are no posts. Pages that scroll less than 160px draw the whole route on open. Verified on the production build (empty) and in dev (fixture), at 390 and 1440, light and dark.
- L8 T4 done: Talks has a lede, an empty state drawn as a blank title slide (12×7 cells on wide screens, 4:3 on phones) with a pulsing corner pixel, and an invite ("Organizing an event?") that ends in the blue mail block the route fills. The empty ghost rows are gone. No talks were invented.
- L9 T5 done: both newsletter form variants are the blue block (route end). On the page the form comes first, with language cells restyled for the lit block, then "What you get" as three numbered cells. The confirmation page routes into its action. motion.ts draws the whole route on open when the end block is already on screen (home unaffected: verified close-mail not arrived at top).
- L10 T6 done: 404 renders per request (prerender = false) and speaks the language of the missing URL; verified on the production build (/es/nada → es, /nothing → en, both 404 + noindex). The title ends in an empty slot; the pixel lies rotated off the lattice in a 6×3 patch and snaps into a cell when the way home is hovered or focused. Fixed text vanishing on hover before the route arrives (404, Talks, and the existing home contact cell). The route draws on open when the end block is within 95% of the first screen.
- L11 T7 done: project cards reveal in pairs, the empty projects text is set big, and on a project page the route turns into the end mark (EndMark routeEnd). All tasks done; check 0 errors, 29 tests pass, build ok. Verified at 390 and 1440.
