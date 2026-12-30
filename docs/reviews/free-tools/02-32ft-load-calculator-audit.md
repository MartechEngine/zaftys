# Tool 02 Audit: 32ft Container & Truck Load Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** 32ft Container & Truck Load Calculator (`32ft Container & Truck Load Calculator (SXL vs MXL)`)
- **Public URL:** `https://zaftys.com/free-tools/32ft-container-load-calculator`
- **Catalog Entry:** `src/lib/free-tools-catalog.ts:25-34` (`slug: "32ft-container-load-calculator"`, `category: "Load & Compliance"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/resources/Container32ftCalculator.tsx` (lines `1–709`)
  - Calculation Engine & Chassis Master: `src/lib/tools/calculators.ts` (`indianContainerTrucks`, `calculateMultiSkuLoad`, `evaluateTruckCapacity`, lines `75–321`)
  - Shared Dependencies: `ToolPageLayout.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "sky"`)
- **Current Purpose:** Multi-SKU volumetric (CFT / CBM), deck floor footprint, 2D pallet grid, and tonnage planner comparing 8 Indian closed-container truck classes from `14ft Eicher (4T)` up to `32ft High Cube (15T)`.
- **Advertised Functionality:**
  - Add up to 6 cargo SKUs in `cm`, `mm`, `in`, or `ft` with stackability (`Yes` / `No`) and max layers (`1–12`).
  - Compare `32ft SXL (8.5T)` vs `32ft MXL (16.5T)` vs `32ft High Cube (15T)` with packing efficiency (`50–100%`), door/box clearance alerts, multi-truck overflow count, load-plan PDF export, and 1-click rate handoff to Tool 05 (`Freight Rate Calculator`).
- **Actual Implemented Functionality:**
  - Multi-SKU state (`zaftys_tool_container32_v1`), 5 quick presets, interactive 8-chassis table, PDF summary, and `?truck=&payload=` handoff to `/free-tools/freight-rate-calculator` all execute cleanly in the browser.
  - **CRITICAL FINDING (P0 — Lead 7.1 Confirmed + 4 Deeper Geometric/Math Bugs Uncovered):**
    1. **Lead 7.1 Synthetic Floor Sq Ft Bug (`calculators.ts:259, 313`):** Multiplies cargo's used 2D grid fraction (`90/96 = 93.75%`) by `usableFloor` (`217.6 sq ft`) to output **`204 sq ft`** and labels it **`"204 capped vs 233 required sq ft"`** right next to **`93.8%`**!
    2. **External `8.0 ft (2.44 m)` Width Used as Internal Clear Width (`calculators.ts:122-145`):** Falsely claims **2 × `1200 mm` (`2,400 mm`)** pallet sides fit abreast inside an Indian 32ft container (actual internal clear width `~2.30–2.35 m / 7.6 ft`), over-predicting `18` instead of `16` non-stackable `1200×1000 mm` pallets!
    3. **`packingEfficiencyPct` Ignored by 2D Floor Grid (`calculators.ts:224-243`):** Changing Packing Efficiency from `50%` to `100%` changes `usableCft` and `usableFloor`, **but has 0% effect on `floorFillPct`**!
    4. **Zero-Dimension Silent Bypass (`calculators.ts:212`):** Clearing `Length` or `Width` (`0`) causes `evaluateTruckCapacity` to skip the SKU (`continue`), reporting `0 CFT` and `0%` floor fill with zero error message!
    5. **`anyHeightRestricted` Hardcoded `< 10` Threshold (`calculators.ts:191`)** & **Mixed-SKU Zero-Gap Fraction Addition (`calculators.ts:242`)**.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 5 One-Click Cargo Presets (`FMCG Carton`, `Standard Pallet`, `Euro Pallet`, `200L Drum`, `IBC Tank`) | **Partially implemented** | `Container32ftCalculator.tsx:18-88, 146-151, 316-335` | Works on click, **but** `activePresetIdx` initializes to `0` on page reload (`line 107`) even when `localStorage` contains edited custom multi-SKU state, falsely highlighting Preset #1! |
| 2 | Multi-SKU Builder (`1–6` SKUs, per-SKU `cm/mm/in/ft` unit) | **Partially implemented** | `Container32ftCalculator.tsx:117-144, 349-477` | Clean per-SKU unit selector; **broken edge case:** `Length=0`, `Width=0`, or `Height=0` is accepted (`min={0}`) without warning and silently zeroes out volume/floor calculations! |
| 3 | Stackability & Max Layers (`1–12`) | **Partially implemented** | `Container32ftCalculator.tsx:446-475`, `calculators.ts:214-219` | Disables `Max Layers` when `Stackable = No`; **defect:** `anyHeightRestricted` (`calculators.ts:191`) checks `maxLayers < 10` even though input allows `10, 11, 12`. |
| 4 | Target Truck Class & Packing Efficiency (`50–100%`) | **Partially implemented** | `Container32ftCalculator.tsx:480-505` | **Defect:** `Packing Efficiency (%)` scales `volumeFillPct` (`usableCft`) and synthetic `truckFloorSqFt`, **but does NOT affect `floorFillPct`** (`totalGridFraction`)! Also `ToolNumberInput` (`min={50}`) clamps every keystroke (`typing "75"` clamps `"7"` -> `50` on first digit!). |
| 5 | Deck Floor Fill Meter & Sq Ft Comparison | **Broken / Misleading (P0)** | `calculators.ts:258-260, 313`, `Container32ftCalculator.tsx:168, 198, 557-560` | **Lead 7.1 Confirmed:** Displays `"93.8% (204 capped vs 233 required sq ft)"` where `204` is `(90/96) × 217.6` (used efficiency-scaled floor), NOT the truck's floor capacity! |
| 6 | Internal Box & Door Clearance Warnings (`Height`, `Length`, `Width`, `Door`) | **Partially implemented** | `calculators.ts:148-153, 246-249`, `Container32ftCalculator.tsx:585-609` | Checks single-unit fit and 90° plan rotation (`min(L,W)` vs `widthFt`, `max(L,W)` vs `lengthFt`). **Defect:** `truck.widthFt` is nominal external `8.0 ft (2.44 m)` while `doorWidthFt = 7.60 ft (2.316 m)`, causing 2-wide `1200 mm` pallets to pass the 2D floor grid on `8.0 ft` width when real internal width is `~7.6–7.7 ft`! |
| 7 | Best-Fit Chassis Recommendation & `Benchmark Rate` Handoff | **Fully implemented** | `calculators.ts:294-300`, `Container32ftCalculator.tsx:174-176, 612-630` | Links to `/free-tools/freight-rate-calculator?truck=<preset>&payload=<mt>`; clamps sub-1 MT cargo up to `1 MT`. |
| 8 | Interactive 8-Chassis Comparison Table (`14ft` to `32ft HQ`) | **Partially implemented** | `Container32ftCalculator.tsx:634-696` | Clicking any row updates `targetTruckId`; **inaccessible to keyboard users** (`<tr onClick>` without `tabIndex`, `onKeyDown`, or button). |
| 9 | Copy Summary, WhatsApp Share & Load Plan PDF (`downloadToolSummaryPdf`) | **Partially implemented** | `Container32ftCalculator.tsx:165-218, 336-342` | Both text summary and PDF repeat the broken `"204 sq ft capped vs 233 sq ft required"` string; custom Hindi SKU names are silently stripped in `tool-pdf.ts` (`hasUnsupportedPdfChars` is not checked). |

---

## C. Input-Field Audit (All 11 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Min / Max / Fallback | Validation & Microscopic Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Preset Pill Buttons (×5) | *(replaces `items`)* | `321` `<button>` | action | Index `0` (`FMCG Carton`) | — | 5 presets | Missing `aria-pressed`; `activePresetIdx` resets to `0` on reload regardless of stored `items`! Overwrites multi-SKU list without confirmation if user has >1 SKU. |
| 2 | SKU Name (×1..6) | `items[i].name` | `369` `<Input aria-label>` | `string` | `"FMCG Carton"` (new: `"Cargo SKU N"`) | — | None | **Note:** Not actually printed per-SKU in PDF (`handleDownloadPdf` only prints aggregate totals, discarding the SKU breakdown!). |
| 3 | SKU Dimension Unit (×1..6) | `items[i].unit` | `376` `<select aria-label>` | `UnitLength` | `"cm"` (`"mm"` on pallet presets) | `cm \| mm \| in \| ft` | 4 options | Switching unit keeps raw numbers (`60 cm` -> `60 ft` = `60 × 30.48 cm`) without converting or prompting; acceptable for initial entry, worth noting. |
| 4 | Length (×1..6) | `items[i].length` | `404` `<ToolNumberInput>` inside `<label>` | `number` | `60` (new: `50`) | `item.unit` | `min={0}`, `emptyFallback={0}` | **Defect:** `0` is allowed (`min={0}` instead of `> 0`) and causes `evaluateTruckCapacity` (`calculators.ts:212`) to silently skip the SKU! No upper bound (`1e9 ft` allowed). |
| 5 | Width (×1..6) | `items[i].width` | `415` `<ToolNumberInput>` inside `<label>` | `number` | `40` (new: `40`) | `item.unit` | `min={0}`, `emptyFallback={0}` | Same silent-skip defect when `0`. |
| 6 | Height (×1..6) | `items[i].height` | `426` `<ToolNumberInput>` inside `<label>` | `number` | `40` (new: `35`) | `item.unit` | `min={0}`, `emptyFallback={0}` | **Defect:** When `height = 0`, `cft = 0` (`volumeFillPct = 0%`) while 2D floor grid still counts 1 layer (`floorFillPct = 468.8%`) with no validation alert! |
| 7 | Wt/Unit (kg) (×1..6) | `items[i].weightKgPerUnit` | `436` `<ToolNumberInput>` inside `<label>` | `number` | `18` (new: `15`) | `kg` | `min={0}`, `emptyFallback={0}` | Allows `0 kg` (volume-only check); lacks `lb`/`MT` unit option for heavy machinery. |
| 8 | Quantity (×1..6) | `items[i].qty` | `448` `<ToolNumberInput integer>` inside `<label>` | `integer` | `450` (new: `50`) | units | `min={1}`, `emptyFallback={1}` | Properly enforces integer `>= 1`. |
| 9 | Stackable? (×1..6) | `items[i].stackable` | `458` `<select>` inside `<label>` | `boolean` | `true` (`"yes"`) | — | `"yes" \| "no"` | When `"no"`, disables `Max Layers` and passes `1` to calculation (`calculators.ts:177, 216`). |
| 10 | Max Layers (×1..6) | `items[i].maxLayers` | `468` `<ToolNumberInput integer>` inside `<label>` | `integer` | `5` (new: `4`) | layers | `min={1}`, `max={12}`, `emptyFallback={1}` | Capped by physical box height `Math.floor(truck.heightFt / hgtFt)` (`calculators.ts:214`), **but** does NOT check crush weight per bottom carton (`(effectiveLayers - 1) * weightKgPerUnit`)! |
| 11 | Target Truck Class | `targetTruckId` | `484` `<select>` inside `<label>` | `string` | `"32ft-sxl"` | — | 8 chassis in `indianContainerTrucks` | Controls right-hand utilization bars. Missing `40ft High Cube Trailer` / `20ft ISO Container` option for domestic port-drayage comparisons. |
| 12 | Packing Efficiency (%) | `efficiency` | `497` `<ToolNumberInput integer>` inside `<label>` | `integer` | `85` | `%` | `min={50}`, `max={100}`, `emptyFallback={85}` | **Keystroke Clamping Bug (`ToolNumberInput.tsx:95`):** Because `min={50}` is clamped on every `onChange` keystroke, selecting `"85"` and typing `"7"` immediately fires `onValueChange(50)` mid-typing, and on blur if single digit `<50` snaps to `50`! Worse: has **zero effect** on `floorFillPct`! |

---

## D. Mathematical & Calculation Audit

### 1. Exact Source Formulas (`src/lib/tools/calculators.ts:75-321`)
1. **Length Unit Conversion (`unitToFeet`, lines `75-82`):**
   $$\text{factor}(u) = \begin{cases} 1 / 30.48 & u = \text{cm} \\ 1 / 304.8 & u = \text{mm} \\ 1 / 12 & u = \text{in} \\ 1 & u = \text{ft} \end{cases}$$
   *(Exact international avoirdupois foot: $1\text{ ft} = 30.48\text{ cm} = 304.8\text{ mm} = 12\text{ in}$ — **Mathematically exact**.)*
2. **Volume & Weight Totals (`lines 166-197`):**
   - $\text{totalCft} = \sum_i (\ell_{i,\text{ft}} \cdot w_{i,\text{ft}} \cdot h_{i,\text{ft}} \cdot q_i)$
   - $\text{totalCbm} = \text{totalCft} / 35.3147$ *(Exact $1 / 0.3048^3 = 35.314666721...$; `35.3147` has `< 0.0001%` relative error, though `CbmDimWeightCalculator.tsx:31` uses `35.3146667` — unify in shared constant).*
   - $\text{totalWeightKg} = \sum_i (q_i \cdot m_i)$, $\quad \text{totalWeightMt} = \text{totalWeightKg} / 1000$.
   - $\text{densityKgPerCft} = \text{totalWeightKg} / \text{totalCft}$ (`0` if `totalCft <= 0`).
   - $\text{totalFloorRequiredSqFt} = \sum_i \lceil q_i / L_{\text{stack},i} \rceil \cdot (\ell_{i,\text{ft}} \cdot w_{i,\text{ft}})$, where $L_{\text{stack},i} = \max(1, \text{maxLayers}_i)$ if stackable else $1$.
3. **Per-Truck Capacity Evaluation (`evaluateTruckCapacity`, lines `201-277`):**
   - $\eta = \min(1, \max(0.5, \text{packingEfficiencyPct} / 100))$
   - $\text{usableCft} = \text{truck.grossCft} \times \eta$
   - $\text{usableFloor} = \text{truck.floorSqFt} \times \eta$
   - $\text{volumeFillPct} = (\text{totalCft} / \text{usableCft}) \times 100$
   - $\text{weightFillPct} = (\text{totalWeightMt} / \text{truck.typicalPayloadMt}) \times 100$
   - For each SKU $i$:
     - $L_{\text{height},i} = \max(1, \lfloor H_{\text{truck}} / h_{i,\text{ft}} \rfloor)$
     - $L_{\text{eff},i} = \min(\max(1, \text{maxLayers}_i), L_{\text{height},i})$ (or $1$ if non-stackable)
     - $N_{\text{floor},i} = \lceil q_i / L_{\text{eff},i} \rceil$
     - $G_{1,i} = \lfloor L_{\text{truck}} / \ell_{i,\text{ft}} \rfloor \cdot \lfloor W_{\text{truck}} / w_{i,\text{ft}} \rfloor$, $\quad G_{2,i} = \lfloor L_{\text{truck}} / w_{i,\text{ft}} \rfloor \cdot \lfloor W_{\text{truck}} / \ell_{i,\text{ft}} \rfloor$
     - $G_{\max,i} = \max(G_{1,i}, G_{2,i})$
     - $\text{totalGridFraction} = \sum_i \begin{cases} N_{\text{floor},i} / G_{\max,i} & \text{if } G_{\max,i} > 0 \\ (N_{\text{floor},i} \cdot \ell_{i,\text{ft}} \cdot w_{i,\text{ft}}) / \text{usableFloor} & \text{if } G_{\max,i} = 0 \end{cases}$
   - $\text{floorFillPct} = \text{totalGridFraction} \times 100$
   - **DEFECTIVE LINE (`calculators.ts:259-260`):**
     $$\text{gridEquivalentSqFt} = \text{totalGridFraction} \times \text{usableFloor}, \quad \text{usableFloorSqFt} = \text{gridEquivalentSqFt}$$

### 2. Independently Verified Worked Examples & Confirmed Discrepancies

#### Discrepancy 1 (P0 — Lead 7.1 Confirmed): Default `FMCG Carton` Preset on `32ft SXL`
- **Inputs:** `450` cartons of `60 × 40 × 40 cm`, `18 kg`, `stackable = true`, `maxLayers = 5`, `efficiency = 85%`, `targetTruckId = "32ft-sxl"` (`32 × 8 × 8 ft`, `floorSqFt = 256`, `grossCft = 2048`, `typicalPayloadMt = 8.5`).
- **Independent Step-by-Step Verification:**
  1. Carton in feet: $1.968504 \times 1.312336 \times 1.312336\text{ ft} = 3.390208\text{ CFT}$.
  2. Total Volume: $450 \times 3.390208 = 1,525.59\text{ CFT}$ (`1526 CFT`), $1525.59 / 35.3147 = 43.20\text{ CBM}$ (`43.2 CBM`). (**Matches UI**)
  3. Total Weight: $450 \times 18 = 8,100\text{ kg} = 8.10\text{ MT}$; Weight Fill = $8.10 / 8.50 = 95.29\%$ (`95.3%`). (**Matches UI**)
  4. Usable Volume at 85%: $2048 \times 0.85 = 1,740.8\text{ CFT}$; Volume Fill = $1525.59 / 1740.8 = 87.64\%$ (`87.6%`). (**Matches UI**)
  5. Required Floor Stacks: $L_{\text{height}} = \lfloor 8 / 1.312336 \rfloor = 6 \implies L_{\text{eff}} = \min(5, 6) = 5 \implies N_{\text{floor}} = \lceil 450 / 5 \rceil = 90$ stacks.
  6. Raw Carton Stack Area: $90 \times (1.968504 \times 1.312336) = 90 \times 2.583339 = 232.50\text{ sq ft}$ (`233 sq ft`).
  7. 2D Floor Grid Capacity on $32 \times 8\text{ ft}$: $\lfloor 32 / 1.968504 \rfloor \times \lfloor 8 / 1.312336 \rfloor = 16 \times 6 = 96$ stacks (occupying $96 \times 2.583339 = 248.0\text{ sq ft}$ out of $256\text{ sq ft}$).
  8. True 2D Stack Utilization: $90 / 96 = 93.75\%$ (`93.8%`).
  9. **What `calculators.ts:259` Actually Computes:**
     $$\text{gridEquivalentSqFt} = \frac{90}{96} \times (256 \times 0.85) = 0.9375 \times 217.6 = 204.0\text{ sq ft}$$
  10. **What `Container32ftCalculator.tsx:558-559` Displays:**
      `93.8% (204 capped vs 233 required sq ft)`
- **Why This Fails Audit:**
  - `204 sq ft` is **NOT** the truck's floor capacity — it is `93.75%` of `217.6 sq ft` (the cargo's *own* scaled usage), yet the label calls it `"204 capped"` and contrasts it against `"233 required sq ft"`!
  - As noted in Lead 7.1, any user dividing `204 / 233` gets `87.55%` (or `233 / 204 = 114.2%` overflow!), making **`93.8%`** look broken.
  - **Clean Fix:** Track and expose `usedFloorPositions` (`90`) and `maxFloorPositions` (`96`) for single-SKU loads (`"93.8% (90 of 96 floor stacks · 233 of 256 gross sq ft)"`) and for multi-SKU loads display `"233 sq ft cargo footprint on 256 sq ft deck (93.8% 2D grid fill)"`.

#### Discrepancy 2 (P1): Preset #2 (`Standard Pallet 1200×1000×1200 mm`) Over-Predicts 18 Pallets on `8.0 ft` External Width
- **Inputs:** `18` Indian Standard Pallets (`1200 × 1000 × 1200 mm`, `650 kg`, `Non-Stackable`), `targetTruckId = "32ft-mxl"`.
- **Actual Code Output:**
  - `1200 mm = 3.9370 ft`, `1000 mm = 3.2808 ft`.
  - Using `widthFt = 8.00` (`2,438.4 mm`): `fitOrient2 = Math.floor(32 / 3.2808) * Math.floor(8.00 / 3.9370) = 9 * 2 = 18` pallets -> **`100.0%` Fits in 1 × 32ft MXL**!
- **Real-World Physical Outcome:**
  - Indian CMVR Rule 93 caps **external** vehicle width at `2.60 m` (and standard fabricated 32ft container bodies are `8 ft = 2.438 m` **external**, leaving **`~7.60–7.70 ft (2,316–2,347 mm)` internal clear width** — confirmed by the code's own `doorWidthFt = 7.60 ft` at `calculators.ts:151` and PDF footnote at `Container32ftCalculator.tsx:214`!).
  - Two `1,200 mm` sides require `2,400 mm + ~30 mm clearance = 2,430 mm > 2,330 mm` internal width -> **Physically impossible!**
  - Only the `1,000 mm` side fits 2-wide (`2 × 1,000 = 2,000 mm`), giving `Math.floor(31.5 / 3.937) = 8` rows × `2` wide = **16 pallets max** (`18` pallets requires **2 trucks** or double-stacking 2 pallets!).

#### Discrepancy 3 (P1): Packing Efficiency (`50%` vs `100%`) Ignored by 2D Floor Fill
- **Inputs:** Preset #2 (`16` non-stackable pallets), change `Packing Efficiency (%)` from `85%` to `55%`.
- **Actual Code Output:**
  - `floorFillPct` stays **`88.9%`** (`16/18`) at `55%`, `85%`, and `100%`!
  - Meanwhile `truckFloorSqFt` changes from `202 sq ft` (at `85%`) to `131 sq ft` (at `55%`), printing `"88.9% (131 capped vs 207 required sq ft)"` — claiming `207 sq ft` fits inside a `131 sq ft` cap at `88.9%`!

#### Discrepancy 4 (P2): Zero-Dimension Input (`length = 0`) Silently Produces `0 CFT` & `"Fits"`
- **Inputs:** Default 450 cartons (`18 kg`), user clears `Length` (`0`).
- **Actual Code Output:** `totalCft = 0 CFT`, `Volume Fill = 0.0%`, `Deck Floor Fill = 0.0%`, `Weight Fill = 95.3%`, `Recommended = 32ft SXL Container`, **zero error banner**.

---

## E. Business Logic Audit

1. **SXL vs MXL Payload & Tare Realism (`calculators.ts:122-146` vs `indian-trucks-master.ts:183-239`):**
   - `32ft-sxl`: `typicalPayloadMt = 8.5` (matches `7.5–9.0 MT` market band on 16.2–16.4T GVW minus 7.5–8.5T closed-container tare).
   - `32ft-mxl`: `typicalPayloadMt = 16.5` (matches `16.0–17.5 MT` on 28.0T GVW 10-wheeler minus 10.5–11.5T tare; older 25T GVW BS4 32ft MXL models carry `14–15 MT`, so showing `"14–17.5 MT"` range note is helpful for spot market bookings).
   - `32ft-hq`: `typicalPayloadMt = 15.0` (accurate because taller 9.5 ft high-cube container body adds ~0.8–1.2 MT tare weight).
2. **Internal Clear Dimensions vs Nominal Commercial Names:**
   - In Indian trucking, `"32×8×8 ft"` is the market name, while actual **internal clear** dimensions are approximately `31.5 × 7.65 × 7.75 ft` (with rear door aperture `~7.55 × 7.50 ft`). Using nominal `32.0 × 8.0 × 8.0` for 2D discrete pallet geometry causes systematic false-positives at exact multiples of `4 ft` (`1200 mm`) and `8 ft` (`2400 mm`).
3. **Missing Mixed-Chassis Split Suggestion:**
   - Look at FAQ #5 (`Container32ftCalculator.tsx:287`): *"compare splitting across two smaller trucks vs. booking a 32ft MXL + 19ft combination."*
   - **Actual Code (`calculators.ts:264`):** Only computes homogeneous `trucksNeeded` (`2 × 32ft MXL` or `2 × 22ft`), never suggesting a cost-optimal `1 × 32ft MXL + 1 × 17ft/19ft` tail-load combination when `trucksNeeded = 2` at `115%` fill!
4. **No Bottom-Layer Crush Weight Check:**
   - Stacking `maxLayers = 8` of `40 kg` boxes puts `7 × 40 = 280 kg` compressive load on the bottom corrugated carton — no caution badge is shown for high layer-weight combinations.

---

## F. Regulatory & Compliance Audit

- **Jurisdiction:** India — **Central Motor Vehicles Rules (CMVR), 1989 Rule 93** (Overall Vehicle Dimensions) & **MoRTH S.O. 3467(E)** (GVW limits).
- **FAQ #4 Accuracy Check (`Container32ftCalculator.tsx:280`):** References *"CMVR 4.52 m closed-body height rules"*. Under **CMVR Rule 93(4)**, normal rigid goods vehicles are capped at `3.8 m` overall height (`4.0 m` for ISO series 1AA/1CC High-Cube containers and specific notified closed-body/car-carrier categories up to `4.52 m` / `4.75 m` under AIS-093 / Rule 93 sub-clauses). Wording is reasonable as a route-clearance reminder, though internal `9.5 ft` (`2.90 m`) + `~1.15 m` chassis floor height = `~4.05 m` total vehicle height.

---

## G. Output Audit

1. **Right-Hand Sticky Live Capacity Card (`Container32ftCalculator.tsx:508-631`):**
   - Clear 2-KPI header (`Total Volume` CFT/CBM/units + `Total Cargo Weight` MT/kg/density), 3 utilization bars (`Volume`, `Deck Floor`, `Weight`), conditional clearance warnings (`Height`, `Length`, `Width`, `Door`), and `Recommended Best-Fit Chassis` LCD with `Benchmark Rate` CTA.
   - **P0 Output Defect:** `Deck Floor Fill` label (`558-559`) prints `"204 capped vs 233 required sq ft"`.
2. **Copy / WhatsApp Summary (`165-172`) & PDF Download (`178-218`):**
   - Both embed the defective `Floor: 204 sq ft capped vs 233 sq ft required` line.
   - **PDF Omission:** `handleDownloadPdf` does **not** include an `"Itemized Cargo SKUs"` section in `sections[]`! A logistics manager downloading a 5-SKU Load Plan PDF gets only aggregate totals (`Total Units: 520 across 5 SKU(s)`), with **none of the 5 SKU dimensions, quantities, or stack limits** printed in the PDF!
   - Also does not check `hasUnsupportedPdfChars` (`tool-pdf.ts:41`) if user typed Hindi SKU names.

---

## H. UI/UX & Accessibility Audit

1. **Inaccessible Interactive Comparison Table (`Container32ftCalculator.tsx:652-691`):**
   - `<tr>` uses `onClick={() => setTargetTruckId(row.truck.id)}` with no `tabIndex={0}`, no `onKeyDown` (`Enter`/`Space`), and no `aria-selected` or button inside the first cell. Keyboard-only and screen-reader users cannot inspect chassis rows.
2. **Missing ARIA Attributes on Meters & Presets:**
   - 3 utilization progress bars (`542, 562, 577`) lack `role="progressbar"` and `aria-valuenow`.
   - 5 preset buttons (`321`) lack `aria-pressed`.
3. **`ToolNumberInput` Mid-Keystroke `min={50}` Clamping UX (`497`):**
   - Editing `Packing Efficiency (%)` from `85` to `75` clamps the first typed digit `"7"` immediately to `50` in live calculations while draft shows `"7"`, jumping abruptly from `50%` to `75%` on the second keystroke.
4. **SKU Preset Overwrite Hazard:**
   - If a user painstakingly enters 4 Cargo SKUs and clicks a Preset pill thinking it *adds* a preset SKU, `applyPreset` (`146-151`) **wipes out all 4 SKUs** and replaces `items` with `[preset]` in 1 click without undo or `"Add From Preset"` option!

---

## I. Interaction Audit

- **Add / Remove SKU (`129-144`):** Cleanly caps at 6 SKUs and prevents deleting the final SKU (`items.length <= 1`).
- **Benchmark Rate Handoff (`174-176, 624-629`):** Navigates to `/free-tools/freight-rate-calculator?truck=32ft-sxl&payload=8.1`. *(Cross-tool check for Step 3: confirm `FreightRateCalculator.tsx` parses both `truck` and `payload` URL params!)*
- **Reset (`153-158`):** 2-click confirmation in `ToolActionBar` restores default `FMCG Carton`, `85%`, `32ft-sxl`, and `activePresetIdx = 0`. Missing `onClearBlank` for starting an empty 1-SKU form.

---

## J. Edge-Case Audit Matrix

| Edge Case | Input Tested | Actual Behaviour | Expected Behaviour | Severity |
|---|---|---|---|---|
| Default carton preset (`Lead 7.1`) | `450 × 60×40×40 cm, maxLayers=5, 85%` | Displays `93.8% (204 capped vs 233 required sq ft)` | Display `93.8% (90 of 96 floor stacks · 233 of 256 sq ft)` | **P0** |
| `18 × 1200×1000 mm` pallets on `32ft MXL` | Preset #2 with `qty = 18` | Reports `100.0% Fits` (`2 × 1200 mm` across `8.0 ft` nominal width) | Use realistic internal clear width `7.65 ft (2.33 m)` -> `16` pallets max/truck (`112.5%`, 2 trucks) | **P1** |
| Zero dimension (`length = 0` or `height = 0`) | Clear `Length` to `0` | SKU skipped in volume/floor (`0 CFT`, `0%` space), counted only in weight! | Show inline rose validation `"Enter L × W × H > 0"` and disable recommendation until valid | **P1** |
| `Packing Efficiency` changed `50%` -> `100%` on pallets | Preset #2, vary efficiency | `floorFillPct` stays frozen at `88.9%` while `capped sq ft` jumps `114` -> `228` | Decouple discrete 2D pallet grid from continuous efficiency or apply aisle-gap factor consistently | **P1** |
| `maxLayers = 10, 11, 12` on tall box (`120 cm` high) | `qty=100, 120×100×120 cm, stackable=yes, maxLayers=10` | `anyHeightRestricted` (`maxLayers < 10`) becomes `false` -> `effectiveSpacePct` ignores `floorFillPct` (`555%` floor overflow ignored in Space Fill column!) | Check `row.heightConstrained` (`heightLayers < qty` or physical height limit) in `effectiveSpacePct`! | **P1** |
| Multi-SKU reload from `localStorage` | Edit 3 SKUs, refresh browser | `activePresetIdx` resets to `0`, highlighting `"FMCG Carton"` preset button | Derive active preset by comparing `items` against `cargoPresets` (or default `null` on hydrated edit) | P2 |
| Download PDF with 4 SKUs | Click `Download Load Plan PDF` | PDF prints totals only; individual 4 SKU rows are omitted | Include `"Cargo SKU Breakdown"` table section in PDF | P2 |

---

## K. Missing Features & Improvement Opportunities

- **Essential Missing Features:**
  1. **True Internal Clear Dimensions** (`~31.5 × 7.65 × 7.75 ft` for 32ft SXL/MXL; toggleable `"Nominal (32×8×8)"` vs `"Practical Internal Clear (31.5×7.65×7.75)"` or realistic internal defaults) so `1200×1000 mm` pallet counts match real Indian loading docks (`16` floor pallets, not `18`).
  2. **Honest 2D Stack Position & Gross Deck Area Display** (fixing Lead 7.1 permanently).
  3. **Itemized SKU Table inside the Downloaded Load Plan PDF.**
- **Important Improvements:**
  4. **`+ Add From Preset` dropdown/mode** so users can combine `Standard Pallets` + `200L Drums` + `FMCG Cartons` in one multi-SKU load without wiping existing SKUs.
  5. **Tail-Load Split Suggestion** when `1 < trucksNeeded <= 2` (e.g., `"1 × 32ft MXL + 1 × 17ft Eicher saves ~25% vs 2 × 32ft MXL"`).
- **Optional Enhancements:**
  6. Simple top-down 2D SVG deck preview showing pallet/stack grid inside the target truck (reusing the clean SVG pattern already built in Tool 10 `ContainerPalletLoadCalculator.tsx`).

---

## L. Recommended Improvements

| ID | Priority | Current Problem | Recommended Behaviour | Expected Benefit | Acceptance Criteria |
|---|---|---|---|---|---|
| `C32-01` | **P0** | `gridEquivalentSqFt = totalGridFraction * usableFloor` outputs `204 sq ft capped vs 233 sq ft required` alongside `93.8%` (`Lead 7.1`), and `efficiency` mutates `capped sq ft` without affecting `floorFillPct`. | Return `usedFloorStacks`, `maxFloorStacks`, `cargoFootprintSqFt` (`232.5`), and `grossDeckSqFt` (`256`) from `evaluateTruckCapacity`; display `"93.8% (90 of 96 floor stacks · 233 / 256 sq ft deck)"` for single-SKU and `"93.8% 2D grid fill (233 / 256 sq ft deck)"` for multi-SKU across UI, Copy/WhatsApp, and PDF. | Eliminates the contradictory math reported in Lead 7.1 across every output surface. | Default load displays `93.8% (90 / 96 floor stacks · 233 / 256 sq ft)` with zero `"204 capped"` contradiction. |
| `C32-02` | **P1** | `indianContainerTrucks` uses nominal external `widthFt = 8.00 (2,438 mm)` for 2D grid math, falsely fitting `2 × 1200 mm` sides abreast (`18` pallets instead of `16`). | Add explicit `internalLengthFt`, `internalWidthFt` (`7.65 ft = 2.33 m` on 32ft closed bodies), and `internalHeightFt` (`7.75 ft`) to `IndianContainerTruck` and use internal clear dims for 2D grid & unit-fit checks while displaying nominal class label (`32×8×8 ft nominal · 31.5×7.65×7.75 ft clear`). | Prevents stranding 2 pallets on real dispatches. | Preset #2 (`1200×1000 mm`, non-stackable) fits max `16` floor pallets (`16/16 = 100%`) in 1 × 32ft MXL, and `18` pallets triggers `2 trucks`. |
| `C32-03` | **P1** | `anyHeightRestricted` (`maxLayers < 10`) drops `floorFillPct` when `maxLayers >= 10` even if box height caps layers to `1`, and `L/W/H = 0` silently skips SKUs. | Always define `effectiveSpacePct = Math.max(volumeFillPct, floorFillPct)` (since a load cubes out if *either* usable volume *or* 2D stackable floor grid overflows!), and flag any SKU with `length <= 0 \|\| width <= 0 \|\| height <= 0` with an inline rose alert. | Eliminates false `"Fits"` verdicts on `maxLayers >= 10` and `0`-dimension SKUs. | `120×100×150 cm, qty=50, maxLayers=12` flags floor overflow (`>100%`); `length=0` renders inline validation banner. |
| `C32-04` | **P2** | PDF omits per-SKU rows; `activePresetIdx` desyncs on reload; preset click overwrites multi-SKU list; comparison table rows lack keyboard accessibility. | Add `"Cargo SKU Breakdown"` section to `handleDownloadPdf`; compute `activePresetIdx` from `items` (or `null`); add `"+ Add Preset SKU"` option when `items.length < 6`; make comparison table rows keyboard-selectable (`tabIndex={0}`, `onKeyDown`, `aria-selected`) and add `role="progressbar"` to meters. | Complete dispatch-ready PDF, safe multi-SKU preset workflow, full WCAG keyboard navigation. | Downloaded PDF lists every SKU row; keyboard `Tab` + `Enter` selects chassis rows in comparison table. |

---

## M. Microscopic Implementation Roadmap (Phase 3 Tasks)

| Task ID | File Path | Function / Component | Exact Code-Level Change Required | Dependencies | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `C32-T1` | `src/lib/tools/calculators.ts` | `IndianContainerTruck` (`84`), `indianContainerTrucks` (`95`), `evaluateTruckCapacity` (`201`) | Add `clearLengthFt`, `clearWidthFt`, `clearHeightFt` to all 8 chassis (`31.5 × 7.65 × 7.75` for 32ft SXL/MXL, `31.5 × 7.65 × 9.25` for 32ft HQ); compute 2D grid (`fitOrient1`, `fitOrient2`, `heightLayers`) against clear internal dims; return `usedFloorStacks`, `maxFloorStacks`, `grossDeckSqFt: truck.floorSqFt` instead of `gridEquivalentSqFt`; replace `anyHeightRestricted` branch with unconditional `effectiveSpacePct = Math.max(volumeFillPct, floorFillPct)`; expose `hasInvalidDims` when any SKU has `length <= 0 \|\| width <= 0 \|\| height <= 0`. | None | Unit tests: (1) 450 cartons `60×40×40 cm` -> `usedFloorStacks=90, maxFloorStacks=96` (or clear-dim exact grid), `grossDeckSqFt=256`; (2) `1200×1000 mm` non-stackable pallets on 32ft MXL -> `maxFloorStacks=16`; (3) `maxLayers=12` tall cargo still enforces `floorFillPct`. |
| `C32-T2` | `src/pages/resources/Container32ftCalculator.tsx` | `summaryText` (`165`), `handleDownloadPdf` (`178`), Floor Fill meter (`556`), invalid-dim alert | Replace `"capped vs required sq ft"` string in UI, summaryText, and PDF with stack-count + gross deck sq ft wording; add `"Cargo SKU Breakdown"` section to `handleDownloadPdf` + `hasUnsupportedPdfChars` notice; show rose validation banner when `result.hasInvalidDims` is true. | `C32-T1` | Snapshot/DOM test verifies zero `"capped vs"` text anywhere; PDF sections contain every SKU row. |
| `C32-T3` | `src/pages/resources/Container32ftCalculator.tsx` | Presets (`107, 146, 316`), Comparison Table (`652`), Progress Bars (`542–583`) | Derive `activePresetIdx` via `useMemo` matching single-SKU `items[0]` to `cargoPresets`; add `"Append Preset"` button/toggle; add `aria-pressed` to presets, `role="progressbar"` + `aria-valuenow` to bars, and `tabIndex={0}` + `onKeyDown` (`Enter`/`Space`) to comparison `<tr>` rows. | `C32-T2` | Reloading custom 2-SKU state shows `activePresetIdx === null`; keyboard Enter switches `targetTruckId`. |
