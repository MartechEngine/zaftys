# ZAFTYS Website Content Review: Quality, Gaps, Issues, Inconsistencies (`review-21-dec-26`)

**Date:** 2026-12-21 (Updated: Pass 2 — Microscopic Audit of All 24 Free Tools + Shared Infrastructure)
**Scope:** All public pages except `/blog/*` and `/reports/*` (blog and report *teasers* on Home and Resources are noted only where they leak into in-scope pages).
**Covered:** Home, Logistics hub + 5 service leaves, Corridors hub + leaves, Network hub + TranZfort + 2 leaves, Technology (TMS, Fleet, Tracking, APIs), EXIM TMS, NAN-C, Documents/Print Studio, Pricing, Use Cases, Compare (4 pages), Industries, Fleet, Partner, About, Careers, Contact, Intelligence hub + leaves, Resources, Free Tools (**all 24 tools audited at code/math/PDF/regulatory level — see §7**), Login/Activate, legal pages, 404.
**Method:** Static source audit of `src/pages`, `src/lib/*-copy.ts`, `*-data.ts`, `page-seo.ts`, `schema.ts` and home/marketing components, plus Pass 2 microscopic code audit of all 24 tools, scratch Node verification scripts for worked examples & edge cases, and web cross-checks against official regulations (CGST, MoRTH, MV Act, NMFTA, FMCSA, CBP, Incoterms 2020) and competing online tools. Cross-checked against `docs/code-writing-rules-dec-26.md` and `review-dec-12-26.md`. **Review only — zero application code was modified.** Live-site rendering was not re-verified. Anything marked *verify live* needs a browser check.

---

## 0. Executive Summary

The site has moved from "scattered brochure" to a **coherent story**: *owned fleet + labeled network + operator-built TMS + 0% TranZfort*. Several Dec 12 issues are fixed:
- Pricing is now USD-only.
- The `4–12 GB` vs `4–32 GB` RAM conflict is gone from the source.
- The old `₹2,999` price no longer appears.
- `Nancy AI` is now only a one-line redirect note.
- "Own vs Network, never blended" is applied consistently.
- Compare pages now exist, closing the earlier "no vs. pages" gap.

The remaining problems fall into **four themes**:

1. **Two companies in one site.** An asset-based Indian industrial transporter (Amravati, ₹, GST, plant windows) and a global USD SaaS (EXIM TMS, DCSA, NMFC). Neither audience gets a clean path, and the **top-of-funnel message is overloaded**.
2. **Stale or conflicting numbers.** Free-tool counts (`6`, `14`, `16`, `24`) and a few quotas disagree across pages.
3. **Trust and proof gap.** Lots of claims ("verified", "AI-powered matching", "go live same day", "daily use") with no evidence layer: no customer proof, no screenshots with data, no SLAs, no stated fleet size. Some of this is a deliberate hard-lock, but the *absence is not explained to the reader*.
4. **Friction and contradiction in the activation funnel.** The product is marketed as "Free forever, start now" while the actual flow is *"no self-signup, WhatsApp us and wait for verification"*. Some pages even say "Signup available" and "no direct self-signup" at the same time.

### Top 10 fixes (priority order)

| # | Issue | Severity | Where |
|---|---|---|---|
| 1 | "Free tools" count is wrong or inconsistent (`6` / `14` / `16` / `24`) | 🔴 High | `EximTms.tsx`, `compare-data.ts`, `Pricing.tsx` |
| 2 | Activation funnel contradicts itself ("Signup available" vs "no direct self-signup") | 🔴 High | `Login.tsx`, `LoginActivate.tsx`, Home, Pricing |
| 3 | Homepage hero carries 5+ value props and 3 audiences | 🔴 High | `home-copy.ts`, `HomeHeroSection.tsx` |
| 4 | Duplicate / near-duplicate SEO titles on TMS pages (`/technology` vs hub) | 🟠 Medium-High | `page-seo.ts` |
| 5 | "AI-powered matching" on TranZfort vs. non-guarantee disclaimer vs. "Intelligence = Research" | 🟠 Medium-High | `Network.tsx`, `intelligence-hub-copy.ts` |
| 6 | Pricing page is dense; Enterprise price shown as `$399` / `$649` *"or Custom"* with "Starts 25 seats" | 🟠 Medium-High | `Pricing.tsx` |
| 7 | Tracking leaf SEO claims FASTag/ULIP checkpoints; the body copy never mentions them | 🟠 Medium | `technology-leaf-copy.ts` |
| 8 | Brand-history inconsistency: "Three generations" vs "formal operations since 2024" vs "Incorporated" with no date | 🟠 Medium | `about-page-copy.ts` |
| 9 | No proof layer (no named case study, no sample trip, no uptime / support SLA, no fleet count policy explanation) | 🟠 Medium | Site-wide |
| 10 | Contact / support promises are vague ("typically respond during business hours", "24/7 ops") | 🟡 Medium-Low | `Contact.tsx` |

---

## 1. Cross-Site Inconsistencies (facts that disagree)

### 1.1 Free-tool counts

The real catalog has **24 tools** (8 India `freeToolsCatalog` + 16 Global `globalToolsCatalog`).

| Page | Says | Correct? |
|---|---|---|
| `home-copy.ts`, `page-seo.ts`, `Documents.tsx`, `UseCases.tsx`, `Resources.tsx` (computed) | **24** | ✅ |
| `Pricing.tsx` ("Try 16 Free Browser EXIM & Dispatch Tools") | 16 | ⚠️ Correct only for *Global* tools. The Domestic card should not link to a Global-only count. |
| `EximTms.tsx` FAQ: "test our **6** zero-login Global EXIM calculators" | **6** | ❌ Wrong. The same page says 16 elsewhere. |
| `EximTms.tsx` hero strip: "16 Free Browser-Local Global EXIM & Dispatch Tools" + button "Browse All 24" | 16 + 24 | ⚠️ Confusing on one screen |
| `compare-data.ts` FAQ: "All **14** India & Global EXIM calculators" | **14** | ❌ Stale |
| `compare-data.ts` (Shipsy page): "24 free India & Global…" | 24 | ✅ (so the *same Compare file* uses both 14 and 24) |
| Blog (out of scope, but linked): "All 14 tools" (NAN-C post) | 14 | ❌ Stale. Flag for the blog review. |

**Recommendation:** Add a single exported `TOOL_COUNT` / `INDIA_TOOL_COUNT` / `GLOBAL_TOOL_COUNT` and use it in every string. `Resources.tsx` already computes it, so this is the pattern to copy.

### 1.2 Activation / signup language (contradiction)

- `LoginActivate.tsx`: *"ZAFTYS TMS does **not have direct self-signup**: we approve users after quick verification on WhatsApp."*
- `Login.tsx`, Home, Pricing, NAN-C: *"**Signup available**: contact ZAFTYS via Email or WhatsApp…"*
- `LoginActivate.tsx` also promises: *"**Go live same day**"* and "Every organisation gets … **5 team seats**". But Solo is **1 user**.
- The hero says *"Free Forever"* and *"Start free"*.

**Impact:** A reader who sees "Signup available" will click expecting a form. They land on WhatsApp.
**Fix options:**
- (a) Standardise on one honest phrase everywhere, e.g. *"Free to start. Accounts are approved after a quick WhatsApp/email verification (usually same day)."*
- (b) Replace "Signup available" with "Request activation".
- (c) State the verification SLA once, in one place, and link to it. Only keep "same day" if ops can actually honour it.

### 1.3 "5 seats" vs "1 user" on the activation page

`LoginActivate.tsx` says "Every ZAFTYS TMS organisation gets an isolated workspace with **5 team seats**, Print Studio…, party ledger, and GST freight billing." But Solo = **1 user** and 5 seats is a **Team ($79/$179)** feature. This misstates what a free user gets.

### 1.4 Hardware claim

`4–32 GB RAM` is now consistent in copy. But it is described in **three different ways**:
- "4–32 GB RAM (target range)" (NAN-C, Pricing)
- "Tier 0 = 4–6 GB, Tier 1 = 8–12 GB, Tier 2 = Cloud" (NAN-C FAQ)
- "target, not a guarantee" (product-marketing / NAN-C footer)

The NAN-C tier table implies 12 GB is the practical top for *local*, so **"4–32 GB"** reads as inflated. A reader who sees 4–6 / 8–12 will wonder what 32 GB buys. Either document a **Tier 2 local (16–32 GB)** row or state "4–12 GB local; larger models on 16–32 GB".

### 1.5 Own-fleet size is never stated, but it is implied

- `fleet-page-copy.ts` says "**the four own-fleet assets**".
- `logistics-hub-copy.ts` says "owned heavy vehicles… reserved trucks".
- Corridors: "Own Trucks Across **7 Core States**."
- Hard-lock: never invent fleet counts.

A buyer will ask "How many trucks do you own?" The site never says, and doesn't say *why*. At minimum, add a line such as *"We do not publish headcounts because they change weekly. Ask the desk for the current allotment on your lane."* (Pattern already used on Network leaves: "No invented public truck counts".) Apply that same honest pattern on `/fleet` and `/logistics`.

### 1.6 Brand history

- About: "**Three generations** on the corridor", "Family corridor experience", "formal operations since **2024**", "Incorporated as ZAFTYS Logistics Solutions Pvt Ltd" (**no year**).
- No CIN, incorporation year, or GSTIN is shown (legal notice may have it, *verify live*).

Add the **incorporation year** and CIN to the About page. It is the cheapest trust signal and will remove the "three generations vs 2024" ambiguity.

### 1.7 Report name/year drift (in-scope surfaces)

- Reports hub meta: "forecast **2027-2036**".
- `App.tsx` still redirects the old slug `global-logistics-market-2026-2033` → `2027-2036`.
- Intelligence/home teasers use 2027–2036.

Consistent in source now. The only risk is **external links and old indexed titles** still saying 2026–2033. Keep the 301 and watch Search Console.

### 1.8 Tone / voice drift

- Operator pages: calm, plain, specific ("A named desk on the trip", "weighbridge").
- TMS / EXIM / NAN-C / Pricing: **buzzword-dense** ("Autonomous NAN-C AgentFleet", "MCP Tool-First architecture (No LLM Math)", "Parent Shipment → Multi-Leg Execution Graph", "bill healing", "zero aggregator tax", "punitive").

The two voices read like **two different companies**. The operator voice is more credible. Consider moving the AI-architecture language (MCP, OR-Tools/Valhalla, tiered routers) to a technical sub-section or doc page and keeping the main pages benefit-led.

### 1.9 Currency and tax duality

Prices are USD-only (policy), but audience is mostly India (GST, TDS 194C, Tally, ₹10–15 lakh on Partner). Mixed signals:
- Pricing says "applicable taxes (GST/VAT) … confirmed at activation".
- No INR equivalent or payment-method note (UPI / invoice in INR?).
- Partner page uses **₹10–15 lakh** while everything else is `$`.

An Indian transport-office owner will ask "Do I pay in dollars? Do I get a GST invoice in INR?" Add a one-line FAQ on Pricing: invoicing currency, GST invoice, payment methods.

---

## 2. Page-by-page Findings

### 2.1 Home

**Strengths:** Clear order (hero → how we operate → platform → network → industries → insights → CTA). Own/Network label is strong. "Not a broker that vanishes after booking" is memorable.

**Issues:**
1. **Hero overload.** The hero fits: 3PL, brokerage, domestic TMS, EXIM TMS, $0 Solo, unlimited local AI, 0% commission, TranZfort, and "4–32 GB RAM". That is **≥8 messages**. Visitors can't tell if this is a trucking company or a SaaS startup.
2. **Competing primary CTAs.** "Verify & Activate TMS", "Download TranZfort", "Request transportation", plus pricing and tools links. Three different products, three different audiences, in the first screen.
3. **Meta description and H1 diverge in emphasis.** SEO title is "3PL, Freight Brokerage & Global AI TMS". The `home-copy` eyebrow is "Domestic 3PL & Brokerage · Domestic AI TMS · International EXIM AI TMS". Three product lines in a title is a lot for a 60-character budget.
4. **"Freight brokerage" appears in SEO but the body copy insists "Not a broker".** Reconcile this: say "managed freight (brokerage-licensed desk)" or drop "brokerage" from the title. As written, it reads contradictory.
5. **Email/WhatsApp prefilled templates differ** (4 variants of "Verify & Activate…" with different field lists). Low risk, but standardise to reduce form-parsing work for the desk.

**Brainstorm:** Split the hero into an **audience switch** ("I move freight" / "I run a fleet" / "I ship internationally"), each with one headline and one CTA. Keep TMS pricing and NAN-C details one click down.

### 2.2 Logistics hub and leaves (3PL, Contract, Dedicated, Industrial, Container)

**Strengths:** Best-written section on the site. Each leaf has a *problem → who it's for → how we run it → fleet fit* structure, with concrete plant-reality details.

**Issues / gaps:**
1. **Heavy repetition.** The same paragraph structure ("Peers in India sell X. We keep the promise tight…") repeats across five leaves. Fine for SEO templates, but a reader going through three leaves will notice. Vary at least the opening claim of each.
2. **Undefined "SLA".** "Capacity assurance under an SLA", "SLA tracked against agreed windows". There is no sample SLA metric (OTIF %, detention hours, TAT). *Add one illustrative SLA table, labeled as an example and not a promise.*
3. **Pricing / quote expectations missing.** None of the leaves say how pricing works (per-trip? per-tonne-km? contract rate?). Add "How we quote" with the inputs we need (lane, cargo, weight, windows).
4. **No lead-time statement.** How fast can a truck be allotted? "Same day" is implied but never stated or qualified.
5. **Container leaf** says "40 ft for EXIM ISO" and "32 ft is the domestic FTL workhorse". Good. But it links to `/industries/container-transport`, while the Industries hub says "Port & container road sits under **cement**". Confirm the slug and parent relationship, or the user sees a mismatch between "Container Transportation" (service) and "Container Transport" (industry).
6. **Contract vs Dedicated overlap.** The two leaves are close; clarify the difference in two lines on the hub (*Contract = reserved capacity under an SLA; Dedicated = named trucks and drivers for your site*).
7. **Dedicated page text uses "LCV … container, tanker, bulker"** while the Fleet page lists only **four owned classes** (side-wall, 32 ft SXL/MXL, 40 ft flatbed, 30T/35T open body). Tanker/bulker/tipper dedicated programs would therefore be **network capacity**, which should be said explicitly to stay consistent with "never blended".

### 2.3 Corridors

- Titles say "Pan-India FTL Routes & Own-Truck Corridors", but the body claims "**Own trucks across 7 core states** + all-India port containers". Seven states, **plus** "all in-between cities covered" is a **strong coverage claim** with no map or list of lanes in the extracted copy. *Verify live* that a visual list or map supports it.
- `About` names lanes: Surat, Hazira, Chandrapur, Nagpur, Pune, Mumbai. The corridor SEO description names Mumbai/Pune–Nagpur, Hazira/Vapi–Nagpur, Raipur–Nagpur, Delhi NCR, east coast. These two lists are **not the same**. Delhi NCR and east coast appear in SEO but not in About or Contact. Align or qualify (Tier 1 own vs Tier 2 network).
- Two leaf slugs have hard-coded duplicate paths (`/corridors/...` and `/logistics/corridors/...`). Fine for redirects, but make sure canonicals are always the `/logistics/corridors/*` form.
- **Gap:** No indicative transit time, distance, or typical body class per corridor in the hub copy. These are the details that make corridor pages rank and convert.

### 2.4 Network hub, TranZfort, Transporter Network, Truck Capacity

**Strengths:** Directness. The "Calling five brokers vs TranZfort" comparison is persuasive. Disclaimer that ZAFTYS "does not guarantee loads, bookings, payment" is good, honest and legally wise.

**Issues:**
1. **"AI-powered matching"** (`network-hub-copy.ts`, `Network.tsx`) is a claim with no explanation. Meanwhile `intelligence-hub-copy.ts` says "TranZfort already uses AI for corridor and vehicle fit" while the *rest* of Intelligence is "Beta / Research". Clarify what the matching actually does (e.g. suggests vehicle class by weight/cargo) or soften to "smart suggestions".
2. **"Verified truckers" / "KYC and document checks before allotment"** is repeated ~10 times. It is also paired with "ZAFTYS does not guarantee…". State exactly **what is verified** (RC, insurance, driver licence, GST?) and **how often**, once, on a dedicated "How we verify" block, then reference it.
3. **"Zero hidden fees", "zero forced memberships", "zero hidden margins"** appears in almost every TranZfort block. Over-repeating "zero" reads as defensive. Say it once clearly, prominently.
4. **"TranZfort is permanently 0% commission" / "forever"**. Commercial promises with no end date. If this is policy, fine; if the business model might change (ads, sponsors), add a "how TranZfort is funded" line. (Cookie policy already says Zone B has sponsor banners and AdSense, so the free model has some funding source; users may wonder.)
5. **Transporter Network and Truck Capacity leaves** are near-duplicates (both: "own fleet first, labeled network overflow, one desk, GST on contracted trips"). Consider merging, or differentiate them (Transporter Network = *join as partner*; Truck Capacity = *source a truck*). Right now their H1s and promises overlap.
6. **Validity "2 to 30 days"** written 3 ways: "2 to 30-day", "2–30 day", "2-30 day". Standardise punctuation.
7. **Android-only.** Says "Download on Google Play". No iOS statement. Add "Android only for now" or an iOS note.

### 2.5 Technology: TMS, Fleet Management, Tracking, APIs

**Strengths:** Honest scope statements ("We only discuss endpoints that are implemented", "No universal visibility on marketplace trucks"). This is rare and credible.

**Issues:**
1. **Weak product definition.** The Technology hub says "Free Domestic & International AI TMS", but the long-form text talks about plants, weighbridges, Amravati desk. What a TMS user *does* on day 1 (create trip → allot → print LR → ePOD → bill) is not laid out as a simple 5-step flow near the top.
2. **Hub and TMS page share the same SEO title and description** (`technologyHub` and `technology` in `page-seo.ts` are identical: "Free TMS Software India: Bilty, Dispatch & Billing | ZAFTYS"). Two URLs with one title is **self-cannibalisation**. Differentiate (hub = "Transport Software & APIs", TMS = the product).
3. **"Free TMS Software"** in the title vs Team $79 / Enterprise $399 on page. Fine for SEO, but make sure the first screen explains Solo's limits (1 user, 3 vehicles, 40 trips/mo) *above the fold*. Currently those limits appear in the Pricing FAQ only.
4. **Tracking leaf meta** promises "FASTag/ULIP checkpoints" and "shipper portal"; the body copy only talks about GPS, ePOD and map. Either add a FASTag/ULIP paragraph (and label as available/beta) or remove the phrase from the meta description.
5. **APIs page has no examples.** Honest, but a developer or IT lead leaves without a single sample payload, event name, or auth method. Even a "Planned/available endpoints" status table (Trips: ✓, Webhooks: ✓, Invoices: ✗) would serve better than prose.
6. **Fleet Management page** repeats "Available" badge and "module of the TMS, not a separate product" three times. Trim.
7. **Missing comparison of Solo / Team / Enterprise features** on the TMS page. Users must go to Pricing and then back.
8. **Missing: security and data residency statement** (where is data stored, backups, encryption, who can see it?). For a SaaS asking logistics companies to put party ledgers and GSTINs in it, this is a real gap. Privacy policy exists, but a plain-English "Security" section is absent from the Technology pages.
9. **Missing: migration / import story.** How do I bring in Tally data, party master, vehicle list, LR history? Only "Tally export" is mentioned (export, not import).
10. **Missing: mobile experience for drivers / dispatch** beyond "Mobile Companion" in a Pricing bullet.

### 2.6 EXIM TMS

- Well-structured, but **very jargon-heavy** (DCSA v3.0, ONE Record, BYOC, CoO, HTS/TARIC/CSL). Good for forwarders, intimidating for first-time exporters. Add a short "Who this is for / not for" plain-language section.
- **"Zero per-shipment tax"** (H1 tagline). "Tax" is a loaded word next to GST/VAT copy. Use "zero per-shipment fees".
- **"Free Trade Data Mirror (USITC HTS, UK/EU TARIC, CSL Sanctions, FX)"** is a strong claim (sanctions screening). Add a disclaimer: *data refresh cadence, not legal/compliance advice*. Sanctions screening mistakes are high-risk.
- **"Certified US/EU Customs EDI Filing"** (Pricing add-on, `$2.50`). "Certified" implies a certification (e.g., AES/ACE/ICS2). If not literally certified, rephrase.
- **"Download Sample Commercial Invoice PDF"** is good proof. Add a sample *packing list* and a sample *3D load plan screenshot* too.
- `Enterprise $649/mo "or Custom"` + "Starts 25 seats" + "25+ seats, 150 tracked vehicles, 2,000 shipments/mo": three phrasing variants for the same plan. Unify.
- Page says "100% USD" in the eyebrow. That is internal policy language; a visitor doesn't need "100% USD".

### 2.7 NAN-C

- Strongest differentiator and the most **overclaimed** page. Points to tighten:
  - "**Unlimited**" local AI. Technically true (local), but add "limited only by your hardware".
  - "**No LLM math**" / "prevents hallucinations". Say "reduces", not "prevents". Absolute accuracy claims on tax and rates are risky.
  - "**Autonomous NAN-C Agents / AgentFleet**" (Enterprise) vs "Human-in-the-loop on every state change". These conflict. Autonomous *and* every action needs approval? The Red/Yellow/Green guardrail text explains it, but the Pricing bullet "Policy-bounded Autonomous… dual sign-off" and the NAN-C page "explicit user approval" should be harmonised.
  - "**built-in Gemini Cloud AI**" appears once (NAN-C hero text) while everywhere else cloud AI is "Managed Cloud AI credits". Naming a third-party model here but nowhere else is inconsistent and creates a vendor dependency claim.
  - **Open logistics model: Coming Soon** is correctly labeled. Keep it out of the hero and meta descriptions (it isn't there now, good).
- `Nancy` footnote on the page: *"'Nancy' refers to the former name…and /nancy-ai redirects here."* This is internal housekeeping on a public page. Remove it; the redirect handles it.
- No demo video or transcript of a real chat. A 20-second screen recording of a real prompt → card → confirm flow would do more than 600 words of architecture.

### 2.8 Documents / Print Studio

**Strengths:** Very specific and useful (CGST Rule 54, SAC 996511, Paid/To-Pay/TBB, 5% RCM vs 18% FCM). Includes a scope disclaimer.

**Issues:**
- *"accounts closes freight bills in days instead of **45 days**"* and *"Stop losing **30–45 days** chasing paper PODs"*: quantified claims with no source. Either cite (customer / internal data) or phrase as "can take 30–45 days".
- "**Zero-watermark**" is a good hook for the free tools. Make sure the free LR maker really has none.
- GST rate statements (5% RCM, 18% FCM) are correct in principle for GTA but have conditions (ITC option). The disclaimer is good; keep it near the rate, not at the bottom.
- "Included free forever" for Print Studio but the table also says **Branch-wise series & audit log** under Team. Make sure the Solo vs Team boundary is unambiguous.
- Duplicate "Free LR maker" CTAs ×4 on one page.

### 2.9 Pricing

**Strengths:** Transparent. Clear add-ons. FAQ covers quotas, BYOK, BYOC, commissions.

**Issues:**
1. **Information density.** Six plan cards, add-ons, PAYG wallet, grace buffers, packs. This is *a lot* before the visitor knows which plan they need. Add a 3-question "Which plan?" selector or a comparison table collapsed by default.
2. **Plan features differ subtly between Domestic Solo and Team** (e.g. "Live One-Push Overflow" is listed in Solo's features). If One-Push is on Solo, say so in Solo's marketing; if it is Team-only, fix it.
3. **Seat-count naming:** Team = "5 seats", Enterprise = "Starts 25 seats", **gap between 6–24 seats** has only "Extra Seat" add-on. State the per-seat price and the maximum before Enterprise becomes cheaper.
4. **Enterprise `$399/mo "or Custom"`**: a fixed price and "custom" appear together. Choose "From $399/mo".
5. **Quota language**: "soft cap with 10% grace", "alerts at 80% and 100%", "Volume Pack $35/mo (+500 Dom OR +250 EXIM + 25 GB)", "Cloud AI Pack $25/mo (+3,000)", "Fleet Pack (+25 live GPS vehicles)". No price visible for Fleet Pack or Extra Seat in the extracted text. *Verify live* that those prices render.
6. **Domestic Solo limits** (3 vehicles, 40 trips) are only in the FAQ answer. Surface them in the card.
7. **Missing:** refund/cancellation policy, contract length (monthly, cancel anytime?), free-trial for Team, annual discount, onboarding fee, data export on exit.
8. **Missing:** INR billing note (see §1.9).
9. **TranZfort "Always Free Forever" card sits inside TMS pricing.** The FAQ correctly says TranZfort is separate. Visually this blurs. Keep it, but title it "Separate product".

### 2.10 Use Cases

- 28 KB page + 20 KB of data: the largest marketing page. Content is relevant (SME transporters, multi-branch, brokers, bilty desks, return-load truckers).
- Check that each use case has a **single primary CTA** and a **visible outcome** (time saved, errors cut). Many use-case claims read as feature lists rather than "before → after".
- "**Open all 24 free tools**" appears 3 times on a single page. Reduce to one.

### 2.11 Compare pages (TMS alternatives, SuperProcure, Shipsy, Tally, TranZfort vs BlackBuck/Vahak)

**Strengths:** Fills the earlier "no comparison pages" gap. Each page also states *who it isn't for* (rare and credible).

**Issues:**
1. **Competitor claims are unsourced.** "Per-truck/month, per-LR transaction fees", "Typically annual contracts", "Often monetized via brokerage spreads, paid memberships, or lead unlocks", "Frequently capped or gated behind subscription tiers". These are generalisations about named companies (SuperProcure, Shipsy, BlackBuck, Vahak). Add **"as of [month year], based on public pricing pages"** and a link or footnote for each competitor. Otherwise this is legal exposure (comparative advertising) and a credibility risk.
2. **"2x to 5x more"** (3-year TCO) claim has no calculation shown on the page. Link to the TCO blog and show the formula.
3. **Stale tool count** (14 vs 24), see §1.1.
4. **"Often", "Typically", "Usually" hedges** in the competitor column make the table weak. Either source them or remove the row.
5. The TranZfort vs BlackBuck page says TranZfort is "**Standalone mobile load board separate from your office TMS**" for competitors, while ZAFTYS markets TMS + TranZfort as separate-but-paired products. Be careful: your own FAQ says TMS is *not* inside the TranZfort app.
6. **Missing:** a Vahak/BlackBuck *shipper-side* view and a comparison vs "Excel + WhatsApp" (the real #1 competitor for small fleets).

### 2.12 Industries

- Hub says **"Eight vertical desks"**. Verify that exactly eight cards render. Redirects exist for `mining`, `retail`, `retail-distribution`, `fmcg`, so slugs have recently changed. *Verify live* that the count and list match.
- Content is aligned with Logistics leaves (good), but industry pages should carry **industry-specific numbers** (typical truck class, axle limit, TAT norm, detention hours) so they are not just re-skinned versions of the Industrial leaf.
- No industry has a **named reference or case**. Understandable under the no-invented-claims lock; but a "What a typical week looks like on this lane" walkthrough, anonymised and clearly illustrative, would substitute.

### 2.13 Fleet

- Four owned classes + a catalog of "all commercial types via verified partners". The Own/Network split is clean and well labeled.
- **Gap:** no photo gallery with registration blurred / date, no payload/dimension table per body class, no "which truck for my cargo" selector (there is a cargo→asset table; good).
- Hero says "company trucks we operate", and Fleet page says "**the four own-fleet assets**": it is unclear whether that means four *vehicle types* or four *vehicles*. Clarify: "four body classes".

### 2.14 Partner

- Clear two-path structure (own a truck vs fleet owner on TranZfort). FAQ is candid ("lender decides", "ZAFTYS does not take ownership of the loan").
- **Risk:** "Operating partnership around a truck you own… Freight in, approved expenses and EMI out, remainder shared." This is a **profit-sharing financial arrangement with retail investors/owners**. Check legal framing (disclaimer that this is not an investment product, no guaranteed returns, sample P&L labeled illustrative). The page says "₹10–15 lakh typical starting capital" and no return figure; keep it that way.
- "We help you explore financing": name no lender, and say so.
- Form note "We do not ask for Aadhaar/PAN/bank details" is good for trust.

### 2.15 About

- Good structure (story, what we do, own vs network, mission/vision, values, partner logos, profile CTA).
- **Partner logos** ("capacity programs with operators we work alongside… not a claim of exclusive endorsement"): the disclaimer is honest, but logos of enterprise companies still imply endorsement or customer status. Confirm written permission for each logo.
- "Company profile PDF" is request-only via email. Consider a downloadable one-pager (public facts only).
- **No team / leadership section** (names, roles, photos, LinkedIn). For a B2B vendor asking for trust and for a regulated activity, anonymous = weaker. Hard-lock forbids invented credentials, not real people. Add real founders/ops leads.
- Values copy is generic ("Honesty, Reliability, Safety, Sustainability"). The preceding text is much more specific. Rewrite values in the same plain operator voice.

### 2.16 Careers

- Three openings hard-coded (Senior Fleet Driver, Logistics Coordinator, Backend Developer (TMS)). "Multiple locations" for driver is vague.
- **No salary range, shift type, or experience bands** for drivers (the most competitive role). "Valid commercial licence, 5+ years" is the only data.
- "Family values" culture line can read as a hiring-law red flag in some contexts (age/gender stereotypes). Rephrase to "supportive, safety-first culture".
- Placeholder in form: `https://linkedin.com/in/your-profile or Google Drive resume link`. Fine, but resume upload is not offered. Many drivers and dispatchers do not have LinkedIn. Add phone/WhatsApp as primary.
- No **hiring process** description (steps, timeline).

### 2.17 Contact

- Good: phone ×2, email, HQ address, map, WhatsApp, demo qualification fields.
- **Vague response promises:** "we typically respond during business hours". Give a number ("within 4 business hours").
- **"Operations and dispatch teams work 24/7"**: Is there a 24/7 number? "Existing clients can reach our priority dispatch desk directly" doesn't say how. Provide a dedicated emergency/dispatch line or WhatsApp number for existing clients, or remove the 24/7 implication.
- **One form for 4 audiences** (quote, partner, TranZfort, TMS demo) plus a heavy qualification block only relevant to demos. Show the demo block only when `interest = demo`.
- Single inbox `info@` is exposed while internal routing uses `contact@`, `partner@`, etc. Fine technically; just verify the auto-reply tells users which desk will answer.
- Page claims "Mon–Sat 9–6". Footer/Schema `openingHours` should match (*verify live*).

### 2.18 Intelligence hub and leaves

- **Honest status labels (Available / Beta / Research)**: a good pattern. But Analytics, Freight Rates and Market Intelligence leaf pages (`AnalyticsPage`, `FreightRatesPage`, `MarketIntelligencePage`) are generated from `intelligence-leaf-copy`. The "Research" items (AI exception narrative) read like roadmap marketing.
- **Gap:** For "Freight Rate Intelligence (Beta)", no sample numbers, even illustrative. A dashboard screenshot with fake data is fine if labeled "sample".
- **Dependency language repeats:** "Intelligence assumes ZAFTYS TMS on contracted trips." So the product cannot be used standalone, but the hero implies a general decision layer. Say clearly up front: *"Available to ZAFTYS TMS customers and contracted shippers."*

### 2.19 Resources / Free Tools

- **Pass 2 completed:** All 24 free tool pages + shared tool infrastructure (`calculators.ts`, `dispatch-calculators.ts`, `tool-pdf.ts`, `ist-date.ts`, `useToolStorage.ts`, `ToolNumberInput.tsx`, `ToolActionBar.tsx`, `ToolPageLayout.tsx`, `GlobalToolShell.tsx`, `FreeTools.tsx`, catalogs) were audited line by line. See **§7** for the full findings (5 Critical bugs, 22+ High bugs).
- Calculators have safety disclaimers ("verify against official notification"). For **regulation-driven tools** (e-Way Bill validity, MoRTH axle load, ODC permit matcher, LR/Bilty, NMFC class), add a visible **"Last verified" date and official source link**, e.g. "Rules as per CGST Rule 138(10), checked Dec 2026".
- Duplicate label: "Free Tools" appears in Resources, nav, footer, Pricing, Home. Fine, but Resources describes **"Three directories only"** while hub page also lists **"Deep Research & Ops Blog"** and "24 Free Freight Calculators" teasers. OK.

### 2.20 Login / Activate

- See §1.2 / §1.3.
- The Login page offers "Google Sign-in" and Email/password, **plus** "Company admin / Team seat" toggle. Good. But new visitors to `/login` still don't see a clear "I don't have an account" path above the fold.
- `LoginActivate`: the paragraph is a **single dense warning**. Break into 3 steps (they already exist lower on the page). Move steps up.
- Tab title "Login | ZAFTYS TMS | ZAFTYS" repeats the brand twice (`page-seo.ts`).

### 2.21 Legal pages (Privacy, Terms, Cookies, Legal Notice)

- Terms/Privacy mention a trip-confirmation model, detention, liability. Good for transportation. They are generated in structured sections (`terms-sections`, `privacy-sections`).
- **Cookie policy says** "Where law requires consent for non-essential cookies, ZAFTYS *will provide* an appropriate mechanism". Is there actually a consent banner live? The cookie text also mentions Google Analytics 4, Microsoft Clarity, AdSense, and server IP logging. If no banner exists, this is a compliance gap (DPDP Act 2023 for India, GDPR for EU EXIM visitors). *Verify live.*
- Privacy text should state: data controller name/address, grievance officer (required under Indian IT rules), retention periods, and cross-border processing. *Verify each is present.*
- `/legal-notice` says information "may change" and "not a binding quotation": good. Cross-link it from quote forms.
- Short routes (`Cookies.tsx`, `Privacy.tsx`, `Terms.tsx`, `LegalNotice.tsx`) are thin wrappers; no "Last updated" date visible in the extracted copy. Add one.

### 2.22 404 page

"This page is not here. Try home, services, or contact." The word **"services"** now maps to `/logistics`. Update copy to match nav labels. Add search or top 5 links (Pricing, Free Tools, TranZfort, Contact).

---

## 3. Content Gaps (what's missing)

| Gap | Why it matters | Hard-lock safe? |
|---|---|---|
| **Customer proof layer** (named cases, quotes, outcome numbers) | Biggest conversion lever for B2B freight | Only with real, permitted data. Use *anonymised, labeled* "typical week on a lane" walk-throughs meanwhile. |
| **Leadership / team** | Trust for an operator asking to run plant freight | Yes (real people) |
| **Incorporation year, CIN, GSTIN, registered office** on About | Basic credibility and verification | Yes |
| **How we quote / pricing model for transport** | Shippers can't tell if rates are per-trip, per-tonne, or contract | Yes (no figures needed) |
| **Service area / lead-time table** | "Pan-India" vs "7 states" ambiguity | Yes |
| **Security & data handling page** (TMS) | SaaS buyers ask first | Yes |
| **Migration / import** (Tally, Excel, vehicle master) | Removes switching fear | Yes, if features exist |
| **Onboarding timeline** ("Day 1 / Week 1") | Reduces "same-day" over-promise | Yes |
| **Support model** (hours, channels, SLA by plan) | Missing for paid plans | Yes |
| **iOS / desktop OS support statement** | App is Android-only; Desktop = Windows/Mac | Yes |
| **Status / changelog page** | Shows the product is alive and honest | Yes |
| **Glossary** (LR, Bilty, TBB, PTKM, ODC, GVW, DCSA) | Helps EXIM and non-Indian readers; strong SEO | Yes |
| **Sample documents library** (LR, rate con, POD checklist, invoice) | Already hinted ("Sample GST LR PDF ↓"); expand | Yes |
| **Insurance and claims handling** statement for contracted trips | Shippers always ask | Yes; state what's covered, don't invent coverage |
| **Safety and compliance** (driver training, GPS speed policies, hazmat) | Industrial buyers audit this | Only if true |
| **Sustainability** (value is stated; no metrics) | Tenders increasingly ask | Only if measurable |
| **Hindi version / key pages** | Core audience (transporters, drivers) is Hindi-first; only TTS mention exists | Yes |
| **Webinars / demo video** | NAN-C and TMS would benefit most | Yes |

---

## 4. Brainstorm: Strategic Questions for the Team

1. **Who is the primary buyer?** Plant logistics head, transport-office owner, trucker, or global forwarder? The site tries to serve all four equally. Consider a hard audience split: `zaftys.com` for operator/3PL and TranZfort, and a clearly separated `/global` or sub-brand for the EXIM TMS.
2. **Is "brokerage" part of the brand?** The SEO title says brokerage, the story says "not a broker". Decide and align.
3. **What is the single "aha" for TMS?** Today it is a mix of "free forever", "local AI", "print LRs", "EXIM", "0% commission". Pick one lead (probably *Free LR/Bilty + dispatch for transport offices*) and let the rest be secondary.
4. **Do we want self-serve signup?** If yes, a simple email-verified signup removes the biggest friction. If not, rewrite all "Start free" language to "Request free access".
5. **How will we handle proof under the no-invented-claims rule?** Define a "proof ladder": (1) real screenshots with sample data, (2) anonymised lane walk-through, (3) permissioned logo/quote, (4) named case study.
6. **Are we comfortable naming competitors with generalised claims?** If yes, source them. If not, soften to "typical industry models".
7. **Do the free tools have a funnel?** Each tool should end with a *relevant* next step (e.g., LR maker → Print Studio; e-Way calc → Fleet compliance alerts) and not the same generic banner. Spot-check tool pages.
8. **How should Intelligence be positioned?** As a product, a feature of TMS, or a content brand? Currently a hybrid; labels (Beta/Research) help but the nav slot implies a product.
9. **What is the Hindi plan?** Even a Hindi version of Home, TranZfort, and LR maker would materially expand reach.
10. **Pricing in USD for Indian customers.** Test an INR display toggle for India visitors.

---

## 5. Recommended Action Plan

### Quick wins (≤ 1 day, copy-only)
- [ ] Replace stale tool counts (`6`, `14`) with the computed `TOOL_COUNT` (§1.1).
- [ ] Remove "Nancy" public footnote from NAN-C page.
- [ ] Fix `LoginActivate` "5 team seats" claim (§1.3).
- [ ] Unify "Signup available" / "no direct self-signup" wording (§1.2).
- [ ] Differentiate `technologyHub` vs `technology` SEO titles (§2.5).
- [ ] Enterprise price phrasing: "From $399/mo" / "From $649/mo", and "Starts at 25 seats".
- [ ] "Zero per-shipment tax" → "zero per-shipment fees".
- [ ] Standardise "2–30 day validity" punctuation.
- [ ] Tracking leaf: align meta description with body (§2.5).
- [ ] 404 copy: replace "services" with "Logistics".
- [ ] Remove "100% USD" eyebrow on EXIM page.

### Short term (1 week)
- [ ] Home hero rewrite with audience split and one primary CTA per audience (§2.1).
- [ ] Add "How we quote", "Lead time", "How we verify partners" blocks (§2.2, §2.4).
- [ ] About: incorporation year, CIN, leadership section, reconcile history (§1.6, §2.15).
- [ ] Pricing: plan selector, surface Solo limits on cards, refund/cancel/billing FAQ, INR/GST invoice FAQ (§2.9).
- [ ] Source or soften all competitor claims on Compare pages (§2.11).
- [ ] Contact: concrete response times; conditional demo fields; dispatch line for existing clients (§2.17).
- [ ] Verify cookie banner and consent mechanism against the cookie policy text (§2.21).

### Medium term (2–4 weeks)
- [ ] Proof ladder content: sample trips, anonymised lane walk-throughs, real screenshots with sample data, short product videos.
- [ ] Security / data-handling and Migration/Import pages for TMS.
- [ ] "Last verified" date + official source on each regulation-driven tool (e-Way Bill, MoRTH axle load, ODC permit, GTA GST).
- [ ] Glossary hub and sample-document library.
- [ ] Hindi versions of Home, TranZfort, LR Bilty tool, Contact.
- [ ] Voice harmonisation: move AI-architecture language (MCP, OR-Tools, tiered routers) into a technical sub-page.

### Content audit still open
- [x] ~~Line-by-line audit of the 24 free tool pages (helper text, assumptions, disclaimers, units).~~ — **Done in §7 below.**
- [ ] Industry detail pages (8) and corridor leaf pages individually (numbers, transit times, conflicts with Logistics leaves).
- [ ] Live-site check of all *verify live* items above (counts, banners, legal fields, schema hours).
- [ ] Re-run duplicate-title/description checks on the prerendered `dist/` after the next build.

---

## 6. Status of Earlier Review (`review-dec-12-26`) Items Seen in Source

| Earlier issue | Status now (from source) |
|---|---|
| Mixed INR + USD pricing | ✅ No `₹2,999/₹299/₹499` found in `src` (non-blog). `₹10–15 lakh` on Partner is a different context. |
| `4–12 GB` vs `4–32 GB` RAM | ✅ No `4–12 GB` in non-blog copy; only Tier-1 "8–12 GB" inside NAN-C tier table (see §1.4). |
| Meta-speak "as published in this site's source" on Pricing | ✅ Pricing now reads "billed monthly in USD; … confirmed at activation". |
| "8 free tools" / "GTA GST calculators" | ✅ Home now says 24; GTA calc is redirected. Remaining stale counts in §1.1. |
| "Nancy AI" naming | ⚠️ Mostly gone; leftover public footnote on NAN-C page. |
| No comparison pages | ✅ Five Compare pages added. Needs sourcing (§2.11). |
| One-Push / Supplier SSO marked "roadmap" in rules | ✅ Rules doc now lists both as **Live Today**, so site copy and rules agree. |
| Duplicate nav / ad-label pollution (SmartAdSlot) | ❓ Not re-checked in this content-only pass. |

---

## 7. Microscopic Free Tools Audit (All 24 Tools + Shared Infrastructure)

**Scope (Pass 2, review-only — zero repo edits):** All 8 India road/compliance tools (`src/pages/resources/*`), all 16 Global EXIM & Dispatch tools (`src/pages/tools/*`), shared calculation engines (`src/lib/tools/calculators.ts`, `dispatch-calculators.ts`, `lr-helpers.ts`, `lr-export.ts`, `ist-date.ts`, `indian-trucks-master.ts`), PDF engine (`tool-pdf.ts`), persistence/input/shell components (`useToolStorage.ts`, `ToolNumberInput.tsx`, `ToolActionBar.tsx`, `ToolPageLayout.tsx`, `GlobalToolShell.tsx`), and hub/catalog files (`FreeTools.tsx`, `Resources.tsx`, `free-tools-catalog.ts`, `global-tools-catalog.ts`).

**Headline:** Core formulas across the tools are mostly well-built and impressively up to date on several recent regulatory changes — **GTA 18% FCM (Notif. 15/2025-CT(R), effective 22 Sep 2025)**, **NMFTA Docket 2025-1 13-sub density scale (effective 19 Jul 2025)**, **CMVR Rule 93 / GSR 414(E) & 435(E)**, and **MoRTH 27 Oct 2025 HT axle-row limits**. However, microscopic testing turned up **5 Critical bugs**, **20+ High bugs**, and several cross-cutting traps in PDF generation, unit/currency toggling, floating-point comparisons, and statutory citations.

### 7.1 Top Critical & High Bugs (Fix Priority Order)

| # | Severity | Tool / File | Bug & Verified Impact | Evidence (`file:line`) |
|---|---|---|---|---|
| 1 | 🔴 **Critical** | `tool-pdf.ts` (impacts **Commercial Invoice** & **Packing List** PDFs) | `sanitizePdfText` strips `\n` (`\x0A` outside `\x20-\x7E`), smashing multi-line Exporter/Shipper/Consignee blocks onto one run-on string with no space (e.g., `"Apex...\n420...\nTax..."` → `"Apex...420...Tax..."`). | `src/lib/tools/tool-pdf.ts:61`; `CommercialInvoiceGenerator.tsx:176,180`; `PackingListGenerator.tsx:212-213` |
| 2 | 🔴 **Critical** | **AxleLoadGvwCalculator** | **Wrong Motor Vehicles Act sections everywhere** (UI, PDF, WhatsApp, guide, FAQ): cites overloading fine (`₹20,000 + ₹2,000/t`) as **`Sec 194(1A)`** (actually **`Sec 194(1)`**; `194(1A)` is protrusion/dimensional overhang) and refusal-to-weigh as **`Sec 194(1B)`** (does not exist; actually **`Sec 194(2)`**). | `AxleLoadGvwCalculator.tsx:235,254,276,301,314,316,340,632`; `calculators.ts:666` |
| 3 | 🔴 **Critical** | **TripProfitCalculator** | Toggling Broker Commission `₹ ↔ %` **fails to convert `returnCommission`**: `₹2,500` becomes **`2,500%` of `₹42,000` = `₹10,50,000`**, flipping profit to **`-₹10,25,080`**. No `max={100}` cap in `%` mode. | `TripProfitCalculator.tsx:520,528-555,567` |
| 4 | 🔴 **Critical** | **EwayBillValidityCalculator** | **Missing 1 Jan 2025 GSTN rules**: no **180-day base document limit** check and no **360-day cumulative extension cap** (even though the page links to its own blog covering them!). Allows `distanceKm` up to **`500,000 km`** (outputs `500+` ODC days) vs NIC portal's **`4,000 km`** cap. | `EwayBillValidityCalculator.tsx:316`; `calculators.ts:986-996` |
| 5 | 🔴 **Critical** | **LandedCostLclFclCalculator** | **Multi-container FCL costs hidden in PDF/UI/summary**: at `30 CBM` (`> 28 CBM` 20ft cap), PDF prints `20ft FCL: $2,100`, `40ft FCL: $3,250`, and recommends `40ft FCL` — hiding the `2×` multiplier (`$4,200`)! No `40ft FCL` result card exists in UI. | `LandedCostLclFclCalculator.tsx:165,184-185,323-344` |
| 6 | 🟠 **High** | **LrBiltyGenerator** | **₹1 Grand Total & Balance mismatch** on default sample under `fcm_5` (intra-state): KPI/OLED/WhatsApp show **`₹56,385`** (bal `₹41,385`), printed LR shows CGST `₹1,343` + SGST `₹1,343` = **`₹56,386`** (bal `₹41,386`). | `LrBiltyGenerator.tsx:368-376`; `LrDocumentSheet.tsx:106-113` |
| 7 | 🟠 **High** | **LrBiltyGenerator** | **`Paid` freight basis mismatch**: KPI/OLED/WhatsApp show Balance Due **`₹38,700`** while printed LR shows **`₹0`**. | `LrBiltyGenerator.tsx:375,391`; `LrDocumentSheet.tsx:112-113` |
| 8 | 🟠 **High** | **LrBiltyGenerator** | Missing mandatory **Annexure III declaration & FY** for FCM (`fcm_5`/`fcm_18`) and missing **liable party's GSTIN** inside the RCM declaration (`CGST Rule 54(3)`). | `src/lib/tools/lr-helpers.ts:152,169-173` |
| 9 | 🟠 **High** | **Container32ftCalculator** | 2D pallet grid uses `8.0 ft` box width instead of **`7.6 ft` rear door width**: claims **18** standard `1200×1000 mm` pallets/IBCs fit on a `32ft` deck (`2×1200 mm = 7.87 ft` fails the door; real max is **16**). Also **Packing Efficiency (%) slider has zero effect on Floor Fill %** when 2D grid fits (`usableFloor` cancels out), printing a shrinking `"capped sq ft"` label (`120 capped vs 233 required`). | `calculators.ts:93-103,168,171-189`; `Container32ftCalculator.tsx:178,204,552-554` |
| 10 | 🟠 **High** | **AxleLoadGvwCalculator** | 4 axle configs + PDF note still use **pre-S.O. 3881(E) `7.5T` front steer cap** (`7.0T` since Aug 2018); `Blue Energy BEM 5548e` (`49.9T`) maps to `tr-5a-49` (`49.5T` cap), triggering instant cap/tolerance warning on load. | `calculators.ts:429,524,556,604`; `AxleLoadGvwCalculator.tsx:289`; `indian-trucks-master.ts:670-684` |
| 11 | 🟠 **High** | **OdcPermitMatcher** | **HT-10 & HT-11** permit fees coded/documented as **`₹3,600/50 km`** instead of **`₹4,800/50 km`** (MoRTH 27 Oct 2025 circular) **and** are unreachable dead code in `.find()` (shadowed by HT-7/HT-9). Also `canFitSemiLowbed`/`canFitLowbed` reuse `rigid`'s `overLength` (falsely escalating `15 m` loads to Modular HT-1), and length checks omit ~2.5–5 m cab/tractor length. | `calculators.ts:1147-1151,1175-1196,1236-1240`; `OdcPermitMatcher.tsx:98` |
| 12 | 🟠 **High** | **DieselEscalation** & **TripProfit** | Negative currency renders broken **`₹-1,111` / `₹-10,800`** across UI, tables, `summaryText`, and PDF despite existing `fmtSignedInr` / `formatSignedCurrency` helpers. | `DieselEscalationCalculator.tsx:280-290,575-600,675`; `TripProfitCalculator.tsx:232-234,668-765` |
| 13 | 🟠 **High** | **FreightRateCalculator** | `compareQuote` silently hides Quote Reality Check on comma-formatted numbers (`Number("54,000") === NaN`) with zero feedback. | `FreightRateCalculator.tsx:189,536-543` |
| 14 | 🟠 **High** | **CbmDimWeightCalculator** | Blanket `240 cm` non-stackable slot height applies to **Express Courier** (`5.952 → 27.648 CBM`, `5,529.6 kg` DIM — 6× inflation on a 40 cm carton!) and feeds into the **Ocean Container Fill Preview** (`83.28%` 20ft fill). | `CbmDimWeightCalculator.tsx:53,172,183,554` |
| 15 | 🟠 **High** | **ContainerPalletLoadCalculator** | No explicit **Overweight UI banner** (faint red border only); double-stacking ignores `doorHeightCm`/forklift clearance (`268.8 cm` passes inside `269 cm` 40HC / `258 cm` door); floor-load ignores `doorWidthCm`/`doorHeightCm` & highlights boxes instead of stacks; `53dv` silently overrides `33 EUR → 40` (0 mm gap) & truncates grid at `36`; Imperial toggle mutates stored inputs & leaks `CBM/kg/cm`. | `ContainerPalletLoadCalculator.tsx:42,131-144,159-163,194-214,254-280,455-495` |
| 16 | 🟠 **High** | **LandedCostLclFclCalculator** | Non-circular 110% CIF insurance (omits `/(1 - 1.1r)` → **`$326.83` short** at 5% on `$100k`); break-even ignores W/M & `40ft < 20ft`; overstated `40ft` (`65 CBM` for Standard Dry); `19% VAT` remains active when switching Duty Basis to **US CBP (`FOB`)** (US has no federal import VAT; uses MPF 0.3464% + HMF 0.125%). | `LandedCostLclFclCalculator.tsx:56,109-117,132-137,293-304` |
| 17 | 🟠 **High** | **CommercialInvoiceGenerator** | Bottom PDF page-break check (`y + 42 > 280`) underestimates `52 mm` block height → **signature overlaps footer at `y = 288`**; table columns have no clipping/wrapping; `qty` forced to `integer` (blocks `2.5 KG` / `12.75 MTR`); rounded PDF line totals can disagree with subtotal by `1¢+`. | `CommercialInvoiceGenerator.tsx:130-131,222-268,276,426` |
| 18 | 🟠 **High** | **PackingListGenerator** | Importing from Commercial Invoice **silently injects fake placeholder weights (`15 / 16.5 kg`) and dims (`60×40×40 cm`)** with no warning (customs/VGM risk); Metric↔Imperial toggle mutates state via `round2` (`60×40×40` → `59.99×40.01×40.01 cm` on 1 round-trip); PDF `TOTALS:` & columns lack clipping/wrapping. | `PackingListGenerator.tsx:117-121,131-146,257-277,330` |
| 19 | 🟠 **High** | **RateConfirmationGenerator** | Missing **Anti-Double-Brokering clause** and Master BCA incorporation; blank pickup/delivery timestamps skip validation and show green *"All core Rate Confirmation fields… filled."* | `RateConfirmationGenerator.tsx:126-148,241-263,599-602` |
| 20 | 🟠 **High** | **BrokerCarrierVerification** | Missing **FMCSA L&I** (`li-public.fmcsa.dot.gov` — SAFER lacks BMC-84/85 `$75k` bond & active insurer!), **EU VIES**, and provincial Canada lookup links (EU text misstates ERRU as public); **free webmail locks status to permanent `"Red Flag"`** even after official callback checkbox (contradicts FAQ). | `BrokerCarrierVerification.tsx:36-63,118-137,233,272` |
| 21 | 🟠 **High** | **GlobalToolShell** (all currency-enabled tools) | Currency switcher (`USD/CAD/EUR/GBP/INR`) **ONLY swaps the symbol — zero FX conversion and zero disclaimer** (`$2,250` → `₹2,250`, `$1.85/mi` → `₹1.85/mi`). | `GlobalToolShell.tsx:110-132`; all `onCurrencyChange` handlers |
| 22 | 🟠 **High** | **FuelSurchargeCalculator** | Switching `unitSystem` or `fuelUnit` does **NOT** convert `fuelEconomy`, fuel prices, or distance (`6.0 US MPG → L/100km` computes as **`6.0 L/100km`**, a **~6.5× error!**). | `FuelSurchargeCalculator.tsx:184-190,243-250` |
| 23 | 🟠 **High** | **DetentionLayoverCalculator** | `Date.parse()` on tz-naive `datetime-local` strings uses the **browser's** timezone/DST rules (`TZ=America/New_York` fall-back gives `240 min` vs `180 min` — **±60 min error**!). | `dispatch-calculators.ts:207-209` |
| 24 | 🟠 **High** | **DriverPaySettlementCalculator** | `round2` on unit-toggle rates drops **`$14.20`** on `mi → km` (`$1,611.50 → $1,597.30`) and **`$23.50`** on one round-trip (`→ $1,588.00`). | `DriverPaySettlementCalculator.tsx:26,100-112` |
| 25 | 🟠 **High** | **FreightFactoringCalculator** | `overHundredPct` warning is **dead code** (UI caps `fee% + reserve%` at `75%`); meanwhile `transferFee` overflow has no guard and silently outputs **`$0` advance & `0%` APR**. | `FreightFactoringCalculator.tsx:62,205,215,275-280`; `dispatch-calculators.ts:551,558-561` |
| 26 | 🟠 **High** | **PodInvoiceChecklist** | **IEEE 754 float comparison** (`Math.abs(variance) > 0.01`) **silently misses exact `$0.01` variances** on `$10, $50, $250, $500, $1,000, $1,500, $2,000` invoices (while flagging `$2,450`); also blank delivery date, invoice #, load ID, broker, & carrier pass as **`readyToSubmit: true`**. | `dispatch-calculators.ts:378-400`; `PodInvoiceChecklist.tsx:260-316,401` |
| 27 | 🟠 **High** | `tool-pdf.ts` | Silently strips non-Latin & extended-Latin characters (`Łódź` → `ód`, Japanese/Hindi/Arabic deleted) with zero user warning. | `src/lib/tools/tool-pdf.ts:45-62` |
| 28 | 🟠 **High** | `ToolNumberInput.tsx` | Mid-keystroke clamping desyncs display from live state (typing `"270"` into `max={100}` leaves `"270"` in box while live KPIs compute on `100` until blur). Also silently rejects pasted comma numbers (`1,500`). | `ToolNumberInput.tsx:68-85` |

### 7.2 Tool-by-Tool Summary (All 24 Tools)

#### India Road, Load & Compliance Tools (`/free-tools/*`, 8 tools)

| Tool | Maths / Regulatory Check | Remaining Medium/Low Issues | Key Gaps & Ideas |
|---|---|---|---|
| **1. LR / Bilty PDF Maker** (`lr-bilty-generator`) | Core GTA GST (`rcm_5`, `fcm_5`, `fcm_18` post-Sep 2025 Notif. 15/2025-CT(R)) & SAC `996511` accurate. See High #6–#8. | No Sec 12(8)(b) PoS fallback for blank billing GSTIN; `"In Words"` flips to balance when advance > 0; unvalidated negative cargo weights; `isValidGstin` regex-only (default samples fail mod-36); missing `<label htmlFor>` & ARIA tablist; logo upload lacks error/size guard; `hideFreightOnPrint` keeps Rule 54(3) header. | HSN column, VAHAN truck # check, QR code, multi-draft save, JSON party backup, Carriage by Road Act 2007 (10× freight liability) footer note. |
| **2. 32ft Container & Truck Load** (`32ft-container-load-calculator`) | Volumetric CFT/CBM/weight match hand math; CMVR 4.52 m container height cited accurately. See High #9. | `maxFitLayers` ignores `doorHeightFt`; freight handoff sends `totalWeightMt` for multi-truck loads; missing `32ft SXL HQ`; zero-dim SKUs give `"Best Fit"` on 14ft; mouse-only `<tr onClick>`; `14ft`/`22ft` `grossCft` truncated by 0.5; PDF omits SKU manifest. | 2D top-down/side-elevation loading diagram, mixed-SKU disclaimer, axle/point-load warning, internal vs PUF/reefer body toggle, CSV import. |
| **3. Axle Load & GVW Limit** (`axle-load-gvw-calculator`) | All 20 configs sum to `gvwMt <= morthStatutoryCapMt`; 5% Sec 113 tol. noted. See Crit #2 & High #10. | UI/PDF excess-tonnage multiplier omits `-1e-9` guard (prints `× 2 MT` beside `₹2,000`); PDF drops 5% tolerance note; flat `+1 MT` pneumatic simplification; `handleSelectMasterTruck` leaves disabled `pneumatic` checked; `18w-6a` vs `16W` 49T models mismatch; raw `rcGvwOverride` text; missing NHAI 10% FASTag toll rule note. | Per-axle pad weight distribution / CoG check; state/mining compounding note; keyboard/aria-label polish on `TruckMasterBrowser`. |
| **4. Diesel Escalation & Negative Adj.** (`diesel-escalation-calculator`) | Weightage % & KMPL formulas match industry standards & worked copy; GTA GST copy accurate post-Sep 2025. See High #12. | Float boundary bug (`91.8 - 90.0 = 1.7999... < 1.8` fails exact `2%` deadband); extreme negative KMPL clamps `revisedRate` to `0` while keeping unclamped `deltaInr`; `allowNegativeAdjustment`/`capPct`/`floorPct` not exposed in UI or sensitivity table; `₹-0` rounding; keyboard-inaccessible `<tr>`; missing `aria-pressed` & PDF GST note. | Expose 1-way vs 2-way toggle & cap/floor %, Base/Current dates, PSU benchmark selector, bulk-discount disclaimer, cite Notif. 15/2025-CT(R). |
| **5. Truck Freight Rate & PTKM** (`freight-rate-calculator`) | Gross margin (`cost / (1 - m)`), ₹/km, ₹/MT, PTKM exact. See High #13. | Deep-link to TripProfit double-counts `loadingMisc` & drops `emptyReturnBuffer`; `distance`-only query skips `tollInr` sync; `resetAll` skips `clearState()`; `tollPerKm` presets (`₹4.5–6.2/km`) exceed NHAI base 4-lane rates (`₹3.45–4.20/km`) without noting WPI/expressway uplift; `emptyReturnBuffer` scaling unexplained; signed `-₹` format bug in UI/PDF. | GST invoice total toggle (5% RCM / 5% & 18% FCM), explicit One-Way vs Round-Trip distance, direct link to Diesel Escalation. |
| **6. e-Way Bill Validity** (`eway-bill-validity-calculator`) | `200 km/day` normal, `20 km/day` ODC, midnight Rule 138(10) anchor accurate. See Crit #4. | `parseIstDateTime` silently rolls invalid dates (`2026-02-31 → 2026-03-03`); stale `generatedDate` persists across days; `delayRisk` misses final 8h red zone; sync `revokeObjectURL` on `.ics`; past calendar links allowed; Part-A vs Part-B clock nuance missing; missing `aria-pressed`. | Base document date validator (180-day block), Extension Calculator mode (360-day cumulative cap), PIN-to-PIN + 10% note, 4,000 km NIC limit alert. |
| **7. MoRTH ODC Permit & Trailer Matcher** (`odc-permit-trailer-matcher`) | 18T/axle row & 7-day RO check accurate; HT-1–HT-9 fees match. See High #11. | Raw `<input type="number">` breaks unit round-trip typing; `hydraulic_modular` ignores unchecked `Indivisible` flag; >HT-13 (`576 MT`) silently clamped with no warning; `14 m` cargo wrongly suggests Semi-Lowbed (doesn't fix length); `resetAll` skips `clearState()`; no input `max` bounds; `2.1 MT/row` tare optimistic; missing `4.52 m` ISO container option. | Bridge Class (IRC 6 70R) advisory, GSR 414(E)/435(E) reflective tape & lamp checklist, escort/night-movement reminders, bolster/girder selector. |
| **8. Truck Trip Profit & Margin** (`trip-profit-calculator`) | One-way & round-trip P&L exact (when not toggling `%`). See Crit #3 & High #12. | Round-trip silently multiplies `toll`/`batta`/direct `diesel` with no UI label; empty query params zero saved fields; `commissionShareOfProfit` prints `"0.0% of ₹-1,000"`; `resetAll` skips `clearState()`; `"Trips / Month"` ambiguous in round-trip; missing `aria-pressed`. | **Income-tax Act, 2025 Sec 393** TDS check (ex-194C; `≤10` trucks exempt under **Sec 393(4)**, eff. 1 Apr 2026), empty return deadhead km, working-capital credit cost, EMI helper. |

#### Global EXIM, Compliance & US Dispatch Tools (`/free-tools/*`, 16 tools)

| Tool | Maths / Standards Check | Remaining Medium/Low Issues | Key Gaps & Ideas |
|---|---|---|---|
| **9. CBM & DIM Weight** (`cbm-dim-weight-calculator`) | IATA `6000/166`, Courier `5000/139`, Ocean LCL `1000 kg/CBM`, EU Road `333` (exact `333.33`) verified. See High #14. | Imperial divisor rounding drift (`992.00` vs `992.47 kg`) + blur rounding drift; wrong label `"÷ 6,000 cm³"` (should be `cm³/kg` / `in³/lb`); Container Preview ignores payload & disagrees with Landed Cost (`33.2` vs `28 CBM`); Ocean LCL badge prints `(+4472 kg)` instead of `W/M`; no carrier `0.5 kg/1 lb` rounding toggle; dead helpers. | Custom DIM divisor (`4000–7000`, `194`, `250`), EU LDM mode, per-row stackable checkbox, ULD tare. |
| **10. Container & Pallet Load** (`container-pallet-load-calculator`) | Core 2-stage math matches; catalog falsely advertises **"3D"**. See High #15. | ISO pallet lacks pinwheel overrides (`20dv`: `8` vs `10`; `40dv/hc`: `20` vs `21`; `45hc`: `22` vs `24`); no vertical carton tipping; `maxPalletHeight` allows `< pallet base`; `volPct` ignores pallet wood volume (`6.64 CBM` on 48 EUR!); mobile grid clipping. | Isometric 3D/SVG view, `20ft HC` / `40ft Reefer` / `45ft PW` / `53ft Intermodal`, multi-SKU packing, per-pallet weight & "containers needed", axle balance. |
| **11. US NMFC Freight Class** (`freight-class-density-calculator`) | **All 13 sub tiers match `nmfta.org` Docket 2025-1 (eff. 19 Jul 2025) 100%!** | Metric toggle leaks `lbs/cu ft/PCF/billed H in` in UI & PDF; blur rounding drift in Metric; per-unit class hidden from UI (only in PDF); flat `±0.5 PCF` boundary badly scaled; guide omits **19 Jul 2025** date & remaining HSL/legacy classes (`77.5, 110, 150, 200, 500`); missing Cubic Capacity / `144"+` alerts. | Pre-2025 18-class comparison toggle, pallet presets, "target weight for next lower class" helper, linear-feet estimate. |
| **12. LCL vs FCL & Landed Cost** (`landed-cost-lcl-fcl-calculator`) | Default math matches code. See Crit #5 & High #16. | Symbol-only currency swap; PDF missing `notes` disclaimer; unpadded currency decimals (`$1704.9`); no `max` on `%` inputs; `0 CBM/0 kg` picks `LCL ($650)`; misses `40ft + 20ft` mixed combo (`$5,350` vs `$6,300`). | Add `40ft HC`, brokerage/drayage/THC, US **MPF/HMF** & India **SWS**, break-even chart slider, Incoterms selector, recoverable VAT toggle. |
| **13. Commercial Invoice PDF** (`commercial-invoice-generator`) | Default `$13,070` accurate; all 11 Incoterms 2020 + EORI/EIN/IEC present. See Crit #1 & High #17. | Unconditional freight/insurance added on `EXW/FCA/FAS/FOB`; cramped `sm:grid-cols-12` rows; FAQ says `"Nothing is stored"` (contradicts `localStorage`); `sessionStorage` handoff drops SKU/HS/origin/ports; PDF omits commas & UI drops `.00`; guide omits 10-digit US HTSUS; single-line address inputs. | Discounts (`19 CFR 141.86(g)`), net/gross weight & pkg totals, bank/wire details, vessel/BL/AWB, company logo, 4-decimal unit prices. |
| **14. Packing List PDF** (`packing-list-generator`) | Default `25 pkgs / 420 kg net / 456 kg gross / 2.270 CBM` exact. See Crit #1 & High #18. | PDF headers say `Net/Gross (kg)` for row totals; Imperial mode shows only `kg` & `CBM` in KPIs/PDF; `grossWt < netWt` doesn't flag export; SOLAS VGM copy blurs cargo gross with FCL container VGM (omits container tare); single-line address inputs. | HS/Origin, Container/Seal/BL #, **ISPM 15** wood-packing checkbox, qty-per-carton reconciliation vs CI, optional container tare for VGM. |
| **15. Rate Confirmation PDF** (`rate-confirmation-generator`) | Default `$2,450.00` exact; signature line fits `75.95 mm` in `101.92 mm`. See High #19. | Single `datetime-local` can't represent windows (`08:00–12:00 FCFS`) & lacks timezone; `detention/layover/tonuTerms` omit currency symbols; demands `MC/USDOT` even for direct Shippers; handoff drops `loadedMiles`/`deadheadMiles`; `— (—)` blank parens. | Multi-stop table, reefer temp, seal #, factoring/remittance email, check-call rules, driver signature, import from `BrokerCarrierVerification`. |
| **16. Broker & Carrier Verification** (`broker-carrier-verification`) | UK DVSA link valid (add NI note). See High #20. | 5-point checklist doesn't branch for `Carrier` vs `Broker` (BMC-91/91X vs BMC-84/85 `$75k` + BOC-3); blank email/phone still passes as complete; `FREE_EMAIL_DOMAINS` (14) misses `googlemail`, `yahoo.co.uk/.ca/.in`, `rediffmail`, `fastmail`, etc.; duplicate UTC timestamp in PDF. | Authority age / OOS% checks, Freight Forwarder (`FF#`), W-9/EIN/VAT, NOA contact check, handoff to Rate Con, JSON/CSV binder export. |
| **17. Load Comparison & Best Load Picker** (`load-comparison-calculator`) | All-In RPM, net profit, fee gross-up break-even algebra **exact**. See High #21. | `loadedRpm` divides Total Revenue (incl. FSC/acc) by loaded mi without labeling vs industry `Linehaul / Loaded mi`; `breakEvenRevenue`/`targetRevenue` can imply negative linehaul when FSC+acc > costs; `addOffer()` hardcodes imperial distances in metric mode; drops `repositioningMiles` on handoff. | Break-Even RPM & Target Counter RPM, fuel-cost quick estimator, market reload note. |
| **18. Detention, Layover & TONU** (`detention-layover-calculator`) | 2h free, grace, `up_30` rounding, `$75/hr`, `$250/day`, `$200` TONU match US norms. See High #21 & #23. | Clearing a timestamp falsely warns *"release time earlier than arrival"*; shared terms for both pickup & delivery; `maxCap` truncates silently with no `"Capped"` badge; no `Scheduled Appointment` vs `Actual Arrival` distinction; grammar `Layover (0 day)`. | Retroactive vs non-retroactive grace toggle, multi-stop support, email claim template, >24h layover switch nudge. |
| **19. Contract Fuel Surcharge (FSC)** (`fuel-surcharge-calculator`) | `delta/econ`, `table_band`, `%`, and EU `L/100km` formulas verified exact; EIA disclaimer accurate. See High #21 & #22. | `table_band` shows ignored `Fuel Economy` input; default `$0.05` step (`5.0 MPG`) conflicts with default `6.0 MPG` (`$0.06`); `capPerDistance` doesn't cap negative surcharges; `min` band step `0.01` breaks sub-cent metric steps; `emptyFallback={6}` wrong for `L/100km`. | Printable banded FSC lookup table, EU diesel floater `%` formula, `round/ceil/floor` bracket rules. |
| **20. Dispatch Fee & ROI** (`dispatch-fee-calculator`) | Default `%`, flat, in-house & `7.53%` break-even uplift exact. See High #21. | In-house math excludes payroll burden (`20–30%`) & load boards (biases toward In-House); identical uplift & time-saved cancel out across all 3 options (picks cheapest direct cost; disclosed in PDF only); missing crossover gross/truck-count readouts; 1 dispatcher for 50 trucks; labels dollar figure `"ROI"`; `4.3333` vs `52/12`. | Interactive `1–10` truck cost curve chart, gross vs linehaul fee-base toggle, dispatcher-to-truck ratio input. |
| **21. Driver Pay & Settlement** (`driver-pay-settlement-calculator`) | `per_mile`, `pct_gross`, `flat_load` & overdraft exact. See High #21 & #24. | Computed `effectivePayPerMile` & `carrierRetainedAfterGrossPay` hidden from UI/PDF; `bonusReimbursements` lumps taxable bonus with pass-through reimbursements; US `W-2/1099` copy on `Global`-badged tool; invalid `payModel` falls into `flat_load`. | Itemized load-by-load trip table, escrow cap tracker, unpaid deadhead threshold, Company vs O/O presets. |
| **22. Freight Factoring Cost** (`freight-factoring-calculator`) | Simple Effective APR (`41.21%`) matches industry calculators; recourse vs non-recourse copy accurate. See High #21 & #25. | Catalog/SEO promise **"or waiting Net 30"** comparison — missing from UI/PDF; `"True APR"` omits simple vs compounded EAR (`49.97%`) & hardcodes `days - 2` (spikes to `744.9%` at Net 2); mode toggle silently overwrites custom rates; missing `onClearBlank`. | Net 30 baseline card, editable QuickPay payout days, monthly min/processing/aging surcharge tiers, two-tranche payout breakdown. |
| **23. Weekly Dispatch Planner** (`weekly-dispatch-planner`) | Default week (`$6,550`, `5.54%` DH, `$1,775` net), loss week & `110%` overflow exact. See High #21. | Missing **Total CPM** (`$1.89/mi`), **Loaded RPM** (`$2.75/mi`), & **Margin % / Operating Ratio**; `lg:grid-cols-7` squeezes inputs to ~85 px at 1024 px; `useToolStorage` misses `loads[]` shape validation (`NaN` risk); `"7-Day"` badge overpromises; FAQ puts maintenance reserve under Fixed Overhead. | Per-load mini KPIs, split driver model / dispatch % / factoring %, HOS weekly hours budget bar. |
| **24. POD & Invoice Packet Checker** (`pod-invoice-checklist`) | Default hold & leap-year UTC math exact. See High #21 & #26. | Missing essential factoring checks: **Freight Invoice PDF itself**, **NOA / Remit-To match**, **Clean POD / no OS&D**, **Fuel Advance deduction**, **Amended Rate Con**; unused `unitSystem` state; draft handoff skips delivery date. | Ready-to-send billing email template, NOA remit-to block on PDF, aging status badge (`Due in X days`). |

### 7.3 Shared Infrastructure, Catalog & Index Page Issues

| Component / File | Key Findings |
|---|---|
| `src/lib/tools/tool-pdf.ts` | **[Crit]** Strips `\n` (`:61`). **[High]** Silently strips non-Latin & extended-Latin (`:45-62`). **[Med]** Calls `splitTextToSize` *before* setting label/value font (`:147-160`); inconsistent `INR` (`Rs. ` vs `INR `) and hardcoded `en-US` grouping (`:30,47-48`). **[Low]** Single >258 mm row overflows page. |
| `src/components/tools/GlobalToolShell.tsx` | **[High]** Currency switcher is symbol-only with no FX conversion or warning (`:110-132`). **[Low]** Hardcoded `"16"` (`:60`), only 5 currencies (missing `CNY/JPY/AUD/SGD/AED/CHF/MXN`), switcher hides the 8 India tools. |
| `src/components/resources/ToolPageLayout.tsx` | **[Low]** Hardcoded `"16"` (`:383`), React key `p.slice(0, 40)` collision risk (`:296`), `<div aria-label=...>` instead of `<nav>` with `no-scrollbar` hiding last tools (`:201-204`), stale `"8-Tool Switcher"` comment, `locale="en_US"` couples `isGlobal` & `priceCurrency: "USD"` even for UK/EU/CA tools (`:118,133`), `data-clarity-mask="true"` wraps full tool (`:237`), `@media print` strips background with no print sheet (`src/index.css:1022-1046`). |
| `src/components/tools/ToolNumberInput.tsx` | **[High]** Mid-keystroke clamping desyncs `draft` from live state (`:76-85`). **[Med]** Immediate `emptyFallback` mutation on backspace/clear can persist mid-edit (`:77-80`). **[Low]** Rejects pasted commas & EU comma decimals (`:68-75`). |
| `src/components/resources/ToolActionBar.tsx` | **[Med]** `Start Blank` clears all data in **1 click** while `Reset` requires 2-click confirm (`:84-94,134-145`). **[Low]** `trackEvent("tool_pdf_download")` fires before PDF succeeds (`:46`); uncleaned `setTimeout` timers (`:68,87`); no `wa.me` URL length guard (`:80`). |
| `src/lib/tools/useToolStorage.ts` | **[Med]** Shallow merge misses nested array items & string enums (`:22-35`, `NaN`/wrong-branch risk); no flush on unmount/tab-close (`:49-63`); `clear()` leaves `skipNextPersistRef.current = true` stuck if `value === initialRef.current` (`:66`). |
| `src/lib/tools/ist-date.ts` | **[Med]** `parseIstDateTime` only regex-checks format — invalid calendar dates like `"2026-02-31"` silently roll over to `2026-03-03` (`:33-38`). |
| `FreeTools.tsx` / `Resources.tsx` / Catalogs | **[Med]** `FreeTools.tsx:215-218` `Reset filters` fails to reset `selectedMarket`; `global-tools-catalog.ts:213` promises *"waiting Net 30"* (missing from Factoring tool) and `:52` promises *"3D"* (flat 2D grid); `pageSeo.resources` / `Resources.tsx` omit the 10 US/dispatch tools. Counts (`8 + 16 = 24`) and theme categories are consistent. |
| Content depth (editorial guides) | All 4 Dispatch tools audited in Batch E (`LoadComparison`, `DetentionLayover`, `FuelSurcharge`, `DispatchFee`) have very thin guide copy (~50–100 words, 1–2 FAQs) vs `ToolPageLayout`'s 400–600 word target. |

---

*End of review. No application code was modified. Items marked "verify live" need a browser pass.*
