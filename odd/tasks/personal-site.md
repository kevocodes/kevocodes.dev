Objective: kevocodes.dev, the bilingual personal site (blog, newsletter, SEO and AI-agent SEO), self-hosted on Dokploy with the infra to maintain it.
Branch: feat/site · Delivery: ask-on-risk · Checks: astro check, build, Playwright smoke, Lighthouse CI, link check (no unit runner yet).

## Specs

- S1. Scope: "quiero pensarla bien, cranearla de una vez para que tenga todo, blog, newsletter, todo todo". Pages: Home, Blog, About, Talks, Newsletter, 404.
- S2. Quality: "optimizado para SEO, SEO de ai agents, etc. todo optimizado y que sea excelente!"
  - Classic SEO: sitemap with hreflang, RSS per language, canonical URLs, JSON-LD (Person, WebSite, BlogPosting) and branded OG images.
  - AI-agent SEO: llms.txt, llms-full.txt, a .md version of every post, and a robots.txt that allows AI crawlers.
- S3. Language: "Bilingue". English at /, Spanish at /es/. Posts are paired by translation key; hreflang and a language switcher go to the counterpart. A post can exist in one language only, and then it has no switcher target. Assumption: AI-assisted translation that the user reviews.
- S4. Infra: "monta toda la infra que sea necesaria mantenerla. Para el deploy será en mi dokploy".
  - Services: site (Astro Node adapter, Docker), Listmonk + Postgres (newsletter, Resend as SMTP), Umami + Postgres (analytics).
  - Auto-deploy on push to main, TLS, and database backups.
- S5. Newsletter: double opt-in, one list per language, subscribe form on the site through a server endpoint (no Listmonk admin exposed publicly).
- S6. Brand: use kevocodes-brand tokens, Sora + JetBrains Mono (self-hosted), and the pixel motif as defined in design-system/project/README.md. No clichés and no face as protagonist. Not related to a job or job search.
- S7. Design skills from the user's tweets ("En esos twits hay skills que pueden servir"). Candidates: Impeccable, Emil Kowalski's skills, Taste Skill, Hallmark. Each one is read and approved by the user before install.
- S9. User feedback 2026-12-04: "siento demasiado simple todo, aparte no me da vibras de un portfolio. Otra cosa, siento que la información suena demasiado especifica en cosas que hago pero realmente no siento que describan el todo de lo que hago, siento demsiado enfocado". The site needs portfolio presence and a broader positioning than the AI-only copy. Scope 2026-12-04: full redesign of the visual world, user words: "arrancá con el rediseño del sitio, tiene que ser un diseño que lo vean y digan \"wow\" está a la altura de la calidad del dev".
- S8. Maintenance: CI on every PR (typecheck, build, Lighthouse budgets, link check, a11y) and Renovate or Dependabot for dependencies.

## Tasks

- [x] T1 (S1, S3, S6, S9) REOPENED by L13, redesign done (9baafac, 6486f72; DESIGN.md). Scaffold Astro + i18n routing, brand tokens, fonts, base layout, Home/About/Talks/404. Foundation done inline (18a1ea7). UI unit delegated to one bounded writer (trigger: long-session context backstop).
- [x] T2 (S1, S2, S3) Content pipeline: MDX collections paired by translation, Shiki brand theme, RSS, sitemap + hreflang, Pagefind, OG images. Route: inline.
- [x] T3 (S2) AI-agent SEO and JSON-LD: llms.txt, llms-full.txt, .md endpoints, robots.txt. Route: inline.
- [x] T4 (S4, S5) Newsletter: Listmonk + Resend SMTP, subscribe endpoint with double opt-in, per-language lists. Route: inline.
- [x] T5 (S4) Umami analytics and giscus comments. Umami 99bcf09 (delegated); giscus inline.
- [x] T6 (S8) CI: GitHub Actions quality gates and dependency updates. Route: inline.
- [ ] T7 (S4) Deploy: Dockerfile, Dokploy apps (site, Listmonk, Umami, Postgres), domains, backups. Route: inline. Site PARTIAL (14c1fae): Dokploy project kevocodes-site, app 1Q_UfjUhVViPBP5hUIo8F, git source main, domain kevocodes.dev. Pending: apex A record, push webhook, Listmonk, Umami, backups.
- [ ] T8 (S7) Design polish with the approved skills (installed: Emil Kowalski web skills, Impeccable 4.13.1 in .claude/skills). Route: inline.

## Log

- L1 (2026-12-04) User: "Respecto a la página, quiero pensarla bien, cranearla de una vez para que tenga todo, blog, newsletter, todo todo, optimizado para SEO, SEO de ai agents, etc. todo optimizado y que sea excelente! pero monta toda la infra que sea necesaria mantenerla. Para el deploy será en mi dokploy"
- L2 User picked bilingual: "Bilingue".
- L3 Architecture proposed (Astro, MDX, Listmonk + Resend, Umami, Pagefind, giscus, Dokploy). The user did not object; Astro chosen over Next.js for a content site.
- L4 Skills reviewed. Taste and Hallmark rejected: they overlap and impose their own aesthetic. Emil Kowalski installed (web skills only, Markdown). Impeccable was paused because its launcher downloads and runs a binary; the user approved after seeing the trade-off ("Dale, instalalo"). The user already had the engine 0.1.11; the skill needs 0.1.35, which downloads on first run, checksum-verified.
- L5 PRODUCT.md written (Impeccable init). Reader: "Both, equally" (AI builders in English, Spanish-speaking devs learning AI engineering).
- L6 Shape brief confirmed by the user ("demosle"):
  - Shared frame:
    - Header: small wordmark on the left; Blog, Talks, About and Newsletter; an ES/EN switcher that goes to the same page in the other language.
    - Footer: GitHub, LinkedIn, RSS and newsletter, closing with the pixel-square end mark.
    - Theme: light and dark follow the system, plus a manual toggle.
    - Pixel motif: end mark, bullets, separators ("Post ■ 5 min ■ RAG") and the reading-progress bar. Never loose decoration.
  - Pages:
    - Home: bio, the demo-to-production paragraph, latest posts, then the newsletter form. No photo, no tagline, no "hire me".
    - Blog: list by date, tag filter, Pagefind search, RSS link.
    - Post: title, date, reading time, tags; sticky TOC on wide screens; code with filename and a copy button; callouts; end mark; newsletter after the content; prev/next; comments; a "Read as Markdown" link.
    - About: what I do, right now, ask me about, stack, contact. No CV, nothing job-related.
    - Talks: title, event, date, slides, video.
    - Newsletter: what you get, the form, language choice, and the states pending confirmation, confirmed, already subscribed and error.
    - 404: bilingual, with a way back.
  - States: launch with at least one post; a post with no translation hides the language switcher.
  - Not wanted: face as protagonist, gradients, 3D, invented tagline, stock-image card grids, an animation on every section.
  - Needed from the user: talk title, event, date, slides and video.
- L7 Impeccable's concept tournament was skipped: the visual world is the established kevocodes-brand system, and Read surfaces build code-led. Craft floor, detect and shot are still used for verification.
- L8 T1 UI done by a delegated writer and verified by the parent: build (7 pages), check 0 errors, tests 3/3, impeccable detect [] (no findings). Dark theme checked by the writer; light theme checked by the parent on / and /es/about. Open: the /blog, /newsletter and RSS links stay dead until T2 and T4.
- L9 T2 done by a delegated writer and verified by the parent: build 9 pages, Pagefind indexes 2 languages, tests 9/9. The draft fixture is excluded from production. Follow-ups: a Shiki brand theme (github-light/dark for now); tags must be kebab-case.
- L10 T3 (019988d), T6 (7a9568d) and T4 (05a8b46) were written by parallel delegated writers and verified by the parent: tests 25/25, check 0 errors, Pagefind 11 pages.
  - T4 E2E ran against real Listmonk 6.2 + Mailpit: the confirmation email was received and resubscribe returned "exists".
  - Parent follow-ups: CI paths moved to dist/client (node adapter), a visible label on the search input (a pa11y failure found by T6), and noindex on the newsletter confirmed pages.
  - Open:
    - The Listmonk opt-in template needs a redirect to /newsletter/confirmed.
    - Rate limit is per process.
    - Check proxy client IP forwarding on Dokploy (T7).
- L11 Umami verified: E2E against a local Umami 2.20.2 recorded a pageview and a newsletter-submit event; no tracker when the env is unset. The Umami vars are build-time, so T7 needs them as Docker build args. Pending user decision: public or private GitHub repo (giscus needs a public repo with Discussions).
- L12 User: "Público, dale". Created public repo https://github.com/kevocodes/kevocodes.dev with Discussions on; pushed main and feat/site.
  - giscus uses the Announcements category and one thread per slug, shared by both languages. It lazy-loads and syncs with the theme.
  - The user must install the giscus GitHub App on the repo.
- L13 User (verbatim): "siento demasiado simple todo, aparte no me da vibras de un portfolio. Otra cosa, siento que la información suena demasiado especifica en cosas que hago pero realmente no siento que describan el todo de lo que hago, siento demsiado enfocado". T1 reopened.
- L14 (2026-12-04) User: "Dale, arrancá con el rediseño del sitio, tiene que ser un diseño que lo vean y digan \"wow\" está a la altura de la calidad del dev". T1 redesign starts with Impeccable new-work (world + concept round).
- L15 (2026-12-04) Redesign answers. Projects: "Por el momento ninguno". Home action: "Que me conozca, que vea lo que hago y si le llama mi perfil, contactarme para cualquier fin, lo relacionado al blog, newsletter y demas es importante pero no es el core". References: "no conozco ninguni". PRODUCT.md purpose and principle 1 updated.
- L16 (2026-12-04) User: "kevocodes es mi nombre con el que quiero que me identifiquen en el area tech, ya lo hace mucha gente, pero si necesitas usar mi nombre no uses solo Kevin, Soy Kevin Escobar". Hero now uses the real wordmark; personal mentions say Kevin Escobar.
- L17 (2026-12-04) T1 redesign built inline (route: inline, no writer trigger) as "La grilla de píxeles" (seed:c04a1417a2c4b771), commit 9baafac. Checks: astro check 0 errors, tests 25/25, build ok, first-viewport ok at 1440x900 and 390x844, detector []. Finish review pending.
- L18 (2026-12-04) Finish review (degraded reviewer via subagent): round 1 fix (8 items), round 2 six resolved and two partial, round 3 the reviewer listed two spacing items. Both were applied and verified by capture but not re-scored by the reviewer. DESIGN.md and .impeccable/design.json were written by the documenter. Non-home pages (blog index, post, talks, newsletter) inherit the lattice but were not redesigned.
- L30 (2026-12-04) User: "si publicalo". Site deployed to Dokploy (Dockerfile 14c1fae, main fast-forwarded from feat/site). Verified via 54.39.108.17: /, /es, /es/projects 200 over HTTPS with the Traefik default cert; Let's Encrypt waits for the A record. Not done: GitHub push webhook (auto-deploy), Listmonk (subscribe returns error), Umami (no tracker).
- L31 (2026-12-04) User: "si hagamoslo de una! respecto al registro, yo tecuerdo haber conrcyado cloudflare ya para que podas hacerlo vos desde dokploy". The Cloudflare token in Dokploy (Traefik DNS challenge) is scoped to tekit.app only, so the apex record stays with the user; *.kevocodes.dev already has a wildcard A. Deployed Umami (compose g_T_Qfm2d-nhFJL4elnR3, stats.kevocodes.dev, 8e664c8 + healthcheck fix) and Listmonk (compose DZvilRSGsFGnsO9FxX7vA, lists.kevocodes.dev), both healthy with Let's Encrypt certs. Pending on the user: apex A record, Umami password change + website ID, Listmonk admin + root URL + Resend SMTP + EN/ES list UUIDs. No backup destination exists in Dokploy yet.
