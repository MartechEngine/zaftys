# Tool 24 Audit: Weekly Truck Dispatch & Revenue Planner (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Weekly Dispatch Planner (`Weekly Truck Dispatch & Revenue Planner`)
- **Public URL:** `https://zaftys.com/free-tools/weekly-dispatch-planner`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:195-204` (`slug: "weekly-dispatch-planner"`, `category: "Calculators"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/tools/WeeklyDispatchPlanner.tsx` (lines `1–450`)
  - Calculation Engine: `src/lib/tools/dispatch-calculators.ts` (`calculateWeeklyDispatchPlan`, lines `624–654`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "emerald"`)
- **Current Purpose:** Multi-leg 7-day single-truck dispatch schedule and weekly P&L planner combining per-load gross revenue, loaded + deadhead distance, and direct trip fuel/tolls with weekly fixed truck overhead, driver pay share, dispatch/factoring fees, and weekly net profit target tracking.
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (5 Concrete Issues):**
  1. **P2 `+ Add Load` Hardcodes Imperial (`400 mi`, `30 mi`) Numbers Even When `Metric (km)` Is Active (`WeeklyDispatchPlanner.tsx:114-129`):**
     - When `unitSystem === "metric"`, clicking `+ Add Load` inserts `loadedMiles: 400, deadheadMiles: 30` (labeled `400 km` + `30 km` at `$1,200` revenue = `$2.79/km` = `$4.49/mi`, out of proportion to Metric rows converted to `1,263 km`!). Should scale new-row default distances by `MI_TO_KM` (`645 km` / `50 km`) when `unitSystem === "metric"`.
  2. **P2 `handleUnitChange` Mutates & Rounds Stored Distances (`lines 80-92`):**
     - `Math.round(l.loadedMiles * factor)` causes cumulative integer drift across repeated `Imperial <-> Metric` toggles (`45 mi -> 72 km -> 45 mi`; `35 mi -> 56 km -> 35 mi`; `55 mi -> 89 km -> 55 mi`; `15 mi -> 24 km -> 15 mi`; `12 mi -> 19 km -> 12 mi`; `10.5` decimals lost).
  3. **P2 Driver Pay Restricted to `% of Gross` Only — Cannot Plan Per-Mile Company Drivers (`lines 262-271`, `dispatch-calculators.ts:640`):**
     - Unlike Tool 22 (`DriverPaySettlementCalculator`, which defaults to `$0.65/mi loaded + $0.40/mi empty`), Tool 24 **only supports `Driver Pay (% of Gross)`** (`27%`), forcing fleets with standard CPM company drivers to approximate CPM as a percentage of gross (which breaks whenever Freight RPM fluctuates across legs!).
  4. **P2 Unsanitized `weekLabel` in PDF Download Filename (`line 146`) & Missing HOS Solo-Limit Warning:**
     - `filename: \`zaftys-weekly-dispatch-${state.weekLabel || "plan"}.pdf\`` breaks on `"Week of 12/14/2026"` (slashes); entering `5,500+ miles` in 1 week triggers no solo-driver Hours-of-Service (`~3,200–3,600 mi/wk` solo vs team) sanity warning.
  5. **P3 No 1-Click Handoff From Tool 24 Into Tool 22 (`Driver Pay & Weekly Settlement Calculator`):**
     - Once Friday arrives and the 3 scheduled loads (`2,385` loaded + `140` deadhead mi, `$6,550` gross) are completed, dispatchers have to re-type all weekly miles, revenue, and unit name into Tool 22 instead of clicking `"Generate Driver Settlement PDF"`!

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | Weekly Truck Overhead, Driver %, Dispatch/Factoring % & Net Target Profile | **Partially implemented** | `WeeklyDispatchPlanner.tsx:224-289`, `dispatch-calculators.ts:624-654` | Includes `pctOverflow` (`driverPayPct + dispatchFactoringPct > 100%`) rose warning (`283`); lacks CPM driver-pay option. |
| 2 | Dynamic Multi-Leg Weekly Schedule (`Add Load` / `Remove`) | **Partially implemented** | `WeeklyDispatchPlanner.tsx:107-136, 291-379` | Uncapped load legs; `addLoad` uses imperial defaults in metric mode. |
| 3 | 4-Card Weekly P&L Dashboard (`Weekly Gross`, `Total Distance & Deadhead`, `Total Weekly Costs & Implied CPM`, `Weekly Net vs Target`) | **Fully implemented** | `WeeklyDispatchPlanner.tsx:381-440` | Color-codes `Weekly Net Profit` rose (`< 0`), dark LCD (`0 <= net < target`), or emerald (`>= target`). |
| 4 | `Clear Blank`, `Reset Sample` & Weekly Plan PDF | **Partially implemented** | `WeeklyDispatchPlanner.tsx:60-69, 144-184, 442-448` | Needs filename sanitization on `weekLabel` and non-WinAnsi warning check. |

---

## C. Input-Field Audit (All 13 Controls — 100% Wrapped in `<label>`)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation |
|---:|---|---|---|---|---|---|---|---|
| 1–2 | Unit System & Currency | `unitSystem`, `currency` | `GlobalToolShell.tsx` | enum | `"imperial"`, `"USD"` | `mi/km`, `$` | Rounding drift on toggle; symbol-only FX. |
| 3–4 | Truck / Unit Name & Week Label | `truckUnit`, `weekLabel` | `227, 235` `<Input>` | `string` | `"Unit #104, 53ft Dry Van"`, `"Week of 2026-12-14"` | — | Sanitize `weekLabel` in PDF filename. |
| 5 | Target Weekly Net Profit | `targetWeeklyNet` | `243` `<ToolNumberInput>` | `number` | `1500` | `sym` | `min={0}`. |
| 6 | Fixed Weekly Overhead | `fixedWeeklyOverhead` | `253` `<ToolNumberInput>` | `number` | `1150` | `sym/wk` | `min={0}`. |
| 7 | Driver Pay (% of Gross) | `driverPayPct` | `263` `<ToolNumberInput>` | `number` | `27` | `%` | `min={0}`, `max={80}`. |
| 8 | Dispatch + Factoring Fee (%) | `dispatchFactoringPct` | `273` `<ToolNumberInput>` | `number` | `3` | `%` | `min={0}`, `max={30}`. |
| 9–10 | Load Days & Lane (×N) | `loads[i].day`, `loads[i].lane` | `322, 330` `<Input>` | `string` | `Mon–Tue`..`Fri–Sat`, Dallas->Atlanta->Columbus->Dallas | — | `–` and `→` sanitized cleanly in `tool-pdf.ts`. |
| 11–14 | Load Revenue, Loaded, Deadhead, Fuel/Tolls (×N) | `revenue`, `loadedMiles`, `deadheadMiles`, `directExpenses` | `338–374` `<ToolNumberInput min={0}>` | `number` | 3 sample loads (`$6,550` total) | `sym`, `mi/km` | Clean `min={0}`. |

---

## D. Mathematical & Calculation Audit

- **Formulas (`dispatch-calculators.ts:632-654`):**
  - $R = \sum_i R_i$, $\quad D_L = \sum_i d_{L,i}$, $\quad D_E = \sum_i d_{E,i}$, $\quad D = D_L + D_E$, $\quad \text{Deadhead}\% = \frac{D_E}{D}\times 100$.
  - $C_{\text{direct}} = \sum_i E_i$, $\quad C_{\text{driver}} = R \cdot p_{\text{drv}}$, $\quad C_{\text{fees}} = R \cdot p_{\text{fee}}$, $\quad C_{\text{tot}} = C_{\text{direct}} + C_{\text{driver}} + C_{\text{fees}} + F_{\text{fixed}}$.
  - $\Pi_{\text{wk}} = R - C_{\text{tot}}$, $\quad \text{AllInRPM} = R / D$, $\quad \text{Profit/mi} = \Pi_{\text{wk}} / D$, $\quad \Delta_{\text{target}} = \Pi_{\text{wk}} - T_{\text{net}}$.
- **Default Verification (3 Loads: Dallas -> Atlanta -> Columbus -> Dallas):**
  - $R = 2450 + 1750 + 2350 = \mathbf{\$6,550}$.
  - $D_L = 785 + 570 + 1030 = 2,385\text{ mi}$; $D_E = 45 + 35 + 60 = 140\text{ mi} \implies D = \mathbf{2,525\text{ mi}}$ (`5.54%` deadhead).
  - $C_{\text{direct}} = 560 + 410 + 690 = \$1,660$; $C_{\text{driver}} = 6550 \times 27\% = \$1,768.50$; $C_{\text{fees}} = 6550 \times 3\% = \$196.50$; $F_{\text{fixed}} = \$1,150$.
  - $C_{\text{tot}} = 1660 + 1768.50 + 196.50 + 1150 = \mathbf{\$4,775.00}$ (`Implied CPM = $4,775 / 2,525 = $1.89/mi`).
  - $\Pi_{\text{wk}} = 6550 - 4775 = \mathbf{\$1,775.00}$ (`27.10%` margin, `$0.70/mi` net, **`+$275` above `$1,500` target**); All-In RPM = $6550 / 2525 = \mathbf{\$2.59/\text{mi}}$; Loaded RPM = $6550 / 2385 = \mathbf{\$2.75/\text{mi}}$. (**100% Exact!**)

---

## E. Business Logic, G. Output & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `WDP-T1` | **P2** | `src/lib/tools/dispatch-calculators.ts` & `WeeklyDispatchPlanner.tsx` | `calculateWeeklyDispatchPlan` (`624`), `addLoad` (`114`), Driver Pay Mode & Handoff | Support optional `driverPayMode: "pct" \| "per_distance"` (`loadedRate` + `emptyRate`); scale `addLoad` default distances (`645 km` / `50 km`) when `unitSystem === "metric"` and store canonical distance to prevent toggle drift; sanitize `weekLabel` in PDF filename; add amber solo-HOS sanity warning above `3,600 mi / 5,800 km` per week; add `"Send Week to Driver Settlement"` CTA hydrating Tool 22. | Adding a load in Metric mode initializes `645 km` instead of `400 km`; CPM drivers can plan weekly P&L accurately; 1-click transfers weekly miles & gross into Tool 22. |
