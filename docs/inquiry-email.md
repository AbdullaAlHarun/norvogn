# Contact and quotation email

The existing forms POST same-origin JSON to `/api/inquiries/contact` and
`/api/inquiries/quote`. Next.js Route Handlers validate it with Zod and use the
official Resend SDK to send one business notification. There is no database,
separate server or automatic customer confirmation email.

## Runtime configuration

Configure these **server-only** environment variables for local development and
as Cloudflare Worker runtime secrets:

- `RESEND_API_KEY`: a Resend key authorized for the verified sending domain.
- `EMAIL_FROM`: the configured sender, including its verified domain.
- `EMAIL_TO`: the business mailbox that receives enquiries.

The existing `.env.local` is ignored and must not be overwritten. `.env.example`
contains placeholders only. Never prefix credentials with `NEXT_PUBLIC_`.
Configuration and the SDK are initialized only during delivery; importing the
handlers during a build does not require these secrets.

For `next dev`, use `.env.local`. For the Worker preview, use controlled test
values in ignored `.dev.vars`. OpenNext can also load Next.js environment files;
preview is not an email sandbox. Do not submit valid inquiries unless a real
email test has been authorized.
See [Cloudflare setup](cloudflare-deployment.md) for build and preview commands.

Keep `RESEND_DEBUG` unset or `false`. The integration refuses delivery when it
is `true`, because the SDK can log provider errors in debug mode. Provider
errors and submitted personal data are never logged by the application.

The configured business sender is used for From; the validated customer email
is used only for Reply-To. Subjects, field labels, sections and HTML/plain-text
content follow the submitted `nb` or `en` locale. Optional fields are marked as
not provided. All user content is escaped before inclusion in HTML.

## Validation and abuse protection

- Same-origin JSON POST requests only; no cross-origin CORS allowance.
- Streamed body reading stops at 32 KiB, regardless of Content-Length. Body
  reading is bounded to five seconds. Compressed requests are rejected.
- Strict schemas reject unknown fields, invalid locales and submission IDs,
  invalid emails, control characters, missing required fields, unapproved
  product/equipment values and duplicate equipment selections.
- Contact requires name, email, message and consent. Quote requires name,
  email and privacy acknowledgement. Other existing fields remain optional.
- Limits are defined in `src/lib/inquiries/contracts.ts`. The honeypot is
  visually hidden, removed from keyboard navigation and not included in email.
- `wrangler.jsonc` defines the native `INQUIRY_RATE_LIMITER` binding: 10 checks
  per 60 seconds per IP and hostname, shared by contact and quote requests.
  Only these inquiry POST handlers call it; unrelated routes are unaffected.

The Worker uses `CF-Connecting-IP`, supplied by Cloudflare, rather than trusting
`X-Forwarded-For`. Requests without that header share an unidentified bucket.
Exhaustion returns JSON HTTP 429 with `Retry-After: 60`. Missing or failing
bindings return HTTP 503 before email handling. There is no unlimited fallback.

Cloudflare counts are approximate, eventually consistent and separate in each
Cloudflare location. This is abuse protection, not a strict worldwide limit or
email-spending cap. Local binding simulation cannot establish production
enforcement; verify it on a protected deployment before public use.

References: [Cloudflare rate limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/),
[Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys).

## Delivery and retry semantics

The button and fields are disabled while sending, with an immediate ref lock
against repeated clicks before React renders. A browser-generated UUID is reused
for retries of the same payload while the form remains mounted. Resend receives
this as its idempotency key; repeated accepted attempts return the original
result during Resend's 24-hour retention window. Emails contain that UUID as a
reference; this is not a database record or a globally guaranteed sequence.

Provider calls time out after 15 seconds and the browser after 25 seconds.
Network failures retain entries and the retry ID. A same-payload browser attempt
older than 23 hours is blocked, advising direct contact. Changing the payload,
reloading or opening another tab creates a new attempt, so these are not durable
or permanent duplicate guarantees. Do not promise guaranteed mailbox delivery.

Success is returned only when Resend accepts the notification and returns an
email ID. A timeout may occur after acceptance; retry unchanged details on the
same page to reuse the key. Provider conflicts ask for direct contact instead
of silently creating another request. The form resets only after acceptance;
the quote's original model prefill and default product selection are retained.
No personal data or attempt details are persisted in browser storage.

Review processor/retention disclosures and mailbox deletion procedures before
launch. Both localized privacy pages identify Cloudflare as the selected host;
account-specific processor and transfer verification remains outstanding.

## Verification and manual acceptance

`npm run test:inquiries` runs offline tests. The entire test process blocks real
network access, and Resend requests are mocked. It does not load `.env.local`.

After reviewing the implementation, manually test on all four pages:

1. `/kontakt`, `/en/contact`, `/tilbud` and `/en/quote`.
2. Submit empty required fields; check labels, inline errors and first-error focus.
3. Use your own controlled test contact address, fill optional fields and select
   several equipment choices. Verify a model-prefilled quote link still works.
4. Submit once. Check the loading state, accepted message and reset behavior.
5. Check the business mailbox and Resend dashboard for one notification, localized
   subject/content, every submitted field and the correct Reply-To. No customer
   confirmation email should be sent.
6. Test safe retry by simulating an offline browser or temporarily using an invalid
   runtime configuration in an isolated preview. Entries must survive failure.
   Restore the preview configuration afterward; never edit production secrets
   merely to test failures.
7. In the deployed preview, check native rate limiting, same-origin handling and
   runtime secret availability. These platform checks cannot be verified locally.

No automatic test sends a real email. Production mailbox placement, DNS and the
Cloudflare rate-limit binding require owner-run acceptance after deployment approval.
