# Tool 18 Audit: Free Rate Confirmation Generator (PDF) (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Rate Confirmation Generator (`Free Rate Confirmation Generator (PDF)`)
- **Public URL:** `https://zaftys.com/free-tools/rate-confirmation-generator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:135-144` (`slug: "rate-confirmation-generator"`, `category: "Shipping Docs"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/tools/RateConfirmationGenerator.tsx` (lines `1–624`)
  - Shared Draft Bus: `src/lib/tools/dispatch-calculators.ts` (`readSharedDispatchLoad`, `saveSharedDispatchLoad`, lines `7–45`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "orange"`)
- **Current Purpose:** Draft structured, zero-watermark broker-carrier Freight Rate Confirmations with broker/carrier MC/USDOT authority details, pickup/delivery appointment windows, linehaul + FSC + accessorial compensation, detention/layover/TONU clauses, anti-double-brokering clause, signature blocks, and cross-tool handoff from Tool 15 (`Load Comparison`) into Tool 20 (`POD & Invoice Checker`).
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (6 Concrete Issues):**
  1. **P2 Missing Assigned Driver, Tractor/Trailer #, Billable Mileage & Reefer Setpoint Inputs (`RateConfirmationGenerator.tsx:256-264` vs Form `350-565`):**
     - The PDF (`lines 258-259`) prints hardcoded blank lines `"Driver Name & Mobile: ________"` and `"Tractor / Trailer #: ________"` because **there are no inputs in the form** to populate assigned Driver Name, Driver Cell, Tractor #, Trailer #, Agreed Billable Miles, or Reefer Temperature (`°F/°C` Continuous vs Cycle)!
     - Furthermore, Tool 15 (`LoadComparisonCalculator.tsx:180-181`) explicitly writes `loadedMiles` and `deadheadMiles` into `SHARED_DISPATCH_LOAD_KEY`, **and `handleImportShared` (`lines 152-173`) silently discards them**!
  2. **P2 Generic Calculator-Summary PDF Layout Instead of a Formal 1-Page Contract Sheet (`lines 204-273`):**
     - Unlike Tool 01 (`LrDocumentSheet`), Tool 13 (`CommercialInvoiceGenerator`), and Tool 14 (`PackingListGenerator`), Tool 18 delegates to generic `downloadToolSummaryPdf`, which stamps `"Generated: YYYY-MM-DD HH:MM UTC | zaftys.com/free-tools"` and key-value rows across 1–2 pages rather than a side-by-side Broker/Carrier formal contract sheet with side-by-side signature columns.
  3. **P2 Unsanitized `state.loadId` in PDF Download Filename (`line 206`):**
     - `filename: \`zaftys-rate-confirmation-${state.loadId || "draft"}.pdf\`` does not strip `/` or `\`, mangling filenames when users enter standard load IDs like `"RC/2026/4410"`.
  4. **P2 Bare Currency-Less Numbers in Default Detention / Layover / TONU Clauses (`lines 82-84, 89-112`):**
     - Default strings read `"2 hrs free, then 75/hr"`, `"250 per 24-hr..."`, `"200 TONU..."` (no `$` symbol, and preserved verbatim when clicking `Clear Blank` or switching currency to `INR` / `EUR`).
  5. **P2 Non-WinAnsi Characters Silently Stripped From PDF (`tool-pdf.ts:71`):**
     - `hasUnsupportedPdfChars` is not checked on party names, addresses, or instructions.
  6. **P3 `Date.parse` Browser-Local Timezone Check on `pickupWindow` / `deliveryWindow` (`lines 136-141`):**
     - Uses `Date.parse` instead of `Date.UTC` wall-clock comparison; also cannot specify separate facility timezones (`08:00 CST` pickup in Dallas vs `15:00 EST` delivery in Atlanta) or appointment window ranges (`08:00 - 12:00 FCFS`).

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | Cross-Tool Draft Import (`Import Saved Load`) & Export (`Save for POD Checker`) | **Partially implemented** | `RateConfirmationGenerator.tsx:152-190, 333-355` | Transfers parties, currency, and 3 rate lines; ignores `loadedMiles` from Tool 15 and doesn't auto-navigate on `Save for POD Checker` (shows banner telling user to click link below). |
| 2 | 7-Rule Pre-Dispatch Completeness Validator | **Fully implemented** | `RateConfirmationGenerator.tsx:120-149, 571-588` | Checks blank Load ID, missing legal names, missing MC/USDOT, missing locations, missing/reversed timestamps, `$0` total rate, and blank detention/TONU policies. |
| 3 | `Clear Blank` (`onClearBlank`) & `Reset Sample` (`onReset`) | **Fully implemented** | `RateConfirmationGenerator.tsx:89-112, 595-603` | Both 2-click protected via `ToolActionBar`; `BLANK_STATE` preserves boilerplate payment/detention/layover/TONU clauses. |
| 4 | Zero-Watermark Rate Confirmation PDF (`downloadToolSummaryPdf`) | **Partially implemented** | `RateConfirmationGenerator.tsx:204-273` | Includes anti-double-brokering clause and signature lines; lacks editable driver/tractor/reefer fields and filename sanitization. |

---

## C. Input-Field Audit (All 22 Controls — 100% Wrapped in `<label>`)

| # | Field Group | State Keys | JSX Lines & Controls | Type | Defaults | Validation & Notes |
|---:|---|---|---|---|---|---|
| 1 | Currency | `currency` | `GlobalToolShell.tsx:113` | `GlobalCurrency` | `"USD"` | Symbol-only swap (`Lead 7.4`). |
| 2–4 | Load ID, PO #, Equipment | `loadId`, `poNumber`, `equipment` | `358–383` `<Input>` inside `<label>` | `string` | `"RC-2026-4410"`, `"PO-90821"`, `"53ft Dry Van (Air Ride)"` | `loadId` checked non-empty; `equipment` would benefit from datalist (`53ft Dry Van`, `53ft Reefer`, `48ft Flatbed`, `Step Deck`, `Power Only`). |
| 5–7 | Broker Legal Name, MC/USDOT, Contact | `brokerName`, `brokerMcDot`, `brokerContact` | `389–413` `<Input>` inside `<label>` | `string` | Sample Freight Brokerage LLC | Checked non-empty in `calc.warnings`. |
| 8–10 | Carrier Legal Name, MC/USDOT, Dispatch Contact | `carrierName`, `carrierMcDot`, `dispatcherContact` | `419–443` `<Input>` inside `<label>` | `string` | Sample Linehaul Transport Inc. | Checked non-empty in `calc.warnings`. |
| 11–14 | Pickup & Delivery Location + Appointment | `pickupLocation`, `pickupWindow`, `deliveryLocation`, `deliveryWindow` | `451–487` `<Input>` / `<Input type="datetime-local">` | `string` | Dallas `12-14 08:00` -> Atlanta `12-15 15:00` | Checks non-empty & `dMs >= pMs`; no multi-stop (`Extra Stop 1..N`) or `FCFS Window` end time. |
| 15–16 | Commodity & Weight/Pieces | `commodity`, `weightText` | `494–511` `<Input>` inside `<label>` | `string` | `"Palletized Industrial Packaging"`, `"38,500 lbs (24 GMA Pallets)"` | Free text. |
| 17–19 | Linehaul, FSC, Accessorials | `linehaul`, `fuelSurcharge`, `accessorials` | `515–544` `<ToolNumberInput min={0}>` | `number` | `2200`, `250`, `0` | Warns if `linehaul + fsc + acc <= 0`. |
| 20–25 | Payment, Detention, Layover, TONU, Accessorial Notes, Special Instructions | `paymentTerms`..`specialInstructions` | `559–606` `<Input>` inside `<label>` | `string` | Net 30 / 2h free / 250 layover / 200 TONU | Single-line `<Input>` for `specialInstructions` (would benefit from `<textarea>` for multi-line seal/check-call rules). |

---

## D. Mathematical & Calculation Audit

- **Formula (`lines 120-124`):** $\text{totalRate} = \max(0, \text{linehaul}) + \max(0, \text{fuelSurcharge}) + \max(0, \text{accessorials})$.
- **Default Verification:** $\$2,200.00 + \$250.00 + \$0.00 = \mathbf{\$2,450.00}$. (**Exact.**)

---

## E. Business Logic, F. Regulatory, G. Output & J. Edge-Case Summary

- **Regulatory Context (US 49 CFR § 371.3 & Anti-Double-Brokering):** Correctly includes an explicit **No Double-Brokering / Co-Brokering** clause referencing the underlying Master Broker-Carrier Agreement (`BCA`) and a clear non-legal-advice operational disclaimer (`lines 268-271`).
- **Key Edge Cases:**
  1. `loadId = "RC/2026/09"` -> unsanitized `/` in PDF filename (`line 206`).
  2. Reefer load (`53ft Reefer`) -> no dedicated `Reefer Temp / Mode` box (one of the costliest cargo-claim omissions in refrigerated freight!).
  3. Assigned driver/truck known at booking -> cannot type Driver Name, Phone, Tractor #, Trailer #, or Agreed Miles into PDF (hardcoded underscores at `258-259`).

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `RC-T1` | **P2** | `src/pages/tools/RateConfirmationGenerator.tsx` | `RateConState` (`27`), Form & PDF (`152, 204–266`) | Add optional `driverNamePhone`, `tractorTrailerNo`, `billableMiles`, and `reeferTempMode` fields (printing entered text in PDF or falling back to signature/blank underline when empty); import `loadedMiles` from `readSharedDispatchLoad()`; sanitize `loadId` in PDF filename (`replace(/[^A-Za-z0-9_-]/g, "-")`); switch `specialInstructions` to a 2-row `<textarea>` and check `hasUnsupportedPdfChars`. | Entering Driver/Tractor/Reefer prints cleanly in PDF; `"RC/2026/01"` downloads `zaftys-rate-confirmation-RC-2026-01.pdf`. |
