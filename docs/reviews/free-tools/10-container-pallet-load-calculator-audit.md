# Tool 10 Audit: Visual Container & Pallet Load Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Container & Pallet Load Calculator (`Container & Pallet Load Calculator (20ft, 40ft, 40ft HC & 53ft)`)
- **Public URL:** `https://zaftys.com/free-tools/container-pallet-load-calculator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:55-64` (`slug: "container-pallet-load-calculator"`, `category: "Calculators"`)
- **Source Code Locations (100% Inspected):**
  - Page Component & 2-Stage Packing Engine: `src/pages/tools/ContainerPalletLoadCalculator.tsx` (lines `1–537`)
  - Shared Wrapper & Controls: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "teal"`)
- **Current Purpose:** Two-stage carton-to-pallet (`EUR 120×80`, `GMA 48×40`, `ISO 120×100`, or `Floor-Loaded`) and pallet-to-container (`20ft Dry`, `40ft Dry`, `40ft HC`, `45ft HC`, `53ft US Dry Van`) load optimizer with top-down floor layout grid and payload weight check.
- **Actual Implemented Functionality & CRITICAL MICROSCOPIC DISCOVERIES:**
  1. **P0 / P1 Catastrophic 50% Capacity Collapse on `Metric -> Imperial -> Metric` Unit Toggle (`ContainerPalletLoadCalculator.tsx:55-68, 125-138`):**
     - Unlike Tool 09 and Tool 11 (which store canonical units), `handleUnitChange` (`lines 125-138`) **overwrites and rounds stored state (`round2`/`round1`) on every toggle**!
     - **Reproducible Proof on Default Load (`60×40×40 cm` box on `EUR 120×80 cm` pallet in `40ft HC`):**
       1. Initial state (`Metric`): `boxL = 60 cm, boxW = 40 cm` -> `120/60 × 80/40 = 2 × 2 = 4` boxes/layer × `2` layers = `8` boxes/pallet × `48` pallets = **`384` cartons loaded (`48.3%` volume fill)**.
       2. User clicks **`Imperial (in/lb)`**: `boxW = round2(40 / 2.54) = 15.75 in`; `boxL = round2(60 / 2.54) = 23.62 in`. *(Already in Imperial, `15.75 * 2.54 = 40.005 cm > 40.00005 cm` (`80 / 2 + eps/2`), so `best2DGrid` immediately drops `80 / 40.005 = 1.99975` -> `Math.floor = 1` row!! Capacity ALREADY drops from `384` to `192` cartons on the very first click to Imperial!!)*
       3. User clicks **`Metric (cm/kg)`** right back: `boxW = round2(15.75 * 2.54) = round2(40.005) = 40.01 cm`, `boxL = 59.99 cm` -> `Math.floor((80 + 1e-4) / 40.01) = 1` -> **`192` cartons loaded (`-50%` permanent capacity collapse without editing a single input!!)**!
  2. **P2 Visual Top-Down Floor Layout Grid Desyncs Column Count From Pinwheel Pallet Count (`lines 194-205, 483-507`):**
     - On `40ft HC` + `EUR Pallet`, `cGrid` (`best2DGrid` without pinwheeling) computes `gridCols = 10, gridRows = 2` (`20` rectangular slots), while `standardFloorPallets` overrides `floorUnits` to **`24`**!
     - The CSS grid renders `24` cells across `10` columns (`10 + 10 + 4`), drawing a fake 3rd longitudinal row of 4 pallets (`P21..P24`) that violates the container's 2-wide geometry!
     - In `Floor-Loaded` mode, `Math.min(36, calc.floorUnits)` caps visible cells at `36` `"B"` boxes with no `"+N more"` indicator when `floorUnits` is `100+`!
  3. **P2 Ocean Container Max CSC Payload (`28,200 kg` on `20ft`) Lacks Over-the-Road Highway Chassis Weight Warning (`lines 36-41, 463`):**
     - Loading `26,000 kg` into a `20ft Dry` displays green `"within standard container CSC / highway payload limits"` (`line 277`), even though `26,000 kg` (`57,320 lbs`) cargo + `2,300 kg` container tare + `14,500 kg` tractor/chassis = `42,800 kg` (**`94,350 lbs` > `80,000 lbs` US Federal Bridge Gross Weight limit**, requiring special tri-axle chassis & overweight road permits in the US and many EU ports)!
  4. **P2 Floor-Loaded Mode Ignores Door Height Clearance (`line 154`):**
     - Palletized mode checks `container.doorHeightCm` (`228 cm` on `20ft/40ft Dry`, `line 188`), whereas `isFloorLoaded` (`line 154`) divides only by `container.heightCm` (`239 cm`), failing to warn if a single tall crate (`235 cm`) cannot pass through the `228 cm` container door!
  5. **P3 Missing `aria-pressed` on Container & Pallet Selector Cards (`348, 370`).**

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 5 Container / Trailer Specs (`20ft`, `40ft`, `40ft HC`, `45ft HC`, `53ft US Van`) | **Fully implemented** | `ContainerPalletLoadCalculator.tsx:36-42, 343-363` | Accurate internal dimensions & door heights; lacks `aria-pressed`. |
| 2 | 4 Pallet Standards (`EUR`, `GMA 48×40`, `ISO 120×100`, `Floor-Loaded`) | **Fully implemented** | `ContainerPalletLoadCalculator.tsx:44-49, 365-384` | Includes pallet base height (`14.4–15.2 cm`) and pallet tare weight (`22–25 kg`); lacks `aria-pressed`. |
| 3 | `Metric <-> Imperial` Unit Switcher | **Broken — Causes -50% Capacity Collapse (P0/P1)** | `ContainerPalletLoadCalculator.tsx:125-138, 144-149` | Mutates & rounds `boxL/W/H` in state (`40 cm -> 15.75 in -> 40.01 cm`), breaking exact integer pallet fits (`80 / 40.01 = 1` instead of `2`)! |
| 4 | 2-Stage Packing Solver (90° Rotation + Double-Stack Check) | **Partially implemented** | `ContainerPalletLoadCalculator.tsx:55-68, 143-239` | Properly checks `actualPalletHeightCm * 2 + 5 <= container.heightCm` (`5 cm` forklift clearance) and `<= doorHeightCm`; floor-loaded mode misses single-crate door aperture check. |
| 5 | Top-Down Visual Floor Grid | **Partially implemented** | `ContainerPalletLoadCalculator.tsx:483-507` | Misaligns `24` pinwheel EUR pallets into `10+10+4` rows; silently truncates floor-loaded boxes at `36`. |
| 6 | Copy, WhatsApp & PDF Export | **Fully implemented** | `ContainerPalletLoadCalculator.tsx:245-283` | Clean summary output. |

---

## C. Input-Field Audit (All 11 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Unit Switcher | `unitSystem` | `GlobalToolShell.tsx:135` | enum | `"metric"` | `cm/kg` vs `in/lb` | 2 modes | **P0/P1:** Destructively rounds stored dimensions (`40 -> 40.01 cm`), halving EUR pallet count! |
| 2 | Select Container / Trailer (×5) | `containerId` | `348` `<button>` | `string` | `"40hc"` | — | 5 containers | Orphan `<label>` (`344`); missing `aria-pressed`. |
| 3 | Select Pallet Standard (×4) | `palletId` | `370` `<button>` | `string` | `"eur"` | — | 4 pallet modes | Orphan `<label>` (`366`); missing `aria-pressed`. |
| 4–6 | Box L, Box W, Box H | `boxL`, `boxW`, `boxH` | `393, 399, 405` `<ToolNumberInput>` inside `<label>` | `number` | `60`, `40`, `40` | `cm` or `in` | `min={0.1}` | Keystroke `min={0.1}` clamp spikes `layers` to `2,690` (`269 / 0.1`) if user clears `Box H` mid-edit! |
| 7 | Wt (`kg` / `lbs`) | `boxWt` | `411` `<ToolNumberInput>` inside `<label>` | `number` | `18` | `kg` or `lbs` | `min={0}` | Multiplied by `loadedBoxes` + `palletsUsed * pallet.tareKg`. |
| 8 | Qty (Cartons) | `boxQty` | `416` `<ToolNumberInput integer>` inside `<label>` | `integer` | `600` | cartons | `min={1}`, `emptyFallback={1}` | Validated cleanly. |
| 9 | Max Pallet H | `maxPalletHeight` | `422` `<ToolNumberInput>` inside `<label>` | `number` | `130` | `cm` or `in` | `min={8}` (`20 cm` floor in `calc`) | Includes `14.4 cm` wood pallet base (`130 - 14.4 = 115.6 cm` cargo height, so `3 × 40 = 120 cm` fails by `4.4 cm` without telling user *"Increase Max Pallet H to 134.4 cm to fit 3rd layer"*!). |
| 10 | Allow 90° Carton Rotation | `allowRotate` | `426` `<input type="checkbox">` inside `<label>` | `boolean` | `true` | — | Boolean | Cleanly wired. |
| 11 | Double-Stack Pallets | `doubleStack` | `431` `<input type="checkbox">` inside `<label>` | `boolean` | `true` | — | Hidden when `isFloorLoaded` | Cleanly wired. |

---

## D. Mathematical & Calculation Audit

### 1. Exact Formulas (`ContainerPalletLoadCalculator.tsx:55-68, 143-239`)
- `best2DGrid(L, W, l, w, rot)`: $\max\big(\lfloor(L + 10^{-4})/l\rfloor \cdot \lfloor(W + 10^{-4})/w\rfloor,\; \text{rot} ? \lfloor(L + 10^{-4})/w\rfloor \cdot \lfloor(W + 10^{-4})/l\rfloor : 0\big)$.
- **Palletized Stage 1:**
  - $H_{\text{clear}} = \min(H_{\text{maxPal}}, H_{\text{door}})$, $\quad H_{\text{usable}} = \max(0, H_{\text{clear}} - H_{\text{palletBase}})$
  - $L_{\text{pal}} = \lfloor H_{\text{usable}} / h_{\text{box}} \rfloor$, $\quad B_{\text{pal}} = G_{\text{pal}} \cdot L_{\text{pal}}$, $\quad H_{\text{actualPal}} = H_{\text{palletBase}} + L_{\text{pal}} \cdot h_{\text{box}}$
- **Palletized Stage 2:**
  - $T_{\text{tiers}} = (\text{doubleStack} \land H_{\text{actualPal}} > 0 \land 2 H_{\text{actualPal}} + 5 \le H_{\text{cont}} \land 2 H_{\text{actualPal}} \le H_{\text{door}}) ? 2 : 1$
  - $P_{\max} = P_{\text{floor}} \cdot T_{\text{tiers}}$, $\quad B_{\max} = B_{\text{pal}} \cdot P_{\max}$, $\quad B_{\text{loaded}} = \min(Q, B_{\max})$, $\quad P_{\text{used}} = \lceil B_{\text{loaded}} / B_{\text{pal}} \rceil$
  - $W_{\text{gross}} = B_{\text{loaded}} \cdot m_{\text{box}} + P_{\text{used}} \cdot m_{\text{palletTare}}$

### 2. Worked Verification & Unit-Toggle Bug Proof
- **Default (`Metric`):** `60×40×40 cm @ 18 kg`, `qty = 600`, `EUR (120×80×14.4 cm, 25 kg)`, `maxPalH = 130 cm`, `40ft HC (1203×235×269 cm, doorH 258 cm, 76.3 CBM, 26,500 kg)`:
  - $G_{\text{pal}} = (120/60) \times (80/40) = 4$; $L_{\text{pal}} = \lfloor(130 - 14.4)/40\rfloor = \lfloor 2.89 \rfloor = 2$; $B_{\text{pal}} = 8$; $H_{\text{actualPal}} = 14.4 + 80 = 94.4\text{ cm}$.
  - Double stack: $2 \times 94.4 + 5 = 193.8 \le 269$ and $188.8 \le 258 \implies T_{\text{tiers}} = 2$.
  - $P_{\max} = 24 \times 2 = 48$ pallets; $B_{\max} = 8 \times 48 = 384$ cartons; `loadedBoxes = 384`, `overflow = 216`.
  - $V_{\text{box}} = 384 \times 0.096 = 36.864\text{ CBM}$ (`48.3%` of `76.3 CBM`); $W_{\text{gross}} = 384 \times 18 + 48 \times 25 = 6,912 + 1,200 = 8,112\text{ kg}$ (`30.6%` of `26,500 kg`). (**100% Exact!**)
- **Click `Imperial` once (`handleUnitChange`):**
  - `boxW` becomes `round2(40 / 2.54) = 15.75 in` -> `wCm = 15.75 * 2.54 = 40.005 cm`.
  - `Math.floor((80 + 0.0001) / 40.005) = Math.floor(1.99975) = 1`!
  - `G_pal` drops from `4` to **`2`**, `B_max` drops from **`384` to `192` cartons (`-50%`)**, `overflow` jumps from `216` to **`408` cartons**!

---

## E. Business Logic, G. Output, H. UI/UX & J. Edge-Case Summary

| Edge Case / Defect | Location | Observed Result | Severity |
|---|---|---|---|
| Toggle `Metric -> Imperial` (or back) on `40 cm` carton | `lines 125–138` | `40 cm -> 15.75 in (40.005 cm) -> 40.01 cm` cuts EUR pallet capacity **in half (`384 -> 192` boxes)**! | **P0 / P1** |
| `20ft Dry` loaded to `25,000 kg` | `lines 37, 277, 463` | Says `"within highway payload limits"` despite exceeding US `~19,950 kg (44,000 lb)` standard 80k-GVW road drayage cap | P2 |
| `40ft` + `EUR` visual grid (`24` pallets) | `lines 490–505` | Draws `10 + 10 + 4` rows (3 rows wide in a 2-pallet-wide container!) | P2 |
| `Floor-Loaded` crate `235 cm` tall in `20ft Dry` (`door 228 cm`) | `line 154` | Reports `1 layer fits` (`235 <= 239 cm` internal height) even though `235 > 228 cm` door opening! | P2 |
| `Max Pallet H = 130 cm` leaves `4.4 cm` short of 3rd `40 cm` layer | `line 189` | No optimization hint suggesting `135 cm` single-tier vs `130 cm` double-tier | P3 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `CPL-T1` | **P0 / P1** | `src/pages/tools/ContainerPalletLoadCalculator.tsx` | State & `handleUnitChange` (`70–139`, `389–423`) | Store canonical `boxLCm`, `boxWCm`, `boxHCm`, `boxWtKg`, `maxPalletHeightCm` in `ContainerLoadState` (matching Tool 09's exact canonical storage pattern!) so `handleUnitChange` **only** flips `unitSystem` without ever mutating or rounding stored dimensions! | Unit/UI test: toggling `Metric -> Imperial -> Metric` 10 times on default `60×40×40 cm` keeps `loadedBoxes === 384` across both Metric and Imperial (`0` carton drift). |
| `CPL-T2` | **P2** | `src/pages/tools/ContainerPalletLoadCalculator.tsx` | `calc` (`152–184`), Highway Alert (`463`), Floor Grid (`483–507`) | Check `hCm <= container.doorHeightCm` & `min(lCm, wCm) <= container.doorWidthCm` in `isFloorLoaded` mode; add amber Over-the-Road Drayage Alert when `container.id !== "53dv" && calc.totalWtKg > 19958` (`44,000 lbs` US / highway chassis threshold); set visual grid columns to `Math.ceil(calc.floorUnits / 2)` (`12×2` for `24` EUR pallets) and show `"+N more"` badge when floor-loaded boxes exceed 36 cells; add `aria-pressed` to container/pallet buttons. | `24` EUR pallets render as a clean `12 × 2` container floor layout; `25,000 kg` in `20ft` triggers amber highway-chassis drayage warning; `235 cm` crate in `20ft` triggers door-height alert. |
