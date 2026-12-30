# Tool 04 Audit: Diesel Escalation & Freight Negative Adjustment Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Diesel Escalation & Negative Adjustment Calculator (`Diesel Escalation & Freight Negative Adjustment Calculator`)
- **Public URL:** `https://zaftys.com/free-tools/diesel-escalation-calculator`
- **Catalog Entry:** `src/lib/free-tools-catalog.ts:45-54` (`slug: "diesel-escalation-calculator"`, `category: "Pricing & Profit"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/resources/DieselEscalationCalculator.tsx` (lines `1–687`)
  - Calculation Engine: `src/lib/tools/calculators.ts` (`calculateDieselEscalation`, lines `579–745`)
  - Shared Dependencies: `ToolPageLayout.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "rose"`)
- **Current Purpose:** Calculate contracted Indian FTL freight rate revisions when IOCL retail diesel prices move above (`Fuel Escalation`) or below (`Freight Negative Adjustment`) the base benchmark price, across `₹/trip`, `₹/km`, and `₹/MT` contracts, using either `Fuel Weightage %` or `KMPL Mileage` formulas.
- **Advertised Functionality:**
  - Two-way escalation & de-escalation across `₹/trip`, `₹/km`, and `₹/MT`, deadband triggers (`±₹/L` or `±%`), `Full Delta Once Triggered` vs `Excess Above Deadband Only`, monthly/annual fleet financial impact, `−₹6/L to +₹6/L` sensitivity rate-card ladder, copy-ready legal contract clause, and downloadable Annexure PDF.
- **Actual Implemented Functionality:**
  - Core two-way math (`weightage` and `kmpl`), deadband modes (`inr`/`pct` × `full`/`excess`), `localStorage` persistence (`zaftys_tool_diesel_v1`), clause copy, and Annexure PDF work cleanly.
  - **MICROSCOPIC DEFECTS DISCOVERED (7 Issues):**
    1. **P1 Engine/UI Desync on `allowNegativeAdjustment`, `capPct`, and `floorPct` (`calculators.ts:595-597, 650-657, 697-731` vs `DieselEscalationCalculator.tsx:29-46`):**
       - `calculateDieselEscalation` implements `allowNegativeAdjustment` (One-Way Upward-Only vs Two-Way Symmetric), `capPct` (maximum upward cap %), and `floorPct` (maximum downward floor %) for the primary `deltaInr`/`revisedRate` calculation (`lines 620, 650-657`) — **AND THEN FORGETS TO APPLY ALL THREE** to `clauseText` (`lines 697-701`) and `sensitivitySteps` (`lines 704-731`)!
       - Simultaneously, `DieselEscalationCalculator.tsx` **never exposes UI controls** for `Two-Way vs Upward-Only` or `Cap / Floor %` (two of the most negotiated terms in Indian shipper-transporter contracts!).
    2. **Hardcoded `Math.max(40, ...)` Diesel Price Floor Bug (`DieselEscalationCalculator.tsx:419` & `calculators.ts:705`):**
       - If `baseDiesel < 46` (e.g. `42`, or `0` while typing, or `$3.80/gal` tested by an international visitor), `Math.max(40, baseDiesel + step)` forces `simDiesel = 40`, turning `−₹6/L` steps into massive positive escalations (`+952%` when `baseDiesel = 3.80`)!
    3. **Missing `payloadMt` Input When `method === "weightage"` & `rateUnit === "km"` / Missing `distanceKm` Context (`DieselEscalationCalculator.tsx:448-503`):**
       - When `method === "weightage"` and `rateUnit === "trip"` (default), switching to `method === "kmpl"` reveals `distanceKm (750)` and `kmpl (3.5)`. Good.
       - Look what happens when `method === "weightage"` and `rateUnit === "km"` (`Base Rate = ₹68/km`): if the user previously set `distanceKm = 0`, `Monthly Impact` silently displays **`+₹0/mo`** (`perTripDeltaInr = deltaInr * 0 = 0`) even though `Net Adjustment` is `+₹1.57/km` across `20 trips`!
    4. **Zero-Base-DieselSilent Zeroing (`calculators.ts:610, 629`):**
       - `baseDiesel` input allows `min={0}` (`line 395`). Setting `Base Diesel Price = 0` yields `No Change (Within Deadband)` and `Revised Rate = ₹50,000` with **zero validation warning**, and prints `benchmarked to IOCL retail diesel price ... at ₹0.00/L` in the legal contract clause!
    5. **Contract Clause Missing GST (SAC 996511) & Rounding Rule (`calculators.ts:697-701`):**
       - FAQ #5 notes GST applies on revised freight, yet the copyable legal clause omits whether revised `₹/trip` or `₹/MT` rates round to the nearest `₹1` or `2 decimals` and omits `"exclusive of applicable GST under SAC 996511"`.
    6. **PDF Non-WinAnsi Arrow/Minus Sanitization Check (`DieselEscalationCalculator.tsx:287-305`, `calculators.ts:691, 699`):**
       - Look at `calculators.ts:675, 691`: uses Unicode minus `−` (`U+2212`) in `adjustmentType` (`"Freight Negative Adjustment (−)"`) and `deltaTermText` (`"(Current Diesel − Base Diesel)"`)!
       - Now check `tool-pdf.ts:56-73` (`sanitizePdfText`): `sanitizePdfText` converts `–` (`U+2013`) and `—` (`U+2014`) to `-`, **AND DOES NOT MAP `−` (`U+2212`)**! Line 71 (`.replace(/[^\x20-\x7E\xA0-\xFF]/g, "")`) **STRIPS `U+2212` COMPLETELY TO AN EMPTY STRING `""`**!!
       - **RESULT IN DOWNLOADED ANNEXURE PDF:**
         - Badge prints: **`Freight Negative Adjustment ()`** (empty parentheses — minus sign deleted!!)!
         - Legal clause in PDF prints: **`(Current Diesel  Base Diesel)`** (the minus operator between Current Diesel and Base Diesel is **COMPLETELY DELETED** from the legal contract formula in the PDF!!)!
    7. **Inaccessible Clickable Sensitivity Table Rows & Toggles (`DieselEscalationCalculator.tsx:260-278, 417-432, 519-536, 650-677`):**
       - Sensitivity `<tr>` rows use `onClick` with no keyboard `tabIndex` / `onKeyDown`; method and deadband unit buttons lack `aria-pressed`.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | Dual Formula Selector (`Fuel Weightage %` vs `KMPL Mileage`) | **Fully implemented** | `DieselEscalationCalculator.tsx:260-278`, `calculators.ts:629-649` | Both formulas mathematically verified across `trip`, `km`, and `mt` units; buttons lack `aria-pressed`. |
| 2 | Multi-Unit Rate Basis (`₹/trip`, `₹/km`, `₹/MT`) | **Fully implemented** | `DieselEscalationCalculator.tsx:383-393`, `calculators.ts:633-647, 665-670` | `₹/km` formats to 2 decimals (`fmtRate`); `₹/trip` and `₹/MT` round display to whole rupees while retaining exact float in `monthlyDeltaInr`. |
| 3 | Quick Pump Test Buttons (`-₹5`, `-₹2`, `+₹2`, `+₹5`) | **Partially implemented** | `DieselEscalationCalculator.tsx:27, 414-434` | Clamps at `Math.max(40, baseDiesel + d)`, breaking if `baseDiesel < 45`. |
| 4 | Deadband Trigger (`±₹/L` or `±%`) & Rule (`Full Delta` vs `Excess Only`) | **Fully implemented** | `DieselEscalationCalculator.tsx:505-551`, `calculators.ts:612-625` | Uses `+ 1e-9` epsilon guard (`Math.abs(dieselDelta) + 1e-9 >= thresholdInr`) so exact `1.00 ₹/L` move triggers `1.00 ₹/L` deadband reliably despite IEEE-754 float subtraction (`91.0 - 90.0`). |
| 5 | Upward-Only vs Two-Way Toggle & Cap/Floor % Collar | **Partially implemented / Unwired (P1)** | `calculators.ts:595-597, 620, 650-657` | Engine parameters exist for main rate, **missing from UI**, and **broken/ignored** in `sensitivitySteps` & `clauseText`! |
| 6 | Monthly & Annual Fleet Financial Impact | **Fully implemented** | `calculators.ts:665-672`, `DieselEscalationCalculator.tsx:598-613` | Scales per-unit delta by `distanceKm` (when `/km`) or `payloadMt` (when `/MT`) × `tripsPerMonth` × `12`. |
| 7 | Copyable Legal Contract Clause | **Partially implemented** | `calculators.ts:681-701`, `DieselEscalationCalculator.tsx:136-143, 615-633` | Clean dynamic wording, **but** contains `U+2212` (`−`) which vanishes in PDF export (`tool-pdf.ts:71`)! |
| 8 | `−₹6/L to +₹6/L` Interactive Sensitivity Rate Ladder | **Partially implemented** | `calculators.ts:704-731`, `DieselEscalationCalculator.tsx:637-683` | Ignores `allowNegative`, `capPct`, `floorPct`; floors at `₹40/L`; `<tr>` rows inaccessible to keyboard users. |
| 9 | Annexure PDF Export (`downloadToolSummaryPdf`) | **Broken Formula Text in PDF (P1)** | `DieselEscalationCalculator.tsx:283-315`, `tool-pdf.ts:56-73` | **Critical PDF Bug:** `U+2212` (`−`) in `result.adjustmentType` and `result.clauseText` is stripped by `sanitizePdfText`, printing `(Current Diesel  Base Diesel)` with no minus sign in the legal PDF annexure! |

---

## C. Input-Field Audit (All 13 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Formula / Output Usage & Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Formula Method Toggle | `method` | `261–277` 2 `<button>` | enum | `"weightage"` | — | `"weightage" \| "kmpl"` | Switches formula & conditional fields; lacks `aria-pressed`. |
| 2 | Base Freight Rate (₹) | `baseRate` | `376` `<ToolNumberInput>` inside `<label>` | `number` | `50000` | `₹` (`/trip`, `/km`, `/MT`) | `min={0}`, `emptyFallback={0}` | Multiplied by `deltaPct` in `weightage` mode; added to `deltaInr` in `kmpl` mode. Note: changing `rateUnit` from `/trip` (`50,000`) to `/km` keeps `baseRate = 50,000 ₹/km` until manually edited. |
| 3 | Rate Basis | `rateUnit` | `385` `<select>` inside `<label>` | enum | `"trip"` | — | `"trip" \| "km" \| "mt"` | Controls unit scaling & formatting (`2` decimals for `km`, `0` for `trip`/`mt`). |
| 4 | Base Diesel Price (₹/L) | `baseDiesel` | `396` `<ToolNumberInput>` inside `<label>` | `number` | `90.0` | `₹/L` | `min={0}` (**should be `> 0`**) | Denominator in `(effectiveDieselDelta / baseDiesel)`. **Defect:** `0` disables all escalation silently and prints `₹0.00/L` in contract clause! |
| 5 | Current Diesel Price (₹/L) | `currentDiesel` | `406` `<ToolNumberInput>` inside `<label>` | `number` | `95.2` | `₹/L` | `min={0}` | `dieselDelta = currentDiesel - baseDiesel`. |
| 6 | Quick Pump Swing Pills (×4) | *(sets `currentDiesel`)* | `422` `<button>` | action | `-5, -2, +2, +5` | `₹/L` | `Math.max(40, baseDiesel + d)` | Hardcoded `40` floor breaks low-price inputs. |
| 7 | Fuel Weightage in Freight (%) | `fuelWeightage` | `441` `<ToolNumberInput>` (when `weightage`) | `number` | `40` | `%` | `min={0}`, `max={100}` | Scales `%` diesel move into `%` freight move. |
| 8 | Billable Distance (km) | `distanceKm` | `452` or `465` `<ToolNumberInput>` | `number` | `750` | `km` | `min={0}` | Used for `kmpl` trip/MT delta AND `rateUnit === "km"` monthly impact. **Defect:** `0 km` silently zeroes `kmpl` escalation and `/km` monthly impact without warning. |
| 9 | Agreed Mileage (km/L) | `kmpl` | `475` `<ToolNumberInput>` (when `kmpl`) | `number` | `3.5` | `km/L` | `min={0.1}` | Denominator `distanceKm / kmpl`. **Keystroke Trap:** Because `min={0.1}` clamps on every keystroke in `ToolNumberInput`, clearing the box or typing `"0."` immediately clamps state to `0.1 km/L` (`7,500 litres` per trip -> `+₹39,000` spike mid-typing!). |
| 10 | Trips / Month (Impact) | `tripsPerMonth` | `484` `<ToolNumberInput integer>` | `integer` | `20` | trips/mo | `min={1}`, `emptyFallback={1}` | Multiplies `perTripDeltaInr` for monthly/annual impact. |
| 11 | Contract Payload (MT / Trip) | `payloadMt` | `497` `<ToolNumberInput>` (when `rateUnit==="mt"`) | `number` | `16` | `MT` | `min={0.5}` | Divides trip fuel delta into `₹/MT` (`kmpl` mode) and multiplies `₹/MT` delta into `perTripDeltaInr`. |
| 12 | Deadband Trigger & Unit (`₹/L` / `%`) | `deadbandValue`, `deadbandMode` | `509` `<ToolNumberInput>`, `519–535` 2 `<button>` | `number`, enum | `1.0`, `"inr"` | `₹/L` or `%` | `min={0}` | Sets trigger threshold; `%` converts via `baseDiesel * deadbandValue / 100`. |
| 13 | Deadband Application | `deadbandRule` | `542` `<select>` inside `<label>` | enum | `"full"` | — | `"full" \| "excess"` | Selects full delta vs excess above threshold. |
| 14 | IOCL Benchmark City | `ioclCity` | `554` `<Input list="iocl-city-presets">` | `string` | `"Mumbai (IOCL Retail)"` | — | Free text + 13 city presets | Interpolated into `clauseText` and PDF subtitle. |
| 15 | Contract Review Cycle | `reviewCycle` | `568` `<select>` inside `<label>` | `string` | `"1st and 16th of every month"` | — | 3 options (fortnightly, monthly, quarterly) | Interpolated into `clauseText` (missing `"Weekly every Monday"` option). |

---

## D. Mathematical & Calculation Audit

### 1. Exact Formulas (`src/lib/tools/calculators.ts:609-673`)
- $\Delta D = D_{\text{curr}} - D_{\text{base}}$
- $T_{\text{inr}} = \begin{cases} D_{\text{base}} \cdot (\max(0, d) / 100) & \text{mode} = \text{"pct"} \\ \max(0, d) & \text{mode} = \text{"inr"} \end{cases}$
- $\text{triggered} = (|\Delta D| + 10^{-9} \ge T_{\text{inr}}) \land (\text{allowNegative} \lor \Delta D \ge 0)$
- $\Delta D_{\text{eff}} = \begin{cases} 0 & \neg\text{triggered} \\ \text{sgn}(\Delta D)\cdot\max(0, |\Delta D| - T_{\text{inr}}) & \text{rule} = \text{"excess"} \\ \Delta D & \text{rule} = \text{"full"} \end{cases}$
- **Method A (`weightage`):**
  $$\Delta\% = \left(\frac{\Delta D_{\text{eff}}}{D_{\text{base}}}\right) \times W_{\text{fuel}\%}, \qquad \Delta R = R_{\text{base}} \times \frac{\Delta\%}{100}$$
- **Method B (`kmpl`):**
  $$\Delta R = \begin{cases} \Delta D_{\text{eff}} / \text{KMPL} & \text{rateUnit} = \text{"km"} \\ \left(\frac{\text{Dist}}{\text{KMPL}} \cdot \Delta D_{\text{eff}}\right) / \text{Payload} & \text{rateUnit} = \text{"mt"} \\ \frac{\text{Dist}}{\text{KMPL}} \cdot \Delta D_{\text{eff}} & \text{rateUnit} = \text{"trip"} \end{cases}$$

### 2. Independently Verified Worked Examples

#### Example 1 — Default `weightage` Mode (`₹50,000/trip`, `₹90 -> ₹95.20/L`, `40%`, `±₹1/L Full`):
- $\Delta D = +5.20 \ge 1.00 \implies \Delta D_{\text{eff}} = +5.20$.
- $\Delta\% = (5.20 / 90.0) \times 40\% = +2.311111\%$.
- $\Delta R = 50,000 \times 0.02311111 = +₹1,155.5556$ -> Revised Rate = $₹51,155.56$ (displayed `₹51,156`, `+₹1,156`, `+2.31%`).
- Monthly Impact (`20` trips): $20 \times 1,155.5556 = +₹23,111.11$ (displayed `+₹23,111`); Annual = `+₹2,77,333`. (**Matches UI & Guide Example 100%!**)
- *Subtle Rounding Note:* `20 × ₹1,156 (rounded per-trip display) = ₹23,120`, whereas `monthlyDeltaInr` multiplies unrounded `1155.5556 × 20 = ₹23,111` (`₹9` difference if an accountant multiplies the rounded per-trip figure on the invoice).

#### Example 2 — `kmpl` Mode + `excess` Deadband + `₹/MT` (`₹3,125/MT`, `16 MT`, `750 km`, `3.5 km/L`, `₹90 -> ₹84/L`, `±₹2/L Excess`):
- $\Delta D = -6.00$; $|\Delta D| = 6.00 \ge 2.00 \implies \Delta D_{\text{eff}} = -(6.00 - 2.00) = -4.00\text{ ₹/L}$.
- Litres per trip = $750 / 3.5 = 214.285714\text{ L}$.
- Trip fuel saving beyond deadband = $214.285714 \times (-4.00) = -₹857.1429/\text{trip}$.
- Per-MT negative adjustment = $-857.1429 / 16 = -₹53.5714/\text{MT}$ -> Revised Rate = $3,125 - 53.5714 = ₹3,071.43/\text{MT}$ (displayed `₹3,071`, `-₹54/MT`).
- Monthly (`20` trips): $20 \times 16 \times (-53.571429) = -₹17,142.86$ (`-₹17,143/mo`). (**Verified exact!**)

#### Discrepancy 1 (P1): PDF Strips Unicode Minus `−` (`U+2212`) From Legal Contract Formula (`tool-pdf.ts:71`)
- **Source:** `calculators.ts:675` (`"Freight Negative Adjustment (−)"`) and `calculators.ts:691` (`"(Current Diesel − Base Diesel)"`).
- **Actual PDF Output:** `sanitizePdfText` (`src/lib/tools/tool-pdf.ts:56-73`) only replaces `\u2013` and `\u2014`, then strips all codepoints outside `[\x20-\x7E\xA0-\xFF]`. `U+2212` (`8722`) is deleted, producing **`Freight Negative Adjustment ()`** in the PDF header badge and **`(Current Diesel  Base Diesel)`** in the legal contract annexure!

#### Discrepancy 2 (P1): `sensitivitySteps` & `clauseText` Ignore `allowNegativeAdjustment`, `capPct`, and `floorPct` (`calculators.ts:697-731`)
- Passing `allowNegativeAdjustment: false` sets main `deltaInr = 0` at `₹84/L`, **while `sensitivitySteps[0]` (`-₹6/L`) still computes `-₹1,333`** and `clauseText` still says *"revise upwards (escalation) or downwards (negative adjustment)"*!

---

## E. Business Logic & Regulatory Audit

1. **Contract Symmetry Reality in India:** Many Indian shipper RFQs mandate **two-way** escalation/de-escalation, while dedicated fleet contracts with minimum vehicle guarantees often use **asymmetric collars** (e.g., downward floor capped at Base Rate / `allowNegativeAdjustment = false`, or annual `±10%` cap before base-rate renegotiation). Exposing `Direction (Two-Way Symmetric vs Upward Escalation Only)` and optional `Max Cap / Floor %` in the UI — and wiring them through the sensitivity ladder and legal clause — directly upgrades contract negotiation value.
2. **GST Compliance (`SAC 996511` / CGST Section 15(2)):** Under **CGST Section 15(2)(b)-(c)**, fuel surcharge / diesel escalation billed as part of freight forms part of the composite GTA freight value and carries the exact same GST treatment (`5% RCM`, `5% FCM`, or `18% FCM`) — debit/credit notes for retrospective fortnightly diesel adjustments must comply with **CGST Section 34**. Adding a 1-sentence GST & rounding sub-clause to `clauseText` makes the clause truly legal-annexure ready.

---

## G. Output, UI/UX, Interaction & Edge-Case Summary

| Issue / Edge Case | Location | Observed Defect | Severity |
|---|---|---|---|
| PDF strips `−` (`U+2212`) | `tool-pdf.ts:56-73` + `calculators.ts:675, 691` | Deletes minus sign from `(Current Diesel − Base Diesel)` and badge `(-)` in downloaded PDF | **P1** |
| Unwired `allowNegative` / `capPct` / `floorPct` | `calculators.ts:704-731`, `DieselEscalationCalculator.tsx` | Missing from UI; ignored by sensitivity ladder & clause text | **P1** |
| `baseDiesel = 0` | `DieselEscalationCalculator.tsx:396` | Reports `"No Change (Within Deadband)"` and generates broken contract clause at `₹0.00/L` | P2 |
| `baseDiesel < 46` (`e.g. 3.80` or `42`) | `calculators.ts:705`, `DieselEscalationCalculator.tsx:419` | `Math.max(40, ...)` forces `simDiesel = ₹40/L` (`+952%` spike!) | P2 |
| `kmpl` `ToolNumberInput` `min={0.1}` keystroke clamp | `DieselEscalationCalculator.tsx:475` | Typing `"0.5"` clamps `"0"` to `0.1 km/L` on first keystroke | P2 |
| Switching `rateUnit` `/trip` -> `/km` | `DieselEscalationCalculator.tsx:385` | Leaves `baseRate = 50,000` (`₹50,000/km` = `₹3.75 Crore/trip`!) without sensible unit adjustment or hint | P2 |
| Sensitivity `<tr>` & pill buttons | `DieselEscalationCalculator.tsx:261, 519, 650` | `<tr>` not keyboard-accessible; toggle buttons lack `aria-pressed` | P2 |

---

## K. Missing Features & Improvement Opportunities

- **Essential:**
  1. Fix `tool-pdf.ts` `sanitizePdfText` to map `\u2212` (`−`) -> `"-"` across all 24 tools!
  2. Expose **Adjustment Direction (`Two-Way Escalation + Negative` vs `Upward Escalation Only`)** and optional **Rate Cap / Floor (%)** in UI, wired consistently through main KPI, sensitivity ladder, and contract clause.
- **Important:**
  3. Add explicit rounding & GST SAC 996511 sentence to the copyable contract clause.
  4. Replace hardcoded `Math.max(40, ...)` pump floor with `Math.max(0.1, Number((baseDiesel + step).toFixed(2)))`.

---

## L. Recommended Improvements

| ID | Priority | Current Problem | Recommended Behaviour | Expected Benefit | Acceptance Criteria |
|---|---|---|---|---|---|
| `DE-01` | **P1** | `tool-pdf.ts` strips Unicode minus `\u2212`, deleting the minus operator from `(Current Diesel − Base Diesel)` and `(-)` badge in downloaded PDFs! | Add `.replace(/[\u2013\u2014\u2212]/g, "-")` (plus `\u2192` -> `"->"`, `\u2194` -> `"<->"`, `\u2248` -> `"~"`) in `sanitizePdfText` (`src/lib/tools/tool-pdf.ts:59`). | Fixes missing minus operators in PDFs across Tool 04 and every other tool using `tool-pdf.ts`. | Downloaded Annexure PDF contains `(Current Diesel - Base Diesel)` and `Freight Negative Adjustment (-)`. |
| `DE-02` | **P1** | `sensitivitySteps` and `clauseText` ignore `allowNegativeAdjustment`, `capPct`, and `floorPct`, and UI lacks controls for them. | Extract a single internal helper `computeStepDelta(simDiesel)` inside `calculateDieselEscalation` shared by both the main output and `sensitivitySteps`, reflect direction/cap/floor + GST SAC 996511 in `clauseText`, and add a compact `Clause Direction` & optional `Cap / Floor %` row in the UI. | 100% consistency between KPI, rate-card ladder, and legal clause for both two-way and upward-only contracts. | Setting `Upward Only` sets all negative steps (`-₹6, -₹4, -₹2`) in sensitivity table to `₹0` and updates clause wording to upward-only. |
| `DE-03` | **P2** | Hardcoded `Math.max(40, ...)` corrupts low base prices; `baseDiesel = 0` or `distanceKm = 0` fails silently; sensitivity `<tr>` lacks keyboard support. | Replace `40` floor with `Math.max(0.01, ...)`; show inline validation if `baseDiesel <= 0` or (`distanceKm <= 0` when required); add `tabIndex={0}` + `onKeyDown` to sensitivity rows and `aria-pressed` to toggles. | Safe boundary handling + full WCAG keyboard support. | `baseDiesel = 0` displays clear validation prompt; keyboard `Enter` selects sensitivity pump rows. |

---

## M. Microscopic Implementation Roadmap (Phase 3 Tasks)

| Task ID | File Path | Function / Component | Exact Code-Level Change Required | Dependencies | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `DE-T1` | `src/lib/tools/tool-pdf.ts` | `sanitizePdfText` (`56–73`) | Add `\u2212` (`−`) to hyphen replacement regex `/[\u2013\u2014\u2212]/g -> "-"` and map `\u2248 -> "~"`, `\u2264 -> "<="`, `\u2265 -> ">="`. | None | Unit test: `sanitizePdfText("(Current − Base) ≈ −₹5")` === `"(Current - Base) ~ -INR 5"`. |
| `DE-T2` | `src/lib/tools/calculators.ts` | `calculateDieselEscalation` (`579–745`) | Refactor delta calculation into reusable `evalAtDiesel(price)` enforcing `allowNegative`, `capPct`, and `floorPct`; call `evalAtDiesel` for primary output and every `sensitivitySteps` row; replace `Math.max(40, ...)` with `Math.max(0.01, ...)`; update `clauseText` to reflect upward-only vs two-way, cap/floor bounds, and `"exclusive of applicable GST (SAC 996511)"`. | None | Unit tests confirm `allowNegativeAdjustment: false` zeroes negative `sensitivitySteps` and omits negative-adjustment wording from `clauseText`; `capPct: 5` caps `+₹6/L` step at `+5%`. |
| `DE-T3` | `src/pages/resources/DieselEscalationCalculator.tsx` | `DieselState` (`29`), Quick Pump (`419`), Form (`540`), Sensitivity Table (`650`) | Add `allowNegative: boolean` (default `true`) toggle + optional `capPct`/`floorPct` inputs; replace `Math.max(40, ...)` at `line 419` with `Math.max(1, ...)`; add inline warning when `baseDiesel <= 0`; add `aria-pressed` to toggles and `tabIndex={0}` + `onKeyDown` to sensitivity table rows. | `DE-T1`, `DE-T2` | UI, sensitivity ladder, clause, and PDF match across all combinations of direction and cap/floor. |
