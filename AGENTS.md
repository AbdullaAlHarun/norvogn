<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Norvogn — Codex Project Instructions

## 1. Mission and business model

Norvogn is a Norway-focused supplier of customizable towable food trailers (*matvogner*) and motorized food trucks. Kiosks and other mobile commercial units are secondary opportunities, not launch priorities.

Build a trustworthy, premium, bilingual digital showroom that turns product discovery into qualified quotation inquiries. The company sources vehicles from manufacturers abroad and prepares individual commercial offers after reviewing requirements. This is **not** an e-commerce store.

- Primary market: Norway.
- Languages: Norwegian Bokmål (`nb`, default) and English (`en`).
- Primary conversion: **Be om tilbud / Request a quote**.
- Do not publish prices, implement checkout, accept payments, or promise automatic quotations.
- Do not invent company registration details, addresses, delivery commitments, certifications, approvals, warranties, or product specifications. Use verified business information only.

## 2. Stack and operating constraints

- Next.js 16 App Router, React, TypeScript (strict), Tailwind CSS, ESLint, npm, `src/` layout.
- Prefer React Server Components; add Client Components only for required interaction.
- Use `next-intl` for localization if compatible with the installed Next.js version; verify the current integration instructions before installing.
- Use Zod for server-side validation when implementing forms.
- Resend will handle transactional inquiry email in the relevant later phase.
- GitHub hosts source code; Cloudflare Workers through OpenNext is the selected deployment target (replacing Netlify); Domeno is the planned domain/mailbox provider. See `docs/cloudflare-deployment.md` for migration and protected deployment acceptance.
- Domain `norvogn.no` has **not** yet been purchased. Do not configure production DNS or claim production email is live.
- Version 1 uses typed local product data; **no CMS, database, admin dashboard, authentication, payment system, or customer accounts**.
- Do not add dependencies, services, or architectural complexity without explaining why they are needed.
- Read relevant installed Next.js documentation under `node_modules/next/dist/docs/` before changing framework-dependent code. Follow the maintained block above.

## 3. Brand identity and visual direction

### Identity

- Brand: **Norvogn**.
- Slogan: **DIN IDÉ. PÅ HJUL.**
- Homepage headline direction: **Store ideer. På hjul.**
- Use the approved logo files when provided. Do not approximate the logo with text, CSS, icons, or AI-generated replacements.
- The approved logo direction is lowercase charcoal lettering with a copper accent and a wheel detail in the latter part of the wordmark; actual assets are authoritative.

### Design tokens

| Token | Hex | Usage |
| --- | --- | --- |
| Charcoal | `#242424` | Primary text, dark sections |
| Warm white | `#F7F5F1` | Main background |
| Copper | `#C56D46` | Restrained accents and important actions |
| Stone | `#DED9D2` | Borders, subtle surfaces |
| Muted grey | `#74716D` | Secondary text, subject to contrast testing |

- Typography: **Manrope** for display/headings; **Inter** for body and UI.
- Aesthetic: Scandinavian Industrial × Editorial Automotive; premium commercial-vehicle showroom, not a generic SaaS template.
- Use strong editorial hierarchy, precise spacing, generous whitespace, architectural imagery, restrained animation, and excellent mobile layouts.
- Desktop homepage hero: layered editorial composition with carefully controlled overlap; never obscure the vehicle or compromise legibility.
- Mobile hero: clean vertical layout, no forced desktop overlaps.
- Avoid forest green, generic bright-blue styling, gratuitous gradients, excessive pill shapes, decorative numbering, repetitive cards, and stock-looking AI visuals.
- Maintain accessible contrast and visible focus states; design tokens may need accessible foreground/background pairings.

## 4. Information architecture and localization

Primary Norwegian routes (subject to implementation review):

- `/` — Forside
- `/matvogner` — Matvogner
- `/foodtrucks` — Foodtrucks
- `/matvogner/[slug]` and `/foodtrucks/[slug]` — Product detail
- `/tilpasning` — Tilpasning
- `/be-om-tilbud` — Be om tilbud
- `/om-oss` — Om oss
- `/kontakt` — Kontakt
- `/guider` — Guides and FAQs
- `/personvern` — Personvern

English routes should live under `/en` with appropriate translated slugs where practical (for example, `/en/food-trailers` and `/en/request-a-quote`). Use one coherent locale-routing strategy; avoid duplicate-content URLs and broken locale switching.

- Translate navigation, UI, product content, forms, validation messages, email templates, and metadata.
- Use correct `lang`, canonical URLs, and `hreflang` alternates when pages are published.
- Norwegian copy should be idiomatic Bokmål, not literal translation.
- Do not mix languages on a single localized page unless intentionally quoting a proper name or technical term.

## 5. Homepage scope

Keep the homepage to these six approved sections:

1. Editorial hero with a clear quotation CTA.
2. Matvogner / Foodtrucks category discovery.
3. Four featured models, when real model data and images are available.
4. Customization introduction.
5. Ordering process explanation.
6. Final quotation CTA.

Do not invent featured models, add filler sections, or use unapproved product photos. If assets are missing, use clearly identified development placeholders and report the missing inputs.

## 6. Catalogue and product data

Target approximately 10–15 verified launch models across the two primary categories. Product data should be typed, locally stored, and structured for later CMS migration.

Suggested fields include stable ID, category, localized name and slug, localized description, genuine image references, verified dimensions, weight and payload where known, equipment, optional features, related models, and quotation links.

- Only publish verified technical data and manufacturer imagery that Norvogn is authorized to use.
- Distinguish standard equipment from optional equipment.
- Never fabricate capacities, dimensions, weights, conformity documents, registration eligibility, or claims of Mattilsynet/Statens vegvesen approval.
- No public product prices or checkout.
- Keep filters simple and genuinely useful.
- Product-specific quote links should preserve the selected model in the inquiry flow.

## 7. Guided customization and inquiry flow

Customer journey:

1. Select a model or request guidance.
2. Describe business concept and intended use.
3. Indicate equipment and customization preferences.
4. Supply delivery area and approximate timeframe.
5. Enter necessary contact details.
6. Review the request and submit.

Implementation requirements for the relevant later phase:

- Accessible, responsive, localized form with clear errors.
- Server-side schema validation and anti-abuse protection.
- Structured inquiry email to the verified Norvogn business mailbox through Resend.
- Customer acknowledgment in the selected language, only when delivery has been successfully initiated.
- A unique inquiry reference; do not imply durable storage or guaranteed uniqueness across distributed instances without an appropriate mechanism.
- Graceful failure and retry behavior, without duplicate requests where avoidable.
- Privacy-conscious collection, processing, and retention; no secrets in client bundles or source control.
- Final commercial quotations are prepared manually by Norvogn, not automatically generated as binding offers.

Do not build the form backend or configure Resend before its approved phase.

## 8. SEO, accessibility, performance, and quality

- Aim for WCAG 2.2 AA; keyboard operation, semantic HTML, logical headings, visible focus, useful labels, meaningful alt text, and reduced-motion support.
- Support layouts from 320px through wide desktop screens, including 200% text zoom.
- Use optimized, appropriately sized images and avoid layout shifts.
- Favor low client-side JavaScript and strong Core Web Vitals.
- Implement metadata, sitemap, robots rules, canonicals, and localized alternates when routes are ready.
- Add structured data only for facts that are accurate and publicly verifiable.
- Do not publish fake reviews, ratings, awards, legal claims, or certifications.
- Run lint, TypeScript checks, and production build as relevant to each change.

## 9. Security and privacy

- Never commit `.env*` secrets, API keys, credentials, or customer data.
- Keep server-only secrets server-side; validate all untrusted input.
- Use minimal personal data, safe error handling, and appropriate abuse prevention.
- Do not log complete customer inquiries or sensitive information unnecessarily.
- Privacy and cookie information must reflect the actual implementation; do not fabricate compliance statements.
- Verify claims about warranties, import, type approval, registration, delivery, and consumer rights before displaying them.

## 10. Code organization and conventions

- Use `src/` with a clear separation of routes, reusable components, data, utilities, and translations.
- Prefer small, cohesive components and descriptive names.
- Keep content/data separate from UI where useful.
- Use TypeScript types rather than `any`; keep functions testable and focused.
- Avoid unnecessary abstractions, global state, animation libraries, and dependencies.
- Preserve the existing working application; change only files needed for the task.
- Follow the installed Next.js 16 conventions rather than outdated examples.

## 11. Development phases

0. **Foundation** — repository, local Next.js setup, Codex instructions, checks.
1. **Design system and shell** — fonts, tokens, layout, responsive navigation/footer, localization foundation.
2. **Homepage** — approved six-section editorial design, using real assets when available.
3. **Catalogue** — typed product data, categories, filtering.
4. **Product detail** — galleries, verified specifications, quote links.
5. **Customization and forms** — guided inquiry experience and validation.
6. **Email integration** — Resend, security, delivery handling, localized notifications.
7. **SEO and QA** — accessibility, performance, metadata, tests.
8. **Deployment** — Cloudflare Workers, domain/DNS, email verification, launch checks.

Do not skip phases or implement later-phase functionality without explicit approval.

## 12. Codex working protocol

For every task:

1. Inspect relevant existing files and the current Git status.
2. Read the applicable installed Next.js documentation.
3. State a brief implementation plan and the files likely to change.
4. Implement **only** the approved scope.
5. Run relevant validation commands, typically `npm run lint`, `npx tsc --noEmit`, and `npm run build` when appropriate.
6. Report changed files, results, unresolved issues, and any assumptions.
7. Suggest a concise commit message.

**Do not commit, push, deploy, install major new services, or change production settings without explicit authorization.** Never overwrite user changes or make unrelated edits. Ask for missing business data or assets instead of inventing them.

## 13. Current project status

- Local Next.js starter created and running on Windows in VS Code.
- GitHub repository: `https://github.com/AbdullaAlHarun/norvogn`.
- Default branch: `main`; initial commit already pushed.
- Codex VS Code extension installed.
- Domain not purchased; no production DNS, mailbox, or Resend integration confirmed.
- Current work: finish Phase 0 documentation, then begin Phase 1 only when requested.

## 14. Definition of done for each milestone

A milestone is complete only when the requested behavior works, relevant checks pass or limitations are documented, mobile and desktop behavior are reviewed where applicable, and the project owner has accepted the result. Keep work reviewable and commits small.
