# SEO, agent SEO and performance

Objective: improve classic SEO, discoverability by AI agents and load performance of kevocodes.dev, measured before and after.
Branch: feat/site (fast-forwarded to main per deploy). Delivery: deploy per verified slice. Tests: `pnpm test`, `pnpm check`, `pnpm build`, Lighthouse mobile on the live site.

## Specs

- S1 User: "ahora la parte de SEO, SEO de agentes, optimizacion y rendimiento, centremonos en eso".
- S2 Classic SEO: sitemap lists only real pages; titles and descriptions say who and what; structured data identifies the person.
- S3 Agent SEO: llms.txt and llms-full.txt describe the person, the work and every published page; talks and videos have Markdown twins like posts.
- S4 Performance: text responses compressed; only critical fonts preloaded; no Lighthouse regressions.
- S5 Accessibility found by the audit: every button has an accessible name.

## Baseline (2026-12-04, live, Lighthouse 12 mobile)

| Page | Perf | A11y | BP | SEO | LCP |
| --- | --- | --- | --- | --- | --- |
| / | 99 | 94 | 100 | 100 | 2.0 s |
| /es/blog | 97 | 100 | 100 | 100 | 2.0 s |
| /es/talks | 93 | 100 | 100 | 100 | 2.5 s |

Findings: no compression on any response (home HTML 27.8 KB raw); 6 font files preloaded; `/preview/home` (404 in production) in the sitemap; home title "kevocodes" (9 chars) and description 39 chars; Person JSON-LD named "kevocodes" only; copy-email button without an accessible name on mobile; llms.txt says "Talks", lists no talks, llms-full.txt is empty without posts. Hashed `/_astro/` assets already have `max-age=31536000, immutable`.

## Tasks

- [x] T1 S2,S4,S5 Sitemap without /preview; preload only Sora 400/700 latin; copy button name. Route: inline.
- [x] T2 S3 llms.txt / llms-full.txt rework; Markdown twins for talks and videos. Route: inline.
- [x] T3 S2 Home title/description and Person identity (Kevin Escobar, alias kevocodes). Route: inline. RED: person test failed on name 'kevocodes'; GREEN: 40/40.
- [x] T4 S4 Compression: `kevocodes-site-compress` middleware on the websecure router of the app's Dokploy Traefik config (server-side, not in the repo; backup in the session scratchpad). Live: home 27,852 B raw -> 8,051 B gzip. Route: inline.
- [x] T5 S1-S5 Re-measure live (Lighthouse 12 mobile): /, /es/blog, /es/talks all 100/100/100/100, LCP 1.2 s, 81-84 KiB (baseline 99/94, 97, 93; LCP 2.0-2.5 s; 148 KiB). Route: inline.

## Log

- L1 (2026-12-04) User: "ahora la parte de SEO, SEO de agentes, optimizacion y rendimiento, centremonos en eso"
- L2 Audit done (baseline above). Correction: a HEAD request showed `max-age=0` on assets; a real GET shows immutable caching, so caching needs no change.
- L3 T1+T2 done: sitemap filter, 2 font preloads (was 6), copy button aria-label; llms.txt with about, talks and CV links; llms-full with about + talks + posts; talk .md twins with rel=alternate. Tests: RED (missing talkTwin export) then GREEN 39 pass.
- L4 2026-12-04 user, on applying the real name to the home title, description and Person JSON-LD: "dale". Title 63/67 chars, description 126/143 chars; WebSite name stays kevocodes.
- L5 2026-12-04 user: "dale activalo." Compression on; http still 301s to https; assets keep immutable caching.
- L6 2026-12-04 user: "otra cosa, por que cada deploy ralla el ci/cd?" Causes: CI checked the static dist/client while /talks renders per request (404 in Lighthouse, link check, pa11y); /about no longer exists; pa11y 9 counts axe needs-review results (text over the grid gradient) as errors and measured mid-animation. Fixed in the CI commit; local pa11y 8/8, Lighthouse 99-100 on /, /es, /blog, /talks.
- L7 2026-12-04 feature closed: all tasks done, CI green on main.
