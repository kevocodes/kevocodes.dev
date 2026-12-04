# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 with MDX content collections, deployed as a Docker image on the owner's Dokploy server. Newsletter on self-hosted Listmonk with Resend as SMTP; analytics on self-hosted Umami.

## Users

Two audiences, weighted equally:

- **Builders (English):** developers shipping real products who want them to hold up in production, across web, backend, infrastructure and AI.
- **Spanish-speaking developers learning AI engineering (Spanish):** developers moving into the field who want clear explanations backed by real code.

Readers arrive from a shared post (LinkedIn, X, Bluesky, daily.dev, dev.to), from search, or from an AI assistant that cites the site. Most arrive on a single article, not the home page.

## Product Purpose

kevocodes.dev is the owned home of the kevocodes personal tech brand, and every social profile points back to it. Its core job, in the owner's words: a visitor gets to know him, sees what he does, and, if the profile interests them, contacts him for any purpose. The writing, the newsletter and the talks matter but are not the core. Success means a visitor understands who he is and how he works within seconds, and reaches out.

## Positioning

A software engineer who builds whole products, frontend to infrastructure and AI, and writes about making them hold up in production. Every post is written by someone who builds with these tools, shows the real code and admits the trade-offs.

## Operating Context

- Posts are written in MDX in the repository and published in English and Spanish. A post and its translation share a slug (`/blog/x` and `/es/blog/x`). Some posts may exist in one language only.
- Each post is reshared to LinkedIn, X, Bluesky, dev.to and daily.dev with a link back to the canonical URL.
- AI assistants and crawlers are a first-class reader: every post is also available as Markdown, and the site publishes llms.txt.

## Capabilities and Constraints

- Pages: home (it is also the about page; `/about` redirects to it), blog index, post, talks, newsletter, 404, in both languages. A dev-only `/preview/projects` shows the home with sample projects.
- Newsletter: double opt-in, one list per language.
- CV download: the home's contact section links the CV in the page's language (`public/cv/kevin-escobar-cv-{en,es}.pdf`). These are the public copies built with `make web` in the `kevocodes/cv` repo, which leaves out the phone number. Added 2026-12-04 at the owner's request.
- Constraints: fast on slow connections, works without JavaScript for reading, accessible (WCAG 2.2 AA).
- Undecided: whether posts get comments (giscus is planned), and the newsletter cadence.

## Brand Commitments

- Name always lowercase: "kevocodes". Logo files in `src/assets/brand/`; never retype the logo in a font.
- Bio, used verbatim: "Software engineer · Full stack & AI" (Spanish pages: "Software engineer · Full stack e IA"). Changed 2026-12-04; the previous AI-only bio felt too narrow to the owner.
- Long description (EN): "I build software products end to end: frontend, backend, infrastructure and AI. What I enjoy most is taking a messy problem, turning it into something that holds up in production, and explaining what I learned along the way."
- Engineering stance, the owner's own words (LinkedIn and his talk "Del caos a la decisión"): "AI doesn't replace engineering; it makes it more demanding." Concepts and judgment over frameworks.
- Design system source of truth: the kevocodes-brand repository (`design-system/project/README.md`). It defines the colour tokens, the Sora and JetBrains Mono typography, and the pixel-square motif.
- Personality: pragmatic, precise, approachable, curious. Never cold, corporate or hype.
- No tagline yet, on purpose: do not invent one.
- The brand is about the craft, never about a job, an employer or a job search. The one exception is the CV download in the contact section, which the owner asked for. The owner's face is never the protagonist.
- Only actively used networks are linked: GitHub and LinkedIn today.

## Evidence on Hand

- Intro copy from the GitHub profile README: the demo-to-production paragraph and "When something finally clicks, I like explaining it to others."
- One past talk about why no change should reach production without going through controls. Title, event, date, slides and video are not yet provided: do not invent them.
- No portfolio projects to show for now (owner's decision, 2026-12-04); `src/data/projects.ts` stays empty and the home hides the section until he picks them.
- Trajectory on the home comes from his CV (`src/data/experience.ts`): four roles and the degree, framed by craft and domain.
- No published posts and no subscribers yet. Do not fabricate posts, testimonials, subscriber counts or metrics.

## Product Principles

1. The person is the product: the home introduces who he is, what he does and how he thinks, and makes contact effortless. Inside the blog, the article is the product.
2. Owned over rented: the site, the subscriber list and the analytics live on the owner's infrastructure.
3. Show the real thing: real code, real numbers, real trade-offs; no filler, no hype.
4. One brand, two languages: both languages get the same quality, and neither reads as a translation afterthought.

## Accessibility & Inclusion

WCAG 2.2 AA. Readable without JavaScript. Respects `prefers-reduced-motion` and `prefers-color-scheme`.
