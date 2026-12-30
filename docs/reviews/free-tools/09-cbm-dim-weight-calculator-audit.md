# Tool 09 Audit: Universal CBM, Chargeable & DIM Weight Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** CBM & DIM Weight Calculator (`Universal CBM, Chargeable & DIM Weight Calculator`)
- **Public URL:** `https://zaftys.com/free-tools/cbm-dim-weight-calculator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:45-54` (`slug: "cbm-dim-weight-calculator"`, `category: "Calculators"`)
- **Source Code Locations (100% Inspected):**
  - Page Component & Inline Engine: `src/pages/tools/CbmDimWeightCalculator.tsx` (lines `1–605`)
  - Shared Wrapper & Controls: `src/components/tools/GlobalToolShell.tsx` (`1–164`), `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "sky"`)
- **Current Purpose:** Compute multi-row shipment volume (`CBM` & `cu ft`), actual gross weight (`kg` & `lbs`), volumetric/dimensional weight, chargeable weight across 4 global transport modes (`Air Freight`, `Express Courier`, `Ocean LCL W/M`, `EU Road LTL`), and `20ft / 40ft / 40ft HC` container fill percentages.
- **Advertised Functionality:**
  - Canonical `Metric (cm/kg)` <-> `Imperial (in/lb)` unit switcher, multi-row mixed cartons & pallets, stackable vs non-stackable height billing, 4 carrier DIM rules (`÷6000 / ÷166`, `÷5000 / ÷139`, `1 CBM = 1,000 kg`, `1 CBM = 333 kg`), container fill preview, and downloadable PDF summary.
- **Actual Implemented Functionality:**
  - Canonical `cm`/`kg` persistence (`zaftys_tool_global_cbm_v2`) avoids toggle drift; multi-row calculation and PDF export run cleanly.
  - **MICROSCOPIC DEFECTS DISCOVERED (7 Concrete Issues):**
    1. **P1 False Non-Stackable Banner & PDF Statement in `Express Courier` and `EU Road LTL` Modes (`CbmDimWeightCalculator.tsx:169-170 vs 272, 292, 529`):**
       - Line `170` applies `NON_STACK_SLOT_HEIGHT_CM = 240` **only** when `mode === "ocean_lcl" || mode === "air"`.
       - **However**, the amber UI alert (`line 529`) and PDF rows/notes (`lines 272, 292`) check **`!stackable` alone**! When a user selects `EU Road LTL` or `Express Courier` and unchecks `Stackable Cargo`, **both the screen and PDF claim `"Non-stackable: pieces shorter than 240 cm (94.49 in) are billed at that full slot height"` even though `0 cm` of slot height was applied (`totalCbm === physicalCbm`)**!
       - Furthermore, in **EU Road LTL (`1 CBM = 333 kg` / LDM tariff)**, non-stackable pallets *actually ARE* billed at full trailer height (`~240 cm`) in real European road freight, whereas in **Air Freight** passenger lower-deck holds (`LD3/AKE`) max height is **`160 cm` (`63 in`)**, NOT `240 cm` ocean-container height (applying `240 cm` to a `110 cm` pallet in Air mode inflates air chargeable weight by **`+118%`**)!
    2. **P2 Global `stackable` Checkbox Inflates Small Parcel Cartons to `240 cm` Columns (`lines 54-56, 169-171, 391`):**
       - Default state has Row 1 = `40 × Master Carton (60×40×40 cm)` and Row 2 = `2 × EUR Pallet (120×80×110 cm)`. Unchecking the single global `Stackable Cargo` checkbox bills **each of the 40 individual `60×40×40 cm` cartons as a standalone `240 cm` tall floor column** (`23.04 CBM` instead of `3.84 CBM` — `6×` inflation!), instead of making `stackable` a per-row toggle (so cartons stack while fragile pallets don't)!
    3. **P2 Display Unit Switcher Silently Changes Air & Courier Chargeable Weight (`lines 183-199`):**
       - Toggling `Metric (cm/kg)` -> `Imperial (in/lb)` switches the formula from international IATA `cm³ / 6,000` (`166.67 kg/CBM`) to US domestic `in³ / 166` (`167.32 kg/CBM`), changing default Air Chargeable Weight from **`969.33 kg` to `973.11 kg` (`+3.78 kg`)** just by changing display units! International (`÷6000` / `÷366 in³/kg`) vs US Domestic (`÷166 in³/lb`) should be an explicit tariff rule or documented, not coupled silently to display units.
    4. **P2 Container Fill Preview Uses Gross Internal CBM (`33.2 / 67.7 / 76.3`) & Slot-Inflated CBM (`lines 40-44, 540-564`):**
       - Real loadable ocean container volume is ~82–88% of gross internal water-fill CBM (`~27–28 CBM` for `20ft Dry`, `~56–58 CBM` for `40ft Dry`, `~65–67 CBM` for `40ft HC`); reaching `95%` of `33.2 CBM` (`31.5 CBM`) cubes out in practice yet displays blue `"95% (no overflow)"`.
    5. **P2 `round2` Display Prop Snaps 3-Decimal Imperial Inches (`lines 422, 434, 446`):**
       - Typing `12.125 in` (`12-1/8"`) stores exact `cm`, then snaps input display to `12.13` on blur (`dead function shown(n)` at `line 91` was meant to allow 6-decimal precision without trailing zeros, and is unused!).
    6. **P3 Dead Unused Functions (`shown` & `parseInput`, `lines 91-99`) & Missing `aria-pressed` / `role="progressbar"`.**

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 4 Transport Mode Cards (`Air`, `Courier`, `Ocean LCL`, `EU Road`) | **Fully implemented** | `CbmDimWeightCalculator.tsx:28-38, 362-381` | Lacks `aria-pressed`. |
| 2 | Canonical `Metric (cm/kg)` <-> `Imperial (in/lb)` Unit Switcher | **Partially implemented** | `CbmDimWeightCalculator.tsx:72-88, 114-117` | Zero toggle drift on stored state; however, triggers `imperialDim` tariff divisor change in Air/Courier (`+0.39%` weight shift) and snaps `1/8"` decimals via `round2`. |
| 3 | Multi-Row Cargo Table (`Add Row` / `Trash2`) | **Fully implemented** | `CbmDimWeightCalculator.tsx:119-149, 403-482` | Clean responsive 12-col grid; all inputs wrapped in `<label>`. Zero-dimension rows (`L/W/H = 0`) yield `0 CBM` without warning. |
| 4 | Non-Stackable Slot-Height Adjustment | **Broken Mode Sync (P1)** | `CbmDimWeightCalculator.tsx:52, 169-171, 272, 292, 529` | Banner & PDF lie in `Courier` and `EU Road` modes; `240 cm` overbills lower-deck `Air` (`160 cm`); lacks per-row stackability. |
| 5 | Container Volume Fill Preview (`20ft`, `40ft`, `40ft HC`) | **Partially implemented** | `CbmDimWeightCalculator.tsx:40-44, 534-565` | Divides by theoretical water-volume CBM (`33.2 / 67.7 / 76.3`) with no practical ~85% loadability note; lacks `role="progressbar"`. |
| 6 | Copy Summary, WhatsApp, PDF & Tool 12 Handoff Link | **Partially implemented** | `CbmDimWeightCalculator.tsx:235-296, 569-584` | Link to Tool 12 (`Compare LCL vs 20ft FCL`) does **not** pass `?cbm=&weightKg=` query params — forcing user to re-type calculated CBM & kg into Tool 12! |

---

## C. Input-Field Audit (All 8 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Unit System (`Metric` / `Imperial`) | `unitSystem` | `GlobalToolShell.tsx:135` | enum | `"metric"` | `cm/kg` vs `in/lb` | 2 options | Changes Air/Courier DIM divisor (`6000` vs `166`). |
| 2 | Transport Mode Cards (×4) | `mode` | `364` `<button>` | `FreightMode` | `"air"` | — | 4 modes | Missing `aria-pressed`. |
| 3 | Stackable Cargo | `stackable` | `387` `<input type="checkbox">` inside `<label>` | `boolean` | `true` | — | Boolean | Global across all rows (inflates small cartons to `240 cm` when mixed with 1 non-stackable pallet!). |
| 4 | Row Label (×N) | `rows[i].label` | `407` `<Input>` inside `<label>` | `string` | `"Master Carton"`, `"EUR Pallet"` | — | None | Non-WinAnsi chars stripped in PDF without `hasUnsupportedPdfChars` alert. |
| 5 | Row Qty (×N) | `rows[i].qty` | `417` `<ToolNumberInput integer>` inside `<label>` | `integer` | `40`, `2` | pcs | `min={1}`, `emptyFallback={1}` | Validated cleanly. |
| 6–8 | Row `L`, `W`, `H` (×N) | `rows[i].length/width/height` | `431, 443, 455` `<ToolNumberInput>` inside `<label>` | `number` (stored `cm`) | `60×40×40`, `120×80×110` | `cm` or `in` | `min={0}` | `0` allowed without warning; `round2` truncates `0.125 in`. |
| 9 | Row `Wt` (×N) | `rows[i].weightPerUnit` | `468` `<ToolNumberInput>` inside `<label>` | `number` (stored `kg`) | `16`, `420` | `kg` or `lbs` | `min={0}` | `0` allowed without warning. |

---

## D. Mathematical & Calculation Audit

### 1. Exact Source Formulas (`CbmDimWeightCalculator.tsx:155-230`)
- $V_{\text{phys,cm}^3} = \sum_i L_i W_i H_i q_i$, $\quad V_{\text{chg,cm}^3} = \sum_i L_i W_i H_{\text{chg},i} q_i$
- $H_{\text{chg},i} = (\neg\text{stackable} \land H_i > 0 \land \text{mode} \in \{\text{ocean\_lcl}, \text{air}\}) ? \max(H_i, 240) : H_i$
- $\text{CBM} = V_{\text{chg,cm}^3} / 10^6$, $\quad \text{CFT} = \text{CBM} \times 35.3146667$, $\quad W_{\text{kg}} = \sum_i m_i q_i$, $\quad W_{\text{lb}} = W_{\text{kg}} / 0.45359237$
- Volumetric Weight:
  - `air` (Metric): $V_{\text{chg,cm}^3} / 6000$ kg; `air` (Imperial): $V_{\text{chg,in}^3} / 166$ lbs ($\times 0.45359237$ kg)
  - `courier` (Metric): $V_{\text{chg,cm}^3} / 5000$ kg; `courier` (Imperial): $V_{\text{chg,in}^3} / 139$ lbs
  - `ocean_lcl`: $\text{CBM} \times 1000$ kg (`lclRevenueTons` = $\max(\text{CBM}, W_{\text{kg}} / 1000)$)
  - `eu_road`: $\text{CBM} \times 333$ kg
- Chargeable Weight = $\max(W_{\text{actual}}, W_{\text{volumetric}})$.

### 2. Independently Verified Worked Examples

#### Example 1 — Default Two-Row Shipment (`40 × 60×40×40 cm @ 16 kg` + `2 × 120×80×110 cm @ 420 kg`, `Air`, `Stackable`, `Metric`):
- Row 1: $40 \times 96,000\text{ cm}^3 = 3,840,000\text{ cm}^3 = 3.840\text{ CBM}$, weight = $640\text{ kg}$.
- Row 2: $2 \times 1,056,000\text{ cm}^3 = 2,112,000\text{ cm}^3 = 2.112\text{ CBM}$, weight = $840\text{ kg}$.
- Total Volume = $5.952\text{ CBM}$ (`210.19 cu ft`); Actual Weight = $1,480.00\text{ kg}$ (`3,262.84 lbs`).
- Air Volumetric Weight (`÷ 6,000`): $5,952,000 / 6,000 = 992.00\text{ kg}$ (`2,186.99 lbs`).
- Chargeable Weight = $\max(1480, 992) = 1,480.00\text{ kg}$ (`Billed by Actual Gross Weight (+488 kg)`).
- Switch to `Imperial (in/lb)`: $V_{\text{in}^3} = 5,952,000 / 2.54^3 = 363,213.45\text{ in}^3 \implies W_{\text{vol,lb}} = 363,213.45 / 166 = 2,188.03\text{ lbs} = 992.47\text{ kg}$ (`+0.47 kg` shift from `÷166` vs `÷6000`). (**Verified exact!**)

#### Discrepancy 1 (P1): Uncheck `Stackable Cargo` on Default Load in `EU Road LTL` vs `Air Freight`
- In `EU Road LTL`: Banner (`529`) & PDF (`272`) announce `240 cm slot height applied`, yet `totalCbm` remains **`5.952 CBM`** (`0 cm` applied!).
- In `Air Freight`: `40` small cartons (`60×40×40 cm`) get inflated to `40 × 240 cm` columns (`23.04 CBM`) + `2` pallets (`4.608 CBM`) = **`27.648 CBM` (`4,608 kg` chargeable weight instead of `1,480 kg`!)** because `stackable` is not per-row AND Air uses `240 cm` instead of `160 cm`!

---

## E. Business Logic, G. Output, H. UI/UX & J. Edge-Case Summary

| Issue / Edge Case | Location | Observed Defect | Severity |
|---|---|---|---|
| Non-stackable banner/PDF lie in `Courier` & `EU Road` | `lines 170, 272, 292, 529` | Claims `240 cm` slot height is billed when `applyNonStackHeight` is `false` | **P1** |
| Global `stackable` inflates cartons + `240 cm` Air height | `lines 52, 170, 387` | Inflates 40 small cartons individually to `240 cm` columns; Air belly limit is `160 cm` | P2 |
| Dead code `shown` & `parseInput` | `lines 91–99` | Unused functions in module scope | P3 |
| Tool 09 -> Tool 12 link drops CBM & Weight | `lines 577–583` | User must manually re-enter CBM & kg in Landed Cost Calculator | P2 |
| Carrier next-0.5 kg / 1 lb billing rounding | `lines 204–205` | Shows raw float (`992.47 kg`) instead of IATA next `0.5 kg` (`992.5 kg`) / courier `0.5 kg` or `1 lb` ceiling | P3 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `CBM-T1` | **P1** | `src/pages/tools/CbmDimWeightCalculator.tsx` | `CargoRow` (`19`), `calc` (`155–231`), Banner (`529`), PDF (`272, 292`) | Move `nonStackable?: boolean` to per-row option (or keep shipment toggle applying `160 cm` for `air`, `240 cm` for `ocean_lcl` & `eu_road`, and `no slot inflation` + carrier non-stackable surcharge note for `courier`); gate UI banner (`529`) and PDF note (`272, 292`) strictly on `calc.slotHeightApplied` with the mode-accurate slot height (`160 cm` Air lower-deck vs `240 cm` Ocean/EU Road). | Unchecking stackable in `Courier` never claims `240 cm` height was billed; `EU Road` applies `240 cm` slot height; `Air` uses `160 cm` (with freighter note). |
| `CBM-T2` | **P2** | `src/pages/tools/CbmDimWeightCalculator.tsx` | Dead functions (`91–99`), Container Preview (`540`), Handoff Link (`578`), Mode Buttons (`364`) | Delete unused `parseInput`, use `round3` (or `shown`) for imperial inputs so `0.125 in` survives, show practical `~85%` loadable CBM marker on container bars (`28 / 58 / 66 CBM`), pass `?cbm=${round2(calc.totalCbm)}&weightKg=${Math.round(calc.totalActualKg)}` to Tool 12 (and hydrate in Tool 12), and add `aria-pressed` + `role="progressbar"`. | Clicking `Compare LCL vs 20ft FCL` pre-fills Tool 12 with exact CBM & kg; 0 unused helpers. |
