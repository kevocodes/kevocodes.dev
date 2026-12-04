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
- S8. Maintenance: CI on every PR (typecheck, build, Lighthouse budgets, link check, a11y) and Renovate or Dependabot for dependencies.

## Tasks

- [ ] T1 (S1, S3, S6) Scaffold Astro + i18n routing, brand tokens, fonts, base layout, Home/About/Talks/404. Route: inline.
- [ ] T2 (S1, S2, S3) Content pipeline: MDX collections paired by translation, Shiki brand theme, RSS, sitemap + hreflang, Pagefind, OG images. Route: inline.
- [ ] T3 (S2) AI-agent SEO and JSON-LD: llms.txt, llms-full.txt, .md endpoints, robots.txt. Route: inline.
- [ ] T4 (S4, S5) Newsletter: Listmonk + Resend SMTP, subscribe endpoint with double opt-in, per-language lists. Route: inline.
- [ ] T5 (S4) Umami analytics and giscus comments. Route: inline.
- [ ] T6 (S8) CI: GitHub Actions quality gates and dependency updates. Route: inline.
- [ ] T7 (S4) Deploy: Dockerfile, Dokploy apps (site, Listmonk, Umami, Postgres), domains, backups. Needs Dokploy access from the user. Route: inline.
- [ ] T8 (S7) Design polish with the approved skills (installed: Emil Kowalski web skills, Impeccable 4.13.1 in .claude/skills). Route: inline.

## Log

- L1 (2026-12-04) User: "Respecto a la página, quiero pensarla bien, cranearla de una vez para que tenga todo, blog, newsletter, todo todo, optimizado para SEO, SEO de ai agents, etc. todo optimizado y que sea excelente! pero monta toda la infra que sea necesaria mantenerla. Para el deploy será en mi dokploy"
- L2 User picked bilingual: "Bilingue".
- L3 Architecture proposed (Astro, MDX, Listmonk + Resend, Umami, Pagefind, giscus, Dokploy). The user did not object; Astro chosen over Next.js for a content site.
- L4 Skills reviewed. Taste and Hallmark rejected: they overlap and impose their own aesthetic. Emil Kowalski installed (web skills only, Markdown). Impeccable was paused because its launcher downloads and runs a binary; the user approved after seeing the trade-off ("Dale, instalalo"). The user already had the engine 0.1.11; the skill needs 0.1.35, which downloads on first run, checksum-verified.
