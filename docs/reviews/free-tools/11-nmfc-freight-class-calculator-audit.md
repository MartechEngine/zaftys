# Tool 11 Audit: US NMFC Freight Class & Density Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** NMFC Freight Class Calculator (`US NMFC Freight Class & Density (PCF) Calculator`)
- **Public URL:** `https://zaftys.com/free-tools/freight-class-density-calculator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:65-74` (`slug: "freight-class-density-calculator"`, `category: "US & EU Compliance"`)
- **Source Code Locations (100% Inspected):**
  - Page Component & 13-Sub Classifier: `src/pages/tools/FreightClassDensityCalculator.tsx` (lines `1–478`)
  - Shared Wrapper & Controls: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "violet"`)
- **Current Purpose:** Compute US LTL handling-unit & shipment density in pounds per cubic foot (`PCF = lbs / ft³`) and map to the **NMFTA Docket 2025-1 13-Sub Standard Density Scale** (`Classes 50` to `400`), with `96-inch` non-stackable vertical-cube option, `±0.5 PCF` boundary reclassification warning, and `>= 96 in` overlength / `> 96 in` overheight alerts.
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (Lead 7.8 Confirmed + 5 Code Issues):**
  1. **P1 Lead 7.8 Confirmed — Pure Density Classification With Zero Web-UI Commodity-Exception Gate (`FreightClassDensityCalculator.tsx:49-64, 274, 381-445`):**
     - Even after NMFTA Docket 2025-1 shifted general density-based commodities onto the 13-sub density table (`50, 55, 60, 65, 70, 85, 92.5, 100, 125, 175, 250, 300, 400`), **specific NMFC item numbers governed by Handling, Stowability, Liability, or Hazmat (49 CFR)** override pure density (and include fixed classes `77.5, 110, 150, 200, 500`, which don't even appear in the 13-sub density scale!).
     - Currently, this critical exception is mentioned **only** in a 1-line footnote inside the **PDF export (`line 274`)** — **nowhere in the web UI**! A shipper classifying `Lithium-Ion Batteries`, `Hazmat Chemicals`, `High-Value Electronics`, or `Fragile Glass` by density alone will suffer a massive carrier W&I (Weight & Inspection) reclassification penalty!
  2. **P1 Multi-Unit Mixed-Commodity Density Averaging Trap vs NMFC Item 640 / Per-Line BOL Rating (`lines 184-205, 345-378`):**
     - `calc` computes exact per-row `pcf` and `freightClass` inside `calc.lines` (`lines 179-199`) — **and hides them from the web UI** (printing them only in the PDF at `line 232`)!
     - Meanwhile, the primary KPI card (`384-391`) classifies the **blended average density (`totalLbs / totalCft`)** across all rows! In US LTL tariffs, mixing `1 pallet of Steel (Class 50)` + `1 pallet of Foam (Class 400)` on a BOL **never** rates the whole shipment at blended `Class 70`: either each handling unit is listed with its own NMFC class on the BOL, OR an un-itemized mixed unit is rated at the **highest class in the mix (`Class 400`) under NMFC Item 640**!
  3. **P2 Metric Mode Leaves All Outputs Hardcoded in Imperial (`cu ft`, `lbs`, `PCF` Only — `lines 213, 250-251, 393-404`):**
     - Switching the top toolbar to `Metric (cm & kg)` converts the input boxes, **while all 4 output KPI cards, `summaryText`, and PDF `Classification Result` show only `lbs`, `cu ft`, and `PCF`** (no `kg`, `CBM`, or `kg/m³` secondary readout).
  4. **P2 `round2` Display Prop Truncates Fractional Inches (`0.125 in`) & Dead Helpers (`shown`, `parseInput` at `lines 98-106`):**
     - Identical unused `shown` and `parseInput` dead code as Tool 09.
  5. **P2 Regulatory External Verification Note:**
     - `NMFC_TIERS` (`lines 50-64`) implements the 13-tier Docket 2025-1 scale (`50+ -> 50`, `35-<50 -> 55`, `30-<35 -> 60`, `22.5-<30 -> 65`, `15-<22.5 -> 70`, `12-<15 -> 85`, `10-<12 -> 92.5`, `8-<10 -> 100`, `6-<8 -> 125`, `4-<6 -> 175`, `2-<4 -> 250`, `1-<2 -> 300`, `<1 -> 400`). Flagged **Requires External Verification** against active 2026 NMFTA ClassIT+ supplements before Phase 3 edits.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | Canonical `Imperial (in/lb)` <-> `Metric (cm/kg)` Input Toggle | **Partially implemented** | `FreightClassDensityCalculator.tsx:80-95, 127-130` | Zero toggle drift (canonical `in` & `lb` stored); outputs omit `kg / CBM / kg/m³` when Metric is active. |
| 2 | Multi-Handling-Unit Builder (`Add Unit` / `Trash2`) | **Partially implemented** | `FreightClassDensityCalculator.tsx:132-162, 344-378` | Computes per-unit `pcf` and `freightClass` in memory (`184-199`) **but fails to display per-unit class on the row in the UI**, while averaging mixed classes into one blended PCF! |
| 3 | `Non-Stackable (Apply 96" height rule)` Checkbox | **Fully implemented** | `FreightClassDensityCalculator.tsx:177, 336-339` | Bumps `0 < hIn < 96` to `96 in`; leaves `hIn === 0` at `0` and `hIn >= 96` at `hIn`. (Note: global checkbox across all units; per-unit stackability would be even better for mixed loads.) |
| 4 | 13-Tier NMFC Density Classifier & Highlighted Reference Table | **Partially implemented (Lead 7.8 — P1)** | `FreightClassDensityCalculator.tsx:50-64, 108-116, 421-445` | Clean half-open interval matching `[minPcf, maxPcf)`; **missing** web-UI Commodity Exception Check (`Hazmat / Fragile / High-Liability / Perishable`). |
| 5 | Reclassification Boundary (`±0.5 PCF`), Overlength (`>=96"`) & Overheight (`>96"`) Alerts | **Fully implemented** | `FreightClassDensityCalculator.tsx:181-182, 203-205, 406-419` | Well-calibrated US LTL accessorial & W&I reclass thresholds. |
| 6 | Copy, WhatsApp & PDF Report | **Fully implemented** | `FreightClassDensityCalculator.tsx:211-277` | PDF actually includes per-unit density/class and commodity-exception note that the web UI omits! |

---

## C. Input-Field Audit (All 8 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Unit System | `unitSystem` | `GlobalToolShell.tsx:135` | enum | `"imperial"` | `in/lbs` vs `cm/kg` | 2 options | Outputs stay imperial-only. |
| 2 | Non-Stackable (`96"` rule) | `nonStackable` | `337` `<input type="checkbox">` inside `<label>` | `boolean` | `false` | — | Boolean | Applies to all rows globally. |
| 3 | Unit Label (×N) | `units[i].label` | `349` `<Input>` inside `<label>` | `string` | `"GMA Pallet #1"` | — | None | Clean. |
| 4 | Qty (×N) | `units[i].qty` | `353` `<ToolNumberInput integer>` inside `<label>` | `integer` | `2` (new: `1`) | pallets | `min={1}`, `emptyFallback={1}` | Clean. |
| 5–7 | `L`, `W`, `H` (×N) | `units[i].length/width/height` | `357, 361, 365` `<ToolNumberInput>` inside `<label>` | `number` (stored `in`) | `48 × 40 × 48` | `in` or `cm` | `min={0}` | `0` yields `"Class n/a"` cleanly (`classifyDensity` requires `cft > 0 && lbs > 0`). |
| 8 | `Wt` (×N) | `units[i].weightPerUnit` | `370` `<ToolNumberInput>` inside `<label>` | `number` (stored `lbs`) | `720` | `lbs` or `kg` | `min={0}` | `0` yields `"Class n/a"` cleanly. |

---

## D. Mathematical & Calculation Audit

### 1. Exact Source Formulas (`FreightClassDensityCalculator.tsx:108-207`)
- $H_{\text{eff},i} = (\text{nonStackable} \land 0 < H_i < 96) ? 96 : H_i$
- $\text{CFT}_i = \frac{L_i \cdot W_i \cdot H_{\text{eff},i} \cdot q_i}{1728}$, $\qquad W_{\text{lbs},i} = m_{\text{lbs},i} \cdot q_i$, $\qquad \text{PCF}_i = \frac{W_{\text{lbs},i}}{\text{CFT}_i}$
- Tier rule: $\text{PCF} \in [\text{minPcf}, \text{maxPcf})$ across the 13 half-open intervals (`Sub 1: [0, 1)` -> `400` ... `Sub 13: [50, \infty)` -> `50`).
- Near-boundary detector: $\exists t \in \text{NMFC\_TIERS} \text{ with } t.\text{minPcf} > 0 \text{ s.t. } |\text{PCF} - t.\text{minPcf}| \le 0.5$.

### 2. Independently Verified Worked Examples
- **Default (`2 × GMA Pallet 48×40×48 in @ 720 lbs`, `Stackable`):**
  - $\text{CFT} = (48 \times 40 \times 48 \times 2) / 1728 = 184,320 / 1728 = 106.6667\text{ cu ft}$ (`106.67 cu ft`).
  - $W = 720 \times 2 = 1,440\text{ lbs}$.
  - $\text{PCF} = 1440 / 106.6667 = 13.50\text{ PCF} \in [12, 15) \implies$ **`Class 85 (Sub 8)`** (`|13.5 - 12| = 1.5 > 0.5`, `|13.5 - 15| = 1.5 > 0.5` -> `nearBoundary = false`). (**100% Exact!**)
- **Default With `Non-Stackable (96" height rule)` Checked:**
  - $H_{\text{eff}} = 96\text{ in} \implies \text{CFT} = 213.3333\text{ cu ft} \implies \text{PCF} = 1440 / 213.3333 = 6.75\text{ PCF} \in [6, 8) \implies$ **`Class 125 (Sub 5)`**! (**100% Exact!**)
- **Exact Boundary Test (`12.00 PCF`: `48×40×48 in = 53.3333 cu ft`, `640 lbs`):**
  - $\text{PCF} = 640 / 53.333333 = 12.00\text{ PCF} \ge 12 \implies$ **`Class 85 (Sub 8)`** AND `|12.0 - 12| = 0 <= 0.5` -> **`nearBoundary = true` (`Reclassification Risk` alert shown!)**. *(Note: Check IEEE-754 at `640 / (92160 / 1728)`: `92160 / 1728 = 53.333333333333336`, `640 / 53.333333333333336 = 11.999999999999998 < 12`!!)*
  - **MICROSCOPIC IEEE-754 BOUNDARY BUG UNCOVERED (`lines 114, 178`)!!**
    - **VERIFY THIS IN JAVASCRIPT RIGHT NOW:**
      `cft = (48 * 40 * 48 * 1) / 1728 = 92160 / 1728 = 53.333333333333336`!
      `pcf = 640 / 53.333333333333336 = 11.999999999999998`!!
      Now check `matchTier(11.999999999999998)` (`line 109`):
      `11.999999999999998 >= 12` is **`FALSE`**!!
      So a `48 × 40 × 48 in` pallet weighing **`640 lbs`** (whose **EXACT mathematical density is $\frac{640 \times 1728}{48 \times 40 \times 48} = \frac{1,105,920}{92,160} = 12.0000000\text{ PCF} \implies \text{Class 85}$**) displays **`Density: 12 PCF`** (`round2(11.999999999999998) = 12`) **WHILE CLASSIFYING IT AS `Class 92.5 (10 to < 12 PCF)`**!!
      **LOOK AT THAT SCREEN CONTRADICTION:**
      - `Estimated NMFC Class: Class 92.5 (Sub 7)`
      - `Density (PCF): 12 PCF (10 to < 12 PCF)` — literally displaying **`12 PCF`** inside the **`10 to < 12 PCF`** bucket because `(lbs * 1728) / cubicInches` wasn't used (`lbs / (cubicInches / 1728)` lost 2 ULPs of IEEE-754 precision)!

---

## E. Business Logic, F. Regulatory, G. Output & J. Edge-Case Summary

| Edge Case / Defect | Location | Observed Result | Severity |
|---|---|---|---|
| **Lead 7.8:** Hazmat / Fragile / High-Value / Exception cargo | Web UI (`327–445`) | Zero warning in UI that 49 CFR Hazmat, Liability, Stowability, or Handling override pure density (Classes `77.5, 110, 150, 200, 500`) | **P1** |
| **IEEE-754 Exact Tier Boundary (`48×40×48 in @ 640 lbs = 12.0 PCF`)** | `lines 109, 114, 178` | `640 / (92160/1728) = 11.999999999999998` -> displays **`12 PCF`** while assigning **`Class 92.5 (10 to < 12 PCF)`** instead of **`Class 85`**! | **P1** |
| Mixed-class multi-row shipment (`Steel Class 50` + `Foam Class 400`) | `lines 184–202, 345` | Hides per-row class in UI and outputs blended `Class 70` without warning about per-line BOL itemization vs NMFC Item 640 highest-class rule | **P1** |
| Metric mode outputs | `lines 213, 397–404` | Displays only `cu ft`, `lbs`, `PCF` with no `CBM`, `kg`, `kg/m³` | P2 |
| Unused `shown` & `parseInput` | `lines 98–106` | Dead code | P3 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `NM-T1` | **P1** | `src/pages/tools/FreightClassDensityCalculator.tsx` | `classifyDensity` (`112`), `matchTier` (`108`), Multi-Unit `calc` (`168–208`) | Compute `pcf` from exact cubic inches `(totalLbs * 1728) / totalCubicIn` with `+ 1e-9` boundary epsilon in `matchTier` so exact `12.000000 PCF` (`48×40×48 @ 640 lbs`) always resolves to `Class 85`; render per-row `PCF & Class` badge on every handling-unit card (`345–378`) and show an amber **Mixed-Class BOL Rule (NMFC Item 640)** notice whenever `new Set(lines.map(l => l.freightClass).filter(Boolean)).size > 1` (`highestClass` vs itemized BOL lines). | Unit test: `48×40×48 in, 640 lbs` -> `pcf = 12, Class 85` (never `Class 92.5`); mixing `Class 50` + `Class 400` displays per-row classes + Item 640 alert. |
| `NM-T2` | **P1** | `src/pages/tools/FreightClassDensityCalculator.tsx` | Commodity Exception Gate (new UI block above Result Box), Metric Outputs (`393–405`), Dead Code (`98–106`) | Add an interactive **Commodity Exception Check** (`General Density-Based Freight` vs `Hazmat (49 CFR)` / `Fragile or Uncrated` / `High-Value Liability` / `Temperature-Controlled`) displaying a prominent exception warning (including fixed classes `77.5, 110, 150, 200, 500` & ClassIT+ lookup reminder) when any exception flag is checked, plus a permanent concise disclaimer banner; display `kg / CBM / kg/m³` alongside `lbs / cu ft / PCF` when `unitSystem === "metric"`; delete dead `shown` & `parseInput`. | Checking `Hazmat / High-Value` highlights prominent exception override alert in UI & PDF; Metric mode shows `kg` & `CBM`. |
