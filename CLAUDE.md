# CLAUDE.md

Working notes for anyone (human or Claude) building this repo. Read BRIEF.md first: it is the scope. This file is the how.

## What this is

The website and owner-facing platform for Botanic Partners, a Northern Ireland firm that helps owners of established businesses plan succession, value their business and find the right buyer. Stage one: marketing site, valuation tool and readiness score, buyer registration, newsletter and insights, and a private /admin for Jack.

Entity description (use word for word wherever we describe ourselves):

> Botanic Partners is a Northern Ireland firm that helps owners of established businesses plan succession, value their business and find the right buyer, so businesses and jobs stay local.

## Status

Phase 1 built: project set-up and three brand directions on /brand. Waiting for Jack to choose a direction. See docs/PLAN.md for the phases. Directories below marked _(planned)_ do not exist yet; update this file as each phase lands.

Next.js note: this is Next.js 16.5 with Cache Components on. Its APIs differ from older versions; read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code (AGENTS.md, which `next dev` maintains, says the same).

## Stack

- Next.js 16 (App Router, TypeScript, React 19), static generation by default
- Tailwind CSS 4 and shadcn/ui
- MDX for insights, newsletter archive, events and legal copy
- Supabase: Postgres, Auth (magic link, /admin only), row-level security on every table
- Resend and React Email for transactional and nurture email
- Newsletter provider behind an adapter (provider chosen in Phase 6; see DECISIONS.md)
- Cal.com embed for booking calls with Jack
- Cookieless analytics: Plausible or Vercel Analytics (chosen in Phase 8)
- Cloudflare Turnstile on every public form
- Zod for all validation (client and server share schemas)
- Vitest (valuation maths, scoring, utilities), Playwright (main flows, accessibility)
- Hosting: Vercel
- Package manager: pnpm

Do not add a dependency that is not on this list without asking Jack first. Record the answer in DECISIONS.md.

## Structure

```
app/                      Next.js routes (App Router)
  layout.tsx, page.tsx    root layout (en-GB) and holding page
  globals.css             Tailwind import and design tokens (--bp-* custom properties)
  brand/                  brand directions (noindex); becomes the living style guide
  (site)/                 public pages _(planned)_
  (site)/insights/        MDX articles, pillars, newsletter archive _(planned)_
  (site)/value-my-business/  valuation tool and results _(planned)_
  (legal)/                privacy, cookies, terms, valuation-disclaimer, conflicts _(planned)_
  admin/                  auth-protected: leads, buyers, funnel _(planned)_
  api/                    webhooks (Cal.com), cron, PDF routes _(planned)_
components/ui/            shadcn-style primitives: button, card, native form controls
components/brand/         Wordmark component and generated path data
components/               shared site components (photo placeholder ...)
lib/brand/directions.ts   the three palettes, fonts and contrast pairings (single source of truth)
lib/color/contrast.ts     WCAG contrast maths
lib/utils.ts              cn() class helper
public/brand/             wordmark and mark SVGs, full colour and reversed
scripts/brand/wordmark.py regenerates the wordmarks from font outlines (dev only)
scripts/lighthouse.mjs    mobile Lighthouse with the brief's targets
tests/                    Vitest unit tests
e2e/                      Playwright specs (mobile and desktop) with axe accessibility checks
docs/                     PLAN.md; later FUNNEL.md, SEO.md, LAUNCH_CHECKLIST.md
config/valuation.json     multiples and adjustments with source, date and [A] status _(planned)_
content/                  MDX content and email copy for review _(planned)_
emails/                   React Email templates _(planned)_
lib/valuation/            valuation engine and readiness score _(planned)_
lib/db/                   Supabase clients and data access _(planned)_
supabase/migrations/      SQL schema and RLS policies _(planned)_
```

## Commands

```bash
pnpm install
pnpm dev                 # local dev server on :3000
pnpm build               # production build
pnpm start               # serve the production build on :3000
pnpm check               # typecheck + lint + format check + unit tests (run before every commit)
pnpm test                # Vitest unit tests
pnpm test:e2e            # Playwright: builds, serves on :3100, runs mobile and desktop
pnpm lighthouse / /brand # mobile Lighthouse against a running server (LH_BASE_URL, CHROME_PATH)
pnpm format              # Prettier (Markdown is excluded on purpose)
```

On a new machine, run `pnpm exec playwright install chromium` once before `pnpm test:e2e`.

Gotchas:

- Stop old `next start` servers before re-running Lighthouse: a stale server serves a build that no longer exists and produces 404s and 500s on CSS.
- The cloud build workspace cannot reach ui.shadcn.com, so add shadcn components by hand in `components/ui`.
- New brand colours go in `lib/brand/directions.ts`; the contrast test checks every pairing in `pairings`.

## Rules that apply to every change

Guardrails (from BRIEF.md section 11, non-negotiable):

- Never promote the fund. No returns, targets, fund size or invitation to invest. The fund appears only in /conflicts and in consent wording.
- Valuations are indicative estimates, not formal valuations or financial, tax or legal advice. Say so on the tool, results page, emails and /valuation-disclaimer.
- No fabricated testimonials, reviews, statistics, logos or "as featured in". Every statistic carries a source and a date. If we cannot source a number, it does not go on the site; it goes in OPEN_QUESTIONS.md.
- Never show a seller's name or identifying details publicly.
- Never describe Botanic Partners as regulated or authorised by anyone. Legal pages carry "DRAFT FOR SOLICITOR REVIEW".
- Consents are separate, unticked, and stored with wording version and timestamp. Getting valuation results never depends on ticking a consent.
- No email goes to a real person until Jack switches sending on (EMAIL_MODE). Never bulk-import contacts into the newsletter.
- WCAG 2.2 AA: keyboard navigation, visible focus, labels, contrast, reduced motion.
- Zod validation server-side, Turnstile and rate limiting on public forms, RLS on every table, no secrets in the repo. Every env var goes in .env.example.

Content and voice:

- Plain UK English (organise, colour, programme, £). Short sentences. Calm. Specific to Northern Ireland.
- Every page and article opens with a 40 to 60 word direct answer. H2s are the questions owners actually ask.
- Tax and legal figures are checked against gov.uk, HMRC or nidirect and show a "last checked" date.
- Every assumption we make up (multiples, thresholds, salary benchmarks) is marked [A] and listed for Jack to confirm.
- Placeholders are visibly labelled and listed in OPEN_QUESTIONS.md.

SEO and metadata:

- Every route exports metadata: unique title of 60 characters or fewer, description of 155 or fewer, canonical, Open Graph, Twitter, en-GB.
- /brand, /admin, /stories (while empty) and draft legal pages are noindex and kept out of the sitemap.

Working process:

- After each phase: run it, fix errors, run unit and e2e tests and Lighthouse, commit with a clear message, then report what to look at.
- Record decisions in DECISIONS.md, questions for Jack in OPEN_QUESTIONS.md, deferred ideas in BACKLOG.md.
