# Newsletter infra (Listmonk)

Self-hosted Listmonk + Postgres. The site never exposes Listmonk to visitors: the form posts to the site's `POST /api/subscribe`, which calls Listmonk's public subscription API server to server.

## Local setup

1. Export `LISTMONK_DB_PASSWORD` and `LISTMONK_ADMIN_PASSWORD` (for example `export LISTMONK_DB_PASSWORD=$(openssl rand -hex 16)`), then run `docker compose up -d` in this folder. Compose refuses to start without them. Listmonk is on http://localhost:9000, the mail catcher (Mailpit) on http://localhost:8125. The admin user is `admin` unless you set `LISTMONK_ADMIN_USER`.
2. In Listmonk, open **Lists** and create two lists, `kevocodes en` and `kevocodes es`: type **Public**, opt-in **Double**.
3. Open each list and copy its **UUID** (not the numeric id).
4. In the repo root, copy `.env.example` to `.env` and set `LISTMONK_URL=http://localhost:9000`, `LISTMONK_LIST_EN` and `LISTMONK_LIST_ES`.
5. **Settings > SMTP**: host `mailpit`, port `1025`, auth `none`, TLS `off`. Save.
6. `pnpm dev`, subscribe at http://localhost:4321/newsletter, and read the confirmation email in Mailpit.

Tear down with `docker compose down -v` (removes the data volumes).

Check that **Settings > General > Enable public subscription page** is on (it is by default); the API is refused otherwise.

## What the endpoint relies on

`POST /api/public/subscription` answers `200 {"data":{"has_optin":true}}` when a confirmation email was sent, and `has_optin: false` when there is nothing to confirm (the address is already confirmed on that list). The site maps `true` to "check your inbox" and `false` to "already subscribed". Listmonk also answers `has_optin: false` for an unknown list UUID, so a wrong UUID in `.env` shows up as "already subscribed", not as an error: test a fresh address after configuring.

## Production (Dokploy)

- Deploy this compose (or the same two images) in Dokploy with real secrets set in Dokploy, never in the repo. Keep Listmonk's admin behind your own domain and login; only the site server needs to reach it, so `LISTMONK_URL` can be the internal service URL.
- Drop the `mailpit` service. Set SMTP in Listmonk (**Settings > SMTP**): host `smtp.resend.com`, port `465` (TLS) or `587` (STARTTLS), username `resend`, password = a Resend API key. Set it in the Listmonk settings UI only. Set the from address (**Settings > General**) to an address on a domain verified in Resend.
- Set `LISTMONK_URL`, `LISTMONK_LIST_EN` and `LISTMONK_LIST_ES` on the site app. They are read at runtime, so no rebuild is needed to change them.

## Confirmation landing

The site has `/newsletter/confirmed` and `/es/newsletter/confirmed`. Listmonk has no setting to redirect after opt-in; it renders its own page. To land readers on the site, override the opt-in template (`static/public/templates/optin.html`, served with `--static-dir`) so it links to or redirects to the matching confirmed page for the list's language.
