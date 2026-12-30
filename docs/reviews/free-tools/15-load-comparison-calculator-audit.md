# Tool 15 Audit: Load Comparison & Best Load Picker (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Load Comparison & Best Load Picker
- **Public URL:** `https://zaftys.com/free-tools/load-comparison-calculator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:105-114` (`slug: "load-comparison-calculator"`, `category: "Calculators"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/tools/LoadComparisonCalculator.tsx` (lines `1–591`)
  - Calculation Engine & Shared Draft Bus: `src/lib/tools/dispatch-calculators.ts` (`saveSharedDispatchLoad`, `evaluateLoadOffer`, `rankLoadOffers`, lines `7–190`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "emerald"`)
- **Current Purpose:** Side-by-side profitability comparator for `2–5` trucking load offers accounting for linehaul, FSC, confirmed accessorials, loaded + deadhead + post-delivery repositioning distance, operating CPM, incremental extra expenses, dispatch fee (`%` of `All Revenue` or `Linehaul Only`), factoring fee (`%`), trip cycle days, and reverse-solved target counter-offer revenue.
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (5 Concrete Issues):**
  1. **P1 Metric (`km`) -> Rate Confirmation Handoff Corrupts Kilometres Into Miles (`LoadComparisonCalculator.tsx:171-184` + `dispatch-calculators.ts:9-22`):**
     - When a Canadian, European, or Indian user switches Tool 15 to **`Metric (km)`** (`Offer A loadedMiles` becomes `1,263 km`, `deadheadMiles` becomes `105 km`), clicking **`Send Winner to Rate Con`** (`line 171`) writes `loadedMiles: 1263, deadheadMiles: 105` into `SHARED_DISPATCH_LOAD_KEY` **without storing `unitSystem: "metric"`**!
     - When Tool 18 (`Rate Confirmation Generator`) reads `SHARED_DISPATCH_LOAD_KEY` in `Imperial (mi)`, `1,263 km` becomes **`1,263 miles` (`+60.9%` distance inflation)**!
  2. **P2 Destructive `handleUnitChange` Rounding Drift on `profile.cpm` & Distances (`lines 103-122`):**
     - `profile.cpm` is overwritten via `round2(cpm * rateFactor)` and distances via `Math.round(miles * distFactor)`. Testing `cpm = $1.86/mi`: toggling `Imperial -> Metric -> Imperial` turns `$1.86/mi` -> `$1.16/km` -> **`$1.87/mi` (`+$0.01/mi` permanent cost drift)**!
  3. **P2 Offer Cards Re-Order vs Stay Fixed Ambiguity + Non-Editable `offer.label` (`lines 386-410`):**
     - Good UX decision: `offers.map(...)` (`line 386`) iterates `offers` in stable creation order rather than `ranked` order (so cards don't jump under the user's cursor while typing!). **However**, `offer.label` (`"Offer A"`, `"Offer B"`, `line 403`) is a static `<span>`, so dispatchers cannot rename cards to load-board reference numbers (`"DAT #419"`, `"TQL Dallas-ATL"`).
  4. **P2 `rankBy = "allInRpm"` Can Crown a Money-Losing Short Load Over a Profitable Haul (`dispatch-calculators.ts:179-189`, `LoadComparisonCalculator.tsx:354`):**
     - When `rankBy === "allInRpm"`, an offer with `$4.00/mi` on `50 miles` (`$200` revenue minus `$180` lumper/extra expense = **`+$5` net profit over 1 day**) beats `$3.10/mi` on `800 miles` (**`+$920` net profit**) with **no warning badge** when the `#1` ranked offer fails `profile.targetProfit` (`$900`) or even loses money (`netProfit < 0`)!
  5. **P2 Lead 7.4 Currency Symbol Notice Absent From PDF & Copy Summary (`lines 186-222`).**

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | Shared Truck Cost & Fee Profile (`CPM`, `Dispatch % + Base`, `Factoring % + Base`, `Target Profit`) | **Fully implemented** | `LoadComparisonCalculator.tsx:270-350`, `dispatch-calculators.ts:119-125` | Clean separation of `all_revenue` vs `linehaul` fee bases; guards `combinedFee >= 100%` (`invalidFees`). |
| 2 | 4 Ranking Modes (`Net Profit`, `Profit / Day`, `All-In Rate / Dist`, `Profit / Dist`) | **Partially implemented** | `LoadComparisonCalculator.tsx:33-38, 255-268`, `dispatch-calculators.ts:179-189` | Deterministic tie-breaker falls back to `netProfit`; lacks warning if `allInRpm` winner has `netProfit < 0` or `< targetProfit`. |
| 3 | `2–5` Side-by-Side Offer Cards (`Add Offer` / `Trash2`) | **Partially implemented** | `LoadComparisonCalculator.tsx:132-169, 385-558` | Stable DOM order prevents cursor jumps; `offer.label` is not editable. |
| 4 | Exact Backwards Target-Profit Counter-Offer Solver | **Fully implemented** | `dispatch-calculators.ts:135-153` | Exact linear solution accounting for fixed `FSC + Accessorials` and `linehaul` vs `all_revenue` percentage deductions! |
| 5 | `Imperial (mi)` <-> `Metric (km)` Unit Switcher | **Partially implemented** | `LoadComparisonCalculator.tsx:103-122` | Mutates state with `round2`/`Math.round` drift (`$1.86 -> $1.87/mi`). |
| 6 | `Send Winner to Rate Con` Handoff (`saveSharedDispatchLoad`) | **Broken in Metric Mode (P1)** | `LoadComparisonCalculator.tsx:171-184` | Writes `km` values into `loadedMiles` / `deadheadMiles` without `unitSystem`. |

---

## C. Input-Field Audit (All 18 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Defects |
|---:|---|---|---|---|---|---|---|---|
| 1–2 | Unit System & Currency | `unitSystem`, `currency` | `GlobalToolShell.tsx` | enum | `"imperial"`, `"USD"` | `mi/km`, `$` | 2 units, 5 currencies | Toggle drift on `cpm`; symbol-only FX. |
| 3 | Rank by | `rankBy` | `257` `<select>` inside `<label>` | enum | `"netProfit"` | — | 4 metrics | Clean. |
| 4 | Operating CPM | `profile.cpm` | `273` `<ToolNumberInput>` | `number` | `1.85` | `sym/dist` | `min={0}` | Drifts on unit toggle. |
| 5–6 | Dispatch Fee (%) & Base | `dispatchFeePct`, `dispatchFeeBase` | `282, 294` `<ToolNumberInput>`, `<select>` | `number`, enum | `5%`, `"all_revenue"` | `%` | `min={0}`, `max={50}` | Clean. |
| 7–8 | Factoring Fee (%) & Base | `factoringFeePct`, `factoringFeeBase` | `309, 321` `<ToolNumberInput>`, `<select>` | `number`, enum | `2.5%`, `"all_revenue"` | `%` | `min={0}`, `max={25}` | Clean. |
| 9 | Target Profit | `profile.targetProfit` | `336` `<ToolNumberInput>` | `number` | `900` | `sym` | `min={0}` | Used to solve `targetRevenue` counter-offer. |
| 10–12 | Broker / Origin / Destination (×2..5) | `offers[i].broker/origin/destination` | `434, 444, 454` `<Input>` | `string` | Dallas->Atlanta vs Dallas->Chicago | — | None | Clean `<label>` wrappers. |
| 13 | Trip Days (×2..5) | `offers[i].tripDays` | `464` `<ToolNumberInput>` | `number` | `2`, `2.5` | days | `min={0.25}`, `emptyFallback={1}` | Keystroke `min={0.25}` clamps `"0."` mid-typing to `0.25` (`4×` daily profit spike while typing `"0.5"`!). |
| 14–16 | Linehaul, FSC, Accessorials (×2..5) | `linehaul`, `fuelSurcharge`, `confirmedAccessorials` | `477, 487, 497` `<ToolNumberInput>` | `number` | `$2250+$280+$0` / `$2550+$310+$75` | `sym` | `min={0}` | Clean. |
| 17–19 | Loaded, Deadhead, Reposition (×2..5) | `loadedMiles`, `deadheadMiles`, `repositioningMiles` | `509, 519, 529` `<ToolNumberInput>` | `number` | `785+65+0` / `925+145+60` | `mi` or `km` | `min={0}` | `0` total distance yields `$0.00/mi` safely without `NaN`. |
| 20 | Extra Exp (×2..5) | `offers[i].extraExpenses` | `541` `<ToolNumberInput>` | `number` | `45`, `90` | `sym` | `min={0}` | Deducted outside CPM. |

---

## D. Mathematical & Calculation Audit

### 1. Exact Formulas (`src/lib/tools/dispatch-calculators.ts:100-177`)
- $R = L + \text{FSC} + A$, $\qquad D = d_{\text{load}} + d_{\text{dh}} + d_{\text{repo}}$, $\qquad \text{Deadhead}\% = \frac{d_{\text{dh}} + d_{\text{repo}}}{D} \times 100$
- $C_{\text{tot}} = D \cdot \text{CPM} + E + d_{\%} B_d + f_{\%} B_f$
- $\Pi = R - C_{\text{tot}}$, $\qquad M\% = \frac{\Pi}{R}\times 100$, $\qquad \text{RPM}_{\text{loaded}} = \frac{R}{d_{\text{load}}}$, $\qquad \text{RPM}_{\text{all-in}} = \frac{R}{D}$, $\qquad \Pi_{\text{day}} = \frac{\Pi}{\max(0.25, T)}$
- Backwards Counter-Offer Revenue Solver (`lines 145-152`):
  $$L_{\text{target}}(P) = \max\!\left(0,\; \frac{P + D\cdot\text{CPM} + E - (\text{FSC} + A)(1 - r_{\text{all}})}{1 - (r_{\text{all}} + r_{\text{lh}})}\right), \qquad R_{\text{target}}(P) = L_{\text{target}}(P) + \text{FSC} + A$$

### 2. Independently Verified Worked Comparison (Default Offer A vs Offer B)
- **Profile:** `CPM = $1.85/mi`, `Dispatch = 5% (all_revenue)`, `Factoring = 2.5% (all_revenue)` (`r_all = 0.075`), `Target Profit = $900`.
- **Offer A (Dallas -> Atlanta, 2 days):**
  - $R = 2250 + 280 + 0 = \$2,530.00$; $D = 785 + 65 + 0 = 850\text{ mi}$ (`7.65%` empty).
  - $C_{\text{cpm}} = 850 \times 1.85 = \$1,572.50$; $E = \$45.00$; Fees = $2530 \times 7.5\% = \$189.75$.
  - $C_{\text{tot}} = 1572.50 + 45 + 189.75 = \$1,807.25 \implies \Pi = 2530 - 1807.25 = \mathbf{\$722.75}$ (`28.57%` margin).
  - Loaded RPM = $2530 / 785 = \$3.22/\text{mi}$; All-In RPM = $2530 / 850 = \$2.98/\text{mi}$; Profit/Day = $\$722.75 / 2 = \mathbf{\$361.38/\text{day}}$.
  - Target Counter for $\$900$ profit: $R_{\text{target}} = (900 + 1572.50 + 45) / 0.925 = 2517.50 / 0.925 = \mathbf{\$2,721.62}$ *(Check: $2721.62 \times 0.925 - 1617.50 = 2517.50 - 1617.50 = \$900.00$ — **100% Exact!**)*.
- **Offer B (Dallas -> Chicago, 2.5 days):**
  - $R = 2550 + 310 + 75 = \$2,935.00$; $D = 925 + 145 + 60 = 1,130\text{ mi}$ (`18.14%` empty).
  - $C_{\text{cpm}} = 1130 \times 1.85 = \$2,090.50$; $E = \$90.00$; Fees = $2935 \times 7.5\% = \$220.125$.
  - $C_{\text{tot}} = \$2,400.625 \implies \Pi = \mathbf{\$534.38}$ (`18.21%` margin, **$\$213.75/\text{day}$**).
  - **Operational Insight Demonstrated:** Even though Offer B pays **`+$405` higher gross revenue (`$2,935` vs `$2,530`)**, Offer A earns **`+$188.38` more net profit (`+$147.63/day`)**!

---

## E. Business Logic, G. Output, H. UI/UX & J. Edge-Case Summary

| Edge Case / Issue | Location | Observed Result | Severity |
|---|---|---|---|
| `Send Winner to Rate Con` in `Metric (km)` mode | `LoadComparisonCalculator.tsx:171–184` | Sends `1,263 km` into `loadedMiles` with no `unitSystem`, turning `km` into `mi` in Tool 18! | **P1** |
| Toggle `Imperial <-> Metric` with `cpm = $1.86` | `lines 103–122` | `$1.86 -> $1.16 -> $1.87/mi` permanent rounding drift | P2 |
| Static `offer.label` (`"Offer A"`) | `line 403` | Cannot rename offer cards to real broker/load-board IDs | P2 |
| `rankBy = "allInRpm"` crowns negative-profit load | `lines 354–381` | Shows emerald `Trophy` banner without warning when winner has `netProfit < 0` | P2 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `LCMP-T1` | **P1** | `src/lib/tools/dispatch-calculators.ts` & `LoadComparisonCalculator.tsx` | `SharedDispatchLoad` (`9`), `sendWinnerToRateCon` (`171`), `handleUnitChange` (`103`) | Add `unitSystem?: "imperial" \| "metric"` to `SharedDispatchLoad` (or normalize canonical miles in `SharedDispatchLoad` and store canonical miles in `LoadComparisonCalculator` state so unit toggling has zero drift and Tool 18 receives exact distance in its own active unit!). | Clicking `Send Winner to Rate Con` from `Metric (1,263 km)` opens Tool 18 at `785 mi` (or `1,263 km` if Metric), never `1,263 mi`. |
| `LCMP-T2` | **P2** | `src/pages/tools/LoadComparisonCalculator.tsx` | Offer header (`403`), Winner banner (`354`) | Make `offer.label` an editable inline `<Input>` (`aria-label="Offer name"`); show amber caution badge in Winner banner whenever `winner.netProfit < 0` or `winner.netProfit < profile.targetProfit`. | Users can rename `"Offer A"` -> `"TQL #881"`; negative-profit winner shows rose/amber loss warning. |
