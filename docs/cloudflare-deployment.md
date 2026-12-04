# Cloudflare migration

## Source configuration

Cloudflare Workers replaces Netlify as the selected hosting target. The existing
Next.js application remains intact; no database or separate application server
is introduced. `@opennextjs/cloudflare` adapts Next.js output to a Worker, and
Wrangler handles local runtime simulation and deployment.

- `wrangler.jsonc`: Worker entry, assets, self-service binding, Images binding,
  inquiry rate limiter, preserved dashboard variables, and disabled Worker/preview
  URLs and observability. Dashboard-managed custom domains remain separate.
- `open-next.config.ts`: build-time, read-only static asset cache. Content changes
  require a new build; runtime revalidation is unsupported. No R2, KV, D1,
  Durable Objects or Queues are configured.
- `next.config.ts`: enables Cloudflare bindings during `next dev`; retains
  application security headers and scopes noindex headers to APIs and previews.
- `public/_headers`: supplies security headers for static files that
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

## Tasks 14D/14E: managed-build SWC failure and local release workflow

The first Cloudflare build failed with `ERR_SWC_NATIVE_CACHE` while loading
Next.js configuration. The installed versions are Next.js `16.4.6`,
`next-intl` `4.14.9` and `@swc/core` `1.16.20`. `next-intl/plugin` imports
`@swc/core`; this is separate from Next.js' own `@next/swc-*` native packages.
The reported error matches SWC's compressed native addon carrier rejecting its
default `/opt/buildhome/.cache` root and `/tmp` fallback. A package can be
installed correctly and still fail at this native materialization step.

SWC checks the cache root and **every ancestor**, rejects symlinks, and requires
trusted ownership and permissions. On Linux, root/current-user owned ancestors
must not be group/other writable unless protected by the sticky bit; the loader
also handles unmapped overflow owners in user namespaces. The filesystem must
permit execution. The loader creates its own owner-only cache directories and
verifies the extracted native image. Merely creating a mode-0700 child under
an untrusted ancestor does not solve this error.

The owner confirmed a second failure with the correctly received custom path
`/var/tmp/norvogn-swc`. That candidate is rejected too. The earlier Task 14D
cache-path proposal is superseded: do not retry other guessed paths or modify
shared directory permissions. `SWC_NATIVE_BINDING_CACHE=0` retains the same root
checks. Never enable `SWC_NATIVE_BINDING_CACHE_SKIP_SECURITY_CHECK`.

### Dependency/configuration options reviewed

The installed SWC release publishes compressed carriers for Linux x64 GNU and
musl, not a selectable raw variant for those targets. Raw artifacts listed for
other architectures cannot run on Cloudflare's x64 build image. No supported
setting that loads this installed version without materialization was found.
Its `index.js` also imports `binding.js` before processing `SWC_BINARY_PATH`, so
that override cannot rescue this initial import failure. WASM substitution or
manual extraction/replacement is not an established compatible configuration
for this `next-intl` setup and is not adopted.

`next-intl@4.14.9` requests `@swc/core ~1.16.0`. SWC 1.16.21's cache changes
concern Windows volume-root DELETE rights; reviewed 1.16.22 Unix code retains
the same ancestor validation. Neither provides evidence of a Cloudflare Linux
fix. Earlier pre-carrier releases were considered, but no downgrade was
established as both compatible and free of known security regressions; upstream
history includes subsequent security-related dependency updates. No downgrade,
override, platform package substitution or dependency installation is made.
This is not a claim that every existing dependency is vulnerability-free.

### Recommendation: compile locally, publish the compiled Worker

No secure managed-build fix has been verified for this runner. Use the already
working local environment with Node.js 22.13.1 and the existing locked versions:
Next.js 16.4.6, next-intl 4.14.9, OpenNext 1.20.19 and Wrangler 4.170.0. This
avoids executing SWC in Cloudflare's managed build filesystem; the deployed
Worker remains the same application. No new service or paid resource is needed.

Build a reviewed source revision in a clean release checkout without secret
`.env*` or `.dev.vars*` files (`.env.example` is safe). OpenNext compiles Next.js
environment-file values into server build output, so a developer's private
`.env.local` must not be carried into a release build. Configure live email
credentials separately as Worker runtime secrets. Keep generated output private
and ignored; never commit `.open-next`, `.next`, `.wrangler` or credentials.

```sh
# Preparation/build only; npm ci is for the clean release checkout.
npm ci --include=dev --include=optional
npm run build:cloudflare

# Validate packaging only; this does not upload a Worker.
npx opennextjs-cloudflare deploy --dry-run

# Only after separate deployment approval and account authentication:
npm run deploy:cloudflare
```

The existing deploy script is `opennextjs-cloudflare deploy`: it prepares the
static cache assets and calls Wrangler to publish `.open-next/worker.js` and
`.open-next/assets`, without running the Next.js build again. Use this wrapper
instead of a hand-built bare Wrangler command: the read-only incremental cache
must be copied into the static assets before upload. Do not deploy `.next`
directly or add `--no-bundle`; Wrangler's Worker packaging remains necessary.

### Required dashboard changes (not performed)

Disable automatic managed builds/deployments for this Worker, including preview
branch triggers, so Git pushes cannot launch the failing CI path or overwrite
a separately approved local release. Keep the Worker itself and its runtime
secrets/bindings. Remove the obsolete build variable
`SWC_NATIVE_BINDING_CACHE=/var/tmp/norvogn-swc`; do not copy it into local settings.
This workflow needs no replacement dashboard build/deploy command: those steps
run locally. Retain Cloudflare Access requirements, `workers_dev=false`,
`preview_urls=false`, no public routes, and all noindex protection.

### Native dependencies and remaining acceptance

The committed npm lockfile (version 3) contains both
`@swc/core-linux-x64-gnu@1.16.20` and `@next/swc-linux-x64-gnu@16.4.6`, marked
optional with Linux/x64 selectors and integrity hashes, as well as their musl,
ARM64 and Windows counterparts. Cloudflare's documented Ubuntu/x86_64 build
image uses the GNU packages. No platform-only dependency, downgrade or lockfile
regeneration is needed based on the current evidence.

Keep development and optional dependencies installed: OpenNext is a development
dependency, and native bindings are optional dependencies. Do not configure
`--omit=optional` or `--no-optional`, or force an OS/CPU different from the runner.
Use `npm ci --include=dev --include=optional` when preparing a clean checkout.
Actual Cloudflare account authorization, resource/Free-plan acceptance, Access
protection, runtime routing and email delivery remain unverified deployment
gates. A local build and dry run do not establish deployed acceptance. Managed
CI remains unresolved; this recommendation replaces it with local compilation.

### Targeted local validation

- Lockfile/root manifest consistency and all 20 SWC native platform dependency
  entries passed checks for versions, optional flags, platform selectors and
  integrity metadata. Local npm configuration does not omit optional packages.
- On Windows ARM64 / Node.js 22.13.1, `@swc/core@1.16.20` and Next.js `16.4.6`
  both loaded native bindings and transformed TypeScript successfully;
  `next-intl/plugin` loaded successfully. The native smoke check required access
  outside the workspace sandbox to the existing Windows user cache.
- `git diff --check` passed. Only this documentation file is modified;
  `package.json`, `package-lock.json`, application code, launch-protection settings
  and local environment files are unchanged. The temporary smoke script remains
  ignored under `.next/cache/task14d/`.

Those native smoke checks were performed for Task 14D on Windows; they did not
validate Cloudflare's rejected path.

Task 14E targeted validation on Windows ARM64 / Node.js 22.13.1 passed a fresh
`npm run build:cloudflare`, including TypeScript and all 47 prerendered outputs.
The existing experimental Node.js middleware warning remains. The installed
OpenNext deploy CLI with `--dry-run` successfully prepared the static cache and
invoked Wrangler 4.170.0: 251 assets, Worker 7,303.68 KiB / gzip 1,570.14 KiB,
and the expected self-reference, Images, inquiry limiter and assets bindings.
It exited explicitly as a dry run, without uploading or rebuilding Next.js
during that packaging step. `git diff --check` passed. No general test suite
or comprehensive audit was run.

The validation build used the existing development checkout and `.env.local`;
those ignored artifacts are **not release artifacts**. Before any authorized
upload, build again in the clean release checkout described above. Local
environment files were not edited. Only this documentation file is changed;
dependency manifests/lockfile and application/launch-protection code are intact.
No dashboard update, commit, push, deployment or DNS change is authorized here.

Version-specific references:
[SWC 1.16.20 carrier guide](https://github.com/swc-project/swc/blob/v1.16.20/docs/native-addon-carriers.md),
[Unix cache validation](https://github.com/swc-project/swc/blob/v1.16.20/crates/swc_native_addon/src/platform/unix.rs),
[Cloudflare build settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
and [build image](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/).
Also reviewed: [SWC changelog](https://github.com/swc-project/swc/blob/v1.16.22/CHANGELOG.md),
[SWC 1.16.22 Unix validation](https://github.com/swc-project/swc/blob/v1.16.22/crates/swc_native_addon/src/platform/unix.rs)
and [external deployment workflow](https://developers.cloudflare.com/workers/ci-cd/external-cicd/).

## Production indexing and release preservation

The owner confirmed that `https://norvogn.no` is deployed, production inquiry
forms work, and HTTP-to-HTTPS and WWW redirects preserve paths and queries.
Always Use HTTPS was configured by the owner after Phase A. The Phase B source
changes enable indexing for the 38 public URLs; they do **not** change the
existing live deployment until a separately approved build is published.

Public pages opt into `index, follow` through `src/lib/seo.ts`. The locale layout
retains restrictive default metadata. Production internal previews still return
404 and explicitly remain noindexed; Next.js retains noindex for not-found
responses. API and root/nb/en preview paths retain scoped HTTP noindex/nofollow.
Public static assets, including product photographs, no longer receive a blanket
noindex header. Security headers and immutable build-asset caching are unchanged.
The sitemap and robots.txt retain the existing 38 public URLs and API/preview
crawl exclusions. No environment-dependent indexing switch is introduced.

For a future approved local release:

- Keep the existing `norvogn` Worker/account and all current bindings. Preserve
  `INQUIRY_RATE_LIMITER`, namespace `14001`, limit 10 and period 60. Keep the
  compatibility date/flags, self-reference, assets and Images binding unchanged.
- Keep `workers_dev: false` and `preview_urls: false`. Do not add `route` or
  `routes` keys: their absence preserves dashboard-managed custom domains.
  Do not change the existing HTTPS/WWW redirect rules or production DNS.
- `keep_vars: true` preserves plain variables configured in the dashboard.
  Encrypted Worker secrets are retained by normal deployments; do not delete or
  replace them, and never copy them into release environment files or `vars`.
- Use the reviewed source revision, pinned local toolchain and secret-free
  release workflow above. Validate empty compiled environment maps and the
  public/restricted indexing distinction before seeking deployment approval.
- Keep managed build/preview triggers disabled for this local-build workflow.
  Any future review hostname needs access control; a production build also makes
  its public pages indexable on any alternate hostname where it is exposed.
- After separately authorized deployment, verify public noindex is absent on all
  38 pages and product assets, restrictions remain on APIs/previews/404s, and the
  custom domain, redirects, secrets-dependent forms and limiter still work.

No Phase B commit, push, final release checkout, deployment, dashboard or DNS
change is authorized. Provider/compliance confirmations recorded in Task 13
remain separate owner acceptance gates; a technical SEO pass does not resolve
them. The earlier protected-deployment and validation notes below are historical.

### Phase B local validation — 4 December 2026

Passed ESLint, TypeScript, all 11 offline inquiry regression tests and the
OpenNext production build. Validation used a temporary source snapshot with its
own locked dependency installation, no private environment files and no inherited
email credentials. Compiled production/development/test environment maps were
empty. No email was sent; existing development environment files were untouched.
The first build attempt with linked dependencies was rejected by Turbopack's
workspace boundary; installing the unchanged lockfile inside the temporary
workspace resolved that validation-environment issue.

The local Cloudflare Worker preview passed:

- All 38 sitemap URLs: HTTP 200, `index, follow`, no X-Robots-Tag restriction,
  unchanged approved titles/descriptions, canonical destinations, localized
  document language and reciprocal nb/en/Norwegian x-default alternates.
- Sitemap/robots.txt status, production URLs, public crawling and existing
  API/preview crawl exclusions; both feeds have no blanket noindex header.
- All 24 catalogue image files, plus brand/customer-project assets, immutable
  CSS and an optimized product image: no unintended noindex restriction.
- Ten restricted-route checks covering API responses, localized previews and
  unknown public/model routes. APIs/previews retain scoped headers; errors
  retain HTTP 404 and noindex metadata. Model-prefilled quotation URLs keep
  clean canonical destinations.
- Existing CSP, HSTS, framing, content-type, referrer and permissions headers
  on public/restricted pages and relevant static responses; CSS cache policy
  and the deployment-preservation configuration remain intact.

Headless Chrome verified six localized error/preview cases at 390 and 1440px:
12 axe WCAG A/AA checks found no violations, localized language/headings/titles
and recovery links were correct, and no horizontal overflow or browser exceptions
occurred. Keyboard activation of the homepage recovery link passed in both
languages. The initial Next.js error-shell HTML still lacks `lang`, but browser
recovery restores the localized document and accessible recovery UI; no 404 code
or design changes were needed.

Only the four approved source/config files and this guide changed. Locale-layout
defaults, preview/error components, translations, images, navigation, product
data, dependencies and email integration remain unchanged. `git diff --check`
passed. Temporary review scripts/results/screenshots are ignored under
`.next/cache/seo-phase-b/`; the temporary build is a validation snapshot, not a
final production release checkout. Existing OpenNext Windows/experimental
middleware warnings remain; deployed verification follows separate approval.

Suggested commit after approval: `feat: enable public production SEO indexing`

## Historical protected deployment acceptance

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
