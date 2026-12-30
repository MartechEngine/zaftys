# Tool 21 Audit: Dispatch Fee & ROI Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Dispatch Fee & ROI Calculator
- **Public URL:** `https://zaftys.com/free-tools/dispatch-fee-calculator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:165-174` (`slug: "dispatch-fee-calculator"`, `category: "Calculators"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/tools/DispatchFeeCalculator.tsx` (lines `1–322`)
  - Calculation Engine: `src/lib/tools/dispatch-calculators.ts` (`calculateDispatchFeeRoi`, lines `445–503`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "indigo"`)
- **Current Purpose:** Compare 3 trucking dispatch operating models — **(1) Percentage Dispatch Service (`%` of gross)**, **(2) Flat Weekly Dispatch Fee (`$/truck/wk`)**, and **(3) In-House Dispatcher (`$/month` salary)** — across fleet size (`1–500` trucks), rate uplift `%`, and owner hours saved.
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (4 Economic & Logic Flaws):**
  1. **P1 Single In-House Dispatcher Scales to `500` Trucks With Zero Staffing Ratio (`dispatch-calculators.ts:468`, `DispatchFeeCalculator.tsx:167, 200`):**
     - `inHouseWeeklyCost = inHouseMonthlySalary / (52 / 12)` (`$4,200 / 4.333 = $969.23/wk`) is **completely independent of `trucks`**!
     - At `trucks = 2`, 1 dispatcher handles 2 trucks (`$2,100/truck/mo`). At `trucks = 25` or `100`, the formula assumes **1 single `$4,200/mo` human dispatcher solo-dispatches 100 trucks (`$42/truck/mo`)**! In real OTR trucking operations, 1 full-time dispatcher manages **`6–8` trucks** (`headcount = Math.ceil(trucks / maxTrucksPerDispatcher)`).
  2. **P2 Employer Payroll Burden (`+15–25%`) Mentioned in Footnote (`line 277`) But Excluded From Math (`dispatch-calculators.ts:468`):**
     - Comparing a 1099/vendor Flat Weekly Dispatch agency directly against raw W-2 base salary omits `~18–20%` employer FICA, FUTA/SUTA, workers' comp, benefits, and load-board seat costs (`DAT/Truckstop ~$150–$300/mo`), biasing the break-even crossover toward In-House by ~$800–$1,100/mo per dispatcher.
  3. **P2 Identical Uplift & Owner-Hours-Saved Assumption Makes `bestRoiOption` Equivalent to Min-Cost (`dispatch-calculators.ts:477-481`, `DispatchFeeCalculator.tsx:58-65`):**
     - All 3 models add identical `upliftGrossWeekly + timeValueWeekly`, so `ownerHoursSavedPerWeek` and `ownerHourlyValue` **never change which option wins** — they only shift all 3 `Weekly Net ROI` numbers up by the exact same constant (`+$480/wk`)! Also `breakEvenUpliftPct` (`pctRate / (1 - pctRate)`) solves pure revenue break-even *ignoring* `timeValueWeekly`, whereas `pctNetImpactWeekly` *includes* `timeValueWeekly` (so at `5%` uplift < `7.53%` break-even uplift, `% Dispatch` still displays a green **`+$222/wk` positive ROI** because of `+$480` owner time saved — confusing users who see `"Break-even uplift: 7.53%"` right below `"Weekly Net ROI: +$222"` at `5%` uplift!).
  4. **P3 Whole-Dollar Rounding (`decimals: 0`) Hides Small-Fleet Differences & Lead 7.4 Symbol-Only Currency Swap.**

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 3-Model Monthly Cost & Weekly Net ROI Cards (`%`, `Flat`, `In-House`) | **Partially implemented (P1/P2)** | `DispatchFeeCalculator.tsx:236-282`, `dispatch-calculators.ts:445-503` | Uses exact `52 / 12 = 4.3333` weeks/month; misses dispatcher-to-truck headcount scaling (`ceil(trucks / 7)`) and W-2 burden `%`. |
| 2 | Exact Percentage-Fee Break-Even Uplift (`r / (1 - r)`) | **Fully implemented** | `dispatch-calculators.ts:474`, `DispatchFeeCalculator.tsx:251` | Mathematically exact revenue break-even (`7% -> 7.53%`, `8% -> 8.70%`); clarify `"Revenue break-even (excl. owner time value)"`. |
| 3 | Highest Net ROI Winner Banner & Annualized Cost | **Fully implemented** | `DispatchFeeCalculator.tsx:58-65, 284-301` | Clean comparison summary. |
| 4 | Copy, WhatsApp & ROI PDF Export | **Fully implemented** | `DispatchFeeCalculator.tsx:67-113, 303-309` | Clean output. |

---

## C. Input-Field Audit (All 9 Controls — 100% Wrapped in `<label>`)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Notes |
|---:|---|---|---|---|---|---|---|---|
| 1 | Currency | `currency` | `GlobalToolShell.tsx:113` | `GlobalCurrency` | `"USD"` | `$` | 5 currencies | Symbol-only swap. |
| 2 | Active Trucks | `trucks` | `167` `<ToolNumberInput integer>` | `integer` | `2` | trucks | `min={1}`, `max={500}`, `emptyFallback={1}` | Scales `%` and `Flat`, **fails to scale `In-House` headcount above ~7 trucks!** |
| 3 | Weekly Gross / Truck | `weeklyGrossPerTruck` | `179` `<ToolNumberInput>` | `number` | `5500` | `sym/wk` | `min={0}` | Multiplied by `trucks`. |
| 4 | % Dispatch Fee Rate | `pctFeeRate` | `188` `<ToolNumberInput>` | `number` | `7` | `%` | `min={0}`, `max={50}` | Taxed against `liftedWeeklyGross` (`base * (1 + uplift)`). |
| 5 | Flat Weekly Fee / Truck | `flatWeeklyFeePerTruck` | `198` `<ToolNumberInput>` | `number` | `275` | `sym/truck/wk` | `min={0}` | Multiplied by `trucks`. |
| 6 | In-House Dispatcher / Mo | `inHouseMonthlySalary` | `207` `<ToolNumberInput>` | `number` | `4200` | `sym/mo` | `min={0}` | Per-dispatcher salary; needs `trucksPerDispatcher` (`default 7`) + optional `payrollBurdenPct` (`default 18%`). |
| 7 | Expected Rate Uplift (%) | `expectedRateUpliftPct` | `216` `<ToolNumberInput>` | `number` | `5` | `%` | `min={0}`, `max={50}` | Applied to baseline gross. |
| 8–9 | Owner Hours Saved / Wk & Hourly Value | `ownerHoursSavedPerWeek`, `ownerHourlyValue` | `226, 236` `<ToolNumberInput>` | `number` | `12`, `40` | `hrs/wk`, `sym/hr` | `min={0}`, `max={80}` on hrs | Adds `$480/wk` equally to all 3 options. |

---

## D. Mathematical & Calculation Audit

- **Formulas (`dispatch-calculators.ts:456-503`):**
  - $W_{\text{mo}} = 52/12 = 4.333333\text{ wks/mo}$, $\quad G_{\text{wk}} = N_{\text{trucks}} \cdot g_{\text{wk}}$, $\quad U_{\text{wk}} = G_{\text{wk}} \cdot u$, $\quad G_{\text{lifted}} = G_{\text{wk}} + U_{\text{wk}}$.
  - $C_{\%,\text{wk}} = G_{\text{lifted}} \cdot r$, $\quad C_{\text{flat,wk}} = N_{\text{trucks}} \cdot F_{\text{wk}}$, $\quad C_{\text{in,wk}} = S_{\text{mo}} / W_{\text{mo}}$.
  - Break-even uplift (revenue-only): $(1 + u_{\text{be}})(1 - r) = 1 \implies u_{\text{be}} = \frac{r}{1 - r}$.
  - $\text{NetImpact}_{m,\text{wk}} = U_{\text{wk}} - C_{m,\text{wk}} + (H_{\text{saved}} \cdot V_{\text{hr}})$.
- **Default Verification (`2` trucks, `$5,500/wk`, `7%`, `$275/wk`, `$4,200/mo`, `5%` uplift, `12h × $40/hr`):**
  - $G_{\text{wk}} = \$11,000$, $U_{\text{wk}} = \$550$, $G_{\text{lifted}} = \$11,550$, $T_{\text{wk}} = \$480$.
  - `% Dispatch`: $C_{\%,\text{wk}} = 11550 \times 0.07 = \$808.50 \implies \$3,503.50/\text{mo}$ (`$3,504/mo`); Net ROI = $550 - 808.50 + 480 = +\$221.50/\text{wk}$ (`+$222/wk`); $u_{\text{be}} = 0.07 / 0.93 = 7.5269\%$ (`7.53%`).
  - `Flat Weekly`: $C_{\text{flat,wk}} = 2 \times 275 = \$550 \implies \$2,383.33/\text{mo}$ (`$2,383/mo`); Net ROI = $550 - 550 + 480 = +\$480/\text{wk}$. (**Wins at 2 trucks!**)
  - `In-House`: $C_{\text{in,wk}} = 4200 / (52/12) = \$969.23 \implies \$4,200/\text{mo}$; Net ROI = $550 - 969.23 + 480 = +\$60.77/\text{wk}$ (`+$61/wk`). (**100% Exact!**)

---

## E. Business Logic, G. Output & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `DFR-T1` | **P1** | `src/lib/tools/dispatch-calculators.ts` & `DispatchFeeCalculator.tsx` | `calculateDispatchFeeRoi` (`445`), Form & Cards (`207, 251, 267`) | Add `maxTrucksPerDispatcher` (default `7`, editable or automatic `dispatchersNeeded = Math.ceil(trucks / 7)`) and `payrollBurdenPct` (default `18%`, editable) so `inHouseMonthlyCost = dispatchersNeeded * inHouseMonthlySalary * (1 + payrollBurdenPct / 100)`; display `"${dispatchersNeeded} dispatcher(s) incl. ${payrollBurdenPct}% payroll burden"` on the In-House card, and label `breakEvenUpliftPct` `"Freight rate break-even (excl. time saved)"`. | Setting `trucks = 21` budgets `3` in-house dispatchers (`3 × $4,200 × 1.18 = $14,868/mo`) instead of `$4,200/mo` for 1 person dispatching 21 trucks. |
