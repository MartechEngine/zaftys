# ZAFTYS Free No-Login Tools Specification (`docs/free-tools-spec.md`)

**Branch:** `SEO-content-improvement-dec-26`  
**Zone:** **Zone B** (AdSense + Direct B2B Sponsor Slots + Funnel CTAs)  
**Base Hub:** `/free-tools` (Tools Directory; `/resources` hosts Tools + Blog + Reports; legacy `/resources/<slug>` URLs 301-redirect to `/free-tools/<slug>`)  
**Access Policy:** **100% Zero-Login, Client-Side Execution** (no paywall, no forced email gate, instant browser calculation/PDF, optional `localStorage` convenience only)  
**Companion Docs:** [`review-improvement.md`](./review-improvement.md) · [`keywords-bank.md`](./keywords-bank.md) · [`adsense-and-sponsor-monetization.md`](./adsense-and-sponsor-monetization.md) · [`code-writing-rules-dec-26.md`](./code-writing-rules-dec-26.md)

---

## 1. Shared Architecture & Mandatory Page Contract

Every tool under `/resources/<slug>` MUST follow this exact vertical structure to protect Core Web Vitals (CLS = 0), satisfy Google AdSense thin-content rules, and maximize SaaS/TranZfort conversion:

1. **Compact Hero (Above the Fold):**
   - Breadcrumb: `Home > Resources > [Tool Name]` (`BreadcrumbList` JSON-LD)
   - Single `<h1>` matching primary search query + 1-line utility subtitle + badge: `Free Tool · No Login Required · India Ops`
   - **NO ad units above the fold.**
2. **Interactive Tool Card (Primary Viewport):**
   - Clean 2-column desktop layout (`Inputs` left, `Live Output Card` right); single-column stacked on mobile.
   - Instant recalculation or single primary button (`Calculate` / `Generate Printable PDF`) + `Reset` + `Copy Summary` / `Share on WhatsApp`.
   - Fires GA4 event `tool_calculate_click` (or `tool_pdf_download`) with `{ tool_slug }`.
3. **Contextual Conversion Strip (Directly Below Output Card):**
   - High-contrast single-row CTA passing the user's immediate job to **ZAFTYS TMS**, **Print Studio (`/documents`)**, **TranZfort (`₹0`)**, or **Freight Desk**.
   - Fires `tool_result_cta_click` with `{ tool_slug, cta_target }`.
4. **Zone B Ad Slot 1 (`post_result`):**
   - Fixed `min-height` container (`SmartAdSlot`) placed **below** the output + conversion strip (never between inputs and output).
5. **Formula, Statutory Basis & Worked Indian Example (400–600 Words Mandatory):**
   - Explains exact math, statutory citations (MoRTH, CGST Rule 138(10), GST Rule 54, Section 194 MV Act), and one realistic Indian worked example.
   - Prevents AdSense thin-content rejection and ranks for informational + calculator queries.
6. **Zone B Ad Slot 2 (`mid_card`):** Native sponsored partner card between Formula Guide and FAQ.
7. **FAQ Section (4–5 Questions + `FAQPage` JSON-LD):** Directly targets Google PAA & AI Overviews.
8. **Related Tools & Deep Guides Strip:** Links to 2 sibling `/resources/*` tools + 1–2 related `/blog/*` posts + 1 Zone A Hub.
9. **Desktop Sticky Sidebar (`xl+`, Zone B Ad Slot 3):** `300×250` / `300×600` `SmartAdSlot` + compact *"Run this automatically in ZAFTYS TMS (₹2,999/mo)"* card.
10. **Bottom Methodology Note:** Standard honest scope note (e.g., *"Indicative calculation / operational template. Verify final statutory compliance against RC, GSTIN, and current gazette notifications."*).

### Shared JSON-LD Schema
Every tool page emits:
- `WebApplication` (`applicationCategory: "BusinessApplication"`, `operatingSystem: "Web"`, `offers: { price: "0", priceCurrency: "INR" }`)
- `FAQPage` (matching visible FAQs 1:1)
- `BreadcrumbList`

---

## 2. Rollout Priority

| Phase | Priority | Tools | Why First |
| :--- | :---: | :--- | :--- |
| **Phase 3A** | **P0** | 1. `/resources/lr-bilty-generator`<br>2. `/resources/32ft-container-load-calculator`<br>3. `/resources/axle-load-gvw-calculator`<br>4. `/resources/diesel-escalation-calculator`<br>5. `/resources/freight-rate-calculator` | Directly captures highest-velocity SaaS acquisition (`bilty/lr`) + existing Page-1 GSC impressions (`32ft`, `axle`, `diesel`, `freight rates`). |
| **Phase 4** | **P1** | 6. `/resources/eway-bill-validity-calculator`<br>7. `/resources/gta-gst-rcm-calculator`<br>8. `/resources/trip-profit-calculator` | Deepens compliance/finance traffic, supports ODC & GTA GST blogs, and drives TranZfort trucker acquisition. |

---

## 3. Detailed Tool Specifications (All 8 Tools)

### Tool 1: Free Online LR / Bilty PDF Generator (`P0`)
- **URL:** `/resources/lr-bilty-generator`
- **SEO Title:** `Free Online LR / Bilty Maker PDF India (No Login) | ZAFTYS`
- **Meta Description:** `Create and print GST-ready Lorry Receipt (LR / Bilty / GR) PDFs online for free without login. Consignor, Consignee, Driver & Office copies with RCM/FCM toggle.`
- **Target Keywords:** `online bilty maker free`, `free lorry receipt generator pdf`, `lr format india gst rcm`, `create lr online without login`, `3 copy bilty format`
- **Inputs:**
  - *Header:* Transport Company Name, Address, Phone, GSTIN (optional), LR/GR Number, Date, Copy Type (`Consignor Copy`, `Consignee Copy`, `Driver Copy`, `3-Copy Set`)
  - *Parties:* Consignor (Name, Address, GSTIN), Consignee (Name, Address, GSTIN), From City, To City
  - *Vehicle & Cargo:* Truck Reg No, Package Count, Packing Method, Cargo Description, Actual Weight (kg/MT), Charged Weight (kg/MT), Invoice No & Declared Value (`₹`), e-Way Bill No (optional)
  - *Commercial & Tax:* Freight Basis (`To Pay`, `Paid`, `TBB`), Basic Freight (`₹`), Loading/Unloading/Hamali (`₹`), Other Charges (`₹`), GST Mode (`5% RCM — Consignee Pays`, `12% / 18% Forward Charge — GTA Pays`, `Exempt / Unregistered`)
  - *Liability:* Owner's Risk vs. Carrier's Risk toggle + standard GST Rule 54 / HSN `996511` declaration auto-filled.
- **Outputs:**
  - Live visual A4/A5 preview of the LR/Bilty with automatic total calculation and GST declaration line.
  - Client-side printable PDF export (`window.print()` styled A4 print stylesheet OR lightweight client-side PDF library — zero server storage of user party data; display *"Generated locally in your browser — nothing is uploaded"* trust badge).
- **Primary Conversion CTA:** `Want your company logo, auto-LR number series, party ledger & 1-click invoicing? Run Print Studio in ZAFTYS TMS (₹2,999/mo) →` → `/documents`
- **Linked Guides:** `/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide`, `/blog/epod-fastag-eway-bill-billing-india`, `/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide`

---

### Tool 2: 32ft Container & Truck Load Calculator (`P0`)
- **URL:** `/resources/32ft-container-load-calculator`
- **SEO Title:** `32 Ft Container Truck Load & CFT/CBM Calculator (SXL/MXL) | ZAFTYS`
- **Meta Description:** `Calculate 32ft SXL (7-9T) vs MXL (14-18T) container capacity in CFT, CBM & tons. Check cube-out vs weigh-out and compare 14ft to 32ft HQ trucks free.`
- **Target Keywords:** `32ft sxl container capacity`, `32ft mxl container capacity`, `32 ft vehicle cbm capacity`, `sxl vs mxl`, `truck cft calculator india`
- **Inputs:**
  - Cargo Unit Type (`Carton / Box`, `Standard Pallet 1200×1000 mm`, `Euro Pallet 1200×800 mm`, `Custom`)
  - Unit Dimensions: Length, Width, Height (unit toggle: `cm`, `mm`, `inches`, `feet`)
  - Quantity of Units, Weight per Unit (`kg`), Stackable (`Yes` / `No`, max stack layers)
  - Target Truck Selector (optional auto-recommend across `14ft`, `17ft`, `19ft`, `20ft`, `22ft`, `24ft`, `32ft SXL`, `32ft MXL`, `32ft HQ`)
- **Core Math:**
  - $\text{Unit CFT} = L_{\text{ft}} \times W_{\text{ft}} \times H_{\text{ft}}$; $\text{Total CBM} = \text{Total CFT} / 35.3147$
  - $\text{Cargo Density} = \text{Total Weight (kg)} / \text{Total CFT}$
  - Compare against usable deck volume (apply configurable packing efficiency factor, default `85%`, clearly displayed) and typical legal payload band (`32ft SXL: ~7–9T, ~2,048 gross CFT`; `32ft MXL: ~14–18T, ~2,048 gross CFT`; `32ft HQ: ~2,432 gross CFT`).
  - **Cube-Out vs. Weigh-Out Alert:** Flags whether volume or weight hits the truck limit first, and recommends the optimal chassis class.
- **Outputs:** Total CFT, Total CBM, Total Weight (kg & MT), Cargo Density (`kg/CFT`), Fill % Bar (Volume vs Weight), Cube-Out/Weigh-Out Badge, and Best Chassis Recommendation Table.
- **Primary Conversion CTA:** `Book 32ft SXL/MXL via ZAFTYS Fleet Desk or find return trucks free on TranZfort (₹0) →` → `/network/tranzfort` + `/fleet`
- **Linked Guides:** `/blog/32-feet-container-truck-dimensions-payload-sxl-mxl-guide`, `/blog/ftl-vs-ptl-freight-services-india-cost-break-even-guide`, `/blog/planning-industrial-shipments`

---

### Tool 3: India Axle Load & GVW Limit Calculator (`P0`)
- **URL:** `/resources/axle-load-gvw-calculator`
- **SEO Title:** `India Truck Axle Load & GVW Calculator (MoRTH Rules 2026) | ZAFTYS`
- **Meta Description:** `Check legal MoRTH GVW limits, net payload after tare, 5% tolerance & Section 194 overload fine risk for 6W to 18W rigid trucks and multi-axle trailers.`
- **Target Keywords:** `maximum gvw for rigid trucks is`, `6 axle truck weight limit`, `10 wheeler passing weight`, `12 wheeler gvw india`, `section 194 overload fine calculator`
- **Inputs:**
  - Vehicle Type (`Rigid Truck` vs `Tractor-Trailer / Semi-Trailer`)
  - Axle / Wheeler Configuration (dropdown matching MoRTH S.O. 3467(E) bands: `2-Axle 6W (18.5T)`, `3-Axle 10W (28T)`, `4-Axle 12W (35T)`, `5-Axle 14W (42T)`, `5-Axle 16W (47.5T)`, `6-Axle Rigid 18W (49T)`, `4-Axle Trailer (39.5T–40T)`, `5-Axle Trailer (45.5T–49T)`, `6-Axle Trailer (55T)`)
  - Pneumatic Suspension (`No` / `Yes` — notes +1T per rear axle where applicable per MoRTH, with RC caveat)
  - Unladen / Tare Weight (MT — pre-filled with editable typical band)
  - Planned Cargo Weight (MT)
- **Core Math:**
  - $\text{Net Legal Payload} = \text{Legal GVW} - \text{Tare Weight}$
  - $\text{Total Gross Weight} = \text{Tare Weight} + \text{Cargo Weight}$
  - $\text{Excess Weight} = \max(0, \text{Total Gross Weight} - \text{Legal GVW})$
  - **5% Tolerance & Sec 194 MV Act Indicator:** Under Section 194(1A) MV Act (amended 2019), minimum fine `₹20,000` + `₹2,000` per excess tonne (plus offloading liability). Displays `Legal`, `Within 5% Tolerance Risk Zone`, or `Overloaded — Sec 194 Fine Exposure`.
  - *Mandatory Caveat:* RC book GVW & axle-wise limits supersede general MoRTH caps.
- **Outputs:** Legal GVW Cap (MT), Estimated Net Payload (MT), Excess Tonnage, Compliance Status Badge, Estimated Sec 194 Fine Exposure (`₹`), Axle Schematic Reference.
- **Primary Conversion CTA:** `Track RC fitness, permits, axle compliance & weighbridge slips in ZAFTYS TMS (₹2,999/mo) →` → `/zaftys-tms`
- **Linked Guides:** `/blog/india-axle-load-gvw-limits-heavy-freight`, `/blog/steel-coil-transport-basics`, `/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits`

---

### Tool 4: Diesel Escalation & Freight Negative Adjustment Calculator (`P0`)
- **URL:** `/resources/diesel-escalation-calculator`
- **SEO Title:** `Diesel Escalation & Freight Negative Adjustment Calculator | ZAFTYS`
- **Meta Description:** `Calculate transport diesel price escalation or negative freight adjustment in India. Includes copyable contract fuel surcharge clause and worked examples.`
- **Target Keywords:** `diesel escalation formula`, `fuel escalation formula`, `freight negative adjustment`, `diesel surcharge calculator transport india`
- **Inputs:**
  - Calculation Method (`Percentage Fuel Weightage Method` vs `KMPL Mileage Method`)
  - Base Freight Rate (`₹/trip`, `₹/km`, or `₹/MT`)
  - Base Diesel Price (`₹/L`, e.g., `90.00`) & Current IOCL Diesel Price (`₹/L`, e.g., `95.20`)
  - Fuel Weightage % (e.g., `35%`–`45%`) OR Distance (km) + Agreed Mileage (`km/L`)
  - Deadband / Trigger Threshold (`±₹1/L` or `±2%` optional)
- **Core Math:**
  - *Weightage Method:* $\Delta\% = \frac{P_{\text{curr}} - P_{\text{base}}}{P_{\text{base}}} \times W_{\text{fuel}}$; $\text{Revised Rate} = R_{\text{base}} \times (1 + \Delta\%)$
  - *KMPL Method:* $\text{Fuel Delta per Trip} = \frac{\text{Distance}}{\text{KMPL}} \times (P_{\text{curr}} - P_{\text{base}})$
  - Explicitly labels positive delta as **Fuel Escalation (+)** and negative delta (when current diesel < base diesel) as **Freight Negative Adjustment (−)**.
- **Outputs:** Revised Rate (`₹`), Net Adjustment (`₹` and `%`), Escalation vs. Negative Adjustment Badge, and a **1-Click Copyable Contract Clause** pre-filled with the user's parameters.
- **Primary Conversion CTA:** `Automate client rate cards, diesel revisions & GST billing in ZAFTYS TMS (₹2,999/mo) →` → `/zaftys-tms`
- **Linked Guides:** `/blog/diesel-surcharge-freight-contract-india`, `/blog/truck-freight-rates-india-cost-rate-benchmarking-guide`

---

### Tool 5: India Truck Freight Rate & PTKM Calculator (`P0`)
- **URL:** `/resources/freight-rate-calculator`
- **SEO Title:** `Truck Freight Rate per km & PTKM Calculator India (2026) | ZAFTYS`
- **Meta Description:** `Estimate Indian FTL truck transport cost per km, per ton (₹/MT) & PTKM from diesel, mileage, toll, driver batta, EMI and empty return factor.`
- **Target Keywords:** `truck freight rates per km india`, `truck fare calculator india`, `ptkm freight rate calculation`, `truck bhada per km`, `fr8 rates calculator alternative`
- **Inputs:**
  - One-Way Distance (km)
  - Truck Class Preset (`14ft Eicher`, `19ft/20ft`, `32ft SXL`, `32ft MXL`, `10W Taurus`, `12W/14W`, `40ft Flatbed / Trailer`) — auto-populates editable defaults for KMPL, payload (MT), toll/km, daily fixed cost
  - Diesel Price (`₹/L`), Mileage (`km/L`), Estimated Toll (`₹`), Driver Batta + Loading/Misc (`₹`), Empty Return / Backhaul Wait Factor (`%`), Target Operator Margin (`%`)
- **Outputs:**
  - Cost Stack Breakdown Table (Diesel, Toll, Fixed/EMI/Crew, Empty Return Buffer, Margin)
  - Indicative Trip Rate Band (`Low – Mid – High ₹`), `₹/km`, `₹/MT`, and **PTKM (`₹ / Ton / km`)**
  - Clear honest disclosure: *"Cost-build estimate for benchmarking — not a live binding lane tariff."*
- **Primary Conversion CTA:** `Post this load free on TranZfort (₹0) or request a lane quote from ZAFTYS Freight Desk →` → `/network/tranzfort` + WhatsApp Quote
- **Linked Guides:** `/blog/truck-freight-rates-india-cost-rate-benchmarking-guide`, `/blog/spot-market-vs-dedicated-fleet-india`, `/blog/reduce-empty-return-trips`

---

### Tool 6: e-Way Bill Validity Calculator — Normal & ODC (`P1`)
- **URL:** `/resources/eway-bill-validity-calculator`
- **SEO Title:** `e-Way Bill Validity Calculator India (200 km Normal & 20 km ODC) | ZAFTYS`
- **Meta Description:** `Calculate exact GST e-Way Bill expiry date and days under CGST Rule 138(10): 200 km/day for normal trucks and 20 km/day for ODC or multimodal ship legs.`
- **Target Keywords:** `eway bill validity calculator 200 km per day`, `odc eway bill validity 20 km per day`, `eway bill expiry date calculator`
- **Inputs:** Approximate Distance (km), Cargo Type (`Normal Road Cargo — 200 km/day` vs `Over-Dimensional Cargo (ODC) / Multimodal Ship Leg — 20 km/day`), Generation Date & Time (IST).
- **Core Math (CGST Rule 138(10)):**
  - $\text{Days} = \max(1, \lceil \text{Distance} / 200 \rceil)$ for Normal; $\max(1, \lceil \text{Distance} / 20 \rceil)$ for ODC / multimodal ship leg.
  - Expiry = Midnight (`23:59 IST`) of the relevant day counted from the midnight following generation, plus note on the **8-hour extension window** before/after expiry.
- **Outputs:** Validity Days, Exact Expiry Date & Time (`23:59 IST`), Extension Window Reminder.
- **Primary Conversion CTA:** `Prevent e-Way Bill expiry fines with ZAFTYS TMS trip alerts & e-Way/GSP sync →` → `/zaftys-tms`
- **Linked Guides:** `/blog/epod-fastag-eway-bill-billing-india`, `/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits`

---

### Tool 7: GTA GST RCM vs. Forward Charge Checker (`P1`)
- **URL:** `/resources/gta-gst-rcm-calculator`
- **SEO Title:** `GTA GST Calculator India: 5% RCM vs 18% Forward Charge | ZAFTYS`
- **Meta Description:** `Check GST applicability on Goods Transport Agency (GTA) freight in India: 5% RCM, 5% FCM without ITC, or 18% FCM with ITC, plus copyable LR declaration.`
- **Target Keywords:** `gta rcm applicability`, `rcm on freight`, `gta gst 5 percent rcm vs 18 percent forward charge`, `hsn 996511 freight gst rules`
- **Inputs:** GTA GST Option (`RCM — Recipient Pays`, `Forward Charge — No ITC`, `Forward Charge — With ITC`), Recipient Category (`Registered Body Corporate / Factory / Society / Partnership / GST-Registered Person` vs `Unregistered Individual / Exempt`), Freight Amount (`₹`).
- **Outputs:** Applicable GST Rate (`5%` or `18%` or `Exempt`), Who Pays Tax (`Consignor/Consignee under RCM` vs `GTA under FCM`), ITC Eligibility for GTA & Shipper, Calculated GST (`₹`), Total Invoice Value (`₹`), and **Copyable LR/Invoice Declaration Text** (HSN `996511`).
- **Primary Conversion CTA:** `Generate GST-compliant LRs & party invoices automatically in Print Studio →` → `/documents`
- **Linked Guides:** `/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide`

---

### Tool 8: Truck Trip Profit & Running Cost Calculator (`P1`)
- **URL:** `/resources/trip-profit-calculator`
- **SEO Title:** `Truck Trip Profit & Monthly Running Cost Calculator India | ZAFTYS`
- **Meta Description:** `Calculate net truck profit per trip, margin %, and breakeven ₹/km after diesel, FASTag toll, driver batta, broker commission, detention & EMI.`
- **Target Keywords:** `monthly truck profit calculation`, `truck running cost per km india`, `trip margin calculator fleet owner`
- **Inputs:** Trip Freight Revenue (`₹`), Distance (`km`), Diesel Spend (`₹`), FASTag Toll (`₹`), Driver Batta & Food (`₹`), Loading/Unloading/RTO/Misc (`₹`), Broker Commission (`₹` or `%`), Detention Cost (`₹`), Prorated EMI + Insurance + Tyre/Maintenance (`₹`).
- **Outputs:** Gross Revenue, Total Trip Expense, **Net Profit (`₹`)**, Net Margin (`%`), Breakeven Rate (`₹/km`), Commission Impact Callout (*"Broker commission took X% of your net profit"*).
- **Primary Conversion CTA:** `Keep 100% of your return-load margin on TranZfort (₹0 Commission) or track fleet P&L in ZAFTYS TMS →` → `/network/tranzfort` + `/zaftys-tms`
- **Linked Guides:** `/blog/online-truck-load-marketplaces-india-freight-apps-guide`, `/blog/reduce-empty-return-trips`

---

## 4. v2 Upgrade & Improvement Plan (Code Audit + Actionable Roadmap)

> **Audit Date:** December 2026  
> **Scope:** Live audit of `/free-tools` (`src/pages/FreeTools.tsx`, `src/components/resources/ToolPageLayout.tsx`, `src/lib/tools/calculators.ts`) and all 8 tool pages under `src/pages/resources/*.tsx`.  
> **Objective:** Upgrade all 8 tools from v1 MVP calculators into genuinely daily-usable Indian transport operations utilities — with **Tool 1 (LR / Bilty PDF Generator)** as the #1 priority flagship acquisition tool — while preserving 100% client-side privacy, CLS = 0, and clean paid differentiation for **ZAFTYS TMS / Print Studio (`₹2,999/mo`)** and **TranZfort (`₹0`)**.

---

### 4.1 Cross-Cutting Platform Upgrades (All 8 Tools + `/free-tools` Hub)

#### Audit Gaps Found
1. **Route Sync:** Live canonical URLs are `/free-tools/<slug>` (`src/lib/site-paths.ts`), while older spec sections still cite `/resources/<slug>`.
2. **Missing Utility Action Bar:** 0 of 8 tools have `Share on WhatsApp`, only 1 (`LrBiltyGenerator`) has `Reset`, and only 2 (`DieselEscalation`, `GtaGstRcm`) have `Copy Summary`. In Indian road transport, dispatchers and brokers share numbers over WhatsApp constantly.
3. **Missing Analytics Events:** `tool_calculate_click` is not fired on any of the 7 calculators (only `LrBiltyGenerator` fires `tool_pdf_download`).
4. **No Browser-Local Memory (`localStorage`):** Repeat users must re-enter company details, diesel price, or truck defaults on every visit.
5. **Numeric Input UX Friction:** Controlled `Number(e.target.value)` inputs cause the sticky-`0` typing bug on mobile/desktop when clearing a field, and several inputs lack upper/lower bounds or quick scenario presets.
6. **FAQ Depth Gap for PAA / AI Overviews:** `EwayBillValidityCalculator`, `GtaGstRcmCalculator`, and `TripProfitCalculator` currently ship with only 2 FAQs (target: 4–5 FAQs per tool).
7. **Hub Discoverability (`/free-tools`):** Currently a flat 8-card grid with no category filter or workflow sequence.

#### How to Fix (Shared Layer)
- **Shared Action Bar Component (`src/components/resources/ToolActionBar.tsx`):**
  - Provide reusable `Copy Summary` (plain-text formatted summary), `Share on WhatsApp` (`https://wa.me/?text=...` with clean Indian ₹ formatting + canonical tool URL), and `Reset Defaults` buttons across all 8 tools.
  - Fire `trackEvent("tool_calculate_click", { tool_slug, action })` (debounced on calculation or on action click) and `trackEvent("tool_share_whatsapp", { tool_slug })`.
- **Shared Local Persistence Hook (`src/lib/tools/useToolStorage.ts`):**
  - Optional browser-local `localStorage` persistence keyed by `zaftys_tool_<slug>_v2` with a 1-click **"Clear Saved Data"** action and visible *"Saved locally in your browser only — never uploaded"* indicator.
- **Cross-Tool Handoff via URL Query Params (`useSearchParams`):**
  - Support pre-filling key parameters between linked tools so users flow naturally across the suite:
    - `32ft Load Calculator` → `Freight Rate Calculator` (`?truck=32ft-mxl&payload=16`)
    - `Freight Rate Calculator` → `Trip Profit Calculator` (`?revenue=51243&distance=750&diesel=19833&toll=3375`)
    - `GTA GST Checker` → `LR / Bilty Generator` (`?gstMode=rcm_5&freight=50000`)
    - `e-Way Bill Calculator` → `LR / Bilty Generator` (`?ewayExpiry=...`)
- **Upgrade `/free-tools` Hub (`src/pages/FreeTools.tsx`):**
  - Add category filter pills (`All`, `Documents & GST`, `Load & Compliance`, `Pricing & Profit`) and a compact **"Common Dispatch Workflow"** strip (`1. Check Load & Axle → 2. Benchmark Freight → 3. Check GST & e-Way → 4. Print LR / Bilty`).
- **Print-Safe Layout (`ToolPageLayout.tsx` + `src/index.css`):**
  - Mark navbar, hero, conversion strip, ad slots, guide sections, FAQs, related links, sidebar, and footer with `print:hidden` (and add clean `@media print` rules in `src/index.css`) so printing from any tool — especially LR / Bilty — outputs only the clean document/summary.

---

### 4.2 Flagship Priority Upgrade — Tool 1: LR / Bilty PDF Generator (`/free-tools/lr-bilty-generator`)

#### Critical Audit Bugs in Current `LrBiltyGenerator.tsx`
1. **Broken Print Output:** Clicking `Print / Save Printable LR PDF` calls `window.print()`, but because `src/index.css` has zero `@media print` rules and `ToolPageLayout` / global header / footer lack `print:hidden`, the browser prints the entire marketing page (navbar, hero, ads, 600-word SEO guide, FAQs, footer) alongside a half-width preview box.
2. **Dead / Unwired Fields in `defaultState`:** `transporterPhone`, `consignorGstin`, `consigneeGstin`, `packages`, `chargedWeight`, `invoiceNo`, `declaredValue`, `otherCharges`, and `riskMode` exist in state but have **no form inputs**.
3. **CGST Rule 54(3) Compliance Gap in Preview:** Consignor GSTIN, Consignee GSTIN, Consignor/Consignee Addresses, Charged Weight, and Declared Goods Value are **not printed** on the LR preview.
4. **Missing Essential Indian Transport Fields:** No multi-item cargo rows, no packing method, no driver name/phone, no Advance vs. Balance freight breakdown, no Amount in Words (Indian Lakhs/Crores), no CGST/SGST vs IGST split, no POD signature block, and no 3-copy batch print.

#### Detailed v2 Improvement Plan (What & How to Build)

1. **Print-Perfect A4 / A5 Document Engine (Zero-Bloat, Instant):**
   - Add dedicated `@media print` rules in `src/index.css` (`@page { size: A4 portrait; margin: 8mm; }`, `-webkit-print-color-adjust: exact; print-color-adjust: exact;`).
   - Isolate a dedicated `#lr-print-sheet` container so printing outputs **only** the crisp, full-width LR/Bilty.
   - **Smart PDF Filename:** Temporarily set `document.title = \`${lrNumber}_${fromCity}-to-${toCity}\`` immediately before `window.print()` and restore in `onafterprint` so browser "Save as PDF" automatically suggests a clean filename.
   - **Copy & Paper Modes:**
     - `Single Copy (Full A4)` — select `Original (Consignor Copy)`, `Duplicate (Consignee Copy)`, `Triplicate (Driver / POD Copy)`, or `Quadruplicate (Office Copy)`.
     - `3-Copy Set (3 A4 Pages)` — prints Consignor + Consignee + Driver/POD copies in one click with CSS `break-after: page`.
     - `2-Up Half-A4 (Save Paper)` — prints 2 compact copies on a single A4 sheet separated by a dashed scissor cut-line (standard practice in Indian transport offices).
   - **2 Print Templates:**
     - `Classic Indian Bilty` (traditional boxed black/navy border grid, ultra ink-efficient for B&W office laser printers).
     - `Modern Corporate LR` (clean navy header bar with crisp tabular alignment).

2. **Structured 4-Tab / Accordion Form (Clean UX Without Form Fatigue):**
   - **Tab 1 — Transporter Profile (Auto-saved in `localStorage`):**
     - Transport Company Name, Branch/Office Address, Mobile/Phone, Email (optional), GSTIN (15-char format check), PAN (optional).
     - **Browser-Local Company Logo Upload:** `<input type="file" accept="image/png,image/jpeg,image/webp">` resized via canvas to max 240px width and stored in `localStorage` only (zero server upload; clear "Remove Logo" button).
     - LR / GR Number with **`+1 Next Serial`** button (remembers last LR number locally), LR Date, Copy Mode, Paper Layout, and Template selector.
   - **Tab 2 — Consignor, Consignee & Route:**
     - Consignor: Name, Address, GSTIN (with 15-char validator), Phone.
     - Consignee: Name, Address, GSTIN (with 15-char validator), Phone.
     - Origin (From City), Destination (To City), Delivery Type (`Door Delivery` / `Godown Delivery`), Billing Party (`Consignor` / `Consignee`).
     - **Local Recent Parties (Up to 5 saved in `localStorage`):** 1-click reuse of frequent shippers/consignees (while Print Studio in TMS offers unlimited cloud party master + ledger).
   - **Tab 3 — Vehicle, Driver & Multi-Line Cargo Table:**
     - Truck Reg No (auto-uppercase, e.g., `MH-27-BX-4821`), Vehicle Type (`32ft MXL`, `10W Taurus`, `14ft Eicher`, etc.), Driver Name, Driver Mobile.
     - **Dynamic Cargo Items (1–5 rows, `+ Add Row`):** Packages (Qty), Packing Type (`Cartons`, `Bags`, `Coils`, `Drums`, `Pallets`, `Bundles`, `Loose`), Description of Goods & Private Mark, Actual Weight, Charged Weight (with `kg` / `MT` unit selector).
     - Invoice No., Invoice Date, Declared Goods Value (`₹`), e-Way Bill No. (12-digit format validation), e-Way Bill Expiry Date.
   - **Tab 4 — Freight, Advance/Balance, GST & Insurance:**
     - Freight Basis (`TBB`, `To Pay`, `Paid`).
     - **Itemized Freight Charges:** Basic Freight (with optional `Rate × Charged Weight` quick-calc), Loading / Hamali, Unloading, Statistical / Bilty Charges, Detention / Halting, Other Charges.
     - **Advance Paid (`₹`) & Auto-Computed Balance Payable (`₹`)** — essential for To-Pay and driver settlement.
     - **Amount in Words (Indian Numbering — Lakhs/Crores):** Pure helper `numberToIndianWords(amount)` in `src/lib/tools/lr-helpers.ts` (e.g., *"Rupees Fifty-Three Thousand Five Hundred Only"*).
     - **GST Mode (HSN 996511) + Auto State-Code Tax Split:**
       - `5% RCM (Consignor/Consignee Pays)`, `5% Forward Charge (GTA — No ITC)`, `18% Forward Charge (GTA — Full ITC)`, `Exempt / Unregistered`.
       - Auto-detect Intra-State (`CGST + SGST`) vs Inter-State (`IGST`) by comparing first 2 state-code digits of Transporter GSTIN vs Billing Party GSTIN (with manual override toggle).
     - **"Hide Freight Amounts on Print" Toggle:** Lets consignors/transporters print a clean Driver/Consignee copy without exposing confidential TBB contract rates (`As Agreed / TBB`).
     - **Liability & Insurance:** `At Owner's Risk` vs `At Carrier's Risk` toggle + optional Transit Insurance block (Insured `Yes/No`, Insurer Name, Policy No., Date).

3. **Authentic Indian Bilty Preview & POD Footer:**
   - Dedicated **Proof of Delivery (POD) Acknowledgement Box** on Driver/Consignee copies: *"Received goods in good condition — Receiver Name, Mobile, Date & Time, Shortage/Damage Remarks, Receiver Signature & Company Stamp"*.
   - **Compact Standard Terms & Conditions** (4–5 concise bullet lines: jurisdiction, demurrages, owner's risk notice, GST Rule 54 / HSN 996511 declaration).
   - **1-Click WhatsApp Dispatch Summary:** Copies/sends LR No, Truck No, Driver Mobile, Origin → Destination, Packages/Weight, e-Way Bill No, and Freight Basis to WhatsApp.
   - **Clear Free vs. Paid Boundary:** Free tool saves 1 company profile + up to 5 local parties in browser; **ZAFTYS Print Studio (`₹2,999/mo`)** unlocks multi-branch auto-series, unlimited cloud party ledger, ePOD mobile photo capture, and 1-click LR → GST Freight Invoice billing.

---

### 4.3 Detailed Tool-by-Tool Upgrade Plan (Tools 2–8)

#### Tool 2: 32ft Container & Truck Load Calculator (`/free-tools/32ft-container-load-calculator`)
- **Current Gaps:** Single SKU only; missing pallet presets, stackability/max-layers logic, and `24ft` truck class; silently recommends `32ft HQ` even when load exceeds 1 truck; no multi-truck comparison table.
- **v2 Improvements:**
  1. **Quick Unit Presets:** `Custom Carton`, `Indian Standard Pallet (1200×1000 mm)`, `Euro Pallet (1200×800 mm)`, `200L Steel Drum`, `IBC Tank`.
  2. **Multi-SKU Cargo List (`+ Add Cargo Item`):** Support mixed carton/pallet loads in a single truck calculation, summing total CFT, CBM, weight, and floor footprint.
  3. **Stackability & Height Clearance Logic:** Add `Stackable (Yes/No)` + `Max Stack Layers` toggle. When non-stackable, compute **floor-area utilization %** (length × width vs deck `L × W`) so flat/fragile cargo isn't falsely marked as fitting due to empty air above it; flag if unit height exceeds truck internal door height.
  4. **Add `24ft` Closed Container + Multi-Truck Overflow Count:** If load exceeds 100% of `32ft MXL / HQ`, display exact truck count required (e.g., `2 × 32ft MXL` or `1 × 32ft MXL + 1 × 19ft`).
  5. **All-Chassis Comparison Matrix:** Compact table comparing `14ft` through `32ft HQ` side-by-side (`Volume %`, `Weight %`, `Fit Verdict`), plus 1-click **"Benchmark Freight Rate for Recommended Truck →"** handoff to `/free-tools/freight-rate-calculator`.
  6. **Action Bar & FAQs:** Add `Copy Summary`, `WhatsApp Share`, `Reset`, and expand FAQs from 3 to 5.

#### Tool 3: India Axle Load & GVW Limit Calculator (`/free-tools/axle-load-gvw-calculator`)
- **Current Gaps:** Flat dropdown with no Rigid vs. Trailer filter; flat `+1 MT` pneumatic bonus across all configs; no per-axle load breakdown or visual axle schematic; no upgrade suggestion when overloaded; only 3 FAQs.
- **v2 Improvements:**
  1. **Category Tabs (`Rigid Truck 6W–18W` vs `Tractor-Trailer 4A–6A`)** + **Calculation Mode Toggle**: `Plan Dispatch (Tare + Cargo)` vs `Verify Weighbridge Slip (Gross − Tare)`.
  2. **Lightweight Inline SVG Axle Schematic + Per-Axle MoRTH Caps:** Render clean axle diagram showing steer, drive, tandem, and tridem axle groups with MoRTH S.O. 3467(E) statutory per-axle caps (e.g., Front 7.5T, Single Rear 11.5T, Tandem 21T, Tridem 27T) and accurate pneumatic suspension note (applicable per eligible rear axle, subject to RC endorsement).
  3. **Smart Legal-Truck Upgrade Suggestion:** When overloaded, automatically recommend the smallest legal wheeler configuration (e.g., *"Switch from 10W (28T) to 12W (35T) to carry 21.0 MT legally with ₹0 fine"*).
  4. **Itemized Section 194(1A) Fine & Headroom Card:** Show remaining legal payload headroom when compliant; when overloaded, itemize `₹20,000 Base Fine + ₹2,000 × ceil(excess MT)` + offloading cost warning + Section 194(1B) refusal-to-weigh penalty (`₹40,000`) note.
  5. **Action Bar & FAQs:** Add `Copy Summary`, `WhatsApp Share`, `Reset`, and expand FAQs to 5.

#### Tool 4: Diesel Escalation & Freight Negative Adjustment Calculator (`/free-tools/diesel-escalation-calculator`)
- **Current Gaps:** Rate unit hardcoded to `₹/trip`; deadband only in `±₹/L` (no `±%` option); no monthly/annual impact; no sensitivity table; contract clause lacks IOCL city and review frequency.
- **v2 Improvements:**
  1. **Rate Unit Selector (`₹/Trip`, `₹/km`, `₹/MT`)** + **Deadband Mode (`±₹/L` or `±%`)** + **Deadband Rule Toggle** (`Apply Full Delta Once Triggered` vs `Apply Excess Above Deadband Only`).
  2. **Monthly & Annual Impact Calculator:** Optional `Trips / Month` input showing total monthly and annual billing delta (`+₹` escalation or `−₹` negative adjustment).
  3. **Diesel Sensitivity Ladder Table (`−₹6/L` to `+₹6/L` in ₹2 steps):** Ready-to-share rate revision annexure showing exact revised freight at each pump price band.
  4. **Contract-Ready Clause Builder:** Add `IOCL Benchmark City` (Mumbai, Delhi, Pune, Nagpur, Ahmedabad, Chennai, Kolkata, Bengaluru, Custom) and `Review Cycle` (`1st & 16th Fortnightly`, `Monthly on 1st`, `Quarterly`) so the generated clause is immediately paste-ready for Indian transport agreements.
  5. **Action Bar & FAQs:** Add `WhatsApp Share`, `Reset`, and expand FAQs to 5.

#### Tool 5: India Truck Freight Rate & PTKM Calculator (`/free-tools/freight-rate-calculator`)
- **Current Gaps:** Changing distance does not auto-update toll or trip cycle days (causing stale cost errors); missing `17ft`, `22ft`, `14W`, `16W` presets; no corridor quick-fill; no visual cost stack bar; no quote comparison mode.
- **v2 Improvements:**
  1. **Smart Auto-Sync (Distance → FASTag Toll & Cycle Days):** Changing distance or truck preset automatically recalculates indicative toll (`distance × tollPerKm`) and cycle days (`ceil(distance / 350) + 1`), with a manual override flag and 1-click "Reset Auto" badge.
  2. **Corridor Quick-Fill Chips:** One-click Indian highway presets (`Nagpur → Pune 710 km`, `Mumbai → Delhi 1,420 km`, `Pune → Bengaluru 840 km`, `Ahmedabad → Mumbai 530 km`, `Chennai → Hyderabad 630 km`).
  3. **Expanded Vehicle Presets:** Add `17ft`, `22ft`, `14-Wheeler (28T)`, and `16-Wheeler (32T)`.
  4. **Quote Reality-Check Box (Optional):** Enter a broker/transporter quote (`₹`) to immediately see variance vs. cost-build (`±₹`, `±%`), implied margin %, and whether the quote is *Below Cost*, *Fair Band*, or *High*.
  5. **Visual Stacked Cost-Share Bar + Cross-Tool Handoff:** Horizontal bar showing % share (Diesel / Toll+Crew / Fixed / Empty Return / Margin) + **"Analyze Net Trip Profit →"** button linking to `/free-tools/trip-profit-calculator` with pre-filled numbers + `WhatsApp Share` + 5 FAQs.

#### Tool 6: e-Way Bill Validity Calculator — Normal & ODC (`/free-tools/eway-bill-validity-calculator`)
- **Current Gaps:** Missing generation time (IST) picker; generic extension-window text instead of computed timestamps; no live active/expired status check; only 2 FAQs.
- **v2 Improvements:**
  1. **Generation Date + Time (IST) Input:** Defaults to current IST date/time and clearly demonstrates the CGST Rule 138(10) "midnight following generation" clock (including why `11:50 PM` vs `12:10 AM` changes expiry by 1 full day).
  2. **Exact 8-Hour Extension Window Timestamps:** Display computed `Extension Opens` (`Expiry − 8 hrs`, i.e., `3:59 PM IST` on expiry day) and `Final Extension Cutoff` (`Expiry + 8 hrs`, i.e., `7:59 AM IST` next day).
  3. **Live Status & Countdown Badge:** Automatically compare computed expiry against current clock → `Active (Xd Yh left)`, `Extension Window Open`, or `Expired — Sec 129 Penalty Risk`.
  4. **Transit Delay Stress-Test:** Optional `Expected Transit + Detention Hours` input that warns if the trip will breach e-Way expiry before unloading.
  5. **WhatsApp Driver/Dispatcher Alert + 5 FAQs:** 1-click copy/WhatsApp reminder with Expiry & Extension Cutoff + expand FAQs to 5 (Section 129 penalty, Part-B vehicle update, ODC qualification, multimodal ship leg, consolidated e-Way Bill).

#### Tool 7: GTA GST RCM vs. Forward Charge Checker (`/free-tools/gta-gst-rcm-calculator`)
- **Current Gaps:** No Intra-State (`CGST + SGST`) vs Inter-State (`IGST`) tax split; no Freight Payer (`Consignor` vs `Consignee`) selector; no Notification 12/2017-CT(R) exempt goods check; no side-by-side 3-regime comparison; only 2 FAQs.
- **v2 Improvements:**
  1. **Supply Type Toggle (`Inter-State — IGST` vs `Intra-State — CGST + SGST`):** Shows exact split (`CGST 2.5% + SGST 2.5%` / `IGST 5%` / `CGST 9% + SGST 9%` / `IGST 18%`).
  2. **Freight Payer Selector (`Consignor — Paid` vs `Consignee — To-Pay`):** Accurately names the party liable to pay 5% RCM in the result and copyable LR declaration.
  3. **Exempt Commodities Toggle (Notification 12/2017-CT(R)):** Checkbox for exempt agricultural produce, milk, salt, food grain, pulses, organic manure, defence/relief goods (`0% Exempt` with exact citation).
  4. **3-Regime Comparison Table:** Side-by-side view of `5% RCM`, `5% FCM (No ITC)`, and `18% FCM (Full ITC)` for the entered freight amount (Invoice Total, Cash Outflow, Shipper Net Cost After ITC, GTA ITC Eligibility).
  5. **1-Click "Use in LR / Bilty Generator →" Handoff + 5 FAQs:** Deep-link directly into `/free-tools/lr-bilty-generator` with selected GST mode & freight + `WhatsApp Share` + expand FAQs to 5 (Annexure V March 15 deadline, unregistered GTA, RCM liability party, exempt goods, ITC blocking).

#### Tool 8: Truck Trip Profit & Running Cost Calculator (`/free-tools/trip-profit-calculator`)
- **Current Gaps:** Commission only in `₹` (no `%` toggle); no monthly profit projection despite "Monthly Running Cost" in SEO title; no diesel KMPL quick-calc; no round-trip/return-load mode; no visual cost breakdown; only 2 FAQs.
- **v2 Improvements:**
  1. **Broker Commission Toggle (`₹ Fixed` vs `% of Freight`)** + **Diesel Input Toggle (`Direct ₹` vs `Distance ÷ KMPL × ₹/L`)**.
  2. **Monthly & Annual Truck P&L Card:** Add `Trips / Month` input (default `6`) → computes **Monthly Net Profit (`₹/mo`)**, **Monthly Gross Revenue**, and **Annual Broker Commission Leakage (`₹/yr`)** (strongest possible conversion proof for TranZfort `₹0`).
  3. **Optional Round-Trip (Headhaul + Return Load) Toggle:** Add Return Load Revenue, Return Distance (including empty repositioning km), and Return Commission to compute true round-trip profit and blended breakeven `₹/km`.
  4. **Expense Breakdown Bar & Margin Health Verdict:** Color-coded status (`Healthy ≥15%`, `Thin 5–15%`, `Loss-Making <5%`) + % of revenue consumed by each cost line.
  5. **Action Bar & 5 FAQs:** Add `Copy Summary`, `WhatsApp Share`, `Reset`, and expand FAQs to 5 (healthy FTL margin, round-trip breakeven, standing EMI allocation, detention recovery, broker commission impact).

---

### 4.4 Recommended Implementation Sequence & Verification Gates

| Wave | Scope | Files Touched | Verification |
| :--- | :--- | :--- | :--- |
| **Wave 1 (Critical)** | Shared Print CSS + `ToolActionBar` + `useToolStorage` + **Full v2 LR / Bilty PDF Generator** | `src/index.css`, `src/components/resources/ToolPageLayout.tsx`, `src/components/resources/ToolActionBar.tsx`, `src/lib/tools/useToolStorage.ts`, `src/lib/tools/lr-helpers.ts`, `src/pages/resources/LrBiltyGenerator.tsx` | Print preview outputs **only** clean A4/A5 LR (1-copy, 3-copy, 2-up); GST Rule 54 fields & Indian amount-in-words verified; `tsc --noEmit` + `npm run build` pass. |
| **Wave 2 (High-Traffic P0s)** | Upgrade `32ft Load`, `Axle Load GVW`, `Freight Rate`, `Diesel Escalation` + Cross-tool query handoffs | `src/lib/tools/calculators.ts`, `Container32ftCalculator.tsx`, `AxleLoadGvwCalculator.tsx`, `FreightRateCalculator.tsx`, `DieselEscalationCalculator.tsx` | All formulas verified with unit/sanity checks; multi-SKU, SVG axle schematic, auto-toll sync, and sensitivity table tested on desktop & mobile. |
| **Wave 3 (Compliance & Fleet P1s + Hub)** | Upgrade `e-Way Bill`, `GTA GST RCM`, `Trip Profit` + `/free-tools` hub filters & workflow strip | `EwayBillValidityCalculator.tsx`, `GtaGstRcmCalculator.tsx`, `TripProfitCalculator.tsx`, `src/pages/FreeTools.tsx` | All 8 tools have 4–5 FAQs matching `FAQPage` JSON-LD, WhatsApp share, GA4 events, and zero CLS regressions. |
