# CLAUDE.md

Working notes for anyone (human or Claude) building this repo. Read BRIEF.md first: it is the scope. This file is the how.

## What this is

The website and owner-facing platform for Botanic Partners, a Northern Ireland firm that helps owners of established businesses plan succession, value their business and find the right buyer. Stage one: marketing site, valuation tool and readiness score, buyer registration, newsletter and insights, and a private /admin for Jack.

Entity description (use word for word wherever we describe ourselves):

> Botanic Partners is a Northern Ireland firm that helps owners of established businesses plan succession, value their business and find the right buyer, so businesses and jobs stay local.

## Status

Planning. No application code yet. See docs/PLAN.md for the phases and which one is current. Directories and commands below marked _(planned)_ do not exist yet; update this file as each phase lands.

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

## Structure _(planned)_

```
app/                      Next.js routes (App Router)
  (site)/                 public pages: home, selling, how-it-works, buyers, about, contact, stories
  (site)/insights/        MDX articles, pillars, newsletter archive
  (site)/value-my-business/  valuation tool and results
  (legal)/                privacy, cookies, terms, valuation-disclaimer, conflicts
  admin/                  auth-protected: leads, buyers, funnel
  brand/                  brand directions, then the living style guide (noindex)
  api/                    webhooks (Cal.com), cron, PDF routes
components/               shared UI (shadcn/ui in components/ui)
config/valuation.json     every multiple and adjustment, each with source, date and [A] status
content/                  MDX: insights/, newsletter/, events/, legal/
content/emails/           nurture email copy for Jack's review (owners/, buyers/)
content/testimonials.json real, approved entries only
emails/                   React Email templates
lib/valuation/            valuation engine and readiness score (pure, server-only, unit-tested)
lib/db/                   Supabase clients and data access
lib/newsletter/           provider adapter
supabase/migrations/      SQL schema and RLS policies
tests/                    Vitest unit tests
e2e/                      Playwright specs
docs/                     PLAN.md, FUNNEL.md, SEO.md, LAUNCH_CHECKLIST.md
```

## Commands _(planned)_

```bash
pnpm dev            # local dev server on :3000
pnpm build          # production build
pnpm check          # typecheck + lint + unit tests (run before every commit)
pnpm test           # Vitest
pnpm test:e2e       # Playwright (pass --trace off unless debugging)
pnpm lighthouse     # mobile Lighthouse against a running build
```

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
