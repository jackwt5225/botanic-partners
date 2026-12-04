# Botanic Partners: build brief (stage one)

> Saved verbatim from Jack's brief on 2026-12-04. This is the source of truth for scope. Changes to scope are recorded in DECISIONS.md, not by editing this file.

You're my build partner for the first stage of Botanic Partners: the website and owner-facing platform. Read this whole brief before writing any code.

## 1. What Botanic Partners is
- Two partners: Jack Taylor (Northern Ireland; owner relationships and deal work) and Jonah Zahnd (California; investing and modelling).
- Part one, built here: a platform that helps owners of NI businesses with no succession plan understand what their business is worth, get it ready, and pass it on well. The owner journey is: free valuation → readiness report → newsletter and community → succession conversation with Jack → sale mandate → matched buyers.
- Part two, later: a lower-middle-market fund that buys the best of these businesses, professionalises them and keeps them in local hands. The website must NOT market the fund (see Guardrails). It is mentioned only to disclose the conflict and ask for consent.
- Why it exists: about 39,000 NI firms have employees and an estimated 20,000+ have older owners with no succession plan, yet fewer than 200 NI businesses are publicly listed for sale. Every competitor is a GB or global marketplace or broker. Our edge is being NI-native, trusted, data-led and early: we meet owners years before they sell.

## 2. Positioning and brand
- Positioning: impact-led with commercial discipline. Succession done well, so businesses, jobs and ownership stay in Northern Ireland. State our values plainly. No faith language, no guru tone.
- Look serious, local and data-led. Avoid anything that reads like a "buy a business for £1" course, a distressed-deal shop or a generic GB broker: no hype, no countdown timers, no stock handshake photos, no "secrets".
- Voice: calm, plain UK English, specific to NI (towns, sectors, how business works here), respectful of what founders built. Short sentences. Numbers with sources.
- Name: "Botanic" suggests growth and cultivation ("cultivating local ownership" is in our thesis) and a Belfast landmark. Use the growth/roots idea lightly; don't explain the name unless I confirm the story.
- No brand assets exist. In the brand phase, show me 3 directions on a /brand page, each with: an original type-based wordmark (SVG), a colour palette with WCAG AA contrast checked, heading and body typefaces (self-hosted via next/font), and a sample hero, button, card and form. After I pick one, turn it into design tokens (Tailwind theme) and a one-page BRAND.md (logo use, colours, type, voice, do and don't).
- Photography: clearly labelled placeholders until I supply real photos of NI places and people. Never use images of real people we don't have rights to.

## 3. Audiences
1. Business owners (primary): NI owner-operators, typically 55+, of profitable essential-services businesses (building services, testing and inspection, specialist distribution, professional practices, trades, hospitality, light manufacturing), typically £500k–£10M turnover [A]. Worries: what it's worth, who would buy it, confidentiality, staff and legacy, tax. Goal on the site: get a free valuation and readiness score, then talk to Jack.
2. Buyers: individuals, searchers, NI and ROI business owners and high-net-worth individuals looking to buy an NI business. Goal: register what they're looking for so we can match them confidentially. No public listings at launch.
Not now (put in BACKLOG.md): accountants and advisers referral page, investor page, public anonymised listings.

## 4. Sitemap (v1)
- / Home: the problem, our promise, how it works in 4 steps, valuation call to action, newsletter sign-up, "what happens to your data", stories section (hidden until real ones exist).
- /value-my-business: the valuation tool.
- /selling: succession options explained (full sale, sell a majority and stay on, management buyout, employee ownership trust, family transfer), with pros, cons, timescales and common questions.
- /how-it-works: from first valuation to completion; confidentiality; fees (placeholder, I'll confirm); how we handle conflicts.
- /buyers: who we work with, how matching works, buyer registration.
- /insights: articles and newsletter archive (MDX), organised into pillars and supporting articles.
- /newsletter: what you get, sign-up, past issues.
- /about: why NI, our values, Jack and Jonah bios, what we will and won't do.
- /contact: booking (Cal.com embed, link from env) and a short form.
- /stories: testimonials and case studies, real ones only. The route exists but stays out of the nav and sitemap while empty.
- Legal: /privacy, /cookies, /terms, /valuation-disclaimer, /conflicts. Mark each DRAFT FOR SOLICITOR REVIEW.
- /admin (auth-protected, me only): leads and buyers with stage, source and consents, CSV export, and /admin/funnel showing the funnel diagram with live counts per stage.

## 5. Valuation tool and readiness score
A multi-step form, mobile-first, that saves progress and takes about 3 minutes.
Inputs: sector; location (council area); years trading; turnover; profit (EBITDA, with a helper that adds back owner pay above a market salary, one-offs and owner perks); 3-year trend; % of revenue from the top customer and the top 5; recurring or contracted revenue %; staff count and whether a manager could run it without the owner; how long the business could run without the owner; quality of records (monthly management accounts, annual only, none); property owned or leased; timescale to sell; preferred outcome.
Method:
- Value range = adjusted EBITDA × sector multiple range, adjusted for size, owner dependence, customer concentration, recurring revenue, trend and records. Very small businesses (EBITDA under about £100k [A]) use seller's discretionary earnings instead.
- All multiples and adjustments live in config/valuation.json with a source and date for each, so I can edit them without touching code. Start conservative (our thesis assumes 4–5x EBITDA for well-run NI businesses of our size) and mark every number [A] for me to check. Don't invent precise market statistics.
- Readiness score 0–100 with five sub-scores and one plain-English fix for each: owner dependence, records, customer concentration, management depth, growth trend. These are the main reasons small business sales fail.
- Calculations run server-side and are unit-tested.
Gate and consent:
- Before results, ask for name, email, phone (optional) and business name (optional).
- Separate unticked consent boxes: (1) contact me about my results and options; (2) send me the newsletter; (3) a plain statement that Botanic Partners is developing an investment arm that may want to buy businesses like theirs, with a box to tick if they're happy for us to consider their business, linking to /conflicts. Store each consent's wording version and timestamp.
- Results page: value range, readiness score with breakdown, three next steps, and a call to action to book a conversation with Jack. Email the same results (React Email + Resend), with a PDF if it's simple to do.
- Internal routing: tag each lead by adjusted EBITDA band. Under £250k [A] = brokerage route; £250k and over = also flag "fund first look" internally, only if they gave consent (3). Email me a notification for every new lead.

## 6. Buyer registration
Fields: buyer type (individual, searcher, trade buyer, investor), budget and equity available, funding source, sectors, regions (NI, ROI, GB), deal size, experience, timescale, LinkedIn. Consents as above. Store criteria in a structured form so we can match them against seller profiles later. The confirmation page explains what happens next and that we verify buyers before sharing anything confidential.

## 7. Funnel: what flows in, through and out
Write docs/FUNNEL.md with a Mermaid diagram and a table, and build the site to match it.
- In: my network, LinkedIn, newsletter referrals, search, AI answer engines, events with accountants, word of mouth.
- Capture points: valuation tool, newsletter, buyer registration, contact and booking, lead magnet download.
- Nurture: automated emails (owners: 5 emails over 3 weeks; buyers: 3 emails) and a fortnightly newsletter. Draft all copy in content/emails/ for my review. Send nothing to real people until I switch it on.
- Conversations: calls booked with Jack.
- Out: sale mandates → matched buyers; qualifying businesses → fund first look (with consent); real testimonials and case studies → back onto the site; referrals → back into In.
- On every lead, record first and latest source (UTM, referrer, landing page), stage (new, engaged, call booked, readiness review, mandate, listed, under offer, completed, closed-lost) and timestamps. Show stage counts and conversion rates in /admin.

## 8. Marketing features
- Newsletter: check current plans, pricing and API access for Beehiiv and Kit, recommend one, and build behind an adapter so we can switch (including to Resend Broadcasts). Keep the issue archive on our own /insights pages so search value stays on our domain.
- Lead magnet: "NI Succession Readiness Checklist", a one-page PDF behind email sign-up.
- Testimonials and case studies: a data model with name, role, business, quote, permission-on-file flag and date. Components render only approved real entries.
- Social: auto-generated Open Graph images for every page; share links on articles.
- Analytics: cookieless (Plausible or Vercel Analytics) so no cookie banner is needed. Track conversion events: valuation started and completed, newsletter sign-up, buyer registration, call booked.
- Events: a simple list fed from MDX so I can add owner breakfasts and talks.

## 9. SEO
- Next.js metadata API on every page: a unique title (60 characters or fewer) and description (155 or fewer), canonical URL, Open Graph and Twitter tags, en-GB.
- sitemap.xml, robots.txt, clean URLs, breadcrumbs, internal links between pillar pages and articles, a proper 404.
- Static generation wherever possible. Core Web Vitals targets on mobile: LCP under 2.5s, INP under 200ms, CLS under 0.1.
- Keyword research: use web search to map real NI search intent to pages, for example "sell my business Northern Ireland", "business valuation Belfast", "succession planning NI", "employee ownership trust Northern Ireland", "businesses for sale Belfast", "how much is my business worth". Write docs/SEO.md with the keyword-to-page map.
- Draft 3 sourced, dated pillar articles (2,000+ words each): How to value a business in Northern Ireland; Selling your business in Northern Ireland: the complete guide; Succession options for NI family businesses (including employee ownership trusts). Add outlines for 6 supporting articles. Check every tax or legal figure against an official source (gov.uk, HMRC, nidirect) and show a "last checked" date.
- Local: Organization and ProfessionalService schema with areaServed Northern Ireland, and a consistent name, address and phone taken from env. Leave me a checklist for Google Business Profile, Bing Places and Search Console.

## 10. AEO (being the answer in ChatGPT, Perplexity, Google AI Overviews and Claude)
- Every page and article opens with a 40–60 word direct answer, then the detail. H2s are phrased as the questions owners actually ask.
- JSON-LD: Organization, ProfessionalService, Person (Jack, Jonah), WebSite, BreadcrumbList, Article, FAQPage, HowTo for the process. Validate with the Schema.org validator and Google's Rich Results Test.
- Use one consistent entity description everywhere: "Botanic Partners is a Northern Ireland firm that helps owners of established businesses plan succession, value their business and find the right buyer, so businesses and jobs stay local."
- Original, citable data: an "NI Succession Index" page built from public sources (Invest NI, NISRA, DBT, Companies House), later adding our anonymised valuation data. Cite every source with a date.
- Author bios with real experience, and a "last updated" date on content.
- /llms.txt summarising the site and key pages. robots.txt allows the main AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) unless I say otherwise.

## 11. Guardrails (non-negotiable)
- No promotion of the fund: no returns, targets, fund size or invitation to invest anywhere on the site (UK financial promotion rules and US private-offering rules). The fund appears only in the conflicts disclosure and the consent wording.
- Valuations are indicative estimates, not formal valuations or financial, tax or legal advice. Say so on the tool, the results page, the emails and /valuation-disclaimer.
- No fabricated testimonials, reviews, statistics, client logos or "as featured in" badges. Every statistic has a source and date.
- Confidentiality: never show a seller's name or identifying details publicly.
- UK GDPR and PECR: a privacy notice, a lawful basis for each purpose, separate unticked consents, stored consent records, a retention policy, and deletion or export on request. Never bulk-import my contact list into the newsletter: people join by their own sign-up or a personal invitation from me. Remind me to pay the ICO data protection fee.
- Don't describe us as regulated or authorised by anyone. All legal pages are drafts for an NI solicitor.
- Accessibility: WCAG 2.2 AA (keyboard navigation, visible focus, labels, contrast, reduced motion).
- Security: server-side validation (Zod), rate limiting and Cloudflare Turnstile on forms, Supabase row-level security, /admin behind auth, no secrets in the repo, and a .env.example listing every variable.

## 12. Stack
Next.js (App Router, TypeScript), Tailwind CSS and shadcn/ui, MDX for content, Supabase (Postgres, auth for /admin, row-level security), Resend and React Email, the chosen newsletter provider's API, Cal.com embed, Plausible or Vercel Analytics, Vercel hosting. Vitest for the valuation maths, Playwright for the main flows. Ask before adding anything else.

## 13. How to work
1. Save this brief to the repo as BRIEF.md. Create CLAUDE.md (stack, structure, commands), DECISIONS.md, OPEN_QUESTIONS.md (things I must confirm: fees, business address, multiples, the name's story) and BACKLOG.md.
2. Give me a phased plan (at most 8 phases, each a vertical slice I can see in the browser) with acceptance criteria. Wait for my OK on the plan, and again on the brand direction. After that, keep going unless you're blocked.
3. Suggested order: brand → core pages and copy → valuation tool, emails and admin → buyer registration → newsletter, insights and lead magnet → SEO and AEO pass → funnel tracking, analytics and launch checklist.
4. After each phase: run it, fix errors, run the tests and Lighthouse, commit with a clear message, and tell me what to look at.
5. When you need an account or key (Supabase, Resend, newsletter provider, Cal.com, analytics, Turnstile, Vercel), tell me the env var name and where to get it. I'll add it to .env.local myself. Never ask me to paste secrets into chat.
6. Use placeholders for anything I haven't given you (domain, a business address that is not my home, phone, photos, LinkedIn URLs) and list them in OPEN_QUESTIONS.md.

## 14. Done means
- Deployed to a Vercel preview URL.
- An owner on a phone understands what we do within 5 seconds, completes the valuation in about 3 minutes, sees a range and readiness score, receives the email and can book a call.
- A buyer can register their criteria.
- Lighthouse on mobile: Performance 90+, Accessibility, Best Practices and SEO 95+. Structured data validates. No console errors.
- Every lead in /admin shows source, stage and consents.
- docs/FUNNEL.md, docs/SEO.md, BRAND.md, a README (what it is, stack, env vars, how to deploy, monthly running costs) and a launch checklist all exist.
- Finish with a 5-line summary: what's live, what's still placeholder, what's fragile, what I need to provide, and the next three things to build.
