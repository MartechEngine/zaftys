# ZAFTYS Marketing Copy, Positioning & Conversion Improvement Plan

**File:** `docs/marketing-copy-improvement.md`  
**Date:** 6 Dec 2026 *(Pricing & Positioning Updated: **10 Dec 2026**)*  
**Status:** Founder-Confirmed Positioning Lock — Pricing Overhaul Active (`2026-12-10`)  
**Scope:** Full-site positioning lock, Meta/SERP + JSON-LD Schema overhaul, Global Header Navigation bifurcation, page-by-page & section-by-section copy overhaul, and blog/corridor interlinking funnel.

> **PRICING & POSITIONING UPDATE (2026-12-10 — Supersedes earlier `₹2,999/mo or ₹25,000/yr` + AI Credit Pack pricing below):**
> On **December 10, 2026**, ZAFTYS changed its pricing across the platform and doubled down in marketing copy on **"Free TMS with Unlimited Free Local Running LLM"**:
> - **TranZfort Network — Always Free (`₹0` / 0% Commission Forever):** Post up to 20 loads/day free (2–30 day validity), free local NAN-C AI in the Android app, One-Push Overflow from ZAFTYS TMS.
> - **ZAFTYS TMS Solo — Free Forever (`₹0`, Single User):** 1 operational user seat free forever + **Unlimited Free Local Running NAN-C AI** (on-device LLM, ₹0 token burn, offline-ready), full core TMS (dispatch, A4/Thermal Print Studio LR/Bilty, fleet, GST billing, One-Push TranZfort overflow). Direct CTA → `https://app.zaftys.com`.
> - **ZAFTYS TMS Team — `₹2,999/month` (5 Seats):** 5 role-based seats + **Unlimited Local LLM + built-in Gemini Cloud AI + BYOK** (Bring Your Own Key). Zero per-trip commissions. *(`₹25,000/yr` annual plan and `NAN-C Credit Packs` are retired.)*
> - **ZAFTYS TMS Enterprise — Custom Pricing:** Multi-branch seats, ERP/Tally/Logistics APIs, custom/private AI deployment, dedicated onboarding & SLA.
> - **Modular Add-Ons:** Keep seat/fleet (`₹399/seat/mo`, `₹799/mo` +25 trucks) and India compliance packs (`WhatsApp ₹499`, `VAHAN ₹299`, `FASTag ₹499/mo`); **NAN-C Credit Packs removed**.
> - **Rollout Status:** `/pricing`, `pageSeo.pricing`, `pricingSoftwareSchema`, and `AgenticSurfacesBand` shipped on `2026-12-10`; site-wide copy rollout (`Home`, `Nav`, `/zaftys-tms`, `/nan-c`, `/documents`, `/use-cases`, `index.html`, banners, and blogs) queued next.

---

## 1. Executive Audit & Founder-Confirmed Product Reality

We audited the Google Gemini Online review against the live codebase (`src/pages/*`, `src/lib/*`, `index.html`, `scripts/prerender.mjs`, `src/lib/schema.ts`, and `src/components/Navigation.tsx`) and locked the following ground-truth directives with the founder.

### 1.1 Confirmed Shipped Product Realities (Market Aggressively)
All three differentiating capabilities are **live and shipped**—remove every "roadmap" disclaimer, hedging caveat, or outdated fee restriction across the site:

1. **NAN-C Local Mobile & Hardware Compute (Rebranded from "Nancy AI"):**
   - **Shipped reality:** Official product name is **`NAN-C`** (canonical URL `/nan-c`, with 301 redirect from `/nancy-ai`). NAN-C runs locally on **4GB to 12GB RAM Android phones and office hardware** with **adjustable Low / Medium / High compute modes** for ₹0 metered token burn—paired with 1,000 included monthly managed credits for deep Bilty/POD OCR and BYOK support.
2. **TranZfort Strictly 0% Commission + Exact Free Quotas:**
   - **Shipped reality:** **0% commission / 100% Free.** Users can **post up to 20 loads a day with 2 to 30-day validity**—no listing fees, no search fees, no forced memberships, and no hidden brokerage margins.
   - **Codebase purge required:** Delete every legacy `"We charge a broker fee to truckers on booked loads"` string from `src/lib/constants.ts`, `src/pages/Network.tsx`, `src/lib/home-copy.ts`, and `src/lib/page-seo.ts`.
3. **One-Push Overflow (ZAFTYS TMS → TranZfort):**
   - **Shipped reality:** **Live today.** Dispatchers can push open/overflow loads directly from ZAFTYS TMS to the free TranZfort marketplace with **one click**—no double data entry.
   - **Codebase purge required:** Remove the outdated "on our roadmap" disclaimer from `src/pages/Pricing.tsx` (FAQ #6) and `src/pages/Technology.tsx` (line 278), and elevate One-Push Overflow into the primary hero and feature stack on `/zaftys-tms`.

### 1.2 Codebase Bugs & Structural Gaps to Fix Immediately

| Gap / Bug | Exact Location in Codebase | Required Fix |
| :--- | :--- | :--- |
| **Canonical TMS route vs `/tms`** | `src/lib/site-paths.ts` uses `/zaftys-tms`; `/tms` is not routed. | Keep `/zaftys-tms` canonical and add a 301/redirect `<Route path="/tms" element={<Navigate to={paths.technology.tms} replace />} />` in `src/App.tsx`. |
| **Monetization contradiction** | `Pricing.tsx` & `UseCases.tsx` say `₹0 / Zero commission`; `Network.tsx`, `constants.ts`, `home-copy.ts`, `page-seo.ts` say `"broker fee to truckers"`. | Resolve strictly in favor of **100% Free / 0% Commission** everywhere. |
| **Dead updated hero copy + invite-only primary CTA on TMS page** | `src/pages/Technology.tsx` (L51–63) renders stale `pageHeroCopy.technology` instead of `technologyHubCopy.hero`, and leads with `"Login to portal"`. | Wire `Technology.tsx` to the new aggressive ₹2,999/mo + One-Push Overflow hero copy and make `"Book a TMS Demo"` / `"Start ₹2,999/mo Plan"` the primary CTA. |
| **Anti-SaaS default Blog CTA** | `src/components/blog/BlogPostLayout.tsx` (L86–90) defaults mid-article CTAs to `"Need trucks, not another login"`. | Replace with 4 intent-matched mid-article CTA templates (TMS, Print Studio, TranZfort, Freight Desk). |
| **Stale `index.html` fallback meta** | `index.html` (L6–7, L25–37) still hardcodes `"ZAFTYS | 3PL & Contract Logistics India"`. | Sync `index.html` fallback `<title>`, `description`, `og:*`, and `twitter:*` with the updated `pageSeo.home`. |
| **Missing / incomplete JSON-LD schemas** | `/nan-c` (`/nancy-ai`) lacks `SoftwareApplication` schema; `/logistics` lacks `LocalBusiness` + `ServiceArea` schema; `SoftwareApplication` offers need explicit `₹2,999` and `₹0` tiers. | Implement Phase 1 §3.3 schema upgrades in `src/lib/schema.ts` and target pages. |
| **Unbifurcated Header Nav** | `src/lib/nav-config.ts` / `src/components/Navigation.tsx` splits into 5 items without clear Tech vs. Freight bifurcation. | Bifurcate primary navigation into **Tech Stack** and **Freight Operations** dropdowns (§3.4). |
| **Brand naming & casing drift** | Legacy `"Nancy AI"` across 20 files (`src/`, `scripts/`, `public/.htaccess`); `Tranzfort` vs `TranZfort` casing drift. | Rebrand strictly to **`NAN-C`** (`/nan-c` with 301 from `/nancy-ai`, see §8) and standardize **`TranZfort`**. |

---

## 2. Product & Services Positioning Architecture

ZAFTYS occupies an uncontested category in India: **Real Trucks. Real Logistics. Radical Transport Tech.** You operate asset-backed industrial freight out of Amravati *and* ship the exact ₹2,999/mo Agentic Transport OS, 0%-commission marketplace, and offline-ready mobile AI that power it.

### 2.1 The 3-Pillar Product Stack + 2 Acquisition Wedges

| Layer | Product / Service | Core Promise | Pricing / Commercial Model | Primary Audience |
| :--- | :--- | :--- | :--- | :--- |
| **Pillar 1 (SaaS Engine)** | **ZAFTYS TMS** (`/zaftys-tms`) + **Print Studio** (`/documents`) + **NAN-C** (`/nan-c`) | Enterprise Agentic TMS with 3-copy A4/Thermal LR & Bilty printing, GST billing, fleet compliance, **One-Push Overflow to TranZfort**, and local 4–12GB RAM NAN-C copilot. | **₹2,999/mo** or **₹25,000/yr** (5 seats + NAN-C local & 1,000 credits/mo included). Zero per-trip commissions. | 10–50 truck SME transporters, multi-branch transport offices, bilty-heavy desks, shippers wanting portal visibility. |
| **Pillar 2 (Marketplace App)** | **TranZfort** (`/network/tranzfort` + Android App) | Zero-commission load & truck marketplace for Bharat. **Post 20 loads/day with 2–30 day validity**, in-app chat with embedded load cards, booking approvals, LR/POD uploads, Hindi/English TTS. | **0% Commission / ₹0 Forever.** No listing fees, no search fees, no forced memberships. | Shippers, brokers, fleet owners, and highway truckers tired of 10–24% brokerage cuts. |
| **Pillar 3 (Asset-Backed 3PL)** | **ZAFTYS Freight Desk** (`/logistics`, `/fleet`, `/logistics/corridors`) | Owned fleet first + labeled partner overflow. Plant windows, axle discipline, weighbridge control, GST billing from one Amravati desk. | Contract / per-trip FTL freight billing (`ZAFTYS Logistics Solutions Pvt Ltd`). | Cement, steel, coal/mining, container/EXIM, and industrial manufacturers. |
| **Wedge A (PLG Tools)** | **Free Logistics Tools** (`/free-tools/*`) | 8 zero-login browser calculators (LR/Bilty PDF Maker, 32ft SXL/MXL, Axle GVW, Freight Rate, Diesel, e-Way Bill, GTA GST, Trip Profit). | **100% Free, No Login.** | High-intent Indian dispatchers, accounts teams, and fleet owners searching Google. |
| **Wedge B (Authority)** | **Operations Blog & Market Reports** (`/blog`, `/reports`) | 27+ deep India-specific freight SOPs and institutional market reports funneling directly into TMS, Print Studio, and TranZfort. | Free HTML + gated institutional PDFs. | Logistics heads, procurement leads, SME fleet owners. |

### 2.2 Brand Style Lock
- **Own vs. Network is always labeled, never blended** on contracted freight.
- **Bare brand `ZAFTYS` in H1s** (never `"ZAFTYS Logistics"` in H1). Keep legal entity `ZAFTYS Logistics Solutions Pvt Ltd` for billing/compliance/About/Footer.
- **NAN-C Human-in-the-Loop:** Reads/extracts freely; state-changing mutations require human approval and write an audit trail. Core TMS never locks if managed credits hit zero.

---

## 3. Phase 1: Technical SEO, Meta Tags, JSON-LD Schema & Global Header

### 3.1 Immediate Meta & Prerender Hygiene
1. **Sync `index.html`** fallback `<title>`, `description`, `og:*`, and `twitter:*` with `pageSeo.home`.
2. **Always deploy with prerendering enabled** (`npm run build` runs `generate-sitemap.mjs && vite build && prerender.mjs` — never deploy with `SKIP_PRERENDER=1`). Verify `dist/zaftys-tms/index.html`, `dist/pricing/index.html`, `dist/network/tranzfort/index.html`, `dist/nan-c/index.html`, and `dist/logistics/index.html` contain their exact meta tags and JSON-LD scripts.
3. **Add redirects:** In `src/App.tsx` and `public/.htaccess`, add `/tms` → `/zaftys-tms` and 301 `/nancy-ai` + `/intelligence/ai` → `/nan-c`.

### 3.2 Page-by-Page Meta Title & Description Overhaul (`src/lib/page-seo.ts`)

| Route | Proposed `<title>` | Proposed `<meta name="description">` |
| :--- | :--- | :--- |
| `/` (`home`) | `ZAFTYS \| Contract Logistics & Agentic Transport OS India` | `Asset-backed 3PL and transport software for India. Run your desk with our ₹2,999/mo Agentic TMS, offline-ready NAN-C AI, and 0%-commission TranZfort marketplace.` |
| `/zaftys-tms` (`technology`) | `ZAFTYS TMS \| Agentic Transport Software at ₹2,999/mo` | `Enterprise-grade transport OS without the enterprise price tag. Dispatch, A4/Thermal LR/Bilty printing, One-Push TranZfort overflow, fleet maintenance & NAN-C for ₹2,999/mo.` |
| `/pricing` (`pricing`) | `ZAFTYS Pricing \| TMS ₹2,999/mo & TranZfort 0% Commission` | `Transparent transport software pricing in India: ZAFTYS TMS at ₹2,999/mo or ₹25,000/yr (5 seats + NAN-C). TranZfort load marketplace is 0% commission & ₹0 forever.` |
| `/network/tranzfort` (`network`) | `TranZfort App \| Free Truck & Load Marketplace India` | `0% commission. Post up to 20 loads a day for free with 2-30 day validity. Find trucks, approve bookings, and chat in Hindi/English on any Android phone.` |
| `/nan-c` (`nanC`) | `NAN-C \| Local & Offline-First Logistics AI Copilot \| ZAFTYS` | `Built for the highway. NAN-C runs locally on 4-12GB RAM phones and office hardware with Low/Medium/High compute modes and ₹0 token burn. Shipped inside ZAFTYS TMS.` |
| `/documents` (`documents`) | `Bilty & LR Software India \| Print Studio \| ZAFTYS` | `Generate branded 3-copy A4/Thermal Bilty, LR & GR tied to live trips and GST billing in ZAFTYS TMS (₹2,999/mo)—or use our free no-login online LR PDF maker now.` |
| `/use-cases` (`useCases`) | `Transport Software Use Cases India \| SME & Fleets \| ZAFTYS` | `How 10-50 truck SME transporters, multi-branch offices, brokers & bilty-heavy desks replace WhatsApp and Excel with ZAFTYS TMS (₹2,999/mo) + 0%-commission TranZfort.` |
| `/logistics` (`logistics`) | `3PL, Contract Logistics & Heavy FTL India \| ZAFTYS` | `Asset-backed 3PL, contract logistics, dedicated fleets & container road legs across India. Owned trucks first, labeled network overflow, one Amravati desk.` |
| `/logistics/corridors` (`corridors`) | `FTL Routes & Industrial Corridors India \| ZAFTYS` | `Active FTL corridors: Surat-Hazira to Nagpur/Chandrapur, Pune round-trips, Mumbai-Kolkata, Haldia, JNPT, Mundra & South India. Quote our desk or post free on TranZfort.` |
| `/free-tools` (`freeTools`) | `Free Indian Logistics Calculators & LR Maker \| ZAFTYS` | `8 free no-login logistics tools: Online LR/Bilty PDF Maker, 32ft SXL/MXL Calculator, Axle GVW Checker, Freight Rate, Diesel Escalation, e-Way Bill & GTA GST.` |

### 3.3 JSON-LD Structured Data Schema Injection (`src/lib/schema.ts`)
Inject and verify structured data so Google pulls **₹2,999/mo**, **₹0 / Free**, and **Local/National Freight Service Areas** directly into rich SERP snippets:

1. **`SoftwareApplication` Schema on `/zaftys-tms`, `/network/tranzfort`, and `/nan-c`:**
   - **`/zaftys-tms` (`softwareApplicationSchema`):**
     - `@type`: `"SoftwareApplication"`, `applicationCategory`: `"BusinessApplication"`, `operatingSystem`: `"Web, Windows, macOS, Android"`.
     - `offers`: Array of `Offer` objects with `priceCurrency: "INR"`:
       - Monthly: `price: "2999"`, `name: "ZAFTYS TMS Monthly (5 Seats + NAN-C)"`.
       - Annual: `price: "25000"`, `name: "ZAFTYS TMS Annual (5 Seats + NAN-C)"`.
     - `featureList`: Dispatch board, A4/Thermal LR & Bilty Print Studio, One-Push TranZfort Overflow, Fleet Maintenance, GST Billing, NAN-C AI Copilot.
   - **`/network/tranzfort` (`tranzfortSoftwareApplicationSchema`):**
     - `@type`: `"SoftwareApplication"`, `applicationCategory`: `"BusinessApplication"`, `operatingSystem`: `"Android, Web"`.
     - `offers`: `@type: "Offer"`, `price: "0"`, `priceCurrency: "INR"`, `description: "0% commission. Free to post up to 20 loads/day with 2-30 day validity."`.
     - **Important:** Remove any legacy `"broker fee"` wording from `tranzfortSoftwareApplicationSchema`!
   - **`/nan-c` (NEW `nanCSoftwareSchema`):**
     - `@type`: `"SoftwareApplication"`, `name`: `"NAN-C"`, `applicationCategory`: `"BusinessApplication"`, `operatingSystem`: `"Android, Windows, macOS, Web"` *(keep clean OS names strictly for Google's structured data parser; keep the `4-12GB RAM` spec in `description` and visible HTML text)*.
     - `offers`: `@type: "Offer"`, `price: "0"`, `priceCurrency: "INR"`, `description: "NAN-C runs locally on 4-12GB RAM phones and office hardware with Low/Medium/High compute modes at ₹0 token burn inside ZAFTYS TMS (₹2,999/mo), plus 1,000 monthly managed OCR credits and optional packs from ₹499."`.
     - Wire `nanCSoftwareSchema` into `src/pages/NancyAI.tsx` (or renamed `NanC.tsx`) `<SEO schema={[...]} />`.

2. **`LocalBusiness` + `ServiceArea` Schema on `/logistics`:**
   - Wire both `localBusinessSchema` (headquartered at Old Town, Badnera, Amravati, 444701, Maharashtra, India with NAP phone `+91-927-092-3581`) **and** `logisticsServiceSchema` (explicitly containing `areaServed` / `serviceArea` covering Maharashtra, Gujarat, West Bengal, Telangana, Karnataka, Tamil Nadu, and pan-India industrial corridors via `schemaAreaServed`) into `src/pages/logistics/LogisticsHub.tsx`'s `<SEO schema={[...]} />`.
   - This protects the physical freight desk's local Amravati/Vidarbha rankings and national industrial FTL SEO while the site scales its SaaS footprint.

### 3.4 Global Header Navigation Bifurcation
**Target files:** `src/lib/nav-config.ts` & `src/components/Navigation.tsx` *(and `src/components/layout/Header.tsx` if refactored into layout)*

To prevent software buyers and industrial freight shippers from bouncing, explicitly bifurcate the global top navigation into **two crystal-clear primary dropdowns**, followed by Pricing and Resources:

| Top-Level Item | Type | Dropdown Items / Destination |
| :--- | :--- | :--- |
| **Tech Stack** | Dropdown | • **ZAFTYS TMS** (`/zaftys-tms`)<br>• **TranZfort Marketplace** (`/network/tranzfort`)<br>• **NAN-C** (`/nan-c`)<br>• **Free Tools** (`/free-tools`)<br>*(Optional sub-links: Documents & Print Studio `/documents`, Use Cases `/use-cases`)* |
| **Freight Operations** | Dropdown | • **Corridors** (`/logistics/corridors`)<br>• **Fleet** (`/fleet`)<br>• **3PL Services** (`/logistics`)<br>*(Optional sub-links: Industries `/industries`, Become a Partner `/partner`)* |
| **Pricing** | Flat Link | `/pricing` |
| **Resources** | Dropdown | • **Operations Blog** (`/blog`)<br>• **Market Reports** (`/reports`)<br>• **Resources Hub** (`/resources`) |
| **Right-Side CTAs** | Actions | `Login` (`/login`) + `Book Demo` (`/contact?intent=demo`) |

---

## 4. Phase 2: Page-by-Page, Section-by-Section Marketing Copy Plan

> **Implementation Note — Mobile App Deep Linking (`TranZfortAppCta.tsx`):** Wherever a CTA says **"Download TranZfort Free"**, **"Download TranZfort & Post for Free"**, or **"Post a Free Load"**, use a universal link / mobile-aware smart routing CTA: on mobile devices (Android/iOS), open the Google Play Store listing (`externalLinks.tranzfortPlayStore`) directly rather than routing through an intermediate web page first; on desktop, route to `/network/tranzfort` or `tranzfort.com` with Play Store badge.

### Page 1: Homepage (`/`)
**Files:** `src/lib/home-copy.ts`, `src/lib/constants.ts`, `src/components/home/*`  
**Core Strategic Shift:** Lead with the dual-engine moat — **"Real Trucks. Real Logistics. Radical Transport Tech."** — surfacing the ₹2,999/mo TMS, 0%-commission TranZfort, and offline-capable NAN-C right in the hero alongside asset-backed 3PL credibility.

| Section | Current Gap | Proposed Copy & Structure |
| :--- | :--- | :--- |
| **1. Hero (`HomeHeroSection`)** | 100% 3PL focus; software & ₹2,999/mo price buried below the fold. | **Badge:** `Asset-Backed 3PL · ₹2,999/mo Agentic TMS · 0% Commission Marketplace`<br>**H1:** `Real Trucks. Real Logistics. Radical Transport Tech.` *(3 stacked lines)*<br>**Subheadline:** `We move heavy industrial freight across India. We also build the software that powers it: an Agentic TMS for ₹2,999/month, the zero-commission TranZfort marketplace, and offline-first NAN-C AI.`<br>**Tagline:** `Owned Fleet First · One-Push Overflow · Zero Per-Trip TMS Commissions`<br>**CTAs:**<br>1. Primary (Accent): `Book a TMS Demo` → `/zaftys-tms` (or `/contact?intent=demo`)<br>2. Secondary (Outline): `Post a Free Load` → TranZfort app / `/network/tranzfort`<br>3. Tertiary (WhatsApp): `Request Freight Quote` → WhatsApp |
| **1b. Trust Strip (`homeTrustStrip`)** | Misses disruptive price & quota anchors. | 6-item strip:<br>1. **`₹2,999/mo`** — `Agentic TMS · 5 Seats`<br>2. **`0% Commission`** — `TranZfort · 20 Loads/Day Free`<br>3. **`4–12GB RAM AI`** — `Offline-Ready NAN-C`<br>4. **`Own Fleet First`** — `Labeled Network Overflow`<br>5. **`Print Studio`** — `A4 / Thermal LR & Bilty`<br>6. **`60+ Years`** — `Corridor & Trucking Heritage` |
| **2. Operating Model (`HomeOperatingModelSection`)** | Strong ops credibility; keep and sharpen transition to software. | **Eyebrow:** `One operational desk`<br>**H2:** `We move freight. We run the desk.`<br>**Lead:** `One commercial relationship. Owned capacity when we have the truck, labeled partner overflow when the lane peaks—never silently blended.`<br>**Supporting:** `Not a broker that vanishes after booking. Not software built by people who have never waited at a weighbridge.`<br>**CTAs:** `Request Transportation` + `Explore 3PL Services` |
| **3. Platform (`HomePlatformSection`)** | Doesn't mention ₹2,999/mo, One-Push Overflow, Print Studio, or NAN-C. | **Eyebrow:** `ZAFTYS TMS · Live SaaS`<br>**H2:** `Enterprise Agentic TMS. ₹2,999/Month. Zero Per-Trip Commissions.`<br>**Lead:** `Stop overpaying for bloated cloud ERP. ZAFTYS TMS gives your dispatch desk A4/Thermal LR & Bilty printing, GST billing, fleet maintenance, One-Push TranZfort overflow, and offline-ready NAN-C—with 5 seats included.`<br>**Card H3:** `The exact system our Amravati desk dispatches on daily.`<br>**Bullets:** `• ₹2,999/mo or ₹25,000/yr (Save ~30%)` · `• One-click push from TMS to free TranZfort` · `• Offline-ready NAN-C included`<br>**CTAs:** `Explore ZAFTYS TMS` → `/zaftys-tms` · `See Pricing` → `/pricing` |
| **4. Network (`HomeNetworkSection`)** | Legacy `"broker fee to truckers"` copy; polite tone. | **Eyebrow:** `TranZfort · 0% Commission Marketplace`<br>**H2:** `ZAFTYS operates. TranZfort connects—at 0% commission.`<br>**Lead:** `Stop losing 10-24% on hidden brokerage margins. Post 20 loads a day for free with 2 to 30-day validity directly on the TranZfort Android app—with in-app chat, load cards, and Hindi/English voice support.`<br>**Card H3:** `20 free loads/day. 2–30 day validity. Zero hidden fees.`<br>**CTAs:** `Download TranZfort Free` + `Explore TranZfort` → `/network/tranzfort` |
| **5. Industries (`HomeIndustriesSection`)** | Solid vertical credibility. | Keep 4 featured verticals (Cement, Steel & Metals, Coal & Mining, Manufacturing) with cross-link to `/logistics/corridors`. |
| **6. Insights & Free Tools (`HomeInsightsSection`)** | Misses the 8 Free No-Login Tools. | Add a prominent **`Free Logistics Tools (No Login)`** card linking to `/free-tools` alongside Intelligence and Market Reports. |
| **7. Final CTA (`HomeFinalCtaSection`)** | Only pushes freight quotes. | **H2:** `Move freight or upgrade your transport OS today.`<br>**Lead:** `Start ZAFTYS TMS at ₹2,999/mo, post 20 free loads/day on TranZfort, or indent industrial freight with our Amravati desk.`<br>**CTAs:** `Book TMS Demo` · `Post a Free Load` · `Request Freight Quote` |

---

### Page 2: ZAFTYS TMS (`/zaftys-tms`)
**Files:** `src/pages/Technology.tsx`, `src/lib/technology-hub-copy.ts`, `src/lib/page-hero-copy.ts`  
**Core Fix:** Wire `Technology.tsx` directly to the new hero copy, elevate **₹2,999/mo** and **One-Push Overflow** into the hero, and replace `"Login to portal"` as the primary CTA.

| Section | Current Gap | Proposed Copy & Structure |
| :--- | :--- | :--- |
| **1. Hero** | Renders stale `pageHeroCopy.technology`; primary CTA is invite-only `"Login to portal"`. | **Badge:** `ZAFTYS TMS · Live · ₹2,999/mo (5 Seats + NAN-C)`<br>**H1:** `Enterprise Agentic TMS. ₹2,999/Month. Zero Per-Trip Commissions.`<br>**Lead:** `Stop overpaying for cloud software. ZAFTYS TMS gives your dispatch desk full control: A4/Thermal LR and Bilty printing, GST billing, fleet registries, One-Push Overflow directly to the free TranZfort marketplace, and offline-ready NAN-C—all in one flat plan (₹25,000/yr).`<br>**CTAs:**<br>1. Primary (Accent): `Start Your ₹2,999/mo Subscription` → `/contact?intent=demo&plan=monthly`<br>2. Secondary (On-dark outline): `See Transparent Pricing` → `/pricing`<br>3. Subtle link below: `Existing workspace? Login at app.zaftys.com →` |
| **2. Hero Feature Callout ("One-Push Overflow")** | Currently buried and wrongly labeled "roadmap". | **Dedicated Highlight Strip immediately below Hero:**<br>**Eyebrow:** `LIVE INTEGRATION · ZERO DOUBLE DATA ENTRY`<br>**H2:** `One-Push Overflow: Push Open Loads from ZAFTYS TMS to TranZfort in One Click.`<br>**Body:** `Don't do data entry twice. When your own fleet is booked out, push any open TMS indent directly to the 0%-commission TranZfort marketplace with one click—keeping your trip record, LR, and GST billing unified.` |
| **3. Intro Pillars ("What it is")** | Needs updated pricing + One-Push Overflow + local NAN-C. | 4 Pillars:<br>1. **`₹2,999/mo · 5 Seats Included`** — Flat org pricing (₹25,000/yr). Zero per-trip commissions or per-truck tax.<br>2. **`A4 & Thermal Print Studio`** — Branded 3-copy LR/Bilty, branch series, ePOD, and GST billing.<br>3. **`One-Push TranZfort Overflow`** — Live 1-click overflow publishing to 0%-commission market trucks.<br>4. **`Offline-Ready NAN-C`** — Runs locally on 4–12GB RAM phones & office hardware (₹0 burn) + 1,000 managed OCR credits/mo. |
| **4. 10-Step Workflow & Core Modules** | Missing dedicated Print Studio & NAN-C modules in the alternating stack. | Showcase **6 modules** with live WebM/WebP captures:<br>01. **Command Center, Live Dispatch & One-Push Overflow**<br>02. **Documents & Print Studio (A4/Thermal LR & Bilty)** → `/documents`<br>03. **NAN-C Copilot (4–12GB RAM Local + Managed OCR)** → `/nan-c`<br>04. **Tracking, Shipper Portal & Public Links** → `/zaftys-tms/tracking`<br>05. **Fleet Registry, Compliance & Maintenance** → `/zaftys-tms/fleet-management`<br>06. **Logistics APIs & Tally/ERP Readiness** → `/zaftys-tms/apis` |
| **5. Product Walkthroughs (`#downloads`)** | Line 278 wrongly claims overflow publish is "on the roadmap". | **Remove the roadmap disclaimer.** Replace with: *"Live walkthroughs from ZAFTYS TMS: dispatch board with One-Push TranZfort overflow, A4/Thermal Print Studio LR/Bilty, and NAN-C copilot."* |
| **6. Buyers, FAQs & Final CTA** | Add direct links to `/use-cases` and `"Start Your ₹2,999/mo Subscription"`. | Update FAQs to confirm One-Push Overflow is live and link to all 4 `/use-cases/*` pages. |

---

### Page 3: Pricing (`/pricing`)
**File:** `src/pages/Pricing.tsx`  
**Updates Required:**
1. **TranZfort Card (`₹0 / Always Free`):** Add explicit quota bullets:
   - **`0% commission — zero hidden brokerage margins`**
   - **`Post up to 20 loads/day with 2 to 30-day validity`**
   - **`No listing fees, no search fees, no forced memberships`**
   - **`Live One-Push Overflow directly from ZAFTYS TMS`**
2. **Update FAQ #6:** Replace the old "separate login / roadmap" text with:
   - *Q: "Can I push open loads from ZAFTYS TMS directly to TranZfort?"*
   - *A: "Yes. One-Push Overflow is live—push open loads directly from your ZAFTYS TMS dispatch board to the 0%-commission TranZfort marketplace with one click, without doing data entry twice."*
3. **Add Competitor Comparison Table:** **WhatsApp + Excel** vs. **Legacy Enterprise TMS (₹15k–₹50k/mo + per-truck fees)** vs. **ZAFTYS TMS (₹2,999/mo flat · 5 seats + NAN-C + One-Push Overflow)**.
4. **Add WhatsApp Activation CTA:** `"Start on WhatsApp"` alongside `"Book 15-Min Live Demo"`.

---

### Page 4: TranZfort Marketplace (`/network/tranzfort`)
**Files:** `src/pages/Network.tsx`, `src/lib/page-hero-copy.ts`, `src/components/TranZfortScreensCarousel.tsx`  
**Core Strategic Shift:** Aggressively attack hidden brokerage margins (10–24%) and forced memberships, hardcode **0% commission**, **20 loads/day**, and **2 to 30-day validity**, and purge all legacy `"broker fee"` copy.

| Section | Current Gap | Proposed Copy & Structure |
| :--- | :--- | :--- |
| **1. Hero** | Too polite; still mentions `"broker fee to truckers"`. | **Badge:** `TranZfort Android App · 0% Commission Load & Truck Marketplace`<br>**H1:** `The Zero-Commission Marketplace for Bharat's Shippers & Truckers.`<br>**Subheadline / Lead:** `Stop losing 10-24% on hidden brokerage margins. Post 20 loads a day for free directly to the TranZfort network with zero hidden fees and zero forced memberships.`<br>**CTAs:** `Download TranZfort & Post for Free` (Primary, Google Play) + `Post a Load on WhatsApp` (Secondary) |
| **2. Trust Pulse (4-item strip)** | Item 4 says `"Broker fee — On trucker bookings"`. | 1. **`0% Commission`** — `Zero hidden margins`<br>2. **`20 Loads / Day`** — `Free daily posting quota`<br>3. **`2–30 Day Validity`** — `Flexible load duration`<br>4. **`Hindi & English TTS`** — `Built for mid-range Android` |
| **3. Inside the App (`#explore-app`)** | Old 4-screen `Join / Search / Browse / Book` carousel. | **H2:** `Post 20 Loads a Day. 2 to 30-Day Validity. Built for Mid-Range Android.`<br>**Lead:** `In-app chat with embedded load cards, instant distance & route estimates, booking approvals, and LR/POD uploads with full Hindi/English text-to-speech support.`<br>Swap carousel to the **2026 walkthrough screens** (`02-supplier-home-post-load`, `07-create-supplier-load`, `06-in-app-chat`, `03/04` Find & Load Detail, Booking Approve/Reject, LR/POD proof). |
| **4. Benefits & Feature List ("What You Get at 0% Commission")** | Repeats `"We charge a broker fee"` 3 times. | **H2:** `0% Commission. No Listing Fees. No Search Fees. No Forced Memberships.`<br>6 Hardcoded Feature Cards:<br>1. **`20 Free Loads/Day (2–30 Day Validity)`** — Post daily industrial or spot loads without paying listing fees or forced annual subscriptions.<br>2. **`Stop Losing 10–24% to Hidden Margins`** — Connect directly with shippers and verified truck owners at 0% commission.<br>3. **`In-App Chat + Embedded Load Cards`** — Negotiate and confirm with route, weight, and rate cards pinned inside chat—no messy WhatsApp screenshots.<br>4. **`One-Click Booking Approvals & LR/POD Uploads`** — Review trucker KYC/RC docs, approve bookings, and collect LR/POD photo proofs inside the app.<br>5. **`Built for Mid-Range Android + Hindi/English TTS`** — Lightweight UI with Hindi and English text-to-speech read-aloud built for highway drivers and dispatchers.<br>6. **`Live One-Push Overflow from ZAFTYS TMS`** — Running a transport office? Push open loads from ZAFTYS TMS straight to TranZfort in one click. |
| **5. Bridge to ZAFTYS TMS** | Missing upsell bridge. | **H2:** `Need Full Dispatch, Bilty Printing & Billing? Pair with ZAFTYS TMS.`<br>**Body:** `Push overflow loads from ZAFTYS TMS to TranZfort in one click, and run A4/Thermal LR Print Studio, GST billing, fleet compliance, and offline NAN-C for ₹2,999/mo.`<br>**CTA:** `Explore ZAFTYS TMS (₹2,999/mo)` → `/zaftys-tms` |

---

### Page 5: NAN-C (`/nan-c`, 301 from `/nancy-ai`)
**File:** `src/pages/NancyAI.tsx`  
**Core Strategic Shift:** Position **NAN-C** as **the offline-first, highway-ready logistics AI copilot** running locally on **4GB to 12GB RAM Android phones and office hardware** with **Low / Medium / High compute modes**.

| Section | Current Gap | Proposed Copy & Structure |
| :--- | :--- | :--- |
| **1. Hero** | Uses legacy `"Nancy AI"` branding and is too conservative on mobile/offline highway capability. | **Badge:** `NAN-C · Local & Offline-First Copilot · Shipped in ZAFTYS TMS`<br>**H1:** `NAN-C: The Logistics AI Copilot That Doesn't Need 5G.`<br>**Lead:** `Indian highways have dead zones. Cloud-only AI fails when the signal drops and burns tokens on every query. NAN-C is a local small-LLM built to run directly on 4GB to 12GB RAM phones and office hardware with ₹0 token burn—backed by 1,000 monthly managed credits for deep Bilty/POD OCR.`<br>**CTAs:** `See NAN-C in Action` (Primary) + `View AI Credit Packs (from ₹499)` (Secondary) |
| **2. Desktop + Phone Chat (`AgentChatMediaPair`)** | Good visuals; add real highway/desk prompts. | **Heading:** `Run the TMS from chat—on 4–12GB RAM phones or office desktops.`<br>Add 3 live prompt chips:<br>• *"Which shipments are delayed past plant gate window today?"*<br>• *"Extract consignor, weight, and LR number from this bilty photo."*<br>• *"Draft a pending POD reminder for trips delivered >5 days ago."* |
| **3. Adjustable Compute Modes (Low / Medium / High) + 3-Mode Economics** | Missing explicit Low / Medium / High compute tiering. | **H2:** `Adjustable Compute Modes (Low / Medium / High) + 3-Mode AI Economics`<br>**Lead:** `Adjust NAN-C's compute mode based on your device RAM (4GB to 12GB) and task complexity. Get fast lookups and operational Q&A with ₹0 token burn on local hardware, or tap managed premium credits for deep Bilty/POD OCR.`<br>3 Cards:<br>1. **`Local Small-LLM (₹0 Token Burn)`** — Runs directly on 4–12GB RAM Android phones & office hardware with **Low / Medium / High compute modes** for offline-capable Q&A and fast trip lookups.<br>2. **`Managed Premium Credits (Included in ₹2,999/mo)`** — 50 credits/day & 1,000 credits/month included for deep Bilty/POD OCR and structured summaries. Packs: S (₹499), M (₹1,199), L (₹2,999).<br>3. **`Bring Your Own Key (BYOK)`** — Plug in your own provider API key for custom models and direct volume billing. |
| **4. Human-in-the-Loop & Zero-Lock Guarantee** | Strong trust section; keep. | Emphasize **`Read freely. Approve before writing. Core TMS never locks when credits hit zero.`** |

---

### Page 6: Documents & Print Studio (`/documents`)
**File:** `src/pages/Documents.tsx`  
**Updates:**
1. Update Card #1 to **`A4, Thermal & 3-Copy Print Ready`** (*"Generate Consignor, Consignee, Driver, and Office copies formatted cleanly for A4 laser, 2-up A5, or thermal printers."*).
2. Add bottom conversion bar below comparison table: `Try Free LR Maker (No Login)` → `/free-tools/lr-bilty-generator` + `Unlock Print Studio + Full TMS (₹2,999/mo)` → `/pricing`.

---

### Page 7: Freight Desk / Logistics Hub (`/logistics` + 5 Service Leaves)
**Files:** `src/pages/logistics/LogisticsHub.tsx`, `src/lib/logistics-hub-copy.ts`  
**Role:** Preserve heavy industrial credibility ("axle reality", "weighbridge discipline", "Own vs Network labeled") + inject `LocalBusiness` and `ServiceArea` JSON-LD schema (§3.3).  
**Additions:**
1. Add compact **"Powered by ZAFTYS TMS"** visibility proof strip.
2. Add **"Need Immediate Spot Trucks?"** callout linking to 0%-commission `/network/tranzfort`.

---

## 5. Phase 3: Content Structure & Internal Interlinking Funnels

### 5.1 Blogs (27+ Posts) → 4 Intent-Matched Mid-Article CTA Boxes
**File:** `src/components/blog/BlogPostLayout.tsx`  
Replace the anti-SaaS default `"Need trucks, not another login"` with 4 deterministic mid-article CTA variants mapped by blog slug/category:

| Blog Cluster | Mid-Article CTA Box | Destination |
| :--- | :--- | :--- |
| **A. TMS, Dispatch, Indent Management & Vehicle Verification** | **Managing manual indents?** ZAFTYS TMS automates dispatch, A4/Thermal bilty printing, and One-Push TranZfort overflow with built-in offline NAN-C for just **₹2,999/mo (5 seats)**. | `[Explore ZAFTYS TMS]` → `/zaftys-tms` |
| **B. Bilty, GST, ePOD, e-Way Bill & Billing** | **Stop losing 30 days chasing paper biltys.** Generate branded 3-copy LRs tied directly to trips, ePODs, and GST 5% RCM / 18% FCM billing in ZAFTYS Print Studio—or test our free no-login LR maker now. | `[Try Free LR Maker]` → `/free-tools/lr-bilty-generator` + `[Print Studio]` → `/documents` |
| **C. Load Marketplaces, Return Loads & Spot Market** | **Stop losing 10-24% on hidden brokerage margins.** Post up to 20 loads a day for free (2–30 day validity) on the **0%-commission TranZfort marketplace** today. | `[Explore TranZfort Free]` → `/network/tranzfort` |
| **D. Heavy Cargo, Axle/GVW, Containers & Contracts** | **Need axle-compliant capacity on this lane?** Share origin, destination, and weekly volume with our Amravati desk: owned fleet first, labeled partner overflow, GST billing, and TMS visibility. | `[Request Freight Quote]` → WhatsApp / `/contact?intent=quote` |

### 5.2 Corridor Pages (`/logistics/corridors/:slug`) → Dual Freight + TranZfort Funnel
**File:** `src/pages/logistics/CorridorLeaf.tsx`  
Insert a 2-column dynamic action callout using `{corridor.shortName}`:
- **Card 1 (Contracted Desk):** *"Indent {corridor.shortName} with the ZAFTYS Desk — Owned fleet first, labeled network overflow, GST billing & live TMS tracking."* → `[WhatsApp This Lane]`
- **Card 2 (Immediate Marketplace):** *"Need immediate capacity on {corridor.shortName}? Post up to 20 loads/day for free on the **0%-commission TranZfort Marketplace** (2–30 day validity) and get direct bids today."* → `[Post Free on TranZfort]` (`/network/tranzfort`)

### 5.3 Free Tools (`/free-tools/*`) → TMS Upgrade Bar
Add consistent bottom bar across all 8 no-login calculators:
> **Running 10+ trips a week?** Automate LR/Bilty series, GST billing, One-Push TranZfort overflow, and offline NAN-C inside **ZAFTYS TMS** for **₹2,999/month (5 seats)**. → `[See Pricing]` · `[Book Demo]`

---

## 6. Founder Confirmations (Locked)

- [x] **NAN-C Rebrand & Hardware:** Official name is **`NAN-C`** (`/nan-c`, 301 redirect from `/nancy-ai`). Confirmed live on **4–12GB RAM Android phones & office hardware** with **Low / Medium / High compute modes** (₹0 local token burn).
- [x] **TranZfort Monetization & Quotas:** Confirmed **strictly 0% commission / 100% Free** with **20 loads/day** and **2 to 30-day validity**. Purge all legacy `"broker fee"` strings site-wide.
- [x] **One-Push Overflow (TMS → TranZfort):** Confirmed **live today**. Remove all "roadmap" disclaimers and feature in `/zaftys-tms` hero.
- [x] **JSON-LD Schemas:** Inject `SoftwareApplication` (₹2,999 & Free tiers; clean `operatingSystem` strings) on `/zaftys-tms`, `/network/tranzfort`, `/nan-c`; inject `LocalBusiness` + `ServiceArea` on `/logistics`.
- [x] **Global Header Navigation:** Bifurcate into **Tech Stack** (`ZAFTYS TMS`, `TranZfort Marketplace`, `NAN-C`, `Free Tools`) and **Freight Operations** (`Corridors`, `Fleet`, `3PL Services`).
- [x] **Competitor Attack Copy:** Use explicit `"Stop losing 10-24% on hidden brokerage margins..."` lead on TranZfort.

---

## 7. Implementation Roadmap (Execution Order)

| Priority | Task | Target Files |
| :---: | :--- | :--- |
| **P0** | **NAN-C Rebrand Migration (20 files):** Rename `"Nancy AI"` → `"NAN-C"`, migrate canonical route `/nancy-ai` → `/nan-c` with 301 redirect, update sitemap, `.htaccess`, predeploy checks, and `AgenticSurfacesBand` hardware copy (see §8) | All 20 files listed in §8 |
| **P0** | Purge all `"broker fee"` strings + enforce **0% commission / 20 loads/day / 2–30 day validity** + standardize `TranZfort` casing | `src/lib/constants.ts`, `src/pages/Network.tsx`, `src/pages/Pricing.tsx`, `src/lib/home-copy.ts`, `src/lib/page-seo.ts` |
| **P0** | Sync `index.html` fallback meta + update `src/lib/page-seo.ts` + add `/tms` → `/zaftys-tms` redirect | `index.html`, `src/lib/page-seo.ts`, `src/App.tsx` |
| **P0** | Inject/upgrade JSON-LD schemas: `SoftwareApplication` (`₹2,999` & `₹0` offers, clean `operatingSystem` strings) on `/zaftys-tms`, `/network/tranzfort`, `/nan-c`; `LocalBusiness` + `ServiceArea` on `/logistics` | `src/lib/schema.ts`, `src/pages/Technology.tsx`, `src/pages/Network.tsx`, `src/pages/NancyAI.tsx`, `src/pages/logistics/LogisticsHub.tsx` |
| **P0** | Bifurcate Global Header Navigation into **Tech Stack** & **Freight Operations** dropdowns | `src/lib/nav-config.ts`, `src/components/Navigation.tsx` |
| **P1** | Fix `Technology.tsx` hero bug + elevate **₹2,999/mo** & **Live One-Push Overflow** + remove roadmap disclaimers on TMS & Pricing | `src/pages/Technology.tsx`, `src/lib/technology-hub-copy.ts`, `src/lib/page-hero-copy.ts`, `src/pages/Pricing.tsx` |
| **P1** | Overhaul Homepage hero, trust strip, Platform & Network sections + Free Tools card | `src/lib/home-copy.ts`, `src/lib/constants.ts`, `src/components/home/*` |
| **P1** | Overhaul `/network/tranzfort` with 10–24% brokerage attack copy, 20 loads/day, 2–30 day validity + swap carousel to 2026 walkthrough stills + mobile-direct Play Store deep linking on `TranZfortAppCta` | `src/pages/Network.tsx`, `src/components/TranZfortScreensCarousel.tsx`, `src/components/TranZfortAppCta.tsx` |
| **P1** | Overhaul `/nan-c` (`src/pages/NancyAI.tsx`) with `"Doesn't Need 5G"`, 4–12GB RAM phone/office local compute, Low/Medium/High compute modes | `src/pages/NancyAI.tsx` |
| **P2** | Roll out 4 intent-matched mid-article CTAs on blogs + Dual Freight/TranZfort callout on corridor pages + Free Tools upgrade bar | `src/components/blog/BlogPostLayout.tsx`, `src/pages/logistics/CorridorLeaf.tsx`, `src/pages/FreeTools.tsx` |
| **P2** | Run full `npm run build` (sitemap + Vite + Playwright prerender) and verify meta tags + JSON-LD across `dist/*/index.html` | `scripts/prerender.mjs`, `dist/` |

---

## 8. NAN-C Rebrand Audit & Complete File-by-File Checklist (20 Files)

Full codebase grep (`src/`, `scripts/`, `public/.htaccess`) for `"Nancy AI"` / `/nancy-ai` identified **20 files** that must be updated together so no legacy `"Nancy AI"` text, broken link, or hardware mismatch remains:

### 8.1 Routing, Sitemap & Server Redirects (5 Files)
| File | Lines | Exact Action |
| :--- | :--- | :--- |
| `src/lib/site-paths.ts` | L28, L36–37 | Set canonical `nanC: "/nan-c"` (keep deprecated alias or update all `paths.nancyAi` imports cleanly; update `ai: "/nan-c"`). |
| `src/App.tsx` | L43, L175, L185 | Serve `/nan-c` as canonical route; add `<Route path="/nancy-ai" element={<Navigate to="/nan-c" replace />} />`; point `/intelligence/ai` → `/nan-c`. |
| `public/.htaccess` | L45, L83 | Update `^intelligence/ai/?$` → `/nan-c`; add `RewriteRule ^nancy-ai/?$ /nan-c [R=301,L,QSA]`; add `nan-c` to SPA rewrite allowlist on L83. |
| `scripts/generate-sitemap.mjs` | L104 | Replace `{ path: "/nancy-ai", ... }` with `{ path: "/nan-c", ... }`. |
| `scripts/predeploy-check.mjs` | L84 | Replace `"/nancy-ai"` with `"/nan-c"`. |

### 8.2 Navigation, Meta SEO & Structured Data (4 Files)
| File | Lines | Exact Action |
| :--- | :--- | :--- |
| `src/lib/nav-config.ts` | L40, L118 | Rename `"Nancy AI (Agentic)"` and `"Nancy AI"` → `"NAN-C"` (path `/nan-c`). |
| `src/components/Navigation.tsx` | L43 | Update active-state check to match `/nan-c`. |
| `src/lib/page-seo.ts` | L8, L28, L53, L138, L145–149 | Replace all 5 `"Nancy AI"` occurrences with `"NAN-C"` (home, technologyHub, technology, pricing, and `nanC` entry). |
| `src/lib/schema.ts` | L366 + new export | Update `pricingSoftwareSchema` description to `"NAN-C"`; add `nanCSoftwareSchema` (`operatingSystem: "Android, Windows, macOS, Web"`, 4–12GB RAM in `description`). |

### 8.3 Product & Marketing Pages (8 Files)
| File | Lines | Exact Action |
| :--- | :--- | :--- |
| `src/pages/NancyAI.tsx` | L14–190 | Full copy rebrand to **`NAN-C`** (badge, H1, lead, FAQs, breadcrumbs, `?topic=nan-c`, CTA buttons) + add 4–12GB RAM phone/office local compute & Low/Medium/High compute modes + wire `nanCSoftwareSchema`. |
| `src/pages/Pricing.tsx` | L17, L39, L190, L224, L253, L302 | Replace all 6 `"Nancy AI"` occurrences with `"NAN-C"` (including `"NAN-C Credit Packs"` and FAQ #1 & #5). |
| `src/pages/Technology.tsx` | L142, L275, L278, L298 | Replace all 4 `"Nancy AI"` occurrences with `"NAN-C"` (and remove L278 roadmap disclaimer). |
| `src/lib/technology-hub-copy.ts` | L13, L26 | Replace `"Nancy AI"` with `"NAN-C"`. |
| `src/pages/Documents.tsx` | L137 | Change `"Nancy AI Bilty/POD OCR"` → `"NAN-C Bilty/POD OCR"`. |
| `src/pages/UseCases.tsx` | L44, L109 | Change `"Nancy AI POD OCR"` / `"Nancy AI OCR"` → `"NAN-C POD OCR"` / `"NAN-C OCR"`. |
| `src/pages/Contact.tsx` | L448 | Change `<option>Nancy AI (OCR + Approvals)</option>` → `<option>NAN-C (OCR + Approvals)</option>`. |
| `src/lib/about-page-copy.ts` | L21, L68 | Replace `"Nancy AI"` with `"NAN-C"`. |

### 8.4 Shared Components, Interlinks & Promo Banners (3 Files)
| File | Lines | Exact Action |
| :--- | :--- | :--- |
| `src/components/AgenticSurfacesBand.tsx` | L32 | **Double fix:** Replace `"Built-in Local Small-LLM Nancy AI runs on office hardware at ₹0 burn"` with `"Built-in Local Small-LLM NAN-C runs on 4–12GB RAM phones & office hardware at ₹0 burn"`. |
| `src/components/blog/BlogHubInterlinkBand.tsx` | L69 | Change `"Nancy AI (POD & Bilty OCR)"` → `"NAN-C (POD & Bilty OCR)"` (linking to `/nan-c`). |
| `src/lib/ad-slots-config.ts` | L65, L132 | Replace `"Nancy AI"` with `"NAN-C"` in internal promo cards. |
