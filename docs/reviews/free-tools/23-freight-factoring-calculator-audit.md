# Tool 23 Audit: Freight Factoring Cost & Cashflow Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Freight Factoring Calculator (`Freight Factoring Cost & Cashflow Calculator`)
- **Public URL:** `https://zaftys.com/free-tools/freight-factoring-calculator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:185-194` (`slug: "freight-factoring-calculator"`, `category: "Calculators"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/tools/FreightFactoringCalculator.tsx` (lines `1–389`)
  - Calculation Engine: `src/lib/tools/dispatch-calculators.ts` (`calculateFactoringComparison`, lines `574–619`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "amber"`)
- **Current Purpose:** Compare 3 freight cash-flow options — **(1) Recourse / Non-Recourse Freight Factoring** (fee % + wire/ACH fee + reserve holdback %), **(2) Broker QuickPay** (fee % + transfer fee), and **(3) Waiting Standard Net Terms** — across immediate Day-1 cash advanced, effective simple APR, and annual financing spend.
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (Lead 7.9 Independently Verified):**
  1. **P1 Lead 7.9 Finding A — Hardcoded Asymmetric Funding-Lag Assumption (`0 days` Factoring vs `2 days` QuickPay) + Broken `standardNetDays <= 2` Edge Case (`dispatch-calculators.ts:597-600`, `FreightFactoringCalculator.tsx:78, 99, 340`):**
     - `factoringEffectiveApr` divides `365 / days` (assuming instant `Day 0` funding for a `days`-day advance), whereas `quickPayEffectiveApr` divides `365 / Math.max(1, days - 2)` (hardcoding a `2-day` QuickPay payout lag -> `28` days of acceleration on `Net 30`, inflating QuickPay's APR by `30 / 28 = +7.14%` relative to an identical-fee factoring advance!).
     - **Desync Bug When `standardNetDays <= 2` (`1` or `2` days):**
       - On screen (`line 340`), the UI checks `state.standardNetDays > 2` and displays **`N/A`** for QuickPay APR.
       - **HOWEVER**, `summaryText` (`line 78`, Copy/WhatsApp) and `handleDownloadPdf` (`line 99`, PDF) **forgot the `standardNetDays > 2` guard**, printing **`True APR: 744.9%`** in the PDF while the screen shows **`N/A`**!
     - Exposing configurable `Factoring Payout Days` (default `0` wire / `1` ACH) and `QuickPay Payout Days` (default `2`) makes both APR formulas 100% transparent and apples-to-apples!
  2. **P1 Lead 7.9 Finding B — Reserve Holdback Opportunity-Cost Distortion When Reserve Approaches Invoice (`dispatch-calculators.ts:588, 597`):**
     - Formula: $\text{APR}_{\text{fact}} = \frac{\text{factFee}}{I - \text{factFee} - \text{reserveHeld}} \times \frac{365}{D} \times 100$.
     - Because `immediateAdvance` subtracts `reserveHeld`, the formula treats the carrier as borrowing `$2,251.25` today and repaying `$2,251.25 + $76.25 = $2,327.50` at Day `30` (with the remaining `$122.50` reserve released at Day `30` matching the unadvanced portion of the `$2,450` receivable).
     - **Financial Verification:** That single-invoice cash-flow model IS mathematically exact (`Day 0: +$2,251.25` vs `Wait Net 30: +$0`; `Day 30: +$122.50` reserve release vs `Wait Net 30: +$2,450`, net difference at Day 30 = `-$2,327.50` -> simple interest rate for 30 days on `$2,251.25` principal = `$76.25 / $2,251.25 = 3.3870%` -> `× 365/30 = 41.21%` simple APR; compound EAR = `(1.03387)^(365/30) - 1 = 49.97%`!).
     - **Steady-State Fleet Cashflow Gap:** What carriers *miss* when factoring `16` loads every month (`$39,200/mo`) is that factoring only provides a **one-time working-capital bridge equal to 1 cycle of advances (`~$36,020` for a 30-day DSO)** while charging **`$14,640/year`** forever — equivalent to paying **`40.6%` per year** for a `$36,020` revolving credit line that a bank/SBA LOC would fund at `10%–13%` (`~$4,322/yr`)! Surfacing **`Steady-State Working Capital Bridged ($36,020)`** makes this tool uniquely insightful.
  3. **P2 Mode Toggle Overwrites User's Custom Fee & Reserve Inputs (`lines 64-71`):**
     - Clicking `Recourse` / `Non-Recourse` overwrites `factoringFeePct` (`2.5%` / `3.5%`) and `reservePct` (`5%` / `0%`), destroying any custom contract numbers the user already entered.
  4. **P2 Missing Tiered Aging / Actual Broker DSO (`Broker Pays on Day 38 vs Net 30`) & Monthly Minimum Volume Shortfall:**
     - Real recourse factoring contracts charge aging step-ups (`+0.5%` past Day 30) when brokers pay in 38–42 days instead of 30.
  5. **P3 No Query-Param Receiver (`?invoice=&netDays=`) From Tool 20 (`PodInvoiceChecklist`).**

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | `Recourse` vs `Non-Recourse` Contract Presets | **Partially implemented** | `FreightFactoringCalculator.tsx:64-71, 169-192` | Uses `aria-pressed` (`174, 184`); overwrites custom `factoringFeePct` & `reservePct` on toggle. |
| 2 | 3-Column Cashflow Comparison (`Factoring`, `Broker QuickPay`, `Wait Net N`) | **Partially implemented (Lead 7.9)** | `FreightFactoringCalculator.tsx:287-357`, `dispatch-calculators.ts:574-619` | Accurate single-invoice advance & reserve math; hardcoded `0d` vs `2d` payout lag; `standardNetDays <= 2` desyncs UI `"N/A"` from PDF/clipboard APR. |
| 3 | `Fee + Reserve >= Invoice` Zero-Advance Guard Banner | **Fully implemented** | `FreightFactoringCalculator.tsx:62, 279-285` | Clean rose warning whenever `immediateAdvance <= 0` or `qpNetReceived <= 0`. |
| 4 | Annual Savings Winner LCD & PDF Report | **Fully implemented** | `FreightFactoringCalculator.tsx:81-118, 359-382` | Clean output. |

---

## C. Input-Field Audit (All 10 Controls — 100% Wrapped in `<label>`)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation |
|---:|---|---|---|---|---|---|---|---|
| 1 | Currency | `currency` | `GlobalToolShell.tsx:113` | `GlobalCurrency` | `"USD"` | `$` | Symbol-only swap. |
| 2 | Factoring Contract Type | `factoringMode` | `172–191` 2 `<button aria-pressed>` | `FactoringMode` | `"recourse"` | — | Resets fee/reserve to `2.5%/5%` or `3.5%/0%`. |
| 3 | Invoice Amount | `invoiceAmount` | `197` `<ToolNumberInput>` | `number` | `2450` | `sym` | `min={0}`. |
| 4 | Factoring Fee (%) | `factoringFeePct` | `206` `<ToolNumberInput>` | `number` | `2.5` | `%` | `min={0}`, `max={25}`. |
| 5 | Reserve Holdback (%) | `reservePct` | `216` `<ToolNumberInput>` | `number` | `5.0` | `%` | `min={0}`, `max={50}`. |
| 6 | Wire / ACH Fee | `transferFee` | `226` `<ToolNumberInput>` | `number` | `15` | `sym` | `min={0}` (per-invoice wire/ACH cost). |
| 7 | Broker QuickPay Fee (%) | `quickPayFeePct` | `235` `<ToolNumberInput>` | `number` | `2.0` | `%` | `min={0}`, `max={25}`. |
| 8 | QuickPay Transfer Fee | `quickPayTransferFee` | `245` `<ToolNumberInput>` | `number` | `0` | `sym` | `min={0}`. |
| 9 | Standard Payment Terms (Days) | `standardNetDays` | `254` `<ToolNumberInput integer>` | `integer` | `30` | days | `min={1}`, `max={120}`, `emptyFallback={30}`. |
| 10 | Invoices Factored / Month | `monthlyInvoices` | `266` `<ToolNumberInput integer>` | `integer` | `16` | loads/mo | `min={1}`, `max={500}`, `emptyFallback={1}`. |

---

## D. Mathematical & Calculation Audit (Lead 7.9 Complete Proof)

- **Default Recourse Factoring (`$2,450`, `2.5% + $15`, `5%` reserve, `Net 30`, `16/mo`):**
  - $F_{\text{fact}} = 2450 \times 0.025 + 15 = 61.25 + 15 = \mathbf{\$76.25}$
  - $R_{\text{hold}} = 2450 \times 0.05 = \mathbf{\$122.50}$
  - $A_0 = 2450 - 76.25 - 122.50 = \mathbf{\$2,251.25}$
  - $\text{Total After Reserve} = 2450 - 76.25 = \mathbf{\$2,373.75}$
  - $\text{Simple APR}_{\text{fact}} = \frac{76.25}{2251.25} \times \frac{365}{30} \times 100 = \mathbf{41.21\%}$ *(Compound EAR = $49.97\%$)*
  - $\text{Annual Cost}_{\text{fact}} = 76.25 \times 16 \times 12 = \mathbf{\$14,640/\text{yr}}$
- **Default Broker QuickPay (`$2,450`, `2.0% + $0`, `2-day` payout -> `28` days accelerated):**
  - $F_{\text{qp}} = 2450 \times 0.02 = \mathbf{\$49.00}$, $\quad A_{\text{qp}} = \mathbf{\$2,401.00}$
  - $\text{Simple APR}_{\text{qp}} = \frac{49.00}{2401.00} \times \frac{365}{28} \times 100 = \mathbf{26.60\%}$ *(If `0-day` same-day QuickPay: $24.83\%$)*
  - $\text{Annual Cost}_{\text{qp}} = 49.00 \times 16 \times 12 = \mathbf{\$9,408/\text{yr}}$ -> **QuickPay saves `$5,232/yr`**.

---

## E. Business Logic, G. Output & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `FF-T1` | **P1** | `src/lib/tools/dispatch-calculators.ts` & `FreightFactoringCalculator.tsx` | `calculateFactoringComparison` (`574`), Payout Lag Inputs & `N/A` Sync (`78, 99, 254, 315, 340`) | Add explicit `factoringPayoutDays` (default `0` wire / `1` ACH) and `quickPayPayoutDays` (default `2`) inputs; return `factoringEffectiveApr: number \| null` (`null` when `days <= factoringPayoutDays` or `immediateAdvance <= 0`) and `quickPayEffectiveApr: number \| null` (`null` when `days <= quickPayPayoutDays` or `qpNetReceived <= 0`) so UI, `summaryText`, and PDF **all** render `"N/A"` consistently; also compute & display `steadyStateWorkingCapitalBridged = immediateAdvance * monthlyInvoices * (days / 30.4375)`. | Setting `standardNetDays = 2` displays `"N/A"` for QuickPay APR in UI, clipboard summary, AND PDF (never `744.9%`); setting both payout lags to `1 day` compares APRs on identical `29-day` footing. |
| `FF-T2` | **P2** | `src/pages/tools/FreightFactoringCalculator.tsx` | `useSearchParams` hydration (`54`) | Hydrate `?invoice=&netDays=` from Tool 20 (`PodInvoiceChecklist`) once and clean URL. | Clicking Tool 20 -> Tool 23 CTA pre-fills exact invoice total and Net days. |
