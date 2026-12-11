# Deploying Pi Pita

## Public site and release evidence

On 10 December 2026, `https://pipita.ca/` served a static menu with 198 items. The raw HTML was 68,428 bytes with SHA-256 `e600beecffbe14d253682667bd1d0103ad4837b8493da6c2692c827e1d254843`. Its Last-Modified header was 25 November 2026 at 12:29:43 GMT. These identify the HTTP representation. The running image, deployment ID and source revision still require an operator readback.

The 28 November operations log identifies a Coolify application called `static-sites` on Contabo. It built a shared static mirror from a MochaHost origin. That is the last documented publishing path for this domain. Confirm the current domain mapping and source in the operator console before publishing.

The UUID and commit previously attributed to Pi Pita in this file were copied from the [PPP Montréal deployment record](https://github.com/takatakca/pppmtl/blob/95d745676c1f4ca848fb54acae9f6403c6c91b47/docs/DEPLOYMENT.md). They identify the historic PPP Montréal deployment. The October and December application CI results inherited from that record do not establish a Pi Pita production release. The Pi Pita application changes and their own CI are in [PR 1](https://github.com/takatakca/PIPITA.CA/pull/1).

## Publishing the static site

1. In Coolify, find the service whose domain list contains the exact apex and www hostnames. Record the current release, build source, origin document root for Pi Pita and available rollback image. On a shared service, record the domain and file scope before changing it.
2. When the mirror and origin mapping agree, back up the current Pi Pita files and apply the reviewed Pi Pita files to its document root. Keep other brands and existing media used by merchant feeds intact.
3. Verify the candidate, including assets, robots.txt and sitemap.xml, at the origin. If the mirror snapshots at build time, rebuild through its existing release procedure. Check the resulting deployment status and compare the served index and assets on both public hostnames with the release files. Recheck the locations, ordering links, mobile layout and a representative unaffected route for the shared mirror.
4. If the deployment or a public check fails, restore the prior Pi Pita files and the known-good mirror using the recorded source and release. Record the result in the project handoff.

For the reviewed static package, run `python3 scripts/verify-static.py --root /path/to/pipita site.zip` against the staged document root, then `python3 scripts/verify-static.py --public site.zip` after publishing. Append the reviewed media ZIP only when the full set has been restored and its product assignments cleared.

## Node application in PR 1

The application branch of `takatakca/PIPITA.CA` contains the TanStack Start / Nitro source. The public static domain does not demonstrate that this application is deployed. For a future Node release, identify a Pi Pita target and test it in staging before changing the public route. Build with `bun install --frozen-lockfile` and `NITRO_PRESET=node-server bun run build`. Start with `node .output/server/index.mjs` and verify `/healthz` and the release revision.

Set `SOURCE_COMMIT` to the full verified Git SHA when building outside a Git checkout. The build can also read `GITHUB_SHA` or the local HEAD. Verify the **Node** artifact with `node scripts/verify-release.mjs --local "$SOURCE_COMMIT"` from the repository root after the build. This starts the built server on loopback without production credentials or runtime SHA overrides. It checks the embedded revision. Use the exact CI checkout SHA for pull request builds, which can be a merge commit.

After a Node release, run `node scripts/verify-release.mjs --public "$SOURCE_COMMIT"` with the expected full production revision. Both `https://pipita.ca/healthz` and `https://www.pipita.ca/healthz` must independently return HTTP 200 and JSON identifying the same Pi Pita revision. Redirects, HTML, missing revisions and stale versions fail. An optional `PIPITA_HEALTHCHECK_URL` adds a third check. Use the static file verifier above for a static mirror. Neither check exercises merchant routing.

Before enabling the customer repository (`backendEnabled`) and before any **live** Clover payment, the back-end wiring below must be in place. Variable names are documented in [`.env.example`](../.env.example); all values stay server-side only.

- **Identity — Supabase Auth, canonical TAKATAK project.** Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` for the canonical « TAKATAK User Official Dashboard V1 » Supabase project (contract: [IDENTITY_INTEGRATION.md](IDENTITY_INTEGRATION.md)). PIPITA never creates its own master customer table: customer identity belongs to TAKATAK (`takatakca/takatak-v1`), and Pi Pita holds restaurant-tenant orders only. The Supabase **service_role** key is never used in Pi Pita and must never be exposed to the browser.
- **Durable order storage — PostgreSQL.** Set `DATABASE_URL` to the PostgreSQL 15+ target and check the target's migration history. Apply missing migrations once, in sequence, with a migration role. Verify all four before starting the runtime, including the order queue leases and integration tokens.
  1. [Orders](../db/migrations/0001_pita_orders.sql)
  2. [Atomic payments](../db/migrations/0002_pita_atomic_payments.sql)
  3. [Fulfillment leases](../db/migrations/0003_pita_fulfillment_leases.sql)
  4. [Integration tokens](../db/migrations/0004_pita_integration_tokens.sql)
- **Clover.** Set `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, the production `CLOVER_ENV`, `PUBLIC_SITE_URL=https://pipita.ca`, and the permitted `CLOVER_TAX_RATES` / `CLOVER_PRINT_WEB_ORDERS` settings. `CLOVER_API_TOKEN` stays optional (current price/availability fetch and payment reconciliation; otherwise the Food Hub OAuth app covers order titling/printing).
- **Order access + temporary admin bootstrap.** Set `PIPITA_ORDER_ACCESS_SECRET`, `PIPITA_ADMIN_ACCESS_TOKEN` and `PIPITA_ADMIN_SESSION_SECRET`. The admin token is a temporary bootstrap credential only and is retired once authorized TAKATAK administrator roles are live.

For the Node target, apply and verify the repository's migrations in order. Verify customer isolation, durable order storage, webhook handling, backups and recovery in the target environment using merchant test facilities without a real charge, message or kitchen order. Store credentials in the configured secrets manager. Keep native Coolify deployment and the optional post-CI workflow mutually exclusive. A passing CI job or queued deployment alone does not identify the public version.

The [previous revision of this file](https://github.com/takatakca/PIPITA.CA/blob/367319fa85c33cdc461266fe1ffbd4543190b8de/docs/DEPLOYMENT.md) preserves the inherited release history for reference.
