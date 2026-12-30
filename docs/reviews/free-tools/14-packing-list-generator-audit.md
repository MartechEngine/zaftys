# Tool 14 Audit: Free Packing List Generator (PDF) (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Packing List Generator (`Free Export Packing List Generator (Auto CBM & PDF)`)
- **Public URL:** `https://zaftys.com/free-tools/packing-list-generator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:95-104` (`slug: "packing-list-generator"`, `category: "Shipping Docs"`)
- **Source Code Locations (100% Inspected):**
  - Page Component & Custom `jsPDF` Builder: `src/pages/tools/PackingListGenerator.tsx` (lines `1–485`)
  - Draft Handoff Source: `src/pages/tools/CommercialInvoiceGenerator.tsx` (`EXIM_DOC_DRAFT_KEY`, lines `17, 280–302`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts` (`sanitizePdfText`), `useToolStorage.ts`, `tool-themes.ts` (`tone: "amber"`)
- **Current Purpose:** Generate zero-watermark Export Packing List PDFs with automatic per-row & total package counts, net weight, gross weight, and cubic meter (`CBM`) calculations, plus 1-click import from Tool 13 (`Commercial Invoice Generator`).
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (6 Concrete Issues):**
  1. **P1 Imperial Mode (`in & lbs`) Hybrid-Unit PDF Mismatch & Tight Column Spacing (`PackingListGenerator.tsx:222-274, 452-466`):**
     - When a US/UK shipper switches the top toolbar to **`Imperial (in & lbs)`**, the input boxes accept `lbs` and `in`, **yet the summary cards (`457, 461`), WhatsApp summary (`470`), AND the exported Packing List PDF (`229-230, 271`) convert weights back to `kg` ONLY (`Tot Net (kg)`, `Tot Gross (kg)`) while printing `Dims (in)` in inches and `Volume` in `CBM` (omitting `lbs` and `cu ft` completely on a US Imperial Packing List!)**!
     - In `jsPDF` (`lines 228-262`), `Dims` starts at `x = 160` (`maxWidth = 22 -> 160..182 mm`) and `CBM` is right-aligned at `x = 194` (`12 mm` remaining -> collides if `rowCbm >= 100.000`).
  2. **P1 Destructive `handleUnitChange` Rounding Drift (`lines 128-143`):**
     - Unlike Tool 09 and Tool 11, `handleUnitChange` mutates & rounds `r.length`, `r.width`, `r.height`, `r.netWt`, and `r.grossWt` with `round2` on every toggle (`60×40×40 cm @ 18/19.5 kg` -> `23.62×15.75×15.75 in @ 39.68/42.99 lbs` -> `59.99×40.01×40.01 cm @ 18.00/19.50 kg`), permanently drifting stored dimensions and CBM across toggles.
  3. **P1 `grossWt < netWt` & Zero-Weight Rows Allowed Directly Into Official Exported PDF (`lines 114-119, 193-286, 379, 443`):**
     - While the web UI (`line 379, 443`) shows an amber text line when `r.grossWt < r.netWt`, clicking `Download Packing List PDF` **still exports the physically impossible PDF (`Tot Net: 400.00 kg | Tot Gross: 200.00 kg`) with zero warning on the PDF or pre-export confirmation**!
     - Furthermore, right after clicking **`Generate Matching Packing List`** from Tool 13 (`lines 108-120`), **all imported rows have `netWt: 0, grossWt: 0, length: 0, width: 0, height: 0`** (`0 === 0`, so `r.grossWt < r.netWt` is `false` — **ZERO warning appears**, and clicking Download PDF immediately produces an invalid `0.00 kg / 0.000 CBM` customs Packing List!).
  4. **P2 Per-Package vs Per-Row Weight Ambiguity Between Form Inputs and PDF Columns (`lines 422-429 vs 229-230`):**
     - Form inputs (`423, 427`) are **`Net Wt/Pkg`** (`18 kg`) and **`Gross Wt/Pkg`** (`19.5 kg`), whereas PDF columns (`229, 230`) print **`Tot Net (kg)`** (`360.00`) and **`Tot Gross (kg)`** (`390.00`) without showing per-package weight (and without showing row subtotals in the web UI!). Adding a live per-row `Row Gross & Row CBM` readout in the web UI prevents 20× multiplication surprises (`entering 360 kg total instead of 18 kg/pkg` -> `7,200 kg`!).
  5. **P2 `Check Container Fit` Button Drops All Package Dimensions (`line 476`):**
     - Links to Tool 10 (`ContainerPalletLoadCalculator`) without transferring Row 1's `length`, `width`, `height`, `grossWt`, and `qty`.
  6. **P2 Missing Customs / SOLAS VGM Header Fields & Non-WinAnsi Warning:**
     - Missing `Packing List #` (distinct from `Invoice Reference #`), `Container # / Seal #`, `Port of Loading / Discharge` (which WERE already entered in Tool 13 `CommercialInvoiceGenerator`, yet `handleSendToPackingList` didn't copy `portLoading` / `portDischarge` / `poNumber`!), and `hasUnsupportedPdfChars` check.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | One-Time `sessionStorage` Import From Commercial Invoice | **Partially implemented** | `PackingListGenerator.tsx:86-126, 326-341` | Properly removes `EXIM_DOC_DRAFT_KEY` on first read so refreshes don't overwrite edits; **omits** `poNumber`, `portLoading`, `portDischarge` and leaves weights/dims at `0` with no prompt. |
| 2 | `Metric (cm/kg)` <-> `Imperial (in/lb)` Unit Switcher | **Broken — Drift + Hybrid PDF Units (P1)** | `PackingListGenerator.tsx:128-143, 222-274` | Mutates stored state via `round2`; PDF & KPI totals stay hardcoded in `kg` & `CBM` even in Imperial mode! |
| 3 | Multi-Row Package Editor (`Pkg #`, `Type`, `Desc`, `Qty`, `Net/Pkg`, `Gross/Pkg`, `L×W×H`) | **Partially implemented** | `PackingListGenerator.tsx:167-191, 378-449` | Shows `grossWt < netWt` warning, **misses** `grossWt <= 0` / `L*W*H === 0` warning and lacks per-row calculated subtotal preview. |
| 4 | Vector A4 `jsPDF` Export (Multi-Page + Footer) | **Partially implemented** | `PackingListGenerator.tsx:193-286` | Clean pagination & `sanitizePdfText` usage; lacks `lbs`/`cu ft` in Imperial mode and allows `Gross < Net` export without alert. |

---

## C. Input-Field Audit (All 17 Controls)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Unit | Bounds & Validation | Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Unit Switcher | `unitSystem` | `GlobalToolShell.tsx:135` | enum | `"metric"` | `cm/kg` vs `in/lbs` | 2 modes | Mutates state (`round2` drift); totals/PDF stay `kg` & `CBM`. |
| 2–5 | Shipper & Consignee Name / Address | `shipperName`, `shipperAddress`, `consigneeName`, `consigneeAddress` | `346, 347, 351, 352` `<Input aria-label>` | `string` | Apex Rotterdam / Pacific Long Beach | — | None | Clean `aria-label`s. |
| 6 | Invoice Reference # | `invoiceRef` | `359` `<Input>` inside `<label>` | `string` | `"CI-2026-0842"` | — | None | Used for PDF header & filename. |
| 7 | Packing List Date | `packingDate` | `363` `<Input type="date">` inside `<label>` | `string` | `UTC YYYY-MM-DD` | — | Native date | UTC slice. |
| 8 | Shipping Marks & Numbers | `shippingMarks` | `367` `<Input>` inside `<label>` | `string` | `"PTI / LAX / MADE IN NL"` | — | None | Clean. |
| 9 | Pkg # / Marks (×N) | `rows[i].pkgRange` | `384` `<Input>` inside `<label>` | `string` | `"CTN 1–20"`, `"CTN 21–25"` | — | None | Clean. |
| 10 | Pkg Type (×N) | `rows[i].pkgType` | `388` `<select>` inside `<label>` | `string` | `"Carton"` | — | 6 options (`Carton`, `Pallet`, `Crate`, `Drum`, `Bag`, `IBC`) | Missing `"Roll"`, `"Bundle"`, `"Box"`. |
| 11 | Description (×N) | `rows[i].description` | `400` `<Input>` inside `<label>` | `string` | Sample valves / gaskets | — | None | Clean. |
| 12 | Pkg Qty (×N) | `rows[i].qty` | `405` `<ToolNumberInput integer>` | `integer` | `20`, `5` | pkgs | `min={1}`, `emptyFallback={1}` | Multiplies `netWt`, `grossWt`, and `L×W×H`! |
| 13–14 | Net Wt/Pkg & Gross Wt/Pkg (×N) | `rows[i].netWt`, `rows[i].grossWt` | `415, 419` `<ToolNumberInput>` | `number` | `18 / 19.5`, `12 / 13.2` | `kg` or `lbs` | `min={0}` | Warns if `gross < net`; silent if `0`; easy for user to accidentally type row total instead of per-pkg weight without row subtotal preview! |
| 15–17 | `L`, `W`, `H` (×N) | `rows[i].length/width/height` | `423, 427, 431` `<ToolNumberInput>` | `number` | `60×40×40`, `50×40×35` | `cm` or `in` | `min={0}` | `0` produces `0.000 CBM` silently. |

---

## D. Mathematical & Calculation Audit

- **Formulas (`PackingListGenerator.tsx:145-165, 240-248`):**
  - $N_{\text{pkgs}} = \sum_i q_i$
  - $W_{\text{net,kg}} = \sum_i q_i \cdot (m_{\text{net},i} \cdot k_{\text{wt}})$, $\quad W_{\text{gross,kg}} = \sum_i q_i \cdot (m_{\text{gross},i} \cdot k_{\text{wt}})$
  - $V_{\text{CBM}} = \sum_i \frac{(L_i k_{\text{len}})(W_i k_{\text{len}})(H_i k_{\text{len}}) q_i}{10^6}$
- **Independent Verification on Default State (`Metric`):**
  - Row 1: `20` cartons × `18 kg` net = `360.00 kg`; × `19.5 kg` gross = `390.00 kg`; `60×40×40 cm × 20 / 1e6 = 1.920 CBM`.
  - Row 2: `5` cartons × `12 kg` net = `60.00 kg`; × `13.2 kg` gross = `66.00 kg`; `50×40×35 cm × 5 / 1e6 = 0.350 CBM`.
  - Totals: `25 Packages` | `Net: 420.00 kg` | `Gross: 456.00 kg` | `Volume: 2.270 CBM`. (**100% Exact!**)
- **Toggle Drift Verification (`Metric -> Imperial -> Metric`):**
  - Row 1 `60×40×40 cm` (`1.920 CBM`) -> `23.62×15.75×15.75 in` (`1.9209 CBM`) -> `59.99×40.01×40.01 cm` (`1.9206 CBM`); Row 2 `35 cm` -> `13.78 in` -> `35.00 cm`, `50 cm` -> `19.69 in` -> `50.01 cm`.

---

## E. Business Logic, F. Regulatory, G. Output & J. Edge-Case Summary

| Edge Case / Issue | Location | Observed Result | Severity |
|---|---|---|---|
| Imperial mode (`in & lbs`) outputs & PDF | `lines 229–230, 271, 452–466` | Displays `kg` & `CBM` only on KPIs, WhatsApp summary, and PDF (`Tot Net (kg)`, `Tot Gross (kg)`, `Dims (in)`) | **P1** |
| `Metric <-> Imperial` unit toggle drift | `lines 128–143` | Permanently rewrites & rounds stored dimensions/weights via `round2` | **P1** |
| Imported draft from Tool 13 (`0 kg`, `0×0×0 cm`) | `lines 108–120` | Shows green success banner with zero warning that weights & dims are `0`, exporting `0 kg / 0 CBM` PDF! | **P1** |
| `grossWt < netWt` PDF download | `lines 193–286, 443` | Allows downloading customs-invalid PDF where `Gross < Net` without confirmation or PDF warning | **P1** |
| No per-row total weight & CBM preview in form | `lines 381–448` | Users entering total row weight instead of `Wt/Pkg` accidentally multiply weight by `Pkg Qty` (`20×`) | P2 |
| Missing `Container / Seal #`, `Ports`, `PO #` | Header (`357–370`) | Drops `poNumber`, `portLoading`, `portDischarge` from Commercial Invoice handoff | P2 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `PL-T1` | **P1** | `src/pages/tools/PackingListGenerator.tsx` | Canonical storage & `handleUnitChange` (`16–46, 128–165, 222–275, 452–466`) | Store canonical `cm` and `kg` in `PackingRow` (converting for display only, zero toggle drift); display `lbs` & `cu ft` alongside `kg` & `CBM` in UI KPIs, WhatsApp summary, and PDF columns (`Tot Net (lbs / kg)` or active unit with dual totals line in PDF footer) when `unitSystem === "imperial"`. | Toggling `Metric <-> Imperial` 10× produces `0.000` drift; Imperial PDF displays `lbs` and `cu ft` + metric `kg`/`CBM` totals. |
| `PL-T2` | **P1** | `src/pages/tools/PackingListGenerator.tsx` & `CommercialInvoiceGenerator.tsx` | Validation & Handoff (`108–125, 193, 326, 379–448`) | Add per-row live caption (`Row Total: X kg net · Y kg gross · Z CBM`); flag rows where `grossWt < netWt`, `grossWt <= 0`, or `length * width * height <= 0` and block/confirm before `handleDownloadPdf`; update `importedBanner` to prompt *"Enter package weights and carton dimensions below before exporting PDF"`; carry `poNumber`, `portLoading`, `portDischarge`, and optional `containerSealNo` from Tool 13 into Tool 14. | Clicking Download PDF with `grossWt < netWt` or `0 kg` prompts validation error; row subtotal caption prevents `20×` per-package entry mistakes; ports & PO transfer from Tool 13. |
