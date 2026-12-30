# TODO: Phase 3 — ZAFTYS Free Tools Complete Fix Checklist

**Date:** 31 December 2026  
**Git Branch:** `rewamp-zaftys-30-dec-sample2`  
**Source Audit:** [review-free-tool-30dec-26.md](./review-free-tool-30dec-26.md) + `01-*.md` to `24-*.md`  
**Scope:** Fix every confirmed P0, P1, and P2 mathematical, unit-conversion, PDF/export, regulatory, validation, cross-tool handoff, and accessibility defect across Shared Infrastructure, all 24 Free Tools, and the `/free-tools` Hub.

---

## Wave 1 — Shared Infrastructure & All 5 P0 Critical Fixes

### Shared Infrastructure (`src/lib/tools/`, `src/components/tools/`)
- [x] **SH-01 (`src/lib/tools/tool-pdf.ts`)**: Fix `sanitizePdfText` to map Unicode minus `\u2212` (`−`) → `"-"`, `\u2248` (`≈`) → `"~"`, `\u2264` (`≤`) → `"<="`, `\u2265` (`≥`) → `">="`, `\u2194` (`↔`) → `"<->"` so formulas like `(Current Diesel − Base Diesel)` never lose their minus operator in PDFs.
- [x] **SH-02 (`src/lib/tools/tool-pdf.ts`)**: Add exported `sanitizePdfFilename(raw: string, fallback?: string)` helper to strip `/`, `\`, `#`, spaces, and unsafe filename chars across all PDF downloads; also auto-sanitize `opts.filename` inside `downloadToolSummaryPdf`.
- [x] **SH-03 (`src/lib/tools/tool-pdf.ts`)**: Add optional `currencyNote?: boolean` (or auto-append `"Display currency symbol only (no live FX conversion applied)."` note when `currency` is passed/non-USD) to close Lead 7.4 in exported PDFs.
- [x] **SH-04 (`src/components/tools/ToolNumberInput.tsx`)**: Fix mid-keystroke `min`-clamping trap (do not clamp below `min` while user is actively typing a multi-digit number like `"75"` when `min={50}` or `"0.5"` when `min={0.1}`; clamp `min` on blur/commit only, while still blocking negative signs when `min >= 0`). Also strip pasted currency symbols (`$`, `₹`, `€`, `£`) and whitespace cleanly, and parse `"1500.00"` cleanly when `integer={true}`.

### P0 Tool 02 — 32ft Container & Truck Load Calculator (`calculators.ts`, `Container32ftCalculator.tsx`)
- [x] **C32-T1 (`calculators.ts`)**: Add realistic internal clear dimensions (`clearLengthFt`, `clearWidthFt`, `clearHeightFt`, e.g. `31.5 × 7.65 × 7.75 ft` for 32ft SXL/MXL) to `indianContainerTrucks` so `1200×1000 mm` non-stackable pallets accurately cap at `16` (not `18`) per 32ft deck.
- [x] **C32-T2 (`calculators.ts`)**: Eliminate `gridEquivalentSqFt` (`204 sq ft` synthetic bug — Lead 7.1). Return `usedFloorStacks`, `maxFloorStacks`, `grossDeckSqFt`, and `hasInvalidDims`; make `effectiveSpacePct = Math.max(volumeFillPct, floorFillPct)` unconditionally (fixing `maxLayers >= 10` bypass).
- [x] **C32-T3 (`Container32ftCalculator.tsx`)**: Replace `"capped vs required sq ft"` in UI, WhatsApp summary, and PDF with honest stack-count & gross deck sq ft wording; add `"Cargo SKU Breakdown"` table to PDF; show inline rose validation alert if any SKU has `L/W/H <= 0`; derive `activePresetIdx` dynamically from `items`; add `aria-pressed`, `role="progressbar"`, and keyboard `tabIndex={0}`/`onKeyDown` on comparison rows.

### P0 Tool 08 — Truck Trip Profit Calculator (`calculators.ts`, `TripProfitCalculator.tsx`)
- [x] **TP-T1 (`calculators.ts`)**: Add explicit optional `returnDieselInr`, `returnTollInr`, `returnBattaMiscInr`, and split `standingMaintInr` vs `loanEmiInr` in `calculateTripProfit`; return both `operatingProfit` (before Loan EMI) and `netCashProfit` (after Loan EMI), plus `highMonthlyKmWarning`.
- [x] **TP-T2 (`TripProfitCalculator.tsx`)**: Remove hidden `returnScale` `2.0×` multiplier completely! Render explicit, editable Return-Leg Diesel, Toll, and Batta/Loading inputs in Round-Trip mode (with a 1-click `"Empty Deadhead Return"` preset), separate `Standing + Tyre/Maint (₹)` from `Loan EMI (₹)`, display both Operating Profit and Cash Surplus After EMI, and label `Trips / Month` dynamically as `Round-Trips / Month` with high-km warning.
- [x] **TP-T3 (`TripProfitCalculator.tsx`)**: Fix Tool 05 → Tool 08 handoff (`?other=` maps to `loadingMisc`, zero stale `commissionVal` & `detentionCost`, clean URL params once consumed) and add `aria-pressed` to Trip Mode & Diesel Mode buttons.

### P0 Tool 10 — Container & Pallet Load Calculator (`ContainerPalletLoadCalculator.tsx`)
- [x] **CPL-T1**: Store canonical metric values (`cm`, `kg`) in state so `handleUnitChange` **only** toggles `unitSystem` without mutating or rounding stored dimensions (eliminates the catastrophic `-50%` capacity collapse `384 → 192` cartons on `Metric ↔ Imperial` toggle!).
- [x] **CPL-T2**: Add door-height & door-width clearance checks in `Floor-Loaded` mode; add amber Over-the-Road Drayage Alert when ocean container load exceeds `19,958 kg` (`44,000 lbs`); fix 2-wide visual floor grid columns (`Math.ceil(floorUnits / 2)` for `24` EUR pallets = `12×2`) + `"+N more"` floor-loaded badge; add `aria-pressed` to container/pallet buttons.

### P0 Tool 13 — Commercial Invoice Generator (`CommercialInvoiceGenerator.tsx`)
- [x] **CI-T1**: Fix `EUR (€)` PDF corruption (`pdfCurr = sanitizePdfText(sym)` and wrap every totals `doc.text` in `sanitizePdfText` so `€` renders `EUR ` instead of `¬`!). Rebalance `jsPDF` X-columns (`Desc 68mm, HS@88, Orig@110, Qty@123, UnitPrice right@164, Total right@194`) with comma formatting so 7+ digit totals never collide; show `hasUnsupportedPdfChars` warning when needed.
- [x] **CI-T2**: Add amber Incoterms 2020 warning when `Freight > 0` on `EXW/FCA/FAS/FOB` or `Insurance > 0` on `CFR/CPT` (with 1-click `"Zero Incompatible Charges"` button), warn on blank HS codes, and pass `poNumber`, `portLoading`, `portDischarge` into `EXIM_DOC_DRAFT_KEY`.

### P0 Tool 17 — Contract Fuel Surcharge (FSC) Calculator (`dispatch-calculators.ts`, `FuelSurchargeCalculator.tsx`)
- [x] **FSC-T1**: Fix `+135.2%` dimensional-analysis explosion on `US MPG ↔ Imp MPG ↔ km/L ↔ L/100km` switch by converting **all** coupled quantities (`baseFuelPrice`, `currentFuelPrice`, `bandIncrementPrice`, `billableDistance`, `bandRatePerDistance`, `capPerDistance`, `fuelEconomy`) together (or storing canonical `L` & `km`) so Total Trip FSC stays invariant (`$300.00` across all 4 fuel units!).
- [x] **FSC-T2**: Apply symmetric negative floor `Math.max(-capPerDistance, Math.min(surchargePerDistance, capPerDistance))` in `calculateFuelSurcharge` when `allowNegative && capPerDistance > 0`; add clarifying note on `Fuel Economy` in `table_band` mode.

---

## Wave 2 — Indian Tools P1 Fixes (Tools 01, 03, 04, 05, 06, 07)

### Tool 01 — LR / Bilty Maker (`lr-helpers.ts`, `LrDocumentSheet.tsx`, `LrBiltyGenerator.tsx`, `lr-export.ts`)
- [x] **LR-T1 (`lr-helpers.ts`)**: Upgrade `incrementLrNumber` to `BigInt`; validate 2-digit Indian GST state codes (`01–38, 97, 99`) in `isValidGstin`; add `formatIndianDate(iso)` (`DD-MM-YYYY`).
- [x] **LR-T2 (`LrDocumentSheet.tsx`)**: Clamp cargo `packages`, `actualWeight`, `chargedWeight` with `Math.max(0, ...)`; hide `Less: Advance Paid` & `Balance Payable` rows when `freightBasis === "Paid"`; format `lrDate`, `invoiceDate`, `ewayBillExpiry` as `DD-MM-YYYY`.
- [x] **LR-T3 (`LrBiltyGenerator.tsx`)**: Add `"declaredValue"` to `LR_CHARGE_KEYS`; clamp negative cargo row inputs; disable `advancePaid` when `freightBasis === "Paid"`; warn when `advance > displayGrandTotal`, `chargedWeight < actualWeight`, `declaredValue >= 50000 && !ewayBillNo`, or `ewayBillExpiry < lrDate`; align Tab 4 LCD tax with `cgstAmt + sgstAmt + igstAmt` and label `(RCM)` when `gstMode === "rcm_5"`.
- [x] **LR-T4 (`LrBiltyGenerator.tsx`)**: Show manual Place of Supply (`CGST+SGST` / `IGST`) toggle whenever `billingState === null` and show RCM Entry 21A caution when `gstMode === "rcm_5" && !billingGstin.trim()`.
- [x] **LR-T5 (`LrBiltyGenerator.tsx`, `lr-export.ts`)**: Add `onClearBlank` (`"New Blank Trip"` keeping GTA header/logo) to `ToolActionBar`; clean consumed URL `searchParams` (`replace: true`); bind all `<label>` controls in Tabs 2–4 with `htmlFor`/`id` or wrapping `<label>`, add `type="tel"` on phones, `inputMode="numeric"` on `ewayBillNo`, `role="tablist"`/`aria-selected` on tabs; await `document.fonts?.ready` in `lr-export.ts` and label PNG CTA `"Download Copy X PNG"` in 3-copy mode.

### Tool 03 — India Axle Load & GVW Calculator (`calculators.ts`, `AxleLoadGvwCalculator.tsx`, `indian-trucks-master.ts`, `TruckMasterBrowser.tsx`)
- [x] **AX-T1 (`calculators.ts`)**: Keep `morthStatutoryCapMt` as hard statutory ceiling (`never add pneumaticBonusMt above morthStatutoryCapMt`!); set `pneumaticBonusMt: 0` on `6w-19t`; return `exceedsMaxSingleTruck: excessMt > 0.001 && !legalUpgrade`.
- [x] **AX-T2 (`AxleLoadGvwCalculator.tsx`)**: Delete dead `massInputValue`/`massFromInput`; replace `rcGvwOverride` raw `<Input>` with `ToolNumberInput` scaled by `massUnit` (`MT`/`kg`); warn if `tareMt >= legalGvwMt`; fix `AxleSchematicSvg` not to skew axle split when `rcCap` overrides GVW.
- [x] **AX-T3 (`AxleLoadGvwCalculator.tsx`)**: Fix PDF line `280` `"Current configuration is legal"` contradiction when `exceedsMaxSingleTruck === true` (recommend split load / Tool 07 ODC link); align itemized fine rows & WhatsApp `summaryText` with `5%` calibration tolerance framing; preserve user `cargoMt` when comparing vehicle configs; add `aria-pressed` & `role="progressbar"`.
- [x] **AX-T4 (`indian-trucks-master.ts`, `TruckMasterBrowser.tsx`)**: Fix `blue-energy-5548e` (`5A 18W`) mapping to `tr-5a`; add `aria-label` to `TruckMasterBrowser` search `<input>` and OEM `<select>`.

### Tool 04 — Diesel Escalation Calculator (`calculators.ts`, `DieselEscalationCalculator.tsx`)
- [x] **DE-T1 (`calculators.ts`)**: Refactor delta calculation into shared `evalAtDiesel(price)` enforcing `allowNegativeAdjustment`, `capPct`, and `floorPct` across primary result AND `sensitivitySteps`; replace hardcoded `Math.max(40, ...)` floor with `Math.max(0.01, ...)`; reflect direction, cap/floor, and `"exclusive of applicable GST (SAC 996511)"` in `clauseText`.
- [x] **DE-T2 (`DieselEscalationCalculator.tsx`)**: Add `Clause Direction (Two-Way vs Upward Only)` toggle + optional `Cap %` / `Floor %` inputs; replace `Math.max(40, ...)` quick pump floor; warn when `baseDiesel <= 0`; add `aria-pressed` to toggles and `tabIndex={0}`/`onKeyDown` to sensitivity table rows.

### Tool 05 — Freight Rate & PTKM Calculator (`calculators.ts`, `indian-trucks-master.ts`, `FreightRateCalculator.tsx`)
- [x] **FR-T1 (`calculators.ts`, `indian-trucks-master.ts`)**: Add `"pickup-4w"` preset (`12 km/L, 1.5T`) and map `tata-intra-v30` / `mahindra-bolero-maxx`; include parsed `quoteInr` inside `quoteComparison`; split verdict into `"Below Cost"`, `"Thin Margin (Below Band)"` (`< lowQuote`), `"Fair Market Band"`, `"Above Benchmark"`.
- [x] **FR-T2 (`FreightRateCalculator.tsx`)**: Fix `Quote ₹NaN` across UI, summaryText, and PDF by using `result.quoteComparison.quoteInr`; pass `&other=${Math.round(result.emptyReturnBuffer)}` to Tool 08; handle standalone `?payload=` and clean `searchParams`; add `(Ex-GST · SAC 996511)` label on LCD, overload warning when `payloadMt > currentPreset.payloadMt * 1.15`, and `aria-pressed`/`aria-expanded`.

### Tool 06 — e-Way Bill Validity Calculator (`ist-date.ts`, `calculators.ts`, `EwayBillValidityCalculator.tsx`)
- [x] **EWB-T1 (`ist-date.ts`)**: Guard `parseIstDateTime` against invalid/malformed dates so `.toISOString()` can never throw `RangeError` during render.
- [x] **EWB-T2 (`EwayBillValidityCalculator.tsx`, `calculators.ts`)**: Fix `statusTone` so `"Expired (8h Grace, File Part-B)"` renders in urgent rose/amber `AlertTriangle` (never emerald `CheckCircle2`!); enforce `integer` on `distanceKm`; expose `max360ExtensionFormatted` (`genDate + 360 days`) in UI; clean consumed `searchParams`; add `aria-pressed` & `role="progressbar"`.

### Tool 07 — MoRTH ODC Permit & Trailer Matcher (`calculators.ts`, `OdcPermitMatcher.tsx`)
- [x] **ODC-T1 (`calculators.ts`)**: Add `maxCargoDeckLengthM` (accounting for tractor overhang within `18.75 m` combination length); add `divisibleOverloadViolation` when `!indivisible && (isOdc || isOwcOrdinary)`; keep light dimensional-only ODC (`<= 55T GCW`) on 3-axle Lowbed/Semi-Lowbed (instead of forcing `HT-1` hydraulic modular); enable `HT-10`/`HT-11` bolster selection for long loads `>18m`; expose `totalTrainGrossWithPullerMt`.
- [x] **ODC-T2 (`OdcPermitMatcher.tsx`)**: Replace raw `<input type="number">` controls with `ToolNumberInput`; render prominent rose banners for `result.exceedsHt13` (`>576 MT`) and `result.divisibleOverloadViolation`; display `~25 MT` puller total train gross note; warn on `L/W/H <= 0`; add `aria-pressed` to preset/unit pills.

---

## Wave 3 — Global Tools P1 Fixes (Tools 09, 11, 12, 14, 15, 21, 23)

### Tool 09 — CBM & DIM Weight Calculator (`CbmDimWeightCalculator.tsx`)
- [x] **CBM-T1**: Gate non-stackable banner & PDF notice strictly on `calc.slotHeightApplied`; apply mode-accurate non-stackable heights (`160 cm` Air passenger belly vs `240 cm` Ocean LCL & EU Road LTL, none on Express Courier); delete dead `parseInput`; pass `?cbm=&weightKg=` in Tool 12 handoff link; add `aria-pressed` & `role="progressbar"`.

### Tool 11 — NMFC Freight Class & Density Calculator (`FreightClassDensityCalculator.tsx`)
- [x] **NM-T1**: Fix IEEE-754 exact boundary bug (`48×40×48 in @ 640 lbs = 12.00 PCF`) by computing `(totalLbs * 1728) / totalCubicIn` with `+ 1e-9` epsilon in `matchTier`; render per-row `PCF & Class` badge on every handling unit and show NMFC Item 640 mixed-class BOL notice when rows span multiple classes.
- [x] **NM-T2**: Add interactive **Commodity Exception Check** (`Hazmat 49 CFR / Fragile / High-Value Liability / Perishable`) warning users that density-only classing does not apply to exception NMFC items (`77.5, 110, 150, 200, 500`); display `kg / CBM` alongside `lbs / cu ft` in Metric mode; remove dead `shown`/`parseInput`.

### Tool 12 — LCL vs FCL Landed Cost Calculator (`LandedCostLclFclCalculator.tsx`)
- [x] **LC-T2**: Exclude `20ft`/`40ft` candidates when their quote is `0` (so unquoted `40ft = 0` never wins as free freight!) and compute `breakEvenCbm` strictly against `fcl20AllIn`; when switching `dutyBasis` to `"fob"` (`US CBP`), auto-zero default `19%` EU VAT and show US HMF/MPF guidance; guard `0 CBM & 0 kg`; add `max={25}` / `max={100}` to `%` inputs; rename `LCL Rate` to `${sym}/W/M`; hydrate `?cbm=&weightKg=` from Tool 09.

### Tool 14 — Packing List Generator (`PackingListGenerator.tsx`)
- [x] **PL-T1**: Store canonical `cm` and `kg` in `PackingRow` (zero toggle drift on `Metric ↔ Imperial`); display `lbs` & `cu ft` alongside `kg` & `CBM` in Imperial UI & PDF.
- [x] **PL-T2**: Add per-row live total (`Net / Gross / CBM`) preview; show validation alert and prevent silent export of `grossWt < netWt` or `0 kg` imported rows; import `poNumber`, `portLoading`, `portDischarge` from Tool 13 draft.

### Tool 15 — Load Comparison Calculator (`dispatch-calculators.ts`, `LoadComparisonCalculator.tsx`)
- [x] **LCMP-T1**: Store canonical miles or include `unitSystem` in `SharedDispatchLoad` so `Send Winner to Rate Con` from `Metric (km)` never inflates distance `+60.9%` in Tool 18; eliminate `cpm` rounding drift on unit toggle.
- [x] **LCMP-T2**: Make `offer.label` editable; show caution badge in Winner banner when `winner.netProfit < 0` or `< profile.targetProfit`.

### Tool 21 — Dispatch Fee & ROI Calculator (`dispatch-calculators.ts`, `DispatchFeeCalculator.tsx`)
- [x] **DFR-T1**: Add automatic dispatcher headcount scaling (`dispatchersNeeded = Math.ceil(trucks / 7)`) and editable `payrollBurdenPct` (default `18%`) to In-House Dispatcher cost so 20+ truck fleets don't budget 1 person at `$4,200/mo`; clarify `"Freight rate break-even (excl. owner time value)"`.

### Tool 23 — Freight Factoring Calculator (`dispatch-calculators.ts`, `FreightFactoringCalculator.tsx`)
- [x] **FF-T1**: Add explicit `factoringPayoutDays` (default `0`) and `quickPayPayoutDays` (default `2`) inputs; return `number | null` for APRs so UI, `summaryText`, and PDF **all** render `"N/A"` consistently when `standardNetDays <= payoutDays`; display `Steady-State Working Capital Bridged`; hydrate `?invoice=&netDays=` from Tool 20.

---

## Wave 4 — Remaining P2 Polish (Tools 16, 18, 19, 20, 22, 24 & `/free-tools` Hub)

- [x] **DET-T1 (Tool 16 `DetentionLayoverCalculator.tsx` + `dispatch-calculators.ts`)**: Add `includePickup` / `includeDelivery` toggles and distinguish blank vs reversed timestamps; fix PDF subtitle `", "` typo → `"-"`; allow `0.5` `layoverDays` & pluralize `day(s)`.
- [x] **RC-T1 (Tool 18 `RateConfirmationGenerator.tsx`)**: Add optional `driverNamePhone`, `tractorTrailerNo`, `billableMiles`, and `reeferTempMode` fields; import `loadedMiles` from shared draft; sanitize PDF filename.
- [x] **BCV-T1 (Tool 19 `BrokerCarrierVerification.tsx`)**: Fix EU `<option>` label (`European Union (VIES & National Registers)`); add clickable `FMCSA L&I` link for US; add `India` region (`GST Portal` & `Parivahan Vahan`); tailor checklist for Broker vs Carrier; require contact email/phone before green complete; add `"Save Verified Party"` draft push.
- [x] **POD-T1 (Tool 20 `PodInvoiceChecklist.tsx` + `dispatch-calculators.ts`)**: Add 6th `"Clean POD — no OS&D exceptions"` checkbox; add 1-click `"Match Agreed"` button on `Billed Invoice Total`; sanitize PDF filename; add `"Compare Factoring vs QuickPay"` CTA linking to Tool 23.
- [x] **DPS-T1 (Tool 22 `DriverPaySettlementCalculator.tsx` + `dispatch-calculators.ts`)**: Split `taxableBonus` vs non-taxable `expenseReimbursements`; show `Effective Pay / dist` in UI & PDF; sanitize PDF filename.
- [x] **WDP-T1 (Tool 24 `WeeklyDispatchPlanner.tsx`)**: Scale `addLoad` default distances in Metric mode (`645 km / 50 km`); add amber solo-HOS warning above `3,600 mi / 5,800 km`; sanitize PDF filename.
- [x] **HUB-T1 (`src/pages/FreeTools.tsx`)**: Update Tool 19 (`broker-carrier-verification`) jurisdiction badge from `"US"` to `"Global"` since it supports US, Canada, UK, EU & India.

---

## Wave 5 — Final Verification
- [x] Run `npx tsc -p tsconfig.app.json --noEmit` (0 errors)
- [x] Run `npm run lint` (0 errors)
- [x] Run unit tests / `npm run build` (clean build)
- [x] Verify all checkboxes above are `[x]` and report summary to user
