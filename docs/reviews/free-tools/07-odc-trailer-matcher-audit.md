# Tool 07 Audit: MoRTH ODC Permit & Trailer Matcher (Microscopic v2)

## A. Tool Overview

- **Tool Name:** MoRTH ODC Permit & Trailer Matcher
- **Public URL:** `https://zaftys.com/free-tools/odc-permit-trailer-matcher`
- **Catalog Entry:** `src/lib/free-tools-catalog.ts:75-84` (`slug: "odc-permit-trailer-matcher"`, `category: "Load & Compliance"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/resources/OdcPermitMatcher.tsx` (lines `1–563`)
  - Calculation Engine & Deck / HT-Class Tables: `src/lib/tools/calculators.ts` (`odcTrailerDeckSpecs`, `morthHtClasses`, `calculateOdcPermitAndTrailer`, lines `1065–1283`)
  - Shared Dependencies: `ToolPageLayout.tsx`, `ToolActionBar.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "violet"`)
- **Current Purpose:** Evaluate cargo `L × W × H` and tonnage against Indian CMVR Rule 93 (`GSR 414(E)` & `GSR 435(E)`) standard vs indivisible envelopes, compute final travelling height (`Cargo Height + Trailer Deck Height`), recommend flatbed vs semi-lowbed vs lowbed vs modular hydraulic trailer (`HT-1` to `HT-13`), estimate National Highway 50-km slab permit fees, and link to `20 km/day` ODC e-Way Bill validity.
- **Advertised Functionality:**
  - `m / ft / mm` dimension input switcher, 4 heavy-haul presets (`115T Power Transformer`, `34T Tall Boiler`, `65T Heavy Rotor`, `26T Standard Machinery`), 5 trailer deck heights (`0.55 m` lowbed to `1.50 m` flatbed), Indivisible Cargo exemption check (`4.75 m` height / `3.0 m` width), MoRTH `HT-1..HT-13` matcher (`18T` vs `15T` restricted bridge axle rows), NH permit fee estimator, and PDF brief.
- **Actual Implemented Functionality:**
  - Travelling height math, lower-deck height-avoidance logic (`flatbed` -> `semi_lowbed` / `lowbed`), `HT-1..HT-13` slab fee calculation, `localStorage` persistence (`zaftys_tool_odc_v1`), and `?cargoType=&distance=` deep-link to Tool 06 all execute in-browser.
  - **MICROSCOPIC DEFECTS DISCOVERED (7 High-Impact Bugs):**
    1. **P1 Unhandled Super-Heavy Overflow (`result.exceedsHt13` Ignored in UI & PDF — `calculators.ts:1256-1260`, `OdcPermitMatcher.tsx:480-510`):**
       - When `estimatedTrailerGrossMt > 576 MT` (e.g., a `550+ MT` refinery reactor), `morthHtClasses.find(...)` returns `undefined` and **falls back to `HT-13` (`max 576 MT`)**, setting `result.exceedsHt13 = true`.
       - **`OdcPermitMatcher.tsx` NEVER READS `result.exceedsHt13`!** It displays **`HT-13 · 16+16 girder (up to 576 MT)`** for an `800 MT` load with **zero warning** that the load exceeds the highest standard MoRTH `HT-13` ceiling and requires a special bespoke MoRTH/NHAI structural engineering clearance!
    2. **P1 Light Over-Width / Over-Height Cargo (`20–38 MT`) Falsely Forced Onto 4-Row `72 MT` Hydraulic Modular Trailer (`calculators.ts:1239-1257`):**
       - Take a `26 MT` industrial tank/crate that is `3.3 m` wide (or `4.3 m` tall on a `0.55 m` lowbed = `4.85 m` total height). Its gross weight on a 3-axle lowbed is `26 + 16.5 = 42.5 MT <= 55.0 MT` (100% legal weight under S.O. 3467(E); it is **purely Over-Dimensional ODC**, NOT Over-Weight OWC!).
       - Yet lines `1239-1257` jump straight to **`"Modular Hydraulic Trailer + 3-Axle Ballast Puller"` (`HT-1 · 4 axle rows`)**! In real Indian project logistics, `<38 MT` over-width/over-height cargo moves on a **3-axle Semi-Lowbed / Lowbed (`55T GCW`) with an ODC dimensional permit & escort**, NOT a hydraulic modular axle train + ballast puller!
    3. **P1 Divisible Overload (`indivisible = false`) Falsely Recommended an ODC Hydraulic Permit (`calculators.ts:1203-1268`):**
       - Unchecking **`Indivisible Cargo`** on a `115 MT` or `3.4 m` wide load sets `indivisible = false` — **and then recommends `HT-3` with an `₹15,600` MoRTH NH ODC Permit!** Under **CMVR Rule 93** and **Motor Vehicles Act Section 194(1)/(1A)**, **divisible cargo is strictly ineligible for an ODC/OWC permit** and must be split across multiple legal trucks!
    4. **P1 Raw Controlled `<input type="number">` With `fromMeters(valM, unit)` Rounding on Every Keystroke (`OdcPermitMatcher.tsx:66-78, 389-426`):**
       - Unlike other tools using `ToolNumberInput`, Tool 07 binds `<input type="number" value={fromMeters(lengthM, unit)} onChange={(e) => setLengthM(toMeters(..., unit))} />`.
       - Consequences: (a) Toggling `m` -> `ft` -> `mm` works without mutating canonical `lengthM` *until* you type a single digit in `ft` (`round to 2 decimals`), and mid-typing decimals like `"8.05"` or clearing to `""` snaps `value` immediately to `0` (`"08"` cursor fight); (b) scroll-wheel hovering mutates cargo dimensions; (c) **All outputs, dimension pills (`511-524`), WhatsApp summary (`197`), and PDF (`213`) remain hardcoded in `m` even when the user selected `ft` or `mm`!**
    5. **P2 Cargo Length vs Overall Vehicle Combination Length Confusion (`calculators.ts:1084-1143, 1203`):**
       - Look at `calculators.ts:1203, 1207`: compares **`cargoLengthM`** (`lengthM`) directly against `deck.maxStandardLengthM` (`12.0 m` for rigid truck, **`18.75 m` for tractor-trailer**)!
       - **WAIT A SECOND!** Under **CMVR Rule 93(2)** (`GSR 414(E)`), `18.75 m` is the maximum **OVERALL COMBINATION LENGTH (Tractor Bumper to Rear Trailer Bumper)**, NOT the cargo deck length! A standard Indian semi-trailer has a **`12.2 m (40 ft)`** (or up to `13.7–15.0 m` extendable) cargo deck behind a `~3.5–4.5 m` tractor cab overhang! An `18.0 m` long wind-blade or pipe on a tractor-trailer has an **overall vehicle combination length of `~21.5 m > 18.75 m` (rear overhang / extendable trailer ODC!)**, yet `18.0 <= 18.75` marks it **`IN-GAUGE (No ODC Permit)`**!!
    6. **P2 `25 MT` Ballast Puller Weight Exclusion Needs Prominent Bridge Gross Display (`calculators.ts:1157, 1250`, `OdcPermitMatcher.tsx:496`):**
       - `estimatedTrailerGrossMt` (`132 MT` on `115T` transformer) accurately excludes the `~25 MT` 3-axle ballast puller for `HT-1..HT-13` axle-row matching (`HT-3 = 144 MT excl. puller`), **but** bridge total train weight (`~157 MT` incl. puller) should also be shown so project engineers don't confuse `132 MT` modular bogie load with total train gross weight on long-span bridges!
    7. **P2 Regulatory External Verification Flag:**
       - `morthHtClasses` (`calculators.ts:1159-1173`) cites *"MoRTH 27 October 2025 ODC/OWC Circular"* (`HT-1..HT-13`, `₹1,200 / ₹2,400 / ₹3,600 / ₹4,800 per 50 km`). Marked **Requires External Verification** against live `morth-owc.nic.in` gazette/portal fee schedule before Phase 3 changes.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 4 Heavy-Haul Presets (`115T Transformer`, `34T Boiler`, `65T Rotor`, `26T Machinery`) | **Fully implemented** | `OdcPermitMatcher.tsx:24-64, 183-191, 338-348` | No active-preset highlight (`aria-pressed` missing). |
| 2 | `m / ft / mm` Unit Toggle | **Partially implemented** | `OdcPermitMatcher.tsx:66-78, 369-382` | Converts input display only; raw `<input type="number">` snaps blank to `0`; right-hand outputs & PDF ignore selected `ft`/`mm` unit. |
| 3 | 5 Base Trailer Deck Specs (`Rigid 1.25m` to `Lowbed 0.55m` & `Modular 1.15m`) | **Fully implemented** | `calculators.ts:1083-1144`, `OdcPermitMatcher.tsx:457-470` | Clean travelling-height calculation (`heightM + deck.deckHeightM`) and automatic suggestion to drop to `Semi-Lowbed (0.95m)` or `Lowbed (0.55m)` when height-only ODC can be avoided! |
| 4 | CMVR Rule 93 & GSR 435(E) Indivisible Envelope Check | **Partially implemented (P1/P2)** | `calculators.ts:1203-1220`, `OdcPermitMatcher.tsx:472-482` | Compares `cargoLengthM` against `18.75 m` overall vehicle length instead of deck length (`~12.5–15 m`); allows `indivisible = false` to receive ODC permits instead of flagging illegal divisible load. |
| 5 | MoRTH `HT-1` to `HT-13` Hydraulic Class & 50-km NH Fee Estimator | **Partially implemented (P1)** | `calculators.ts:1159-1173, 1244-1263`, `OdcPermitMatcher.tsx:490-509` | Silently caps `>576 MT` loads at `HT-13` (`exceedsHt13` unread); forces light `<38T` dimensional-ODC loads onto `HT-1` hydraulic modular trailers. |
| 6 | Bridge Axle-Row (`18T` vs `15T`) & Escort Checklist + Tool 06 Deep-Link | **Fully implemented** | `OdcPermitMatcher.tsx:528-558` | Passes `?cargoType=odc&distance=650` (or `normal`) cleanly to `EwayBillValidityCalculator`. |

---

## C. Input-Field Audit (All 8 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Preset Pills (×4) | *(sets all 7 fields)* | `339` `<button>` | action | Preset 0 (`115T Transformer`) | — | 4 presets | No active visual state or `aria-pressed`. |
| 2 | Dimension Unit (`m` / `ft` / `mm`) | `unit` | `370` 3 `<button>` | `DimUnit` | `"m"` | — | `"m" \| "ft" \| "mm"` | Missing `aria-pressed`; outputs don't reflect selected unit. |
| 3–5 | Length, Width, Height | `lengthM`, `widthM`, `heightM` | `389, 403, 417` `<input type="number" min={0} step="any">` | `number` (stored in `m`) | `8.2`, `3.4`, `3.8` | `m / ft / mm` | `Math.max(0, Number(val))` | Raw `<input type="number">`: scroll-wheel mutates values, clearing snaps to `0`, `0×0×0` reports `"IN-GAUGE (No ODC Permit)"` with zero warning! |
| 6 | Cargo Weight (MT) | `weightMt` | `434` `<input type="number" min={0} step="0.5">` | `number` | `115` | `MT` | `min={0}`, no max | `0 MT` allowed silently; `>540 MT` (`>576 MT` gross) silently clamps to `HT-13` without rendering `exceedsHt13` warning! |
| 7 | NH Route Distance (km) | `distanceKm` | `448` `<input type="number" min={1}>` | `number` | `650` | `km` | `Math.max(1, Number(val))` | Calculates `slabs50Km = Math.ceil(distanceKm / 50)` and `ewayDaysOdc = Math.ceil(distanceKm / 20)` (note: if `distanceKm > 4000`, `ewayDaysOdc` exceeds NIC's `4,000 km` single-bill limit without note). |
| 8 | Base Trailer / Deck Height | `deckId` | `460` `<select id="odc-deck">` | `OdcTrailerDeckId` | `"hydraulic_modular"` | — | 5 deck types | Selecting `hydraulic_modular` unconditionally forces `isOdc = true` (`calculators.ts:1214`) even on a `10T, 4m × 2m × 2m` box! |
| 9 | Indivisible Cargo | `indivisible` | `473` `<input type="checkbox">` inside `<label>` | `boolean` | `true` | — | Boolean | Unchecking (`false`) when oversized/overweight still outputs an ODC permit instead of warning that divisible cargo cannot legally obtain an ODC permit! |

---

## D. Mathematical & Calculation Audit

### 1. Exact Source Formulas (`src/lib/tools/calculators.ts:1192-1283`)
- $H_{\text{travel}} = H_{\text{cargo}} + H_{\text{deck}}$
- Envelope Limits:
  - $L_{\max} = \text{deck.maxStandardLengthM}$ (`12.0 m` rigid, `18.75 m` semi-trailer, `29.0 m` hydraulic modular) *(Bug: compares cargo length directly against overall vehicle combination length!)*
  - $W_{\max} = \text{indivisible} ? 3.0\text{ m} : 2.6\text{ m}$ (`3.0 m` on hydraulic modular)
  - $H_{\max} = \text{indivisible} ? 4.75\text{ m} : 4.0\text{ m}$ (`4.75 m` on hydraulic modular)
- Ordinary Vehicle Gross Check: $W_{\text{gross,ord}} = W_{\text{cargo}} + W_{\text{tare,deck}} > W_{\max\text{GCW}}$ (`49.0 MT` rigid / `55.0 MT` trailer).
- Modular Hydraulic Tare & Axle-Line Solver (`lines 1247-1257`):
  - $R_{\text{est}} = \max(4, \lceil W_{\text{cargo}} / 15.8 \rceil)$ *(since $18\text{ T/row} - 2.1\text{ T tare/row} = 15.9\text{ T net/row}$, dividing by $15.8$ approximates 1-step fixed point)*
  - $W_{\text{tare,mod}} = 2.1 \cdot R_{\text{est}} + (R_{\text{est}} > 20 ? 18 : 0)$
  - $W_{\text{gross,mod}} = W_{\text{cargo}} + W_{\text{tare,mod}}$ *(excluding ~25 MT 3-axle ballast puller)*
  - $R_{18\text{T}} = \max(4, \lceil W_{\text{gross,mod}} / 18 \rceil)$, $\quad R_{15\text{T}} = \max(4, \lceil W_{\text{gross,mod}} / 15 \rceil)$
  - $N_{\text{slabs}} = \lceil d_{\text{km}} / 50 \rceil$, $\quad \text{Fee}_{\text{NH}} = N_{\text{slabs}} \times \text{Fee}_{50\text{km}}(\text{HT})$

### 2. Independently Verified Worked Examples & Confirmed Discrepancies

#### Example 1 — Default `115T Power Transformer` (`8.2m × 3.4m × 3.8m`, `115 MT`, `hydraulic_modular 1.15m`, `650 km`):
- $H_{\text{travel}} = 3.80 + 1.15 = 4.95\text{ m} > 4.75\text{ m}$ (`overHeight = true`, `overHeight475 = true`); $W = 3.40\text{ m} > 3.00\text{ m}$ (`overWidth = true`).
- $R_{\text{est}} = \lceil 115 / 15.8 \rceil = \lceil 7.278 \rceil = 8$ rows; $W_{\text{tare,mod}} = 8 \times 2.1 = 16.8\text{ MT}$; $W_{\text{gross,mod}} = 115 + 16.8 = 131.8\text{ MT}$ (`132 MT`).
- $R_{18\text{T}} = \lceil 131.8 / 18 \rceil = \lceil 7.32 \rceil = 8$ rows; $R_{15\text{T}} = \lceil 131.8 / 15 \rceil = 9$ rows.
- Matches **`HT-3`** (`8 axle rows`, `max 144 MT excl. puller`, `₹1,200 / 50 km`).
- $N_{\text{slabs}} = \lceil 650 / 50 \rceil = 13$ slabs -> $\text{Fee}_{\text{NH}} = 13 \times ₹1,200 = ₹15,600$.
- ODC e-Way Bill Validity = $\lceil 650 / 20 \rceil = 33$ days. (**Verified 100% mathematically consistent!**)

#### Example 2 — Iterative Modular Tare Step-Jump Discontinuity at `R_est = 21` (`weightMt = 317 MT`):
- At `weightMt = 316 MT`: $R_{\text{est}} = \lceil 316 / 15.8 \rceil = 20 \implies W_{\text{tare}} = 42.0\text{ MT} \implies W_{\text{gross}} = 358.0\text{ MT} \le 360\text{ MT}$ (`HT-9`, `20 rows`).
- At `weightMt = 317 MT`: $R_{\text{est}} = 21 > 20 \implies$ adds `+18 MT` girder tare (`W_tare = 21 × 2.1 + 18 = 62.1 MT`), jumping $W_{\text{gross}}$ to `379.1 MT` -> $R_{18\text{T}} = \lceil 379.1 / 18 \rceil = 22$ rows -> **`HT-12` (`28 rows`, `14+14 girder`)** (note: `HT-10` has `16` rows and `HT-11` has `20` rows in `morthHtClasses`, so `22` rows jumps directly to `28`-row `HT-12`!). Worth documenting clearly that `HT-10 (8+8)` and `HT-11 (10+10)` are bolster configurations for **long** self-supporting loads (`16` and `20` rows), which `morthHtClasses.find` can **NEVER select** because `HT-7 (16 rows, ₹3,600)` and `HT-9 (20 rows, ₹3,600)` appear earlier in the array with the exact same `axleRows` (`16` and `20`) and `maxGvwWithoutPullerMt` (`288` and `360`)!
- **DEAD DATA DISCOVERY (`calculators.ts:1169-1170`):** Because `HT-7` (`16 rows, 288 MT`) precedes `HT-10` (`16 rows, 288 MT`) and `HT-9` (`20 rows, 360 MT`) precedes `HT-11` (`20 rows, 360 MT`), **`HT-10` and `HT-11` are 100% UNREACHABLE DEAD ENTRIES** unless `cargoLengthM` (e.g. long self-supporting column `> 18–22 m` requiring split `8+8` / `10+10` turn-table bolsters) triggers bolster selection!

#### Discrepancy 3 — `weightMt = 600 MT` Silently Outputs `HT-13 (up to 576 MT)`:
- `estimatedTrailerGrossMt = 600 + 38×2.1 + 18 = 697.8 MT > 576 MT`, `exceedsHt13 = true` -> UI displays `HT-13 · 16+16 girder` (`Est. 698 MT excl. puller`) without warning that `698 MT > 576 MT`!

---

## E. Business Logic & F. Regulatory Audit

1. **Verified Statutory References:**
   - **CMVR, 1989 Rule 93** as amended by **G.S.R. 414(E) dated 26 June 2020** & **G.S.R. 435(E) dated 22 June 2021** (`2.6 m` standard width, `12.0 m` rigid length, `18.75 m` tractor-trailer overall combination length, `4.0 m` normal height, `4.75 m` indivisible load height, `+200 mm` per side indivisible projection up to `3.0 m` width).
   - **CGST Rule 138(10)** (`20 km/day` ODC e-Way Bill validity).
2. **External Verification Required (`MoRTH 27 October 2025 ODC/OWC Circular`):**
   - Verify exact live fee slabs (`₹1,200 / ₹2,400 / ₹3,600 / ₹4,800 per 50 km`) and `HT-1..HT-13` definitions against `https://morth-owc.nic.in` official circular PDF before modifying `morthHtClasses`.
3. **Three Regulatory / Domain Fixes Needed:**
   - **Divisible Cargo Gate:** When `!indivisible && (isOdc || isOwcOrdinary)`, block ODC permit recommendation and display `"ILLEGAL DIVISIBLE OVERLOAD — Split cargo into multiple S.O. 3467(E) legal trucks (MV Act Sec 194(1)/(1A))"`.
   - **Cargo Length vs Tractor Overhang:** Account for `~3.5 m` tractor coupling overhang on semi-trailers (`maxCargoDeckLengthM = 15.25 m` within `18.75 m` overall combination length, or warn on rear overhang `> 12.2 m` 40ft flatbed).
   - **Dimensional-Only ODC (`<= 38–41 MT` Cargo):** Recommend `3-Axle Lowbed / Semi-Lowbed (Dimensional ODC Permit, no hydraulic modular train required)` when weight fits `55T GCW`, and only assign `HT-1..HT-13` hydraulic classes when `isOwcOrdinary` or `deckId === "hydraulic_modular"`.

---

## G. Output, H. UI/UX, I. Interaction & J. Edge-Case Summary

| Edge Case / Issue | Location | Observed Defect | Severity |
|---|---|---|---|
| `weightMt > 540 MT` (`exceedsHt13 === true`) | `calculators.ts:1259`, `OdcPermitMatcher.tsx:490` | Silently displays `HT-13 (max 576 MT)` for `700 MT` load with zero overflow alert | **P1** |
| `indivisible = false` on `115T` / `3.4m` wide cargo | `calculators.ts:1239-1268` | Recommends `HT-3` ODC permit instead of flagging divisible load ineligibility | **P1** |
| `26T`, `3.3m` wide crate on `Flatbed` / `Lowbed` | `calculators.ts:1240-1257` | Forces `HT-1` 4-row Hydraulic Modular Trailer + Ballast Puller instead of Lowbed + Dimensional ODC Permit | **P1** |
| `HT-10` & `HT-11` bolster classes | `calculators.ts:1169-1170, 1253` | 100% unreachable dead entries (shadowed by `HT-7` and `HT-9`) | P2 |
| `18.0 m` pipe on `40ft Flatbed` | `calculators.ts:1098, 1203` | Marked `IN-GAUGE` because `18.0 <= 18.75m` (forgets `~3.5m` prime-mover cab length!) | **P1** |
| Raw `<input type="number">` + `ft/mm` ignored in outputs | `OdcPermitMatcher.tsx:389-455, 476, 511` | Scroll-wheel mutations, blank-to-`0` jump, `0×0×0` reports `"IN-GAUGE"`, outputs stay in `m` only | P2 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `ODC-T1` | **P1** | `src/lib/tools/calculators.ts` | `odcTrailerDeckSpecs` (`1083`), `calculateOdcPermitAndTrailer` (`1192–1283`) | Add `maxCargoDeckLengthM` (`7.5–9.5m` rigid, `13.5–15.0m` semi-trailer before exceeding `18.75m` overall combination with tractor); add `divisibleOverloadViolation: !params.indivisible && (overLength \|\| overWidth \|\| overHeight \|\| isOwcOrdinary)`; separate **Dimensional ODC on Standard Lowbed/Flatbed (`<= 55T GCW`)** from **Hydraulic Modular `HT-1..HT-13` (`> 55T GCW` or `deckId === "hydraulic_modular"`)**; select `HT-10 (8+8)` / `HT-11 (10+10)` bolster configs when `lengthM > 18 && axleRows >= 16`; expose `totalTrainGrossWithPullerMt = estimatedTrailerGrossMt + 25`. | Unit tests verify: (1) `26T, 3.3m wide` -> Lowbed/Flatbed with Dimensional ODC Permit (not `HT-1`); (2) `18m` pipe on flatbed -> flags overall combination length `>18.75m`; (3) `indivisible=false` on `115T` -> `divisibleOverloadViolation=true`; (4) `22m, 230T` column selects `HT-10`/`HT-11` bolster. |
| `ODC-T2` | **P1** | `src/pages/resources/OdcPermitMatcher.tsx` | Inputs (`385–455`), Verdict & HT Cards (`475–525`), PDF (`207`) | Replace all 5 raw `<input type="number">` controls with `ToolNumberInput`; render prominent rose banner when `result.exceedsHt13` (`>576 MT` bespoke MoRTH/NHAI bridge clearance required) or `result.divisibleOverloadViolation`; display `~25 MT` puller note (`Total bridge train ~${totalTrainGrossWithPullerMt} MT incl. puller`); show secondary selected unit (`ft`/`mm`) alongside `m` in outputs and warn when `L/W/H <= 0`; add `aria-pressed` to preset and unit pills. | `600 MT` renders `Exceeds HT-13 (576 MT)` banner; unchecking `Indivisible` on `115T` shows divisible-cargo violation alert; `ToolNumberInput` eliminates scroll-wheel and `0`-snap bugs. |
