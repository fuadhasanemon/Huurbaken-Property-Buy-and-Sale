# Huurbaken

<img src="public/logo.svg" alt="Huurbaken" width="260">

Production website for **Huurbaken**, a fictional company that buys rented homes and buildings directly from their owners. Bilingual (Dutch default, English), with a 3-step lead form that stores leads in Postgres and emails them.

> **Test website.** Huurbaken does not exist. All company details, figures, people, addresses and phone numbers are fictional.

- **Live:** https://huurbaken-gilt.vercel.app/en
- **Repo:** https://github.com/fuadhasanemon/Huurbaken-Property-Buy-and-Sale

---

## Brand

**Concept.** A Dutch canal-house gable with one lit window: _huur_ means rent and _baken_ means beacon. In the hero skyline, typing a valid postcode lights the owner's window, so the beacon becomes theirs.

### Logo files

| Preview                                                | File                                                                        | Use                                                                |
| ------------------------------------------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| <img src="public/logo.svg" alt="" width="160">         | [`public/logo.svg`](public/logo.svg)                                        | Full logo on light backgrounds (wordmark outlined, no font needed) |
| <img src="public/logo-inverse.svg" alt="" width="160"> | [`public/logo-inverse.svg`](public/logo-inverse.svg)                        | Full logo on dark backgrounds                                      |
| <img src="public/logo-mark.svg" alt="" width="40">     | [`public/logo-mark.svg`](public/logo-mark.svg)                              | Gable mark only                                                    |
| <img src="app/icon.svg" alt="" width="32">             | [`app/icon.svg`](app/icon.svg) · [`public/favicon.svg`](public/favicon.svg) | SVG favicon                                                        |
|                                                        | [`app/favicon.ico`](app/favicon.ico)                                        | ICO favicon (16, 32, 48 px)                                        |
| <img src="app/apple-icon.png" alt="" width="32">       | [`app/apple-icon.png`](app/apple-icon.png)                                  | Apple touch icon (180 px)                                          |
| <img src="public/icon-512.png" alt="" width="32">      | [`public/icon-512.png`](public/icon-512.png)                                | PWA / manifest icon (512 px)                                       |

The icons in `app/` follow Next.js file conventions, so Next generates the `<link rel="icon">` and `apple-touch-icon` tags automatically. The original design files live in [`design/assets/`](design/assets).

### Colours

| Swatch                                            | Name                  | Hex       | CSS variable | Use                                     |
| ------------------------------------------------- | --------------------- | --------- | ------------ | --------------------------------------- |
| ![](https://placehold.co/24x24/0F3B3A/0F3B3A.png) | Gracht (canal green)  | `#0F3B3A` | `--gracht`   | Primary brand colour, dark sections     |
| ![](https://placehold.co/24x24/1C5553/1C5553.png) | Gracht 2              | `#1C5553` | `--gracht-2` | Hover, secondary dark                   |
| ![](https://placehold.co/24x24/F2B705/F2B705.png) | Baken (beacon yellow) | `#F2B705` | `--baken`    | Calls to action and the lit window only |
| ![](https://placehold.co/24x24/D9A300/D9A300.png) | Baken 2               | `#D9A300` | `--baken-2`  | Pressed state                           |
| ![](https://placehold.co/24x24/EEF1EC/EEF1EC.png) | Kalk (lime-wash)      | `#EEF1EC` | `--kalk`     | Page background                         |
| ![](https://placehold.co/24x24/FFFFFF/FFFFFF.png) | Wit (white)           | `#FFFFFF` | `--wit`      | Cards, form fields                      |
| ![](https://placehold.co/24x24/13211F/13211F.png) | Inkt (ink)            | `#13211F` | `--inkt`     | Body text, footer                       |
| ![](https://placehold.co/24x24/5E706B/5E706B.png) | Steen (stone)         | `#5E706B` | `--steen`    | Secondary text                          |
| ![](https://placehold.co/24x24/C9D6D1/C9D6D1.png) | Lijn (line)           | `#C9D6D1` | `--lijn`     | Borders and rules                       |
| ![](https://placehold.co/24x24/B42318/B42318.png) | Fout (error)          | `#B42318` | `--fout`     | Form errors                             |

Contrast: Inkt on Kalk 14.6:1, Kalk on Gracht 10.8:1, Inkt on Baken 9.1:1, Steen on Kalk 4.6:1 (all WCAG AA).

### Fonts

Both are Google Fonts under the SIL Open Font License, self-hosted through `next/font` (no request to Google at runtime).

- **Bricolage Grotesque**: headings and wordmark (700, width 88)
- **Public Sans**: body text and interface (400 to 700)

Type scale ratio 1.25 on an 18 px base.

---

## Stack and why

| Choice                                         | Why                                                                                                                  |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Next.js 16 (App Router, TypeScript strict)** | Static generation for every page, one serverless route for leads, built-in metadata, sitemap, OG images and icons    |
| **Plain CSS + CSS Modules**                    | The approved design ships as one stylesheet; porting it 1:1 keeps the build pixel-faithful without a framework layer |
| **next-intl**                                  | Localised slugs (`/nl/verkopen` ↔ `/en/sell`), locale detection on `/`, typed messages                               |
| **Neon Postgres + Drizzle ORM**                | Serverless HTTP driver fits Vercel functions; Drizzle gives typed queries and SQL migrations                         |
| **zod**                                        | One schema validates on the client (per step) and on the server                                                      |
| **Resend**                                     | Email for each new lead, with reply-to set to the owner                                                              |
| **Playwright + axe-core**                      | End-to-end tests at 390, 768 and 1440 px, plus accessibility checks on every page                                    |

## Features

- Pages, each in Dutch and English: home, sell (`/verkopen`, `/en/sell`), thank-you (`/bedankt`, `/en/thank-you`), how it works (`/werkwijze`, `/en/how-it-works`), about (`/over-ons`, `/en/about`), brand (`/merk`, `/en/brand`), privacy, and a 404 page. `/` redirects by browser language.
- The language switch keeps you on the equivalent page and, on the sell page, keeps your step and what you've typed.
- Hero skyline: a valid postcode lights the owner's window. The quick form prefills the sell page with `pc`, `nr` and `type`.
- Lead form:
  - 3 steps with a progress bar, inline errors linked to their fields, and focus moved to each step's heading.
  - A hidden spam-trap field, `company_website`, and a required consent checkbox.
  - Language and UTM codes are stored with each lead.
  - Without JavaScript it becomes a single page that still submits.
- Leads endpoint, `POST /api/leads`, checks in this order: zod validation, the spam-trap field, then a rate limit of 5 leads per 10 minutes per IP. IPs are stored only as a salted SHA-256 hash. It answers with JSON or a 303 redirect.
- SEO: per-locale metadata, canonical and hreflang tags (nl, en, x-default), sitemap, robots, an Open Graph image via `next/og`, and Organization JSON-LD.
- Security headers: CSP, `nosniff`, Referrer-Policy, `frame-ancestors 'none'`, HSTS and Permissions-Policy. The CSP allows inline scripts instead of using nonces, so pages can stay static.

## Local setup

Requirements: Node 20.9+ (22 recommended).

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run db:migrate           # creates the leads table (needs DATABASE_URL)
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable               | Required           | Description                                                                                                                   |
| ---------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`         | Yes, in production | Neon Postgres connection string. Set automatically by the Vercel Marketplace Neon integration                                 |
| `IP_HASH_SALT`         | Yes, in production | Long random string used to hash client IPs for rate limiting (`openssl rand -hex 32`)                                         |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | Absolute origin for canonical URLs, hreflang, sitemap and OG, without a trailing slash. Falls back to Vercel's production URL |
| `RESEND_API_KEY`       | Optional           | Enables lead emails                                                                                                           |
| `LEAD_NOTIFY_EMAIL`    | Optional           | Recipient(s), comma-separated                                                                                                 |
| `LEAD_NOTIFY_FROM`     | Optional           | Sender; defaults to `onboarding@resend.dev`, which only delivers to the Resend account's own address                          |
| `LEADS_STORE=memory`   | Local tests only   | Keeps leads in memory instead of Postgres; ignored on Vercel                                                                  |

Where a lead goes:

- **With a database:** the lead is saved, then emailed.
- **Without a database:** the email is the only copy, so a failed send returns an error.

Secrets live only in env files; just `.env.example` is committed.

## Scripts and tests

```bash
npm run lint        # ESLint
npm run typecheck   # next typegen + tsc --noEmit
npm run build       # production build
npm test            # Playwright: builds, starts on :3100 with LEADS_STORE=memory
PLAYWRIGHT_BASE_URL=https://<live-url> npx playwright test   # run against a deployment (no submissions)
```

Latest local run: **111 passed, 9 skipped**. The skipped tests are the API tests, which run only on the desktop project by design. axe reports zero violations on every page at all three viewports.

GitHub Actions (`.github/workflows/ci.yml`) runs lint, typecheck and build on every push and pull request.

## Deployment (Vercel)

1. Import the GitHub repo at vercel.com/new. The Next.js preset is detected; keep Root Directory empty.
2. In the project, open Storage → Create Database → Neon, and connect it to Production and Preview. This sets `DATABASE_URL`.
3. Under Settings → Environment Variables, add `IP_HASH_SALT`, `NEXT_PUBLIC_SITE_URL`, and optionally `RESEND_API_KEY` and `LEAD_NOTIFY_EMAIL`.
4. Run the migration once: `vercel env pull .env.local && npm run db:migrate`.
5. Redeploy, then check:
   - `/nl` and `/en` load over HTTPS.
   - The language switch keeps you on the matching page.
   - A test submission reaches the thank-you page and its row appears in Neon.
   - A submission with the spam-trap field filled is rejected.

No domain is hardcoded anywhere; all absolute URLs come from `NEXT_PUBLIC_SITE_URL`.

## How I used AI

I built this with Claude Code (Claude Opus) as a pair programmer, working from the approved static design in `design/`:

- **Porting the design:** the AI ported the stylesheet and the NL/EN dictionary into Next.js and next-intl, and generated the skyline component from the design's SVG.
- **Reading the docs:** it checked the bundled Next.js 16 docs for breaking changes, such as `proxy.ts` and params passed as Promises.
- **Writing the code:** it wrote the lead pipeline (zod schema, rate limit, Drizzle migration) and the Playwright and axe test suite.
- **Checking the result:** it compared side-by-side screenshots against the design and fixed regressions found by the tests.

Every change was reviewed and verified by running lint, typecheck, build and tests before committing.

## Note

All data on this site is fictional and for test purposes only. Leads submitted here are test data.
