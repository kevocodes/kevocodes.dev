# kevocodes.dev

Personal site of kevocodes: blog, newsletter and talks, in English and Spanish.

Built with Astro and deployed on Dokploy. The plan and its progress live in `odd/tasks/personal-site.md`.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the dev server at `localhost:4321` |
| `pnpm build` | Builds the site into `dist/` |
| `pnpm check` | Type-checks `.astro` and TypeScript files |
| `pnpm test` | Runs the unit tests |

## Languages

English lives at `/` and Spanish at `/es/`. A page and its translation share the same slug, so `/blog/x` and `/es/blog/x` are the same post.

## Analytics

Umami, self-hosted (`infra/umami/`). It sets no cookies and stores no personal data, so no consent banner is needed. The tracker loads only when `PUBLIC_UMAMI_URL` and `PUBLIC_UMAMI_WEBSITE_ID` are set at build time, only counts `kevocodes.dev`, and honours Do Not Track.
