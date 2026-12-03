# Cloudflare migration

## Source configuration

Cloudflare Workers replaces Netlify as the selected hosting target. The existing
Next.js application remains intact; no database or separate application server
is introduced. `@opennextjs/cloudflare` adapts Next.js output to a Worker, and
Wrangler handles local runtime simulation and deployment.

- `wrangler.jsonc`: Worker entry, assets, self-service binding, Images binding,
  inquiry rate limiter and disabled public URLs/observability.
- `open-next.config.ts`: build-time, read-only static asset cache. Content changes
  require a new build; runtime revalidation is unsupported. No R2, KV, D1,
  Durable Objects or Queues are configured.
- `next.config.ts`: enables Cloudflare bindings during `next dev`; retains
  existing application security headers and noindex protection.
- `public/_headers`: supplies security/noindex headers for static files that
  bypass Next.js, plus immutable caching for hashed build assets.
- Both localized privacy policies identify Cloudflare and link its DPA.
- `netlify.toml` is removed; the inquiry route now enforces the native Worker
  limiter before email handling. See [inquiry details](inquiry-email.md).

The Images binding supports the existing `next/image` integration. No stored-image
subscription is configured. Verify the account's Images availability and limits
before deployment; the source configuration does not establish plan entitlement.

## Build and local preview

Use Node.js >=22.12.0 and `npm ci`. OpenNext recommends WSL/Linux for Windows;
native Windows builds may encounter adapter or symlink limitations.

The installed adapter also flags Node.js middleware support as experimental.
The existing Next.js proxy implements locale routing; verify this on the
protected deployment as well as in local preview before accepting the host.

```sh
npm run build:cloudflare
npm run preview:cloudflare
```

Preview uses the built `.open-next` output, so rebuild after source changes.
Open the local preview at `http://localhost:8787`; the adapter normalizes its
local request hostname to `localhost`, and the inquiry origin check rejects
submissions from `http://127.0.0.1:8787`.
`npm run dev` remains available for development. `npm run build` checks Next.js
alone; it does not validate the adapted Worker.

Leave `.env.local` untouched. It is used by Next.js development. Worker previews
can use an ignored `.dev.vars` file for runtime secrets. OpenNext also supports
Next.js environment files, selected with `NEXTJS_ENV` (production by default).
Treat preview as capable of sending email, never as an email sandbox.
If email acceptance is authorized, enter controlled test values there for
`RESEND_API_KEY`, `EMAIL_FROM`
and `EMAIL_TO`. Keep `RESEND_DEBUG` unset or `false`. Do not place credentials
in Wrangler configuration, committed files, command arguments or browser code.
No production email credentials are needed to build the Worker.

## Protected deployment acceptance

The checked-in configuration has `workers_dev: false`, `preview_urls: false`,
no public routes and no domain settings. Noindex does not provide access control.
These defaults intentionally leave an initial deployment without a public URL.

After separate authorization to deploy and configure the account:

1. Confirm the intended Cloudflare account, Worker name and rate-limit namespace
   `14001` do not collide with another service. Keep the self-reference service
   name aligned with the Worker name.
2. Verify plan limits, image transformations, processor terms, retention settings
   and international-transfer safeguards. No paid storage is configured.
3. Set server-only Worker secrets through the account's secure secret workflow.
   Never put email credentials in build-time public variables.
4. Build and run `npm run deploy:cloudflare` only with deployment authorization.
   The deploy script publishes the existing build; build first.
5. Configure Cloudflare Access and its allow policy before enabling any review
   hostname. Check unauthorized access to HTML, static files and API paths, and
   confirm alternate Worker/preview URLs remain unavailable.
6. In the protected review environment, check Norwegian/English pages, product
   routes, language switching, images, 404s, security headers and noindex.
7. Verify both forms, model prefill, retries and controlled mailbox delivery.
   Check rate-limit HTTP 429 responses across both endpoints and safe failures
   when runtime protection is unavailable. Never send unsolicited test mail.
8. Retain access protection and noindex until explicit public launch approval.

The earlier [Task 13 report](task13-launch-readiness.md) records pre-migration
validation and approvals. Its Netlify-specific references are historical;
Cloudflare-specific provider verification replaces that hosting gate. Existing
Resend/domene.no and operational acceptance requirements remain applicable.

## Local validation completed

On 3 December 2026, the local migration checks passed:

- ESLint, `tsc --noEmit` and all 11 offline inquiry tests, including route-level
  rejection before delivery when platform protection is missing or exhausted.
- `npm run build:cloudflare`, including the Next.js production build and all
  47 prerendered outputs, followed by the adapted Worker bundle.
- Wrangler `deploy --dry-run`: 251 static assets, 7,303.66 KiB uncompressed
  Worker / 1,570.14 KiB gzip. The dry run did not deploy anything.
- 46 local Worker checks: 18 localized main pages, 20 product detail pages,
  HTTP 404 status/security headers in both locales, robots/sitemap, static
  security headers, immutable CSS caching and an optimized image response.
- Local inquiry checks used deliberately invalid payloads only. Both endpoints
  shared the configured bucket: ten HTTP 422 validation responses followed by
  eight HTTP 429 responses with `Retry-After: 60`. An unknown inquiry kind returned
  404 and a cross-origin request returned 403. No real email was sent.
- `git diff --check` passed. Local review scripts/evidence remain ignored under
  `.next/cache/task14a/`.

Unknown URLs currently return a Next.js error-shell HTML wrapper without `lang`
in the raw response. The same behavior was reproduced with `next start`; it is
not specific to the Worker adapter. This check verifies the 404 status and
headers, not a browser accessibility acceptance of the recovery page. Browser,
mobile/desktop visual and live-account acceptance were not repeated in this
hosting task.

Production Access, account bindings, email delivery and actual global edge
behavior remain deployment acceptance gates. No commit, push, deployment, DNS
change or noindex removal was performed.

Suggested commit: `feat: migrate hosting to Cloudflare Workers`

## References

- [OpenNext setup](https://opennext.js.org/cloudflare/get-started)
- [OpenNext static asset cache](https://opennext.js.org/cloudflare/caching)
- [Worker runtime variables](https://opennext.js.org/cloudflare/howtos/env-vars)
- [Cloudflare rate-limit behavior](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)
- [Cloudflare DPA](https://www.cloudflare.com/cloudflare-customer-dpa/)
