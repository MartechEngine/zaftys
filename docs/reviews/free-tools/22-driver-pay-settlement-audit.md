# Tool 22 Audit: Driver Pay & Weekly Settlement Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Driver Pay & Settlement (`Driver Pay & Weekly Settlement Calculator`)
- **Public URL:** `https://zaftys.com/free-tools/driver-pay-settlement-calculator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:175-184` (`slug: "driver-pay-settlement-calculator"`, `category: "Calculators"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/tools/DriverPaySettlementCalculator.tsx` (lines `1–483`)
  - Calculation Engine: `src/lib/tools/dispatch-calculators.ts` (`calculateDriverSettlement`, lines `509–568`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "sky"`)
- **Current Purpose:** Generate transparent weekly truck driver operational settlement statements across 3 compensation structures (`Per Mile/km: Loaded + Empty`, `Percentage of Gross Revenue`, and `Flat Rate per Load`), with itemized accessorial additions, escrow/advance/insurance deductions, negative-balance overdraft detection, and zero-watermark PDF statement export.
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (5 Concrete Issues):**
  1. **P2 Taxable Earnings Conflated With Non-Taxable Out-of-Pocket Expense Reimbursements (`DriverPaySettlementCalculator.tsx:388`, `dispatch-calculators.ts:539-543`):**
     - `bonusReimbursements` (`Bonus / Reimb.`, default `$40`) lumps **taxable driver bonuses** (safety/clean-DOT inspection bonuses, which belong in `Gross Driver Pay` and `Effective Pay / Mile`) together with **non-taxable out-of-pocket expense reimbursements** (CAT Scale tickets, lumper cash receipts, DEF/washer fluid paid by driver, which must be added *after* Gross Wages/Deductions so drivers aren't issued 1099/W-2 gross earnings on reimbursed carrier expenses!).
  2. **P2 Computed Engine Metrics Hidden From UI & Exported PDF (`dispatch-calculators.ts:552-566` vs `DriverPaySettlementCalculator.tsx:138, 144-187, 422-458`):**
     - `effectivePayPerMile` (`$0.71/mi`) is included in clipboard `summaryText` (`line 138`), **but omitted from both the screen KPI cards and the Settlement PDF**!
     - `carrierRetainedAfterGrossPay` (`$6,200 - $1,839 = $4,361` in `pct_gross` mode) is computed in `calculateDriverSettlement` (`line 554`) and **never used anywhere** (dead return property)!
  3. **P2 Destructive `handleUnitChange` Rounding Drift (`lines 103-116`):**
     - Mutates stored `loadedMiles` / `emptyMiles` with `Math.round` and rates with `round4` on toggle instead of keeping canonical distance/rate values.
  4. **P2 Unsanitized `driverName` (`"Sample Driver (Unit #104)"`) in PDF Download Filename (`line 145`):**
     - Default `driverName` contains `#`, spaces, and parentheses (`zaftys-driver-settlement-Sample Driver (Unit #104).pdf`), and real driver names with `/` (`"John Doe / Unit 12"`) aren't sanitized via `.replace(/[^A-Za-z0-9_-]/g, "-")`.
  5. **P3 No Cross-Tool Import From Tool 24 (`Weekly Dispatch Planner`):**
     - Users planning a week's loads in Tool 24 (`2,385 loaded + 140 deadhead mi`, `$6,550` gross, `27%` driver share) cannot transfer those totals in 1 click into Tool 22 to print the driver's Friday settlement PDF!

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 3 Driver Pay Models (`Per Distance`, `% of Gross`, `Flat per Load`) | **Fully implemented** | `DriverPaySettlementCalculator.tsx:266-359`, `dispatch-calculators.ts:530-538` | Hides `Metric/Imperial` switcher cleanly when `payModel !== "per_mile"` (`line 199`). |
| 2 | Additions & Deductions Ledger + Overdraft Alert (`netSettlement < 0`) | **Partially implemented** | `DriverPaySettlementCalculator.tsx:362-458`, `dispatch-calculators.ts:540-550` | Clean rose `"Negative Balance (Overdraft)"` state when advances/escrow exceed earnings; separate `Bonus` from `Expense Reimbursements`. |
| 3 | Statutory W-2 / 1099 Tax Disclaimer | **Fully implemented** | `DriverPaySettlementCalculator.tsx:140, 185, 211, 219, 460` | Consistently disclosed across screen, FAQ, clipboard summary, and PDF notes! |
| 4 | `Clear Blank`, `Reset Sample` & Settlement PDF | **Partially implemented** | `DriverPaySettlementCalculator.tsx:74-91, 144-188, 464-472` | Sanitize PDF filename and include `Effective Pay / Mile` in PDF & UI. |

---

## C. Input-Field Audit (All 17 Controls — 100% Wrapped in `<label>`)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Bounds & Validation |
|---:|---|---|---|---|---|---|
| 1–2 | Unit System & Currency | `unitSystem`, `currency` | `GlobalToolShell.tsx` | enum | `"imperial"`, `"USD"` | Unit visible in `per_mile`; symbol-only currency. |
| 3–4 | Driver Name / Unit # & Settlement Period | `driverName`, `settlementPeriod` | `251, 259` `<Input>` | `string` | `"Sample Driver (Unit #104)"`, `"Week of 2026-12-07..."` | Sanitize `driverName` in PDF filename. |
| 5 | Pay Model | `payModel` | `268` `<select>` | `DriverPayModel` | `"per_mile"` | 3 options. |
| 6–9 | Loaded Dist, Loaded Rate, Empty Dist, Empty Rate *(per_mile)* | `loadedMiles`, `loadedRatePerMile`, `emptyMiles`, `emptyRatePerMile` | `282–316` `<ToolNumberInput min={0}>` | `number` | `2350 @ $0.65`, `210 @ $0.40` | Drifts slightly on repeated unit toggles. |
| 10–11 | Weekly Gross Revenue & Driver Share % *(pct_gross)* | `grossLoadRevenue`, `driverPctOfGross` | `322, 331` `<ToolNumberInput>` | `number` | `6200`, `27%` | `min={0}`, `max={100}` on `%`. |
| 12–13 | Completed Loads & Flat Pay / Load *(flat_load)* | `loadCount`, `flatPayPerLoad` | `343, 353` `<ToolNumberInput>` | `integer`, `number` | `4`, `425` | `min={0}`. |
| 14–16 | Additions: Detention, Layover/Stops, Bonus/Reimb. | `detentionPay`, `layoverStopPay`, `bonusReimbursements` | `366–393` `<ToolNumberInput min={0}>` | `number` | `75, 50, 40` | Split `Bonus` vs `Reimbursements`. |
| 17–20 | Deductions: Fuel/Cash Advance, Escrow, Insurance/Lease, Other | `fuelAdvance`..`otherDeductions` | `401–437` `<ToolNumberInput min={0}>` | `number` | `150, 0, 0, 0` | Clean. |

---

## D. Mathematical & Calculation Audit

- **Formulas (`dispatch-calculators.ts:529-567`):**
  - $P_{\text{base}} = \begin{cases} d_L r_L + d_E r_E & \text{`per\_mile`} \\ R_{\text{gross}} \cdot (p\% / 100) & \text{`pct\_gross`} \\ N_{\text{loads}} \cdot F_{\text{load}} & \text{`flat\_load`} \end{cases}$
  - $P_{\text{gross}} = P_{\text{base}} + (A_{\text{det}} + A_{\text{lay}} + A_{\text{bonus}})$
  - $D_{\text{tot}} = D_{\text{adv}} + D_{\text{escrow}} + D_{\text{ins}} + D_{\text{other}}$
  - $P_{\text{net}} = P_{\text{gross}} - D_{\text{tot}}$, $\quad \text{EffRate} = (d_L + d_E > 0) ? P_{\text{gross}} / (d_L + d_E) : \text{null}$
- **Default Verification (`per_mile`):**
  - $P_{\text{base}} = 2350 \times 0.65 + 210 \times 0.40 = 1527.50 + 84.00 = \$1,611.50$.
  - Additions = $75 + 50 + 40 = \$165.00 \implies P_{\text{gross}} = \mathbf{\$1,776.50}$.
  - Deductions = $\$150.00 \implies P_{\text{net}} = \mathbf{\$1,626.50}$.
  - Effective Gross Pay / mi = $1776.50 / 2560 = \mathbf{\$0.6939/\text{mi}}$ (`$0.69/mi`). (**100% Exact!**)

---

## E. Business Logic, G. Output & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `DPS-T1` | **P2** | `src/lib/tools/dispatch-calculators.ts` & `DriverPaySettlementCalculator.tsx` | `calculateDriverSettlement` (`509`), Additions & KPI Cards (`365, 422`), PDF (`144`) | Separate `taxableBonus` (`included in Gross Earnings`) from `expenseReimbursements` (`added to Net Payable after deductions without inflating Gross Wages`); surface `effectivePayPerMile` and `carrierRetainedAfterGrossPay` in UI KPI subtext & PDF; sanitize `driverName` in PDF filename (`replace(/[^A-Za-z0-9_-]/g, "-")`); store canonical distance/rates to eliminate toggle drift. | Reimbursing `$50` CAT Scale ticket increases `Net Settlement` by `$50` without inflating `Gross Taxable Earnings`; PDF filename contains zero `#`, `/`, or space characters. |
