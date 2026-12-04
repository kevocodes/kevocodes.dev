# Umami analytics

Self-hosted, cookie-free analytics. Image pinned to `postgresql-v2.20.2`, Postgres 17.

## Run

```sh
export UMAMI_APP_SECRET=$(openssl rand -hex 32)
docker compose up -d      # UI on http://127.0.0.1:3000
```

In production set `UMAMI_APP_SECRET` and `UMAMI_DB_PASSWORD` in Dokploy, and add `umami-db` to the backup job.

## First setup

1. Open the UI and log in as `admin` / `umami`.
2. Change that password immediately (Settings > Profile).
3. Settings > Websites > Add: name `kevocodes.dev`, domain `kevocodes.dev`.
4. Copy the website ID into the site's build env as `PUBLIC_UMAMI_WEBSITE_ID`, and the instance URL as `PUBLIC_UMAMI_URL` (see `.env.example`). Both are public and read at `astro build`; with either unset the site ships no tracker.

## Public URL

Plan: serve Umami on a subdomain such as `https://stats.kevocodes.dev` (owner's choice) through Dokploy with TLS. The tracker lives at `/ping.js` and collects at `/api/ping` (`TRACKER_SCRIPT_NAME`, `COLLECT_API_ENDPOINT`), so nothing on the site is proxied by the Astro server. Same-site subdomain keeps it first-party.

## Events

Set with `data-umami-event` attributes in the site: `newsletter-submit` (lang), `read-as-markdown` (lang), `language-switch` (to), `rss-click` (lang). The tracker only reports on `kevocodes.dev` (`data-domains`), so previews and localhost never count, and honours Do Not Track.
