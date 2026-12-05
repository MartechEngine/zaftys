# ZAFTYS Free No-Login Tools Specification (`docs/free-tools-spec.md`)

**Branch:** `SEO-content-improvement-dec-26`  
**Zone:** **Zone B** (AdSense + Direct B2B Sponsor Slots + Funnel CTAs)  
**Base Hub:** `/resources` (Tools Directory + Blog + Reports)  
**Access Policy:** **100% Zero-Login, Client-Side Execution** (no paywall, no forced email gate, instant browser calculation/PDF)  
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
