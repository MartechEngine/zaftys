# ZAFTYS Free Tools - Complete Review & Improvement Audit (Master v2)

**Date:** 30 December 2026  
**Git Branch:** `rewamp-zaftys-30-dec-sample2` *(referred to as `sample2`; no separate `sample2` branch exists)*  
**Base Commit:** `b8eb47b` (`Merge branch 'rewamp-zaftys-30-dec-sample2' into main`)  
**Working Tree:** Strictly read-only on application code (only `docs/reviews/free-tools/` created/updated)  
**Mode:** Incremental, microscopic, **read-only** v2 deep-dive audit (100% of every tool's `.tsx` JSX, calculation engines, PDF/export builders, and shared UI infrastructure inspected line by line)  
**Website:** https://zaftys.com/free-tools  

---

## 1. Project Overview & Scope

- **Purpose:** Conduct a true microscopic, field-by-field engineering, mathematical, business-logic, regulatory, accessibility, and UI/UX audit of all **24 ZAFTYS Free Tools** (8 India tools + 16 Global/US/EU tools) plus the `/free-tools` directory hub before authorizing Phase 3 implementation.
- **Methodology:** Incremental small-chunk inspection covering 100% of each tool's source lines, independent math verification (default, boundary, adversarial, IEEE-754 floating-point, and unit-toggle drift tests), authoritative regulatory verification, and concrete Phase 3 task breakdown.
- **Scope Restriction:** Strictly read-only on `src/`, `public/`, `scripts/`, `package.json`, and configs. Zero application code modifications were made.
- **Existing Docs Located:** `docs/free-tools-spec.md` (note: contains legacy `₹2,999/mo` and `/resources/<slug>` references from earlier phase), `docs/indian-truck-gvw-axle-master-list.md`.

### Shared Tool Utilities Audited (100% Line-by-Line)
- `src/components/resources/ToolPageLayout.tsx` (441 lines) — shared page wrapper, JSON-LD schema, tool switcher, sticky conversion CTA
- `src/components/tools/GlobalToolShell.tsx` (164 lines) — shared currency/unit toolbar (`Symbol only (no FX conversion)` badge), preset bar, copy/PDF actions
- `src/components/tools/ToolNumberInput.tsx` (116 lines) — controlled numeric text input (`inputMode="decimal" | "numeric"`), comma formatting, min/max clamping
- `src/components/resources/ToolActionBar.tsx` (185 lines) — Copy Summary, WhatsApp Share, 2-step Clear Blank & Reset Sample, PDF export trigger
- `src/components/resources/TruckMasterBrowser.tsx` (292 lines) — 39-model Indian truck/tractor-trailer GVW/GCW directory & calculator loader
- `src/lib/free-tools-catalog.ts` (103 lines) — 8 India tools catalog
- `src/lib/global-tools-catalog.ts` (235 lines) — 16 Global tools catalog
- `src/lib/tools/calculators.ts` (1,380 lines) — shared India calculation engines
- `src/lib/tools/dispatch-calculators.ts` (654 lines) — shared Global/dispatch calculation engines
- `src/lib/tools/indian-trucks-master.ts` (821 lines) — 39-model Indian truck GVW/axle master dataset + 6 trailer body tare bands
- `src/lib/tools/ist-date.ts` (67 lines) — IST (`UTC+05:30`) date/time helpers
- `src/lib/tools/lr-helpers.ts` (174 lines) — LR/Bilty validation, Indian numbering words, GST state derivation, financial totals
- `src/lib/tools/lr-export.ts` (77 lines) — LR/Bilty `html-to-image` + `jsPDF` A4 PDF/PNG export
- `src/lib/tools/tool-pdf.ts` (227 lines) — shared `jsPDF` summary generator & WinAnsi character sanitizer
- `src/lib/tools/tool-themes.ts` (348 lines) — per-tool light header & dark skeuomorphic hardware theme tokens
- `src/lib/tools/useToolStorage.ts` (118 lines) — versioned `localStorage` persistence hook
- `src/pages/FreeTools.tsx` (296 lines) — `/free-tools` directory hub with market/category filters & search

---

## 2. Executive Summary

All **24 ZAFTYS Free Tools** (8 India + 16 Global/US/EU) plus the `/free-tools` hub have completed full line-by-line **Microscopic Deep-Dive v2** inspection.

**Overall Health:** **Strong architectural foundation with high-severity bugs hidden in edge cases, unit conversions, and PDF output layers.** Pure core formulas are generally clean, zero-login `localStorage` persistence works well, and `/free-tools` Hub accessibility is strong. However, full JSX/PDF inspection uncovered **5 P0 Critical defects** (up from 2 in v1) and **12+ P1 High defects** that directly produce wrong numbers, illegal compliance outputs, or corrupted PDFs:

### Top P0 Critical Defects (Fix Immediately in Phase 3 Wave 1)
1. **Tool 02 — 32ft Load Calculator (`Lead 7.1`):** Multiplies 2D stack ratio (`90/96 = 93.75%`) by efficiency-scaled floor (`217.6`) to display the contradictory `"93.8% (204 capped vs 233 required sq ft)"`. Also uses external `8.0 ft` width instead of `~7.65 ft` internal clear width, over-predicting `18` instead of `16` Indian standard pallets.
2. **Tool 08 — Trip Profit Calculator (`Lead 7.7`):** Round-Trip mode silently multiplies `diesel`, `toll`, and `batta` by `1 + returnDist/headhaulDist` (`2.0×`) behind unlabeled inputs (causing `2×` double-counting if users enter round-trip costs), leaves `emiFixed` at 1-way cost while keeping `tripsPerMonth` at `6`, and conflates loan EMI with operating profit.
3. **Tool 10 — Container & Pallet Load Calculator (`P0/P1`):** Destructive `handleUnitChange` rounds stored dimensions (`40 cm -> 15.75 in -> 40.01 cm`), causing an instant **`-50%` permanent capacity collapse** (`384 -> 192` cartons on default `EUR` pallet in `40ft HC`!).
4. **Tool 13 — Commercial Invoice PDF (`P0/P1`):** Missing `sanitizePdfText(...)` on `EUR` totals lines (`lines 251–261`) causes `jsPDF` Type1 Helvetica to print **`¬` (`¬11100.00`, `¬13070.00`)** on every Euro invoice PDF. Right-aligned `Unit Price` and `Total` columns also overlap on 7+ digit totals.
5. **Tool 17 — Fuel Surcharge Calculator (`P0/P1`):** Switching `US MPG -> km/L` (`Metric`) converts `fuelEconomy` **without** converting diesel prices (`$/gal -> $/L`) or distance (`mi -> km`), exploding default FSC from **`$300.00` to `$705.88` (`+135.2%`)**.

### Top P1 High Defects (Phase 3 Wave 2)
- **Tool 01 (`LR/Bilty`):** Unclamped negative cargo weights/packages in `LrDocumentSheet`; `"Paid"` basis + non-zero advance prints contradictory ledger (`Grand Total − Advance = ₹0`); missing `₹50,000` e-Way Bill alert; unregistered interstate recipient freezes `supplyType`; 35+ unlinked `<label>` tags across Tabs 2–4; `BigInt` overflow risk in `incrementLrNumber`. *(Note: `18%` FCM GTA rate IS verified accurate per CBIC Notification 15/2025-CT(R), effective 22 Sep 2025.)*
- **Tool 03 (`India Axle/GVW` — Leads 7.2 & 7.3):** Adds pneumatic `+1 MT` *on top of* `morthStatutoryCapMt` (producing illegal `19.5T/20.0T` 6W and `29.0T` 10W limits!); `rcGvwOverride` stays in `MT` when `kg` mode is active; PDF prints **`"Current configuration is legal"`** when overloaded above `55T`; WhatsApp summary omits 5% calibration tolerance qualifier.
- **Tool 04 (`Diesel Escalation`):** `tool-pdf.ts:71` **strips Unicode minus `−` (`U+2212`)**, turning `(Current Diesel − Base Diesel)` into `(Current Diesel  Base Diesel)` in downloaded Annexure PDFs! Also `sensitivitySteps` and `clauseText` ignore `allowNegativeAdjustment`, `capPct`, and `floorPct`.
- **Tool 05 (`Freight Rate/PTKM`):** Entering commas or `₹` in `Compare Incoming Quote` prints **`Quote ₹NaN`** in UI, WhatsApp, and PDF; handoff to Tool 08 silently drops `emptyReturnBuffer` (`₹6,076`).
- **Tool 06 (`e-Way Bill` — Lead 7.5):** `"Expired (8h Grace, File Part-B)"` renders in **emerald green with `CheckCircle2`** instead of urgent rose/amber warning; `googleCalUrl` calls `start.toISOString()` without an `Invalid Date` guard (can crash React render).
- **Tool 07 (`ODC Trailer Matcher`):** `exceedsHt13` (`>576 MT`) unread in UI; `indivisible = false` still recommends an ODC permit; light `<38T` dimensional ODC forced onto 4-row hydraulic modular trailer; `cargoLengthM` compared against `18.75 m` overall combination length instead of cargo deck length.
- **Tool 09 (`CBM & DIM Weight`):** Non-stackable banner/PDF falsely claim `240 cm` slot height in `Express Courier` & `EU Road` modes where no slot height was applied; `Air` uses `240 cm` instead of `160 cm` lower-deck belly limit.
- **Tool 11 (`NMFC Freight Class` — Lead 7.8):** **IEEE-754 boundary bug** on `48×40×48 in @ 640 lbs` (`640 / (92160/1728) = 11.999999999999998`) displays **`12 PCF`** while classifying as **`Class 92.5 (10 to <12 PCF)`** instead of **`Class 85`**! Also lacks web-UI commodity-exception gate and per-row class display for mixed-class BOLs.
- **Tool 12 (`LCL vs FCL Landed Cost` — Lead 7.4):** `FOB (US CBP)` mode leaves EU `19%` import VAT active while omitting US HMF/MPF; setting `40ft FCL = 0` crowns `$0` free freight as the winner!
- **Tool 14 (`Packing List PDF`):** Toggle `Metric <-> Imperial` mutates state (`round2` drift); Imperial PDF outputs `kg` & `CBM` instead of `lbs` & `cu ft`; `grossWt < netWt` and imported `0 kg` rows export straight to PDF without blocking.
- **Tool 15 (`Load Comparison`):** `Send Winner to Rate Con` sends `km` values without `unitSystem`, inflating distances `+60.9%` inside Tool 18!
- **Tool 21 (`Dispatch Fee ROI`):** Single in-house dispatcher salary scales flat up to `500` trucks (`no ceil(trucks / 7)` staffing ratio).
- **Tool 23 (`Freight Factoring` — Lead 7.9):** Hardcoded `0d` factoring vs `2d` QuickPay funding lag; `standardNetDays <= 2` shows `"N/A"` on screen while printing **`744.9%`** APR in PDF & WhatsApp summary!

---

## 3. All 24 Tools — Master Index & Priority Summary

### Indian Tools (8)

| # | Tool Name | Public URL | Source File | v2 Status | Priority | Detailed Audit |
|---:|---|---|---|---|---|---|
| 01 | Free Online LR / Bilty PDF Maker | `/free-tools/lr-bilty-generator` | `src/pages/resources/LrBiltyGenerator.tsx` | Completed | P1 | [01-lr-bilty-maker-audit.md](./01-lr-bilty-maker-audit.md) |
| 02 | 32ft Container & Truck Load Calculator | `/free-tools/32ft-container-load-calculator` | `src/pages/resources/Container32ftCalculator.tsx` | Completed | **P0** | [02-32ft-load-calculator-audit.md](./02-32ft-load-calculator-audit.md) |
| 03 | India Axle Load & GVW Limit Calculator | `/free-tools/axle-load-gvw-calculator` | `src/pages/resources/AxleLoadGvwCalculator.tsx` | Completed | P1 | [03-india-axle-gvw-calculator-audit.md](./03-india-axle-gvw-calculator-audit.md) |
| 04 | Diesel Escalation & Negative Adjustment | `/free-tools/diesel-escalation-calculator` | `src/pages/resources/DieselEscalationCalculator.tsx` | Completed | P1 | [04-diesel-escalation-calculator-audit.md](./04-diesel-escalation-calculator-audit.md) |
| 05 | Truck Freight Rate & PTKM Calculator | `/free-tools/freight-rate-calculator` | `src/pages/resources/FreightRateCalculator.tsx` | Completed | P1 | [05-freight-rate-ptkm-calculator-audit.md](./05-freight-rate-ptkm-calculator-audit.md) |
| 06 | e-Way Bill Validity Calculator | `/free-tools/eway-bill-validity-calculator` | `src/pages/resources/EwayBillValidityCalculator.tsx` | Completed | P1 | [06-eway-bill-calculator-audit.md](./06-eway-bill-calculator-audit.md) |
| 07 | MoRTH ODC Permit & Trailer Matcher | `/free-tools/odc-permit-trailer-matcher` | `src/pages/resources/OdcPermitMatcher.tsx` | Completed | P1 | [07-odc-trailer-matcher-audit.md](./07-odc-trailer-matcher-audit.md) |
| 08 | Truck Trip Profit & Margin Calculator | `/free-tools/trip-profit-calculator` | `src/pages/resources/TripProfitCalculator.tsx` | Completed | **P0** | [08-trip-profit-calculator-audit.md](./08-trip-profit-calculator-audit.md) |

### Global / US / EU Tools (16)

| # | Tool Name | Public URL | Source File | v2 Status | Priority | Detailed Audit |
|---:|---|---|---|---|---|---|
| 09 | Universal CBM, Chargeable & DIM Weight Calculator | `/free-tools/cbm-dim-weight-calculator` | `src/pages/tools/CbmDimWeightCalculator.tsx` | Completed | P1 | [09-cbm-dim-weight-calculator-audit.md](./09-cbm-dim-weight-calculator-audit.md) |
| 10 | Visual Container & Pallet Load Calculator | `/free-tools/container-pallet-load-calculator` | `src/pages/tools/ContainerPalletLoadCalculator.tsx` | Completed | **P0** | [10-container-pallet-load-calculator-audit.md](./10-container-pallet-load-calculator-audit.md) |
| 11 | US NMFC Freight Class & Density Calculator | `/free-tools/freight-class-density-calculator` | `src/pages/tools/FreightClassDensityCalculator.tsx` | Completed | P1 | [11-nmfc-freight-class-calculator-audit.md](./11-nmfc-freight-class-calculator-audit.md) |
| 12 | LCL vs. FCL Break-Even & Landed Cost Calculator | `/free-tools/landed-cost-lcl-fcl-calculator` | `src/pages/tools/LandedCostLclFclCalculator.tsx` | Completed | P1 | [12-lcl-fcl-landed-cost-audit.md](./12-lcl-fcl-landed-cost-audit.md) |
| 13 | Free Commercial Invoice Generator (PDF) | `/free-tools/commercial-invoice-generator` | `src/pages/tools/CommercialInvoiceGenerator.tsx` | Completed | **P0** | [13-commercial-invoice-generator-audit.md](./13-commercial-invoice-generator-audit.md) |
| 14 | Free Packing List Generator (PDF) | `/free-tools/packing-list-generator` | `src/pages/tools/PackingListGenerator.tsx` | Completed | P1 | [14-packing-list-generator-audit.md](./14-packing-list-generator-audit.md) |
| 15 | Load Comparison & Best Load Picker | `/free-tools/load-comparison-calculator` | `src/pages/tools/LoadComparisonCalculator.tsx` | Completed | P1 | [15-load-comparison-calculator-audit.md](./15-load-comparison-calculator-audit.md) |
| 16 | Detention, Layover & TONU Calculator | `/free-tools/detention-layover-calculator` | `src/pages/tools/DetentionLayoverCalculator.tsx` | Completed | P2 | [16-detention-layover-tonu-audit.md](./16-detention-layover-tonu-audit.md) |
| 17 | Contract Fuel Surcharge (FSC) Calculator | `/free-tools/fuel-surcharge-calculator` | `src/pages/tools/FuelSurchargeCalculator.tsx` | Completed | **P0** | [17-fuel-surcharge-calculator-audit.md](./17-fuel-surcharge-calculator-audit.md) |
| 18 | Free Rate Confirmation Generator (PDF) | `/free-tools/rate-confirmation-generator` | `src/pages/tools/RateConfirmationGenerator.tsx` | Completed | P2 | [18-rate-confirmation-generator-audit.md](./18-rate-confirmation-generator-audit.md) |
| 19 | Broker & Carrier Verification Checklist | `/free-tools/broker-carrier-verification` | `src/pages/tools/BrokerCarrierVerification.tsx` | Completed | P2 | [19-broker-carrier-verification-audit.md](./19-broker-carrier-verification-audit.md) |
| 20 | POD & Freight Invoice Packet Checker | `/free-tools/pod-invoice-checklist` | `src/pages/tools/PodInvoiceChecklist.tsx` | Completed | P2 | [20-pod-invoice-checker-audit.md](./20-pod-invoice-checker-audit.md) |
| 21 | Dispatch Fee & ROI Calculator | `/free-tools/dispatch-fee-calculator` | `src/pages/tools/DispatchFeeCalculator.tsx` | Completed | P1 | [21-dispatch-fee-roi-calculator-audit.md](./21-dispatch-fee-roi-calculator-audit.md) |
| 22 | Driver Pay & Weekly Settlement Calculator | `/free-tools/driver-pay-settlement-calculator` | `src/pages/tools/DriverPaySettlementCalculator.tsx` | Completed | P2 | [22-driver-pay-settlement-audit.md](./22-driver-pay-settlement-audit.md) |
| 23 | Freight Factoring Cost & Cashflow Calculator | `/free-tools/freight-factoring-calculator` | `src/pages/tools/FreightFactoringCalculator.tsx` | Completed | P1 | [23-freight-factoring-calculator-audit.md](./23-freight-factoring-calculator-audit.md) |
| 24 | Weekly Truck Dispatch & Revenue Planner | `/free-tools/weekly-dispatch-planner` | `src/pages/tools/WeeklyDispatchPlanner.tsx` | Completed | P2 | [24-weekly-dispatch-planner-audit.md](./24-weekly-dispatch-planner-audit.md) |

### `/free-tools` Directory Hub Audit (`src/pages/FreeTools.tsx`)
- **Strengths:** Clean `role="group"` filter groups, `aria-pressed` states on all market/category buttons, `role="status" aria-live="polite"` result counter, zero missing catalog links (`24/24` rendered), clear empty-state reset button, proper `freeToolsHubSchema` + `breadcrumbSchema` JSON-LD.
- **Minor Notes:**
  1. Tool 19 (`broker-carrier-verification`) is tagged `jurisdiction: "US"` in `FreeTools.tsx:66` even though it covers `US`, `Canada`, `UK`, and `EU`. Consider tagging `"Global"` or showing multi-region badge.
  2. `FreeTools.tsx` links directly to `lrBiltyGenerator` in the hero (`line 125`) — good; India conversion banners on individual tool pages still show mixed `(₹0)` vs `$0/mo Solo ... $79/mo Team`.

---

## 4. Cross-Tool & Shared Infrastructure Findings

1. **Shared `tool-pdf.ts` (`lines 56–73`):** `sanitizePdfText` strips Unicode minus `\u2212` (`−`) to an empty string (`Tool 04` prints `(Current Diesel  Base Diesel)`!), strips non-WinAnsi scripts (Devanagari, CJK, Arabic) without callers checking `hasUnsupportedPdfChars`, and hard-slices titles/subtitles `.slice(0, 2)`.
2. **Shared `GlobalToolShell.tsx` (`lines 108–132`) — Lead 7.4 Clarification:** The header toolbar **already renders** `"Symbol only (no FX conversion)"`, **but** the disclaimer is omitted from Output Cards, WhatsApp/Copy summaries, and PDF exports across currency-enabled tools (`12, 13, 15, 16, 17, 18, 21, 22, 23, 24`).
3. **Shared `ToolNumberInput.tsx` (`lines 46–109`):** Mid-keystroke `min`-clamping (`min={50}` on packing efficiency, `min={0.1}` on `kmpl`/`Box H`) silently snaps typed partial digits (`"7"` -> `50`, `"0."` -> `0.1`) and pasted `"₹ 52,000"` or `"1500.00"` into integer fields is silently dropped.
4. **Shared `ToolPageLayout.tsx` (`lines 138, 207–232, 419`):** Top tool switcher silos the 8 India tools from the 16 Global tools (no cross-jump tab); `priceCurrency` hardcodes `USD`/`INR` by locale; India `conversionText` mixes `₹0` and `$79/mo`.
5. **Shared `ToolActionBar.tsx` (`lines 77, 92, 98–120`):** GA4 analytics logs `tool_calculate_click` for copy/WhatsApp/reset actions instead of distinct action events; 2-step reset lacks `aria-live` announcement.
6. **Shared `useToolStorage.ts` (`lines 29–42`):** Validates top-level primitive types only, **not** nested object keys inside `rows`/`items`/`offers` arrays.
7. **Systemic Canonical vs Mutating Unit Toggles:**
   - **Canonical (zero drift):** Tools `09`, `11`.
   - **Destructive mutating (rounding drift):** Tools **`10` (`-50%` pallet bug!)**, `14`, `15`, **`17` (`+135.2%` FSC bug!)**, `22`, `24`.
8. **Unsanitized PDF Filenames Across 5 Tools:** Tools `16` (`loadRef`), `18` (`loadId`), `19` (`authorityNumber`), `20` (`invoiceNumber`), `22` (`driverName`), and `24` (`weekLabel`) interpolate raw strings containing `/`, `#`, or spaces into `filename`.
9. **Missing Shared Constants Module:** `CM_PER_IN`, `KG_PER_LB`, `CFT_PER_CBM`, `SYMBOLS`, `MI_TO_KM`, and `round2` are duplicated across 10+ files — extract `src/lib/tools/units.ts` in Phase 3.
10. **Cross-Tool Handoff Contract Gaps:**
    - `Tool 05 -> Tool 08`: drops `emptyReturnBuffer` (`₹6,076`).
    - `Tool 09 -> Tool 12`: passes no `?cbm=&weightKg=`.
    - `Tool 15 -> Tool 18`: sends `km` without `unitSystem` (`+60.9%` inflation).
    - `Tool 13 -> Tool 14`: drops `poNumber`, `portLoading`, `portDischarge`.
    - `Tool 20 -> Tool 23` & `Tool 24 -> Tool 22`: no 1-click handoff links yet.

---

## 5. Priority Summary (v2 Totals Across All 24 Tools)

- **P0 (Critical — 5 tools):**
  - **02** 32ft Load (`204 vs 233 sq ft` + external `8 ft` width)
  - **08** Trip Profit (hidden `2×` `returnScale` + fixed EMI / monthly trip count mismatch)
  - **10** Container & Pallet (`-50%` capacity collapse on unit toggle)
  - **13** Commercial Invoice (`EUR` prints `¬` in PDF totals + column overlap)
  - **17** Fuel Surcharge (`+135.2%` FSC explosion on `MPG -> km/L` switch)
- **P1 (High — 11 tools + Shared `tool-pdf.ts` / `GlobalToolShell`):**
  - **Shared:** `tool-pdf.ts` (`U+2212` minus stripping), `GlobalToolShell` (PDF/summary FX disclaimer), `ToolNumberInput` (defer `min` clamp to blur)
  - **01** LR/Bilty, **03** India Axle/GVW, **04** Diesel Escalation, **05** Freight Rate/PTKM (`Quote ₹NaN`), **06** e-Way Bill (green expired grace + `toISOString` crash), **07** ODC Matcher, **09** CBM/DIM, **11** NMFC (IEEE-754 `12.00 PCF` bug + exception gate), **12** Landed Cost (`FOB US` fake `19%` VAT + `$0` FCL winner), **14** Packing List, **15** Load Comparison (`km -> mi` handoff), **21** Dispatch Fee ROI (`1` dispatcher for `500` trucks), **23** Freight Factoring (`0d/2d` lag + PDF APR desync)
- **P2 (Medium — 6 tools):**
  - **16** Detention/Layover/TONU, **18** Rate Con PDF, **19** Broker/Carrier Verify, **20** POD & Invoice Check, **22** Driver Pay Settlement, **24** Weekly Dispatch Planner

---

## 6. Improvement Roadmap (Phase 3 Execution Order)

1. **Wave 1 — Shared Infrastructure + All 5 P0 Fixes:**
   - `DE-T1` (`tool-pdf.ts`: fix `\u2212` minus + math symbols) & `LC-T1` (`GlobalToolShell` FX note in PDF/summary)
   - `C32-T1/T2` (Tool 02), `TP-T1/T2/T3` (Tool 08), `CPL-T1` (Tool 10), `CI-T1` (Tool 13), `FSC-T1` (Tool 17)
2. **Wave 2 — High-Impact Math, Compliance & Crash Fixes (P1):**
   - `LR-T1..T6` (Tool 01), `AX-T1..T4` (Tool 03), `DE-T2/T3` (Tool 04), `FR-T1/T2` (Tool 05), `EWB-T1..T3` (Tool 06), `ODC-T1/T2` (Tool 07), `CBM-T1/T2` (Tool 09), `NM-T1/T2` (Tool 11), `LC-T2/T3` (Tool 12), `PL-T1/T2` (Tool 14), `LCMP-T1/T2` (Tool 15), `DFR-T1` (Tool 21), `FF-T1/T2` (Tool 23)
3. **Wave 3 — Shared Units Helper, Filenames & Workflow Handoffs (P2):**
   - Extract `src/lib/tools/units.ts` and `sanitizePdfFilename`
   - Complete `DET-T1/T2` (Tool 16), `RC-T1` (Tool 18), `BCV-T1` (Tool 19), `POD-T1` (Tool 20), `DPS-T1` (Tool 22), `WDP-T1` (Tool 24)
   - Update `FreeTools.tsx` market badge for Tool 19 & add India/Global switcher cross-link in `ToolPageLayout.tsx`

---

## 7. Audit Progress Tracker (Microscopic Deep-Dive v2)

| Tool | Source (100% JSX) | Inputs | Maths | Logic | Regulatory | UI/UX & A11y | v2 Expanded Doc |
|---|---|---|---|---|---|---|---|
| 01 LR/Bilty Maker | Completed | Completed | Completed | Completed | Completed | Completed | Completed |
| 02 32ft Load Calculator | Completed | Completed | Completed | Completed | N/A | Completed | Completed |
| 03 India Axle/GVW | Completed | Completed | Completed | Completed | Completed | Completed | Completed |
| 04 Diesel Escalation | Completed | Completed | Completed | Completed | Completed | Completed | Completed |
| 05 Freight Rate/PTKM | Completed | Completed | Completed | Completed | N/A | Completed | Completed |
| 06 e-Way Bill Validity | Completed | Completed | Completed | Completed | Completed | Completed | Completed |
| 07 ODC Trailer Matcher | Completed | Completed | Completed | Completed | Requires external verification | Completed | Completed |
| 08 Trip Profit | Completed | Completed | Completed | Completed | N/A | Completed | Completed |
| 09 CBM & DIM Weight | Completed | Completed | Completed | Completed | N/A | Completed | Completed |
| 10 Container & Pallet | Completed | Completed | Completed | Completed | N/A | Completed | Completed |
| 11 NMFC Freight Class | Completed | Completed | Completed | Completed | Requires external verification | Completed | Completed |
| 12 LCL/FCL Landed Cost | Completed | Completed | Completed | Completed | Completed | Completed | Completed |
| 13 Commercial Invoice | Completed | Completed | Completed | Completed | Completed | Completed | Completed |
| 14 Packing List PDF | Completed | Completed | Completed | Completed | Completed | Completed | Completed |
| 15 Load Comparison | Completed | Completed | Completed | Completed | N/A | Completed | Completed |
| 16 Detention/Layover/TONU | Completed | Completed | Completed | Completed | N/A | Completed | Completed |
| 17 Fuel Surcharge (FSC) | Completed | Completed | Completed | Completed | N/A | Completed | Completed |
| 18 Rate Confirmation PDF | Completed | Completed | Completed | Completed | Completed | Completed | Completed |
| 19 Broker/Carrier Verify | Completed | Completed | Completed | Completed | Requires external verification | Completed | Completed |
| 20 POD & Invoice Check | Completed | Completed | Completed | Completed | Completed | Completed | Completed |
| 21 Dispatch Fee ROI | Completed | Completed | Completed | Completed | N/A | Completed | Completed |
| 22 Driver Pay Settlement | Completed | Completed | Completed | Completed | Completed | Completed | Completed |
| 23 Freight Factoring | Completed | Completed | Completed | Completed | N/A | Completed | Completed |
| 24 Weekly Dispatch Planner | Completed | Completed | Completed | Completed | N/A | Completed | Completed |

---

## 8. Final Conclusions

All **24 individual tool audits** (`01-*.md` through `24-*.md`), the **`/free-tools` hub**, and **16 shared infrastructure files** have been microscopically inspected line by line, documented with exact `file:line` evidence, independently verified worked math examples, and granular Phase 3 implementation tasks. **Zero application source files were modified.** Phase 3 can now execute Wave 1 (`5 P0` fixes + `tool-pdf.ts` + `GlobalToolShell`) cleanly and safely.
