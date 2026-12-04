# Open questions

Things only Jack (or Jonah, or the solicitor) can answer. Until they are answered, the site uses a clearly labelled placeholder. Tick an item off by moving it to "Answered" with the answer and date.

## Needed before Phase 1 can be shown as a link

- [ ] **GitHub repository.** Create an empty private repo (suggested name `botanic-partners`) and tell me its name. I will attach it to this session and push. Until then, commits only exist in this temporary cloud workspace and are lost when it is reclaimed.
- [ ] **Vercel.** Import that repo into Vercel to get a preview URL for every branch. Note: Vercel's free Hobby plan is for personal, non-commercial use, so a business site needs the Pro plan. I'll confirm the current price in the README's running costs.

## Business details (placeholders until answered)

- [ ] **Fees.** What owners pay and when (for example: free valuation, then a success fee on completion, any retainer). Shown on /how-it-works. Placeholder: "Fees to be confirmed".
- [ ] **Fees when the fund is the buyer.** If our own investment arm buys a business we are advising on, what happens to our fee and how do we make sure the owner gets independent advice? This shapes /conflicts.
- [ ] **Business address.** Not your home. A registered office, serviced office or virtual office in NI. Needed for footer, contact page and Google Business Profile, and the same everywhere (name, address, phone). Placeholder: `BUSINESS_ADDRESS_*` env vars.
- [ ] **Phone number** for the site and Google Business Profile. Placeholder: `NEXT_PUBLIC_BUSINESS_PHONE`.
- [ ] **Domain** (for example botanicpartners.co.uk). Needed for canonical URLs, email sending (DNS records for Resend) and Search Console. Placeholder: `NEXT_PUBLIC_SITE_URL`.
- [ ] **Legal entity.** Is Botanic Partners a limited company yet? Company name and number, registered office, and who is the data controller. Needed for /privacy and /terms.
- [ ] **ICO data protection fee.** Reminder: pay the fee before collecting any personal data on the live site (ico.org.uk, "Pay the data protection fee"). Tell me the registration number so it can go in the privacy notice.
- [ ] **Email addresses.** The "from" address for results emails (for example jack@...), the reply-to, and where new-lead notifications should go.
- [ ] **Cal.com.** Your booking link (for example cal.com/jack-taylor/30min). Placeholder: `NEXT_PUBLIC_CAL_LINK`.

## Valuation numbers (all marked [A] in config/valuation.json)

- [ ] **Sector multiple ranges.** Starting point is your thesis: 4 to 5x EBITDA for well-run NI businesses of our size, with conservative ranges by sector. Please check every range and adjustment before launch.
- [ ] **Seller's discretionary earnings threshold.** EBITDA under about £100k uses SDE instead. Confirm £100k.
- [ ] **Routing threshold.** Under £250k adjusted EBITDA = brokerage route; £250k and over = also flag "fund first look" (with consent). Confirm £250k.
- [ ] **Owner market salary benchmark** used by the add-back helper (what it would cost to hire a manager to replace the owner). I'll propose a figure from a public source, marked [A].
- [ ] **Target turnover band** £500k to £10M. Confirm. Should the tool still give a result outside it (with a note), or route those owners straight to a conversation?

## Statistics in the brief that need a source before they go on the site

- [ ] "About 39,000 NI firms have employees". Source and date?
- [ ] "An estimated 20,000+ have older owners with no succession plan". Source and date? (This one may be our own estimate; if so we say so and show the method.)
- [ ] "Fewer than 200 NI businesses are publicly listed for sale". Source and date? (If it is our own count of listing sites, we can publish it as our own count with the date and method.)

I will look for official sources (NISRA, DBT, Invest NI) during the build. Anything I cannot source stays off the site.

## Brand and content

- [ ] **The name's story.** Is there one you want told (Botanic Gardens, Botanic Avenue, cultivation)? Until you confirm, the site does not explain the name.
- [ ] **Jack and Jonah bios.** Real experience, roles, any qualifications, and whether to say Jonah is based in California.
- [ ] **LinkedIn URLs** for Jack, Jonah and the company page. Placeholders until then.
- [ ] **Photos.** Real photos of NI places and people you have rights to, plus headshots. Labelled placeholders until then.
- [ ] **Newsletter name** (or just "The Botanic Partners newsletter").
- [ ] **Events.** Any owner breakfasts or talks already planned?
- [ ] **Readiness checklist content.** Anything you already use with owners that should go into the lead magnet?

## Data protection (for you and the solicitor)

- [ ] **Retention periods.** Proposal: valuation leads with no further contact deleted after 24 months; buyer registrations reviewed every 12 months; consent records kept for as long as we rely on the consent plus 2 years. Solicitor to confirm.
- [ ] **International transfers.** Jonah works from California, and some providers (Resend, the newsletter provider, Cal.com) process data in the US. The privacy notice needs to cover this. Solicitor to confirm the transfer mechanism.
- [ ] **Solicitor.** Who will review /privacy, /cookies, /terms, /valuation-disclaimer and /conflicts?
