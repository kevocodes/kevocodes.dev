# kevocodes.dev

Personal site of kevocodes: blog, newsletter, and talks and videos, in English and Spanish.

Built with Astro and deployed on Dokploy. The plan and its progress live in `odd/tasks/personal-site.md`.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the dev server at `localhost:4321` |
| `pnpm build` | Builds the site into `dist/` |
| `pnpm check` | Type-checks `.astro` and TypeScript files |
| `pnpm test` | Runs the unit tests |
| `pnpm samples 30` | Writes 30 sample posts per language plus sample talks and videos, all drafts and gitignored, to preview the site full in dev. `pnpm samples --clean` removes them |

## Languages

English lives at `/` and Spanish at `/es/`. A page and its translation share the same slug, so `/blog/x` and `/es/blog/x` are the same post.

## Talks and videos

One file per item in `src/content/talks/<slug>.mdx`, shown at `/talks/<slug>` and `/es/talks/<slug>`. The body is the abstract or description. `lang` is the language the item is given in; the same entry shows on both sites.

```mdx
---
kind: talk            # or video
title: 'Title as given'
summary: 'One or two sentences for the list and search engines.'
date: 2027-02-14      # day of the talk, or the video's publication date
lang: es
event: 'Event name'   # required for talks
place: 'San Salvador' # or 'Online'
eventUrl: https://...
youtube: dQw4w9WgXcQ  # the 11-character id: embedded, loads nothing until play
videoUrl: https://... # a recording on any other host: linked out
duration: '32 min'
slidesUrl: https://...
repoUrl: https://...
post: my-post-slug    # related blog post
draft: false
---
```

A talk without `youtube` or `videoUrl` shows as "not recorded", or as "upcoming" while its date has not passed. A video needs `youtube` or `videoUrl`. The talks pages render per request, so an upcoming talk moves to the archive the day after, without a deploy. Each item gets its own social card at `/og/talks/<slug>.png` and structured data: an `Event` for talks, a `VideoObject` for recordings and videos.

## Analytics

Umami, self-hosted (`infra/umami/`). It sets no cookies and stores no personal data, so no consent banner is needed. The tracker loads only when `PUBLIC_UMAMI_URL` and `PUBLIC_UMAMI_WEBSITE_ID` are set at build time, only counts `kevocodes.dev`, and honours Do Not Track.
