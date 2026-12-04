# Build plan: stage one

Eight phases. Each ends with something you can open in a browser, a passing test run, a Lighthouse check, a commit, and a short note on what to look at.

**How you'll see each phase:** once the GitHub repo is connected to Vercel, every phase branch gets its own preview URL. Until then I'll send phone and desktop screenshots.

**Status:** plan approved 2026-12-04. Phase 1 built; waiting for the brand choice.

---

## Phase 1. Foundation and three brand directions

**You'll see:** `/brand` with three directions side by side.

**Build**
- Scaffold: Next.js 16 (App Router, TypeScript), Tailwind 4, shadcn/ui, ESLint, Prettier, Vitest and Playwright wired up, `pnpm check` script, `.env.example`.
- Three directions, each with:
  - an original type-based wordmark as SVG (full colour and reversed),
  - a colour palette with every intended text/background pairing shown with its contrast ratio and an AA pass mark,
  - heading and body typefaces via `next/font` (open-licence fonts only, served from our domain),
  - a sample hero, button (default, hover, focus, disabled), card and form (label, hint, error).
- Working titles for the directions (internal only): **Ledger** (data-led, crisp grotesk, ink and moss), **Glasshouse** (editorial serif, deep green and warm stone), **Basalt** (sturdy and local, slate and granite with one warm accent). Final fonts and colours chosen during the build.

**Acceptance**
- `pnpm dev` and `pnpm build` run with no errors or console warnings; `pnpm check` passes.
- A unit test computes WCAG contrast for every declared pairing: 4.5:1 or more for body text, 3:1 or more for large text and interface edges. The build fails if any pairing drops below.
- No font requests leave our domain; no layout shift when fonts load.
- `/brand` is keyboard-navigable with visible focus, noindex, and scores Accessibility 95+ in Lighthouse.

**Gate:** you pick a direction (or a mix, such as "Glasshouse type with Ledger colours").

---

## Phase 2. Brand system, site shell and core pages

**You'll see:** a clickable site: home, /selling, /how-it-works, /about, /contact, the five legal drafts, a 404 page.

**Build**
- Chosen direction becomes Tailwind design tokens and the shadcn theme. `BRAND.md` (logo use, colours, type, voice, do and don't). `/brand` becomes the living style guide.
- Site shell: header and mobile menu, footer (entity description, legal links, name/address/phone from env), skip link, focus styles, reduced-motion support, 404.
- First-draft copy for every page in the brief's sitemap except the tool, buyers and insights. Home covers the problem, our promise, how it works in 4 steps, the valuation call to action, a newsletter sign-up slot and "what happens to your data". Stories section hidden while empty.
- /selling: full sale, sell a majority and stay on, management buyout, employee ownership trust, family transfer; pros, cons, timescales, common questions.
- /how-it-works: valuation to completion, confidentiality, fees placeholder, how we handle conflicts.
- /about: why NI, values, bios (placeholders), what we will and won't do.
- /contact: Cal.com embed from `NEXT_PUBLIC_CAL_LINK` and the short form (form saves from Phase 3, once the database exists).
- Legal: /privacy, /cookies, /terms, /valuation-disclaimer, /conflicts, each with a "DRAFT FOR SOLICITOR REVIEW" banner.
- /stories route and testimonial data model (renders only approved entries with permission on file; currently none).
- Every page opens with a 40 to 60 word direct answer; H2s are owner questions.
- A guardrail test scans every built page for fund-promotion language and "regulated/authorised" claims.

**Acceptance**
- On a 375px-wide phone screen, the home page says who we help and what we do in one sentence, with the valuation button, before any scrolling.
- Every nav and footer link works; unknown URLs show the 404 page.
- Playwright with axe: zero accessibility violations on every page; full keyboard walk-through with visible focus.
- Guardrail scan passes. No unsourced statistics on any page.
- Lighthouse mobile on home and /selling: Performance 90+, Accessibility, Best Practices and SEO 95+.

**Needs from you:** nothing blocking. `NEXT_PUBLIC_CAL_LINK` when you have it (Cal.com, your event type, "Copy link").

---

## Phase 3. Valuation tool and readiness score

**You'll see:** /value-my-business working end to end on a phone, with a results page.

**Build**
- `docs/FUNNEL.md` v1 (Mermaid diagram and table). The database is built to match it: sources, stages, timestamps.
- `config/valuation.json`: sector multiple ranges anchored on 4 to 5x for well-run businesses of our size, adjustments for size, owner dependence, customer concentration, recurring revenue, trend and records, the SDE path for EBITDA under about £100k, routing threshold £250k. Every number has a source, a date and an [A] mark.
- Valuation engine and readiness score (0 to 100, five sub-scores, one plain-English fix each) as a server-only module with Vitest tests for every adjustment and edge case (losses, tiny businesses, extreme concentration, missing answers, rounding, broken config).
- EBITDA helper: adds back owner pay above a market salary, one-offs and owner perks.
- Multi-step, mobile-first form (about six short screens), progress bar, back and next, progress saved in the browser.
- Gate: name, email, optional phone and business name; three separate unticked consents with stored wording version and timestamp; consent (3) links to /conflicts.
- Turnstile and rate limiting; Zod validation on the server.
- Results page: value range, readiness score and breakdown, three next steps, book-a-call-with-Jack button, disclaimer.
- Supabase schema, migrations and row-level security, tested against a local Postgres here. Leads record first and latest source (UTM, referrer, landing page), stage, EBITDA band, and the internal "fund first look" flag only when consent (3) is given. Contact form now saves too.

**Acceptance**
- A scripted phone run-through with realistic answers takes about 3 minutes; refreshing mid-way keeps answers.
- Results are only computed on the server (test proves the engine is not shipped to the browser).
- Consent boxes start unticked; results are shown whether or not any consent is ticked.
- Each lead row has consents (version and timestamp), source, stage, band and flag as specified. An RLS test proves the public key cannot read leads.
- Disclaimer visible on the tool and results page.
- Vitest suite green; Playwright covers happy path, validation errors and keyboard-only completion.

**Needs from you**
- Supabase project, London region: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (supabase.com, your project, Project Settings, API Keys; newer projects call them "publishable" and "secret").
- Cloudflare Turnstile: `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` (Cloudflare dashboard, Turnstile, Add widget; list your domain and `vercel.app`).

---

## Phase 4. Results email, lead alerts and /admin

**You'll see:** the results email in your inbox, and /admin with your test leads.

**Build**
- React Email templates: owner results email (same content and disclaimer as the results page) with a PDF summary attached; internal new-lead alert to you with band and flags.
- Email safety switch (`EMAIL_MODE` off, sandbox or live). In sandbox, every email goes only to your test addresses.
- /admin behind Supabase magic-link sign-in, allowlisted emails only: leads list with stage, band, fund-first-look flag, first and latest source, consents with versions and timestamps; lead detail with stage changes and their history; filters; CSV export (opens cleanly in Excel); export or delete one person's data on request.

**Acceptance**
- In sandbox mode, completing the tool delivers the results email (with PDF) and your alert within a minute.
- Signed out, /admin redirects to sign-in; a non-allowlisted email cannot get in.
- Every lead in /admin shows source, stage and consents.
- Deleting a person removes their personal data and leaves an anonymous audit line.

**Needs from you**
- Resend: `RESEND_API_KEY` (resend.com, API Keys) and a verified sending domain (resend.com, Domains; needs DNS access for your domain).
- `EMAIL_FROM`, `EMAIL_REPLY_TO`, `LEAD_NOTIFICATION_TO`, `ADMIN_EMAILS`, `EMAIL_SANDBOX_TO` (plain values, no secrets).
- In Supabase Auth settings: Site URL and redirect URLs (I'll give you the exact values).

---

## Phase 5. Buyer registration

**You'll see:** /buyers with registration, a confirmation page, and buyers in /admin.

**Build**
- /buyers: who we work with, how matching works, how we verify buyers.
- Registration form: buyer type, budget and equity available, funding source, sectors, regions (NI, ROI, GB), deal size, experience, timescale, LinkedIn; consents as for owners.
- Criteria stored in structured form using the same sector list and EBITDA bands as the valuation tool, ready for matching later.
- Confirmation page: what happens next; we verify buyers before sharing anything confidential.
- Admin buyers tab with source, stage, consents, filters, CSV; alert email to you.
- Buyer nurture copy (3 emails) drafted in `content/emails/buyers/`; not sending.

**Acceptance**
- A buyer can register on a phone in about two minutes; Playwright covers it.
- Criteria are stored as structured fields, not free text (test).
- Confirmation page explains next steps and verification.

**Needs from you:** nothing new.

---

## Phase 6. Newsletter, insights, lead magnet and events

**You'll see:** /insights with three pillar articles, /newsletter, the checklist download, and an events list.

**Build**
- Research Beehiiv, Kit and Resend Broadcasts (current plans, pricing, API access), recommend one in DECISIONS.md, and build a newsletter adapter with that provider and Resend Broadcasts behind it.
- Sign-up component on home, /newsletter and article footers; archive of issues on our own domain.
- /insights MDX pipeline: pillars and supporting articles, internal links both ways, author bio, "last updated", "last checked" for tax and legal figures, share links.
- Three pillar articles, 2,000+ words each, sourced and dated, with tax and legal figures checked against gov.uk, HMRC or nidirect. Outlines for six supporting articles.
- Lead magnet: "NI Succession Readiness Checklist", a one-page PDF behind email sign-up.
- Owner nurture (5 emails over 3 weeks) drafted in `content/emails/owners/`, plus a fortnightly newsletter template. Sequencer built, switched off.
- Events list fed from MDX (hidden from nav while empty).
- Auto-generated Open Graph images for every page and article.

**Acceptance**
- Sign-up reaches the provider's test list; nothing is sent to real people.
- Each pillar is 2,000+ words with sources and dates; every tax figure links to an official page.
- Checklist download works only after sign-up and is a one-page PDF.
- Every page has an Open Graph image.

**Needs from you:** newsletter provider account and key (for example `BEEHIIV_API_KEY` and `BEEHIIV_PUBLICATION_ID`, or `KIT_API_KEY`), depending on the recommendation.

---

## Phase 7. SEO and AEO pass

**You'll see:** `docs/SEO.md`, the NI Succession Index page, sitemap.xml, robots.txt, llms.txt, and validated structured data.

**Build**
- Keyword research with web search; `docs/SEO.md` maps real NI search intent to pages.
- Metadata on every route (title 60 characters or fewer, description 155 or fewer, canonical, Open Graph, Twitter, en-GB), enforced by a test that crawls every route.
- Breadcrumbs, sitemap.xml, robots.txt (AI crawlers allowed), /llms.txt.
- JSON-LD: Organization, ProfessionalService (areaServed Northern Ireland), Person (Jack, Jonah), WebSite, BreadcrumbList, Article, FAQPage, HowTo.
- NI Succession Index page from public sources (NISRA, DBT, Invest NI, Companies House), each cited with a date.
- Audit every page for the 40 to 60 word opening answer and question-style H2s.
- Local checklist: Google Business Profile, Bing Places, Search Console, Bing Webmaster Tools.

**Acceptance**
- Metadata test passes on every route.
- Structured data validates with zero errors in the Schema.org validator and Google's Rich Results Test.
- Lighthouse mobile on the five main pages meets the targets.

**Needs from you:** optional `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` codes.

---

## Phase 8. Funnel tracking, analytics and launch

**You'll see:** /admin/funnel with live counts, analytics events firing, and the final preview URL.

**Build**
- Compare Plausible and Vercel Analytics, recommend one, wire it up cookieless. Events: valuation started and completed, newsletter sign-up, buyer registration, lead magnet download, call booked.
- Cal.com webhook moves a lead to "call booked" automatically.
- /admin/funnel: funnel diagram with live counts per stage, conversion rates between stages, source breakdown.
- `docs/FUNNEL.md` final; README (what it is, stack, env vars, deploy, monthly running costs); `docs/LAUNCH_CHECKLIST.md`.
- Full Playwright suite and Lighthouse against the deployed build.

**Acceptance:** everything under "Done means" in BRIEF.md section 14, plus the five-line summary.

**Needs from you:** analytics account (for example `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`), `CAL_WEBHOOK_SECRET` (Cal.com, Settings, Developer, Webhooks).

---

## Notes on expectations

- **Rich results.** Google no longer shows HowTo rich results and limits FAQ rich results to government and health sites. We still add both (valid schema that other engines and AI answer engines read), but don't expect those snippets in Google.
- **Lighthouse on previews.** Vercel previews send a `noindex` header, which costs points in the SEO audit. SEO scores are measured on a production build; Performance, Accessibility and Best Practices on the preview.
- **Keys.** Production keys go in Vercel (Project, Settings, Environment Variables) and in `.env.local` if you run the site on your own machine. I build and test against a local Postgres and Cloudflare's public test keys, so I don't need your production keys in this workspace. If I need to apply a database change to your Supabase project from here, I'll ask through the secure credential form, which never shows me the value.
