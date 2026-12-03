# Task 13 — Final launch content corrections

3 December 2026. Starting commit: `0362b7fb82b08adc6a3db9d39863b0dceb016c9a`.

Migration follow-up: Cloudflare Workers through OpenNext now replaces the Netlify
hosting target described in this historical report. See
[Cloudflare migration](cloudflare-deployment.md) for current configuration and
acceptance gates. Existing content approvals remain in effect; Cloudflare
processor/transfer verification replaces the Netlify-specific hosting gate.

## Corrections

Both privacy policies retain the approved ten-section layout and controller details: Norvogn AS, organization number 938 723 176, Lysaker torg 5, 1366 Lysaker, Norway, post@norvogn.no.

The policies describe actual form fields, submission reference, language, email processing and necessary technical data. They identify Netlify hosting/server processing, Resend form-email delivery and domene.no / Domene AS business email hosting. On 2026-12-03 the owner confirmed Resend's **Ireland (eu-west-1)** sending region and completed verification of **send.norvogn.no**. Both policies now name the confirmed region and subdomain; no runtime configuration was changed.

Resend's European sending region does **not** mean EU-only storage: [Resend states that message data and logs are stored in the USA regardless of sending region](https://resend.com/security/gdpr). The policy distinguishes these facts and links to provider information without asserting that Norvogn has verified particular agreements or transfer safeguards.

Contact checkbox, error and email-label wording now acknowledge reading the privacy policy. Required fields, payload keys, validation and submission behaviour remain unchanged. The policy distinguishes legitimate interests for general/B2B enquiries, necessary pre-contractual processing for individuals, legal obligations and website security. It retains rights and complaints to Datatilsynet. No tracking, analytics, cookie banner or new feature was introduced.

Outdated instructions about a future final policy/hosting provider were removed. The public policies reflect confirmed facts; outstanding account-specific compliance verification is recorded separately below. Neither policy claims verified processor agreements, established transfer safeguards or EU/EEA-only processing.

## Retention procedure — owner approved

On 2026-12-03 the owner approved the **12-month limit after the last meaningful contact** for unsuccessful enquiries and the mailbox review/deletion procedure. Both policies now state this as adopted policy. Necessary exceptions for a documented ongoing matter, statutory obligation or specific legal claim remain explicit.

Approved mailbox review/deletion procedure:

1. Assign a responsible person and a regular review schedule.
2. Identify closed unsuccessful enquiries and their last meaningful contact date.
3. Delete unnecessary correspondence and attachments from inbox, sent mail, archives, trash and local copies. Document justified exceptions without retaining unnecessary contents.
4. Confirm provider email/log retention, deletion-request handling and backup expiry. Do not promise immediate backup removal or automated deletion.

The policy describes manual mailbox review and deletion of unnecessary messages, attachments and local copies. It does not promise automated deletion or immediate removal of provider backups. The owner must carry out the adopted procedure; no particular assignee or review schedule is represented as already configured. Provider-specific retention/deletion settings remain unverified. [Datatilsynet guidance](https://www.datatilsynet.no/rettigheter-og-plikter/virksomhetenes-plikter/informasjon-og-apenhet/hva-skal-virksomheten-gi-informasjon-om/) requires sufficiently specific retention and recipient/transfer disclosures.

## Product accuracy

Both public translations now omit the unsupported **40–60 km/h**, **80 km range**, **more than 50 national standards** and **two-tonne axle-capacity** figures. They require configuration-specific performance, load and compliance documentation instead.

Unverified voltage options, outlet counts, battery quantity/maintenance claims, EU/USA component wording and broad safety/quality claims were removed or replaced with concrete confirmation requirements. Tyre designations remain attributed to manufacturer information and explicitly require confirmation. Existing VIN, road-use, brand and variant qualifications remain. No guaranteed delivery period or warranty was found in the public localized copy.

Supplier source records and lookup keys remain for traceability; the UI renders localized feature wording. All ten models, Camper showroom, photographs, commercial metadata and routes are preserved.

## Photograph clearance register

| Images | Owner confirmation and restrictions |
| --- | --- |
| Nine manufacturer lead photos, `public/images/catalogue/norvogn/*.webp` | Owner reaffirmed public website publication approval on 2026-12-03. Previous 2026-10-31 authorization, including rebranding, is preserved. |
| Compact: `dsc02926-30.webp`, `dsc02911-19.webp`, `dsc02930-33.webp`, `dsc02940-43.webp`, `dsc02932-35.webp` under `public/images/catalogue/compact/` | Owner explicitly approved all five images for public website publication on 2026-12-03, preserving current treatments and layouts. This supersedes the local-development-only restriction. Existing embedded branding is retained; no clean-original substitution is required by this approval. |
| Camper: `exterior.webp`, `interior.webp`, `lounge.webp`, `kitchenette.webp` under `public/images/campers/` | Owner explicitly approved all four images for public website publication on 2026-12-03, preserving current treatments and layouts. |
| Customer project: `open-hatch.webp`, `transport.webp`, `delivery.webp`, `front.webp`, `side.webp` under `public/images/customer-projects/classic/` — Norvogn7, 6, 5, 2, 1 | Owner explicitly approved these five images for public website publication on 2026-12-03, preserving current treatments and layouts. No additional licensing scope or separate social-media campaign use is inferred. Existing social metadata is unchanged. MENY is not identified as the customer. |
| Norvogn4 | Remains withheld pending the identifiable person's publication permission. |
| Norvogn8 | Remains excluded as a render. |

The approval source is the owner's explicit Task 13 confirmation in this conversation, not inferred design approval or a separately inspected third-party licence. These approvals resolve the recorded public website publication gates for the listed images. No photograph or original source file was removed, replaced or edited. Any removal/replacement or new publication scope requires a separate owner decision.

## Remaining launch gates

- **Owner-confirmed outstanding:** Netlify processor agreement, Resend processor agreement and domene.no processor agreement have not yet been verified.
- **Owner-confirmed outstanding:** provider-specific retention settings and international-transfer safeguards have not yet been verified. Complete account-specific recipient-country/subprocessor, log/backup retention and deletion checks, and establish the applicable lawful transfer mechanism before public launch. Public provider terms alone do not prove verification: [Netlify DPA](https://www.netlify.com/pdf/netlify-dpa.pdf), [Resend regions](https://resend.com/docs/dashboard/domains/regions), [domene.no terms/DPA](https://www.domene.no/brukerbetingelser/).
- The retention decision, Resend region/domain confirmation and listed photograph publication approvals are resolved. Operational execution of the approved mailbox procedure remains the owner's responsibility.
- Following separately authorized protected deployment, verify actual hosting/cookie behaviour, runtime email delivery and native rate limiting. None can be established by this local content task.
- Keep noindex until explicit launch authorization; metadata and header protection remain enabled.

Public launch still requires completion of the outstanding provider/compliance verification and authorized production acceptance. The listed photograph publication permissions and retention-policy approval are no longer blockers.

## Files and validation

Changed: `messages/nb.json`, `messages/en.json`, `src/app/[locale]/personvern/page.tsx`, permission comments in `src/data/catalogue.ts`, `src/data/customer-projects.ts` and `src/app/[locale]/campere/page.tsx`, the permission cross-reference in `docs/commercial-seo.md`, and this report. No design/CSS, route, navigation, specification-source, dependency, environment or image files were modified.

The initial Task 13 validation passed ESLint, TypeScript, production build, nine offline inquiry tests, both privacy pages and all 20 localized product pages. Unsupported performance, standards-count and capacity figures were absent from rendered feature tables. After applying the owner's confirmations, ESLint, TypeScript and a fresh production build passed again. Targeted browser checks passed on both revised privacy pages: approved 12-month policy, Ireland region, verified sending subdomain, US processing disclosure, six responsive checks and four axe checks, with no overflow, accessibility violations or browser exceptions. Unconfirmed/adoption-pending wording is absent from the public policies. The follow-up did not repeat the comprehensive site audit or unchanged form/backend tests.

Six privacy-layout checks at 320, 390 and 1440px found no horizontal overflow. Four mobile/desktop axe checks found no WCAG A/AA violations. Localized contact acknowledgement/required payload and quotation model-prefill checks passed. No browser exceptions were recorded. Existing commercial copy was compared with the pre-task snapshots and remains unchanged. Noindex meta/header protection remains enabled, and `git diff --check` passed. Temporary scripts and evidence remain in ignored `.next/cache/task13/`. The validation server and owned browser were stopped; no real email was sent.

No commit, push, deployment, DNS change or noindex removal was performed.

Suggested commit after approval: `fix: clarify launch privacy and product disclosures`
