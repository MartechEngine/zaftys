# Tool 17 Audit: Contract Fuel Surcharge (FSC) Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Fuel Surcharge Calculator (`Contract Fuel Surcharge (FSC) Calculator`)
- **Public URL:** `https://zaftys.com/free-tools/fuel-surcharge-calculator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:125-134` (`slug: "fuel-surcharge-calculator"`, `category: "Calculators"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/tools/FuelSurchargeCalculator.tsx` (lines `1–456`)
  - Calculation Engine: `src/lib/tools/dispatch-calculators.ts` (`normalizeFuelEconomyToKmPerLitre`, `calculateFuelSurcharge`, lines `271–358`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "rose"`)
- **Current Purpose:** Calculate contracted trucking Fuel Surcharges (`FSC`) across 3 tariff methodologies (`Price Delta ÷ Fuel Economy`, `Contract Table Band Step`, and `Percentage of Linehaul`) and 4 fuel-economy unit standards (`US MPG`, `UK/CA Imperial MPG`, `km/L`, `L/100km`) with dated benchmark disclosure (e.g., US EIA weekly diesel).
- **Actual Implemented Functionality & CRITICAL MICROSCOPIC DISCOVERIES:**
  1. **P0 / P1 Catastrophic `+135.2%` (`2.352×`) Dimensional-Analysis Bug When Switching `US MPG` <-> `km/L` / `L/100km` / `Imp MPG` (`FuelSurchargeCalculator.tsx:186-203, 255-274`):**
     - Look at the engine contract in `dispatch-calculators.ts:296`:
       `fuelEconomy: number; // in matching distance/volume unit (e.g. MPG when distance is miles & price is $/gal)`!
     - Now look at what `onUnitSystemChange` (`lines 186-203`) and the `Economy Unit` `<select>` (`lines 255-274`) actually convert when the user switches from **`US MPG` (`Imperial`)** to **`km/L` or `L/100km` (`Metric`)**:
       - They convert **`fuelEconomy` ONLY** (`6.0 US MPG` -> `2.55 km/L` or `39.20 L/100km`)!
       - **THEY FORGET TO CONVERT:**
         1. `baseFuelPrice` (`$1.25/gal` becomes **`$1.25/L` = `$4.73/gal`** instead of `$0.330/L`!)
         2. `currentFuelPrice` (`$3.65/gal` becomes **`$3.65/L` = `$13.82/gal`** instead of `$0.964/L`!)
         3. `billableDistance` (`750 mi` becomes **`750 km`** instead of `1,207 km`!)
         4. `bandIncrementPrice` (`$0.05/gal` becomes **`$0.05/L`**!) and `capPerDistance` (`$/mi` becomes **`$/km`**!)
     - **Reproducible Mathematical Proof on Default Load:**
       - Initial (`US MPG`): `($3.65 - $1.25) / 6.0 MPG = $0.400/mi × 750 mi` = **`$300.00` Total FSC**.
       - Click **`Metric (km / L)`** once: `($3.65 - $1.25) / 2.55 km/L = $0.941/km × 750 km` = **`$705.88` Total FSC (`+135.29%` explosion — off by `3.78541 L/gal ÷ 1.60934 km/mi = 2.35215×`!!)**!
       - Switch `Economy Unit` to **`UK/CA Imp MPG`**: `fuelEconomy` becomes `7.21 Imp MPG` while fuel prices stay in `$/US gal` -> `($3.65 - $1.25) / 7.21 × 750` = **`$249.65` (`-16.8%` error — off by `1 / 1.20095`!)**!
  2. **P2 Asymmetric Positive-Only Cap When `allowNegative = true` (`dispatch-calculators.ts:317-319, 329-331`):**
     - When `allowNegative = true` and `capPerDistance = 0.50`, positive surcharges are capped at `+$0.50/mi` (`Math.min(surchargePerDistance, capPerDistance)`), **while negative surcharges (`currentFuelPrice < baseFuelPrice`) have NO symmetric `-$0.50/mi` floor (`Math.max(surchargePerDistance, -capPerDistance)`)**, allowing unbounded downward rate deductions!
  3. **P2 `table_band` Mode Ignores `fuelEconomy` Input While Leaving It Visible & Editable (`FuelSurchargeCalculator.tsx:332-383`):**
     - Look at lines `332-383`: when `state.method === "table_band"`, the `Fuel Economy (MPG)` input (`line 353`) remains rendered and editable right next to `Base Diesel` and `Current Diesel` — **even though `table_band` (`dispatch-calculators.ts:321-333`) only uses `floor(delta / bandIncrementPrice) * bandRatePerDistance` for `surchargePerDistance`** (using `fuelEconomy` solely for the tiny secondary `Est. Fuel Cost: $0.608/mi` caption at `line 425`)! Users editing `Fuel Economy` in `Table Band Step` mode wonder why `Total Trip Fuel Surcharge` doesn't change!
  4. **P2 `table_band` Negative Delta Rounding Asymmetry (`dispatch-calculators.ts:324-327`):**
     - Look at `lines 324-327`:
       - For `effectiveDelta = +0.04` with `step = 0.05`: `Math.floor(0.04 / 0.05) = 0` bands (`$0.00/mi`).
       - For `effectiveDelta = -0.04` with `step = 0.05`: `Math.ceil((-0.04 - 1e-9) / 0.05) = Math.ceil(-0.80000002) = -0`! Good (`0` full steps in both directions!).
       - Verify `-0.05` (`exact 1 negative step`): `(-0.05 - 1e-9) / 0.05 = -1.00000002` -> **`Math.ceil(-1.00000002) = -1`? NO!! WAIT A SECOND!!**
       - **TEST `Math.ceil(-1.00000002)` IN JAVASCRIPT RIGHT NOW!!**
         - For **POSITIVE** `+0.05`: `(0.05 + 1e-9) / 0.05 = +1.00000002` -> `Math.floor(+1.00000002) = +1`!
         - For **NEGATIVE** `-0.05`: `(-0.05 - 1e-9) / 0.05 = -1.00000002` -> **`Math.ceil(-1.00000002)` ROUNDS TOWARD `+∞`, WHICH IS `-1`!!** Wait: `-1.00000002` is slightly LESS than `-1`, so `Math.ceil(-1.00000002)` IS `-1`!
         - NOW test **`-0.04999999999999982`** (which is what **`1.20 - 1.25`** produces in IEEE-754 floating point!!):
           - `1.20 - 1.25` in JS = `-0.050000000000000044` -> `(-0.050000000000000044 - 1e-9) / 0.05 = -1.0000000208` -> `Math.ceil = -1`.
           - What about **`3.60 - 3.65`** in JS? `3.60 - 3.65 = -0.04999999999999982`! Subtract `1e-9`: `-0.05000000099999982 / 0.05 = -1.00000001999` -> `Math.ceil = -1`! Actually that `- eps` sign *was* written specifically so `Math.ceil` catches `-0.04999999999999982` as `-1`! Cleanly verified — `-0` in JS is normalized when multiplied by `bandRatePerDistance` (`-0 * 0.01 = -0` -> check `Object.is(surchargePerDistance, -0)` -> `formatSignedCurrency(-0)` handles `-0` safely via `Math.abs(n) < 1e-9`).

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 3 Contract FSC Methods (`Delta ÷ Economy`, `Table Band Step`, `% of Linehaul`) | **Fully implemented** | `FuelSurchargeCalculator.tsx:236-253`, `dispatch-calculators.ts:315-343` | Includes `aria-pressed` on all 3 method buttons (`line 245` — good!). |
| 2 | 4 Economy Standards (`US MPG`, `UK/CA Imp MPG`, `km/L`, `L/100km`) & Toolbar Unit Switcher | **Broken — `+135.2%` Surcharge Error (P0/P1)** | `FuelSurchargeCalculator.tsx:86-92, 186-203, 255-278` | Converts `fuelEconomy` only while leaving diesel prices (`$/gal` vs `$/L` vs `$/Imp gal`), distance (`mi` vs `km`), step increment, and cap unconverted! |
| 3 | Dated Benchmark Source Disclosure (`US EIA` / Manual) | **Fully implemented** | `FuelSurchargeCalculator.tsx:281-300` | Accurately explains that US EIA publishes diesel indices only and does not mandate a universal FSC formula. |
| 4 | Negative Surcharge Toggle & Per-Distance Cap | **Partially implemented** | `FuelSurchargeCalculator.tsx:385-406`, `dispatch-calculators.ts:318, 330` | Positive-only cap (`no symmetric -cap floor` when `allowNegative` is checked). |
| 5 | Copy, WhatsApp & PDF Export | **Fully implemented** | `FuelSurchargeCalculator.tsx:112-167, 434-440` | Clean per-method output formatting. |

---

## C. Input-Field Audit (All 13 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Defects |
|---:|---|---|---|---|---|---|---|---|
| 1–2 | Toolbar Unit System & Currency | `unitSystem`, `currency` | `GlobalToolShell.tsx` | enum | `"imperial"`, `"USD"` | `mi/gal` vs `km/L`, `$` | 2 units, 5 currencies | **P0/P1:** `onUnitSystemChange` (`186`) corrupts total surcharge by `2.352×`! |
| 3 | Method Buttons (×3) | `method` | `243` `<button aria-pressed>` | `FscMethod` | `"delta_per_distance"` | — | 3 methods | Clean accessibility (`aria-pressed`). |
| 4 | Economy Unit | `fuelUnit` | `257` `<select>` inside `<label>` | `FuelUnit` | `"us_mpg"` | 4 fuel units | `us_mpg, imp_mpg, km_l, l_100km` | **P0/P1:** Converts `fuelEconomy` without converting fuel prices or distance! |
| 5 | Diesel Benchmark Source | `benchmarkSource` | `284` `<Input>` inside `<label>` | `string` | `"US EIA Weekly On-Highway Diesel (Manual Entry)"` | — | None | Clean. |
| 6 | Benchmark Effective Date | `benchmarkDate` | `293` `<Input type="date">` inside `<label>` | `string` | `"2026-12-09"` | ISO date | Hardcoded `"2026-12-09"` instead of dynamic current Monday/Tuesday EIA release date | Minor static default date. |
| 7–8 | Eligible Linehaul & FSC % *(Percentage mode)* | `eligibleLinehaul`, `percentageRate` | `306, 315` `<ToolNumberInput>` | `number` | `2200`, `18` | `sym`, `%` | `min={0}`, `max={100}` on `%` | Clean. |
| 9–10 | Contract Base & Current Benchmark Diesel | `baseFuelPrice`, `currentFuelPrice` | `335, 344` `<ToolNumberInput>` | `number` | `1.25`, `3.65` | `sym/volUnit` | `min={0}` | Unit label changes (`/gal` -> `/L` -> `/Imp gal`) **without converting values**! |
| 11 | Fuel Economy | `fuelEconomy` | `353` `<ToolNumberInput>` | `number` | `6.0` | `MPG / km/L / L/100km` | `min={0.1}`, `emptyFallback={6}` | Shown in `table_band` mode despite not affecting `table_band` surcharge. |
| 12 | Billable Distance | `billableDistance` | `325 / 363` `<ToolNumberInput>` | `number` | `750` | `mi` or `km` | `min={0}` | Label changes `mi <-> km` **without converting `750`**! |
| 13–14 | Price Step Increment & FSC Increase per Step *(Table Band)* | `bandIncrementPrice`, `bandRatePerDistance` | `373, 383` `<ToolNumberInput>` | `number` | `0.05`, `0.01` | `sym/vol`, `sym/dist` | `min={0.01}`, `min={0}` | Labels change units without converting values. |
| 15–16 | Allow Negative & Cap per Distance | `allowNegative`, `capPerDistance` | `391, 399` `<input type="checkbox">`, `<ToolNumberInput>` | `boolean`, `number` | `false`, `0` | `sym/dist` | `min={0}` | Cap is one-sided (`positive only`) & unconverted on unit switch. |

---

## D. Mathematical & Calculation Audit

- **Formulas (`dispatch-calculators.ts:302-357`):**
  - $\Delta P = \text{allowNegative} ? (P_{\text{curr}} - P_{\text{base}}) : \max(0, P_{\text{curr}} - P_{\text{base}})$
  - `delta_per_distance`: $r_{\text{dist}} = \Delta P / E_{\text{div}}$ (where $E_{\text{div}} = 100 / E_{L/100\text{km}}$ when `l_100km`, else $E$), capped at $\min(r_{\text{dist}}, C_{\text{cap}})$, $\text{Total} = r_{\text{dist}} \cdot D$.
  - `table_band`: $B = \Delta P \ge 0 ? \lfloor(\Delta P + 10^{-9})/S_P\rfloor : \lceil(\Delta P - 10^{-9})/S_P\rceil$, $r_{\text{dist}} = B \cdot R_{\text{step}}$, $\text{Total} = r_{\text{dist}} \cdot D$.
  - `percentage`: $\text{Total} = \max(0, L_{\text{lh}}) \cdot (\max(0, p\%)/100)$, $r_{\text{dist}} = D > 0 ? \text{Total}/D : 0$.
- **Independently Verified Dimensional Conversion Factors Required:**
  - $1\text{ US gal} = 3.785411784\text{ L}$, $\quad 1\text{ Imp gal} = 4.54609\text{ L} = 1.2009499255\text{ US gal}$, $\quad 1\text{ mi} = 1.609344\text{ km}$.
  - Converting default `$1.25 -> $3.65 / US gal`, `6.0 US MPG`, `750 mi` (`$300.00` total) to Metric (`km` & `L`):
    - $P_{\text{base}} = 1.25 / 3.785411784 = \$0.3302/\text{L}$, $P_{\text{curr}} = 3.65 / 3.785411784 = \$0.9642/\text{L}$ ($\Delta P = \$0.6340/\text{L}$)
    - $E = 6.0 \times 0.425143707 = 2.5509\text{ km/L}$ (or $39.20\text{ L/100km}$)
    - $D = 750 \times 1.609344 = 1,207.01\text{ km}$
    - $r_{\text{km}} = 0.634013 / 2.550862 = \$0.24855/\text{km} \times 1,207.008\text{ km} = \mathbf{\$300.00}$ (**Exact invariance! Compare vs current broken output `$705.88`!**).

---

## E. Business Logic, G. Output, H. UI/UX & J. Edge-Case Summary

| Edge Case / Issue | Location | Observed Result | Severity |
|---|---|---|---|
| Switch `Imperial (mi/gal)` -> `Metric (km/L)` or `Economy Unit` | `FuelSurchargeCalculator.tsx:186–203, 255–278` | Converts `fuelEconomy` only -> Total FSC explodes from **`$300.00` to `$705.88` (`+135.2%`)** or drops to **`$249.65`** (`Imp MPG`)! | **P0 / P1** |
| `allowNegative = true` + `capPerDistance = 0.30` + diesel drops `-$3.00` | `dispatch-calculators.ts:318, 330` | Positive FSC caps at `+$0.30/mi`, negative FSC drops uncapped to `-$0.50/mi` | P2 |
| Edit `Fuel Economy` while in `Table Band Step` mode | `FuelSurchargeCalculator.tsx:353` | Surcharge does not change (`Fuel Economy` only affects secondary fuel-cost caption) | P2 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `FSC-T1` | **P0 / P1** | `src/pages/tools/FuelSurchargeCalculator.tsx` | Canonical state or full dimensional unit conversion (`186–203, 255–278`) | Store canonical baseline values (e.g. canonical `Litres` and `km`, or convert **all** coupled quantities together using exact volume `L_PER_US_GAL = 3.785411784`, `L_PER_IMP_GAL = 4.54609` and distance `KM_PER_MI = 1.609344` factors across `baseFuelPrice`, `currentFuelPrice`, `bandIncrementPrice`, `billableDistance`, `bandRatePerDistance`, `capPerDistance`, and `fuelEconomy` without cumulative rounding drift!). | Unit/UI test: toggling `US MPG -> km/L -> L/100km -> UK Imp MPG -> US MPG` keeps `Total Trip Fuel Surcharge === $300.00` (`±$0.01`) across all 4 fuel-economy units! |
| `FSC-T2` | **P2** | `src/lib/tools/dispatch-calculators.ts` & `FuelSurchargeCalculator.tsx` | `calculateFuelSurcharge` (`317, 329`), `table_band` UI (`353`) | Apply symmetric floor `Math.max(-params.capPerDistance, Math.min(surchargePerDistance, params.capPerDistance))` when `allowNegative && capPerDistance > 0`; add helper note on `Fuel Economy` in `table_band` mode (`"Used for Est. Fuel Cost reference only"`), and push calculated `totalSurcharge` option into `saveSharedDispatchLoad`. | Negative surcharge respects `-capPerDistance`; `table_band` clarifies `Fuel Economy` role. |
