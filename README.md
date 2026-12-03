# Norvogn

Bilingual Norwegian/English showroom built with Next.js App Router, TypeScript
and next-intl. Inquiries use server-side validation and Resend; commercial quotes
are prepared manually.

## Local development

Use Node.js 22.12 or newer and npm. Install the locked dependencies with `npm ci`,
then run `npm run dev` and open <http://localhost:3000>.

Keep actual credentials in ignored local files. `.env.example` contains invalid
placeholders. Never commit secrets or prefix them with `NEXT_PUBLIC_`.

## Validation

```sh
npm run lint
npx tsc --noEmit
npm run test:inquiries
npm run build
```

The inquiry tests are offline and never send real email.

## Cloudflare Workers

The hosting target is Cloudflare Workers through OpenNext, replacing Netlify.
`@opennextjs/cloudflare` adapts the Next.js build; Wrangler supplies bindings,
local Worker preview and deployment tooling.

```sh
npm run build:cloudflare
npm run preview:cloudflare
```

Build first; the preview runs that build. OpenNext recommends WSL/Linux for
Windows users. See [deployment setup and acceptance](docs/cloudflare-deployment.md)
and [inquiry delivery](docs/inquiry-email.md).

Public Worker URLs and indexing remain disabled. Publishing, configuring
production secrets/DNS and removing launch protection require owner authorization.
