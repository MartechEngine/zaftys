# Tool 12 Audit: LCL vs. FCL Break-Even & Landed Cost Calculator (Microscopic v2)

## A. Tool Overview

- **Tool Name:** LCL vs FCL Landed Cost Calculator (`LCL vs. FCL Break-Even & Total Landed Cost Calculator`)
- **Public URL:** `https://zaftys.com/free-tools/landed-cost-lcl-fcl-calculator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:75-84` (`slug: "landed-cost-lcl-fcl-calculator"`, `category: "Calculators"`)
- **Source Code Locations (100% Inspected):**
  - Page Component & Landed-Cost Engine: `src/pages/tools/LandedCostLclFclCalculator.tsx` (lines `1–383`)
  - Shared Wrapper & Controls: `GlobalToolShell.tsx` (`showUnitSystem={false}`, `showCurrency`), `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "emerald"`)
- **Current Purpose:** Compare Ocean LCL (`W/M × Rate + Fixed CFS/Doc`) against `20ft FCL` and `40ft FCL` all-in rates (including multi-container overflow counts above `28 CBM / 28.2T` and `58 CBM / 26.7T`), solve the exact Incoterms 2020 `110%` circular CIF marine insurance formula, and compute import duty (`CIF` vs `FOB` customs valuation), VAT/GST, and per-unit landed cost.
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (6 Concrete Defects):**
  1. **P1 US CBP (`dutyBasis === "fob"`) Mode Falsely Charges `19%` Import VAT on `CIF + Duty` While Omitting US HMF & MPF (`LandedCostLclFclCalculator.tsx:52-55, 140-143, 305-315`):**
     - When a user switches `Duty Basis` from `CIF (EU / UK / India / APAC)` to **`FOB (United States CBP)`**, **`vatPct` remains at `19%`** (European VAT!) and line `142` charges `19%` VAT on `(cifValue + customsDuty)` — **inflating US landed cost on the default `$24,000` shipment by `+$5,326` for a non-existent US federal import VAT**, while omitting actual US CBP user fees (**`0.125%` Harbor Maintenance Fee [HMF]** on ocean imports + **`0.3464%` Merchandise Processing Fee [MPF]**, min `$31.67` / max `$614.35`)!
  2. **P1 Unquoted `0` FCL Rate Wins as `"Free $0 Ocean Freight"` (`lines 109-126`):**
     - If an importer only has a `20ft FCL` quote (`$2,100`) and clears `40ft FCL All-In` to `0` (not applicable), `candidates` (`line 124`) includes `{ name: "40ft FCL", cost: 0 }`, which immediately wins `bestOption` as **`Recommended: 40ft FCL, saves $2,260 compared to Ocean LCL`** (`$0` ocean freight!) AND collapses `breakEvenCbm` (`Math.min(2100, 0) = 0`) to **`0 W/M`**!
  3. **P1 Lead 7.4 Currency Symbol Swap Without Scaling or Output/PDF Notice (`lines 80, 173-227`):**
     - While `GlobalToolShell.tsx:130` shows `"Symbol only (no FX conversion)"` in the header bar, switching `USD ($)` -> `INR (₹)` leaves default rates at `₹115/CBM` (`$1.35`) and `₹2,100` per 20ft FCL (`$24`), and neither the Output Card, WhatsApp summary, nor exported PDF (`LCL vs FCL & Total Landed Cost (INR)`) includes the symbol-only FX notice.
  4. **P2 Zero-Cargo (`0 CBM` & `0 kg`) Bills `$650` LCL / `$2,100` `1× 20ft FCL` Silently (`lines 107-119`):**
     - `fcl20Containers = Math.max(1, 0) = 1` and `lclFreight = 0 + 650 = $650` when `cbm = 0` and `weightKg = 0`, computing full landed cost on an empty shipment without validation.
  5. **P2 No `?cbm=&weightKg=` Query-Param Receiver From Tool 09 & Dead `unitSystem` State Key (`lines 25, 42, 74, 238`):**
     - Tool 09 (`CbmDimWeightCalculator.tsx:578`) links directly to Tool 12 for shipments `>12 CBM`, yet Tool 12 has no `useSearchParams` hydration, forcing manual re-entry! Meanwhile `unitSystem` is stored in `LandedCostState` (`line 25`) even though `showUnitSystem={false}` hides the toggle (users in the US cannot enter `cu ft` or `lbs`!).
  6. **P2 Missing `40ft High Cube (68 CBM)` Option & Indian `10%` Social Welfare Surcharge (SWS) on BCD:**
     - Jumps from `1× 40ft (58 CBM)` to `2× 40ft` at `59 CBM` even though `59–68 CBM` fits a single `40ft High Cube`; Indian importers (`CIF` + BCD + `10% SWS on BCD` + `18% IGST`) have no SWS toggle.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | Currency Symbol Switcher (`USD`, `CAD`, `EUR`, `GBP`, `INR`) | **Partially implemented (Lead 7.4)** | `GlobalToolShell.tsx:108-132`, `LandedCostLclFclCalculator.tsx:14-20, 89` | Top bar shows `"Symbol only (no FX conversion)"`, missing in PDF/summary. |
| 2 | LCL W/M (`max(CBM, kg/1000)`) vs `20ft` / `40ft` FCL Multi-Container Solver | **Partially implemented (P1)** | `LandedCostLclFclCalculator.tsx:106-127` | Realistic `28 CBM / 28.2T` (20ft) and `58 CBM / 26.7T` (40ft) usable caps; **breaks** when `fcl20 = 0`, `fcl40 = 0`, or `cbm = weightKg = 0`. |
| 3 | LCL vs FCL Break-Even Volume (`W/M`) | **Partially implemented** | `LandedCostLclFclCalculator.tsx:109-111, 325, 344` | Uses `min(fcl20, fcl40)` while UI text at `325` & `344` calls it **`20ft Break-Even`** (wrong if `fcl40 < fcl20` or `fcl40 = 0`!). |
| 4 | Circular Incoterms 2020 `110%` CIF Marine Insurance Solver | **Fully implemented** | `LandedCostLclFclCalculator.tsx:135-139` | Exact closed-form $\text{Ins} = \frac{1.1 r \cdot \text{CFR}}{1 - 1.1 r}$ (`CIF = CFR + 1.1 * r * CIF`) with `insDenom > 0.05` guard! |
| 5 | `CIF` vs `FOB` Customs Duty & VAT/GST Landed Cost | **Broken Default Tax Interaction on `FOB (US CBP)` (P1)** | `LandedCostLclFclCalculator.tsx:140-144, 305-315` | Leaves `19%` VAT active when switching to `FOB (United States CBP)` and omits US HMF/MPF. |
| 6 | Copy, WhatsApp, PDF & Commercial Invoice Link | **Fully implemented** | `LandedCostLclFclCalculator.tsx:173-227, 363-376` | Clean summary & PDF table. |

---

## C. Input-Field Audit (All 13 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Display Currency | `currency` | `GlobalToolShell.tsx:113` | `GlobalCurrency` | `"USD"` | symbol | 5 currencies | Symbol-only swap. |
| 2 | Shipment CBM | `cbm` | `272` `<ToolNumberInput>` | `number` | `14` | `CBM` | `min={0}` | `0` with `0 kg` bills `$650` LCL; no `cu ft` imperial input option. |
| 3 | Gross Weight (kg) | `weightKg` | `276` `<ToolNumberInput>` | `number` | `4800` | `kg` | `min={0}` | `billableWm = max(cbm, weightKg / 1000)`; no `lbs` option. |
| 4 | Total Units (SKUs) | `unitsCount` | `280` `<ToolNumberInput integer>` | `integer` | `2000` | units | `min={1}`, `emptyFallback={1}` | Denominator for `costPerUnit`. |
| 5 | Product FOB Value | `fobValue` | `284` `<ToolNumberInput>` | `number` | `24000` | `sym` | `min={0}` | Base merchandise value. |
| 6 | LCL Rate (`/CBM`) | `lclRatePerCbm` | `291` `<ToolNumberInput>` | `number` | `115` | `sym/W/M` | `min={0}` | Label says `/CBM` while math (`line 107`) rightly bills `/W/M` (`Revenue Ton`)! Rename label to `LCL Rate (${sym}/W/M)`. |
| 7 | LCL Fixed CFS/Doc | `lclFixedFees` | `295` `<ToolNumberInput>` | `number` | `650` | `sym` | `min={0}` | Origin + destination fixed LCL charges. |
| 8 | 20ft FCL All-In | `fcl20AllIn` | `299` `<ToolNumberInput>` | `number` | `2100` | `sym` | `min={0}` | **Bug:** Setting `0` treats 20ft FCL as `$0` free shipping instead of excluding it! |
| 9 | 40ft FCL All-In | `fcl40AllIn` | `303` `<ToolNumberInput>` | `number` | `3250` | `sym` | `min={0}` | **Bug:** Setting `0` treats 40ft FCL as `$0` free shipping! |
| 10 | Insurance (%) | `insurancePct` | `307` `<ToolNumberInput>` | `number` | `0.45` | `%` | `min={0}`, clamped `<= 25` in `calc` (`no max prop` on input!) | Typing `50` shows `50` in box while silently clamping to `25%` in `calc` (`add max={25}`). |
| 11 | Duty Basis | `dutyBasis` | `311` `<select>` | enum | `"cif"` | — | `"cif" \| "fob"` | Selecting `"fob"` (`US CBP`) leaves `vatPct = 19%` active! |
| 12 | Import Duty (%) | `dutyPct` | `318` `<ToolNumberInput>` | `number` | `6.5` | `%` | `min={0}`, clamped `<= 100` in `calc` (`add max={100}`) | Multiplies `dutyBase`. |
| 13 | VAT / GST (%) | `vatPct` | `322` `<ToolNumberInput>` | `number` | `19` | `%` | `min={0}`, clamped `<= 100` in `calc` (`add max={100}`) | Applied on `(cifValue + customsDuty)` — note footnote should remind VAT-registered EU/UK/GST businesses whether import VAT/IGST is recoverable via input tax credit! |

---

## D. Mathematical & Calculation Audit

### 1. Exact Source Formulas (`LandedCostLclFclCalculator.tsx:98-150`)
- $W/M = \max(\text{CBM}, W_{\text{kg}} / 1000)$
- $C_{\text{LCL}} = (W/M) \cdot R_{\text{LCL}} + F_{\text{LCL}}$
- $N_{20} = \max\big(1, \lceil\max(\text{CBM}/28, W_{\text{kg}}/28200)\rceil\big)$, $\quad N_{40} = \max\big(1, \lceil\max(\text{CBM}/58, W_{\text{kg}}/26700)\rceil\big)$
- $\text{BreakEven}_{W/M} = \max\big(0, (F_{20} - F_{\text{LCL}}) / R_{\text{LCL}}\big)$ *(currently uses $\min(F_{20}, F_{40})$)*
- Circular Incoterms 2020 `110%` CIF Insurance:
  $$\text{CIF} = \text{CFR} + r \cdot (1.10 \cdot \text{CIF}) \implies \text{CIF} = \frac{\text{CFR}}{1 - 1.10 r}, \qquad I = \frac{1.10 r \cdot \text{CFR}}{1 - 1.10 r}$$
- $\text{Duty} = (\text{dutyBasis} = \text{"fob"} ? \text{FOB} : \text{CIF}) \cdot d$, $\quad \text{VAT} = (\text{CIF} + \text{Duty}) \cdot v$
- $\text{LandedCost} = \text{CIF} + \text{Duty} + \text{VAT}$, $\quad \text{UnitCost} = \text{LandedCost} / U$

### 2. Independently Verified Worked Example (Default `$24,000` FOB, `14 CBM`, `4,800 kg`, `2,000` units, `CIF` basis)
1. $W/M = \max(14, 4.8) = 14\text{ W/M}$.
2. $C_{\text{LCL}} = 14 \times 115 + 650 = 1,610 + 650 = \$2,260.00$.
3. $C_{20\text{ft}} = 1 \times \$2,100 = \$2,100.00$; $C_{40\text{ft}} = 1 \times \$3,250 = \$3,250.00$.
4. Break-even = $(2100 - 650) / 115 = 1450 / 115 = 12.6087\text{ W/M}$ (`12.61 W/M`). `20ft FCL` wins, saving $\$160.00$.
5. $\text{CFR} = 24,000 + 2,100 = \$26,100.00$; $r = 0.0045$, $1.1 r = 0.00495$, $1 - 1.1 r = 0.99505$.
6. $I = (26,100 \times 0.00495) / 0.99505 = 129.195 / 0.99505 = \$129.8377$; $\text{CIF} = 26,100 + 129.8377 = \$26,229.8377$ *(Check: $110\% \times 26,229.8377 \times 0.45\% = \$129.8377$ — **Exact circular identity!**)*.
7. $\text{Duty} = 26,229.8377 \times 6.5\% = \$1,704.9395$ (`$1,704.94`).
8. $\text{VAT} = (26,229.8377 + 1,704.9395) \times 19\% = 27,934.777 \times 0.19 = \$5,307.6076$ (`$5,307.61`).
9. $\text{Total Landed Cost} = 27,934.777 + 5,307.6076 = \$33,242.3848$ (`$33,242.38`); Per Unit = $\$33,242.3848 / 2000 = \$16.6212$ (`$16.62`). (**100% Exact!**)

---

## E. Business Logic, F. Regulatory, G. Output & J. Edge-Case Summary

| Edge Case / Issue | Location | Observed Defect | Severity |
|---|---|---|---|
| Switch `Duty Basis` to `FOB (United States CBP)` | `lines 140–143, 311` | Leaves `vatPct = 19%` active (charging `$5,326` fake US VAT!) while omitting US `0.125%` HMF + `0.3464%` MPF | **P1** |
| Set `40ft FCL All-In = 0` (or `20ft = 0`) | `lines 109–126` | Recommends unquoted container as `$0` free freight & sets break-even to `0 W/M` | **P1** |
| Lead 7.4 Currency switch `$ -> ₹` | `GlobalToolShell` + PDF (`183`) | PDF & WhatsApp summary omit `"Symbol only — no FX conversion"` disclaimer | **P1** |
| `cbm = 0` and `weightKg = 0` | `lines 107–126` | Charges `$650` LCL / `1× 20ft ($2,100)` with no empty-cargo warning | P2 |
| Tool 09 -> Tool 12 handoff & `unitSystem` | `lines 74, 238` | Doesn't accept `?cbm=&weightKg=`; `unitSystem` hidden so Imperial `cu ft / lbs` users can't toggle | P2 |
| `max` props omitted on `%` inputs | `lines 307, 318, 322` | `insurancePct > 25` or `dutyPct > 100` displays unclamped number in input while clamping silently in math | P2 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `LC-T1` | **P1** | `src/components/tools/GlobalToolShell.tsx` & `src/lib/tools/tool-pdf.ts` | Currency notice (`GlobalToolShell.tsx:108–132`), PDF Currency Note | Append automatic `"Currency display symbol only (no live FX rate conversion applied)."` note whenever a currency-enabled global tool exports PDF or copies summary (`Lead 7.4`). | Every currency-enabled Global Tool PDF & summary includes clear FX-symbol disclaimer when non-default currency is selected. |
| `LC-T2` | **P1** | `src/pages/tools/LandedCostLclFclCalculator.tsx` | `calc` (`98–170`), `dutyBasis` handler (`311`), `%` inputs (`307–322`) | Filter `candidates` to exclude `20ft`/`40ft` options when `safeFcl20 <= 0` / `safeFcl40 <= 0` (unless all are 0) and compute `breakEven20ftCbm` specifically against `safeFcl20`; when switching `dutyBasis` to `"fob"` (`US CBP`), auto-set `vatPct = 0` (if still `19`) and optionally include toggleable US CBP `HMF (0.125%) + MPF (0.3464%, $31.67–$614.35)`; guard `safeCbm === 0 && safeWeightKg === 0`; add `max={25}` / `max={100}` to `%` `ToolNumberInput`s and rename `LCL Rate` label to `${sym}/W/M`. | Setting `40ft = 0` excludes 40ft instead of recommending `$0` freight; selecting `FOB (US CBP)` zeroes EU `19%` VAT and computes US CBP landed cost accurately. |
| `LC-T3` | **P2** | `src/pages/tools/LandedCostLclFclCalculator.tsx` | `useSearchParams` hydration + `showUnitSystem` (`238`) | Hydrate `?cbm=&weightKg=` from Tool 09 once and clean URL; enable `showUnitSystem={true}` converting canonical `cbm`/`weightKg` to `cu ft`/`lbs` in Imperial mode. | Tool 09 -> Tool 12 handoff pre-fills CBM & kg; Imperial mode displays `cu ft` & `lbs` cleanly. |
