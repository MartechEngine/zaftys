# Tool 05 Audit: Truck Freight Rate & PTKM Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Truck Freight Rate & PTKM Calculator (`India Truck Freight Rate per km & PTKM Calculator (2026)`)
- **Public URL:** `https://zaftys.com/free-tools/freight-rate-calculator`
- **Catalog Entry:** `src/lib/free-tools-catalog.ts:55-64` (`slug: "freight-rate-calculator"`, `category: "Pricing & Profit"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/resources/FreightRateCalculator.tsx` (lines `1–719`)
  - Calculation Engine & 12 Vehicle Presets: `src/lib/tools/calculators.ts` (`freightRatePresets`, `popularIndianCorridors`, `calculateFreightRate`, lines `863–982`)
  - OEM Model Directory Integration: `src/components/resources/TruckMasterBrowser.tsx` (`1–292`) + `src/lib/tools/indian-trucks-master.ts` (`1–821`)
  - Shared Dependencies: `ToolPageLayout.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "indigo"`)
- **Current Purpose:** Bottom-up Indian full-truckload (FTL) trip cost-build & procurement rate benchmark (`₹/trip`, `₹/km`, `₹/MT`, and `PTKM`), with auto-synced NHAI FASTag toll & turnaround cycle days, incoming broker quote reality checker, and deep-link bridges from Tool 02 (`32ft Load Calculator`) and into Tool 08 (`Trip Profit Calculator`).
- **Advertised Functionality:**
  - 12 Indian truck presets (`14ft Eicher` to `55T 6-Axle Heavy Trailer`), 5 one-click corridor presets, auto-synced FASTag toll & cycle TAT days with manual override + 1-click `Auto-sync` restore, backhaul/empty-return buffer, gross margin target, incoming quote reality check, stacked cost-share bar, PDF export, and 39-model OEM payload picker.
- **Actual Implemented Functionality:**
  - Core cost-build math, gross-margin pricing (`Cost / (1 - Margin%)`), auto-sync toggles, persistence (`zaftys_tool_freight_rate_v1`), and PDF generation all operate cleanly.
  - **MICROSCOPIC DEFECTS DISCOVERED (8 Concrete Issues):**
    1. **P1 `Quote ₹NaN` Formatting Crash When User Enters Comma or `₹` (`FreightRateCalculator.tsx:172 vs 211, 376, 569`):**
       - Line `172` strips `[₹,\s]` when computing `result.quoteComparison`, **so `"54,000"` or `"₹54,000"` activates the comparison card** — where line `569` (`UI`), line `211` (`Copy/WhatsApp`), and line `376` (`PDF`) run raw `Number(compareQuote).toLocaleString("en-IN")`, outputting **`"Quote ₹NaN is +₹2,239 (+4.3%) vs. midpoint"`** across all 3 surfaces!
    2. **P1 Tool 05 -> Tool 08 Handoff Silently Drops `emptyReturnBuffer` (`₹6,076` Missing! — `FreightRateCalculator.tsx:199-203`):**
       - Clicking `"Analyze Net Fleet Profit & Broker Cut on this Trip"` passes `revenue=51761`, `diesel=19833`, `toll=3375`, `emi=13800`, `batta=3500` (total cost `₹40,508`), **omitting `emptyReturnBuffer` (`₹6,076`)**! Tool 08 immediately reports **`21.7%` net profit (`₹11,253`)** on a trip that was just priced at **`10.0%` margin (`₹5,176`)** in Tool 05!
    3. **P2 URL Handoff Bugs (`FreightRateCalculator.tsx:91-112`):**
       - `?payload=8.1` is ignored unless `?truck=` is also present (`setPayloadMt` is nested inside `if (qTruck)`).
       - Query params stay in the URL bar, overwriting user edits on every browser reload.
       - When `qTruck` loads without `qDist`, `tripDays` is **not** recalculated if `daysAuto` was previously `false`.
    4. **P2 `driverAndMisc` (`₹3,500`) Never Scales With Truck Preset or Trip Days (`FreightRateCalculator.tsx:125-134`):**
       - Switching from a `14ft Eicher` on a `150 km` 1-day hop to a `55T 22-Wheeler Trailer` on a `1,420 km` 6-day Mumbai -> Delhi haul leaves `Driver Batta & Misc` frozen at **`₹3,500`**!
    5. **P2 SCV 4-Wheeler (`Tata Intra V30` / `Bolero Pik-Up`) Mapped to `14ft Eicher` Preset (`indian-trucks-master.ts:68, 86`):**
       - Loading a `2.6T` Tata Intra (`1.4 MT` payload) from `TruckMasterBrowser` applies `14ft Eicher` fuel/toll/EMI (`6.5 km/L`, `₹2.2/km` toll, `₹2,200/day` fixed), inflating PTKM to ~2× actual SCV pickup rates!
    6. **P2 `"Fair Market Band"` Mislabels Near-Zero-Margin Quotes (`calculators.ts:942, 955-959`):**
       - Any quote `>= totalBaseCost` (`0.01%` operator margin!) up to `highQuote` (`+7%` above midpoint) is badged emerald **`"Fair Market Band"`**, even when `compareQuote < lowQuote` (`midQuote * 0.94`)! Look at lines `942` vs `956`: `lowQuote` is `midQuote * 0.94` (`₹48,655`), yet `₹46,600` (which is **₹2,055 BELOW `lowQuote`**!) is still labeled emerald **`"Fair Market Band"`**!
    7. **P2 Cost-Structure Nuance (`emptyReturnBuffer` & Tyre/Maintenance Wear):**
       - Multiplies total `directCost` (including loaded fuel rate & loading hamali) by `emptyReturnPct`; omits explicit `Tyre & Maintenance (₹/km)` line (bundling it implicitly into `Standing Fixed Cost / Day` even though tyre/service wear scales with **kilometres**, not idle waiting days!).
    8. **P2 Screen Output Missing `(Ex-GST)` Badge & Accessibility Gaps (`539-550, 326, 646`):**
       - Main LCD omits `(Ex-GST · SAC 996511)`; corridor pills lack `aria-pressed`; Truck Directory disclosure button (`646`) lacks `aria-expanded={showTruckDirectory}`.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 5 Popular Corridor Pills (`Nagpur -> Pune`, `Mumbai -> Delhi`, etc.) | **Partially implemented** | `calculators.ts:908-914`, `FreightRateCalculator.tsx:118-123, 321-338` | Updates distance, auto-toll, and auto-TAT days; **note:** misses ZAFTYS's newly prioritized South Gujarat / Chhattisgarh hubs (`JNPT/Mumbai -> Nagpur`, `Hazira -> Nagpur`, `Raipur -> Mumbai/JNPT`); lacks `aria-pressed`. |
| 2 | 12 Indian Truck Class Presets (`14ft` to `55t-trailer`) | **Partially implemented** | `calculators.ts:893-906`, `FreightRateCalculator.tsx:125-134, 411-422` | Updates `kmpl`, `payloadMt`, `fixedPerDay`, and `tollInr`, **but never updates `driverAndMisc` (`₹3,500`)** and lacks an SCV `7–9ft Pickup (1.5T)` preset for `Tata Intra / Bolero`. |
| 3 | Deep-Link Receiver (`?truck=&payload=&distance=`) | **Partially implemented** | `FreightRateCalculator.tsx:91-112` | Works from Tool 02 (`?truck=32ft-sxl&payload=8.1`), **but** ignores standalone `?payload=` and overwrites user state on browser refresh. |
| 4 | Auto-Synced FASTag Toll & Cycle Days + `Auto-sync` Restore | **Fully implemented** | `FreightRateCalculator.tsx:118-123, 456-518` | Clean UX: editing breaks auto-link and reveals an `Auto-sync` button (`toll = round(km * tollPerKm)`, `days = ceil(km / 350) + 1`). |
| 5 | Incoming Quote Reality Checker (`Compare Incoming Quote`) | **Broken Formatting on Commas/₹ + Band Mismatch (P1)** | `FreightRateCalculator.tsx:171-175, 211, 376, 529-534, 553-578`, `calculators.ts:946-962` | (a) Displays **`Quote ₹NaN`** if user types `"54,000"` or `"₹54,000"`; (b) Labels quotes below `lowQuote` (`totalBaseCost <= quote < lowQuote`, e.g. `0.1%` margin) as emerald `"Fair Market Band"`! |
| 6 | Unit Economics (`₹/km`, `₹/MT`, `PTKM`) & Stacked Cost-Share Bar | **Fully implemented** | `calculators.ts:944-945`, `FreightRateCalculator.tsx:188-197, 581-634` | Accurate formulas and clean 5-segment stacked bar (`shares` sum to `100.0%` of `midQuote`). |
| 7 | Handoff Link to Tool 08 (`Trip Profit Calculator`) | **Partially implemented / Misleading (P1)** | `FreightRateCalculator.tsx:199-203, 636-641` | Drops `emptyReturnBuffer` (`₹6,076`), causing Tool 08 to display `21.7%` profit instead of `10.0%`! |
| 8 | Collapsible `TruckMasterBrowser` Payload Picker | **Partially implemented** | `FreightRateCalculator.tsx:136-142, 645-668` | `4W` pickups (`Intra V30`, `Bolero`) load `14ft Eicher` costs; button lacks `aria-expanded`. |
| 9 | Benchmark PDF Export (`downloadToolSummaryPdf`) | **Partially implemented** | `FreightRateCalculator.tsx:343-398` | Suffers from `₹NaN` when `compareQuote` contains commas/₹; replace en-dash `–` safely via `sanitizePdfText`. |

---

## C. Input-Field Audit (All 13 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Formula / Output Usage & Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Corridor Preset Pills (×5) | `laneName`, `distanceKm` | `325` `<button>` | action | `""` | `km` | 5 corridors (`530–1420 km`) | Sets `laneName`, `distanceKm`, auto `tollInr`, auto `tripDays`. Typing a custom distance clears `laneName` (`""`). |
| 2 | Truck Class Preset | `presetId` | `413` `<select>` inside `<label>` | `string` | `"32ft-mxl"` | — | 12 presets | Loads `kmpl`, `payloadMt`, `fixedPerDayInr`, `tollInr`. |
| 3 | One-Way Distance (km) | `distanceKm` | `425` `<ToolNumberInput>` inside `<label>` | `number` | `750` | `km` | `min={1}`, `emptyFallback={1}` | Drives `dieselCost`, auto `tollInr`, auto `tripDays`, `ratePerKm`, `ptkm`. |
| 4 | Payable Payload (MT) | `payloadMt` | `435` `<ToolNumberInput>` inside `<label>` | `number` | `16` | `MT` | `min={0.1}` | Denominator for `ratePerMt` & `ptkm`. **Defect:** No warning if user enters `payloadMt = 30 MT` on a `32ft SXL (8.5T)` preset (overloading truck by 3.5× without alert!). |
| 5 | Diesel Price (₹/L) | `dieselPrice` | `444` `<ToolNumberInput>` inside `<label>` | `number` | `95.2` | `₹/L` | `min={0}` | `dieselCost = (distance / kmpl) * dieselPrice`. `0` allowed without warning. |
| 6 | Truck Mileage (km/L) | `kmpl` | `453` `<ToolNumberInput>` inside `<label>` | `number` | `3.6` | `km/L` | `min={0.5}` | Denominator in `dieselCost`. Keystroke clamp at `min={0.5}` spikes diesel cost while typing `"0."`. |
| 7 | FASTag Toll (₹) + `Auto-sync` | `tollInr`, `tollAuto` | `464` `<ToolNumberInput id="fr-fastag-toll">` | `number` | `3375` (`750 × 4.5`) | `₹` | `min={0}` | Added into `tollAndCrew`. |
| 8 | Driver Batta & Misc (₹) | `driverAndMisc` | `487` `<ToolNumberInput>` inside `<label>` | `number` | `3500` | `₹` | `min={0}` | Added into `tollAndCrew`; does not auto-scale with `tripDays` or preset. |
| 9 | Trip Cycle Days (incl. TAT) + `Auto-sync` | `tripDays`, `daysAuto` | `498` `<ToolNumberInput id="fr-trip-days" integer>` | `integer` | `3` (`ceil(750/350)+1`) | days | `min={1}`, `emptyFallback={1}` | Multiplies `fixedPerDay` -> `fixedCost`. |
| 10 | Standing Fixed Cost / Day (₹) | `fixedPerDay` | `522` `<ToolNumberInput>` inside `<label>` | `number` | `4600` | `₹/day` | `min={0}` | `fixedCost = tripDays * fixedPerDay`. Tooltip/subtext doesn't explain what is bundled (EMI, insurance, permit, driver salary, tyres). |
| 11 | Empty Return Risk (%) | `emptyReturnPct` | `531` `<ToolNumberInput>` inside `<label>` | `number` | `15` | `%` | `min={0}`, `max={100}` | `emptyReturnBuffer = directCost * (emptyReturnPct / 100)`. |
| 12 | Target Margin (%) | `marginPct` | `541` `<ToolNumberInput>` inside `<label>` | `number` | `10` | `%` | `min={0}`, `max={80}` | Gross margin on selling price: `midQuote = totalBaseCost / (1 - marginPct/100)`. |
| 13 | Compare Incoming Quote (₹) | `compareQuote` | `553` `<Input type="text" inputMode="decimal">` | `string` | `""` | `₹` | Raw string | **Bug:** Strips `[₹,\s]` in engine call (`172`), **not** in display (`211, 376, 569`) -> `₹NaN`! |

---

## D. Mathematical & Calculation Audit

### 1. Exact Formulas (`src/lib/tools/calculators.ts:917-982`)
- $d = \max(1, \text{distanceKm})$, $\quad \mu = \max(0.5, \text{kmpl})$, $\quad T = \max(1, \text{tripDays})$
- $C_{\text{diesel}} = \frac{d}{\mu} \cdot \max(0, P_{\text{diesel}})$
- $C_{\text{fixed}} = T \cdot \max(0, C_{\text{day}})$
- $C_{\text{toll+crew}} = \max(0, C_{\text{toll}}) + \max(0, C_{\text{driver}})$
- $C_{\text{direct}} = C_{\text{diesel}} + C_{\text{toll+crew}} + C_{\text{fixed}}$
- $B_{\text{empty}} = C_{\text{direct}} \cdot \frac{\text{clamp}(E\%, 0, 100)}{100}$
- $C_{\text{base}} = C_{\text{direct}} + B_{\text{empty}}$
- $m = \text{clamp}(\text{marginPct}, 0, 80) / 100$
- $Q_{\text{mid}} = \frac{C_{\text{base}}}{1 - m}$, $\quad M_{\text{inr}} = Q_{\text{mid}} - C_{\text{base}}$ *(True gross margin on revenue: $M_{\text{inr}} / Q_{\text{mid}} = m$ — **Verified financially sound!**)*
- $Q_{\text{low}} = \max(C_{\text{base}}, 0.94 \cdot Q_{\text{mid}})$, $\quad Q_{\text{high}} = 1.07 \cdot Q_{\text{mid}}$
- $\text{Rate/km} = \frac{Q_{\text{mid}}}{d}$, $\quad \text{Rate/MT} = \frac{Q_{\text{mid}}}{W}$, $\quad \text{PTKM} = \frac{Q_{\text{mid}}}{W \cdot d}$

### 2. Independently Verified Worked Examples & Discrepancies

#### Example 1 — Default `32ft MXL` (`750 km`, `16 MT`, `₹95.20/L`, `3.6 km/L`, `₹3,375` toll, `₹3,500` batta, `3d × ₹4,600`, `15%` empty, `10%` margin):
- $C_{\text{diesel}} = (750 / 3.6) \times 95.20 = 208.3333 \times 95.20 = ₹19,833.33$ (`₹19,833`)
- $C_{\text{toll+crew}} = 3,375 + 3,500 = ₹6,875$
- $C_{\text{fixed}} = 3 \times 4,600 = ₹13,800$
- $C_{\text{direct}} = 19,833.33 + 6,875 + 13,800 = ₹40,508.33$
- $B_{\text{empty}} = 40,508.33 \times 0.15 = ₹6,076.25$ (`₹6,076`)
- $C_{\text{base}} = 40,508.33 + 6,076.25 = ₹46,584.58$
- $Q_{\text{mid}} = 46,584.58 / 0.90 = ₹51,760.65$ (`₹51,761`)
- $M_{\text{inr}} = 51,760.65 - 46,584.58 = ₹5,176.06$ (`₹5,176` = exact `10.0%` of `₹51,760.65`)
- $Q_{\text{low}} = 0.94 \times 51,760.65 = ₹48,655.01$ (`₹48,655`); $Q_{\text{high}} = 1.07 \times 51,760.65 = ₹55,383.89$ (`₹55,384`)
- $\text{Rate/km} = 51,760.65 / 750 = ₹69.01/\text{km}$ (`₹69.0`); $\text{Rate/MT} = 51,760.65 / 16 = ₹3,235.04/\text{MT}$ (`₹3,235`); $\text{PTKM} = 51,760.65 / 12,000 = ₹4.3134$ (`₹4.31`). (**Matches UI & Guide Example 100%!**)

#### Discrepancy 1 (P1): `compareQuote = "54,000"` Renders `Quote ₹NaN`
- `parsed = Number("54,000".replace(/[₹,\s]/g, "")) = 54000` -> `diffInr = +2239.35`, `verdict = "Fair Market Band"`.
- Display (`line 569`): `Number("54,000").toLocaleString("en-IN")` = **`"NaN"`** -> **`Quote ₹NaN is +₹2,239 (+4.3%) vs. midpoint`**.

#### Discrepancy 2 (P2): Quote Between `totalBaseCost (₹46,585)` and `lowQuote (₹48,655)` Misclassified
- Input `compareQuote = "46600"` (`0.03%` implied margin, `₹2,055` below `Indicative Rate Band` minimum `₹48,655`!).
- Actual Verdict (`calculators.ts:955-959`): **`Fair Market Band`** (emerald green `CheckCircle2`!), contradicting the `₹48,655 – ₹55,384` Indicative Trip Rate Band directly above it! Should classify `totalBaseCost <= quote < lowQuote` as **`"Thin Margin (Below Band)"`** (amber).

---

## E. Business Logic Audit

1. **Handoff Consistency Between Tool 05 and Tool 08 (`profitHandoffUrl`):** Dropping `emptyReturnBuffer` (`₹6,076`) creates an immediate `₹6,076` profit jump between Tool 05 and Tool 08. Passing `other=${Math.round(result.emptyReturnBuffer)}` (or pre-populating return-leg allowance) keeps the two tools financially consistent.
2. **SCV `4W` Pickup Preset Missing:** `freightRatePresets` starts at `14ft Eicher (4.5T)`, causing `Tata Intra V30 (2.6T GVW)` and `Mahindra Bolero Maxx (3.5T GVW)` in `indian-trucks-master.ts` to inherit `14ft` heavy LCV costs. Adding `"pickup-4w"` (`8-10ft Pickup 1.5T`, `kmpl: 12.0`, `payloadMt: 1.5`, `tollPerKm: 1.2`, `fixedPerDayInr: 1100`) fixes SCV quotes immediately.
3. **ZAFTYS Core Priority Corridors Missing From Quick Pills:** Adding `JNPT / Mumbai → Nagpur (810 km)`, `Hazira → Nagpur (740 km)`, and `Raipur → JNPT / Mumbai (1090 km)` aligns the tool's presets directly with ZAFTYS's primary Maharashtra / South Gujarat / Chhattisgarh FTL revenue lanes.
4. **Overload Cross-Check Missing:** Entering `payloadMt = 25 MT` on `32ft SXL (8.5T)` computes `PTKM = ₹1.84` without warning that `25 MT` exceeds `32ft SXL` payload by `194%`!

---

## F. Regulatory & Compliance Audit

- **GST Treatment (`SAC 996511`):** Road freight quotes in India are universally quoted **Ex-GST** (subject to `5% RCM`, `5% FCM`, or `18% FCM`). Adding an explicit `(Ex-GST)` tag in the primary LCD card prevents shipper confusion when comparing against GST-inclusive invoices.

---

## G. Output, UI/UX, Interaction & Edge-Case Matrix

| Edge Case / Surface | Input Tested | Actual Behaviour | Expected Behaviour | Severity |
|---|---|---|---|---|
| Comma / `₹` in `Compare Incoming Quote` | `"54,000"` or `"₹ 54,000"` | Renders **`Quote ₹NaN`** in UI, WhatsApp text, and PDF | Return sanitized `quoteInr` from `quoteComparison` and format `result.quoteComparison.quoteInr` | **P1** |
| Click `Analyze Net Fleet Profit` link | Default `32ft-mxl` | Drops `₹6,076` `emptyReturnBuffer` -> Tool 08 shows `21.7%` margin instead of `10%` | Pass `&other=${Math.round(result.emptyReturnBuffer)}` to Tool 08 | **P1** |
| Quote `₹46,600` (`< lowQuote ₹48,655`, `0.03%` margin) | `"46600"` | Emerald `Fair Market Band` badge despite being below `₹48,655` band | Add `"Thin Margin (Below Band)"` verdict for `totalBaseCost <= quote < lowQuote` | P2 |
| Select `Tata Intra V30` in Truck Directory | Click `Use Payload` on Intra V30 | Sets `1.4 MT` payload with `14ft Eicher` (`6.5 km/L`, `₹2,200/d`) costs | Add `"pickup-4w"` preset to `freightRatePresets` and map `4W` entries in `indian-trucks-master.ts` | P2 |
| `payloadMt` exceeds preset payload by `>25%` | `32ft-sxl` + `payloadMt = 20` | Silently computes artificially low `₹/MT` and `PTKM` | Show amber payload-exceeded warning with link to Tool 03 (`Axle/GVW`) | P2 |
| URL `?payload=12` without `?truck=` | Open `?payload=12` | Ignored completely; also `?truck=` persists across reloads | Handle `qPayload` independently and clear consumed query params | P2 |
| Main LCD & Controls A11y | Default load | LCD lacks `(Ex-GST)` badge; corridor buttons lack `aria-pressed`; directory button lacks `aria-expanded` | Add `(Ex-GST)` subtitle and ARIA attributes | P2 |

---

## K. Missing Features & Improvement Opportunities

- **Essential:** Fix `₹NaN`, include `emptyReturnBuffer` in Tool 08 handoff, add `"Thin Margin"` band verdict, add `"pickup-4w"` preset, and add `(Ex-GST)` badge.
- **Important:** Add optional `Tyre & Maintenance (₹/km)` field (or auto-scale `driverAndMisc` per `tripDays`), overload alert when `payloadMt > 1.2 * currentPreset.payloadMt`, and Maharashtra / South Gujarat / Chhattisgarh corridor pills.
- **Optional:** 1-click `"Create LR / Bilty With This Freight"` button handing `?freight=${Math.round(result.midQuote)}` directly into Tool 01 (`LrBiltyGenerator`)!

---

## L. Recommended Improvements

| ID | Priority | Current Problem | Recommended Behaviour | Expected Benefit | Acceptance Criteria |
|---|---|---|---|---|---|
| `FR-01` | **P1** | `Number(compareQuote)` produces `Quote ₹NaN` whenever user enters commas or `₹`; Tool 08 handoff drops `emptyReturnBuffer` (`₹6,076`). | Store parsed `quoteInr` inside `result.quoteComparison` and use it in UI, summaryText, and PDF; append `&other=${Math.round(result.emptyReturnBuffer)}` to `profitHandoffUrl`. | Eliminates `₹NaN` across all outputs and aligns Tool 05 & Tool 08 profit numbers to the rupee. | `"₹54,000"` displays `Quote ₹54,000`; clicking Tool 08 handoff shows exact `10.0%` (`₹5,176`) profit. |
| `FR-02` | **P2** | Quotes between `totalBaseCost` and `lowQuote` (`0.03%` margin) show emerald `"Fair Market Band"`; `4W` pickups load `14ft Eicher` costs; `payloadMt` has no overload warning. | Add `"Thin Margin (Below Band)"` verdict for `totalBaseCost <= quote < lowQuote`; add `"pickup-4w"` to `freightRatePresets` and map `tata-intra-v30` / `mahindra-bolero-maxx`; warn when `payloadMt > currentPreset.payloadMt * 1.15`. | Honest quote grading, accurate SCV pickup pricing, and physical overload protection. | `₹46,600` shows amber `"Thin Margin"`; Intra V30 uses `12 km/L` SCV preset; `20T` on `32ft SXL` warns user. |
| `FR-03` | **P2** | LCD lacks `(Ex-GST)` label; `?payload=` alone is ignored and URL params overwrite edits on refresh; missing ZAFTYS core corridors & ARIA attributes. | Add `(Ex-GST · SAC 996511)` label on LCD; process `qPayload` independently and clean URL params after hydration; add `JNPT → Nagpur` & `Raipur → Mumbai` pills; add `aria-pressed` & `aria-expanded`; add `"Generate LR / Bilty"` handoff to Tool 01. | Clear GST framing, zero reload state loss, stronger FTL corridor alignment. | All query params hydrate once cleanly; `(Ex-GST)` visible on main LCD. |

---

## M. Microscopic Implementation Roadmap (Phase 3 Tasks)

| Task ID | File Path | Function / Component | Exact Code-Level Change Required | Dependencies | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `FR-T1` | `src/lib/tools/calculators.ts` & `indian-trucks-master.ts` | `freightRatePresets` (`893`), `calculateFreightRate` (`917`), `indian-trucks-master.ts` (`68, 86`) | Add `"pickup-4w"` preset (`kmpl: 12, payloadMt: 1.5, tollPerKm: 1.2, fixedPerDayInr: 1100`) and map `4W` trucks to `"pickup-4w"`; add `quoteInr: params.compareQuoteInr` to `quoteComparison`; split verdict into `"Below Cost"` (`< totalBaseCost`), `"Thin Margin (Below Band)"` (`< lowQuote`), `"Fair Market Band"` (`<= highQuote`), `"Above Benchmark"`. | None | Unit tests confirm `quoteInr` returned, `46600` -> `"Thin Margin (Below Band)"`, `pickup-4w` preset resolves. |
| `FR-T2` | `src/pages/resources/FreightRateCalculator.tsx` | `useEffect` (`91`), `profitHandoffUrl` (`199`), `summaryText` (`211`), PDF (`376`), Quote UI (`569`), LCD (`539`) | Format `result.quoteComparison.quoteInr.toLocaleString("en-IN")` in lines `211, 376, 569`; append `&other=${Math.round(result.emptyReturnBuffer)}` to `profitHandoffUrl` (and support `?other=` in Tool 08); handle standalone `?payload=` and clean `searchParams`; add `(Ex-GST)` label to LCD, overload warning when `payloadMt > currentPreset.payloadMt * 1.15`, and `aria-pressed` / `aria-expanded`. | `FR-T1` | `"₹ 54,000"` renders `"Quote ₹54,000"` in UI, summary, and PDF; Tool 08 handoff preserves `10.0%` margin. |
