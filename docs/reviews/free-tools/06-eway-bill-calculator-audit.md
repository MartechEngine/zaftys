# Tool 06 Audit: e-Way Bill Validity Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** e-Way Bill Validity Calculator (Normal & ODC) (`GST e-Way Bill Validity Calculator (Normal 200 km vs ODC 20 km)`)
- **Public URL:** `https://zaftys.com/free-tools/eway-bill-validity-calculator`
- **Catalog Entry:** `src/lib/free-tools-catalog.ts:65-74` (`slug: "eway-bill-validity-calculator"`, `category: "Documents & GST"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/resources/EwayBillValidityCalculator.tsx` (lines `1–501`)
  - Calculation Engine: `src/lib/tools/calculators.ts` (`calculateEwayBillValidity`, lines `988–1063`)
  - Timezone Helper Engine: `src/lib/tools/ist-date.ts` (`getIstDateIso`, `getIstTimeHm`, `parseIstDateTime`, `formatIstDateTime`, lines `1–67`)
  - Shared Dependencies: `ToolPageLayout.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "teal"`)
- **Current Purpose:** Calculate exact Indian GST e-Way Bill legal validity days, `11:59 PM IST` expiry timestamp, `±8-hour` Part-B extension window, transit/detention delay risk, calendar reminders (`.ics` & Google Calendar), and pre-fill expiry handoff to Tool 01 (`LR / Bilty Maker`).
- **Advertised Functionality:**
  - CGST Rule 138(10) `200 km/day` (Normal Cargo) vs `20 km/day` (ODC / Ship Leg), browser-timezone-independent IST (`UTC+05:30`) clock, live 60-second status ticker (`Active`, `Extension Window Open`, `Expired (8h Grace)`, `Expired`), transit-hour stress bar, Google Calendar / `.ics` alarm download, PDF brief, and LR/Bilty deep-link.
- **Actual Implemented Functionality:**
  - Timezone-independent `+05:30` parsing (`ist-date.ts:39-48`), Rule 138(10) midnight counting, 60s status refresh, `.ics` + Google Calendar links, and `?cargoType=&distance=` receiver from Tool 07 (`OdcPermitMatcher`) all operate cleanly (`zaftys_tool_eway_v1`).
  - **MICROSCOPIC DEFECTS DISCOVERED (Lead 7.5 Verified + 6 Code Issues):**
    1. **P1 Uncaught `RangeError: Invalid time value` Render Crash on Malformed/Partial Date (`EwayBillValidityCalculator.tsx:110-120`, `ist-date.ts:47`):**
       - `googleCalUrl` (`useMemo` at line `110`) calls `start.toISOString()` **during render** with no `Number.isNaN(start.getTime())` guard! If `generatedDate` or `generatedTime` briefly holds a partial/out-of-range desktop date entry (e.g. year `0000` or corrupted `localStorage`), `d.toISOString()` throws an uncaught `RangeError` crashing the entire React app!
    2. **P2 Dead / Unwired Return Flags (`exceedsNicDistanceCap` & `exceeds360DayCap` at `calculators.ts:998, 1002, 1058-1059`):**
       - `calculateEwayBillValidity` computes `exceedsNicDistanceCap` and `exceeds360DayCap`, **and `EwayBillValidityCalculator.tsx` never reads either property!**
       - Worse: `ToolNumberInput` clamps `max={4000}` (`line 346`), so `validityDays` can never exceed `4000 / 20 = 200 days` — making `exceeds360DayCap` (`validityDays > 360`) **100% unreachable dead code**!
    3. **P2 Missing Post-1-Jan-2025 GSTN 180-Day Source Document Check & Hard 360-Day Extension Ceiling Date:**
       - Under **GSTN Advisory dated 5 November 2024 (effective 1 January 2025)**, (a) e-Way Bills cannot be generated on source invoices/documents older than **180 days**, and (b) cumulative validity extensions are hard-capped at **360 days** from original generation (`genDate + 360 days`). The UI mentions this in a caption (`line 352`) instead of computing the exact `360-Day Max Extension Date` and optionally checking `Invoice Date` age!
    4. **P2 Live Status Icon/Tone Missing 4th State (`Expired (8h Grace, File Part-B)` — `EwayBillValidityCalculator.tsx:148-153`):**
       - `calculators.ts:1019-1029` returns **4** `liveStatus` values: `"Active"`, `"Extension Window Open"`, `"Expired (8h Grace, File Part-B)"`, and `"Expired"`.
       - Look at `statusTone` (`EwayBillValidityCalculator.tsx:148-153`):
         `liveStatus === "Expired"` -> rose `AlertTriangle`; `liveStatus === "Extension Window Open"` -> amber `Clock`; **`else` -> emerald green `CheckCircle2`**!!
         **RESULT:** When an e-Way Bill IS ALREADY EXPIRED (`12:30 AM` to `7:59 AM` next morning, inside the 8h post-expiry grace window where moving the truck on the highway risks **CGST Section 129 detention & 200% tax penalty** until Part-B is extended!), `liveStatus` is `"Expired (8h Grace, File Part-B)"` — and the `else` branch renders it in **EMERALD GREEN WITH A `CheckCircle2` TICK ICON**!!
    5. **P2 1-Minute Midnight Representation Offset (`23:59` vs `23:59:59` / `00:00` — `calculators.ts:1009-1014`):**
       - Using `23:59` displays extension window `3:59 PM` to `7:59 AM` (NIC portal documentation states `4:00 PM` to `8:00 AM` around midnight `00:00`). Conservative by 1 minute (safe), but worth clarifying in tooltip/notes.
    6. **P2 URL Query Param Overwrite & Accessibility Gaps (`48-56, 260, 314-335, 418`):**
       - `?cargoType=&distance=` overwrites user edits on page refresh; `Cargo Category` `<label>` (`314`) isn't associated with a group; buttons lack `aria-pressed`; progress bar (`418`) lacks `role="progressbar"`.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 5 Quick Distance Pills (`150`, `350`, `650`, `1,200`, `1,800 km`) | **Fully implemented** | `EwayBillValidityCalculator.tsx:14, 259-272` | Clean 1-click presets; lacks `aria-pressed`. |
| 2 | Cargo Category Toggle (`Normal 200 km/day` vs `ODC / Ship Leg 20 km/day`) | **Fully implemented** | `EwayBillValidityCalculator.tsx:317-336`, `calculators.ts:1000` | Accurately labels multimodal ship leg alongside ODC (`Notification 31/2019-CT`); lacks `aria-pressed` / `role="radiogroup"`. |
| 3 | Pin-to-Pin Distance Input (`1–4,000 km` NIC Cap) | **Fully implemented** | `EwayBillValidityCalculator.tsx:339-354`, `calculators.ts:999` | Enforces NIC portal's `4,000 km` max single-bill distance; dead `exceedsNicDistanceCap` flag is never shown when user attempts to type `>4000` (clamped silently by `ToolNumberInput`). |
| 4 | Timezone-Safe IST Generation Date, Time & `Now` Button | **Partially implemented** | `EwayBillValidityCalculator.tsx:70-74, 356-384`, `ist-date.ts:1-67` | Correctly computes IST regardless of whether visitor's browser is in US EST, UTC, or IST! **Bug:** Lacks `Invalid Date` guard in `parseIstDateTime`, risking `toISOString()` render crash. |
| 5 | Live Status Badge (`60s` Auto-Refresh) | **Broken Color/Icon on Post-Expiry Grace Window (P1/P2)** | `EwayBillValidityCalculator.tsx:43-46, 148-153, 398-401` | `"Expired (8h Grace, File Part-B)"` falls into the `else` branch and renders **emerald green with `CheckCircle2`**! |
| 6 | Transit + Detention Stress-Test Timeline Bar | **Fully implemented** | `EwayBillValidityCalculator.tsx:138-146, 386-393, 427-452, 479-488` | Marks `-8h` extension opening tick in amber and flags `Expiry Risk Detected` when `expectedHours > totalHoursAvailable`. |
| 7 | Google Calendar & `.ics` Alarm Generator | **Partially implemented** | `EwayBillValidityCalculator.tsx:80-121, 463-477` | Schedules a 30-min event with `-PT15M` VALARM right when the `-8h` extension window opens (`3:59 PM IST`). Needs safe date fallback so invalid dates never throw. |
| 8 | Pre-Fill Expiry Handoff to Tool 01 (`LR / Bilty Maker`) | **Fully implemented** | `EwayBillValidityCalculator.tsx:134-136, 490-495` | Sends `?ewayExpiry=YYYY-MM-DD` to `/free-tools/lr-bilty-generator` (confirmed handled at `LrBiltyGenerator.tsx:172, 178`). |

---

## C. Input-Field Audit (All 6 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Formula / Output Usage & Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Distance Preset Pills (×5) | *(sets `distanceKm`)* | `260` `<button>` | action | `650` | `km` | `150, 350, 650, 1200, 1800` | Updates `distanceKm`; lacks `aria-pressed`. |
| 2 | Cargo Category | `cargoType` | `318–335` 2 `<button>` | enum | `"normal"` | — | `"normal" \| "odc"` | Selects `200` vs `20` km/day. Orphan `<label>` at `314`; buttons lack `aria-pressed`. |
| 3 | Approximate Pin-to-Pin Distance | `distanceKm` | `344` `<ToolNumberInput>` inside `<label>` | `number` | `650` | `km` | `min={1}`, `max={4000}`, `emptyFallback={1}` | `validityDays = Math.ceil(distance / kmPerDay)`. Notice `integer` prop is omitted — entering `200.5 km` rounds up via `Math.ceil(200.5 / 200) = 2` days (NIC portal accepts whole integers `1–4000 km`; `integer` should be `true`!). |
| 4 | Generation Date | `generatedDate` | `359` `<Input type="date">` inside `<label>` | `string` | `getIstDateIso()` | ISO Date | Native date input | Parsed in `parseIstDateTime`; **no guard against invalid/partial date strings crashing `toISOString()`**; no optional `Source Invoice Date` check for GSTN's 180-day limit. |
| 5 | Generation Time (IST) + `Now` | `generatedTime` | `370` `<Input id="ewb-gen-time" type="time">` | `string` | `"14:00"` | `HH:MM` IST | 24h time | Determines `totalHoursAvailable = expiry - genDate`. |
| 6 | Expected Transit + Plant Detention Hours | `expectedHours` | `390` `<ToolNumberInput>` inside `<label>` | `number` | `60` | hours | `min={0}`, `max={10000}` | Compared against `totalHoursAvailable` (`delayRisk = expectedHours > totalHoursAvailable`). Does not auto-suggest realistic hours when `distanceKm` changes (`60h` stays `60h` whether `150 km` or `4,000 km`). |

---

## D. Mathematical & Calculation Audit (Lead 7.5 Independently Verified)

### 1. Exact Source Formulas (`src/lib/tools/calculators.ts:988-1063`, `ist-date.ts:39-66`)
- $d = \text{clamp}(\text{rawDistance}, 1, 4000)$
- $R_{\text{pace}} = \begin{cases} 20 & \text{cargoType} = \text{"odc"} \\ 200 & \text{cargoType} = \text{"normal"} \end{cases}$
- $N_{\text{days}} = \max(1, \lceil d / R_{\text{pace}} \rceil)$
- $t_{\text{gen}} = \text{Date}(\text{YYYY-MM-DD} + \text{"T"} + \text{HH:MM} + \text{":00+05:30"})$
- $t_{\text{base}} = \text{Date}(\text{YYYY-MM-DD} + \text{"T23:59:00+05:30"})$
- $t_{\text{exp}} = t_{\text{base}} + N_{\text{days}} \times 86,400,000\text{ ms}$
- $t_{\text{extStart}} = t_{\text{exp}} - 8 \times 3,600,000\text{ ms}$, $\quad t_{\text{extEnd}} = t_{\text{exp}} + 8 \times 3,600,000\text{ ms}$
- $H_{\text{avail}} = \max(0, (t_{\text{exp}} - t_{\text{gen}}) / 3,600,000)$

### 2. Independently Verified Worked Examples & Boundary Tests

| Test Case | Inputs | Independent CGST Rule 138(10) Result | Actual Code Result | Verdict |
|---|---|---|---|---|
| **Default Normal Load** | `650 km`, `normal`, `2026-12-05`, `14:00 IST` | $\lceil 650/200 \rceil = 4$ days; Day 1 ends `06 Dec 23:59`, Day 4 ends **`09 Dec 2026, 11:59 PM IST`** (`105.98h` -> `~106h`) | `4 Days`, `09 Dec 2026, 11:59 PM IST`, `~106 hrs`, Ext `09 Dec 3:59 PM` – `10 Dec 7:59 AM` | **Exact Match** |
| **Exact 200 km Boundary** | `200 km`, `normal`, `2026-12-05`, `14:00 IST` | $\lceil 200/200 \rceil = 1$ day (`06 Dec 11:59 PM IST`, `~34h`) | `1 Day`, `06 Dec 2026, 11:59 PM IST`, `~34 hrs` | **Exact Match** |
| **201 km Boundary (+1 km)** | `201 km`, `normal`, `2026-12-05`, `14:00 IST` | $\lceil 201/200 \rceil = 2$ days (`07 Dec 11:59 PM IST`, `~58h`) | `2 Days`, `07 Dec 2026, 11:59 PM IST`, `~58 hrs` | **Exact Match** |
| **Midnight Before vs After (`23:55` vs `00:05`)** | `200 km`, `2026-12-05 23:55` vs `2026-12-06 00:05` | `23:55` -> expires `06 Dec 23:59` (`~24h`); `00:05` -> expires `07 Dec 23:59` (`~48h`) | `~24 hrs` vs `~48 hrs` (because India IST has no DST, `+86,400,000 ms` is invariant year-round!) | **Exact Match** |
| **ODC 410 km** | `410 km`, `odc`, `2026-12-05`, `14:00 IST` | $\lceil 410/20 \rceil = 21$ days (`26 Dec 2026, 11:59 PM IST`) | `21 Days`, `26 Dec 2026, 11:59 PM IST`, `~514 hrs` | **Exact Match** |
| **Post-Expiry Grace (`00:30 AM` After Expiry)** | `now = expiry + 30 min` | Expired! Vehicle must stop & file Part-B within remaining 7.5h grace window | `liveStatus = "Expired (8h Grace, File Part-B)"` **rendered in EMERALD GREEN with `CheckCircle2`!** | **P1/P2 UI Bug** |

---

## E. Business Logic & F. Regulatory Audit

1. **Authoritative Citations (Verified):**
   - **CGST Rule 138(10)** (as amended by **CBIC Notification No. 94/2020-Central Tax dated 22 December 2020, effective 1 January 2021** — increasing normal distance slab from `100 km/day` to **`200 km/day`**).
   - **CBIC Notification No. 31/2019-Central Tax dated 28 June 2019** — extending the **`20 km/day`** ODC validity rule to **multimodal shipping in which at least one leg involves transport by ship** (correctly reflected in button label `ODC / Ship Leg (20 km/day)` at `line 333`).
   - **Third Proviso to CGST Rule 138(10)** (inserted via **Notification No. 31/2019-CT**) — permitting validity extension **within 8 hours before expiry or within 8 hours after expiry** (earlier rule allowed only before expiry; post-2019 rule allows `±8 hours` — **verified accurate!**).
   - **GSTN Advisory dated 5 November 2024 (effective 1 January 2025):**
     1. Base document (Invoice / Bill of Supply / Delivery Challan) date cannot be older than **180 days** on the date of e-Way Bill generation.
     2. Cumulative extensions cannot push validity beyond **360 days** from original generation timestamp.
   - **CGST Act Section 129(1)(a) (as amended by Finance Act, 2021, effective 1 January 2022):** Penalty for goods detained in transit with expired/non-compliant e-Way Bill was revised to **200% of tax payable** on taxable goods (and lower of 2% of value or ₹25,000 for exempted goods) — FAQ #2 (`line 199`) cites **200% of tax payable** (**verified accurate!**).
2. **Operational Logic Gap During Post-Expiry `+8h` Window:**
   - Legally, between `12:00 AM` and `7:59 AM` *after* expiry, the e-Way Bill **IS EXPIRED** — the portal merely keeps the Part-B extension button unlocked for 8 hours! If a flying squad intercepts the moving truck at `2:00 AM` before Part-B extension is filed, Section 129 detention applies! Displaying an **emerald green `CheckCircle2`** during `"Expired (8h Grace, File Part-B)"` is operationally dangerous — it must display a **rose/amber urgent warning icon**!

---

## G. Output, H. UI/UX, I. Interaction & J. Edge-Case Summary

| Edge Case / Issue | Source Location | Observed Behaviour | Required Fix | Severity |
|---|---|---|---|---|
| `"Expired (8h Grace, File Part-B)"` tone | `EwayBillValidityCalculator.tsx:148-153` | Falls into `else` -> **emerald green `CheckCircle2`**! | Match `liveStatus.startsWith("Expired")` -> rose `AlertTriangle` (or distinct urgent rose-amber badge) | **P1** |
| Invalid/corrupt `generatedDate` in `googleCalUrl` | `EwayBillValidityCalculator.tsx:110-120`, `ist-date.ts:39` | `start.toISOString()` throws uncaught `RangeError` during render | Clamp/fallback invalid `Date` (`Number.isNaN(d.getTime()) ? new Date() : d`) inside `parseIstDateTime` | **P1** |
| Dead `exceeds360DayCap` & `exceedsNicDistanceCap` | `calculators.ts:998, 1002` | Computed in engine, unreachable / unwired in UI | Compute & display `max360ExtensionFormatted` (`genDate + 360d`) + optional `invoiceDate` 180-day check; add `integer` to `distanceKm` | P2 |
| First-render `nowMs` (`nowTick === 0`) | `EwayBillValidityCalculator.tsx:66` | Passes `undefined` (calls `new Date()` inside engine — benign, works) | Simplify to `Date.now()` (`void nowTick`) | P3 |
| URL `?cargoType=&distance=` on reload | `EwayBillValidityCalculator.tsx:48-56` | Overwrites user edits on page reload | Clean `searchParams` after initial hydration | P2 |
| Accessibility | `260, 314-335, 418` | Missing `aria-pressed` on pills, unlinked `<label>` at `314`, missing `role="progressbar"` | Add `role="group"`, `aria-pressed`, `role="progressbar"` | P2 |

---

## K. Missing Features & Improvement Opportunities

- **Essential:** Fix green checkmark on `"Expired (8h Grace)"`, guard `parseIstDateTime` against `Invalid Date`, and enforce `integer` km on `distanceKm`.
- **Important:** Display the exact **360-Day Hard Extension Ceiling Date** (`genDate + 360 days`) and add an optional **Document / Invoice Date** field that flags `"Blocked on NIC Portal (>180 days before generation)"` per the 1 Jan 2025 GSTN rule!
- **Optional:** Multi-extension simulator ("If delayed at checkpost with `X km` remaining to destination, extending Part-B today grants `ceil(remainingKm / kmPerDay)` fresh days").

---

## L. Recommended Improvements & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `EWB-T1` | **P1** | `src/lib/tools/ist-date.ts` | `parseIstDateTime` (`39–48`) | Validate `/^\d{4}-\d{2}-\d{2}$/` and `/^\d{2}:\d{2}$/` and check `Number.isNaN(parsed.getTime())`; if invalid, fall back safely to `parseIstDateTime(getIstDateIso(), "14:00")` so `.toISOString()` can never throw `RangeError`. | Unit test: `parseIstDateTime("bad-date", "99:99").toISOString()` returns valid ISO timestamp without throwing. |
| `EWB-T2` | **P1** | `src/pages/resources/EwayBillValidityCalculator.tsx` | `statusTone` (`148–153`), `distanceKm` (`344`), URL `useEffect` (`48–56`) | Add explicit branch `result.liveStatus.startsWith("Expired")` -> `{ color: "text-rose-300", icon: AlertTriangle }` (or distinct rose urgent alert for 8h grace); add `integer` prop to `distanceKm` `ToolNumberInput`; clear consumed `searchParams` with `replace: true`. | Unit/render test: `now = expiry + 2h` renders rose `AlertTriangle`, never emerald `CheckCircle2`; decimal km rejected. |
| `EWB-T3` | **P2** | `src/lib/tools/calculators.ts` & `EwayBillValidityCalculator.tsx` | `calculateEwayBillValidity` (`988`), Form & Output (`350–475`) | Replace dead `exceeds360DayCap` with `maxExtensionCeilingFormatted: formatIstDateTime(new Date(genDate.getTime() + 360 * 86400000))` and optional `documentDateIso` (`exceeds180DayDocAge`); display 360-day ceiling in Extension card; add `aria-pressed` & `role="progressbar"`. | Invoice date `>180 days` before generation triggers rose GSTN 1-Jan-2025 block alert; 360-day ceiling date displayed. |
