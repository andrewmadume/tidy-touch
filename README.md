# TidyTouch

## Vercel hosting

## TidyTouch bookings through Mfaro Booking

TidyTouch’s booking page is `https://mfarobooking.vercel.app/?book=aab06072-7187-4d07-a761-e9b211c3ffca`. The website’s `/booking` page embeds this customer page and provides a direct-link fallback. All existing Book Now and service/package booking links lead to `/booking`. Bookings are stored in Mfaro Booking rather than sent through the legacy enquiry email endpoint.

Configured business: TidyTouch, Harare, Zimbabwe; USD; Africa/Harare; daily booking hours 08:00–18:00. House Cleaning, Laundry Services and Ironing Services each use a one-hour slot at US$20. Mfaro holds one appointment at a time against the TidyTouch Team and TidyTouch Service Appointment resource. No online deposit is requested. The Mfaro default 60-minute notice, 365-day advance window and 24-hour cancellation window remain editable in Settings.

The central website configuration contains the approved contact email and phone. `bookingUrl` can be changed there if the business booking link changes. Keep `mfarobooking.vercel.app` in the `frame-src` directive in `vercel.json` and `public/_headers`. Contact email enquiries remain separately configurable; they are not required for Mfaro bookings.

### Deployment settings

The repository also supports Git-connected Vercel deployment using `vercel.json` and Node.js functions under `api/`. These reuse the exact enquiry handler from the Cloudflare implementation. Set `SITE_URL` to the production HTTPS origin for the build. Configure the same six enquiry variables described below in Vercel’s production environment to enable forms. Until email and Turnstile are configured, the public website can be browsed while forms clearly show that enquiries are unavailable. Pushes to `main` deploy automatically once the Git integration is linked.

A responsive React + TypeScript business website for house cleaning, laundry and ironing. Built with Vite, Lucide icons and modern CSS. Cloudflare Workers serves prerendered HTML and a protected enquiry API.

## Status

All nine pages and a custom 404 are implemented. Booking/contact email delivery requires the configuration below. No business contact details, locations, prices, reviews, insurance or certifications have been invented. Unconfigured forms are disabled and the API returns 503; they never claim a booking was received. Stock images are illustrative, and the testimonial is explicitly a demonstration placeholder.

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Vite runs the frontend at the URL printed in the terminal. Vite alone does not serve the enquiry backend. For the full application:

```sh
npm run build
cp .dev.vars.example .dev.vars
npm run preview
```

The portable preview adapter serves built assets and the real Worker handler at http://127.0.0.1:8787 with forms unconfigured. For an authenticated Cloudflare runtime preview using `.dev.vars`, run `npm run preview:cloudflare`. On Windows use `Copy-Item .dev.vars.example .dev.vars`. All real credentials belong in ignored `.dev.vars` locally or Cloudflare secrets in production. Never prefix secrets with `VITE_`.

## Pages and source

- `/`: hero, services, reasons to choose, four-step enquiry process, featured laundry, clearly labelled demonstration testimonial and booking calls to action.
- `/about`: introduction, story, mission, vision, values and quality approach.
- `/services`: 17 house-cleaning activities, 11 laundry activities and 8 ironing activities, each with a representative image, description and preselected enquiry link.
- `/packages`: Tidy Home, Fresh Laundry, Perfectly Pressed, Complete TidyTouch and custom enquiries.
- `/booking`: multiple service selection, property details, scheduling preferences, instructions, consent and spam protection.
- `/gallery`: category filters, keyboard-dismissible accessible lightbox and an honest empty state for future before/after images.
- `/faqs`: 12 interactive questions with coverage and equipment caveats.
- `/contact`: enquiry form, editable contact details and optional map.
- `/privacy`: adaptable draft describing the actual data flow; requires business-specific review.

`src/config.ts` is the central business contact configuration. `src/data.ts` contains editable services, packages, FAQs and gallery captions. `src/App.tsx` contains reusable page, navigation, form, gallery and service components. `src/styles.css` contains responsive design. `server/worker.ts` contains the backend. `scripts/prerender.tsx` generates search-readable HTML, unique metadata, Open Graph tags, canonical URLs, sitemap and custom 404.

## Business configuration

Edit `src/config.ts` with confirmed telephone (international format), WhatsApp number (international digits), email, address, service areas, operating hours, social account URLs and optional HTTPS Google Maps embed URL. Empty fields show “To be confirmed”; call/email links and floating WhatsApp appear only when configured. Use absolute HTTPS social URLs. No unsupported coverage claim is included in structured data.

Replace representative photography with owner-approved project images when available. Current imagery is downloaded locally from Unsplash; source photo IDs are in `ASSETS.md`. Keep genuine before/after photos and customer reviews separate from illustrative content.

Review `/privacy` for the responsible party, privacy contact, actual jurisdiction, retention period, Information Officer (where relevant), cross-border safeguards and provider arrangements before accepting personal information.

## Configure enquiries

1. In Resend, verify a domain you control and obtain a sending API key. Select a verified `ENQUIRY_FROM` address and the owner’s `ENQUIRY_TO` mailbox.
2. In Cloudflare Turnstile, register the production hostname and create a managed widget. Use action `enquiry` (set by the frontend).
3. Set these Worker secrets, using the CLI’s hidden prompts or the Cloudflare dashboard:

```sh
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put ENQUIRY_FROM
npx wrangler secret put ENQUIRY_TO
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put TURNSTILE_SITE_KEY
npx wrangler secret put PUBLIC_ORIGIN
```

`PUBLIC_ORIGIN` is the exact production HTTPS origin without a trailing slash, for example your real workers.dev or custom-domain origin. `TURNSTILE_SITE_KEY` is public and returned by `/api/config`; the other credentials are never sent to the browser. All six values must exist to enable forms. Use the same values in `.dev.vars` for local testing, with a separately configured local/test Turnstile widget. Production rejects a Turnstile result unless its hostname and action match, so generic test keys alone are insufficient for an end-to-end production check.

The API validates fields server-side, checks same-origin requests, limits the body to 16 KiB, requires consent, rejects the honeypot and verifies Turnstile. It then submits a plain-text email to Resend with an idempotency key. Success is returned only when the email provider accepts a message ID. Email acceptance is an enquiry receipt, not proof of inbox delivery or a confirmed appointment. Do not enable an unconditional success message, store secrets in frontend code, or bypass spam protection to make a test pass.

## Cloudflare deployment

Target: **Cloudflare Workers with static assets**. This architecture preserves the backend; a static-only Pages upload would not supply the enquiry API.

1. Authenticate with `npx wrangler login` and choose the intended Cloudflare account. No authenticated account was available during implementation.
2. In Cloudflare Workers & Pages, create/import a Worker connected to `andrewmadume/tidy-touch`, branch `main`.
3. Set build command `npm run build`, deploy command `npx wrangler deploy`. Static output is `dist`; `wrangler.jsonc` binds it as `ASSETS`. Wrangler compiles `server/worker.ts` for the Cloudflare runtime.
4. Set the build environment variable `SITE_URL` to your actual HTTPS site origin. For a local shell: `SITE_URL=https://your-real-origin npm run build` (PowerShell: `$env:SITE_URL='https://your-real-origin'; npm run build`). Without it, the output intentionally disables indexing and has no fabricated canonical origin.
5. Configure the six secrets above and the Turnstile hostname. Add the custom domain if desired, and make `PUBLIC_ORIGIN` match it exactly.
6. Deploy. From a local authenticated shell, `npm run deploy` builds and deploys the same configuration.
7. Verify the literal URL returned by Cloudflare over HTTPS. Open all routes, request a non-existent page and confirm a genuine HTTP 404, and check `/api/config` reports ready.
8. Send one owner-approved test booking and one contact enquiry, confirm receipt in the mailbox and check failure handling. Delete test records from the mailbox when no longer needed.
9. Confirm titles, canonical URLs, sitemap and robots use the real domain. Check mobile navigation, service preselection, gallery filters, lightbox, FAQ and configured contact links.

Cloudflare’s account access, domain, verified sender, receiving mailbox and Turnstile credentials are required for a live production release. The repository contains deployment preparation; do not describe it as live until the actual public URL has been checked.

Cloudflare references: [static asset routing](https://developers.cloudflare.com/workers/static-assets/), [Turnstile validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/). Email reference: [Resend API](https://resend.com/docs/api-reference/emails/send-email).

## Tests and quality checks

```sh
npm test
npm run build
npx wrangler deploy --dry-run
```

Tests exercise valid bookings/contact requests, invalid dates and room counts, phone/email validation, missing consent, missing credentials, origin checks, body limits, honeypots, Turnstile hostname/action checks, failed email delivery, successful provider acceptance and provider network errors. External services are mocked; real email delivery still requires the live smoke test above. GitHub Actions runs tests and the production build for pushes and pull requests.

The design supports desktop, tablet and mobile, keyboard focus, reduced motion, semantic headings, visible labels, a skip link, native FAQ disclosure controls, a focus-managed gallery dialog and centralised contact links. `_headers` applies a content security policy and defensive browser headers. Assets are served locally; Google Fonts and configured Turnstile are the external runtime resources. No advertising analytics are installed.
