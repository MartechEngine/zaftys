# ZAFTYS + TranZfort: Master SEO, Product Positioning, Monetization & Website Improvement Blueprint (`review-improvement.md`)

**Status:** Locked Strategic Plan (`PLAN-TAB-1` + `PLAN-TAB-2` + `PLAN-TAB-3`) — Expanded Dec 2026  
**Branch:** `SEO-content-improvement-dec-26` (Local planning & execution branch)  
**Primary Domain:** `https://zaftys.com` (Demand Gen, Transport OS SaaS, Freight Desk, Free Tools & Ad Monetization)  
**App Domain:** `https://app.zaftys.com` (ZAFTYS TMS)  
**Network Domain:** `https://www.tranzfort.com` (TranZfort Supplier & Trucker Marketplace)  
**Primary Geography:** India (90%+ of current organic clicks; Old Town, Badnera, Amravati, 444701, Maharashtra ops desk)  
**Legal & Brand Entity Lock (Updated Dec 2026 — see [`brand-entity-and-legal-name-plan.md`](./brand-entity-and-legal-name-plan.md)):** Public brand & trademark target = **`ZAFTYS`** (bare brand — NEVER dilute `<title>`, `<h1>`, or `Organization.name` with the full corporate name) | Registered legal entity = **`ZAFTYS LOGISTICS SOLUTIONS PVT LTD`** (`ZAFTYS Logistics Solutions Pvt Ltd` in footer/legal/schema `legalName`) | All `<title>` tags end with `| ZAFTYS`.

> **Governance & Precedence (Dec 2026 Lock — Pricing Updated 2026-12-10):**
> - **Pricing Model Lock (`2026-12-10` — Supersedes earlier `₹2,999/mo or ₹25,000/yr` + AI Credit Packs pricing in this doc):**
>   - **TranZfort:** Always Free (`₹0` / 0% commission forever).
>   - **ZAFTYS TMS Solo (Free Forever):** `₹0` — 1 user (single user) + **Unlimited Free Local Running NAN-C AI** (on-device LLM, ₹0 token burn). Direct CTA → `https://app.zaftys.com`.
>   - **ZAFTYS TMS Team:** `₹2,999/month` — 5 seats + Unlimited Local LLM + built-in **Gemini Cloud AI** + **BYOK** (Bring Your Own Key). *(`₹25,000/yr` annual plan and `NAN-C Credit Packs` retired.)*
>   - **ZAFTYS TMS Enterprise:** Custom pricing for multi-branch fleets, ERP/API integrations, and custom/private AI deployment.
>   - **Marketing Copy Lock:** Double down on **"Free TMS with Unlimited Free Local Running LLM."**
> - **Supersedes:** Aug 2026 Logistics-first Home Hero & 6-item Nav lock in `docs/rewamp.md` (pivots Home to Dual-Door Transport OS SaaS + Freight Desk and streamlines top nav to 5 pillars + `Login` + `Book Demo`), and supersedes *"Do not fill gutters with ads"* in `docs/blog-report-layout-design.md` §3.2 **strictly for Zone B** (`/blog/*`, `/resources/*`).
> - **Preserves (HARD LOCKS):**
>   1. `docs/SEO-improvement-22-8-26.md` HARD LOCK — keep all 5 rich `/logistics/*` service leaves (`3pl-transportation`, `contract-logistics`, `dedicated-fleet`, `industrial-freight`, `container-transportation`) indexable; never 301-retire them.
>   2. `docs/Geo-SEO.md` — keep all 7 live `/logistics/corridors/*` pages, single Amravati HQ NAP, no fake city branch NAPs, no thin `/cities/*` doorway pages, never silently blend Own Fleet vs. TranZfort Network capacity.
>   3. `docs/zaftys-intelligence-methodology.md` — statutory accuracy and honest workshop labeling stay intact, but disclaimers move to the bottom *"About this guide"* footer so top-of-page SERP snippets remain high-CTR.
>   4. `docs/Email-receive-traffic-tracking-v2.md` — live stack is **GA4 (`G-C60VD30CK4`) + Microsoft Clarity + Hostinger PHP APIs (`contact.php`, `partner.php`, `careers.php`, `newsletter.php`)**; extend existing event names rather than breaking dashboards.

### Companion Specification Docs (Dec 2026 Suite)
- [`docs/keywords-bank.md`](./keywords-bank.md) — Master 13-cluster keyword bank with P0/P1/P2 priority & target URLs
- [`docs/free-tools-spec.md`](./free-tools-spec.md) — Functional, math, UI, SEO & ad-slot spec for all 8 `/resources/*` tools
- [`docs/page-copy-and-ia-blueprint.md`](./page-copy-and-ia-blueprint.md) — Section-by-section wireframe, copy, CTAs, meta & schema for Zone A pages
- [`docs/blog-audit-and-interlink-map.md`](./blog-audit-and-interlink-map.md) — Audit of all 27 live blogs, CTR rewrites, visual assets & 5-Hub interlink matrix
- [`docs/adsense-and-sponsor-monetization.md`](./adsense-and-sponsor-monetization.md) — Zone A/B ad rules, `SmartAdSlot` spec, AdSense checklist & B2B sponsor kit
- [`docs/code-writing-rules-dec-26.md`](./code-writing-rules-dec-26.md) — Engineering, SEO, CWV, prerender & truth guardrails for coding agents
- [`docs/brand-entity-and-legal-name-plan.md`](./brand-entity-and-legal-name-plan.md) — `ZAFTYS` bare-brand/trademark ownership + `ZAFTYS LOGISTICS SOLUTIONS PVT LTD` rollout map
- [`docs/todo-dec-26.md`](./todo-dec-26.md) — Master phased execution checklist
- [`docs/agent-log.dec-26.md`](./agent-log.dec-26.md) — Decision log & session handoff ledger
- [`docs/product-visuals-and-positioning-review-dec-26.md`](./product-visuals-and-positioning-review-dec-26.md) — TMS/TranZfort snap→GIF/video plan, live feature shot list, agentic/SSO truth boundaries & underselling audit
- [`docs/new-sitemap.dec-26.md`](./new-sitemap.dec-26.md) — Microscopic canonical sitemap (93 URLs), Zone A/B, redirects, nav IA, exclusions & sync checklist

---

## 1. Baseline Performance Audit, Issues & Strategic Gaps

### 1.1 Google Search Console Baseline (3-Month Snapshot: Sep 3 – Dec 2, 2026)
- **Total Search Performance:** 211 clicks | 18,135 impressions | ~1.16% avg CTR
- **Impression Growth Trajectory:** Scaled from ~50–150 impressions/day (Sept 2026) to **470–753 impressions/day** (late Nov / early Dec 2026).
- **Device Split (`Devices.csv`):**
  - Desktop: 127 clicks | 10,311 impressions | 1.23% CTR | Avg Pos 7.45
  - Mobile: 84 clicks | 7,740 impressions | 1.09% CTR | Avg Pos 8.34
  - Tablet: 0 clicks | 84 impressions | 0% CTR | Avg Pos 7.93
- **Geography Split (`Countries.csv`):**
  - **India:** 190 clicks | 14,017 impressions | 1.36% CTR | Avg Pos 6.05
  - **Non-India Leakage:** ~4,118 impressions (22.7%) outside India (e.g., US: 1,502 impr / 3 clicks / 0.2% CTR; UK: 214 impr / 1 click; Brazil: 174 impr / 0 clicks).

### 1.2 Top Performing & Under-Monetized Pages (`Pages.csv`)

| Page URL | Clicks | Impressions | CTR | Avg Pos | Diagnosis |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits` | 40 | 2,054 | 1.95% | 4.14 | #1 traffic driver, but page states ZAFTYS does not claim own hydraulic fleet; unmonetized demand. |
| `/blog/india-axle-load-gvw-limits-heavy-freight` | 32 | 3,088 | 1.04% | 6.70 | Huge impression volume, weak CTR; needs quick-answer chart + calculator + CTA. |
| `/blog/truck-freight-rates-india-cost-rate-benchmarking-guide` | 25 | 2,517 | 0.99% | 8.28 | High commercial intent, low CTR; beaten by interactive calculators & dated rate tables. |
| `/industries/steel-metals` | 22 | 1,224 | 1.80% | 6.78 | High-intent commercial page; strong click efficiency. |
| `/industries/cement` | 14 | 243 | **5.76%** | 10.40 | Highest CTR among industrial pages despite Page 2 rank. |
| `/blog/chemical-hazchem-transportation-india-peso-trem-tanker-safety` | 13 | 1,250 | 1.04% | 4.64 | Strong Page 1 rank, low CTR. |
| `/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide` | 11 | 948 | 1.16% | 5.01 | Strong rank; missing interactive GST decision flow & Print Studio upsell. |
| `/blog/32-feet-container-truck-dimensions-payload-sxl-mxl-guide` | 7 | 2,065 | **0.34%** | 6.55 | **Biggest CTR leak on site.** Snippet shows tags/asterisks/caveats instead of `32×8×8 ft, 7–18T`. |
| `/blog/5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide` | 0 | 696 | 0.00% | 7.64 | Page 1 visibility, 0 clicks due to vague title & lack of direct TMS hook. |
| `/reports/digital-freight-matching-market-2027-2036` | 0 | 410 | 0.00% | 31.68 | Non-converting global market report attracting irrelevant non-Indian impressions. |
| `/blog/fastag-mlff-gnss-tolling-india-freight` | 0 | 256 | 0.00% | 8.72 | Page 1 visibility, 0 clicks. |
| `/zaftys-tms` | 0 | 58 | 0.00% | 7.72 | Core SaaS money page starved of internal links & search visibility. |
| `/network/tranzfort` | 1 | 46 | 2.17% | 6.00 | Ranks Page 1, needs stronger free-forever value prop & internal links. |

---

### 1.3 The 7 Core Issues & Gaps Identified

1. **Identity & Brand Split (Live Site vs. Master Doc):**
   - Live `zaftys.com` currently leads as an **industrial 3PL/freight carrier** (`/industries/steel-metals`, `/industries/cement`, `/fleet`, `/logistics/*`).
   - Your Master Project Doc positions ZAFTYS as a **Transport OS SaaS + Network + AI** (`ZAFTYS TMS`, `Documents & Print Studio`, `TranZfort`, `Nancy AI`) for transporters and logistics operators.
   - Without clear separation, shippers and transporters confuse what ZAFTYS sells.

2. **Active Contradiction on `/intelligence/ai`:**
   - Live `/intelligence/ai` currently says: *"Desk AI is Research... Not a live chat product today."*
   - Your Master Doc confirms **Nancy Bot IS shipped** (AI chat surfaces with approval/audit constructs, local small-LLM baseline, plus 50 credits/day & 1,000 credits/month included in the ₹2,999/mo plan, and BYOK). The live page actively blocks SaaS conversion.

3. **Internal Master Doc Contradiction (Section 5.3 vs. 6.1):**
   - Section 5.3 lists *"Nancy premium packaging details"* under `Coming Soon`, while Section 6.1 already confirms exact pricing (`₹499`, `₹1,199`, `₹2,999` packs). Remove Nancy packaging from `Coming Soon` and restrict `Coming Soon` strictly to unshipped deeper autonomous workflow orchestration.

4. **Snippet Poisoning & Defensive Tone (Why CTR is ~1.16%):**
   - Live search snippets pull internal keyword-tag blocks, `*Hypothetical internals*`, and repetitive caveats (*"Workshop only"*, *"Not a ZAFTYS audited file"*, *"Never silently mixed"*).
   - Searchers skip cautious text blocks; Google's AI Overviews/AI Mode extract your citations directly without sending clicks (evidenced by conversational queries in `Queries.csv` like `yes`, `photo batna`, `is there any case law regarding this`, `bir fotoğrafını göstersene`).

5. **Missing High-Converting Commercial Pages & Top Nav Overload:**
   - Top nav currently has **7 dropdowns (`Logistics`, `Platform`, `Network`, `Intelligence`, `Industries`, `Company`, `Resources`) + `Login`**, with **no `Pricing` link**, **no `Documents / Print Studio (LR/Bilty)` page**, **no `Free Tools` entry**, and **no high-contrast primary CTA (`Book Demo`)**.
   - `Pages.csv` shows **0 pages targeting `bilty software` / `lr generation software`**, despite that being a core shipped USP and one of India's highest-intent transporter software keywords.

6. **Zero Visual & Interactive Tool Assets:**
   - `Queries.csv` shows significant impressions for photo/chart and calculator queries (`fletbed coil transport` — 322 impr / 0 clicks at pos 6.1; `steel coil photo`; `axle configuration chart`; `truck fare calculator`; `fr8 rates calculator india`), while `Search appearance.csv` shows **0 rich media clicks**.

7. **Technical Canonical Fragmentation:**
   - `Pages.csv` splits equity across 4 protocol/subdomain variants: `https://zaftys.com/`, `http://www.zaftys.com/`, `http://zaftys.com/`, and `https://www.zaftys.com/`, plus mixed `www` subpaths.

---

## 2. `PLAN-TAB-1`: Competitors, Keywords, Click/Impression Growth & Content Strategy

### 2.1 Competitive Landscape & Unfair Wedge

| Market Layer | Key SERP Competitors | Why They Currently Win Clicks | ZAFTYS Strategic Counter-Angle |
| :--- | :--- | :--- | :--- |
| **Truck Specs, Rates & Spot Booking** | **FR8**, **TruckGuru**, **Raaho**, **Okara Roadways**, **Divya Roadlines**, **ABC Transport** | Clean `14ft–40ft` quick tables at top; dated corridor rate indices; schematic side-view diagrams; instant quote buttons. | Put clean spec/tonnage tables & schematic visuals **first**, back them with OEM/MoRTH math, and route booking/load overflow to **TranZfort (`₹0`)**. |
| **Industrial Freight (Steel, Cement, Coils)** | **OBCL Limited**, **IndiaMART**, **V-Trans**, **BiggWheels** | Direct port/plant hub pages (Hazira, JNPT, Raipur, Bellary), straightforward fleet specs, clear contact flows. | Showcase **Own Fleet (4 core asset classes) + Labeled TranZfort Supply + Live TMS visibility** from Amravati ops desk. |
| **TMS & Freight Intelligence** | **Fretron**, **RoaDo**, **Xfrate**, **Lynkit**, **Locus**, **FreightFox**, **Freight Tiger**, **SuperProcure** | Interactive freight calculators (FreightFox); honest *"Top 10/15 TMS in India"* buyer guides; VAHAN/e-Way/Tally hooks. | Position as **Operator-Built Transport OS at ₹2,999/mo** (vs. ₹25k+/mo enterprise suites), bundling **Print Studio + TranZfort + Local/BYOK Nancy AI**. |
| **Bilty / SME Transporter Apps** | **TransportBook**, **MyBilty**, **BlackBuck**, **Vahak**, **TrucksUp** | Simple mobile bilty creation and free load boards. | Offer **Zero-Login Free LR/Bilty Maker** on `/resources` + full desktop/multi-role **TMS + Billing + Print Studio** at ₹2,999/mo + **Always-Free TranZfort**. |

---

### 2.2 Keyword Architecture & Untapped Gaps

#### A) Striking-Distance Page 1 Keywords (Fix CTR Immediately)
- **32ft Container & SXL/MXL:** `32 feet single axle container capacity` (pos 6.75), `32ft mxl container capacity` (pos 4.4), `32 ft vehicle cbm capacity` (pos 5.73), `32 feet container height from ground` (pos 5.78), `sxl size` (82 impr, pos 9).
- **Steel Coil & Flatbed (Highest Commercial Intent):** `steel coil transport` (30 impr, 16.67% CTR), `fletbed coil transport` (322 impr, 0 clicks, pos 6.1), `coil trailer` (16 impr, pos 1), `steel coil supplier for transportation` (61 impr, pos 10.33), `coil transportation` (18 impr, pos 3.28).
- **Axle Load & Compliance:** `morth odc` (34 impr, pos 4.12), `odc morth` (32 impr, pos 6.34), `maximum gvw for rigid trucks is` (pos 9.64), `6 axle truck weight limit` (pos 4.5), `gta rcm applicability` (pos 1).
- **Rates & Cost Formulas:** `diesel escalation formula` (21 impr, pos 4.95), `freight negative adjustment` (53 impr, pos 8.26), `where do transportation costs usually leak?` (pos 5.5), `road freight priced for regular pallet lanes in india` (pos 4.85).

#### B) Page 2–4 High-Value Movers (Need Dedicated Landing Pages / Internal Links)
- `truck freight rates per km india` (64 impr, pos 29.59) & `truck transport cost per km india` (40 impr, pos 29.85)
- `dedicated fleet services` (50 impr, pos 32.8) & `dedicated transport fleet` (35 impr, pos 50.11)
- `tms for manufacturers` (10 impr, pos 11.6), `india's best tms` (7 impr, pos 20.86), `tms implementation in 90 days` (17 impr, pos 33.82)
- `cement logistics cost india` (pos 19.67), `cement bulk transport` (pos 43), `indent management` (pos 21.67)

#### C) Master Doc + Market Keyword Gaps (Zero Coverage Today)
- **Documents & Bilty (Top SaaS Acquisition Cluster):** `bilty software india`, `online bilty maker`, `lr generation software`, `transport bilty format pdf`, `goods receipt software`, `tms with billing and lr print`, `transport document automation`.
- **Commercial TMS & Local SEO:** `transport management system india`, `tms software for transport company`, `affordable tms india`, `transport software pricing india`, `best tms for transporters`, `transport management software in nagpur / amravati / pune / bhiwandi / raipur / ahmedabad`.
- **Missing Vehicle Size Matrix:** `14 feet truck capacity`, `17ft / 19ft / 22ft / 24ft truck dimensions & payload`, `20 feet container truck dimensions`, `10/12/14/16 wheeler taurus load capacity`, `40ft flatbed / high-bed / low-bed trailer dimensions`.
- **Network & AI Clusters:** `load posting platform india`, `free truck load app india`, `return load for truck`, `ai copilot for transport operations`, `ai ocr for bilty / pod`, `local llm logistics operations`, `byok ai software`.

---

### 2.3 Click & Impression Growth Mechanics

#### How to Double/Triple Clicks from Existing 18,135 Impressions
1. **Rewrite Titles & Meta Descriptions with Concrete Hooks (Dimensions, Tonnage, `₹/km`, Year, Tool):**
   - *32ft Guide:* `32 Ft Container Truck Dimensions, CFT & Capacity (SXL 8T vs MXL 16T) [2026]`
   - *Axle Load Guide:* `India Axle Load Limits & GVW Chart (MoRTH Rules + Sec 194 Fines 2026)`
   - *Freight Rates Guide:* `Truck Freight Rates per km in India (2026 Diesel, Toll & PTKM Calculator)`
   - *Hidden Cost Leaks:* `Industrial Freight Cost Reduction: Fix Gate Detention, POD & Spot Leaks`
   - *FASTag / MLFF:* `FASTag, Barrier-Free Tolling (MLFF) & GNSS India: 2026 Fleet & Rate Guide`
2. **Add a "60-Second Quick Answer + Action Bar" Above the Fold:**
   - Place a 4-row spec/summary table and two direct CTA links (`Get Lane Quote` / `Open Free Tool`) right below the H1. Move repetitive disclaimers into a single bottom methodology footer.
3. **Add Real Photos & Labeled Diagrams (Capture Google Images & Visual SERP Clicks):**
   - Publish compressed WebP/PNG photos and dimension schematics (e.g., `steel-coil-flatbed-cradle-loading.webp`, `32ft-sxl-vs-mxl-dimensions-diagram.webp`, `indian-truck-axle-load-chart.webp`) with exact keyword `alt` tags to convert `fletbed coil transport` (322 impr) and `photo`/`chart` queries.

#### How to Scale Impressions & Authority
1. **Expand From 1 Truck Size (`32ft`) to Full Fleet Spec Matrix:** Covering `14ft–24ft`, `20ft`, `Taurus 10W–16W`, and `40ft` trailers multiplies the spec impression pool by 5–8×.
2. **Programmatic Industrial Corridor Pages:** Target `[Origin] to [Destination] Transport` across active steel, cement, and port EXIM lanes (e.g., Hazira/Surat–Nagpur/Chandrapur, Raipur–Pune, Jamshedpur–Pune, Bellary–Hyderabad, JNPT/Mundra–ICD lanes).
3. **5-Hub Internal Linking Architecture:** Every blog, tool, and use-case page links up to one primary Hub and across to one adjacent Hub:
   - **Hub 1:** TMS Operations (`/zaftys-tms`)
   - **Hub 2:** Documents & Print Studio (`/documents`)
   - **Hub 3:** Network & Suppliers (`/network/tranzfort`)
   - **Hub 4:** AI / Nancy (`/nancy-ai`)
   - **Hub 5:** Pricing & ROI (`/pricing`)

---

### 2.4 Content Strategy & New Content Generation Rules

#### What to STOP Doing
- **Stop generic global market reports** (`global-logistics-market-2027-2036`, `digital-freight-matching-market-2027-2036`) that pull low-intent non-Indian impressions and cannot outrank global research firms.
- **Stop 5,000-word academic essays** filled with hedging caveats. Standardize guides at **1,500–2,500 scannable words** with tables, formulas, SOP checklists, and diagrams.
- **Stop leaving ODC traffic unmonetized:** Add an *"ODC Route Survey & Partner Quote"* capture form on the #1 ODC blog (`odc-cargo-india-morth...`) to route verified leads via TranZfort/partners.

#### What to CREATE (4 Revenue-Aligned Content Pillars)
1. **Pillar 1 — Freight Execution & Corridors (40%):** Steel coil flatbed/cradle SOPs, cement bulker/clinker logistics, chemical PESO/TREM compliance, corridor pages, complete truck-size guides (`14ft`–`40ft`).
2. **Pillar 2 — Documents, Bilty & Commercial Compliance (25%):** Bilty vs LR vs Consignment Note guides, GTA GST 5% RCM vs 18% FCM workflows, Diesel Escalation & Freight Negative Adjustment templates.
3. **Pillar 3 — ZAFTYS TMS & Buyer Comparisons (25%):** *"Top 10 TMS Software in India 2026"* (honest fleet-size comparison including Fretron, Freight Tiger, RoaDo, SuperProcure, TransportBook, ZAFTYS), *"Excel/WhatsApp vs TMS ROI for 15–50 Truck Fleets"*, Local SEO city pages (Nagpur, Amravati, Pune, Bhiwandi, Raipur, Ahmedabad).
4. **Pillar 4 — TranZfort Supply & Practical AI (10%):** Bilingual/Hinglish fleet-owner profit & return-load guides; *"Local AI vs Cloud AI vs BYOK for Indian Logistics"*.

---

## 3. `PLAN-TAB-2`: Hybrid Monetization Architecture (AdSense + Direct B2B Sponsors)

### 3.1 Strict Zone Boundary Matrix

| Zone | Pages Included | Ad Policy | Strategic Purpose |
| :--- | :--- | :--- | :--- |
| **Zone A: Commercial & SaaS Pages** | `/`, `/zaftys-tms/*`, `/documents`, `/nancy-ai`, `/pricing`, `/network/*`, `/use-cases/*`, `/industries/*`, `/logistics/*`, `/fleet`, `/about`, `/contact`, `/security` | **100% Ad-Free** | Protect enterprise SaaS & industrial freight trust; zero distraction or competitor leaks on buying pages. |
| **Zone B: Traffic & Utility Engine** | `/resources/*` (Free Tools), `/blog/*`, `/reports/*` | **AdSense + Direct B2B Sponsor Slots** | Monetize top-of-funnel, non-buying, and repeat-utility traffic; offset SEO effort; build recurring B2B ad inventory. |

### 3.2 Unified "Smart Ad Slot" Architecture
Build one reusable ad component across Zone B with **3 fixed placements** that toggle cleanly between **Google AdSense** (default) and **Direct B2B Sponsor Banners** (higher-RPM retainers):
1. **Slot 1 — Post-Answer / Post-Result Slot:** Placed *below* the 60-second summary box (blogs) or *below* the output card (calculators/generators).
2. **Slot 2 — Mid-Content Native Card:** Labeled clearly as `"Sponsored Partner"`.
3. **Slot 3 — Desktop Sticky Sidebar (`300×250` / `300×600`):** Capitalizes on Desktop dominance (127 of 211 clicks).

### 3.3 Target Non-Competing Direct B2B Sponsors
Never sell slots to rival TMS SaaS, load boards, or 3PLs. Pitch ecosystem suppliers whose buyers already read Zone B:
- Commercial vehicle tyres & retreading networks
- AIS-140 GPS hardware, dashcams & fuel sensors
- CV finance, FASTag / diesel fleet cards & transit/cargo insurance brokers
- Industrial tarpaulins, coil saddles, lashing chains & dunnage bags
- Weighbridge OEMs & workshop/lubricant brands

### 3.4 Five Non-Negotiable Ad Guardrails
1. **No Google Auto-Ads:** Use manual display units only so ads never break calculator buttons, tables, or above-the-fold layouts.
2. **Block Competitors in AdSense Controls:** Explicitly block rival TMS, freight matching, and logistics broker domains/categories inside AdSense.
3. **Reserve Fixed CSS `min-height`:** Prevent Cumulative Layout Shift (CLS) to protect Core Web Vitals and Page 1 rankings.
4. **Prevent Thin-Content AdSense Rejection on `/resources/*`:** Every free tool page must pair the interactive tool with **400–600 words of formula explanation, worked Indian example, and FAQs** underneath.
5. **Keep Above-the-Fold Pure:** First screen shows H1 + Answer/Tool + Primary Value before any ad unit appears.

---

## 4. `PLAN-TAB-3`: Unified Positioning, Pricing Lock, Design Audit & Copy/CTA Blueprint

### 4.1 Master Brand Narrative (Resolving the Carrier vs. SaaS Split)
- **Master Line:** *"Operator-Built Transport OS & Freight Network."*
- **Core Promise:** ZAFTYS runs real industrial freight from its Amravati desk—and delivers the exact transport operating system (`ZAFTYS TMS` + `Print Studio` + `Nancy AI` + `TranZfort`) built for Indian transporters without enterprise complexity or uncontrolled software costs.
- **Two Clear Doors:**
  1. **Transporters, Fleet Owners & Dispatchers:** Software + Network (`ZAFTYS TMS` + `Print Studio` + `TranZfort` Free).
  2. **Industrial Shippers & Plants:** Managed Freight Execution (`ZAFTYS Freight Desk`: Own Fleet + Labeled TranZfort Supply).

### 4.2 Confirmed Commercial & Pricing Catalog (Single Source of Truth)

#### Primary Plans
- **TranZfort Network (Supplier App & Trucker App):** **`₹0 / Always Free`** (Zero commission, free load posting, free truck discovery & coordination).
- **ZAFTYS TMS (Core Platform):**
  - **Monthly:** **`₹2,999 / org / month`**
  - **Annual:** **`₹25,000 / org / year`** (~`₹2,083 / month` — effective ~30% savings / 2+ months free, single-invoice procurement)
  - **Included Baseline:** 5 operational seats + **Nancy AI** (Free local small-LLM baseline + **50 credits/day & 1,000 credits/month** managed AI + **BYOK support**)

#### Modular PAYG Add-Ons
- **Team & Fleet Scale:**
  - Extra Seat: **`₹399 / seat / month`**
  - Fleet Scale Block (+25 trucks): **`₹799 / month`**
  - Archive/Storage Expansion: Priced add-on per billing catalog
- **Nancy AI Credit Packs (Optional Top-Ups):**
  - **AI Pack S:** +1,000 credits, higher daily cap — **`₹499`**
  - **AI Pack M:** +3,000 credits, higher daily cap — **`₹1,199`**
  - **AI Pack L:** +10,000 credits, heavy-ops/OCR tier — **`₹2,999`**
- **India Compliance & Communications:**
  - WhatsApp Utility Pack: **`₹499`** tier
  - VAHAN Compliance Pack: **`₹299`** tier
  - FASTag Sync Add-On: **`₹499 / month`** tier
  - e-Way/GSP & Tally Connectors: Catalog add-ons
- **Pricing Fairness Rule:** Core TMS workflows (dispatch, bilty/LR, fleet, billing) remain 100% usable even when premium AI credits are exhausted.

---

### 4.3 Navigation & Global CTA Architecture

#### Redesigned Top Navigation (5 Pillars + 2 Right-Side Actions)
1. **Platform** → `ZAFTYS TMS`, `Documents & Print Studio`, `Nancy AI`, `Fleet & Compliance`, `Live Tracking & APIs`
2. **TranZfort** → `Overflow & Supplier Network`, `Supplier App (Free)`, `Trucker App (Free)`
3. **Freight Desk** → `Industrial Freight`, `Own & Network Fleet`, `Steel / Cement / Industries`, `Corridors`
4. **Pricing** → Direct link (`/pricing`)
5. **Resources** → `Free Tools (No Login)`, `Operations Blog`, `Freight Reports`
- **Right-Side Actions:** `Login` (text link) + **`Book Demo`** (primary solid button)

#### Standardized High-Intent Text CTAs
- **SaaS / TMS:** `Start at ₹2,999/mo →` | `Book 15-Min Live Demo` | `Save with Annual Plan (₹25,000/yr)`
- **Print Studio:** `Try Free LR / Bilty Maker` | `Get Branded Print Studio`
- **Nancy AI:** `See Local vs. BYOK AI Policy` | `Test Nancy in Live Demo`
- **TranZfort:** `Post Loads Free (₹0 Forever)` | `Get Free TranZfort App`
- **Freight Desk:** `Check Fleet & Lane Rate` | `WhatsApp Dispatch Desk`
- **Free Tools:** `Use Free — No Login Required`

---

### 4.4 Page-by-Page Copy, Structure & CTA Blueprint

#### 1. Home (`/`) — *Canonicalize all `http`/`https`/`www` variants to `https://zaftys.com/`*
- **H1:** `Run dispatch, bilty, fleet, and billing in one transport platform.`
- **Subhead:** `Built for Indian transporters stuck between ₹25k+ enterprise suites and messy WhatsApp/Excel tracking. Start ZAFTYS TMS at ₹2,999/mo—with 5 seats, local + metered Nancy AI, and free TranZfort overflow.`
- **CTAs:** `[ Book Live Demo ]` `[ View Pricing — ₹2,999/mo ]`
- **Secondary Links:** `Shipping industrial cargo? Explore ZAFTYS Freight Desk →` | `Need free tools? Open /resources (No Login) →`
- **Flow:** Fragmentation Pain (3 cards) → 4-Pillar Stack (`TMS`, `Print Studio`, `TranZfort`, `Nancy AI`) → Outcomes (Margin, Speed, Document Control, Visibility) → Pricing Anchor Strip (`₹2,999/mo` | `TranZfort ₹0`) → Operator Proof (`Amravati Freight Desk`).

#### 2. ZAFTYS TMS (`/zaftys-tms`)
- **H1:** `The practical TMS for Indian transporters—from indent to ePOD and billing.`
- **Subhead:** `Manage shipments, dispatch boards, fleet maintenance, LR/Bilty documents, and billing in one role-based workspace. ₹2,999/org/month for 5 seats.`
- **CTAs:** `[ Book Live Walkthrough ]` `[ Compare Plans & Add-Ons ]`
- **Sections:** Operations & Public Tracking Tokens → Fleet, Compliance & Maintenance Desk → Documents & Print Studio → Commercial, Invoicing & Reports → Integrations & Governance → Nancy AI with Human Approvals → FAQ.

#### 3. Documents & Print Studio (`/documents` — **NEW**)
- **H1:** `Bilty, LR & Goods Receipt software tied directly to your trips.`
- **Subhead:** `Eliminate missing PODs and delayed billing. Generate branded LRs, Biltys, and GRs inside ZAFTYS TMS—or create an instant PDF free without logging in.`
- **CTAs:** `[ Try Free LR / Bilty Maker (No Login) ]` `[ Unlock Branded Print Studio in TMS ]`
- **Scope Clarity Note:** Operational document templates configurable to your GST/RCM/FCM rules; statutory/tax validation remains tenant-verified.

#### 4. Nancy AI (`/nancy-ai` — *Rewrite/consolidate `/intelligence/ai`*)
- **H1:** `Nancy AI: Practical transport intelligence without runaway AI bills.`
- **Subhead:** `Start on built-in local AI for daily chat, use your 1,000 included monthly managed credits for heavy OCR & summaries, or plug in your own API key (BYOK).`
- **CTAs:** `[ See Nancy in Live Demo ]` `[ View AI Credit Packs ]`
- **Core Blocks:**
  - *3-Mode Economics:* Local Baseline (`₹0` burn) | Managed Premium (`50/day`, `1,000/mo` included; packs from `₹499`) | BYOK Control.
  - *Human-in-the-Loop Safety:* Search, extract, and draft freely; state-changing mutations require explicit user approval + audit log.
  - *Execution Continuity:* TMS tools stay unlocked even if premium AI credits reach zero.
  - *Roadmap (`Coming Soon`):* Deeper multi-step autonomous workflow orchestration.

#### 5. TranZfort Network (`/network/tranzfort`)
- **H1:** `Fill overflow loads and source market trucks—with zero commission.`
- **Subhead:** `TranZfort connects shippers, suppliers, and truckers directly. Supplier and Trucker apps are always free—and pair with ZAFTYS TMS for end-to-end trip control.`
- **CTAs:** `[ Join TranZfort Free (₹0) ]` `[ Download Free Android App ]`
- **Note:** Clearly label environment/bridge readiness in FAQ without weakening hero value prop.

#### 6. Pricing (`/pricing` — **NEW**)
- **H1:** `Simple transport software pricing. Zero per-trip commissions.`
- **Subhead:** `Run ZAFTYS TMS at ₹2,999/month or ₹25,000/year (~₹2,083/month). TranZfort supplier and trucker access is always free.`
- **Layout:** Two side-by-side plan cards (`TranZfort ₹0 Forever` vs `ZAFTYS TMS ₹2,999/mo or ₹25,000/yr`) → Annual Savings Callout → 3-Column Modular Add-Ons (`Team & Fleet`, `Nancy AI Packs`, `Compliance & Comms`) → Pricing Fairness Guarantee → Billing & BYOK FAQ.

#### 7. Use Cases (`/use-cases/*` — **NEW**)
Dedicated commercial pages targeting long-tail buyer intent:
- 10–50 Truck SME Transporters (replacing WhatsApp/Excel)
- Multi-Branch Dispatch Control
- Brokerage & Market-Truck Execution (TMS + TranZfort overflow)
- Document-Heavy / Bilty-Intensive Operations

#### 8. Freight Desk (`/industries/*`, `/logistics/*`, `/fleet`)
- Retain `/industries/steel-metals`, `/industries/cement`, `/fleet`, and corridor pages as ad-free freight pages.
- Upgrade internal links with *"Executed on ZAFTYS TMS + TranZfort"* badges and add missing corridor & cargo SOP depth (steel coils, cement bulkers).

#### 9. Trust, Security & Contact (`/about`, `/security`, `/contact`)
- Upgrade `/contact` into a structured **Demo & Trial Qualification Form**: Role, Fleet Size, Current Tools, Priority Pain Point, Preferred Demo Mode, Switch Timeline.
- Publish transparent **Shipped vs. Partial vs. Coming Soon** posture on `/security` / Trust section.

---

### 4.5 Claim Confidence & Truth Guardrails (Public Copy Rules)

| Tier | Features Covered | Public Messaging Rule |
| :--- | :--- | :--- |
| **Shipped** | Shipment ops, dispatch board, fleet & compliance desk, maintenance/work orders, Documents & Print Studio, billing/reports/settings/roles, public track-token links, Nancy AI chat with approval/audit constructs & local/BYOK/managed pricing. | Market confidently in Hero, Feature grids, and CTAs. |
| **Partial** | Network bridge motions (varies by environment mode), advanced stored-state automations, local vs. cloud AI accuracy variance. | Explain scope cleanly in feature notes/FAQs—never bury hero headlines in disclaimers. |
| **Coming Soon** | Deeper autonomous multi-step orchestration, broader finance automation layers, unverified trucker-app-edge modules. | Always display explicit **`Coming Soon`** badge + value statement + target user. |

---

## 5. Free No-Login Tools Specification (`/resources/*`)

All tools live under **`/resources/*`**, require **zero login**, sit in **Zone B** (AdSense + Direct B2B Sponsor slots), include **400–600 words of formula guide + FAQ** below the widget, and pass users into ZAFTYS TMS, Print Studio, TranZfort, or Freight Desk.

| Tool URL | Target Searches | Inputs → Outputs | Primary Conversion CTA |
| :--- | :--- | :--- | :--- |
| `/resources/lr-bilty-generator` | `bilty format`, `online bilty maker`, `lr format pdf`, `transport bilty format` | **In:** Consignor, Consignee, GSTIN, Truck No, Weight, Paid/To-Pay/TBB, HSN 996511/RCM toggle.<br>**Out:** Instant printable LR/Bilty PDF. | `Want your logo, auto-LR numbering & party billing? Run Print Studio in ZAFTYS TMS (₹2,999/mo) →` |
| `/resources/freight-rate-calculator` | `truck freight rates per km india`, `truck fare calculator`, `fr8 rates calculator india` | **In:** Distance (km), Truck class (14ft–49T), Diesel ₹/L, Toll, Empty-return %.<br>**Out:** Trip cost stack, `₹/km`, `₹/MT`, PTKM, rate band. | `Post this load free on TranZfort (₹0) or automate rate cards in ZAFTYS TMS →` |
| `/resources/32ft-container-load-calculator` | `32 feet vehicle capacity`, `32 ft vehicle cbm capacity`, `sxl vs mxl` | **In:** Box/pallet L×W×H, qty, weight/unit, stackable Y/N.<br>**Out:** Total CFT/CBM, density (`kg/CFT`), cube-out vs weigh-out alert, best chassis (`14ft–32ft MXL/HQ`). | `Book 32ft SXL/MXL via ZAFTYS Fleet Desk or find trucks free on TranZfort →` |
| `/resources/axle-load-gvw-calculator` | `maximum gvw for rigid trucks`, `6 axle truck weight limit`, `rto overload rules` | **In:** Axle/wheeler config (6W–18W/trailer), pneumatic Y/N, tare, cargo tonnes.<br>**Out:** Legal MoRTH GVW cap, net legal payload, 5% tolerance check, Sec 194 risk. | `Track vehicle fitness, permits & compliance alerts in ZAFTYS TMS →` |
| `/resources/diesel-escalation-calculator` | `diesel escalation formula`, `freight negative adjustment`, `fuel surcharge rates` | **In:** Base freight rate, base diesel price, current diesel price, fuel weightage %.<br>**Out:** Revised `₹/trip` or `₹/km` + copyable contract adjustment clause. | `Automate client rate cards & diesel adjustments in ZAFTYS TMS →` |
| `/resources/eway-bill-validity-calculator` | `e-way bill validity`, `morth odc`, `odc movement days` | **In:** Distance (km), Normal vs ODC cargo, generation date/time.<br>**Out:** Legal validity days (`200 km/day` normal vs `20 km/day` ODC) + expiry timestamp. | `Prevent expiry penalties with ZAFTYS TMS tracking & alerts →` |
| `/resources/gta-gst-rcm-calculator` | `gta rcm applicability`, `rcm on gta`, `gst forward charge` | **In:** Transporter registration, client type, RCM vs FCM selection.<br>**Out:** Tax payer, rate (5% / 12% / 18%), ITC eligibility, LR declaration text. | `Generate GST-ready LRs & invoices automatically in Print Studio →` |
| `/resources/trip-profit-calculator` | `monthly truck profit`, `truck running cost per km`, `trip margin` | **In:** Trip freight revenue minus diesel, toll, batta, commission, detention, EMI.<br>**Out:** Net profit per trip, margin %, breakeven `₹/km`. | `Find zero-commission return loads on TranZfort (Free) or track truck P&L in ZAFTYS TMS →` |

---

## 6. Technical SEO, Schema & Analytics Measurement Blueprint

### 6.1 Technical SEO Checklist
- **Canonical & Redirect Consolidation:** `301` redirect `http://`, `http://www.`, and `https://www.` strictly to `https://zaftys.com/...`; enforce self-referencing canonicals on all pages.
- **XML Sitemap & Robots:** Include only canonical URLs; exclude duplicate variants and gated internal paths.
- **Heading & Meta Discipline:** Unique `<title>` (<60 chars) and `<meta description>` (<155 chars) per page; clean single `<h1>` → `<h2>` → `<h3>` hierarchy.
- **Core Web Vitals & Image SEO:** Reserve `min-height` on Zone B ad slots (zero CLS); convert schematics/photos to compressed WebP with descriptive filenames and `alt` tags.
- **URL Preservation:** Do not delete indexed URLs (`/zaftys-tms`, `/network/tranzfort`, `/industries/*`, `/blog/*`); upgrade in-place or `301` redirect cleanly (e.g., `/intelligence/ai` → `/nancy-ai`).

### 6.2 Structured Data (JSON-LD Schema Map)
- **Trust & Root Pages:** `Organization` + `LocalBusiness` (Amravati, Maharashtra)
- **Product & Pricing Pages (`/zaftys-tms`, `/documents`, `/nancy-ai`, `/network/tranzfort`, `/pricing`):** `SoftwareApplication` / `Product` (with `Offer` `INR 2999` / `INR 25000` / `INR 0`)
- **Free Tools (`/resources/*`):** `WebApplication` + `FAQPage`
- **Blog Guides (`/blog/*`):** `BlogPosting` + `FAQPage`
- **All Hierarchical Pages:** `BreadcrumbList`

### 6.3 Analytics & Conversion Event Taxonomy
Track both SaaS funnel and Free Tool/Ad monetization funnels:
- **Core SaaS Events:** `cta_demo_click`, `cta_trial_click`, `pricing_plan_view`, `pricing_annual_toggle`, `pricing_faq_expand`, `form_demo_submit`, `contact_submit`, `ai_page_cta_click`, `tranzfort_download_click`
- **Free Tool & Resource Events:** `tool_calculate_click`, `tool_pdf_download` (LR/Bilty), `tool_result_cta_click`, `freight_whatsapp_click`
- **Primary Funnels:**
  1. `Blog / Free Tool → Result CTA → Product/Pricing Page → Demo Submit`
  2. `Home / TMS / Nancy AI → Pricing View → Demo Submit`
  3. `Blog / Tool → TranZfort Page → App / Free Signup Click`

---

## 7. Off-Page Authority & Low-Effort Distribution Loops

1. **Free Tool Backlink Magnet:** Promote `/resources/*` calculators and the no-login LR/Bilty Maker across logistics forums, Indian transporter WhatsApp/Telegram groups, and startup directories to earn organic backlinks that lift overall Domain Rating (helping Zone A money pages jump from Page 2–3 to Page 1).
2. **B2B Directories & Local Trust Profiles:**
   - Optimize **Google Business Profile** for ZAFTYS Logistics (Amravati, Maharashtra).
   - List **ZAFTYS TMS** on G2, Capterra, SoftwareSuggest, and Techjockey (with verified `₹2,999/mo` transparent pricing badge).
   - List **ZAFTYS Freight Desk** on IndiaMART / TradeIndia for steel coil, cement, and industrial FTL lanes.
3. **LinkedIn Visual Repurposing:** Convert blog cost waterfalls (e.g., dead-freight savings, hidden cost breakdowns) and calculator outputs into clean carousels targeting Indian plant logistics & supply chain heads, linking directly to `/resources/*` tools and `/zaftys-tms`.
4. **Short-Form Bilingual Video Embeds:** Embed 45-second Hindi/English tool & TranZfort walkthroughs inside `/resources/*` tools and `/blog/*` guides to capture YouTube trucker searches and increase on-page dwell time.

---

## 8. Canonical URL, Redirect & Hard-Lock Matrix

| Route / Pattern | Zone | Status | Action / Rule |
| :--- | :---: | :--- | :--- |
| `http://`, `http://www.`, `https://www.` | All | **Fix P0** | `301` redirect all protocol/subdomain variants to `https://zaftys.com/...` in `.htaccess` + enforce self-referencing canonicals. |
| `/` | A | Rewrite | Dual-door Transport OS SaaS + Freight Desk Home; preserve brand-first entity signal. |
| `/zaftys-tms` (+ `/fleet-management`, `/tracking`, `/apis`) | A | Upgrade | Canonical TMS hub (already live in `site-paths.ts`). Keep `/technology*` & `/platform` 301s pointing here. |
| `/documents` | A | **NEW** | Dedicated Documents & Print Studio (LR/Bilty/GR) commercial page. |
| `/nancy-ai` | A | **NEW** | Replaces `/intelligence/ai` contradiction. `301` redirect `/intelligence/ai` → `/nancy-ai` (or keep `/intelligence` hub card linking to `/nancy-ai`). |
| `/pricing` | A | **NEW** | Transparent ₹2,999/mo, ₹25,000/yr, TranZfort ₹0, and modular PAYG add-ons. |
| `/network/tranzfort` (+ `/network`, `/transporter-network`, `/truck-capacity`) | A | Upgrade | Reinforce ₹0 Forever + zero-commission positioning; keep `/tranzfort-network` → `/network/tranzfort` 301. |
| `/use-cases/*` | A | **NEW** | 4 buyer-segment commercial pages (10–50 truck SME, multi-branch, broker/overflow, bilty-heavy) — also absorbs local hub TMS intent without thin `/cities/*` doorways. |
| `/logistics` + 5 `/logistics/*` service leaves | A | **HARD LOCK** | **Do NOT retire or 301.** Keep `3pl-transportation`, `contract-logistics`, `dedicated-fleet`, `industrial-freight`, `container-transportation` indexable. |
| `/logistics/corridors` + 7 `/logistics/corridors/*` leaves | A | **Keep & Link** | All 7 Geo-SEO corridor pages stay live & ad-free; add inbound links from relevant blogs & tools. |
| `/industries` + 8 `/industries/*` leaves | A | Upgrade | Keep ad-free; add *"Executed on ZAFTYS TMS + TranZfort"* proof badge + WhatsApp quote CTA. |
| `/fleet`, `/about`, `/contact`, `/partner`, `/careers`, `/security` | A | Upgrade | Upgrade `/contact` to Demo & Trial Qualification Form; keep single Amravati NAP & `ZAFTYS Logistics` legal string. |
| `/resources` + 8 `/resources/*` tools | B | **NEW** | No-login free tools + 400–600 word guide + FAQ + Zone B `SmartAdSlot`. |
| `/blog` + 27 `/blog/*` posts | B | Optimize | Keep all 27 slugs intact; CTR title/meta rewrites, 60-sec Quick Answer box, visuals, 5-Hub interlinks, Zone B `SmartAdSlot`. |
| `/reports` + 2 `/reports/*` | B | Keep | Maintain crawlable HTML briefs + gated PDFs; stop creating new generic global market reports. |

---

## 9. Phased Execution Roadmap (Phase 0 → Phase 4)

Full task-level tracking lives in [`docs/todo-dec-26.md`](./todo-dec-26.md).

| Phase | Focus | Key Deliverables | Exit Gate |
| :--- | :--- | :--- | :--- |
| **Phase 0** | **Docs, Locks & Branch** *(Current Session)* | Branch `SEO-content-improvement-dec-26`, expanded strategy & keyword docs, 5 companion specs, `todo-dec-26.md`, `agent-log.dec-26.md`. | All `.md` specs complete; zero code touched. |
| **Phase 1** | **Immediate CTR, Canonical & Contradiction Rescue** | `.htaccess` canonical `301`s (`http`/`www` → `https://zaftys.com`), fix `/intelligence/ai` → `/nancy-ai`, top-8 blog CTR title/meta rewrites + 60-sec Quick Answer boxes + ODC lead capture + missing WebP schematics/photos. | `tsc --noEmit`, prerender build passes, zero broken links, top 8 blogs updated. |
| **Phase 2** | **Zone A Commercial SaaS & Nav Upgrade** | Streamlined 5-pillar Header + `Book Demo`, new `/pricing`, `/documents`, `/nancy-ai`, `/use-cases/*`, Dual-Door Home `/`, upgraded `/zaftys-tms`, `/network/tranzfort`, `/contact` Demo Qualification Form, JSON-LD `SoftwareApplication`/`Offer`. | All Zone A pages 100% ad-free, prerendered, GA4 events wired. |
| **Phase 3** | **Free Tools Engine (`/resources/*`) & Zone B Monetization** | Ship P0 Free Tools (LR/Bilty PDF Maker, Freight Rate Calc, 32ft Container Calc, Axle/GVW Calc, Diesel Escalation Calc), `SmartAdSlot` component (CLS-safe), AdSense compliance & competitor blocklist, 5-Hub interlink sweep across all 27 blogs. | All P0 tools pass math/PDF QA, zero CLS regression, 400–600 words + FAQ per tool. |
| **Phase 4** | **Scale Tools, Vehicle Matrix, Corridors & Off-Page** | Remaining 3 tools (e-Way Bill, GTA GST RCM, Trip Profit), `14ft–24ft` & `10W–18W` vehicle spec guides, net-new industrial corridors (Raipur–Pune, Jamshedpur–Pune, Bellary–Hyderabad), Direct B2B Sponsor outreach, GBP/G2/SoftwareSuggest/IndiaMART listings. | Full 8-tool suite live, monthly GSC CTR ≥ 2.5% target, Zone A demo funnel active. |

---

## 10. Live Analytics Event Mapping (Aligned with `Email-receive-traffic-tracking-v2.md`)

Preserve all existing live GA4 (`G-C60VD30CK4`) + Clarity event names and add new SaaS/Tool events cleanly:

| Category | Existing Live Event (Keep) | New Event to Add (Dec 2026) | Key Parameters |
| :--- | :--- | :--- | :--- |
| **Freight & WhatsApp** | `cta_whatsapp`, `cta_call`, `cta_mailto` | — *(reuse existing)* | `placement`, `intent`, `page_path` |
| **TMS & Demo Funnel** | `cta_demo`, `form_contact_success` | `pricing_plan_view`, `pricing_annual_toggle`, `pricing_faq_expand`, `ai_page_cta_click`, `form_demo_submit` | `plan` (`monthly`/`annual`), `source_hub`, `fleet_size` |
| **TranZfort & Partner** | `cta_tranzfort`, `cta_partner`, `form_partner_success` | `tranzfort_download_click` | `placement`, `persona` (`supplier`/`trucker`) |
| **Free Tools (`/resources/*`)** | — | `tool_calculate_click`, `tool_pdf_download`, `tool_result_cta_click` | `tool_slug`, `cta_target` |
| **Monetization (Zone B)** | `report_view`, `report_pdf_open` | `sponsor_slot_impression`, `sponsor_slot_click` | `slot_id` (`post_answer`/`mid_card`/`sidebar`), `sponsor_id` |