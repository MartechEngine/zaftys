# Tool 13 Audit: Free Commercial Invoice Generator (PDF) (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Commercial Invoice Generator (`Free Commercial Invoice Generator (Customs-Ready PDF)`)
- **Public URL:** `https://zaftys.com/free-tools/commercial-invoice-generator`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:85-94` (`slug: "commercial-invoice-generator"`, `category: "Shipping Docs"`)
- **Source Code Locations (100% Inspected):**
  - Page Component & Custom `jsPDF` Builder: `src/pages/tools/CommercialInvoiceGenerator.tsx` (lines `1–484`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts` (`sanitizePdfText`), `useToolStorage.ts`, `tool-themes.ts` (`tone: "orange"`)
- **Current Purpose:** Create zero-watermark international export Commercial Invoices (`Incoterms 2020`, HS codes, country of origin, EORI/EIN/IEC tax IDs, line items, freight & insurance) with vector `jsPDF` A4 export and 1-click `sessionStorage` draft transfer (`zaftys_exim_doc_draft`) into Tool 14 (`Packing List Generator`).
- **Actual Implemented Functionality & CRITICAL MICROSCOPIC DISCOVERIES:**
  1. **P0 / P1 Deterministic `EUR (€)` PDF Corruption Bug (`CommercialInvoiceGenerator.tsx:214, 251, 254, 257, 261`):**
     - Line `214`: `const pdfCurr = currency === "INR" ? "INR " : sym;` -> when `currency === "EUR"`, `pdfCurr` is `"€"` (`\u20ac`, codepoint `8364`, low byte `0xAC`).
     - Line `236` (line items) wraps `${pdfCurr}...` in `sanitizePdfText(...)`, which converts `\u20ac` -> `"EUR "` (`tool-pdf.ts:62`).
     - **LINES `251, 254, 257, AND 261` (`Goods Subtotal`, `Freight`, `Insurance`, and `TOTAL (EUR)`) FORGOT `sanitizePdfText(...)`!**
     - Because `jsPDF`'s built-in Type1 `helvetica` font truncates UTF-16 codepoints to low-byte Latin-1 (`8364 & 0xFF = 0xAC = "¬"`), **EVERY EURO COMMERCIAL INVOICE PDF PRINTS `¬9700.00`, `¬1850.00`, `¬120.00`, AND `TOTAL (EUR): ¬11670.00` (`¬` LOGICAL NOT GARBAGE CHARACTER!) IN ITS TOTALS BLOCK** — even though the default sample exporter on the page is in **Rotterdam, Netherlands (Eurozone)**!
  2. **P1 `jsPDF` Right-Aligned Column Text Overlap on Large Prices/Totals (`lines 204-210, 234-238`):**
     - `Qty` column at `x = 135` (`maxWidth = 18` -> `135..153`), `Unit Price` right-aligned at `x = 173`, `Total` right-aligned at `x = 194` (only **`21 mm`** between `173` and `194`!).
     - Without thousand separators (`toFixed(2)`), any line total `>= INR 1000000.00` (`₹10 Lakh`, `~23.5 mm` wide at `8.5pt`) extends left of `x = 173` and **physically collides on top of `Unit Price`**, while high unit prices (`INR 125000.00`) extend left of `x = 153` into `Qty`!
  3. **P2 Incoterms 2020 vs Freight / Insurance Customs Valuation Mismatch (`lines 31, 397, 456-465`):**
     - Selecting `EXW`, `FCA`, `FAS`, or `FOB` leaves `Freight ($1,850)` and `Insurance ($120)` active and summed into `Invoice Total`, risking double duty assessment at destination customs when ocean B/L freight is added onto an `FOB`-labeled invoice total! Selecting `CFR` or `CPT` similarly leaves `Insurance ($120)` active without warning.
  4. **P2 1-Click `Generate Matching Packing List` HandoffCollapses Quantities to `1` & Zeroes Weights/Dims (`lines 280-302`):**
     - Sends `qty: 1` for every line item (baking `" (200 PCS)"` into description text) with `0 kg` net/gross weights and `0×0×0` dimensions.
  5. **P2 Missing Essential Customs Fields & Validation:**
     - Missing `Payment Terms` (e.g. `30% T/T, 70% CAD` / `L/C`), `Signatory Name / Title`, `Country of Ultimate Destination`, HS code format hint (`4–10 digits`), and `hasUnsupportedPdfChars` warning when users enter non-Latin-1 scripts (Chinese, Devanagari, Arabic, Cyrillic).

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | Exporter & Consignee Identity Blocks (Name, Address, Tax/EORI/EIN/IEC) | **Fully implemented** | `CommercialInvoiceGenerator.tsx:373-388` | Uses `aria-label` on all 6 inputs (no visible `<label>` sub-captions above the 3 stacked boxes). |
| 2 | Invoice Metadata & 11 Incoterms 2020 (`EXW` to `DDP`) | **Partially implemented** | `CommercialInvoiceGenerator.tsx:31, 390-423` | No validation when `Freight > 0` on `EXW/FCA/FAS/FOB` or `Insurance > 0` on `EXW..CFR/CPT`. |
| 3 | Multi-Line Items (`SKU`, `Description`, `HS Code`, `Orig`, `Qty`, `Unit`, `Price`) | **Fully implemented** | `CommercialInvoiceGenerator.tsx:125-146, 426-454` | Sums `round2(qty * unitPrice)` per line so displayed line items reconcile to `Goods Subtotal` to the exact cent! |
| 4 | Vector A4 `jsPDF` Export (Multi-Page Pagination + Page `X of Y` Footer) | **Broken on `EUR` Currency & Large Totals (P0/P1)** | `CommercialInvoiceGenerator.tsx:148-278` | Raw `€` prints as `¬` in Totals block (`251-261`); `Unit Price` (`x=173`) and `Total` (`x=194`) collide on 7+ digit totals; non-Latin-1 characters silently stripped without UI warning. |
| 5 | 1-Click Draft Transfer to Tool 14 (`Packing List Generator`) | **Partially implemented** | `CommercialInvoiceGenerator.tsx:280-302, 474-478` | Clean single-consume `sessionStorage` handoff (`EXIM_DOC_DRAFT_KEY`), though `qty` resets to `1` carton and weights/dims initialize to `0`. |

---

## C. Input-Field Audit (All 23 Controls)

| # | Field / Group | State Key | JSX Line & Control | Type | Default | Bounds & Validation | Defects |
|---:|---|---|---|---|---|---|---|
| 1 | Display Currency | `currency` | `GlobalToolShell.tsx:113` | `GlobalCurrency` | `"USD"` | `USD, CAD, EUR, GBP, INR` | **`EUR` corrupts PDF totals to `¬`!** Symbol-only swap. |
| 2–4 | Exporter Name, Address, Tax ID | `exporterName`, `exporterAddress`, `exporterTaxId` | `376–378` `<Input aria-label>` | `string` | `"Apex Global Exports Ltd."`, Rotterdam NL | None | Single-line address input; non-WinAnsi chars stripped silently in PDF. |
| 5–7 | Consignee Name, Address, Tax ID | `consigneeName`, `consigneeAddress`, `consigneeTaxId` | `383–385` `<Input aria-label>` | `string` | `"Pacific Trade Imports LLC"`, Long Beach USA | None | Same as above. |
| 8 | Invoice # | `invoiceNumber` | `392` `<Input>` inside `<label>` | `string` | `"CI-2026-0842"` | None | Sanitized in PDF filename (`line 276`). |
| 9 | Date | `invoiceDate` | `396` `<Input type="date">` inside `<label>` | `string` | `UTC YYYY-MM-DD` | Native date | Uses `new Date().toISOString().slice(0, 10)` (UTC date, can be yesterday/tomorrow vs local timezone). |
| 10 | Incoterms 2020 | `incoterm` | `400` `<select>` inside `<label>` | enum | `"CIF"` | 11 Incoterms 2020 rules | No freight/insurance consistency warning. |
| 11 | Named Place | `namedPlace` | `406` `<Input>` inside `<label>` | `string` | `"Port of Long Beach"` | None | Required by Incoterms 2020 (`e.g. CIF Port of Long Beach, Incoterms 2020`); blank allowed silently. |
| 12 | PO # | `poNumber` | `410` `<Input>` inside `<label>` | `string` | `"PO-99412"` | None | Clean. |
| 13–14 | Port of Loading / Port of Discharge | `portLoading`, `portDischarge` | `414, 418` `<Input>` inside `<label>` | `string` | `"Rotterdam (NLRTM)"`, `"Los Angeles (USLAX)"` | None | Clean. |
| 15 | Reason for Export | `reasonExport` | `422` `<Input>` inside `<label>` | `string` | `"Commercial Sale"` | Free text (datalist for `Commercial Sale / Sample - No Commercial Value / Repair & Return / Warranty` would help) | Clean. |
| 16–19 | Item `SKU`, `Description`, `HS Code`, `Orig` (×N) | `items[i].*` | `436–448` `<Input>` inside `<label>` | `string` | 2 sample industrial items | None | No 6–10 digit HS format check or ISO-2 country code hint; new rows (`addItem`) have empty `hsCode: ""` with no customs-hold warning! |
| 20 | Item `Qty` (×N) | `items[i].qty` | `452` `<ToolNumberInput>` | `number` | `200`, `100` (new: `10`) | `min={0.01}`, `emptyFallback={1}` | Supports fractional quantities (`kg`, `m`); keystroke `min={0.01}` clamps `"0"` mid-edit. |
| 21 | Item `Unit` (×N) | `items[i].unit` | `456` `<Input>` | `string` | `"PCS"`, `"SET"` | Free text | Clean. |
| 22 | Item `Price` (×N) | `items[i].unitPrice` | `461` `<ToolNumberInput>` | `number` | `48.5`, `14.0` | `min={0}` | `0` allowed (e.g. free samples — though customs requires fair market value for customs purpose!). |
| 23–24 | Freight & Insurance | `freightCharge`, `insuranceCharge` | `471, 475` `<ToolNumberInput>` | `number` | `1850`, `120` | `min={0}` | Added unconditionally regardless of `incoterm`. |

---

## D. Mathematical & `jsPDF` Coordinate Audit

1. **Line-to-Subtotal Reconciliation (`lines 125-131`):**
   - $\text{lineTotal}_i = \text{round2}(\max(0, q_i) \times \max(0, p_i))$
   - $\text{subtotal} = \text{round2}\big(\sum_i \text{lineTotal}_i\big)$
   - $\text{grandTotal} = \text{round2}(\text{subtotal} + \max(0, F) + \max(0, I))$
   - Default check: $(200 \times 48.50) + (100 \times 14.00) = 9,700.00 + 1,400.00 = \$11,100.00$; $+\; 1,850 + 120 = \$13,070.00$. (**Exact cent-level reconciliation — zero penny-rounding mismatch between lines and subtotal!**)
2. **`jsPDF` Horizontal Layout Audit (`A4 width = 210 mm`, margins `14..196 mm` = `182 mm`):**
   - Current X-stops: `Desc: 16..92 (76mm)` | `HS: 98..118 (20mm)` | `Orig: 120..134 (14mm)` | `Qty: 135..153 (18mm)` | `Unit Price: right@173 (only 20mm from 153)` | `Total: right@194 (only 21mm from 173)`.
   - Fix: Narrow `Desc` slightly (`76 -> 68 mm`), move `HS -> 88`, `Orig -> 110`, `Qty -> 123`, `Unit Price -> right@164 (25 mm)`, `Total -> right@194 (30 mm)`, format numbers with `toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })`, and wrap **every** `doc.text` call in `sanitizePdfText`!

---

## E. Business Logic, F. Regulatory, G. Output & J. Edge-Case Summary

| Edge Case / Issue | Location | Observed Result | Severity |
|---|---|---|---|
| Select `EUR (€)` + Download PDF | `lines 214, 251–261` | Prints **`¬11100.00` / `¬13070.00`** (`¬` instead of `EUR`) in PDF totals block! | **P0 / P1** |
| Line total `>= 1,000,000.00` (`INR` or `USD`) | `lines 236–237` | `Total` (`right@194`) physically overlaps `Unit Price` (`right@173`) in PDF | **P1** |
| `incoterm = "FOB"` / `"EXW"` with `freightCharge = 1850` | `lines 397, 456–465` | Silently adds prepaid freight & insurance onto an `FOB`/`EXW` invoice without warning | P2 |
| Blank `hsCode` on added line items | `lines 136, 444` | Exports PDF with `HS Code: -`, risking immediate customs hold | P2 |
| Non-Latin-1 company/item text (Hindi, Chinese, accented) | `lines 169–175, 221` | Silently stripped to empty spaces in PDF with no `hasUnsupportedPdfChars` UI warning | P2 |
| `$0.00` unit price (`Reason = Sample`) | `line 461` | No reminder that customs requires `"Value for Customs Purposes Only"` (> $0) | P3 |

---

## K. Missing Features, L. Recommendations & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `CI-T1` | **P0 / P1** | `src/pages/tools/CommercialInvoiceGenerator.tsx` | `handleDownloadPdf` (`148–278`) | Wrap **all** totals/header `doc.text` strings (`lines 251, 254, 257, 260–261`) in `sanitizePdfText(...)` (or define `pdfCurr = sanitizePdfText(sym)` so `€` -> `"EUR "` and `₹` -> `"INR "` everywhere!); rebalance table X-columns (`Desc 68mm, HS@88, Orig@110, Qty@123, UnitPrice right@164, Total right@194`) and format amounts with comma separators; show `hasUnsupportedPdfChars` warning banner when inputs contain non-WinAnsi glyphs. | Exporting PDF in `EUR` prints `EUR 11,100.00` and `EUR 13,070.00` with zero `¬` characters; `INR 25,00,000.00` has zero column overlap. |
| `CI-T2` | **P2** | `src/pages/tools/CommercialInvoiceGenerator.tsx` | Incoterms validation, `Payment Terms` field, `handleSendToPackingList` (`280`) | Show amber Incoterms 2020 notice when `["EXW","FCA","FAS","FOB"].includes(incoterm) && (freightCharge > 0 \|\| insuranceCharge > 0)` or `["CFR","CPT"].includes(incoterm) && insuranceCharge > 0`; warn when any item `hsCode.trim() === ""`; add optional `paymentTerms` & `countryOfDestination` fields; preserve item `qty` context clearly in `EXIM_DOC_DRAFT_KEY`. | Selecting `FOB` with `Freight = $1,850` displays clear customs double-duty warning + 1-click `"Zero Freight & Insurance"` button. |
