# Tool 20 Audit: POD & Freight Invoice Packet Checker (Microscopic v2)

## A. Tool Overview

- **Tool Name:** POD & Invoice Packet Checker (`POD & Freight Invoice Packet Checker`)
- **Public URL:** `https://zaftys.com/free-tools/pod-invoice-checklist`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:155-164` (`slug: "pod-invoice-checklist"`, `category: "Shipping Docs"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/tools/PodInvoiceChecklist.tsx` (lines `1–451`)
  - Calculation & Due-Date Engine: `src/lib/tools/dispatch-calculators.ts` (`calculateInvoiceDueDate`, `auditInvoicePacket`, lines `360–439`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `ToolNumberInput.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "teal"`)
- **Current Purpose:** Pre-billing audit checklist and PDF packet cover-sheet generator reconciling agreed Rate Confirmation totals (`Linehaul + FSC + Accessorials`) against billed freight invoice totals to the exact cent, checking 5 required billing documents, and calculating UTC-safe `Net N` payment due dates before submitting to a broker AP queue or factoring company.
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (5 Concrete Issues):**
  1. **P2 Missing `"Clean POD — Free of OS&D (Over, Short & Damaged) Exceptions"` Check (`PodInvoiceChecklist.tsx:359-378`, `dispatch-calculators.ts:399`):**
     - Currently checks `"Receiver-signed Proof of Delivery (POD) with date/time"`, **omitting whether the receiver wrote shortage, damage, seal-broken, or temperature-rejection remarks on the POD**! In both US factoring (`recourse / chargeback hold`) and Indian GTA billing, an OS&D-marked POD cannot be submitted as a standard clean packet without an OS&D resolution note.
  2. **P2 `Import Saved Load` Leaves Old `billedInvoiceTotal` (`$2,525`) Stale, Causing False Variance Alert (`PodInvoiceChecklist.tsx:112-131`):**
     - Importing a `$1,950` load from Tool 15 or Tool 18 updates `agreedLinehaul`, `agreedFsc`, and `agreedAccessorials` (`Agreed Total = $1,950`), while leaving `billedInvoiceTotal` at the sample `$2,525` (`+$575.00` artificial variance!) with no 1-click `"Sync Billed = Agreed ($1,950)"` helper button!
  3. **P2 `Delivery Date` vs `Clean Packet Submission Date` Net-Clock Ambiguity (`lines 189, 274`):**
     - Broker `Net 30` clocks legally start when the **clean invoice packet is submitted/received**, NOT on physical delivery day. If a carrier delivers on `Dec 15` and submits the POD packet on `Dec 20`, actual `Net 30` due date is `Jan 19`, not `Jan 14`.
  4. **P2 Unsanitized `state.invoiceNumber` in PDF Download Filename (`line 143`):**
     - `filename: \`zaftys-invoice-packet-${state.invoiceNumber || "cover"}.pdf\`` breaks on standard Indian/global invoice numbers containing slashes (`"INV/2026/9910"`).
  5. **P3 No Handoff Link / Draft Push Into Tool 23 (`Freight Factoring Calculator`):**
     - Once an invoice packet (`$2,525`, `Net 30`) passes audit, the carrier's very next decision is often `"Factor today vs Broker QuickPay vs Wait Net 30"` (Tool 23), yet there is no 1-click link passing `invoiceAmount` and `netPaymentDays` to Tool 23!

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | `Import Saved Load` Draft Receiver (`readSharedDispatchLoad`) | **Partially implemented** | `PodInvoiceChecklist.tsx:112-131, 237-250` | Imports IDs, parties, currency, and agreed rates; leaves `billedInvoiceTotal` stale without 1-click sync button. |
| 2 | Cent-Exact Rate Variance Auditor (`Math.round(billed*100) !== Math.round(agreed*100)`) | **Fully implemented** | `dispatch-calculators.ts:403-408` | Immune to IEEE-754 float drift (`0.1 + 0.2`); flags exact `+$X.XX` / `-$X.XX` variance. |
| 3 | Leap-Year & Calendar-Overflow Safe UTC Due-Date Engine (`calculateInvoiceDueDate`) | **Fully implemented** | `dispatch-calculators.ts:362-375` | Rejects impossible dates like `2026-02-30` (`getUTCMonth() !== m - 1`) and adds `netDays` cleanly across month/year boundaries! |
| 4 | Conditional Accessorial Receipt Rule (`agreedAccessorials > 0 && !hasAccessorialReceipts`) | **Fully implemented** | `dispatch-calculators.ts:400-402`, `PodInvoiceChecklist.tsx:172-177` | Only requires lumper/detention/scale receipts when `agreedAccessorials > 0` (`"Not Required"` otherwise in PDF — smart!). |
| 5 | `Clear Blank` & `Reset Sample` + Cover Sheet PDF | **Partially implemented** | `PodInvoiceChecklist.tsx:64-82, 141-185, 429-437` | Needs filename sanitization on `invoiceNumber` and OS&D clean-POD check. |

---

## C. Input-Field Audit (All 16 Controls — 100% Wrapped in `<label>`)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Bounds & Validation |
|---:|---|---|---|---|---|---|
| 1 | Currency | `currency` | `GlobalToolShell.tsx:113` | `GlobalCurrency` | `"USD"` | Symbol-only swap (`Lead 7.4`). |
| 2–3 | Load / PO Ref & Invoice # | `loadId`, `invoiceNumber` | `257, 265` `<Input>` | `string` | `"RC-2026-4410"`, `"INV-2026-9910"` | Sanitize `invoiceNumber` in PDF filename. |
| 4 | Delivery / POD Date | `deliveryDateIso` | `273` `<Input type="date">` | `string` | `"2026-12-15"` | Validated via UTC calendar round-trip (`calculateInvoiceDueDate`). |
| 5 | Net Payment Terms (Days) | `netPaymentDays` | `282` `<ToolNumberInput integer>` | `integer` | `30` | `min={0}`, `max={180}`. |
| 6–7 | Broker / Bill-To & Carrier / Payee | `brokerName`, `carrierName` | `295, 304` `<Input>` | `string` | Sample Broker / Sample Carrier | Printed on PDF cover sheet. |
| 8–11 | Agreed Linehaul, Agreed FSC, Agreed Accessorials, Billed Invoice Total | `agreedLinehaul`..`billedInvoiceTotal` | `319–354` `<ToolNumberInput min={0}>` | `number` | `2200, 250, 75` -> `2525` | Warns if both `0` or if `billed !== agreed` by `>= $0.01`. |
| 12–16 | 5 Packet Document Checkboxes | `hasLoadReference`..`hasAccessorialReceipts` | `361–378` `<input type="checkbox">` | `boolean` | `true, true, true, true, false` | Defaults `hasAccessorialReceipts = false` on `$75` accessorial to showcase hold banner. |

---

## D. Mathematical & Calculation Audit

- **Formulas (`dispatch-calculators.ts:389-424`):**
  - $A_{\text{tot}} = \max(0, L) + \max(0, \text{FSC}) + \max(0, \text{Acc})$, $\quad B = \max(0, B_{\text{inv}})$, $\quad V = B - A_{\text{tot}}$.
  - Variance trigger: $\text{round}(100 B) \neq \text{round}(100 A_{\text{tot}})$.
  - Due date: $\text{UTC}(Y, M-1, D + \lfloor \max(0, N_{\text{days}}) \rfloor)$.
- **Default Verification:** $2200 + 250 + 75 = \$2,525.00$; $B = \$2,525.00 \implies V = \$0.00$; `2026-12-15` + `30` days = `2027-01-14`; `agreedAccessorials = 75 > 0` with `hasAccessorialReceipts = false` -> `readyToSubmit = false` (`1` warning: missing accessorial receipts). Ticking `hasAccessorialReceipts` turns banner emerald `"Ready to Submit"`. (**100% Exact!**)

---

## E. Business Logic, G. Output & M. Microscopic Implementation Roadmap

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `POD-T1` | **P2** | `src/lib/tools/dispatch-calculators.ts` & `PodInvoiceChecklist.tsx` | `auditInvoicePacket` (`377`), Form (`273, 350, 361`), PDF (`143`) | Add `hasCleanPodNoOsd?: boolean` (default `true` or explicit 6th checkbox `"Clean POD — no shortage, damage, or OS&D exceptions noted"`); add 1-click `"Match Agreed"` button on `Billed Invoice Total`; clarify date label as `"Packet Submission / POD Date (Net Clock Start)"`; sanitize `invoiceNumber` in PDF filename; add `"Compare Factoring vs QuickPay"` CTA linking to Tool 23 (`?invoice=${audit.billed}&netDays=${state.netPaymentDays}`). | Unchecking `Clean POD (No OS&D)` holds packet for OS&D review; `"INV/26/01"` exports valid filename; 1-click button syncs `billedInvoiceTotal = audit.agreedTotal`. |
