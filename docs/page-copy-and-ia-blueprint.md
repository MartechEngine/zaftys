# Zone A Commercial Page Copy, Wireframe & IA Blueprint (`docs/page-copy-and-ia-blueprint.md`)

**Branch:** `SEO-content-improvement-dec-26`  
**Zone:** **Zone A (100% Ad-Free Commercial, SaaS & Freight Desk Pages)**  
**Companion Docs:** [`review-improvement.md`](./review-improvement.md) · [`keywords-bank.md`](./keywords-bank.md) · [`code-writing-rules-dec-26.md`](./code-writing-rules-dec-26.md)  
**Entity Lock (`brand-entity-and-legal-name-plan.md`):** Public brand & trademark target = **`ZAFTYS`** | Registered legal entity = **`ZAFTYS LOGISTICS SOLUTIONS PVT LTD`** (`ZAFTYS Logistics Solutions Pvt Ltd` in footer/legal/schema `legalName`) | HQ = `Old Town, Badnera, Amravati, 444701, Maharashtra` | Phone = `+91-927-092-3581` | All `<title>` tags end with `| ZAFTYS`.

---

## 1. Global Header & Footer IA (Supersedes Aug 2026 `rewamp.md` Nav Lock)

### 1.1 Streamlined Header Navigation (5 Pillars + 2 Right-Side Actions)
Replaces the current 7-item nav (which lacked `Pricing`, `Documents / Print Studio`, `Free Tools`, and a primary `Book Demo` CTA):

| # | Top Label | Type | Hub / Target | Dropdown Items |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Platform** | Dropdown | `/zaftys-tms` | `ZAFTYS TMS` (`/zaftys-tms`) · `Documents & Print Studio` (`/documents`) · `Nancy AI` (`/nancy-ai`) · `Fleet & Compliance` (`/zaftys-tms/fleet-management`) · `Tracking & APIs` (`/zaftys-tms/tracking`) |
| 2 | **TranZfort** | Dropdown | `/network/tranzfort` | `TranZfort Network (₹0)` (`/network/tranzfort`) · `Network Hub` (`/network`) · `Become a Partner` (`/partner`) |
| 3 | **Freight Desk** | Dropdown | `/logistics` | `Transportation Services` (`/logistics`) · `Our Fleet` (`/fleet`) · `Industries` (`/industries`) · `Routes & Corridors` (`/logistics/corridors`) |
| 4 | **Pricing** | Flat Link | `/pricing` | — |
| 5 | **Resources** | Dropdown | `/resources` | `Free Tools (No Login)` (`/resources`) · `Operations Blog` (`/blog`) · `Freight Reports` (`/reports`) |

- **Right-Side Actions:** `Login` (`/login`, subtle text/ghost link) + **`Book Demo`** (`/contact?intent=demo`, high-contrast primary solid button).
- **Mobile Header:** Accordion dropdowns for Platform, TranZfort, Freight Desk, Resources; flat tap for Pricing; full-width `Book Demo` + `Login` at bottom of drawer.

### 1.2 Footer Navigation (Keep Deep SEO Links + Add New Commercial Hubs)
Retain all HARD-LOCKED `/logistics/*` service leaves and `/logistics/corridors/*` links in the footer, and update Platform / Resources columns:
- **Platform:** ZAFTYS TMS (`/zaftys-tms`), Documents & Print Studio (`/documents`), Nancy AI (`/nancy-ai`), Pricing (`/pricing`), Use Cases (`/use-cases`), Tracking (`/zaftys-tms/tracking`), Fleet Management (`/zaftys-tms/fleet-management`), APIs (`/zaftys-tms/apis`), Login (`/login`).
- **TranZfort & Network:** Network Hub (`/network`), TranZfort (`/network/tranzfort`), Transporter Network (`/network/transporter-network`), Truck Capacity (`/network/truck-capacity`), Become a Partner (`/partner`).
- **Freight Desk:** Transportation (`/logistics`), 3PL (`/logistics/3pl-transportation`), Contract (`/logistics/contract-logistics`), Dedicated Fleet (`/logistics/dedicated-fleet`), Industrial Freight (`/logistics/industrial-freight`), Container (`/logistics/container-transportation`), Our Fleet (`/fleet`), Industries (`/industries`).
- **Routes & Corridors:** All Corridors (`/logistics/corridors`) + top 4 corridor leaves.
- **Resources & Company:** Free Tools (`/resources`), Blog (`/blog`), Market Reports (`/reports`), About (`/about`), Contact (`/contact`), Careers (`/careers`), Privacy / Terms / Cookies / Legal Notice.
- **Footer Entity Line:** `© 2026 ZAFTYS. Operated by ZAFTYS Logistics Solutions Pvt Ltd. Old Town, Badnera, Amravati, 444701, Maharashtra.`

---

## 2. Zone A Page Specifications

### Page 1: Home (`/`) — Dual-Door Transport OS + Freight Desk
- **SEO Title:** `ZAFTYS | Transport OS, TMS Software & Industrial Freight India` (60 chars)
- **Meta Description:** `ZAFTYS is an operator-built Transport OS & industrial freight desk in India. Run TMS, Bilty/LR Print Studio & Nancy AI from ₹2,999/mo, plus free TranZfort loads.` (159 chars — trim to ≤155 in code)
- **JSON-LD:** `Organization` (`@id`), `LocalBusiness` (Amravati), `WebSite`, `LogisticsService`, `SoftwareApplication`
- **Section Sequence (6 Sections):**
  1. **Hero (Dual-Door Above the Fold):**
     - Eyebrow: `ZAFTYS · Operator-Built Transport OS & Freight Network`
     - H1: `Run dispatch, bilty, fleet, and billing in one transport platform.`
     - Subhead: `Built for Indian transporters stuck between ₹25k+ enterprise suites and messy WhatsApp/Excel tracking. Start ZAFTYS TMS at ₹2,999/mo—with 5 seats, local + metered Nancy AI, and free TranZfort overflow.`
     - Primary CTAs: `[ Book Live Demo ]` (`/contact?intent=demo`) · `[ View Pricing — ₹2,999/mo ]` (`/pricing`)
     - Dual-Door Secondary Links (prominent strip): `Shipping industrial cargo? Explore ZAFTYS Freight Desk →` (`/logistics`) · `Need free calculators or LR maker? Open /resources (No Login) →` (`/resources`)
  2. **Fragmentation Pain (3 Cards):** *WhatsApp & Excel Chaos* · *Missing Bilty/PODs Delaying Billing* · *Runaway Enterprise SaaS & Broker Cuts*.
  3. **4-Pillar Transport OS Stack:**
     - `ZAFTYS TMS` (`/zaftys-tms`) — Dispatch, fleet, compliance, billing, public tracking tokens.
     - `Documents & Print Studio` (`/documents`) — Branded LR/Bilty/GR tied directly to trips.
     - `TranZfort Network` (`/network/tranzfort`) — Always-free (`₹0`) load board & overflow truck sourcing.
     - `Nancy AI` (`/nancy-ai`) — Built-in local AI + 1,000 monthly managed credits + BYOK with human approvals.
  4. **Pricing Anchor Strip:** Two clean cards (`TranZfort ₹0 Forever` vs `ZAFTYS TMS ₹2,999/mo or ₹25,000/yr`) → CTA to `/pricing`.
  5. **Operator Proof (ZAFTYS Freight Desk):** Why our software works on Indian highways—we run real industrial freight (Steel, Cement, Containers, Bulk) from our Amravati dispatch desk with Own Fleet + Labeled TranZfort Supply → links to `/logistics`, `/fleet`, `/industries`, `/logistics/corridors`.
  6. **Final CTA Band:** `[ Book 15-Min Live Demo ]` · `[ WhatsApp Dispatch Desk ]` · `[ Try Free LR / Bilty Maker ]`.

---

### Page 2: ZAFTYS TMS (`/zaftys-tms`) — Hub 1
- **SEO Title:** `ZAFTYS TMS | Transport Management System India (₹2,999/mo) | ZAFTYS` *(trim to `ZAFTYS TMS | Transport Management Software India | ZAFTYS` — 57 chars)*
- **Meta Description:** `Practical Transport Management System (TMS) for Indian transporters: dispatch board, bilty/LR Print Studio, fleet maintenance, billing & Nancy AI at ₹2,999/mo.`
- **JSON-LD:** `SoftwareApplication` (with `Offer` `2999 INR` & `25000 INR`), `FAQPage`, `BreadcrumbList`
- **H1:** `The practical TMS for Indian transporters—from indent to ePOD and billing.`
- **Sections:**
  1. Hero + CTAs (`Book Live Walkthrough` / `Compare Plans & Add-Ons` / `Login to app.zaftys.com`)
  2. Operations & Dispatch Board + Public Shipment Tracking Tokens
  3. Fleet, Compliance & Maintenance Desk (RC/fitness/permit alerts, work orders, parts inventory)
  4. Documents & Print Studio Preview (links to `/documents` and `/resources/lr-bilty-generator`)
  5. Commercial Billing, GST/TDS 194C & Reports (links to `/pricing`)
  6. India Integrations & Add-Ons (WhatsApp, VAHAN, FASTag, e-Way/GSP, Tally)
  7. Nancy AI with Human Approvals (links to `/nancy-ai`)
  8. FAQ (6 questions covering pricing, 5 seats, data control, migration from Excel, offline/local AI, TranZfort pairing).

---

### Page 3: Documents & Print Studio (`/documents`) — Hub 2 (**NEW**)
- **SEO Title:** `Bilty, LR & Goods Receipt Software India | Print Studio | ZAFTYS` *(trim ≤60 chars: `Bilty & LR Software India | Print Studio | ZAFTYS` — 49 chars)*
- **Meta Description:** `Generate branded 3-copy Bilty, Lorry Receipt (LR) & Goods Receipt (GR) tied to trips and billing in ZAFTYS TMS—or try our free no-login LR PDF maker.`
- **JSON-LD:** `SoftwareApplication`, `FAQPage`, `BreadcrumbList`
- **H1:** `Bilty, LR & Goods Receipt software tied directly to your trips.`
- **CTAs:** `[ Try Free LR / Bilty Maker (No Login) ]` (`/resources/lr-bilty-generator`) · `[ Unlock Branded Print Studio in TMS ]` (`/pricing`)
- **Sections:**
  1. Hero + Dual CTA (Free Maker vs. Full Print Studio)
  2. 4 Core Capabilities: Custom Logo & Own Number Series · 3-Copy Print Layout (Consignor/Consignee/Driver) · Paid / To-Pay / TBB & GST Rule 54 Templates · 1-Click LR-to-Invoice & ePOD Attachment
  3. Free Tool vs. Print Studio in TMS Comparison Table (drives high-intent upgrade from `/resources/lr-bilty-generator`)
  4. **Scope Clarity Note:** Operational document templates configurable to your GST/RCM/FCM rules; statutory/tax validation remains tenant-verified.
  5. FAQ (Bilty vs LR vs Consignment Note, own number series, GST 5% RCM vs 18% FCM, PDF/thermal/dot-matrix print readiness).

---

### Page 4: Nancy AI (`/nancy-ai`) — Hub 4 (**NEW — 301 `/intelligence/ai` → `/nancy-ai`**)
- **SEO Title:** `Nancy AI | Local & BYOK AI Copilot for Logistics | ZAFTYS` (57 chars)
- **Meta Description:** `Practical transport AI without runaway token bills: built-in local AI, 1,000 monthly managed credits included in ZAFTYS TMS, BYOK support & human approvals.`
- **JSON-LD:** `SoftwareApplication`, `FAQPage`, `BreadcrumbList`
- **H1:** `Nancy AI: Practical transport intelligence without runaway AI bills.`
- **CTAs:** `[ See Nancy in Live Demo ]` (`/contact?intent=demo&topic=nancy-ai`) · `[ View AI Credit Packs ]` (`/pricing#ai-packs`)
- **Sections:**
  1. Hero (explicitly eliminates the old *"Not a live chat product today"* contradiction)
  2. **3-Mode AI Economics Table:**
     - *Local Small-LLM Baseline:* `₹0` credit burn for daily chat & basic queries.
     - *Managed Premium Credits:* `50/day` & `1,000/month` included in `₹2,999/mo` TMS; optional packs: `S (₹499 / +1,000)`, `M (₹1,199 / +3,000)`, `L (₹2,999 / +10,000)`.
     - *BYOK (Bring Your Own Key):* Plug in your own OpenAI/Anthropic/Gemini key for full cost & vendor control.
  3. **Human-in-the-Loop Safety & Auditability:** Nancy searches, extracts (Bilty/LR/POD OCR), and drafts freely; every state-changing action requires explicit human approval and writes an audit log.
  4. **Execution Continuity Guarantee:** Core TMS workflows (dispatch, bilty, fleet, billing) never lock or stop if premium AI credits reach zero.
  5. **Roadmap (`Coming Soon` Badge):** Deeper multi-step autonomous workflow orchestration (strictly separated from shipped chat/OCR/approval features).
  6. FAQ (Local vs Cloud accuracy variance, BYOK data handling, credit rollover/caps, zero-lock guarantee).

---

### Page 5: Pricing (`/pricing`) — Hub 5 (**UPDATED 2026-12-10**)
> **Pricing Change Log (2026-12-10):** Retired the old `₹25,000/year` annual toggle and `NAN-C Credit Packs` (`₹499 / ₹1,199 / ₹2,999`). Launched **Free Single-User TMS + Unlimited Free Local Running NAN-C AI**, `₹2,999/mo` Team (5 seats + Local LLM + Gemini + BYOK), **Custom Enterprise**, and **Always-Free TranZfort**. Marketing headline doubles down on **Free TMS with Unlimited Free Local Running LLM**.

- **SEO Title:** `Pricing | Free TMS + Unlimited Local AI & ₹2,999/mo Team | ZAFTYS`
- **Meta Description:** `Free single-user ZAFTYS TMS with unlimited free local NAN-C AI. Scale to 5 seats + Gemini AI + BYOK at ₹2,999/mo, custom Enterprise, and always-free TranZfort.`
- **JSON-LD:** `SoftwareApplication` (`pricingSoftwareSchema`) with `Offer` entries for TranZfort (`0` INR), TMS Solo (`0` INR), TMS Team (`2999` INR / `MON`), and TMS Enterprise (Custom), plus `FAQPage` and `BreadcrumbList`
- **H1:** `Free Transport Software. Unlimited Local Running AI.`
- **Layout (Shipped 2026-12-10):**
  1. **Hero Value Pills:** Free Single-User TMS + Unlimited Local LLM (`₹0`) · Team 5 Seats + Local LLM + Gemini + BYOK (`₹2,999/mo`) · TranZfort Always Free (`0% Commission`).
  2. **3-Tier ZAFTYS TMS Grid:**
     - **ZAFTYS TMS Solo (`₹0 / forever · 1 user`):** Full core TMS (dispatch, A4/Thermal Print Studio LR/Bilty, fleet, GST billing, One-Push TranZfort overflow, Web + Desktop) + **Unlimited free local running NAN-C AI** (`₹0` token burn, offline-ready) → Direct CTA `Start Free on ZAFTYS TMS` (`https://app.zaftys.com`).
     - **ZAFTYS TMS Team (`₹2,999/mo · 5 seats`, Most Popular):** Everything in Solo + 5 role-based seats + Unlimited Local LLM + built-in **Gemini Cloud AI** + **BYOK (Bring Your Own Key)** + Mobile Companion → CTA `Book 15-Min Live Demo` (`/contact?intent=demo&plan=team`).
     - **Enterprise (`Custom`):** Multi-branch seats, custom/private AI deployment, ERP/Tally/Logistics APIs, dedicated onboarding & SLA → CTA `Contact Sales` (`/contact?intent=demo&plan=enterprise`).
  3. **Dedicated TranZfort Always-Free Banner (`₹0 Forever`):** 0% commission forever, 20 free loads/day (2–30 day validity), free local NAN-C AI in Android app, One-Push Overflow from TMS → CTA `Join TranZfort Free (₹0)`.
  4. **2-Column Modular PAYG Add-Ons (`#addons` — NAN-C Credit Packs retired):**
     - *Team & Fleet Scale:* Extra Seat (`₹399/seat/mo`) · Fleet Scale Block +25 trucks (`₹799/mo`) · Storage/Archive expansion (catalog).
     - *India Compliance & Comms:* WhatsApp Utility Pack (`₹499`) · VAHAN Compliance Pack (`₹299`) · FASTag Sync (`₹499/mo`) · e-Way/GSP & Tally Connectors (catalog).
  5. **Zero-Meter AI & Pricing Fairness Guarantee** + `AgenticSurfacesBand` + **Pricing & Billing FAQ** (fires `pricing_faq_expand`).

---

### Page 6: TranZfort Network (`/network/tranzfort`) — Hub 3 (Upgrade)
- **SEO Title:** `TranZfort | Free Truck Load Board & Freight Network India | ZAFTYS` *(trim: `TranZfort | Free Load Board & Freight Network | ZAFTYS` — 54 chars)*
- **Meta Description:** `Post overflow loads or find direct return trucks across India with zero commission. Supplier and Trucker apps are always free (₹0) and pair with ZAFTYS TMS.`
- **H1:** `Fill overflow loads and source market trucks—with zero commission.`
- **Upgrades:** Lead clearly with `₹0 Forever` for Suppliers & Truckers; add direct comparison (*WhatsApp Broker Groups vs. TranZfort*); keep environment/bridge readiness note cleanly in FAQ; cross-link to `/zaftys-tms` and `/resources/trip-profit-calculator`.

---

### Page 7: Use Cases (`/use-cases` + 4 Leaves) (**NEW — Replaces Thin `/cities/*` Doorways**)
- `/use-cases` (Hub)
- `/use-cases/sme-transporters` — *10–50 Truck SME Transporters (Moving Off WhatsApp & Excel)*
- `/use-cases/multi-branch-dispatch` — *Multi-Branch Transport Offices (Nagpur, Pune, Bhiwandi, Raipur, Ahmedabad hubs)*
- `/use-cases/brokerage-overflow-network` — *Freight Brokers & Market-Truck Execution (TMS + TranZfort Overflow)*
- `/use-cases/bilty-billing-operations` — *Document-Heavy & Bilty-Intensive Operations (Print Studio + ePOD + GST)*
- **SEO Rule:** Naturally reference major Indian transport nagars/hubs inside real operational workflows without creating fake branch NAPs or thin city doorway pages.

---

### Page 8: Contact & Demo Qualification (`/contact`) — Upgrade
- **Upgrade:** Split into clear intent tabs (`Book TMS Demo` | `Request Freight Quote` | `Partner / TranZfort` | `General`).
- **Demo Qualification Fields (maps to existing Hostinger `/api/contact.php` → `contact@zaftys.com`):**
  - Name, Company, Phone/WhatsApp, Email, City/PIN (keep existing optional fields!)
  - Role (`Owner / MD`, `Dispatch / Ops Manager`, `Accounts / Billing`, `Shipper / Plant Logistics`)
  - Fleet / Monthly Trip Band (`1–10 trucks`, `10–50 trucks`, `50+ trucks`, `Broker / 3PL`)
  - Current Tools (`Excel + WhatsApp`, `Tally + Paper Bilty`, `Existing TMS`)
  - Priority Pain (`Bilty/LR & Billing`, `Dispatch & Tracking`, `Fleet Maintenance`, `Overflow Sourcing`, `Nancy AI / OCR`)
  - Preferred Demo Mode (`15-Min Zoom/Meet`, `WhatsApp Walkthrough`)
- Fires `form_demo_submit` (when `intent=demo`) alongside existing `form_contact_success`.
