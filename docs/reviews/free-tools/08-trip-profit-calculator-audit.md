# Tool 08 Audit: Truck Trip Profit & Running Cost Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Truck Trip Profit & Running Cost Calculator (`Truck Trip Profit & Monthly Running Cost Calculator (Fleet Owners)`)
- **Public URL:** `https://zaftys.com/free-tools/trip-profit-calculator`
- **Catalog Entry:** `src/lib/free-tools-catalog.ts:85-94` (`slug: "trip-profit-calculator"`, `category: "Pricing & Profit"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/resources/TripProfitCalculator.tsx` (lines `1–794`)
  - Calculation Engine: `src/lib/tools/calculators.ts` (`calculateTripProfit`, lines `1289–1380`)
  - Shared Dependencies: `ToolPageLayout.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "emerald"`)
- **Current Purpose:** Compute Indian fleet-owner per-trip net profit, profit margin %, breakeven vs earned `₹/km`, monthly truck P&L, and annual broker-commission profit leakage across One-Way and Round-Trip (`Headhaul + Return`) operations.
- **Advertised Functionality:**
  - One-Way vs Round-Trip (`Headhaul + Return`) P&L toggle, Direct `₹` vs `Calc from KMPL` diesel input, `₹` vs `%` broker commission converter, itemized expense share bar, monthly profit projection, annual broker-leakage callout, deep-link receiver from Tool 05 (`Freight Rate Calculator`), and downloadable P&L PDF.
- **Actual Implemented Functionality:**
  - `localStorage` persistence (`zaftys_tool_trip_profit_v1`), `?revenue=&distance=&diesel=&toll=&emi=&batta=` hydration, `%` <-> `₹` commission conversion, and PDF summary all work client-side.
  - **CRITICAL / HIGH MICROSCOPIC FINDINGS (P0 — Lead 7.7 Verified Across Both `TripProfitCalculator.tsx` and `calculators.ts`):**
    1. **P0 Silent Auto-Scaling Trap in Round-Trip Mode (`TripProfitCalculator.tsx:136-146` vs Unchanged Input Boxes `440-540`):**
       - In `TripProfitCalculator.tsx:137-143`, toggling `Round-Trip (Headhaul + Return)` computes `returnScale = 1 + returnDistanceKm / distanceKm` (`2.0×` when `750 km + 750 km`) and **silently multiplies `diesel`, `toll`, and `batta` by `2.0×` behind the scenes** (`₹21,500` -> `₹43,000`, `₹3,400` -> `₹6,800`, `₹3,000` -> `₹6,000`) **while the visible input boxes still say `21,500`, `3,400`, and `3,000` with ZERO label stating they are "Headhaul-Only (auto-scaled 2.0×)"**!
       - **Two Disastrous Consequences:**
         - (a) **Double-Counting Disaster:** Any fleet owner who selects `Round-Trip` first and types their actual round-trip diesel (`₹43,000`), FASTag statement (`₹6,800`), and driver round-trip batta (`₹6,000`) into those unlabeled boxes gets charged **`₹86,000` diesel + `₹13,600` toll + `₹12,000` batta (`2×` double-counted!)**, fabricating a massive `-₹31,900` loss!
         - (b) **Inaccurate Proportional Assumption:** Real return legs rarely have identical diesel/toll/batta per km: an **empty return** (`returnRevenue = ₹0`) burns ~25–30% less diesel per km (`~4.8 km/L` vs `3.5 km/L` loaded), while a **loaded return** also incurs return loading/unloading hamali (`loadingMisc` at `line 161` is **NOT** scaled at all — `1.0×`!) and different corridor tolls! Meanwhile, in `calculateTripProfit` (`calculators.ts:1289-1325`), the pure function itself lacks explicit `returnDieselInr`, `returnTollInr`, `returnBattaInr`, `returnLoadingMiscInr` parameters!
    2. **P0 Monthly P&L & Fixed-EMI Cycle Double-Mismatch When Toggling Round-Trip (`TripProfitCalculator.tsx:145, 623-650`):**
       - In `One-Way` mode (`750 km`, ~3 days): `emiFixed = ₹12,500`, `tripsPerMonth = 6` -> Monthly fixed EMI = `6 × ₹12,500 = ₹75,000/month`, total monthly distance = `4,500 km`.
       - When toggling `Round-Trip` (`750 + 750 = 1,500 km`, ~6 days): `effectiveEmi` stays `₹12,500` (so per-km fixed EMI drops in half from `₹16.67/km` to `₹8.33/km`!) **WHILE `tripsPerMonth` ALSO STAYS `6`** (`6 round-trips = 12 legs = 9,000 km/month`), inflating `Monthly Profit` by assuming a truck suddenly completes **twice as many kilometres per month (`9,000 km` vs `4,500 km`) with the exact same `₹75,000` monthly EMI**!
    3. **P1 Lead 7.7 Confirmed — Operating Profit (Contribution / EBITDA) Conflated With Debt-Service Cash Flow (EMI) & Omitted Depreciation / Tyre-Maint Per-Km Reserve:**
       - `Prorated EMI + Ins + Maint (₹)` mixes **loan principal repayment** (financing cash flow), **loan interest**, **fixed standing costs** (insurance, national permit, fitness, GPS, fixed driver salary), and **variable per-km wear** (tyres, oil, mechanical maintenance `~₹3.5–6.0/km`).
       - A fleet owner with a **paid-off (zero-EMI) truck** enters `0` (or only insurance `₹1,500`), completely omitting **vehicle replacement depreciation** and **tyre/maintenance reserve**, overstating true economic profit by `₹6,000–₹10,000/trip`! Separating **(1) Trip Operating Contribution (before Fixed/EMI)**, **(2) Net Operating Profit (after Fixed Standing & Tyre/Maint Reserve)**, and **(3) Net Cash Surplus After Loan EMI** solves Lead 7.7 cleanly.
    4. **P1 Tool 05 -> Tool 08 Handoff Ignores `emptyReturnBuffer` & `loadingMisc` Left at `₹1,800` (`TripProfitCalculator.tsx:97-134`):**
       - When arriving from Tool 05 (`?revenue=51761&distance=750&diesel=19833&toll=3375&emi=13800&batta=3500`), `useEffect` updates those 6 fields **while leaving stale `loadingMisc = ₹1,800`, `commissionVal = ₹3,500`, and `detentionCost = ₹1,500` from `INITIAL_TRIP_PROFIT_STATE` (or previous `localStorage`!)** AND dropping Tool 05's `₹6,076` `emptyReturnBuffer`! As a result, Tool 08's profit number **never matches** Tool 05's margin!
    5. **P2 Zero-Headhaul-Distance Bug (`TripProfitCalculator.tsx:137`):**
       - When `distanceKm = 0` and `includeReturn = true` (`returnDistanceKm = 750`), `returnScale = 1`, failing to add any return toll/batta/direct-diesel.
    6. **P2 Missing `aria-pressed` on Mode & Diesel Toggles (`321-342, 488-509`) & Persistent Query Params Overwriting Reloads (`97-134`).**

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | `One-Way Trip` vs `Round-Trip (Headhaul + Return)` Toggle | **Broken / Deceptive UX (P0)** | `TripProfitCalculator.tsx:136-146, 320-343, 456-479` | Silently multiplies `diesel`, `toll`, `batta` by `1 + returnDist/headhaulDist` without updating visible input labels/values or allowing independent return-leg expenses, while leaving `emiFixed` at 1-way cycle cost and `tripsPerMonth` at `6`! |
| 2 | `Direct ₹` vs `Calc from KMPL` Diesel Toggle | **Partially implemented** | `TripProfitCalculator.tsx:138-141, 482-538` | In `kmpl` mode, uses identical loaded `kmpl` (`3.5 km/L`) even when `returnRevenue === 0` (empty return truck). |
| 3 | Broker Commission `₹` <-> `%` Bi-Directional Converter | **Fully implemented** | `TripProfitCalculator.tsx:147-150, 560-615` | Cleanly converts existing rupee amount to `%` of revenue and vice versa; note `aria-pressed` IS present here (`573, 591` — good!), though `revenue = 0` defaults `%` to `6%`. |
| 4 | Deep-Link Handoff Receiver from Tool 05 | **Broken Financial Alignment (P1)** | `TripProfitCalculator.tsx:97-134` | Retains stale `loadingMisc (1800)`, `commissionVal (3500)`, `detentionCost (1500)` on top of Tool 05's costs while missing Tool 05's `emptyReturnBuffer`, making the two tools disagree immediately! |
| 5 | Expense Share Stacked Bar & Legend | **Partially implemented** | `TripProfitCalculator.tsx:214-220, 725-755` | Uses `barDenom = Math.max(revBase, result.totalExpense)` for bar widths (preventing `>100%` overflow on loss-making trips), while legend percentages divide by `revBase` (so on a loss-making trip, legend percentages sum to `>100%`, e.g., `135%`, while the bar looks `100%` full without a loss indicator segment). |
| 6 | Annual Broker Commission Leakage Callout | **Fully implemented** | `calculators.ts:1336-1341`, `TripProfitCalculator.tsx:758-776` | Properly handles both profitable (`profitWithoutCommission > 0`) and loss-making (`profitWithoutCommission <= 0`) trips without negative-percentage nonsense! |
| 7 | P&L PDF Export (`downloadToolSummaryPdf`) | **Partially implemented** | `TripProfitCalculator.tsx:348-396` | Does not distinguish headhaul vs return-leg expenses in Round-Trip mode, nor Operating Profit vs Cash Profit After EMI. |

---

## C. Input-Field Audit (All 16 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Formula / Output Usage & Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Trip Mode (`One-Way` / `Round-Trip`) | `includeReturn` | `321–342` 2 `<button>` | `boolean` | `false` | — | Boolean | Missing `aria-pressed`; triggers hidden `returnScale` multiplier on Diesel/Toll/Batta! |
| 2 | Headhaul Revenue (₹) | `revenue` | `439` `<ToolNumberInput>` | `number` | `58000` | `₹` | `min={0}` | Added to `totalRevenue`. |
| 3 | Headhaul Distance (km) | `distanceKm` | `450` `<ToolNumberInput>` | `number` | `750` | `km` | `min={0}` | Denominator in `returnScale = 1 + returnDist/distanceKm`! **Bug:** `0` breaks `returnScale` and `breakevenPerKm`. |
| 4 | Return Load Revenue (₹) *(Round-Trip)* | `returnRevenue` | `463` `<ToolNumberInput>` | `number` | `42000` | `₹` | `min={0}` | `0` represents an empty deadhead return, yet `kmpl` & `batta` still charge full loaded rates. |
| 5 | Return Distance (km) *(Round-Trip)* | `returnDistanceKm` | `474` `<ToolNumberInput>` | `number` | `750` | `km` | `min={0}` | Drives `returnScale` and `totalDistanceKm`. |
| 6 | Diesel Mode (`Direct ₹` / `Calc from KMPL`) | `dieselMode` | `488–508` 2 `<button>` | enum | `"direct"` | — | `"direct" \| "kmpl"` | Missing `aria-pressed`. Switching modes does not sync `diesel` (`₹21,500`) with `(750/3.5)*95.2 = ₹20,400`, causing a sudden `₹1,100` profit jump on toggle! |
| 7 | Direct Diesel Spend | `diesel` | `512` `<ToolNumberInput aria-label>` | `number` | `21500` | `₹` | `min={0}` | **P0 UX Trap:** Multiplied by `returnScale` in Round-Trip mode without telling the user! |
| 8–9 | Diesel ₹/L & Mileage (km/L) | `dieselPrice`, `kmpl` | `524, 534` `<ToolNumberInput>` | `number` | `95.2`, `3.5` | `₹/L`, `km/L` | `min={0}`, `min={0.1}` | `(totalDistForFuel / kmpl) * dieselPrice`. |
| 10 | FASTag Toll (₹) | `toll` | `544` `<ToolNumberInput>` | `number` | `3400` | `₹` | `min={0}` | **P0 UX Trap:** Silently multiplied by `returnScale` in Round-Trip mode! |
| 11 | Driver Batta & Food (₹) | `batta` | `549` `<ToolNumberInput>` | `number` | `3000` | `₹` | `min={0}` | **P0 UX Trap:** Silently multiplied by `returnScale` in Round-Trip mode! |
| 12 | Loading / RTO / Misc (₹) | `loadingMisc` | `555` `<ToolNumberInput>` | `number` | `1800` | `₹` | `min={0}` | **Inconsistent:** NOT multiplied by `returnScale` even when `returnRevenue > 0`! |
| 13 | Broker Commission + `₹` / `%` | `commissionVal`, `commMode` | `565` `<ToolNumberInput>`, `572–614` 2 `<button>` | `number`, enum | `3500`, `"inr"` | `₹` or `%` | `min={0}`, `max={100}` in `%` | Headhaul broker cut. |
| 14 | Return Broker Comm. *(Round-Trip)* | `returnCommission` | `624` `<ToolNumberInput>` | `number` | `2500` | `₹` or `%` | `min={0}`, `max={100}` in `%` | Return load broker cut. |
| 15 | Detention / Delay Cost (₹) | `detentionCost` | `635 / 665` `<ToolNumberInput>` | `number` | `1500` | `₹` | `min={0}` | Direct deduction from trip profit. |
| 16 | Prorated EMI + Ins + Maint (₹) | `emiFixed` | `645 / 675` `<ToolNumberInput>` | `number` | `12500` | `₹` | `min={0}` | **Lead 7.7:** Conflates financing EMI with operating fixed/tyre costs; stays at 1-way `₹12,500` when switched to 2-leg Round-Trip! |
| 17 | Trips / Month (P&L) | `tripsPerMonth` | `655 / 685` `<ToolNumberInput integer>` | `integer` | `6` | trips/mo | `min={1}`, `max={30}` | **P0 Trap:** Stays `6` whether `trips` means 6 one-way legs (`4,500 km`) or 6 full round-trips (`9,000 km`)! |

---

## D. Mathematical & Calculation Audit (Lead 7.7 Independently Verified)

### 1. Exact Source Formulas (`TripProfitCalculator.tsx:136-150` + `calculators.ts:1306-1356`)
- $s_{\text{ret}} = (\text{includeReturn} \land d_1 > 0) ? \left(1 + \frac{d_2}{d_1}\right) : 1$
- $C_{\text{diesel}} = \begin{cases} \frac{d_1 + (\text{includeReturn} ? d_2 : 0)}{\text{kmpl}} \cdot P_{\text{diesel}} & \text{dieselMode} = \text{"kmpl"} \\ C_{\text{diesel,input}} \cdot s_{\text{ret}} & \text{dieselMode} = \text{"direct"} \end{cases}$
- $C_{\text{toll}} = C_{\text{toll,input}} \cdot s_{\text{ret}}, \qquad C_{\text{batta}} = C_{\text{batta,input}} \cdot s_{\text{ret}}$
- $R_{\text{tot}} = R_1 + (\text{includeReturn} ? R_2 : 0), \qquad D_{\text{tot}} = d_1 + (\text{includeReturn} ? d_2 : 0)$
- $C_{\text{tot}} = C_{\text{diesel}} + C_{\text{toll}} + C_{\text{batta}} + C_{\text{loading}} + C_{\text{comm,tot}} + C_{\text{detention}} + C_{\text{emi}}$
- $\Pi_{\text{net}} = R_{\text{tot}} - C_{\text{tot}}, \qquad M\% = \frac{\Pi_{\text{net}}}{R_{\text{tot}}} \times 100$
- $\text{Breakeven ₹/km} = \frac{C_{\text{tot}}}{D_{\text{tot}}}, \qquad \Pi_{\text{month}} = \Pi_{\text{net}} \times N_{\text{trips/mo}}, \qquad L_{\text{broker,yr}} = C_{\text{comm,tot}} \times N_{\text{trips/mo}} \times 12$

### 2. Worked Verification Examples

#### Example 1 — Default One-Way (`₹58,000` rev, `750 km`, `₹21,500` diesel, `₹3,400` toll, `₹3,000` batta, `₹1,800` misc, `₹3,500` comm, `₹1,500` detention, `₹12,500` EMI, `6` trips/mo):
- $C_{\text{tot}} = 21,500 + 3,400 + 3,000 + 1,800 + 3,500 + 1,500 + 12,500 = ₹47,200$.
- $\Pi_{\text{net}} = 58,000 - 47,200 = ₹10,800$ (`18.62%` -> `18.6%`, `Healthy Margin`).
- $\text{Breakeven} = 47,200 / 750 = ₹62.93/\text{km}$ (`₹62.9/km`) vs Earned $58,000 / 750 = ₹77.33/\text{km}$ (`₹77.3/km`).
- $\Pi_{\text{no-comm}} = 10,800 + 3,500 = ₹14,300 \implies \text{Commission Share} = 3,500 / 14,300 = 24.48\%$ (`24.5%`).
- Monthly Profit = $10,800 \times 6 = ₹64,800/\text{mo}$; Annual Broker Leakage = $3,500 \times 6 \times 12 = ₹2,52,000/\text{yr}$. (**100% Arithmetic Match!**)

#### Example 2 — Default Round-Trip Toggle Trap (`includeReturn = true`, `returnRevenue = ₹42,000`, `returnDistance = 750 km`, `returnComm = ₹2,500`):
- What happens silently: `returnScale = 2.0` -> `effectiveDiesel = ₹43,000`, `effectiveToll = ₹6,800`, `effectiveBatta = ₹6,000`, `loadingMisc = ₹1,800` (`1×`), `effectiveEmi = ₹12,500` (`1×`!).
- $R_{\text{tot}} = ₹1,00,000$, $C_{\text{tot}} = 43,000 + 6,800 + 6,000 + 1,800 + 6,000 + 1,500 + 12,500 = ₹77,600 \implies \Pi_{\text{net}} = ₹22,400$.
- **Monthly Trap:** Multiplies `₹22,400 × 6 trips/month = ₹1,34,400/month` (implicitly claiming the truck now runs `6 × 1,500 = 9,000 km/month` while paying only `6 × ₹12,500 = ₹75,000` EMI — i.e., **1-way EMI per 2-way round trip**!). If a 32ft MXL takes 6 days per 1,500 km round trip (`4.3` round trips/month at `₹75,000` total monthly EMI = `₹17,440` EMI per round trip), `Monthly Profit` is overstated by **`+₹59,000/month (+78%)`**!
- **Double-Entry Trap:** If the user types actual round-trip diesel `43000` into `Diesel Spend Input`, `effectiveDiesel` becomes **`₹86,000`**, crashing profit to **`-₹20,600` (`Loss-Making Trip`)**!

---

## E. Business Logic Audit (Lead 7.7 Deep Analysis)

1. **Explicit Return-Leg Expense Controls vs Hidden `returnScale`:**
   - Replace the hidden `returnScale` multiplier with **explicit, pre-filled, editable Return-Leg Expense inputs** (`Return Diesel`, `Return Toll`, `Return Batta / Loading`) that auto-initialize sensibly from headhaul (with an `"Empty Deadhead Return (~25% lighter fuel burn, ₹0 return revenue/comm)"` 1-click preset!). Then both the user and `calculateTripProfit` see the exact truth with zero double-counting risk!
2. **Separating Operating Profit vs Cash Surplus After Loan EMI (Lead 7.7):**
   - Split fixed/capital inputs cleanly into:
     1. **Tyre, Maintenance & Standing Reserve (₹/trip or prorated from ₹/month)** -> deducted to compute **Operating Trip Profit**.
     2. **Loan EMI Allocation (₹/trip, optional — `₹0` if paid-off truck)** -> deducted to compute **Net Cash Profit After EMI**.
   - Display **both** metrics side-by-side (`Operating Profit` and `Cash Surplus After EMI`) so financed and paid-off truck owners both get accurate P&L economics.
3. **Monthly Fixed-Cost Consistency:**
   - Label `Trips / Month` dynamically as **`One-Way Trips / Month`** vs **`Round-Trips / Month`** (warning if `totalDistanceKm * tripsPerMonth > 12,000 km/month` for single-driver operations!).

---

## F. Regulatory Audit

- **N/A (Internal Management Accounting Tool)** — PDF footnote (`line 392`) properly notes exclusion of GST, Section 194C TDS (0% on <=10 trucks with PAN declaration under Income Tax Act Sec 194C(6)), and income tax depreciation.

---

## G. Output, H. UI/UX, I. Interaction & J. Edge-Case Summary

| Edge Case / Issue | Location | Observed Behaviour | Required Fix | Severity |
|---|---|---|---|---|
| Round-Trip mode + user enters total round-trip diesel/toll | `TripProfitCalculator.tsx:137-143` | Silently multiplies by `2.0×` again (`₹43k -> ₹86k` diesel!) | Expose explicit editable Return-Leg Diesel/Toll/Batta fields (no hidden `returnScale`!) | **P0** |
| Round-Trip mode + `emiFixed` & `tripsPerMonth` | `TripProfitCalculator.tsx:145, 650` | Keeps 1-way `₹12,500` EMI on 2-leg trip AND keeps `6` trips/mo (`9,000 km/mo`) | Label `Round-Trips / Month`, warn `>10,000 km/mo`, and offer `Monthly EMI ÷ Trips/Mo` auto-proration | **P0** |
| Lead 7.7 Operating Profit vs Cash After EMI | `TripProfitCalculator.tsx:645`, `calculators.ts:1324` | Conflates loan principal EMI with operating maintenance/standing costs | Separate `Standing + Tyre/Maint` (Operating Profit) from `Loan EMI` (Cash Profit After EMI) | **P1** |
| Handoff from Tool 05 (`?revenue=51761&...`) | `TripProfitCalculator.tsx:97-134` | Leaves stale `loadingMisc=1800, comm=3500, detention=1500` + drops `emptyReturnBuffer` | Zero unpassed optional fees (`comm=0, detention=0, loadingMisc=0`) and map `?other=` on Tool 05 handoff | **P1** |
| `distanceKm = 0` in Round-Trip mode | `TripProfitCalculator.tsx:137` | `returnScale` becomes `1` (drops return expenses) | Eliminated once explicit return expense inputs replace `returnScale` | P2 |
| Toggle `Direct ₹` (`21,500`) <-> `Calc from KMPL` (`20,400`) | `TripProfitCalculator.tsx:488` | Profit jumps `₹1,100` without explanation; buttons lack `aria-pressed` | Sync or show computed litres/cost caption + add `aria-pressed` | P2 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `TP-T1` | **P0** | `src/lib/tools/calculators.ts` | `calculateTripProfit` (`1289–1380`) | Add explicit optional `returnDieselInr`, `returnTollInr`, `returnBattaMiscInr`, and split `standingMaintInr` vs `loanEmiInr` (backwards-compatible with `emiFixedInr`); return both `operatingProfit` (`before Loan EMI`) and `netCashProfit` (`after Loan EMI`), plus `highMonthlyKmWarning: totalDistanceKm * tripsPerMonth > 11000`. | Unit tests verify: (1) headhaul + explicit return leg sums exact headhaul + return costs with zero hidden multiplier; (2) `operatingProfit` vs `netCashProfit` differ by exact `loanEmiInr`. |
| `TP-T2` | **P0** | `src/pages/resources/TripProfitCalculator.tsx` | State (`12–52`), `returnScale` removal (`136–146`), Return Inputs (`456–660`) | Remove hidden `returnScale` multiplication; add explicit `Return Diesel`, `Return Toll`, and `Return Batta/Loading` fields inside Round-Trip panel (with `"Empty Deadhead Return"` 1-click button setting `returnRevenue=0` & `~75%` empty diesel burn); rename `Trips / Month` dynamically to `Round-Trips / Month` when `includeReturn === true` and separate `Standing + Tyre/Maint (₹)` from `Loan EMI (₹)`. | Entering `₹21,500` headhaul + `₹16,000` empty return diesel computes exact `₹37,500` diesel (never `2×`); UI & PDF show Operating Profit and Cash Surplus After EMI. |
| `TP-T3` | **P1** | `src/pages/resources/TripProfitCalculator.tsx` | `useEffect` (`97–134`), Toggles (`321, 488`), PDF (`348`) | When hydrating from Tool 05 (`qRev !== null`), accept `qOther = searchParams.get("other")` (mapping to `loadingMisc`), zero stale `commissionVal=0` and `detentionCost=0`, and clear `searchParams` (`replace: true`); add `aria-pressed` to Trip Mode and Diesel Mode buttons. | Clicking Tool 05 -> Tool 08 handoff reproduces Tool 05's exact `10.0%` (`₹5,176`) profit with zero stale deductions. |
