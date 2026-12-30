# Tool 03 Audit: India Axle Load & GVW Limit Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** India Axle Load & GVW Calculator (`India Truck Axle Load & GVW Limit Calculator (MoRTH)`)
- **Public URL:** `https://zaftys.com/free-tools/axle-load-gvw-calculator`
- **Catalog Entry:** `src/lib/free-tools-catalog.ts:35-44` (`slug: "axle-load-gvw-calculator"`, `category: "Load & Compliance"`)
- **Source Code Locations (100% Inspected):**
  - Page Component & SVG Schematic: `src/pages/resources/AxleLoadGvwCalculator.tsx` (lines `1–688`)
  - Calculation Engine & 20-Config Master: `src/lib/tools/calculators.ts` (`morthAxleConfigs`, `calculateAxleGvw`, lines `322–572`)
  - 39-Model OEM Reference Directory: `src/components/resources/TruckMasterBrowser.tsx` (`1–292`) + `src/lib/tools/indian-trucks-master.ts` (`1–821`)
  - Shared Dependencies: `ToolPageLayout.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "amber"`)
- **Current Purpose:** Verify Indian commercial vehicle legal Gross Vehicle Weight (GVW) / Gross Combination Weight (GCW), net legal payload after road-ready tare, weighbridge slip compliance, 5% calibration tolerance exposure, and Motor Vehicles Act Section 194(1) statutory overload fines.
- **Advertised Functionality:**
  - 20 vehicle/axle configurations across LCV/ICV, 32ft SXL/MXL containers, 6W–18W rigid trucks, and 30.5T–55T tractor-trailers + 39-model OEM lookup table.
  - Two operating modes (`Plan Load: Tare + Cargo` and `Verify Weighbridge Slip`), `MT` / `kg` unit toggle, RC book GVW override, pneumatic suspension allowance, dynamic SVG axle schematic, Section 194(1) fine breakdown, legal vehicle upgrade recommender, and downloadable RTO Report PDF.
- **Actual Implemented Functionality:**
  - Core GVW subtraction, IEEE-754 epsilon-guarded Section 194(1) `Math.ceil` excess-tonne billing, weighbridge mode sync, and OEM browser all run smoothly in-browser (`zaftys_tool_axle_gvw_v1`).
  - **CRITICAL / HIGH MICROSCOPIC FINDINGS (Leads 7.2 & 7.3 Confirmed + 5 New Code Bugs):**
    1. **Double-Counted Pneumatic Statutory Ceiling Breaches MoRTH S.O. 3467(E) (`calculators.ts:411, 424, 466, 516-519`):** `morthStatutoryCapMt` (`19.0T` for 6W, `28.5T` for 10W, `47.5T` for 16W) *already* reflects the maximum statutory ceiling with pneumatic suspension, **yet `calculateAxleGvw` adds `+1 MT` on top of `morthStatutoryCapMt`**, producing **illegal `19.5 MT` and `20.0 MT` 2-axle 6-wheelers (`13.0T` single rear axle!)**, **`29.0 MT` 3-axle 10-wheelers (`> 28.5T` cap)**, and **`48.5 MT` 5-axle 16-wheelers (`> 47.5T` cap)**!
    2. **Flat `+1 MT` Per Vehicle vs Per Qualifying Axle (`Lead 7.3` — `calculators.ts:346-499` vs FAQ #5 at `AxleLoadGvwCalculator.tsx:422`):** FAQ #5 states `+1 MT per eligible rear axle`, whereas `pneumaticBonusMt` is hardcoded to `1` across multi-axle configs and dumped onto the final axle group in `AxleSchematicSvg` (`line 49`) — even when `rcGvwOverride` has capped total GVW below base!
    3. **`kg` Mode Unit Trap on `Registered RC GVW Override (MT)` (`AxleLoadGvwCalculator.tsx:444-503`):** Switching `Weight Unit` to `kg` converts Tare and Cargo to `kg`, **but leaves `rcGvwOverride` hardcoded in `MT`**! Typing `25000` (meaning `25,000 kg` derated RC) is parsed as `25,000 MT` -> capped to `28.0 MT`, silently hiding a `3.0 MT` (`₹26,000` fine) overload! Furthermore, typing `"25,000"` with a comma makes `Number("25,000") = NaN` -> silently ignored with zero error!
    4. **5% Tolerance Fine Framing Mismatch in Copy/WhatsApp Summary & Line-Item Rows (`Lead 7.2` — `AxleLoadGvwCalculator.tsx:236, 626-649`):** While the bottom pill (`line 646`) and PDF (`line 274`) show `₹0 (within 5% tol.) / ₹22,000 strict`, the two rows directly above it (`lines 626-634`) unconditionally display `Base Statutory Fine: ₹20,000` + `Excess Fine: ₹2,000`, and `summaryText` (`line 236`) sends `Sec 194(1) Fine Exposure: ₹22,000 + offloading` on WhatsApp without mentioning the 5% tolerance!
    5. **Wrong Master Config Mapping on `Blue Energy BEM 5548e EV` (`indian-trucks-master.ts:675`):** Maps a 5-axle 18W (`4×2 + 3A`) tractor-trailer to `tr-6a` (6-axle 22W schematic).
    6. **Dead Helper Functions (`AxleLoadGvwCalculator.tsx:76-87`):** `massInputValue` and `massFromInput` are unused dead code.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 4-Category Filter Strip (`All (20)`, `LCV/ICV & 32ft`, `Rigid`, `Trailers`) | **Partially implemented** | `AxleLoadGvwCalculator.tsx:177-182, 241-246, 362-375` | Clicking a specific category immediately overwrites the user's current `tareMt`, `cargoMt`, and `rcGvwOverride` with the first vehicle in that category; lacks `aria-pressed`. |
| 2 | 20-Config MoRTH Dropdown (`scv-4w` to `tr-6a`) | **Fully implemented** | `AxleLoadGvwCalculator.tsx:391-409`, `calculators.ts:322-503` | Grouped cleanly into 3 `<optgroup>` sections. |
| 3 | `Plan Load (Tare + Cargo)` vs `Verify Weighbridge Slip` Mode | **Fully implemented** | `AxleLoadGvwCalculator.tsx:118-133, 412-431, 456-481` | Bi-directionally syncs `grossSlipMt = tare + cargo` and warns in rose text if `grossSlipMt < tareMt` (`line 475`). |
| 4 | `MT` / `kg` Display Unit Switcher | **Broken / Misleading** | `AxleLoadGvwCalculator.tsx:135, 433-505` | Converts `tareMt`, `cargoMt`, and `grossSlipMt`, **but does NOT convert `rcGvwOverride` (`MT` only)**, is not persisted in `localStorage`, and rounds `kg` to integers (`Math.round(mt * 1000)`). |
| 5 | Registered RC GVW Override (`MIN(RC, MoRTH)`) | **Partially implemented** | `AxleLoadGvwCalculator.tsx:485-504`, `calculators.ts:523-526` | Raw `<Input type="text">` without comma stripping (`"28,000"` -> `NaN` -> silently ignored!), negative check (`"-25"` -> ignored!), or `kg` unit awareness. |
| 6 | Pneumatic Suspension Bonus Checkbox & SVG Schematic | **Broken (P1 — Lead 7.3)** | `AxleLoadGvwCalculator.tsx:18-72, 517-536`, `calculators.ts:513-520` | Double-counts `+1 MT` above `morthStatutoryCapMt` (`6w-19t` reaches illegal `20.0T`, `10w-3a` reaches `29.0T > 28.5T`); flat `+1T` instead of per-qualifying-axle; SVG distorts axle split when `rcGvwOverride` is active. |
| 7 | 5% Tolerance Zone & Sec 194(1) Penalty Engine | **Partially implemented (P1 — Lead 7.2)** | `calculators.ts:534-548`, `AxleLoadGvwCalculator.tsx:235-237, 271-277, 621-650` | Bottom summary pill & PDF distinguish `₹0 (within 5% tol.) / ₹... strict`, **but** itemized fine lines (`626-634`) and WhatsApp/Copy `summaryText` (`236`) report full strict fine + offloading unconditionally. |
| 8 | Smallest Legal Truck Upgrade Recommender | **Fully implemented** | `calculators.ts:550-561`, `AxleLoadGvwCalculator.tsx:653-665` | Sorts ascending by `gvwMt`, prefers same category, accounts for `Math.max(tare, c.typicalTareMt)`. **Minor gap:** Ignores `pneumatic` option on candidate upgrades and cannot suggest multi-truck split when `cargo > 41 MT` (`55T` max trailer exceeded -> `legalUpgrade = null` silently!). |
| 9 | 39-Model `TruckMasterBrowser` Integration (`Load in Calc`) | **Partially implemented** | `AxleLoadGvwCalculator.tsx:188-200, 670-673`, `TruckMasterBrowser.tsx:1-292` | `BEM 5548e EV` (`5A 18W`) maps to `tr-6a` (`6A 22W`); search & OEM `<select>` inside `TruckMasterBrowser` lack accessible labels; `selectedModelLabel` is lost on browser refresh (not stored in `AxleState`). |
| 10 | Per-Axle Weighbridge Distribution Check | **Missing** | PDF footnote `284` mentions axle caps only | Cannot verify whether front steer (`>7.0T`) or drive axle (`>11.5T`) is overloaded when total GVW is legal. |

---

## C. Input-Field Audit (All 10 Controls + 3 Directory Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Formula / Output Usage & Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Category Filter Pills (×4) | `category` (local) | `363` `<button>` | enum | `"All"` | — | 4 categories | Filters `groupedConfigs` and auto-resets form to first config in category (`177`). Missing `aria-pressed`. |
| 2 | Vehicle / Axle Configuration | `configId` | `395` `<select>` inside `<label>` | `string` | `"10w-3a"` | — | 20 configs | Selects `AxleConfigSpec` and resets `tareMt`, `cargoMt`, `grossSlipMt`, `rcGvwOverride` (`166-175`). |
| 3 | Operating Mode (`Plan Load` / `Verify Weighbridge Slip`) | `mode` | `413–430` 2 `<button>` | enum | `"plan"` | — | `"plan" \| "weighbridge"` | Switches between direct `cargoMt` input and `effectiveCargoMt = max(0, grossSlipMt - tareMt)`. Missing `aria-pressed`. |
| 4 | Weight Unit (`MT` / `kg`) | `massUnit` (local) | `436–449` 2 `<button>` | enum | `"MT"` | — | `"MT" \| "kg"` | Scales Tare, Cargo, Gross by `1000` (`kg`), **but leaves `rcGvwOverride` in `MT`!** Missing `aria-pressed`. |
| 5 | Unladen / Tare Weight | `tareMt` | `456` `<ToolNumberInput id="axle-tare-input">` | `number` | `9.5` | `MT` or `kg` | `min={0}`, `integer={massUnit==="kg"}` | Subtracted from `legalGvwMt` for `netLegalPayloadMt` and added to `cargoMt` in `plan` mode. **Defect:** `tareMt > legalGvwMt` clamps `netLegalPayloadMt` to `0` with no warning that Tare exceeds GVW! |
| 6 | Planned Cargo Weight *(Plan mode)* | `cargoMt` | `471` `<ToolNumberInput>` inside `<label>` | `number` | `18.0` | `MT` or `kg` | `min={0}`, `integer={massUnit==="kg"}` | Added to `tareMt` for `grossLoadedMt`. |
| 7 | Weighbridge Gross Weight *(Weighbridge mode)* | `grossSlipMt` | `484` `<ToolNumberInput id="axle-gross-input">` | `number` | `27.5` | `MT` or `kg` | `min={0}`, rose inline error if `< tareMt` | Computes `effectiveCargoMt = max(0, grossSlipMt - tareMt)`. **Subtle defect:** When `grossSlipMt < tareMt` (e.g. `gross = 5 MT`, `tare = 9.5 MT`), error text shows, **but** `effectiveCargoMt` becomes `0` and `grossLoadedMt = tare + 0 = 9.5 MT` (ignoring the user's `5 MT` slip in the right-hand card!). |
| 8 | Registered RC GVW Override (MT) | `rcGvwOverride` | `501` `<Input id="axle-rc-override" type="text" inputMode="decimal">` | `string` | `""` | **Hardcoded `MT`** | `Number(rcGvwOverride) \|\| undefined` | Overrides GVW up to `morthCeilingMt`. **Defects:** (1) Stays in `MT` when `massUnit === "kg"`; (2) Commas/spaces/text (`"28,000"`, `"27.5 MT"`) parse as `NaN` and are silently ignored; (3) `rcCap < tareMt` gives `0` legal payload with no warning. |
| 9 | Factory Pneumatic Suspension | `pneumatic` | `523` `<input type="checkbox">` inside `<label>` | `boolean` | `false` | — | Disabled when `pneumaticBonusMt === 0` | Adds flat `+1 MT` to **both** `gvwMt` and `morthStatutoryCapMt` (**Regulatory Bug!**). |
| 10 | `TruckMasterBrowser` Category / Search / OEM / `Load in Calc` | `category`, `query`, `oem` | `TruckMasterBrowser.tsx:83, 110, 123, 173, 236` | search / select | `"all"`, `""`, `"All OEMs"` | — | 39 OEM models | Search `<input type="search">` (`110`) and OEM `<select>` (`123`) have **zero `<label>` or `aria-label`**! |

---

## D. Mathematical & Calculation Audit

### 1. Exact Formulas (`src/lib/tools/calculators.ts:505-572`)
- $\text{absoluteStatutoryCap} = 55.0\text{ MT}$ (`Tractor-Trailer`) else $49.0\text{ MT}$.
- $\text{pneumaticAdd} = \text{pneumaticSuspension} ? \text{config.pneumaticBonusMt} : 0$.
- **Defective Ceiling Formula (`lines 516-520`):**
  $$\text{morthCeilingMt} = \min(\text{absoluteStatutoryCap}, \text{config.morthStatutoryCapMt} + \text{pneumaticAdd})$$
  $$\text{defaultPermittedMt} = \min(\text{morthCeilingMt}, \text{config.gvwMt} + \text{pneumaticAdd})$$
  $$\text{legalGvwMt} = \text{rcCap} > 0 ? \min(\text{rcCap}, \text{morthCeilingMt}) : \text{defaultPermittedMt}$$
- Weight & Tolerance Math (`lines 528-534`):
  - $\text{netLegalPayloadMt} = \max(0, \text{legalGvwMt} - \text{tare})$
  - $\text{grossLoadedMt} = \text{tare} + \text{cargo}$
  - $\text{excessMt} = \max(0, \text{grossLoadedMt} - \text{legalGvwMt})$
  - $\text{toleranceCapMt} = 1.05 \times \text{legalGvwMt}$
- Status Thresholds (`lines 536-541`):
  - `excessMt <= 0.001` -> `"Legal"`
  - `0.001 < excessMt` and `grossLoadedMt <= toleranceCapMt` -> `"Within 5% Tolerance Risk Zone"`
  - `grossLoadedMt > toleranceCapMt` -> `"Overloaded (Sec 194 Fine Exposure)"`
- Section 194(1) Fine Formula (`lines 545-548`):
  $$\text{baseFineInr} = \begin{cases} 20000 & \text{if } \text{excessMt} > 0.001 \\ 0 & \text{otherwise} \end{cases}$$
  $$\text{excessTonnesBilled} = \begin{cases} \lceil \max(0, \text{excessMt} - 10^{-9}) \rceil & \text{if } \text{excessMt} > 0.001 \\ 0 & \text{otherwise} \end{cases}$$
  $$\text{sec194FineInr} = \text{baseFineInr} + 2000 \times \text{excessTonnesBilled}$$

### 2. Independently Verified Worked Examples & Confirmed Discrepancies

#### Example 1 — Default `10w-3a` (`28.0T` Taurus, `9.5T` Tare, `18.0T` Cargo, Leaf Spring):
- Independent Calculation: `legalGvwMt = 28.0`, `netLegalPayload = 18.5`, `gross = 27.5`, `headroom = 0.50 MT`, `toleranceCap = 29.40 MT`, `fine = ₹0`.
- **Actual Output:** Exact match (`28.0 MT`, `27.5 MT`, `Headroom: 0.50 MT left`, `₹0 (Compliant)`).

#### Example 2 — Exact Boundary IEEE-754 Check (`1.00 MT` Excess: `29.2 MT` Gross vs `28.2 MT` RC Override):
- In raw floating point, `29.2 - 28.2 = 1.0000000000000036`, where naive `Math.ceil` would falsely bill `2` tonnes (`₹24,000`).
- With `Math.ceil(excessMt - 1e-9)` (`calculators.ts:546`), `1.0000000000000036 - 1e-9 = 0.9999999990000036` -> `Math.ceil = 1` tonne -> **`₹22,000`** (`₹20,000 + ₹2,000 × 1`). **Verified accurate!**

#### Discrepancy 1 (P1 — Lead 7.3 Confirmed): Illegal Statutory Ceilings When `Pneumatic Suspension` Checked
| Config ID | MoRTH S.O. 3467(E) Absolute Max GVW (Even With Pneumatic) | Actual `legalGvwMt` Output (`pneumatic = true`) | Over-Stated Illegal GVW | Root Cause (`calculators.ts:516-520`) |
|---|---|---|---|---|
| `6w-2a` (`18.5T 6W`) | **19.0 MT** (`7T` steer + `12T` pneumatic single rear) | **19.5 MT** (`morthCeilingMt = 20.0 MT`!) | **+0.5 MT illegal** | Adds `pneumaticBonusMt (1)` to `morthStatutoryCapMt (19.0)` instead of capping at `19.0`! |
| `6w-19t` (`19.0T 6W`) | **19.0 MT** (already at 2-axle ceiling!) | **20.0 MT** (`13.0T` single rear axle in SVG!) | **+1.0 MT illegal** | `pneumaticBonusMt` should be `0` on `19.0T` config, and `morthStatutoryCapMt` must be a hard cap! |
| `10w-3a` & `cont-32mxl` (`28.0T 10W`) | **28.5 MT** (S.O. 3467(E) Schedule Item I(iii) 3-axle rigid ceiling) | **29.0 MT** (`morthCeilingMt = 29.5 MT`!) | **+0.5 MT illegal** | Adds `+1` on top of `morthStatutoryCapMt: 28.5`! |
| `16w-5a` (`47.5T 16W`) | **47.5 MT** (`15T + 11.5T + 21T`, or `49T` only if pneumatic axles qualify & RC endorsed up to 49T rigid cap) | **48.5 MT** (flat `+1T` instead of per-qualifying pneumatic rear axle) | Mismodels per-axle `+1T` rule | Flat `pneumaticBonusMt: 1` instead of count of qualifying pneumatic axles (`0..3`) capped by `morthStatutoryCapMt`! |

#### Discrepancy 2 (P1): `AxleSchematicSvg` Distorts Axle Limits When `rcGvwOverride` + `pneumatic` Are Combined (`AxleLoadGvwCalculator.tsx:28-51`)
- **Inputs:** `10w-3a` (`7T` Front + `21T` Rear = `28T`), `rcGvwOverride = "25"`, `pneumatic = true`.
- **Actual SVG Output:** `nonPneumaticTarget = 25 - 1 = 24`, `scale = 24 / 28 = 0.8571` -> Front Steer displays `Max 6T (2W)`, Rear Tandem displays `Max 19T (8W)` (`18 + 1`). Toggling `pneumatic` changes the schematic's front-to-rear axle ratio (`6.2T / 18.8T` -> `6.0T / 19.0T`) even though `legalGvwMt` is fixed at `25.0 MT`!
- Even worse: on configs where `baseSum` of `axleGroups` already equals `gvwMt`, individual MoRTH axle-group statutory limits (`7.0T` steer, `11.5T` single rear, `21.0T` tandem) do **not** scale down proportionally just because an OEM RC GVW is derated! Scaling `7.0T` steer up or down proportionally misrepresents MoRTH per-axle limits.

#### Discrepancy 3 (P1 — Lead 7.2): 5% Tolerance WhatsApp/Copy Summary Contradicts Screen Verdict
- **Inputs:** `10w-3a` (`28.0 MT`), `tare = 9.5 MT`, `cargo = 19.0 MT` -> `gross = 28.50 MT` (`+0.50 MT` = `+1.79%`, inside `29.40 MT` 5% band).
- **Screen Bottom Pill (`line 646`):** `₹0 (within 5% tol.) / ₹22,000 strict`
- **Screen Rows Above Pill (`lines 626-634`):** `Base Statutory Fine: ₹20,000` + `Excess Tonnage Fine: ₹2,000` (unqualified!)
- **Copy / WhatsApp `summaryText` (`line 236`):** `Excess: 0.50 MT | Sec 194(1) Fine Exposure: ₹22,000 + offloading` (contradicts the `₹0 (within 5% tol.)` screen pill!).

---

## E. Business Logic Audit

1. **Road-Ready Tare Realism:** Excellent separation of OEM chassis vs road-ready fabricated body/trailer tare (`13–15 MT` combined tare on 55T tractor-trailers -> `40–42 MT` payload, preventing the common rookie mistake of quoting `45+ MT` payload on a 55T trailer).
2. **Missing Multi-Truck / ODC Handoff Above 55T GCW:**
   - If a shipper enters `cargoMt = 48 MT` on `tr-6a` (`55T` max trailer, `14T` tare -> `62 MT` gross), `legalUpgrade` is `null`! In `handleDownloadPdf` (`line 280`), look what prints when `legalUpgrade` is `null`:
     `["Recommended Upgrade", result.legalUpgrade ? ... : "Current configuration is legal"]`!!
     **WAIT A SECOND!! LOOK AT LINE 280 OF `AxleLoadGvwCalculator.tsx`!!**
     When `result.legalUpgrade` is `null` **BECAUSE THE LOAD EXCEEDS EVEN A 55T TRAILER (`62 MT > 55 MT`, `Overloaded`!)**, the downloaded RTO Report PDF prints:
     **`Recommended Upgrade: Current configuration is legal`** right underneath **`Compliance Status: Overloaded (Sec 194 Fine Exposure)`** and **`Estimated Sec 194(1) Fine: ₹34,000`**!!
     That is an undeniable **P1 PDF Logic Bug** at `AxleLoadGvwCalculator.tsx:280`! When overloaded with no single-truck upgrade (`cargo > ~41 MT`), it must recommend **splitting across 2 trucks or moving on a MoRTH ODC Modular Hydraulic Trailer (link to Tool 07)** — NEVER `"Current configuration is legal"`!
3. **Concentrated Steel Coil Axle Overload:** Even at `25 MT` gross on a `28 MT` truck, placing a single 16T steel coil too far forward or aft can breach the `7.0T` steer or `21.0T` tandem limit; an optional per-axle weighbridge check would serve ZAFTYS's core Maharashtra/Chhattisgarh steel shippers directly.

---

## F. Regulatory & Compliance Audit (MoRTH & Motor Vehicles Act)

1. **Primary Statutory Notifications (Verified):**
   - **MoRTH Notification S.O. 3467(E)** dated **16 July 2018** (issued under Section 58(1) of the Motor Vehicles Act, 1988 — revised maximum safe axle weights and GVW/GCW up to `49.0T` rigid and `55.0T` tractor-trailer).
   - **MoRTH Amendment Notification S.O. 3881(E)** dated **6 August 2018** (raised 2-tyre front steer axle limit to `7.0 tonnes` where tyre/OEM specification qualifies, and clarified twin-steer rigid categories).
   - **MoRTH Advisory No. RT-11028/11/2017-MVL** dated **7 November 2018** (read with **Section 113(3)** MV Act: up to **5% tolerance** on GVW strictly for weighbridge/WIM calibration and atmospheric variance in enforcement; does **not** authorize intentional +5% loading above RC GVW).
   - **Motor Vehicles (Amendment) Act, 2019 (Act 32 of 2019), effective 1 September 2019:**
     - **Section 194(1):** Minimum fine of **₹20,000** and **₹2,000 per additional tonne** of excess weight, together with liability to pay charges for off-loading of excess weight before proceeding.
     - **Section 194(2):** Flat **₹40,000** fine for any driver refusing to stop and submit vehicle for weighing.
2. **Confirmed Regulatory Implementation Errors to Fix:**
   - **Lead 7.3 (`Pneumatic Suspension`):** Under **S.O. 3467(E)**, the `+1 tonne` pneumatic suspension allowance applies **per qualifying pneumatic axle**, strictly **bounded by the category's maximum statutory GVW ceiling** (`19.0T` for 2-axle rigid, `28.5T` for 3-axle rigid, `36.0T` for 4-axle rigid, `43.5T`/`47.5T`/`49.0T` rigid max, `55.0T` tractor-trailer max) AND requires **endorsement on the vehicle's RC book**. It must **never** push `6w-2a` to `19.5T`, `6w-19t` to `20.0T`, or `10w-3a` to `29.0T`.
   - **Lead 7.2 (`5% Tolerance`):** Must be framed consistently across UI rows, WhatsApp summary, and PDF as `"₹0 under MoRTH 7-Nov-2018 5% weighbridge tolerance advisory (strict-enforcement / automated WIM worst-case exposure: ₹22,000)"`.

---

## G. Output Audit

1. **PDF Contradiction Bug (`AxleLoadGvwCalculator.tsx:280`):** Prints `"Current configuration is legal"` under `"Recommended Upgrade"` whenever `grossLoadedMt > 55 MT` (no larger standard truck exists -> `legalUpgrade === null`), even though status is `"Overloaded"`.
2. **Copy / WhatsApp `summaryText` (`lines 231-239`):** Omits `isTolerance` branch, reporting full strict fine + offloading on 5%-tolerance loads, and always formats weights in `MT` even if user toggled `kg`.
3. **Weighbridge Mode `< Tare` Output (`lines 203, 577`):** If `grossSlipMt = 5.0 MT` and `tareMt = 9.5 MT`, `Gross Loaded Weight` card shows `9.5 MT` (`tare + 0`) instead of invalidating the verdict until `grossSlipMt >= tareMt`.

---

## H. UI/UX & Accessibility Audit

1. **Unit Mismatch Trap (`kg` vs `MT` on `rcGvwOverride`, `lines 433-504`):** High-severity cognitive trap when `massUnit === "kg"` while `Registered RC GVW Override (MT)` remains in `MT`.
2. **Missing ARIA States:** Category buttons (`363`), Mode toggle (`413`), and `MT`/`kg` toggle (`436`) lack `aria-pressed`; GVW utilization progress bar (`610`) lacks `role="progressbar"` and `aria-valuenow`; `TruckMasterBrowser` search input (`110`) and OEM select (`123`) lack `<label>` / `aria-label`.
3. **Category Click Destroys Inputs (`177-182`):** Clicking `"Rigid (6W-18W)"` filter tab unexpectedly resets the user's entered cargo tonnage! Filtering the vehicle dropdown options should not wipe out the user's `cargoMt`.

---

## I. Interaction & Edge-Case Audit Matrix

| Edge Case | Input Tested | Actual Behaviour | Expected Behaviour | Severity |
|---|---|---|---|---|
| `6w-19t` + `Pneumatic = true` | Select 19T 6W, check Pneumatic | Shows `20.0 MT` legal GVW (`13T` single rear axle!) | Cap strictly at `19.0 MT` (`pneumaticBonusMt: 0` on `6w-19t`, cap `6w-2a` at `19.0 MT`) | **P1** |
| `10w-3a` + `Pneumatic = true` | Select 28T 10W, check Pneumatic | Shows `29.0 MT` legal GVW (`morthCeiling = 29.5 MT`) | Cap strictly at `28.5 MT` per S.O. 3467(E) | **P1** |
| Overload on `55T Trailer` (`cargo = 48 MT`) + Download PDF | `tr-6a`, `tare=14, cargo=48` | PDF prints `Status: Overloaded` AND `Recommended Upgrade: Current configuration is legal`! | Print `"Exceeds 55T max single-trailer GCW — split into 2 trucks or check ODC Modular Permit"` | **P1** |
| Switch `Weight Unit` to `kg` + enter `25000` in RC Override | `massUnit="kg"`, `rcGvwOverride="25000"` | Parses as `25,000 MT` -> caps at `28.0 MT` instead of `25.0 MT`, missing `3T` overload! | Accept `rcGvwOverride` in active `massUnit` using `ToolNumberInput` | **P1** |
| Comma in RC Override (`"27,500"` or `"27.5 MT"`) | Type `"27.5 MT"` | `Number("27.5 MT")` = `NaN` -> silently ignored! | Use `ToolNumberInput` so commas work and invalid text is blocked | **P1** |
| Within 5% Tolerance (`28.5 MT` on `28.0 MT`) + WhatsApp Share | `cargo = 19.0 MT` | WhatsApp text says `Fine Exposure: ₹22,000 + offloading` (no tolerance note) | Match UI/PDF: `₹0 (within 5% calibration tol.) / ₹22,000 strict worst-case` | **P1** |
| Load `Blue Energy BEM 5548e EV` from Directory | Click `Load in Calc` on BEM 5548e | Loads `tr-6a` (6-axle 22W schematic) for a 5-axle 18W truck | Map `blue-energy-5548e` to `tr-5a` (or dedicated `tr-5a-ev` 5-axle spec) | P2 |
| `tareMt > legalGvwMt` | `tare = 35 MT` on `28T` truck | `Net legal payload: 0.0 MT`, `Excess: +7.00 MT` without explaining Tare > GVW | Show inline rose warning `"Tare weight exceeds vehicle GVW"` | P2 |

---

## K. Missing Features & Improvement Opportunities

- **Essential Missing Features:**
  1. **Per-Qualifying-Axle Pneumatic Selector (`0..N` pneumatic rear axles)** bounded strictly by `morthStatutoryCapMt` (`19.0T`, `28.5T`, `36.0T`, `43.5T`, `47.5T`, `49.0T`, `55.0T`).
  2. **Multi-Truck / ODC Modular Fallback** when `grossLoadedMt > 55.0 MT` (deep-linking directly to Tool 07 `OdcPermitMatcher`).
- **Important Improvements:**
  3. **Optional Per-Axle Weighbridge Check** (enter front steer + rear axle-group weights to flag single-axle overloads even when total GVW is legal).
  4. **Preserve `cargoMt` when switching Vehicle Category / Config** (toggleable or preserve user-edited cargo tonnage so users can compare different trucks for the *same* 22 MT shipment!).

---

## L. Recommended Improvements

| ID | Priority | Current Problem | Recommended Behaviour | Expected Benefit | Acceptance Criteria |
|---|---|---|---|---|---|
| `AX-01` | **P1** | `calculateAxleGvw` adds `pneumaticBonusMt` on top of `morthStatutoryCapMt`, creating illegal `19.5T`/`20.0T` 6W and `29.0T` 10W ceilings, and uses flat `+1 MT` instead of qualifying pneumatic axles (`Lead 7.3`). | Keep `morthStatutoryCapMt` as the hard statutory ceiling (`morthCeilingMt = Math.min(absoluteStatutoryCap, config.morthStatutoryCapMt)` without adding `pneumaticAdd` on top!), set `pneumaticBonusMt = 0` on `6w-19t`, allow selecting count of qualifying pneumatic rear axles where applicable, and fix `AxleSchematicSvg` not to distort axle caps under `rcGvwOverride`. | 100% faithful compliance with MoRTH S.O. 3467(E) & S.O. 3881(E). | `6w-2a` + pneumatic = `19.0 MT` max; `6w-19t` pneumatic disabled (`19.0 MT`); `10w-3a` + pneumatic = `28.5 MT` max. |
| `AX-02` | **P1** | `rcGvwOverride` stays in `MT` when `massUnit === "kg"` and uses raw `<Input>` where commas/units silently become `NaN`; dead helpers `massInputValue`/`massFromInput` remain in file. | Convert `rcGvwOverride` to `ToolNumberInput` scaled by `massUnit` (`MT` / `kg`), persist `massUnit` & `selectedModelLabel` in `AxleState`, and delete dead helpers `lines 76-87`. | Eliminates silent `NaN` override drops and `1000×` `kg`-vs-`MT` overload misses. | Entering `25,000` in `kg` mode sets `25.0 MT` RC cap accurately. |
| `AX-03` | **P1** | PDF prints `"Current configuration is legal"` when overloaded above `55T` (`legalUpgrade === null`); 5% tolerance rows (`626-634`) and `summaryText` (`236`) omit tolerance framing (`Lead 7.2`). | Fix `legalUpgrade === null` branch in PDF & UI to check `result.status === "Legal"` vs `"Exceeds 55T max single-truck GCW — split load or check ODC Modular Permit"`; align itemized fine rows & `summaryText` with `₹0 (within 5% calibration tol.) / ₹... strict worst-case`. | Zero contradictory legal statements on RTO PDFs or WhatsApp shares. | `62 MT` on `55T` trailer prints split/ODC guidance in PDF; `28.5 MT` on `28T` truck includes 5% tolerance note in WhatsApp text. |
| `AX-04` | **P2** | `BEM 5548e` maps to `tr-6a` (6-axle); switching truck config overwrites user's `cargoMt`; missing labels in `TruckMasterBrowser` and ARIA states on toggles. | Map `blue-energy-5548e` to 5-axle config; preserve user-entered `cargoMt` when comparing vehicle configs; add `aria-label` to `TruckMasterBrowser` search/select and `aria-pressed`/`role="progressbar"` to controls. | Seamless "find the right truck for my 22T load" workflow + WCAG compliance. | Changing truck from `10W` to `12W` keeps user's `22.0 MT` cargo to verify compliance instantly. |

---

## M. Microscopic Implementation Roadmap (Phase 3 Tasks)

| Task ID | File Path | Function / Component | Exact Code-Level Change Required | Dependencies | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `AX-T1` | `src/lib/tools/calculators.ts` | `morthAxleConfigs` (`411`), `calculateAxleGvw` (`505–565`) | Set `pneumaticBonusMt: 0` on `6w-19t`; add `maxPneumaticAxles` per config; fix `morthCeilingMt = Math.min(absoluteStatutoryCap, config.morthStatutoryCapMt)` (never add `pneumaticAdd` above `morthStatutoryCapMt`!); compute `defaultPermittedMt = Math.min(morthCeilingMt, config.gvwMt + pneumaticAdd)`; return `exceedsMaxSingleTruck: excessMt > 0.001 && !legalUpgrade`. | None | Unit tests verify `6w-2a` pneumatic -> `19.0`, `6w-19t` -> `19.0`, `10w-3a` pneumatic -> `28.5`, `tr-6a` with `48T` cargo -> `exceedsMaxSingleTruck === true`. |
| `AX-T2` | `src/pages/resources/AxleLoadGvwCalculator.tsx` | `AxleSchematicSvg` (`18`), `rcGvwOverride` (`485`), dead helpers (`76–87`) | Delete unused `massInputValue` & `massFromInput`; replace `rcGvwOverride` `<Input>` with `ToolNumberInput` synced with `massUnit`; stop `AxleSchematicSvg` from applying `+pneumaticBonusMt` skew when `rcCap` caps GVW; warn if `tareMt >= legalGvwMt`. | `AX-T1` | `massUnit="kg"` + `25,000` RC override sets `legalGvwMt = 25.0 MT`. |
| `AX-T3` | `src/pages/resources/AxleLoadGvwCalculator.tsx` | `summaryText` (`231`), `handleDownloadPdf` (`248`), Fine Card (`621`), Upgrade Card (`653`) | Add `isTolerance` qualifier to `summaryText` and lines `626–634`; fix PDF line `280` when `result.status !== "Legal"` and `!result.legalUpgrade` to recommend load split / Tool 07 ODC link; render ODC link card in UI when `result.exceedsMaxSingleTruck`. | `AX-T1` | PDF on `62 MT` load never says `"Current configuration is legal"`; WhatsApp share on 5% band includes tolerance qualifier. |
| `AX-T4` | `src/lib/tools/indian-trucks-master.ts` & `TruckMasterBrowser.tsx` | `blue-energy-5548e` (`675`), `TruckMasterBrowser` (`80–137`) | Fix `blue-energy-5548e` `morthConfigId` to 5-axle spec (`tr-5a` with `49.9` published RC override or dedicated `tr-5a-ev`); add `aria-label` to search `<input>` and OEM `<select>` and `aria-pressed` to category pills. | None | Loading `BEM 5548e` renders 5-axle schematic at `49.9 MT`; 0 unlabeled controls in `TruckMasterBrowser`. |
