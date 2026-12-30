# Tool 16 Audit: Detention, Layover & TONU Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Detention, Layover & TONU (`Detention, Layover & TONU Calculator`)
- **Public URL:** `https://zaftys.com/free-tools/detention-layover-calculator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:115-124` (`slug: "detention-layover-calculator"`, `category: "Calculators"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/tools/DetentionLayoverCalculator.tsx` (lines `1–447`)
  - Calculation Engine: `src/lib/tools/dispatch-calculators.ts` (`calculateDetentionEvent`, lines `195–265`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "amber"`)
- **Current Purpose:** Calculate billable pickup and delivery detention charges (with free time, grace period, 5 increment-rounding rules, and per-stop max cap), layover days, and Truck Ordered Not Used (`TONU`) claims, paired with a 3-point claim-evidence audit (`Signed In/Out BOL`, `Gate Receipt / ELD Log`, `Pre-Expiry Broker Notice`) and PDF claim packet summary.
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (5 Concrete Defects):**
  1. **P2 Blank Stop Timestamps Trigger False `"Release Time Is Earlier Than Arrival"` Error (`DetentionLayoverCalculator.tsx:106-107`, `dispatch-calculators.ts:220`):**
     - In real trucking, 90%+ of detention claims occur at **either** Pickup **or** Delivery (rarely both on the same load!).
     - There is **no checkbox to enable/disable Pickup vs Delivery Stop**, and if a dispatcher clears `Delivery Start` / `Delivery End` (`""`) because delivery had no delay, `calculateDetentionEvent` returns `valid: false` (`Number.isNaN(startMs)`), causing line `107` to display the **false warning**: `"Delivery release time is earlier than delivery arrival/start time."`!
  2. **P2 Typo Placeholder `", "` in Exported PDF Subtitle When `loadRef` or `facilityName` Is Blank (`line 125`):**
     - Line `125`: ``subtitle: `Load: ${state.loadRef || ", "} · Facility: ${state.facilityName || ", "} ...` ``!
     - If a user clears `Load / Ref #` or `Facility Name`, the PDF header prints **`Load: ,  · Facility: , `** (a stray comma-space typo instead of `"N/A"` or `"-"`).
  3. **P2 Two Stops Share One `Facility Name` & Identical Terms, Plus `layoverDays` Rejects `0.5` Half-Days (`lines 39-51, 226, 346`):**
     - Pickup and Delivery are two different facilities (Shipper vs Receiver), yet only a single `Facility Name` box exists; `layoverDays` forces `integer` (`min={0}`), preventing common `1.5`-day layover claims; line `118` hardcodes singular `"day"` (`Layover (2 day)`).
  4. **P2 Missing Appointment Time vs Actual Arrival Time Distinction (Late Arrival Forfeiture Rule):**
     - Guide Section 1 (`line 173`) notes *"2 hours (120 minutes) of free time from the scheduled appointment (assuming on-time arrival)"*. In real US/CA brokerage contracts, if a driver arrives **early** (say `07:00` for an `08:00` appointment), free time starts at **`08:00` (Appointment Time)**, NOT `07:00`; if the driver arrives **late** (`08:15` for an `08:00` appointment), detention eligibility is either forfeited or starts from actual `Check-In Time`! Having a single `Arrival / Appointment Start` timestamp forces dispatchers to compute `max(Appointment, Actual Arrival)` in their heads and offers no late-arrival risk check.
  5. **P2 No `readSharedDispatchLoad()` Integration (`dispatch-calculators.ts:37`):**
     - Tools 15, 18, 20, and 24 share `SHARED_DISPATCH_LOAD_KEY`, yet Tool 16 neither reads `loadId` from the shared dispatch draft nor pushes the calculated detention accessorial amount back into the Rate Con / Invoice checklist!

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | DST-Immune Wall-Clock Timestamp Parser (`parseWallClockMs`) | **Fully implemented** | `dispatch-calculators.ts:204-217` | Parses `YYYY-MM-DDTHH:MM` via `Date.UTC(...)`, eliminating browser Daylight-Saving-Time shifts! |
| 2 | Free Time + Cliff Grace Period + 5 Rounding Rules + Per-Stop Max Cap | **Fully implemented** | `dispatch-calculators.ts:229-256`, `DetentionLayoverCalculator.tsx:235-282` | Accurately implements standard cliff grace (`elapsed > free + grace ? elapsed - free : 0`) and `exact`, `up_15`, `up_30`, `up_60`, `down_60` rules. *(Note: some shipper contracts deduct `free + grace` instead of cliff grace — optional toggle opportunity.)* |
| 3 | Dual Pickup & Delivery Stop Calculators | **Partially implemented** | `DetentionLayoverCalculator.tsx:84-101, 284-337` | No per-stop enable toggle; blank timestamps trigger false `"release earlier than arrival"` warning. |
| 4 | Layover + TONU + Double-Claim Conflict Detector | **Fully implemented** | `DetentionLayoverCalculator.tsx:102-110, 339-382` | Smart business rule at `line 108`: warns when `TONU` is checked alongside detention/layover! |
| 5 | 3-Point Detention Evidence Checklist | **Fully implemented** | `DetentionLayoverCalculator.tsx:111-113, 384-411` | Prompts for `Signed In/Out BOL`, `Gate Receipt / ELD Log`, and `Pre-Expiry Broker Notice`. |
| 6 | Claim Packet PDF (`downloadToolSummaryPdf`) | **Partially implemented** | `DetentionLayoverCalculator.tsx:122-151` | Contains `", "` fallback typo at `line 125` and Lead 7.4 symbol-only currency behavior. |

---

## C. Input-Field Audit (All 17 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Currency | `currency` | `GlobalToolShell.tsx:113` | `GlobalCurrency` | `"USD"` | `$` | 5 currencies | Symbol-only swap. |
| 2 | Load / Ref # | `loadRef` | `219` `<Input>` inside `<label>` | `string` | `"LD-2026-8841"` | — | None | Empty string prints `", "` in PDF subtitle (`125`) and unsanitized in PDF `filename` (`123`)! |
| 3 | Facility Name | `facilityName` | `227` `<Input>` inside `<label>` | `string` | `"Sample Distribution Center"` | — | None | Single facility name for 2 stops; empty prints `", "` in PDF subtitle. |
| 4 | Free Time (min) | `freeMinutes` | `235` `<ToolNumberInput integer>` | `integer` | `120` | min | `min={0}` | Shared across both stops. |
| 5 | Hourly Rate (`/hr`) | `hourlyRate` | `245` `<ToolNumberInput>` | `number` | `75` | `sym/hr` | `min={0}` | Shared across both stops. |
| 6 | Grace Period (min) | `graceMinutes` | `257` `<ToolNumberInput integer>` | `integer` | `15` | min | `min={0}` | Cliff grace trigger (`free + grace`). |
| 7 | Billing Increment Rule | `rounding` | `267` `<select>` inside `<label>` | `BillingRounding` | `"up_30"` | — | 5 rules | Clean. |
| 8 | Max Cap per Stop | `maxCap` | `282` `<ToolNumberInput>` | `number` | `0` | `sym` | `min={0}` (`0 = none`) | Clean (`state.maxCap \|\| undefined`). |
| 9–10 | Pickup Start & Release | `pickupStart`, `pickupEnd` | `294, 303` `<Input type="datetime-local">` | `string` | `08:00` -> `11:45` (`225m`) | local time | `end >= start` | Clearing input triggers misleading chronologically-reversed error. |
| 11–12 | Delivery Start & Release | `deliveryStart`, `deliveryEnd` | `320, 329` `<Input type="datetime-local">` | `string` | `14:00` -> `16:30` (`150m`) | local time | `end >= start` | Same blank-input false error. |
| 13–14 | Layover Days & Rate | `layoverDays`, `layoverRate` | `344, 354` `<ToolNumberInput>` | `integer`, `number` | `0`, `250` | days, `sym/day` | `min={0}` (`integer` on days) | Blocks `0.5` / `1.5` layover days. |
| 15–16 | Claim TONU & TONU Amount | `includeTonu`, `tonuAmount` | `364, 373` `<input type="checkbox">`, `<ToolNumberInput>` | `boolean`, `number` | `false`, `200` | `sym` | `min={0}`, disabled when `!includeTonu` | Clean. |
| 17–19 | 3 Evidence Checkboxes | `hasSignedInOut`, `hasGateReceipt`, `hasCheckCallLog` | `387, 395, 403` `<input type="checkbox">` | `boolean` | `false, true, true` | — | Boolean | Defaults `hasSignedInOut = false` intentionally to demonstrate warning banner. |

---

## D. Mathematical & Calculation Audit

- **Formulas (`dispatch-calculators.ts:229-256`):**
  - $\Delta t_{\text{min}} = \text{round}((t_{\text{end,UTC}} - t_{\text{start,UTC}}) / 60000)$
  - $t_{\text{raw}} = \Delta t_{\text{min}} > (t_{\text{free}} + t_{\text{grace}}) ? (\Delta t_{\text{min}} - t_{\text{free}}) : 0$
  - $t_{\text{bill}} = \begin{cases} \lceil t_{\text{raw}}/k \rceil \cdot k & k \in \{15, 30, 60\} \text{ (`up\_k`)} \\ \lfloor t_{\text{raw}}/60 \rfloor \cdot 60 & \text{`down\_60`} \\ t_{\text{raw}} & \text{`exact`} \end{cases}$
  - $C_{\text{stop}} = \min\!\big(\text{cap} > 0 ? \text{cap} : \infty,\; (t_{\text{bill}}/60) \cdot R_{\text{hr}}\big)$
- **Independently Verified Default Example:**
  - **Pickup:** `08:00` -> `11:45` = `225 min`. Since $225 > 120 + 15 = 135$, $t_{\text{raw}} = 225 - 120 = 105\text{ min}$. Under `up_30`: $\lceil 105 / 30 \rceil \times 30 = 4 \times 30 = 120\text{ min} = 2.00\text{ hrs} \times \$75 = \mathbf{\$150.00}$.
  - **Delivery:** `14:00` -> `16:30` = `150 min`. Since $150 > 135$, $t_{\text{raw}} = 150 - 120 = 30\text{ min}$. Under `up_30`: $\lceil 30 / 30 \rceil \times 30 = 30\text{ min} = 0.50\text{ hrs} \times \$75 = \mathbf{\$37.50}$.
  - **Grace Boundary Test (`14:00` -> `16:15` = `135 min`):** $135 > 135$ is `false` -> **`$0.00`**; at `16:16` (`136 min` > `135`): $t_{\text{raw}} = 136 - 120 = 16\text{ min} \implies 30\text{ min billed} = \mathbf{\$37.50}$.
  - **Total Claim:** $\$150.00 + \$37.50 + \$0 + \$0 = \mathbf{\$187.50}$. (**100% Exact!**)

---

## E. Business Logic, G. Output, H. UI/UX & J. Edge-Case Summary

| Edge Case / Defect | Location | Observed Result | Severity |
|---|---|---|---|
| Clear Delivery (or Pickup) timestamps when only 1 stop had detention | `DetentionLayoverCalculator.tsx:106–107` | Displays false warning `"Delivery release time is earlier than delivery arrival/start time"` | P2 |
| Empty `loadRef` or `facilityName` in PDF | `lines 123, 125` | PDF subtitle prints **`Load: ,  · Facility: , `**; `loadRef` with `/` not sanitized in filename | P2 |
| `layoverDays = 1.5` | `line 346` | Blocked by `integer` prop; `summaryText` (`118`) prints `"2 day"` typo | P3 |
| Early arrival (`07:00` for `08:00` appt) | `lines 294, 320` | No separate `Scheduled Appointment` vs `Actual Check-In` field | P2 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `DET-T1` | **P2** | `src/lib/tools/dispatch-calculators.ts` & `DetentionLayoverCalculator.tsx` | `calculateDetentionEvent` (`195`), Stop toggles (`284–337`), PDF (`122–126`) | Add `includePickup: boolean` (default `true`) and `includeDelivery: boolean` (default `true`) checkboxes on each stop card + distinguish `empty` vs `endMs < startMs` in `calculateDetentionEvent` (`reason: "empty" \| "reversed" \| null`); fix PDF line `125` `", "` typo to `"-"` and sanitize `loadRef` in filename (`replace(/[^A-Za-z0-9_-]/g, "-")`); allow `0.5`-step `layoverDays` and pluralize `day(s)` at line `118`. | Unchecking Delivery Stop or clearing its times produces `$0` delivery charge with zero false reversed-time warning; empty `loadRef` prints `Load: -` in PDF. |
| `DET-T2` | **P3** | `src/pages/tools/DetentionLayoverCalculator.tsx` | Appointment vs Arrival & Shared Draft (`80, 290`) | Add optional `Scheduled Appointment` time per stop (computing `effectiveStart = max(appointment, arrival)` and warning if `arrival > appointment` late arrival risks detention forfeiture) and hydrate `loadRef` from `readSharedDispatchLoad()` if available. | Arriving `08:15` for `08:00` appointment displays late-arrival contract warning; arriving `07:15` starts free-time clock at `08:00`. |
