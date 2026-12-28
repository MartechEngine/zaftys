# ZAFTYS Marketing Website Upgrade — Master Positioning, Page-by-Page Copy Blueprint & Execution TODO

**File:** `TODO-website-upgrade.md`  
**Last Updated:** 2026-12-27  
**Site:** `https://zaftys.com` (`c:\Users\Public\project\zaftys`)  
**Verified Baseline:** **151** prerendered routes (`94` non-blog pages + `57` blog posts · `1,333` verified headings) · `verify:seo` PASS · `tsc --noEmit` PASS · `eslint` 0 errors  
**Source Documents Audited Together:**
1. [rview.md](./rview.md) — SEO, CWV, schema, ad-slot, asset, `NAN-C`, `ZAFTYS-TMS`, and Driver Hiring gap audit
2. [blueprint-marketing-website.md](./blueprint-marketing-website.md) — Complete 151-route current-state snapshot
3. `c:\Users\Public\project\ZAFTYS-TMS\docs\ZAFTYS-OS\09-MICROSCOPIC-SYSTEM-BLUEPRINT.md` — Real `ZAFTYS-TMS` code truth (`150` screens, `322` APIs, `82` Postgres tables, `46` AI tools, `6` RBAC roles)
4. `c:\Users\Public\project\tranzfort-lab\docs\MASTER-TODO-DRIVER-HIRING-22-DEC-2026.md` & `DRIVER-HIRING-UI-UX-SPEC-22-DEC-2026.md` — Real Driver Hiring truth

---

## PART 1 — UNIFIED 4-PILLAR MARKET POSITIONING & LOCKED RULES

### 1.1 The Big Positioning Shift (Why We Are Upgrading)
Today, `zaftys.com` fragments its story and **severely undersells** what is already built:
- It sounds like a regional **Amravati** trucking company with a basic free LR + chat app.
- It hides **80% of `ZAFTYS-TMS` & `ZAFTYS-OS`** (immutable SHA-256 ledger, YMS QR gate, Hub/Cross-Dock/RTO, Tyre CPK, Maintenance, Cold-Chain/Voice CX, 7 zero-login portals, 150 screens, 322 RBAC APIs).
- It sells **`NAN-C`** as a vague "free local chatbot" (and even shows a `"Coming Soon"` open-model section!) instead of a **proprietary 3-tier, Zero-GPU, grammar-constrained, air-gapped logistics AI engine**.
- It **completely omits Driver Hiring** — one of the strongest organic acquisition wedges for both drivers and fleet/supplier accounts.

### 1.2 The 4-Pillar Best-in-Class Story (Unify Across Every Page)

| Pillar | What It Is | Headline Differentiator (The Moat) | Proof / Real Numbers |
| --- | --- | --- | --- |
| **1. ZAFTYS Freight & AI TMS (Best-in-Class OS)** | Managed 3PL / owned fleet + Domestic Road & International EXIM Transport OS | Operator-built execution + deterministic enterprise Truth Spine (never silent edits, never blended Own vs Network) | `150` UI screens · `322` fail-closed RBAC APIs · `82` Postgres tables (`FORCE RLS`) · `7` zero-login portals · `5` doc kinds × `7` paper sizes · `6` region packs · Pan-India hubs (**Hazira, Haldia, Bellary, Mumbai/JNPT, Mundra**) |
| **2. TranZfort (Always-Free `0%` Supplier & Trucker App)** | Zero-commission Android freight marketplace integrated natively with ZAFTYS TMS | **0.00% commission locked at database level** — 20 free loads/day, 2–30d validity, pinned chat load cards, 1-push **Super Load** bridge from TMS | `0.00%` DB-locked commission · `20` free loads/day · `2–30d` validity · `23` live TMS↔TranZfort bridge APIs · EN/HI + TTS read-aloud |
| **3. Free Driver Hiring Flow (App + TMS)** | Zero-fee driver hiring network connecting truck-less drivers with verified suppliers & fleet owners | **100% free for drivers (no truck / no RC needed)** + **post from either TranZfort App or ZAFTYS TMS** + **1-click `+ Add to TMS Fleet`** | `10s` Driver Card · optional **private DL photo** (`5-min` signed URL) · `< 45s` post form · zero public employer phone · `250 km` nearby fallback · `Report Job` auto-pause at `3` reports |
| **4. NAN-C (`Neural Agentic Network for Cargo`)** | Proprietary 3-tier domain-native logistics AI engine (`NAN-C Cloud` · `NAN-C Core (On-Prem)` · `NAN-C Edge (Mobile)`) | **Deterministic Core First, AI Second ("No LLM Math")** — Zero-GPU `< 1 GB` / `4–32 GB`, 100% schema-valid JSON tool calling, air-gapped sovereignty, `< 1s` kill-switch | `46` live AI tools · `0`-credit fast paths · `Undo` last action · `5` Copilot Playbooks · `5` AI providers + BYOK Vision OCR · `Schema-Validation PoV` + Continuous Constraint-Tuning SLA |

### 1.3 Buyer Persona Messaging Matrix (5 Target Buyers)

| Buyer Persona | Core Pain | Winning Copy Hook | Primary Landing & CTA |
| --- | --- | --- | --- |
| **Industrial Shipper / Plant Dispatch Head** | Placement shortfalls, gate detention, messy WhatsApp tracking, blended broker fleets | *"One desk across Hazira, Haldia, Bellary, Mumbai & Mundra — owned fleet first, labeled network overflow, zero-login tracking & QR yard gates."* | `/logistics`, `/logistics/corridors/*`, `/zaftys-tms` → Inline Lane Quote / Book Demo |
| **SME Transporter / Fleet Owner (5–100 Trucks)** | 15-field form typing, bilty billing delays, Tally double-entry, driver shortage, broker cuts | *"Type one message. Issue 3-copy LRs. Keep accounting in Tally. Hire drivers & book return loads at 0% commission."* | `/zaftys-tms`, `/documents`, `/network/tranzfort`, `/free-tools` → Activate Free TMS / Download TranZfort |
| **Enterprise 3PL / CFO / IT & Security Lead** | Cloud AI token bills, data egress risk, rogue AI edits, audit gaps, per-seat/per-container SaaS traps | *"Air-gapped `NAN-C Core` with 100% valid JSON payloads, immutable double-entry ledger, `FORCE RLS`, and a `< 1s` kill-switch."* | `/nan-c`, `/pricing`, `/zaftys-tms/apis` → **Book a Schema-Validation PoV** |
| **Global EXIM Shipper / Forwarder** | Demurrage bleed, messy MBL/HBL/MAWB PDFs, punitive per-container visibility aggregator fees | *"Unified Parent Shipment → Multi-Leg Graph. Parse trade docs locally. Connect your own DCSA 3.0 & ONE Record carrier keys at $0 markup."* | `/exim-tms`, `/pricing`, `/free-tools` → Activate EXIM TMS / Try Global Tools |
| **Independent Trucker & Commercial Driver** | Layered broker commissions, empty return trips, fake driver jobs, truck-KYC blocking job seekers | *"No truck? Still earn. Browse verified driving jobs free with a 10-second Driver Card — or book direct return loads at 0% commission."* | `/network/tranzfort`, `/use-cases/return-load-truckers` → Download TranZfort Free |

### 1.4 Locked Rules & Honesty Guardrails (NEVER Violate)
1. **Exact Brand Names:** **`ZAFTYS`** (bare brand), **`ZAFTYS Logistics Solutions Pvt Ltd`** (legal disclosures only), **`NAN-C` (`Neural Agentic Network for Cargo`)** — NEVER `"Nancy"`, NEVER `"Nural"`.
2. **Proprietary 3-Tier `NAN-C` Naming (No Internal Plumbing):** Use **`NAN-C Cloud`** · **`NAN-C Core (On-Prem)`** · **`NAN-C Edge (Mobile)`**. Do **not** publish open-source base-model names, `GGUF`/`ONNX`/`QLoRA`/`NDK` internals, or raw DB table names on public marketing pages.
3. **Verified Numbers Only:** `150` UI screens · `322` RBAC APIs · `82` Postgres tables (`FORCE RLS`) · `46` AI tools · `6` RBAC roles · `6` region packs · `7` zero-login portals · `5` doc kinds × `7` paper sizes · `5` Copilot Playbooks · `0.00%` DB-locked commission.
4. **Geolocation Separation:** Keep `Old Town, Badnera, Amravati 444701, Maharashtra, India` strictly in entity disclosures, legal/GST notices, headquarters block, and statutory footer. Lead commercial headlines/copy with **Hazira, Haldia, Bellary (Ballari), Mumbai (Bhiwandi/Taloja/JNPT), and Mundra Port** + Pan-India & Global EXIM.
5. **Preserve Canonical URLs:** Market Reports stays at **`/reports`** (NEVER `/market-reports`). Free Tools stays at **`/free-tools`**. Never link to unbuilt `docs.zaftys.com`.
6. **Honest Live vs. Staged Labeling:**
   - **Driver Hiring:** TMS web desk (`app.zaftys.com/network/jobs`) & prod DB are **live today**; TranZfort Android app Driver Hiring screens are staged for **`v2.2.0+37`** (current Play Store build: `2.1.0+36`) — label mobile in-app hiring honestly until rolled out to 100%.
   - **Desktop App:** **Windows Tauri v2** is verified live (with external Chrome/Edge Google OAuth + Tally loopback bridge); macOS is not built yet, and Layer 2 auto-updater signing keys are pending (keep public `.exe` download CTA deferred until signed).
   - **Agentic Tasks/Workflows:** Do not advertise durable scheduled autonomous runners (`/agent/tasks`, `/agent/workflows`) yet.
   - **Control Tower Inbox:** Do not claim live weighbridge variance, detention dwell clocks, or 3-way invoice disputes are already inside `/network` Action Inbox until wired.
   - **`NAN-C Cloud` Pay-Per-I/O Developer API:** Label *"Early Access / Custom"* until self-serve metering & billing ship.
7. **Rejected False Claims (From Gemini Chat — Do NOT Touch):** `haldia-surat-mumbai` title is already clean; `mumbai-hazira-delhi-ncr` & `haldia-surat-mumbai` H1s have no trailing hyphens; `/logistics/corridors/mundra-port-exim` already exists and passes `verify:seo`.

### 1.5 Pre-Work Decision Gate (Confirm Before Phase 3/4 Copy Edits)
- [x] **D-01 (Pricing Sync):** Locked to **USD-only** (`$0 Solo` · `$79 Domestic Team` · `$179 EXIM Team` · `$399 / $649 Enterprise` + custom `NAN-C Core` On-Premise Node License) — zero INR in pricing.
- [ ] **D-02 (`NAN-C Edge` Play Store Status):** Confirm whether on-device `NAN-C Edge (Mobile)` is already live in Play Store `2.1.0+36` or rolling out in `2.2.0` so `/network/tranzfort` copy stays 100% honest.
- [ ] **D-03 (E-E-A-T Named Author/Reviewer):** Choose named author/reviewer (Name, Role, Bio) for compliance/tax/regulatory blog posts and JSON-LD `Person` schema.
- [ ] **D-04 (Corridor Indicative Rate Policy):** Confirm whether to show verified indicative `₹/MT` & per-truck rate bands on corridor pages (with timestamped disclaimer) or keep rate bands inside the calculator/quote flow.

---

## PART 1B — SEO, KEYWORD ARCHITECTURE, META REWRITES & GEO (GENERATIVE ENGINE OPTIMIZATION)

> **Core Objective:** Not just prettier copy—maximize **Google Search rankings + CTR** AND **AI Answer Engine citations** (Google AI Overviews, ChatGPT Search, Perplexity, Claude, Gemini) across all 4 ZAFTYS pillars.

### 1B.1 Master Keyword-to-Page Mapping (Anti-Cannibalization Lock)
*Rule: Every high-intent keyword cluster maps to **ONE canonical commercial owner** so pages reinforce instead of competing against each other.*

| Cluster | High-Intent Target Queries (Google + AI Search) | Canonical Winner URL | Supporting Pages / Funnel |
| --- | --- | --- | --- |
| **K1 · Best-in-Class AI TMS (Domestic + Global)** | `ai transport management system`, `free tms software india`, `transport management software price`, `tms with tally integration`, `yard management system qr gate pass`, `3 way freight audit software`, `tyre cpk tracking software`, `zero login shipment tracking portal`, `immutable freight ledger tms` | `/zaftys-tms` | `/zaftys-tms/fleet-management`, `/zaftys-tms/tracking`, `/zaftys-tms/apis`, `/pricing`, `/use-cases/*`, `/alternatives/tms-software-india` |
| **K2 · Proprietary & Air-Gapped Logistics AI (`NAN-C`)** | `air gapped supply chain ai`, `on premise ai for logistics`, `zero gpu local ai tms`, `deterministic logistics ai`, `grammar constrained tool calling tms`, `private freight invoice ocr without cloud`, `local ai bilty ocr`, `byok logistics ai`, `offline ai for transport companies` | `/nan-c` | `/pricing` (On-Prem PoV), `/documents` (OCR), `/blog/offline-local-ai-indian-logistics-bilty-ocr-rate-privacy-nan-c` |
| **K3 · TranZfort `0%` Load Board** | `0 commission load board india`, `free truck load app india`, `return load khali gaadi app`, `direct factory load app without broker`, `blackbuck vahak alternative 0 commission`, `free load posting app for transporters` | `/network/tranzfort` | `/compare/tranzfort-vs-blackbuck-vahak`, `/network`, `/use-cases/return-load-truckers`, `/blog/return-load-corridors-india-khali-gaadi-backhaul-guide` |
| **K4 · Free Commercial Driver Hiring (NET-NEW BLUE OCEAN!)** | `truck driver job app india`, `hire truck driver india`, `heavy vehicle driver jobs india`, `hmv driver vacancy`, `trailer driver jobs india`, `12 wheeler 14 wheeler driver jobs`, `free driver job posting for transporters`, `container driver vacancy mumbai hazira pune`, `driver naukri app free` | `/network/tranzfort#driver-hiring` *(+ future dedicated `/network/driver-hiring` leaf)* | `/zaftys-tms` (`/network/jobs` desk), `/careers` (driver redirect card), `/use-cases/sme-transporters`, `/fleet` |
| **K5 · Global EXIM Multimodal TMS** | `exim tms software`, `ocean air rail tms`, `byoc dcsa 3.0 ocean tracking`, `iata one record air tms`, `3d container load optimization tms`, `demurrage detention tracking software`, `free global trade data mirror hts taric` | `/exim-tms` | `/pricing`, `/free-tools/cbm-dim-weight-calculator`, `/free-tools/landed-cost-lcl-fcl-calculator`, `/free-tools/container-pallet-load-calculator`, 14 global `en_US` blogs |
| **K6 · Bilty / LR / Trade Docs Print Studio** | `bilty software india`, `lorry receipt print software`, `3 copy bilty printing software`, `thermal 80mm bilty printer software`, `dot matrix lr software`, `transport software with gst rcm and tds 194c`, `offline bilty software` | `/documents` | `/free-tools/lr-bilty-generator`, `/free-tools/commercial-invoice-generator`, `/free-tools/packing-list-generator`, `/use-cases/bilty-billing-operations` |
| **K7 · Pan-India 3PL & Priority Hub Corridors** | `3pl logistics company india`, `contract logistics yms india`, `hazira to nagpur steel freight`, `haldia to surat mumbai chemical transport`, `bellary to mumbai steel coil trailer`, `mundra port container trailer`, `jnpt nhava sheva container haulage`, `scope 3 logistics carbon reporting` | `/logistics`, `/logistics/contract-logistics`, `/logistics/corridors`, 10 `/logistics/corridors/*` leaves | `/industries/*` (8 verticals), `/fleet`, `/contact` |
| **K8 · Bottom-of-Funnel Comparisons** | `shipsy alternative`, `superprocure alternative`, `tms software alternatives india`, `tally vs transport bilty software`, `tranzfort vs blackbuck vahak`, `flat fee tms vs per truck saas` | `/alternatives/tms-software-india` + 4 `/compare/*` pages | `/pricing`, `/blog/tms-software-pricing-india-2026-3-year-tco-comparison`, `/blog/excel-tally-transport-management-vs-free-ai-tms` |
| **K9 · Existing Proven GSC Winners (PROTECT — No URL/Title Churn!)** | `morth odc`, `32ft sxl mxl dimensions`, `steel coil transport`, `diesel escalation formula`, `freight negative adjustment`, `gta rcm gst`, `axle load gvw limit`, `chemical hazchem peso` | Existing ranking blogs + `/free-tools/*` | Fix 76 `/tools/*` 301 links, add `QuickAnswerCard` & `#about-this-guide`, optimize image weights—keep winning titles stable during stabilization window |

### 1B.2 Exact SEO `<title>` & `<meta description>` Upgrade Table (`src/lib/page-seo.ts`)
*Every title strictly `≤ 60 chars`, single `ZAFTYS`, ends with `| ZAFTYS` (Home starts with `ZAFTYS |`); every description strictly `≤ 155 chars` to pass `npm run verify:seo`.*

| Route (`pageSeo` key) | Proposed SEO `<title>` (`≤ 60 chars`) | Proposed `<meta description>` (`≤ 155 chars`) | What It Fixes |
| --- | --- | --- | --- |
| `/` (`home`) | `ZAFTYS \| 3PL Freight, AI TMS, 0% TranZfort & NAN-C AI` *(53)* | `Pan-India 3PL & owned fleet, 150-screen Domestic & EXIM AI TMS, 0% TranZfort loads & free driver hiring, and air-gapped NAN-C AI. Start $0 Solo today.` *(150)* | Unifies all 4 pillars + adds Driver Hiring & air-gapped NAN-C |
| `/zaftys-tms` (`technology`) | `AI TMS Software: Dispatch, Bilty, YMS & EXIM \| ZAFTYS` *(53)* | `150-screen Transport OS for Domestic Road & EXIM: Print Studio, SHA-256 rate freeze, immutable GST/TDS ledger, YMS QR gate, Tally sync & 46 NAN-C tools.` *(152)* | Drops India-only title mismatch; packs high-intent YMS/Tally/EXIM terms |
| `/nan-c` (`nanC`) | `NAN-C: Zero-GPU Air-Gapped Logistics AI Engine \| ZAFTYS` *(55)* | `Proprietary 3-tier logistics AI (Cloud, Core On-Prem, Edge Mobile). 100% valid JSON, No LLM Math, 46 tools, <1s kill-switch & Schema-Validation PoV.` *(148)* | Captures enterprise on-prem/air-gapped AI & GEO queries |
| `/network/tranzfort` (`network`) | `TranZfort: 0% Load Board & Free Driver Hiring \| ZAFTYS` *(54)* | `Free India load board & driver hiring app: 0% commission, 20 free loads/day, 10s Driver Card (no truck needed), private DL check & 1-push TMS bridge.` *(149)* | Unlocks massive Driver Hiring search cluster |
| `/documents` (`documents`) | `LR Bilty & Trade Docs Print Studio (5 Types) \| ZAFTYS` *(53)* | `Print 3-copy LR, Bilty, Broker Slip, Memo, Challan & EXIM docs across 7 paper sizes (A4, A5, 80mm thermal, dot-matrix) with GST/TDS & offline leasing.` *(150)* | Adds exact 5 doc kinds + 7 paper sizes (dot-matrix/thermal queries) |
| `/exim-tms` (`eximTms`) | `EXIM AI TMS: Ocean, Air, BYOC DCSA & 3D Load \| ZAFTYS` *(53)* | `Multi-leg Ocean, Air & Rail EXIM TMS: BYOC DCSA v3.0 & IATA ONE Record ($0 markup), demurrage clocks, 3D container load, HS/sanctions AI & local docs.` *(150)* | Sharpens BYOC, demurrage & HS/sanctions search intent |
| `/pricing` (`pricing`) | `TMS & NAN-C Pricing: $0 Solo, Team & On-Prem \| ZAFTYS` *(53)* | `Transparent flat-fee TMS pricing with 0% commission: $0 Solo forever, flat 5-seat Domestic & EXIM Teams, plus Air-Gapped NAN-C Core On-Premise PoV.` *(147)* | Surfaces On-Premise `NAN-C Core` & PoV in SERP snippet *(sync w/ D-01)* |
| `/logistics` (`logistics`) | `Pan-India 3PL, Contract Logistics & Heavy FTL \| ZAFTYS` *(54)* | `Owned fleet & labeled network across Hazira, Haldia, Bellary, Mumbai/JNPT & Mundra. SLA contract freight, QR YMS gates, 3-way audit & Scope 1-3 ESG.` *(148)* | Leads with 5 core revenue hubs + YMS/ESG |
| `/logistics/corridors` (`corridors`) | `India FTL Corridors: Hazira, Bellary & Mundra \| ZAFTYS` *(54)* | `Pan-India owned-truck & port corridors across Hazira, Haldia, Bellary, Mumbai/JNPT, Mundra, Nagpur & NCR. Direct lane quotes with zero-login tracking.` *(150)* | Adds missing Bellary & Haldia hubs; removes Amravati lock-in |
| `/contact` (`contact`) | `Contact: Freight Quote, TMS Demo & NAN-C PoV \| ZAFTYS` *(53)* | `Request Pan-India FTL quotes (Hazira, Haldia, Bellary, Mumbai, Mundra), activate ZAFTYS TMS, or book an air-gapped NAN-C Schema-Validation PoV.` *(143)* | Replaces `"Amravati desk"` snippet with Pan-India + PoV |
| `/about` (`about`) | `About Us \| Pan-India Freight OS & NAN-C AI \| ZAFTYS` *(51)* | `ZAFTYS Logistics Solutions Pvt Ltd: Pan-India 3PL fleet, 150-screen AI TMS, 0% TranZfort load & driver hiring network, and proprietary NAN-C AI.` *(142)* | Decouples Amravati from meta; strengthens brand entity summary |
| `/careers` (`careers`) | `Careers: Ops, Tech & Free Truck Driver Jobs \| ZAFTYS` *(52)* | `Join ZAFTYS in logistics operations, dispatch & AI engineering—or apply free for verified commercial truck driver jobs on TranZfort (no truck needed).` *(150)* | Captures driver job searchers landing on Careers |
| `/blog` (`blog`) | `Logistics Blog: India FTL, EXIM, GST & AI TMS \| ZAFTYS` *(54)* | `57 deep-research logistics guides: India FTL, GST RCM, TDS 194C/393, axle GVW, ODC, EXIM Incoterms, LCL/FCL, demurrage, container specs & local AI TMS.` *(151)* | Covers both India FTL AND the 14 Global EXIM blogs accurately |
| `/login/activate` (`loginActivate`) | `Activate Workspace Credentials \| TMS \| ZAFTYS` *(45)* | `Contact the ZAFTYS Onboarding Desk on WhatsApp or info@zaftys.com to activate your ZAFTYS TMS company admin or team seat credentials.` *(133)* | **BUG FIX:** Removes duplicate `ZAFTYS` (`\| ZAFTYS TMS \| ZAFTYS`) |
| `/services` (`services`) | `FTL Logistics Services India \| 3PL & Contract \| ZAFTYS` *(54)* | `Asset-backed 3PL, contract logistics, dedicated fleet, industrial freight & container transport across India's major corridors.` *(125)* | **BUG FIX:** Removes internal text `"Legacy /services URL redirects..."` |

### 1B.3 Generative Engine Optimization (GEO) Blueprint — Getting Cited by AI Search
AI answer engines (Google AI Overviews, ChatGPT Search, Perplexity, Claude, Gemini) cite sites that are **machine-discoverable, entity-verified, fact-dense, and structurally extractable**. Currently `zaftys.com` is missing key GEO infrastructure:

1. **Create `public/llms.txt` & `public/llms-full.txt` (+ `.htaccess` Allowlist):**
   - Serve `https://zaftys.com/llms.txt` as clean UTF-8 Markdown (`Content-Type: text/plain; charset=utf-8` in `public/.htaccess`, bypassed before SPA rewrite).
   - Include:
     - **Canonical Brand Summary:** Who ZAFTYS (`ZAFTYS Logistics Solutions Pvt Ltd`) is, all 4 pillars, exact verified metrics (`150` screens, `322` RBAC APIs, `82` tables `FORCE RLS`, `46` AI tools, `0.00%` DB-locked TranZfort commission, Driver Hiring free for drivers, proprietary 3-tier `NAN-C Cloud / Core / Edge`).
     - **Curated Link Index:** Core Products (`/zaftys-tms`, `/nan-c`, `/exim-tms`, `/documents`, `/pricing`, `/network/tranzfort`), Pan-India Freight & Corridors (`/logistics`, `/logistics/corridors`, 10 corridors), Comparisons (5 pages), Free Tools (24 tools), Institutional Reports (2 reports), and Top Deep-Research Guides.
   - `public/llms-full.txt`: Expanded factual specification sheet (pricing tiers, 46-tool categories, 3-tier `NAN-C` matrix, Driver Hiring flow, Print Studio 5×7 matrix, GST/TDS compliance specs) so AI agents retrieve exact verified facts instead of hallucinating outdated info!
2. **Upgrade `public/robots.txt` for AI Citation & Sitemap Index:**
   - Point to `Sitemap: https://zaftys.com/sitemap_index.xml` (and keep `Sitemap: https://zaftys.com/sitemap.xml`).
   - Add explicit `Allow: /` rules for AI search/citation crawlers (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `Claude-User`, `Google-Extended`, `Applebot-Extended`) while preserving `Disallow: /login`, `Disallow: /api/`, `Disallow: /reports/*/read`.
3. **Entity Graph & JSON-LD Richness (`src/lib/schema.ts`):**
   - Move & expand `knowsAbout` onto `organizationSchema` (`@id: https://zaftys.com/#organization`) covering all 4 pillars (TMS, `NAN-C`, TranZfort, Driver Hiring, EXIM BYOC, YMS, GST `996511`, TDS `194C`, Pan-India FTL hubs).
   - Reorder `gbpServiceCities` in `src/lib/corridors-data.ts` so **Mumbai, Hazira, Haldia, Bellary (Ballari), Mundra, JNPT / Nhava Sheva, Pune, Nagpur, Delhi NCR** lead ahead of `Amravati` (still included as HQ).
   - Upgrade `tranzfortSoftwareApplicationSchema` (`@type: "MobileApplication"`, `operatingSystem: "Android"`, Play Store `downloadUrl`, `$0` Offer) to explicitly list **0% commission loads, 20 free loads/day, Free Driver Hiring (no truck needed), 10s Driver Card, private DL verification, and `NAN-C Edge`**.
   - Upgrade `softwareApplicationSchema` (TMS) & `nanCSoftwareSchema` with exact verifiable counts (`150 screens`, `322 APIs`, `46 AI tools`, `5 Copilot Playbooks`, `7 zero-login portals`, `3-tier NAN-C Cloud / Core / Edge`).
   - Add **`FAQPage` JSON-LD** to **`/network/tranzfort`** (6–8 FAQs covering loads + Driver Hiring + privacy), **all 10 `/logistics/corridors/*` leaves** (4–5 lane FAQs each), and expand `/zaftys-tms` (8 FAQs) & `/nan-c` (8 FAQs).
   - Add **`Person` Author/Reviewer JSON-LD** (`D-03`) + fix dynamic `inLanguage` (`en-IN` vs `en-US`) in `blogPostingSchema`.
4. **GEO Answer-First Writing Rules (Apply Across Every Core Page Rewrite):**
   - **Rule G-01 (Quotable 45–60 Word Answer Blocks):** Directly under primary definition/question H2s (`What is NAN-C?`, `How does TranZfort Driver Hiring work?`, `How does ZAFTYS TMS handle GST, TDS & Tally?`, `What is a Schema-Validation PoV?`), write a crisp, neutral, self-contained 45–60 word paragraph with hard numbers—formatted for direct AI Overview & Perplexity extraction.
   - **Rule G-02 (Semantic HTML Tables Over Image Text):** Put every tier matrix, comparison table, 5×7 Print Studio matrix, 4-tier governance grid, and corridor spec table in real semantic `<table>` markup (`<thead>`, `<th scope="col">`, `<tbody>`).
   - **Rule G-03 (Fact Density Over Adjectives):** Replace generic marketing adjectives (`"powerful, seamless, smart"`) with verifiable numbers (`"< 1 GB RAM"`, `"sub-200ms tool calls"`, `"150 screens"`, `"322 fail-closed APIs"`, `"±2% weighbridge tolerance"`, `"5-min signed DL URL"`, `"0.00% DB-locked commission"`).
   - **Rule G-04 (Honest Trade-Offs):** Preserve *"Choose ZAFTYS when..."* vs *"Choose Alternatives when..."* on comparison pages—LLMs strongly favor balanced, non-hype sources when generating software recommendations.
   - **Rule G-05 (Clean Entity Anchoring):** Always spell out **`NAN-C (Neural Agentic Network for Cargo)`** and **`TranZfort by ZAFTYS`** in the first paragraph of each relevant page so entity extraction never splits brand equity.

### 1B.4 Ready-to-Ship Best-in-Class Marketing Copy & GEO Answer Blocks

> Use these locked high-converting copy blocks directly when executing Phases 3–4 (after confirming `D-01` & `D-02`).

#### A. Homepage (`/`) — Hero + Proof Strip
- **Eyebrow:** `Pan-India Industrial 3PL · Global AI TMS · 0% TranZfort & Driver Hiring · NAN-C AI`
- **H1:** `Real Freight. Best-in-Class AI TMS. Zero Commissions.`
- **Subhead:** `ZAFTYS moves heavy industrial freight across Hazira, Haldia, Bellary, Mumbai, and Mundra—on the exact same 150-screen AI Transport OS, 0%-commission TranZfort load & driver hiring network, and air-gapped NAN-C AI engine you can deploy for your own fleet.`
- **Proof Strip:** `150 Operational Screens · 322 RBAC APIs · 82 Postgres Tables (FORCE RLS) · 46 Live AI Tools · 7 Zero-Login Portals · 0.00% DB-Locked Commission`

#### B. `/nan-c` — Hero + GEO Direct-Answer Block
- **Eyebrow:** `NAN-C · Neural Agentic Network for Cargo`
- **H1:** `Zero-GPU Logistics AI. 100% Valid Payloads. Zero Data Egress.`
- **Subhead:** `NAN-C is a proprietary 3-tier AI engine engineered exclusively for supply chain tool-calling, document parsing, and deterministic freight execution—running from budget 4 GB Android phones to air-gapped enterprise servers.`
- **GEO Direct-Answer Block (`H2: What is NAN-C (Neural Agentic Network for Cargo)?`):**
  > `NAN-C (Neural Agentic Network for Cargo) is ZAFTYS's proprietary 3-tier logistics AI engine—comprising NAN-C Cloud, NAN-C Core (On-Prem), and NAN-C Edge (Mobile). Built on a Deterministic Core First doctrine ("No LLM Math"), NAN-C uses grammar-constrained JSON decoding to execute 46 operational TMS tools in under 200ms without guessing totals, leaking rate cards to external clouds, or burning unpredictable per-token bills.`
- **Enterprise PoV Callout (`H2: Book a Schema-Validation PoV—Not a Chatbot Demo`):**
  > `Run NAN-C Core locally against your own anonymized LRs, GST invoices, Bills of Lading, and ERP/WMS schemas. Verify 100% schema-valid JSON output, sub-200ms tool invocation, and zero outbound network traffic before signing an annual node license.`

#### C. `/zaftys-tms` — Hero + GEO Direct-Answer Block
- **Eyebrow:** `ZAFTYS-TMS & ZAFTYS-OS · Domestic Road & Global EXIM`
- **H1:** `The 150-Screen AI Transport OS Built on an Immutable Truth Spine.`
- **Subhead:** `Run domestic FTL/PTL dispatch, multi-leg Ocean/Air/Rail EXIM, 3-copy LR/Bilty Print Studio, QR yard gates (YMS), tyre CPK, Tally-ready GST/TDS accounting, and 0%-commission TranZfort overflow + driver hiring—all from one keyboard-first workspace.`
- **GEO Direct-Answer Block (`H2: What makes ZAFTYS-TMS different from legacy transport software?`):**
  > `ZAFTYS-TMS combines 150 live operational screens and 322 fail-closed RBAC APIs with a database-enforced Truth Spine: SHA-256 rate snapshots freeze automatically on dispatch, Postgres triggers block silent edits on the double-entry Khata ledger, 5 pre-flight guards verify vehicle docs, driver DL, margin, e-Way Bill, and payload before departure, and 7 zero-login portals eliminate WhatsApp tracking chaos.`

#### D. `/network/tranzfort` — Hero + Driver Hiring GEO Direct-Answer Block
- **Eyebrow:** `TranZfort by ZAFTYS · 0.00% Commission Marketplace & Driver Hiring`
- **H1:** `0% Commission Truck Loads & Free Commercial Driver Hiring.`
- **Subhead:** `Post 20 commercial loads a day free (2–30 day validity), book direct return trips with zero broker cuts, and hire verified drivers from ZAFTYS TMS or the TranZfort Android app—with 100% free signup for drivers, no truck required.`
- **GEO Direct-Answer Block (`H2: How does free truck driver hiring work on TranZfort?`):**
  > `Commercial drivers in India sign up 100% free on TranZfort with no truck or RC verification required, create a 10-second Driver Card (city, experience, truck class, HMV status, and optional private Driving Licence photo), and apply in one tap. Verified suppliers and fleet owners post vacancies in under 45 seconds from ZAFTYS TMS (live today) or the TranZfort app (rolling out in v2.2), inspect DL expiry via 5-minute private signed links, call directly, and onboard hired drivers to their TMS fleet in one click.`

#### E. `/documents` — Hero + GEO Direct-Answer Block
- **Eyebrow:** `ZAFTYS Print Studio · 5 Document Kinds × 7 Paper Sizes`
- **H1:** `A4, Thermal & Dot-Matrix LR/Bilty Software Tied Directly to Billing.`
- **GEO Direct-Answer Block (`H2: What formats and compliance rules does ZAFTYS Print Studio support?`):**
  > `ZAFTYS Print Studio generates 5 domestic document kinds (LR, Bilty, Broker Slip, Memo, Challan) plus EXIM Commercial Invoices and Packing Lists across 7 paper sizes—A5 landscape/portrait, A4 portrait, A4 2-up with cut line, US Letter, 80mm thermal, and Dot-Matrix A5—in 1 to 4 labeled copies, with offline doc-series leasing, CGST Rule 54 / SAC 996511 GST math, TDS 194C/194C(6)/206AA logic, and GSTR-1 / Tally exports.`

---

## PART 2 — PAGE-BY-PAGE, SECTION-BY-SECTION MARKETING COPY REPLAN (ALL 151 ROUTES)

---

### Group 01 — Global Shell: Header, Footer & Legal (Site-Wide + 4 Legal Pages)

**Files:** `src/lib/nav-config.ts`, `src/components/Navigation.tsx`, `src/components/Footer.tsx`, `src/lib/legal/{privacy,terms,cookies,notice}-sections.ts`

- **Header Navigation (`src/lib/nav-config.ts`):**
  - Keep clean 4-pillar top menu (`Tech Stack ▾` · `Freight Operations ▾` · `Pricing` · `Resources ▾`) + `Login` (`rel="nofollow"`) + `Book Demo`.
  - Under `Tech Stack ▾`: update label `NAN-C (Free Local AI Agent)` → **`NAN-C (3-Tier Logistics AI)`**; update `TranZfort Marketplace ($0 Free)` → **`TranZfort (0% Loads & Driver Hiring)`**.
- **Global Footer (`src/components/Footer.tsx`):**
  - Replace `"from Amravati, Maharashtra"` in top brand blurb with **Pan-India industrial corridors (Hazira, Haldia, Bellary, Mumbai/JNPT, Mundra) & Global AI TMS** — keep `Old Town, Badnera, Amravati 444701, Maharashtra, India` cleanly inside the **Contact / HQ** column and legal bottom bar.
  - Add `rel="nofollow"` to `/login` link in Footer Platform column.
- **Legal Pages (`/privacy`, `/terms`, `/cookies`, `/legal-notice`):**
  - [ ] **L-01:** Add **Driver Hiring Privacy Clause** in `src/lib/legal/privacy-sections.ts` (private DL photo storage bucket, 5-minute signed URL access, applicant phone shared strictly with verified employers they apply to, zero public employer phone exposure).
  - [ ] **L-02:** Add **`NAN-C` Data Sovereignty Clause** in `privacy-sections.ts` (clarifying zero outbound data egress in local/air-gapped `NAN-C Core` & `NAN-C Edge` modes vs user-configured BYOK/Cloud modes).

---

### Group 02 — Homepage (`/`)

**Files:** `src/pages/Home.tsx`, `src/lib/home-copy.ts`, `src/components/home/*`, `src/components/HomeReportsTeasers.tsx`  
**Current Audit (`blueprint-marketing-website.md`):** 8 `<section>` bands, 5 images, 25 CTAs. Misses Driver Hiring, ZAFTYS-OS Truth Spine scale proof, proprietary 3-tier `NAN-C`, and Schema-Validation PoV; clones 2 Market Reports 6× into marquee.

#### Replanned Section-by-Section Architecture (`/`)
1. **Section 1 — Hero (`HomeHeroSection.tsx`)**
   - *Eyebrow:* `Managed Freight & 3PL · Global AI TMS · 0% TranZfort · NAN-C Logistics AI`
   - *H1:* `Real Freight. Best-in-Class AI TMS. Zero Commissions.`
   - *Subhead:* `Pan-India industrial 3PL and owned fleet across Hazira, Haldia, Bellary, Mumbai & Mundra—running on the same 150-screen AI Transport OS, 0% TranZfort marketplace, and proprietary NAN-C engine you can deploy today.`
   - *CTAs:* Primary: `Activate $0 Solo AI TMS` (WhatsApp / Email) · Secondary: `Request Freight Quote` (`/contact`) · Quick Links: `Explore NAN-C` (`/nan-c`), `TranZfort + Driver Hiring` (`/network/tranzfort`), `24 Free Tools` (`/free-tools`).
2. **Section 2 — Architecture & Credibility Proof Strip (NEW)**
   - Compact dark/silver bar: `150 Operational Screens · 322 RBAC APIs · 82 Postgres Tables (FORCE RLS) · 46 AI Tools · 7 Zero-Login Portals · 0.00% DB-Locked Commission`.
3. **Section 3 — Pillar 1: Managed Freight & Operating Model (`HomeOperatingModelSection.tsx`)**
   - *H2:* `We move industrial freight across India's heaviest hubs.`
   - *3 Cards:* `01 Owned Fleet` (Hazira, Haldia, Bellary, Mumbai/JNPT, Mundra + 7 core states) · `02 Contract Logistics` (SLA, QR YMS, 3-way audit, Scope 1–3 ESG) · `03 Labeled Network Capacity` (never silently mixed with owned fleet).
   - *CTA:* `Request Transportation` + `Explore Corridors →` (`/logistics/corridors`).
4. **Section 4 — Pillar 2: ZAFTYS AI TMS (`HomePlatformSection.tsx`)**
   - *H2:* `One Transport OS for Domestic Road and Global EXIM.`
   - *Copy:* Highlight **Truth Spine** (SHA-256 rate freeze, immutable double-entry ledger, 5-rule dispatch preflight), **Print Studio** (5 doc kinds × 7 paper sizes), **YMS QR Gates**, **Tally/GST/TDS**, **Multi-Leg EXIM (BYOC DCSA 3.0 & ONE Record)**, and **7 zero-login portals**.
   - *Visual:* Real TMS Command Center + Dispatch Board visual (with explicit `width`/`height`).
   - *CTAs:* `Explore ZAFTYS TMS` (`/zaftys-tms`) · `View Pricing` (`/pricing`).
5. **Section 5 — Pillar 3: Proprietary 3-Tier `NAN-C` AI Band (NEW Dedicated Band)**
   - *Eyebrow:* `NAN-C · Neural Agentic Network for Cargo`
   - *H2:* `Zero-GPU Logistics AI. Deterministic Math. Zero Data Egress.`
   - *3 Compact Cards:* **`NAN-C Cloud`** (Heavy reasoning & escalation) · **`NAN-C Core (On-Prem)`** (Air-gapped PC/server, Zero-GPU, `< 1s` kill-switch) · **`NAN-C Edge (Mobile)`** (`< 1 GB RAM`, offline Android).
   - *Proof line:* `46 operational tools · 0-credit fast paths · 100% schema-valid JSON · Undo last action.`
   - *CTAs:* `Explore NAN-C` (`/nan-c`) · `Book a Schema-Validation PoV` (`/contact?intent=pov`).
6. **Section 6 — Pillar 4: TranZfort `0%` Marketplace + Free Driver Hiring (`HomeNetworkSection.tsx`)**
   - *H2:* `TranZfort: 0% Commission Loads & Free Driver Hiring.`
   - *2-Column Split:*
     - Left (**Loads & Return Trips**): `20 free loads/day · 2–30d validity · pinned chat load cards · 1-push Super Load bridge from ZAFTYS TMS · 0.00% commission forever.`
     - Right (**Free Driver Hiring**): `100% free signup for drivers (no truck or RC needed) · 10-second Driver Card · optional private DL · verified fleets post from ZAFTYS TMS (live) or TranZfort App (v2.2) & onboard to TMS fleet in 1 click.`
   - *CTAs:* `Explore TranZfort & Hiring` (`/network/tranzfort`) · `Download on Google Play`.
7. **Section 7 — Industries Band (`HomeIndustriesSection.tsx`)**
   - Keep 4 featured cards (Cement, Mining, Steel, Manufacturing) + `All 8 Industries →` (`/industries`). Fix explicit `width`/`height` on all 4 WebP cards.
8. **Section 8 — Tools, Insights & Market Reports (`HomeInsightsSection.tsx` + `HomeReportsTeasers.tsx`)**
   - Keep `24 Free Logistics Tools`, `Logistics Intelligence`, `Market Reports`.
   - **Fix `HomeReportsTeasers.tsx`:** Replace 6× cloned marquee with **2 clean side-by-side cards** until 5+ reports exist.
9. **Section 9 — Final Dual-Door CTA (`HomeFinalCtaSection.tsx`)**
   - *H2:* `Move freight, deploy ZAFTYS TMS, or run a NAN-C Schema PoV.`
   - *CTAs:* `Activate $0 Solo TMS` · `Book a Demo / PoV` (`/contact?intent=demo`) · `Request Freight Quote`.

---

### Group 03 — Core Platform, SaaS, `NAN-C`, Documents, Pricing & Comparisons (20 Pages)

#### 3A. `/nan-c` (`src/pages/NanC.tsx`) — **PRIORITY FLAGSHIP REBUILD**
**Current Gaps:** Only 4 H2s, 3 CTAs; sells generic "free local chat"; includes a confidence-draining `"Open logistics model: Coming Soon"` section with 7 dashed planned items; omits `46` tools, `0`-credit fast paths, `Undo`, `5` playbooks, proprietary 3-tier naming, and Enterprise Licensing/PoV.

- **Section 1 — Hero:**
  - *Eyebrow:* `NAN-C · Neural Agentic Network for Cargo`
  - *H1:* `Zero-GPU Logistics AI. 100% Valid Payloads. Zero Data Egress.`
  - *Subhead:* `A proprietary, domain-native AI engine engineered exclusively for supply chain tool-calling, local document parsing, and deterministic freight execution—running from budget 4 GB Android phones to air-gapped enterprise servers.`
  - *CTAs:* `Book a Schema-Validation PoV` (`/contact?intent=pov`) · `Activate in ZAFTYS TMS ($0 Solo)` (WhatsApp/Email) · `See Pricing & Licensing` (`/pricing`).
  - *Visual:* Desktop + mobile NAN-C agent chat capture (`2026-agent-chat-desktop.webp` + `.webm`).
- **Section 2 — Proof Strip:**
  - `46 Live Operational Tools` · `0-Credit Fast Paths` · `100% Schema-Valid JSON` · `Sub-200ms Local Tool Calls` · `24h Undo + < 1s Kill-Switch` · `Air-Gapped Sovereignty`.
- **Section 3 — Proprietary 3-Tier `NAN-C` Architecture Table (Large → Small):**
  - **Tier 1: `NAN-C Cloud`** (Hosted GPU / Secure API — heavy multimodal reasoning, macro anomaly analysis, handwritten/degraded doc escalation — Metered pay-per-I/O [Early Access], per-action API, or BYOK).
  - **Tier 2: `NAN-C Core (On-Prem)`** (Office PCs, laptops, air-gapped branch servers, `4–32 GB RAM`, zero-GPU option — full TMS copilot, batch doc parsing, rate-card logic, 3-way freight audits, Tally/ERP exports — Annual On-Premise Node License + Onboarding + Continuous Constraint-Tuning SLA).
  - **Tier 3: `NAN-C Edge (Mobile)`** (4 GB+ Android smartphones & ultra-edge, `< 1 GB RAM` — offline-first TranZfort load/bid/trip prompts & sub-200ms local tool calls — 100% Free inside TranZfort at `0%` commission; honest rollout label per `D-02`).
- **Section 4 — 3-Stage "No LLM Math" Pipeline (Visual Diagram + Cards):**
  - **Doctrine:** *Deterministic Core First, Autonomous Intelligence Second.*
  - `Stage A: Local OCR & Layout` (extracts text, tables, bounding boxes from PDFs, scans & WhatsApp slips) → `Stage B: NAN-C Grammar-Constrained Structuring` (token-level JSON Schema decoding; zero malformed JSON or hallucinated params) → `Stage C: Deterministic Validators` (verifies `base_freight + GST == total`, GSTIN checksums, e-Way Bill validity, `±2%` weighbridge variance, STP auto-clear) + **Null Escape Hatch** (unreadable fields return `null` + confidence flag instead of guessing).
- **Section 5 — 5 Named Built-In Copilot Playbooks + 46 Tools Showcase:**
  - Cards for all 5 live playbooks: `Detention Charge Draft`, `Loss-Making Bid Flag`, `TranZfort 0% Overflow Proposal`, `Morning Compliance Brief`, `3-Way Invoice Dispute Draft`.
  - Grouped capability pills across the **46 live tools**: Shipments & Bulk BFS Status · Fleet & Compliance · Print Studio (LR/Bilty/Void) · Trip P&L, Khata & Invoices · TranZfort Bridge (Publish/Approve/Reject) · Maintenance & Vendors · **EXIM Tools** (`Container D&D`, `Sanctions Screening`, `HS Tariff Lookup`, `EXIM Watchdogs`) · **`Undo Last Action`**.
  - Callout: **0-Credit Deterministic Fast Paths** (`kpis`, `exceptions`, `my loads`, `fleet compliance`, `ZFT-YYYY-NNNN` lookup — instant answers, `0` credits burned).
- **Section 6 — 4-Tier Fail-Safe Governance & Multi-Provider BYOK:**
  - Governance Matrix: `Tier 0 (Auto Read & 75% AMBER)` · `Tier 1 (1-Click Ops & ±30m QR)` · `Tier 2 (Finance/Admin Disputes)` · `Tier 3 (Dual Control > ±2% Weighbridge / > 150% Detention / Cancellations + < 1s DB Kill-Switch)`.
  - Supported Providers: `Ollama (Local)`, `OpenRouter`, `OpenAI`, `Google Gemini`, `Hugging Face` + **BYOK Vision OCR** (`OcrReviewDrawer`).
  - Security pills: `Auth → Tenant → RBAC → ABAC` · `PostgreSQL FORCE RLS` · Immutable `tsm_agent_runs` audit log.
- **Section 7 — Dual-Rail Enterprise Licensing & Schema-Validation PoV:**
  - **Rail A — On-Premise Enterprise Licensing:** Annual Site/Node License + One-Time Onboarding & Integration + **Continuous Constraint-Tuning SLA** (hot-swappable schema/domain artifacts, 100% regression gate, instant rollback).
  - **Rail B — ZAFTYS TMS Bundling & Cloud/BYOK:** Included inside ZAFTYS TMS plans + BYOK at `$0` markup + Metered Cloud API *(Early Access)*.
  - **Featured Conversion Box — `Book a Schema-Validation PoV`:** Run an automated local benchmark against your own anonymized LRs, invoices, and API schemas—proving 100% JSON validity and sub-200ms speed with zero outbound network traffic.
- **Section 8 — Collapsible "Technical Specs" Accordion** *(keeps top of page executive-clean)* + **Updated NAN-C FAQs** *(remove the old `"Open logistics model: Coming Soon"` section)*.

#### 3B. `/zaftys-tms` (`src/pages/Technology.tsx` & `src/lib/technology-hub-copy.ts`) — **PRIORITY FLAGSHIP REBUILD**
**Current Gaps:** H2 #2 says *"shaped by the Amravati desk"*; only 4 generic modules; hides 80% of live `ZAFTYS-TMS` & `ZAFTYS-OS`.

- **Section 1 — Hero:**
  - *Badge:* `ZAFTYS-TMS & ZAFTYS-OS · Domestic Road & Global EXIM`
  - *H1:* `Best-in-Class AI Transport OS. 150 Screens. Zero Commissions.`
  - *Lead:* `Dispatch domestic FTL/PTL, run multi-leg Ocean/Air/Rail EXIM, enforce immutable financial controls, print 3-copy LRs, manage yards & tyres, hire drivers, and run NAN-C AI locally—on one unified operating system.`
  - *CTAs:* `Activate $0 Solo TMS` · `Book Live Walkthrough` (`/contact?intent=demo`) · `Compare Plans` (`/pricing`).
- **Section 2 — Architecture & Scale Strip:** `150 UI Screens · 322 RBAC APIs · 82 Postgres Tables (FORCE RLS) · 46 AI Tools · 6 Roles · 6 Region Packs (IN/US/UK/EU/GCC/Global)`.
- **Section 3 — One-Push TranZfort Bridge + Driver Hiring Banner:**
  - Push open indents to `0.00%` DB-locked TranZfort Super Loads **AND** post driver vacancies from `/network/jobs` with **1-click `+ Add to TMS Fleet`**.
- **Section 4 — ZAFTYS-OS Truth Spine Band (NEW — Key Enterprise Differentiator):**
  - *H2:* `Deterministic Truth Spine: Built So Numbers Can Never Drift.`
  - 3 Pillars: **Auto-Frozen SHA-256 Rate Snapshots** (revision history + mandatory edit reasons) · **Immutable Double-Entry Ledger** (Postgres triggers block silent UPDATE/DELETE; reversal journals only) · **5-Rule Dispatch Pre-Flight Check** (Vehicle Docs, Driver DL, Trip Margin, e-Way Bill, Payload Cap + audited admin override).
- **Section 5 — 8 Operational Pillars (Expand from 4 to 8, alternating with real TMS screenshots/WebMs):**
  1. **Command Center, Dispatch & Keyboard Velocity** (`Cmd/Ctrl+K`, `N`, `J/K`, `A`, `P`, `?` + Kanban/Table/Map views)
  2. **Yard (YMS), Hub, Cross-Dock & Reverse Logistics (RTO)** (80mm thermal QR gate-passes, 4-digit Guard PIN kiosk, GRN/WHR piece receiving, returnable assets, 3-stop CVRP solver, 3D LIFO load plan)
  3. **Print Studio & Operational Docs** (5 doc kinds × 7 paper sizes, 3 templates, 4 accents, 1–4 copies, offline doc-series leasing)
  4. **Financial Core: GTA GST, TDS, Trip P&L, Khata & Tally** (`SAC 996511`, GSTR-1 CSV, `§ 194C` / `194C(6)` / `206AA`, 10 ledger kinds, 5 payment modes, formula-safe Tally XML/CSV + Windows loopback bridge)
  5. **Fleet, Tyre CPK & Maintenance** (serialized axle-position tyre tracking, anti-swap audit, retread history, work orders, faults, parts, preventive schedules, compliance alerts)
  6. **TranZfort 0% Marketplace & Driver Hiring Desk** (live Action Inbox for Bids, Bookings, PODs, Driver Jobs + private 5-min DL viewer + `+ Add to TMS Fleet`)
  7. **Global EXIM Multi-Leg & Visibility Tower** (BYOC DCSA v3.0 Ocean & IATA ONE Record Air, demurrage clocks, Journey Replay, 24×7 Dual-Signed Shift Handoff, Cold-Chain GDP / Arrhenius MKT, 11-language Voice CX, Scope 1–3 Carbon/ESG)
  8. **Logistics APIs, Webhooks & Enterprise Security** (322 fail-closed APIs, HMAC-SHA256 webhooks + DLQ replay, Traccar/Fleetbase/Telematics, External MCP Server)
- **Section 6 — 7 Zero-Login Public Portals Strip (NEW):**
  - Visual row showing zero-app-install token portals: `Live Tracking (/track)` · `Driver Trip Link (/driver)` · `Guard PIN Gate Kiosk (/gate)` · `Client Quote (/quote)` · `Carrier RFQ (/rfq)` · `Dispute Portal (/dispute)` · `Client Access (/c)`.
- **Section 7 — Classic ↔ Agentic Workspace + Product Walkthroughs** (`AgentChatMediaPair` + 3 WebM walkthroughs).
- **Section 8 — Deployment Surfaces (`AgenticSurfacesBand.tsx`):**
  - Update honestly: **Cloud Web SaaS** (`app.zaftys.com`) + **Windows Desktop App (Tauri v2 live with Tally loopback bridge & browser OAuth)** + **Mobile PWA (`/m/*`)** + **TranZfort Android App** *(remove premature macOS/auto-updater claims)*.
- **Section 9 — Buyer Personas, Updated FAQs & Final CTA.**

#### 3C. TMS Sub-Pages (`/zaftys-tms/fleet-management`, `/zaftys-tms/tracking`, `/zaftys-tms/apis`)
**Files:** `src/pages/technology/{FleetManagementPage,TrackingVisibilityPage,LogisticsApisPage}.tsx`
- **`/zaftys-tms/fleet-management`:** Add **Tyre CPK & Anti-Swap Lifecycle** (`/fleet/ops`), **Maintenance Work Orders / Faults / Parts / Schedules**, **Fuel per-fill logs & theft monitoring**, **5-Rule Pre-Flight Compliance Gate**, and **1-Click Driver Hiring Onboarding (`+ Add to TMS Fleet`)**.
- **`/zaftys-tms/tracking`:** Add **7 Zero-Login Public Portals** (`/track`, `/driver`, `/gate` kiosk), **Historical Journey Replay** (`/map/replay`), **24×7 Dual-Signed Shift Handoff Cockpit** (`/visibility/handoff`), **Cold-Chain GDP / Arrhenius MKT**, and **11-Language Voice CX Tower** (`/visibility/tower`).
- **`/zaftys-tms/apis`:** Add **322 Fail-Closed RBAC APIs (`unguarded_non_public=0`)**, **82 Postgres Tables with `FORCE RLS`**, **HMAC-SHA256 Inbound/Outbound Webhooks + 5-min Replay Protection + DLQ**, **Tally XML/CSV + Windows Loopback Bridge**, **Traccar / Fleetbase / Telematics**, **DCSA 3.0 & IATA ONE Record BYOC**, and **External MCP Server (`/api/mcp`)**.

#### 3D. `/exim-tms` (`src/pages/EximTms.tsx`)
**Current Gap:** **0 images/videos** inside `<main>`; omits EXIM AI tools, Master Consoles/HBLs, 6 Region Packs, and `NAN-C Core` air-gapped parsing.
- Add **real product visual/architecture diagram** in Hero & Multi-Leg section (fixes 0-image gap).
- Add **4 Live EXIM `NAN-C` AI Tools** (`Container D&D Check`, `Sanctions Screening`, `HS/HTS Tariff Lookup`, `EXIM Watchdogs`).
- Add **Master Consoles & House BLs** (`tsm_master_consoles`, `tsm_console_houses`), **Free Trade Data Mirror** (USITC HTS, UK/EU/CA Tariffs, UN/LOCODE, Sanctions, FX), and **6 Region Packs** (`IN`, `US`, `UK`, `EU`, `GCC`, `Global`).
- Sync pricing cards with `D-01` + add **`Book a Schema-Validation PoV`** link for enterprise forwarders.

#### 3E. `/documents` (`src/pages/Documents.tsx`)
- Add exact **5 Doc Kinds × 7 Paper Sizes** visual matrix:
  - *Doc Kinds:* `LR` · `Bilty` · `Broker Slip` · `Memo` · `Challan` (+ EXIM Commercial Invoice & Packing List)
  - *Paper Sizes:* `A5 Landscape` · `A5 Portrait` · `A4 Portrait` · `A4 2-Up (Cut Line)` · `US Letter` · `80mm Thermal` · `Dot-Matrix A5`
  - *Options:* `3` templates (`Classic`, `Modern`, `Compact`) · `4` color accents · `1–4` labeled copies · **Offline doc-series leasing** (branch counters never stall when Wi-Fi drops).
- Highlight **exact Tax Engine** (`SAC 996511`, integer paise, GSTR-1 Table 4/8 CSV, TDS `§ 194C` / `194C(6)` / `206AA`) + **3-Stage "No LLM Math" `NAN-C` OCR with Null Escape Hatch**.
- Clarify Desktop App copy to **Windows Desktop App** (Tauri v2 live).

#### 3F. `/pricing` (`src/pages/Pricing.tsx`)
**Current Gap:** **0 images/videos**; USD vs live app INR mismatch (`D-01`); missing Enterprise `NAN-C Core` On-Premise Node License & `Schema-Validation PoV`.
- Apply canonical pricing locked in `D-01`.
- Add **Section: Enterprise `NAN-C Core` On-Premise Licensing** (Annual Site/Node License + One-Time Onboarding + **Continuous Constraint-Tuning SLA** + **`Book a Schema-Validation PoV`** button).
- Add **Metered `NAN-C Cloud` & Pay-Per-Action API** callout (*Early Access / Custom*).
- Add **TranZfort Always-Free Card** updated to cover **both `0%` Load Board AND Free Driver Hiring**.
- Add **Visual Comparison / Architecture Graphic** (fixes 0-image gap).

#### 3G. `/use-cases` (Hub + 6 Leaves) (`src/pages/UseCases.tsx` & `src/lib/use-cases-data.ts`)
**Current Gap:** Hub has **0 images**; misses Driver Hiring, Air-Gapped Enterprise 3PL (`NAN-C Core`), and Global EXIM Forwarder workflows.
- Add hero/workflow visual to `/use-cases` hub (fixes 0-image gap).
- Update existing 6 leaves so each links into the **4-Pillar Story**:
  1. `sme-transporters`: highlight `NAN-C Core` zero-typing LR/dispatch + Tally bridge + **Driver Hiring (`/network/jobs` + `+ Add to TMS Fleet`)**.
  2. `bilty-billing-operations`: highlight 5 doc kinds × 7 paper sizes + offline doc leasing + immutable Khata/GST/TDS.
  3. `brokerage-overflow-network`: highlight **0.00% DB-locked TranZfort Super Loads** + SHA-256 rate snapshots.
  4. `industrial-shippers`: highlight **QR YMS Gate Kiosk**, 5-rule dispatch preflight, 7 zero-login portals, Pan-India hubs (Hazira, Haldia, Bellary, Mumbai, Mundra).
  5. `multi-branch-dispatch`: highlight `6` RBAC roles, `FORCE RLS`, branch doc-series prefixes, 24×7 dual-signed shift handoff.
  6. `return-load-truckers`: highlight **TranZfort 0% return loads + Free Driver Hiring (no truck needed for drivers; hire drivers for verified owners)** + `NAN-C Edge`.
- Consider adding 2 new use-case cards on hub linking to `/exim-tms` (**EXIM Forwarders & Importers**) and `/nan-c` (**Air-Gapped Enterprise 3PLs & IT Teams**).

#### 3H. Comparisons & Alternatives (5 Pages — All Currently 0 Images!)
**Files:** `src/pages/ComparePage.tsx`, `src/lib/compare-data.ts`
- Routes: `/alternatives/tms-software-india`, `/compare/tranzfort-vs-blackbuck-vahak`, `/compare/zaftys-vs-shipsy`, `/compare/zaftys-vs-superprocure`, `/compare/zaftys-vs-tally-for-transport`.
- **Add visual comparison diagram / TMS product screenshot** to `ComparePage.tsx` (fixes 5 of the 8 zero-image commercial pages in one component edit!).
- Strengthen feature rows with **real unmatchable moats**:
  - `vs-shipsy` & `vs-superprocure` & `tms-software-india`: add **Proprietary Air-Gapped `NAN-C Core` (Zero-GPU, 46 tools, `< 1s` kill-switch)**, **Immutable SHA-256 Rate Snapshots & Double-Entry Ledger**, **7 Zero-Login Portals**, **0% TranZfort + Driver Hiring**, and **Schema-Validation PoV**.
  - `tranzfort-vs-blackbuck-vahak`: add **Free Driver Hiring (No Truck Needed for Drivers, Private DL, TMS Sync)** + **`NAN-C Edge` Offline Android** + **0.00% DB-Locked Commission**.
  - `zaftys-vs-tally-for-transport`: highlight **Windows Desktop Tally Loopback Bridge + Formula-Safe Tally XML/CSV + GSTR-1 Table 4/8 + Automated TDS `§ 194C/194C(6)/206AA`** ("Keep accounts in Tally, automate operations upstream").
- Add inbound contextual links to `/compare/zaftys-vs-superprocure` (currently only 1 inbound `<main>` link).

#### 3I. `/login` & `/login/activate` (`src/pages/Login.tsx`, `src/pages/LoginActivate.tsx`)
- Keep clean auth chrome; ensure copy accurately notes: **Workspace Admin / Team Seat login**, **Verified TranZfort Supplier SSO**, and clear activation options (WhatsApp / Email / Phone) for `$0` Solo, Team, or Enterprise PoV.

---

### Group 04 — Network & TranZfort Marketplace (4 Pages)

#### 4A. `/network/tranzfort` (`src/pages/Network.tsx`) — **PRIORITY FLAGSHIP REBUILD**
**Current Gaps:** 1 image; zero mention of **Driver Hiring**; repetitive H2 blocks (`Post 20 Loads a Day Free` / `0% Commission` / `Why TranZfort`).

#### Replanned 9-Section Architecture (`/network/tranzfort`)
1. **Section 1 — Hero + 4-Tile KPI Strip:**
   - *H1:* `TranZfort: 0% Commission Loads & Free Driver Hiring for Bharat.`
   - *Subhead:* `Post 20 loads/day free, book direct return trips at 0% commission, and hire verified commercial drivers—powered by offline-ready NAN-C Edge and 1-click ZAFTYS TMS Super Loads.`
   - *CTAs:* `Download TranZfort Free (Google Play)` · `Post a Load or Job from ZAFTYS TMS` (`/login`).
   - *4 KPI Tiles:* `0.00% Commission (DB-Locked)` · `20 Free Loads/Day (2–30d)` · `100% Free Driver Hiring` · `4 GB+ Android Ready (EN/HI)`.
2. **Section 2 — Dedicated Section: Free Driver Hiring Flow (NEW — Major Acquisition Wedge):**
   - *H2:* `Free Driver Hiring: Zero Fees for Drivers. Faster Hiring for Fleets.`
   - *Two-Column Value Breakdown:*
     - **For Drivers (No Truck / No RC Needed):** 100% free signup · Un-gated `/driver-jobs` feed · **10-Second Driver Card** (mobile, city, experience, truck classes, HMV, availability, route) · Optional **private DL upload** (`5-min` signed link, verified employer only) · EN/HI + `🔊` read-aloud · `250 km` nearby fallback · `Applied → Shortlisted → Hired` tracker + `Report Job` scam shield.
     - **For Suppliers & Fleet Owners:** Post in `< 45s` from **ZAFTYS TMS Desktop** (`app.zaftys.com/network/jobs` — **Live Today**) or **TranZfort Mobile App** *(rolling out in v2.2)* · Zero employer phone exposed publicly · Filter by DL expiry pill, HMV & availability · Direct `tel:` call · **1-click `+ Add to TMS Fleet`** onboarding.
   - *4-Step Visual Flow Strip:* `1. Verified Fleet Posts (<45s)` → `2. Driver Applies in 1 Tap (10s Card)` → `3. Employer Screens DL & Calls` → `4. Mark Hired & + Add to TMS Fleet`.
3. **Section 3 — Meet `NAN-C Edge (Mobile)` (Honest Status per `D-02`):**
   - *H2:* `Built for Highway Signal Drops: NAN-C Edge on 4 GB+ Android.`
   - Compact `< 1 GB RAM` local runtime for load posting, lane/rate suggestions, bid guidance, and Hindi/English voice assistance even on weak highway networks.
4. **Section 4 — App Walkthrough Carousel (6 Live Stills + Clear Captions):**
   - Keep existing 6 crisp walkthrough stills (`Post Load`, `Route & Time`, `Find Loads`, `Load Detail`, `Chat + Load Card`, `Book`) — compress `01-trucker-home-find.png` (397 KB → WebP) and add explicit `width`/`height`.
5. **Section 5 — Consolidated 6-Card Value Grid (Replaces Redundant Grids):**
   - `0.00% Commission Forever` · `20 Free Loads/Day (2–30d Validity)` · `100% Free Driver Hiring` · `In-App Chat + Pinned Load Cards` · `1-Push Super Loads from ZAFTYS TMS` · `Verified KYC/RC + Scam Protection`.
6. **Section 6 — 3-Sided Audience Split:**
   - **Shippers & Suppliers** (Super Loads from TMS, direct bids, hire drivers) · **Fleet Owners / Truckers** (0% return loads, hire drivers for own trucks) · **Commercial Drivers** (no truck needed, free verified jobs).
7. **Section 7 — Upgraded Comparison Table:**
   - *Calling 5 Brokers on WhatsApp* vs *TranZfort* across: Commission (`Layered` vs `0.00%`), Driver Hiring (`Word-of-mouth/agents` vs `Free Verified Feed + Private DL`), Stale Posts (`Unverified groups` vs `2–30d Expiry + Report Shield`), TMS Sync (`Manual re-entry` vs `1-Push Super Load & + Add to TMS Fleet`).
8. **Section 8 — Android Hardware Strip + Marketplace Disclaimer:**
   - 4 GB+ Android, EN/HI + TTS read-aloud, zero forced memberships; clear counterparty rate/payment disclaimer.
9. **Section 9 — Final CTA.**

#### 4B. `/network`, `/network/transporter-network`, `/network/truck-capacity`
- **`/network` (`NetworkHub.tsx`):** Add **Driver Hiring** alongside Loads & Verified Partners in the hero/overview cards; link clearly to `/network/tranzfort`, `/network/transporter-network`, and `/network/truck-capacity`.
- **`/network/transporter-network` & `/network/truck-capacity`:** Highlight **Own vs Network permanent labeling** (`source_channel`), **verified KYC/RC**, and **1-push TMS overflow** without silent blending.

---

### Group 05 — Logistics Services, Fleet & Corridors (18 Pages)

**Files:** `src/pages/logistics/{LogisticsHub,LogisticsSolutions,CorridorsHub,CorridorLeaf}.tsx`, `src/pages/Fleet.tsx`, `src/lib/corridors-data.ts`  
**Note:** Verified live `dist/` has **10 corridor leaf pages** (not 7): `bellary-mumbai`, `haldia-surat-mumbai`, `jnpt-nhava-sheva-container`, `mumbai-hazira-delhi-ncr`, `mumbai-kolkata-raipur`, `mundra-port-exim`, `pune-nagpur-chandrapur`, `raipur-durg-nagpur-chandrapur`, `south-india-hyderabad-bengaluru-chennai`, `surat-hazira-nagpur-chandrapur`.

- **`/logistics` (Hub) & `/logistics/3pl-transportation`, `/logistics/container-transportation`, `/logistics/dedicated-fleet`, `/logistics/industrial-freight`:**
  - Decouple Amravati HQ from commercial headlines; lead with **Hazira, Haldia, Bellary, Mumbai/JNPT, and Mundra Port** + Pan-India execution.
  - Connect every service page to the **operating OS behind it** (5-rule dispatch preflight, live `/track` zero-login portal, SHA-256 rate lock, digital ePOD & GST billing).
- **`/logistics/contract-logistics` (Enhanced Enterprise Positioning):**
  - Add 4 explicit operational proof blocks:
    1. **Enterprise SLA Management** (placement OTIF, cascading rules, named desk)
    2. **QR-Driven Yard & Dock Control (YMS)** (80mm thermal QR gate-passes, 4-digit Guard PIN kiosk, detention timers)
    3. **Deterministic Rate Engine & 3-Way Freight Audit** (SHA-256 rate freeze, `±2%` weighbridge audit, immutable double-entry ledger)
    4. **Carbon & ESG Reporting** (Scope 1–3 GLEC / ISO 14083 emissions reporting built into ZAFTYS TMS)
- **`/fleet` (`src/pages/Fleet.tsx`):**
  - Keep Own Fleet vs Verified Partners clarity; add a concise block showing how ZAFTYS runs its own fleet on **ZAFTYS TMS** (Tyre CPK, compliance preflight, preventive maintenance, and verified Driver Hiring via TranZfort).
- **`/logistics/corridors` (Hub) + All 10 Corridor Leaf Pages (`/logistics/corridors/*`):**
  - **Managed Freight First CRO:** Embed a lightweight **inline lane quote form** (pre-filled with Origin, Destination, Truck Class, Cargo Weight → submits to existing `/api/contact.php` with `intent=corridor_quote` + dedicated GA4 event). Demote TranZfort `0%` link to a secondary overflow/footer CTA so managed-freight leads are never cannibalized.
  - **Rich Transactional Lane Specs (All 10 Leaves):** Add verified highway numbers (`NH-48`, `NH-53`, `NH-16`, `NH-44`, etc.), approximate distances (`km`), realistic transit SLA windows, named industrial zones/MIDCs/CFSs/port gates (e.g. Hazira Port/GIDC, Haldia Dock Complex/MSDS chemical rules, Ballari/Toranagallu/Koppal steel belt, Bhiwandi/Taloja/JNPT, Mundra CFS/ICD), axle/payload notes, and **4–5 lane-specific FAQs with `FAQPage` JSON-LD schema**.
  - **Schema Upgrade:** Update `corridorServiceSchema` / `organizationSchema` `areaServed` to prominently structure the 5 priority hubs + Pan-India corridors.
  - **Post-Stabilization Spoke Roadmap (Phase 6+ after GSC review):** Mundra ↔ NCR/ICD Dadri, Mundra ↔ Pune/Mumbai, Mundra ↔ Ludhiana, Haldia bidirectional lanes, Hazira petrochem/steel EXIM, central Mumbai/Bhiwandi/Taloja hub.

---

### Group 06 — Logistics Intelligence (4 Pages)

**Files:** `src/pages/intelligence/{IntelligenceHub,AnalyticsPage,FreightRatesPage,MarketIntelligencePage}.tsx`
- **`/intelligence` (Hub):** Frame clearly as the **decision layer sitting directly on top of ZAFTYS-TMS & `NAN-C`**: `Live Operations Analytics` · `Freight Rate Context (Beta)` · `Institutional Market Intelligence` · `NAN-C AI Engine` (`/nan-c`).
- **`/intelligence/analytics`:** Reference real live TMS modules: **Command Center KPIs**, **Trip P&L & Margin Analytics**, **Executive BI**, **Morning Digest**, **Lane & Driver Scorecards**, and **Scope 1–3 Carbon/ESG Reporting**.
- **`/intelligence/freight-rates`:** Connect directly to **SHA-256 Rate Snapshots**, **Lane Benchmarks (`p50/p90` rates)**, and **3-Way Freight Audit** (keep honest `Beta` label for external standalone access).
- **`/intelligence/market-intelligence`:** Keep honest distinction between institutional reports (`/reports`) and live ops data; ensure clean links to both published reports.

---

### Group 07 — Industries (9 Pages: Hub + 8 Verticals)

**Files:** `src/pages/Industries.tsx`, `src/pages/IndustryDetail.tsx`, `src/lib/industries-data.ts`
- Routes: `/industries`, `/industries/cement`, `/industries/chemicals`, `/industries/coal-mining`, `/industries/container-transport`, `/industries/fmcg`, `/industries/industrial-logistics`, `/industries/manufacturing`, `/industries/steel-metals`.
- **Copy Upgrade across all 8 vertical leaves:** In the *"How we run it"* section, connect physical haulage directly to the **ZAFTYS-TMS + `NAN-C` vertical advantage**:
  - `cement` / `steel-metals` / `coal-mining`: QR Yard Gate (YMS), weighbridge `±2%` OCR audit, axle GVW preflight, plant loading windows.
  - `chemicals`: Tanker compliance docs preflight, MSDS/TREM card vault, e-Way Bill alerts.
  - `container-transport`: JNPT/Mundra trailer ops + EXIM container D&D clocks + BYOC DCSA 3.0 tracking.
  - `fmcg` / `manufacturing` / `industrial-logistics`: Multi-plant OTIF analytics, Cold-Chain GDP/MKT monitoring (where applicable), digital ePOD → 1-click GST invoice.

---

### Group 08 — Company & Conversion (4 Pages)

**Files:** `src/pages/{About,Contact,Partner,Careers}.tsx`
- **`/about`:**
  - Tell the complete **4-Pillar Evolution**: *Real Industrial Fleet → Built ZAFTYS-TMS (150 screens) → Launched 0% TranZfort + Free Driver Hiring → Engineered Proprietary 3-Tier `NAN-C` AI*.
  - Keep Amravati as registered corporate origin/HQ while framing operational reach around **Hazira, Haldia, Bellary, Mumbai/JNPT, Mundra, Pan-India, and Global EXIM**.
  - Add contextual `<main>` link to `/careers` (fixes `/careers` having `0` inbound content links!).
- **`/contact`:**
  - Replace H2 `"Named industrial corridors from the Amravati desk"` → **`"Major Industrial Hubs & Pan-India Corridors"`** (keep Amravati cleanly under the **Headquarters** card).
  - Add **`?intent=pov`** (`Book a NAN-C Schema-Validation PoV`) alongside `?intent=demo` (`Book a ZAFTYS TMS Demo`) and Freight Quote / Partner Enquiry options.
- **`/partner`:**
  - Highlight **3 clear partner paths**: (1) **Attached Fleet / Broker Partner** (managed corridors, labeled network), (2) **Free TranZfort Load Board + Free Driver Hiring** (`0%` commission), (3) **Enterprise / Reseller / ERP Integration Partner** (ZAFTYS TMS & `NAN-C Core`).
- **`/careers`:**
  - Split cleanly into **Corporate, Operations & Engineering Roles at ZAFTYS** AND a clear callout card for **Commercial Truck Drivers** pointing directly to **TranZfort Free Driver Hiring** (`/network/tranzfort#driver-hiring`) so driver job seekers don't dead-end on the corporate careers page!

---

### Group 09 — Resources Hub, Market Reports & Free Tools (30 Pages)

- **`/resources` (`src/pages/Resources.tsx`):**
  - Keep clean 3-widget hub (`24 Free Tools` · `57 Operations Blogs` · `2 Market Reports`) + add a slim bottom banner linking to **`ZAFTYS TMS ($0 Solo)`** and **`NAN-C`**.
- **`/reports` + 2 Report Landing Pages (`/reports/digital-freight-matching-market-2027-2036`, `/reports/global-logistics-market-2027-2036`):**
  - Keep canonical `/reports` URL; deduplicate & convert 420 KB report PNGs to WebP; add `rel="nofollow"` to `/reports/*/read` links (disallowed in `robots.txt`).
- **`/free-tools` (Hub) + All 24 Free Calculators & Generators (`src/components/resources/ToolPageLayout.tsx`, `src/components/tools/GlobalToolShell.tsx`):**
  - Keep all 24 browser-local calculators intact and fast.
  - Upgrade shared conversion strip in `ToolPageLayout.tsx` & `GlobalToolShell.tsx` so all 24 tools funnel cleanly into the **4-Pillar Ecosystem**:
    - India tools → `Save Trips & Automate in ZAFTYS TMS ($0 Solo) + Local NAN-C` + `Post Free Loads & Hire Drivers on TranZfort (0%)`
    - Global EXIM / US tools → `Run Full Multi-Leg EXIM TMS ($0 Solo) + NAN-C Local Doc Parsing`
  - Ensure all tool icons/diagrams emit explicit `width` and `height`.

---

### Group 10 — Blog Hub & All 57 Blog Posts (`/blog` & `/blog/*`)

**Files:** `src/pages/Blog.tsx`, `src/pages/BlogPost.tsx`, `src/components/blog/{BlogPostLayout,DeepResearchBlogLayout,BlogHubInterlinkBand,QuickAnswerCard}.tsx`, `src/lib/blog-posts-global.ts`, `src/lib/schema.ts`

- **`/blog` (Index):** Add clean **India Domestic** vs **Global EXIM & US** topic filter tabs to reduce topical dilution and help visitors/crawlers navigate clusters cleanly.
- **All 57 `/blog/*` Posts:**
  1. Fix **76 internal links** hitting `/tools/*` 301 redirects in `src/lib/blog-posts-global.ts`.
  2. Fix `inLanguage` in `src/lib/schema.ts` (`en-US` for 14 global posts vs `en-IN`).
  3. Add **10 missing Dec 9–21 slugs** to `BlogHubInterlinkBand.tsx` + fix lingering `₹0` labels (lines 17 & 72).
  4. Render `#about-this-guide` (Methodology & review note) inside `BlogPostLayout.tsx` (closes 47 vs 57 parity gap).
  5. Upgrade author attribution to named `Person` author/reviewer (`D-03`) + expand factual `reviewNote` coverage (currently 11/57).
  6. Add `QuickAnswerCard` to remaining 28 posts (without rewriting titles on already-ranking posts during the stabilization window).
  7. Move `MobileHorizontalAdCarousel` **below Chapter 1** and cut `<video>` ad DOM bloat (`525` `<video>` tags across `<main>`).
  8. Add explicit `width`/`height` on exhibit/card images and convert 300–400 KB `.jpg` blog heroes to WebP.

---

## PART 3 — MASTER CHECKABLE EXECUTION ROADMAP (PHASES 1–7)

### Phase 1 — Quick, Safe Technical SEO & Hygiene Wins *(Do First — Zero Ranking Risk)*
- [x] **P1-01:** Replace all **76** `/tools/*` links in `src/lib/blog-posts-global.ts` with canonical `/free-tools/*` paths.
- [x] **P1-02:** Fix `blogPostingSchema` in `src/lib/schema.ts` + `src/pages/BlogPost.tsx` to emit `inLanguage: "en-US"` for `en_US` posts (instead of hardcoded `en-IN`).
- [x] **P1-03:** Add the **10 missing Dec 9–21 blog slugs** to `src/components/blog/BlogHubInterlinkBand.tsx`.
- [x] **P1-04:** Replace lingering `₹0` labels on lines 17 & 72 of `src/components/blog/BlogHubInterlinkBand.tsx`.
- [x] **P1-05 (partial):** Deleted stray root files `t.js` and `debug.log`. *(Remaining: optional `rel="nofollow"` on `/login` & `/reports/*/read`, and 2 minor ESLint warnings.)*
- [x] **P1-06:** Added contextual `<main>` links to `/about`, `/careers`, and `/compare/zaftys-vs-superprocure`.
- [x] **P1-07 (SEO Meta Bugs & Rewrites):** Update `src/lib/page-seo.ts` with exact `≤ 60 char` titles & `≤ 155 char` descriptions from **Table 1B.2** (fixes duplicate `ZAFTYS` on `loginActivate`, removes internal redirect note on `services`, decouples Amravati from `/about` + `/contact` + `/careers` + `/corridors`, adds Driver Hiring to `/network/tranzfort`, adds Air-Gapped/Zero-GPU to `/nan-c`, adds EXIM coverage to `/blog`). *(Synced `index.html`, `scripts/prerender.mjs`, `scripts/verify-dist-seo.mjs`.)*
- [x] **P1-08 (GEO Foundation — `llms.txt` & `llms-full.txt`):** Created `public/llms.txt` and `public/llms-full.txt` + `.htaccess` allowlist.
- [x] **P1-09 (`robots.txt` AI Search & Sitemap Index):** Updated `public/robots.txt` to reference `sitemap_index.xml` and explicitly `Allow: /` AI search/citation crawlers.
- [x] **P1-10 (Entity Graph & JSON-LD Richness):** Expanded `knowsAbout` on `organizationSchema`, reordered `gbpServiceCities` (leading with Mumbai, Hazira, Haldia, Bellary, Mundra, JNPT), upgraded `tranzfortSoftwareApplicationSchema` (`MobileApplication` + Driver Hiring), and upgraded `nanCSoftwareSchema` (proprietary 3-tier `NAN-C`).
- [x] **P1-11 (GEO `FAQPage` Schema Expansion):** Added `FAQPage` JSON-LD + visible FAQ accordions across all **22 / 22** corridor leaves (12 Wave 1 explicit + 10 base corridors dynamically generated from real route specs), plus existing FAQs on `/network/tranzfort`, `/zaftys-tms`, and `/nan-c`.
- [x] **P1-12 (Sync `docs/keywords-bank.md`):** Appended Cluster 10 (Air-Gapped/Zero-GPU `NAN-C`) and Cluster 11 (Free Commercial Driver Hiring) + canonical path lock (`/free-tools/*`, `/reports/*`).

### Phase 2 — Blog E-E-A-T, Core Web Vitals & Asset Optimization
- [x] **P2-01:** Render `#about-this-guide` Methodology & Review footer inside `src/components/blog/BlogPostLayout.tsx` (57/57 parity).
- [ ] **P2-02:** Implement named `Person` author/reviewer (`D-03`) + standardize ~20 generic bylines + expand factual `reviewNote` entries beyond 11/57 posts.
- [x] **P2-03 (partial):** Added **India Domestic** vs **Global EXIM & US** topic filter tabs on `/blog` (`src/pages/Blog.tsx`). *(Remaining: expand intra-cluster links to the 9 lowest-linked posts.)*
- [ ] **P2-04:** Add `QuickAnswerCard` to remaining 28 blog posts (keep existing winning titles untouched).
- [x] **P2-05 (major):** Added default intrinsic `width`/`height` inside `src/components/ResponsiveImage.tsx` — dropped missing dimensions from **522 → 156** (70% reduction across `dist/`).
- [x] **P2-06:** Moved `MobileHorizontalAdCarousel` **below Chapter 1** in `DeepResearchBlogLayout.tsx` & `BlogPostLayout.tsx`, and replaced cloned carousel `<video>` nodes with static poster `<img>` in `SmartAdSlot.tsx` (**525 → 439** `<video>` tags).
- [ ] **P2-07:** Optimize heavy `public/` assets: convert `tranzfort-supplier-wide.png` (487 KB), `tranzfort-trucker-wide.png` (463 KB), `01-trucker-home-find.png` (397 KB), duplicate `global-logistics-market-2027-2036*.png` (420 KB × 2), 300–400 KB blog hero `.jpg`s, and 378–384 KB `og/*.png`s to optimized WebP/smaller images.
- [x] **P2-08:** Clean up `src/components/HomeReportsTeasers.tsx` to render **2 clean side-by-side cards** instead of 6× cloned marquee.

### Phase 3 — Flagship Product Rebuilds (`NAN-C`, `ZAFTYS-TMS`, `Documents`, `EXIM TMS`, `Pricing`)
- [x] **P3-01:** Rebuild `/nan-c` (`src/pages/NanC.tsx`) per Group 3A: Proprietary 3-tier `NAN-C Cloud / Core / Edge`, 3-stage "No LLM Math" pipeline + Null Escape Hatch, `46` tools + `0`-credit fast paths + `Undo` + `5` playbooks, 4-tier governance + `< 1s` kill-switch, 5 AI providers + BYOK Vision OCR, Dual-Rail Enterprise Licensing + `Book a Schema-Validation PoV`, remove `"Coming Soon"` open-model block.
- [x] **P3-02:** Rebuild `/zaftys-tms` (`src/pages/Technology.tsx`, `src/lib/technology-hub-copy.ts`) per Group 3B: remove `"Amravati desk"` H2, add Architecture/Scale strip, add **ZAFTYS-OS Truth Spine** band, expand from 4 to **8 operational pillars**, add **7 Zero-Login Public Portals** strip, include **Driver Hiring Desk (`/network/jobs`)**, tighten Desktop App wording to Windows Tauri v2 live.
- [x] **P3-03:** Upgraded TMS sub-pages copy (`src/lib/technology-leaf-copy.ts`) with Tyre CPK, Free Driver Hiring desk (`/network/jobs`), Journey Replay & Shift Handoff, 322 RBAC APIs, HMAC webhooks, and Tally/ERP loopback sync.
- [x] **P3-04:** Upgrade `/exim-tms` (`src/pages/EximTms.tsx`) per Group 3D: add real visuals (fix 0-image gap), 4 EXIM AI tools, Master Consoles/HBLs, Free Trade Data Mirror, 6 Region Packs.
- [x] **P3-05:** Upgrade `/documents` (`src/pages/Documents.tsx`) per Group 3E: exact **5 doc kinds × 7 paper sizes** matrix, 3 templates, 4 accents, 1–4 copies, offline doc-series leasing, exact GST/TDS rules, 3-stage "No LLM Math" OCR.
- [x] **P3-06:** Upgrade `/pricing` (`src/pages/Pricing.tsx`) per Group 3F & `D-01`: canonical USD pricing + **Enterprise `NAN-C Core` On-Premise Node License + Constraint-Tuning SLA + `Book a Schema-Validation PoV`** + updated TranZfort Always-Free card (Loads + Driver Hiring) + visual comparison graphic (fix 0-image gap).

### Phase 4 — TranZfort Redesign & Driver Hiring Launch (`/network/tranzfort`, `/network/*`, Home)
- [x] **P4-01:** Rebuild `/network/tranzfort` (`src/pages/Network.tsx`) per Group 4A: Hero + 4-tile KPI strip, dedicated **Free Driver Hiring** section (100% free for drivers, no truck/RC needed, 10s Driver Card, private DL photo, post from live TMS `/network/jobs` or upcoming v2.2 App, `+ Add to TMS Fleet`), honest `NAN-C Edge` section (`D-02`), 6-screen walkthrough, consolidated 6-card value grid, 3-sided audience split (Shippers / Fleet Owners / Drivers), and WhatsApp-vs-TranZfort comparison table.
- [x] **P4-02:** Updated `/network/transporter-network` copy (`src/lib/network-leaf-copy.ts`) with Free Driver Hiring integration.
- [x] **P4-03 (partial):** Updated Home hero (`src/lib/home-copy.ts`) and Footer blurb (`src/components/Footer.tsx`) to remove the 5-city list (`Hazira, Haldia, Bellary, Mumbai & Mundra`), route corridor SEO to `/logistics/corridors`, and remove all em-dashes (`—`) site-wide (`0` remaining in `src/`, `public/`, and `dist/`). *(Remaining: full 4-pillar Home section refresh if desired.)*
- [x] **P4-04 (partial):** Updated Global Nav (`src/lib/nav-config.ts`) & Footer (`src/components/Footer.tsx`) with pan-India corridor copy and zero em-dashes. *(Remaining: Legal Privacy clauses `L-01`, `L-02` for Driver Hiring DL privacy & `NAN-C` data sovereignty.)*

### Phase 5 — Commercial Supporting Pages (Use Cases, Compare, Intelligence, Industries, Company, Tools)
- [x] **P5-01 (partial):** Added real TMS Command Center visual to `/use-cases` hub (all **8/8** previously zero-image commercial pages now fixed!). *(Remaining: expand 6 use-case leaves with Driver Hiring/Truth Spine copy.)*
- [x] **P5-02:** Upgrade `src/pages/ComparePage.tsx` (all 5 `/alternatives/*` & `/compare/*` pages): added real TMS visual + live architecture proof bar (fixes 5 zero-image pages at once).
- [x] **P5-03 (Industries Complete):** Upgraded all 8 `/industries/*` pages (`B2-IND`) with Wave 1 corridor links & pre-filled `LaneQuoteForm`.
- [x] **P5-05:** Upgraded shared 4-pillar CTA strips in `ToolPageLayout.tsx` (all 24 tools), `/resources`, and `/fleet` (`B3-FUNNEL`).

### Phase 6 — Corridor-Agnostic Hub SEO & CRO (Logistics Services + 10 Corridor Pages)
- [x] **P6-01:** Decoupled Amravati HQ from commercial headlines/meta/copy across footer, `/logistics/*`, `corridors-data.ts`, `CorridorLeaf.tsx`, and 10 commercial copy files.
- [x] **P6-02 (partial):** Upgraded `/logistics/contract-logistics` with Enterprise SLA, QR YMS Gate Control, 3-Way Freight Audit, and Scope 1–3 ESG proof band.
- [x] **P6-03:** Added reusable pre-filled inline `LaneQuoteForm` (FTL + PTL classes, WhatsApp + Email GA4 events) on `/logistics/corridors` and all corridor leaves.
- [x] **P6-04 (Wave 1 Complete — 22 Total Corridors):** Added 12 deep, evergreen, non-boilerplate Wave 1 corridor pages (`src/lib/corridors-wave1.ts`) covering Ports (`kandla-pipavav-port`, `hazira-dahej-port`, `chennai-ennore-kattupalli-port`, `visakhapatnam-paradip-port`), Steel Coils (`odisha-kalinganagar-angul-rourkela-steel`, `dolvi-kalamboli-taloja-steel-coils`), Mining (`chandrapur-wani-korba-coal-belt`, `keonjhar-barbil-hospet-iron-ore`), Entire Maharashtra Agri/Food/MIDC (`nashik-lasalgaon-onion-grapes`, `western-maharashtra-kolhapur-sangli-solapur`, `marathwada-latur-gondia-grain-rice-agri`), and National Trunks (`ahmedabad-morbi-rajkot-tiles-auto`) with `FAQPage` JSON-LD.
- [ ] **P6-05 (Wave 2 & Wave 3 Safe Drip Rollout — After GSC Indexing of Wave 1):** Publish next 12–15 belts (remaining ports: Cochin/Tuticorin, New Mangalore/Goa, Mumbai/Jaigarh/Dighi, Krishnapatnam/Kakinada; regional ICDs; Jamshedpur/Bokaro, Jalna TMT, Mandi Gobindgarh, Salem steel; Singrauli/Dhanbad, Raniganj, Satna/Rewa cement, Kalaburagi cement; NH-48 SGTN Delhi, NH-44, Surat-NCR, Baddi/Ludhiana, Guntur chilli, Punjab Basmati, Lucknow/Kanpur, Siliguri/Guwahati) in steady waves to avoid doorway/scaled-content flags.

### Phase 7 — Verification, GSC Stabilization & Post-Launch Expansion
- [ ] **P7-01:** Run full automated verification after each phase:
  - `npx tsc --noEmit` (`0` errors)
  - `npm run lint` (`0` errors)
  - `npm run build` (sitemap + Vite + full Playwright prerender)
  - `npm run verify:seo` (`100%` pass)
  - Re-run dist audit script: verify **`0` `/tools/*` 301 links**, **`0` unmapped `BlogHubInterlinkBand` slugs**, **`0` zero-image commercial pages**, and **`0` missing `width`/`height` on content images**.
- [x] **P7-02 (GA4 + Linked GSC Official MCP Connected):** Installed official Google `analytics-mcp 1.1.1` (`C:\Users\marte\.local\bin\analytics-mcp.exe`), configured `C:\Users\marte\.gemini\config\mcp_config.json` (Project: `zaftys-ga4-mcp`, Property: `514668793`, read-only ADC), and linked Search Console inside GA4. Live test verified (`Nov 29 – Dec 26` vs `Nov 1 – Nov 28`):
  - **Organic Search:** `179 → 317` sessions (**+77.1%**), `136 → 194` users (**+42.6%**), **61.5%** engagement rate.
  - **Weekly Organic Trend (60d):** `Oct 26 (5d): 23` → `Nov 02: 24` → `Nov 09: 31` → `Nov 16: 65` → `Nov 23: 55` → `Nov 30: 75` → **`Dec 07: 102` (peak)** → `Dec 14: 77` → `Dec 21 (6d): 62` *(healthy growth, mild holiday dip, NOT a penalty/crash)*.
  - **Live Lead/CTA Events (28d):** `pricing_plan_view: 29`, `cta_tranzfort: 12`, `cta_whatsapp: 7`, `tool_result_cta_click: 6`, `tool_pdf_download: 5`, `cta_demo: 1`.
  - **Bot Noise Noted:** `Direct` channel (`25.8%` engagement) includes 0-engaged hits from `Weihai (China)`, `Singapore`, `Council Bluffs/Boardman (US)`.
- [x] **P7-03:** Regenerated [blueprint-marketing-website.md](./blueprint-marketing-website.md) after Phase 1–6 + Wave 1 corridor rollouts (`5,673 lines`, `163/163` routes, `1,644` headings, `0` mismatches).
- [ ] **P7-04:** Post-GSC Spoke Expansion: evaluate Wave 2/3 corridor spoke pages and a standalone `/security` page after Wave 1 indexes.

---

## TOMORROW'S PRIORITY — 90-DAY DATA-BACKED STRATEGY (UPDATED 2026-12-27)

### 90-Day Verified GA4 + Linked GSC Baseline (`Sep 28 – Dec 26, 2026`)
- **Organic Search:** `592` sessions (`63.3%` engagement rate), grew **5×–6× in 10 weeks** (`12/wk` early Oct → **`102/wk` peak Dec 7** → `62–77/wk` holiday weeks).
- **Top 45 GSC Landing Pages Total:** **`32,123` impressions**, **`319` clicks**, **`0.99%` average CTR** ← **#1 growth lever on the site!**
- **Real Audience:** India (`744` sess, `61.4%` eng) vs US (`180` sess, `23.9%` eng) vs bot noise (`China`, `Singapore`, `Poland`, `(not set)`).
- **Top Lead Drivers (90d):** `/` (`18× cta_tranzfort`, `6× cta_whatsapp`, `2× cta_mailto`), `/partner` (`7× form_partner_success`), `/fleet` (`7` lead clicks), `/logistics` (`4× cta_mailto`), `odc-cargo-india...` (`67` clicks + `2× cta_whatsapp`), `/industries/steel-metals` (`2` leads), `/industries/cement` (`3.9%` CTR + `1` lead), `/industries/coal-mining` (`1` lead).
- **Major Gap:** `/zaftys-tms` got only **`1× cta_demo`** in 90 days; India heavy-freight/compliance content outperforms global US content ~10-to-1 right now.

### Priority Execution Queue (Exact ROI Order)
- [x] **B1-CTR (Batch 1 — Complete):** Sharpened SEO titles (`≤60` chars) & meta descriptions (`≤155` chars) on 13 highest-impact CTR targets (8 blogs: `32-feet-container-truck...`, `india-axle-load...`, `truck-freight-rates...`, `container-trucking...`, `shipping-container-dimensions...`, `fastag-mlff-gnss-tolling...`, `5-hidden-cost-leaks...`, `transporter-indent-management...`; `/industries/steel-metals`; and 4 free calculators with **"Free"** click hooks). Other 5 already strong. Verified `163/163` `verify:seo` PASS, `0` em-dashes.
- [x] **B2-IND (Batch 2 — Complete):** Upgraded all 8 `/industries/*` pages (`src/pages/IndustryDetail.tsx`) with mapped Wave 1 steel, mining, port & Maharashtra agri corridor links, industry-specific pre-filled inline `LaneQuoteForm`, and explicit `width`/`height` on the decorative strip image.
- [x] **B3-FUNNEL (Batch 3 — Complete):** Upgraded shared 4-pillar ecosystem conversion deck in `src/components/resources/ToolPageLayout.tsx` (all 24 India + Global EXIM free tools via `ToolPageLayout` / `GlobalToolShell`), added 4-pillar quick links on `/resources` (`src/pages/Resources.tsx`), and added TMS Tyre/Maintenance + Free Driver Hiring + 22 Corridors band on `/fleet` (`src/pages/Fleet.tsx`).
- [ ] **B4-STRATEGY (Content Focus Shift):** Pause new global/US blog expansion and pause Wave 2 corridors for **2–3 weeks** while Wave 1 indexes and Batches 1–3 lift CTR & conversions. Focus future blogs on high-intent **India heavy-freight, compliance, port/steel/mining** queries.

### Remaining Technical & Supporting Backlog
- [x] **P1-06:** Added contextual `<main>` links to `/about`, `/careers`, and `/compare/zaftys-vs-superprocure`.
- [x] **P2-07 (Complete):** Compressed all 24 heavy images >300 KB (4 heavy PNGs → WebP saving 88–96%, 14 blog JPGs compressed -66%, 6 OG PNGs quantized -57%; **0 images >300 KB remain in `public/`**) and added intrinsic `width`/`height` in `BlogExhibits.tsx`, `ReportCover.tsx`, and `Industries.tsx` (missing dims dropped **522 → 13**).
- [ ] **P2-04:** Add `QuickAnswerCard` to remaining 28 blog posts (`29/57` done — optional editorial pass).
- [x] **P2-02 / D-03 (Schema Done):** Updated `blogPostingSchema` & `marketReportSchema` in `src/lib/schema.ts` to emit `Person` **`Tabish Khan`** (`CEO`, `ZAFTYS`) for `author` & `reviewedBy`. *(Optional later: expand factual `reviewNote` text beyond `11/57` posts.)*
- [x] **P1-11:** `FAQPage` JSON-LD live across all **40 / 40** corridor leaves, `/network/tranzfort`, `/zaftys-tms`, and `/nan-c`.
- [x] **P3-03 / P4-02 / P5-03:** Updated TMS sub-pages, `/network/transporter-network`, and all 8 `/industries/*` pages.
- [x] **P1-12:** Synced `docs/keywords-bank.md` with Air-Gapped `NAN-C` & Free Driver Hiring clusters.
- [x] **P6-05 (Complete — 40 Total Corridors):** Added 18 evergreen Wave 2/3 corridors in `src/lib/corridors-wave2.ts` covering remaining ports, steel belts, coal/cement clusters, pharma/textiles, agri export hubs, Northeast corridor, and NH-44 trunk (**22 → 40 corridors**, **181 total routes**). Zero hardcoded freight rates (`D-04`).
- [x] **Minor Remainders Done:** `P1-05` (`rel="nofollow"` on `/reports/*/read`), `P4-04` (Privacy Policy Driver Hiring DL & `NAN-C` data sovereignty clauses), `/careers` fixed (6 Logistics/BD/Sales/Paid Internship roles, IT dropped), Tech Stack submenu cleaned, `ZAFTYS-TMS-Setup.exe` (3.63 MB) wired on `/zaftys-tms`, `/pricing`, and `/nan-c`.

---

## SESSION HANDOFF — 2026-12-28 (181/181 Routes Verified Locally · No `git push` Yet)

### Completed in Dec 27–28 Session
1. **Crisp 1280×720 H.264 Showcase Videos (Replaced Blurry WebMs):**
   - `public/media/zaftys-tms-ad-banner.mp4` (`1.60 MB`), `nan-c-banner.mp4` (`1.17 MB`), and brand-rethemed navy/cyan/amber `driver-hiring-banner.mp4` (`1.05 MB` + `driver-hiring-banner-poster.webp` `33.5 KB`), all normalized (`yuv420p`, `color_range=tv`, `bt709`, `+faststart`).
   - Old blurry `.webm` copies deleted.
2. **Media Cleanup & Context-Aware `SmartAdSlot` (Batch M1):**
   - Deleted 25 unreferenced duplicate files (~3.4 MB freed: `public/images/tms/2026/`, 5 un-prefixed `tms/*.webp`, 8 `industry-*.jpg`).
   - Re-encoded `tms-nan-c-approve.webm` (`397.6 KB` → `395.1 KB`).
   - Wired `AdContext` (`default`, `global_exim`, `compliance_docs`, `reports`) across blogs, tools, and reports so Global EXIM, GST/TDS/document compliance, and `/reports` show crisp real UI screenshot cards with **0** domestic trucker MP4s.
3. **Decisions Locked (`D-02`, `D-03`, `D-04`):**
   - `D-02`: `NAN-C Edge (Mobile)` marked live in TranZfort Android `v2.1.0+` on `/network/tranzfort`.
   - `D-03`: `Tabish Khan`, `CEO`, `ZAFTYS` emitted as `Person` (`author` + `reviewedBy`) in JSON-LD.
   - `D-04`: Verified **0 hardcoded freight rates** across all 40 corridor pages.
4. **Full Wave 2/3 Corridor Expansion (`P6-05`) + 5 Category Hero WebPs (Batch M4):**
   - Added 18 new evergreen corridors (`src/lib/corridors-wave2.ts`) → **40 total corridors**, **181 total routes**.
   - Generated & wired 5 distinct twilight/dawn WebP heroes (`corridor-ports.webp`, `corridor-steel.webp`, `corridor-mining.webp`, `corridor-agri.webp`, `corridor-trunks.webp`) across **40/40** corridor leaves.
5. **Visual, Cropping & Layout Fixes:**
   - Fixed `/zaftys-tms` 8 modules to have **8 unique, relevant visuals** (real `2026-billing-gst.webp`, `2026-fleet-compliance.webp`, new navy `visual-tranzfort-bridge.webp` composite of 3 real TranZfort screens, new `visual-exim-visibility.webp` multimodal image, etc.).
   - Fixed cropping site-wide by switching `IntelligenceProductShot`, `AgentChatMediaPair`, and `SmartAdSlot` preview cards from `object-cover` → uncropped `object-contain`.
   - Removed Print Studio video from `/documents` hero into its own section below hero (0 non-blog heroes with inline media).
   - Removed Command Center image from `/use-cases` role grid header.
   - **Unified ALL non-blog, non-report heroes onto `<PageHero>`** (`default`: 440–460px, `compact`: 380–400px, max `48px` H1, amber pill badge, left-aligned, **100% logistics background photos**, zero checker/grid backdrops).
6. **`/exim-tms` Upgrade + First 3 Real EXIM Screenshots:**
   - Added interactive 7-tab EXIM Workspace Explorer matching `ZAFTYS-TMS` `EXIM_NAV` + semantic Standards & Compliance table (`ISO 6346`, `AWB Mod-7`, `DCSA v3.0`, `ONE Record`, `Incoterms 2020`, `ICEGATE/e-Sanchit/e-Form 13`, `EDPMS/IDPMS/RoDTEP/DBK/EPCG`).
   - Added first 3 real dark-mode EXIM screenshots in `public/images/exim/`: `exim-overview.webp` (`71.9 KB`), `exim-consoles-mbl-hbl.webp` (`48.8 KB`), `exim-containers-dd.webp` (`59.0 KB`).
   - Updated `global_exim` context cards in `src/lib/ad-slots-config.ts` to use `exim-overview.webp` & `exim-containers-dd.webp`.
7. **Verified Health:** `npm run typecheck`, `npm run build`, `npm run verify:seo` **PASS across 181/181 routes**, `0` em-dashes, `0` images >300 KB, `0` missing media paths.

### Afternoon Polish — 2026-12-28 (Post-`e0476dc`, Local / Not Yet Pushed)
- [x] **7/7 Real EXIM Screenshots Complete:** Added `exim-customs-cha.webp`, `exim-documents-suite.webp`, `exim-rates-landed-cost.webp`, and `exim-trade-finance-dgft.webp` to `src/pages/EximTms.tsx`.
- [x] **Removed 20 Awkward `"USD"` Pricing Phrases:** Cleaned redundant `"USD"` wording across 8 non-blog, non-report files (`EximTms.tsx`, `ComparePage.tsx`, `compare-data.ts`, `home-copy.ts`, `technology-hub-copy.ts`, `ad-slots-config.ts`, `Pricing.tsx`, `NanC.tsx`). Kept legitimate `priceCurrency: "USD"` schema, `United States (USD/Sales Tax)` region pack label, and `/pricing` billing footnote.
- [x] **Windows Desktop Download CTAs (`ZAFTYS-TMS-Setup.exe`) Expanded 3 → 8 Locations:** Added GA4-tracked (`cta_desktop_download`) links/buttons on **Home Hero** (`HomeHeroSection.tsx`), **Footer** (matching dark badge next to Google Play in `Footer.tsx`), **`/documents`**, **`/exim-tms`**, and **`/login`** (joining `/zaftys-tms`, `/pricing`, and `/nan-c`).
- [x] **Home Hero H1 Restored:** Reverted `Best-in-Class AI TMS.` → **`Global AI TMS.`** (`Real Freight. Global AI TMS. Zero Commissions.`) and replaced `"Best-in-class"` in `platform.tms.h3` (`src/lib/home-copy.ts`).
- [x] **Verified Local State:** `npm run build` + `npm run verify:seo` **PASS across 181/181 prerendered routes**. *(Uncommitted on `main`; awaiting user go-ahead before `git push` and GSC sitemap resubmission.)*

### Pending Polish & Screenshots for Tomorrow
- [x] **All 7/7 Real EXIM Screenshots Live on `/exim-tms`:**
  - `/exim` → `exim-overview.webp` (`71.9 KB`)
  - `/exim/consoles` → `exim-consoles-mbl-hbl.webp` (`48.8 KB`)
  - `/exim/containers` → `exim-containers-dd.webp` (`59.0 KB`)
  - `/exim/customs` → `exim-customs-cha.webp` (`78.0 KB`)
  - `/exim/documents` → `exim-documents-suite.webp` (`66.4 KB`)
  - `/exim/rates` → `exim-rates-landed-cost.webp` (`65.1 KB`)
  - `/exim/trade-finance` → `exim-trade-finance-dgft.webp` (`57.6 KB`)
- [ ] **Optional EXIM Tour Video:** Build `public/media/exim-tms-tour.mp4` (`1280×720` H.264, ZAFTYS navy) from all 7 real EXIM screenshots once uploaded.
- [ ] **Remaining Real Domestic TMS Screenshots (Optional):**
  - `/network/jobs` (Driver Hiring desk), Tyre CPK / Maintenance, 3-Way Freight Audit, YMS QR Gate Pass.
- [ ] **Optional Mobile Driver Hiring Screenshots:** Capture from TranZfort `v2.2` when ready.
- [ ] **Final Tiny Polish:** Fix last **13** missing `width`/`height` image tags across `dist/`; optional `QuickAnswerCard` on remaining 28 blogs (`P2-04`); optional `reviewNote` expansion (`P2-02`).
- [ ] **External Ops Check:** Check Hostinger hPanel / external cron for daily `POST /api/visit-digest.php` delivery.
- [ ] **Visual QA & Deploy:** Review all key pages locally, commit cleanly, and push when ready.
