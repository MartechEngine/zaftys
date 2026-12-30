# Tool 01 Audit: Free Online LR / Bilty PDF Maker (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Free Online LR / Bilty PDF Maker (`Free Online LR / Bilty PDF Generator (India)`)
- **Public URL:** `https://zaftys.com/free-tools/lr-bilty-generator`
- **Catalog Entry:** `src/lib/free-tools-catalog.ts:15-24` (`slug: "lr-bilty-generator"`, `category: "Documents & GST"`)
- **Source Code Locations (100% Inspected):**
  - Page Component: `src/pages/resources/LrBiltyGenerator.tsx` (lines `1–1804`)
  - Printable Consignment Sheet Component: `src/components/resources/LrDocumentSheet.tsx` (lines `1–558`)
  - Pure Helpers & GST Engine: `src/lib/tools/lr-helpers.ts` (lines `1–174`)
  - Client PDF/PNG Rasterizer: `src/lib/tools/lr-export.ts` (lines `1–77`)
  - Vehicle Datalist Master: `src/lib/tools/indian-trucks-master.ts` (`lrVehicleTypeSuggestions`, lines `802–821`)
  - Shared Dependencies: `ToolPageLayout.tsx`, `ToolActionBar.tsx`, `useToolStorage.ts`, `ist-date.ts`, `tool-themes.ts` (`tone: "orange"`)
- **Current Purpose:** Browser-local Indian Goods Transport Agency (GTA) Consignment Note / Lorry Receipt (LR / Bilty / GR) creator and A4 PDF / PNG / print generator.
- **Advertised Functionality:**
  - GST Rule 54(3) compliant Lorry Receipts (SAC 996511) with 5% RCM, 5% FCM (no ITC), 18% FCM (full ITC), and Exempt modes.
  - Auto CGST+SGST vs IGST split from 15-character GSTIN state codes.
  - Multi-item cargo table (up to 5 items), Indian numbering words (`Lakh` / `Crore`), custom company logo upload, up to 5 locally saved parties, single-A4 / 3-copy set / 2-up half-A4 print modes, Classic Ink-Saver vs Modern Corporate Navy templates, confidential freight hiding, and POD acknowledgement box.
- **Actual Implemented Functionality:**
  - All advertised visual workflows exist and execute client-side (`localStorage` keys `zaftys_tool_lr_bilty_v2` and `zaftys_tool_lr_parties_v2`), with direct rasterized A4 PDF (`html-to-image` `toPng` at `2.2x` pixel ratio embedded in `jsPDF` A4 portrait), `2.5x` PNG download, and native `window.print()`.
  - **However**, microscopic line-by-line inspection uncovered **14 concrete defects** across weight clamping discrepancy (`liveMetrics` vs `LrDocumentSheet`), `"Paid"` freight basis vs `"Advance Paid"` ledger contradiction, Tab 4 LCD tax rounding mismatch (`±₹1`) and unlabeled RCM tax display, unregistered recipient GST / IGST Section 12(8) handling, missing `₹50,000` e-Way Bill threshold alert, missing HSN column, raw `<Input type="number">` traps, canvas PNG re-encoding bloat, and 35+ unassociated `<label>` elements across Tabs 2–4.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 4-Tab Horizontal Wizard (`1. Transporter`, `2. Parties`, `3. Cargo`, `4. Freight`) + Prev/Next Bar | **Fully implemented** | `LrBiltyGenerator.tsx:582-615, 1484-1522` | Tab warning `!` badge triggers on invalid GSTIN or invalid non-empty e-Way Bill; lacks `role="tablist"` / `role="tab"` / `aria-selected`. |
| 2 | Local Persistence (`form` + `savedParties`) & 2-Click Sample Reset | **Fully implemented** | `LrBiltyGenerator.tsx:154-160, 529-536` | Uses `useToolStorage`; **caveat:** shallow schema validation in `useToolStorage.ts:29-42` does not validate `cargoItems[]` row keys if storage is mutated. |
| 3 | URL Query Parameter Handoff (`?gstMode=&freight=&ewayExpiry=`) | **Partially implemented** | `LrBiltyGenerator.tsx:169-180` | Mutates and **overwrites** persisted `localStorage` state on every reload while query params remain in the browser URL bar. |
| 4 | PAN Extraction from Transporter GSTIN (`From GSTIN` button) | **Fully implemented** | `LrBiltyGenerator.tsx:419-421, 692-704` | Slices `transporterGstin.trim().toUpperCase().slice(2, 12)` when chars 1–12 match regex. |
| 5 | Serial LR Number Auto-Increment (`+1 Next`) | **Partially implemented** | `LrBiltyGenerator.tsx:764-771`, `lr-helpers.ts:154-160` | Preserves leading zeros (`LR-2026-0104` -> `LR-2026-0105`), **but** uses `Number(digits) + 1`, losing integer precision if trailing digits exceed 15 digits (`Number.MAX_SAFE_INTEGER`, e.g., a 16-digit numeric serial). |
| 6 | Browser-Local Company Logo Upload & Resize | **Partially implemented** | `LrBiltyGenerator.tsx:203-220, 838-888` | Caps width at `320px`, **but** does not cap height, ignores `0.9` quality arg because it encodes `image/png`, lacks file-size cap, and lacks `FileReader`/`Image.onerror` feedback. |
| 7 | Up to 5 Saved Local Parties (`Save Locally` / `From` / `To` / `X`) | **Fully implemented** | `LrBiltyGenerator.tsx:257-293, 897-935` | Case-insensitive deduplication by `party.name`; silently no-ops if `name` is blank. |
| 8 | Multi-Row Cargo Table (`1–5` items, `MT` / `kg` selector) | **Partially implemented** | `LrBiltyGenerator.tsx:222-255, 1188-1285`, `LrDocumentSheet.tsx:115-117, 353-391` | **Broken negative handling:** `liveMetrics` clamps negative `chargedWeight` to `0`, whereas `LrDocumentSheet` sums raw negative `packages`, `actualWeight`, and `chargedWeight` directly onto the PDF! No HSN code column. |
| 9 | GSTIN & 12-Digit e-Way Bill Format Validation | **Partially implemented** | `lr-helpers.ts:8-17`, `LrBiltyGenerator.tsx:381-385, 1166-1176` | Empty strings return `true` (valid)! No warning when `declaredValue >= ₹50,000` and `ewayBillNo === ""`. GSTIN regex allows invalid state codes (`00`, `98`) and skips Mod-36 check digit. |
| 10 | Auto Intra-State (`CGST+SGST`) vs Inter-State (`IGST`) Detection | **Partially implemented** | `LrBiltyGenerator.tsx:182-193, 1390-1416`, `lr-helpers.ts:19-23` | Works when both GSTINs are valid; **breaks** when billing party is unregistered (`billingState = null` leaves `supplyType` frozen at previous state, and manual toggle is hidden in `rcm_5`). |
| 11 | Freight & GST Financial Table + Indian Rupees in Words | **Partially implemented** | `LrBiltyGenerator.tsx:346-379, 1456-1478`, `LrDocumentSheet.tsx:79-114, 417-519`, `lr-helpers.ts:29-151` | **Broken ledger combination:** Selecting `Freight Basis = "Paid"` while `advancePaid > 0` prints `Grand Total ₹53,700`, `Less: Advance Paid −₹15,000`, `Balance Payable ₹0`! Also Tab 4 LCD `Math.round(gstAmount)` differs by `₹1` from `Math.round(cgst)+Math.round(sgst)` on `0.25+0.25` half-rupee splits. |
| 12 | Confidential Freight Hiding (`Hide Freight ₹ on Print`) | **Fully implemented** | `LrBiltyGenerator.tsx:1420-1428`, `LrDocumentSheet.tsx:96, 426-431` | Replaces rupee figures on sheet, top KPI strip, and WhatsApp summary with `Freight As Agreed (...)`. |
| 13 | 3 Print Modes (`Single`, `3-Copy Set`, `2-Up Half-A4`) & 2 Templates | **Partially implemented** | `LrBiltyGenerator.tsx:781-835, 1525-1607` | `2-Up Half-A4` hardcodes `Original - Consignor Copy` + `Triplicate - Driver / POD Copy` (no option to include `Consignee Copy`). |
| 14 | Direct A4 PDF, 2.5x PNG & Native Print Export | **Partially implemented** | `LrBiltyGenerator.tsx:295-344, 1610-1732`, `lr-export.ts:28-76` | In `three-copy` mode, `Download PNG Image` exports **only the currently previewed single copy** (`previewCopyIndex`) instead of all 3 copies, without warning before click. Raster PDF is non-searchable image PDF (~0.5–1.5 MB). |

---

## C. Input-Field Audit (Every Input Across All 4 Tabs — 44 Controls)

### Tab 1: Transporter & Settings (`LrBiltyGenerator.tsx:620-891`)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Required / Optional | Bounds & Validation | Formula / Output Usage & Defects |
|---:|---|---|---|---|---|---|---|---|
| 1 | Transport Company / GTA Name | `transporterName` | `650` `<Input>` inside `<label>` | `string` | `"SHREE GANESH ROADLINES"` | Optional in code (should be Required) | None (no `maxLength`) | Sheet header (`LrDocumentSheet.tsx:194`), signature block (`551`), WhatsApp summary (`389`). Blank falls back to `"TRANSPORT COMPANY NAME"`. |
| 2 | Transporter GSTIN | `transporterGstin` | `660` `<Input maxLength={15}>` inside `<label>` | `string` | `"27AAAAA0000A1Z5"` | Optional (`""` = valid) | Uppercased; `isValidGstin` regex check | Extracts 2-digit `transporterState` (`182`), enables `From GSTIN` PAN button (`419`), prints in header (`227`). **Defect:** Invalid state prefixes like `00` pass regex; sample default is a dummy placeholder GSTIN. |
| 3 | PAN (Optional) | `transporterPan` | `679` `<Input id="lr-transporter-pan" maxLength={10}>` | `string` | `"AAAAA0000A"` | Optional | Uppercased; **no PAN regex check** (`^[A-Z]{5}[0-9]{4}[A-Z]$`) | Printed in header (`228`). Invalid 10-char string like `"1234567890"` prints without warning. |
| 4 | Branch / Office Address | `transporterAddress` | `709` `<Input>` inside `<label>` | `string` | `"Plot 42, Transport Nagar, Nagpur, Maharashtra 440026"` | Optional | None | Printed in header (`207`). Single-line `<Input>` instead of multi-line or length-guided input. |
| 5 | Phone / Mobile | `transporterPhone` | `719` `<Input type="tel">` inside `<label>` | `string` | `"+91-98220-00000"` | Optional | None (no format check) | Printed in header (`218`). |
| 6 | Email (Optional) | `transporterEmail` | `728` `<Input type="email">` inside `<label>` | `string` | `"dispatch@shreeganeshroadlines.in"` | Optional | Native browser `type="email"` | Printed in header (`220`). |
| 7 | Fleet Tagline (Optional) | `transporterTagline` | `737` `<Input>` inside `<label>` | `string` | `"All India FTL, ODC & Container Fleet"` | Optional | None | Printed under GTA name (`201`). |
| 8 | Jurisdiction City | `jurisdictionCity` | `748` `<Input>` inside `<label>` | `string` | `"Nagpur"` | Optional | None | Printed in Terms Clause #3 (`LrDocumentSheet.tsx:546`); falls back to `"origin city"`. |
| 9 | LR / Bilty Number | `lrNumber` | `765` `<Input id="lr-number-input">` | `string` | `"LR-2026-0104"` | Optional in code (Statutory Required!) | None | Header meta box (`246`), top KPI (`543`), PDF/PNG filename (`sanitizeLrFilename`), `+1 Next` (`incrementLrNumber`). Blank prints `"-"`. |
| 10 | LR Date | `lrDate` | `783` `<Input type="date">` inside `<label>` | `string` (`YYYY-MM-DD`) | `getIstDateIso()` | Optional | Native date picker | Printed raw as `YYYY-MM-DD` (`250`) instead of Indian `DD-MM-YYYY` format! |
| 11 | Print Mode | `printLayout` | `792` `<select>` inside `<label>` | enum | `"single"` | Required | `"single" \| "three-copy" \| "two-up"` | Controls preview & export page generation (`1567-1605`, `1698-1731`). |
| 12 | Visual Template | `template` | `809` `<select>` inside `<label>` | enum | `"classic"` | Required | `"classic" \| "modern"` | Controls ink-saver border vs dark-navy header band (`LrDocumentSheet.tsx:120-137`). |
| 13 | Copy Label | `copyLabel` | `823` `<select id="lr-copy-label">` | string | `"Original - Consignor Copy"` | Conditional (`printLayout === "single"`) | 4 options (`Original`, `Duplicate`, `Triplicate`, `Quadruplicate`) | Controls top-right copy badge (`157`) and regex `showPodBox` (`/driver\|pod\|consignee/i` at `LrDocumentSheet.tsx:121`). |
| 14 | Upload Logo | `logoDataUrl` | `870` `<input type="file">` inside `<label>` | DataURL string | `""` | Optional | `accept="image/png,image/jpeg,image/webp"` | Canvas-resized to `maxW = 320px` PNG (`203-220`) and stored in `localStorage`. |

### Tab 2: Parties & Route (`LrBiltyGenerator.tsx:894-1084`)

> **Accessibility Defect Affecting ALL 12 Controls in Tab 2:** Every `<label>` in Tab 2 is a sibling `<label>` with **no `htmlFor` and no `id`** on `<Input>`/`<select>`. Screen readers announce 12 unlabeled controls.

| # | Field Label | State Key | JSX Line & Control | Type | Default | Bounds & Validation | Formula / Output Usage & Defects |
|---:|---|---|---|---|---|---|---|
| 15 | From City (Origin) | `fromCity` | `943` `<Input>` (unlinked label) | `string` | `"Nagpur, MH"` | None | Route strip (`275`), filename slug (`lr-export.ts:8`), WhatsApp summary (`391`). |
| 16 | To City (Destination) | `toCity` | `947` `<Input>` (unlinked label) | `string` | `"Pune (Chakan), MH"` | None | Route strip (`279`), filename slug (`lr-export.ts:9`), WhatsApp summary (`391`). |
| 17 | Delivery Type | `deliveryType` | `951` `<select>` (unlinked label) | enum | `"Door Delivery"` | `"Door Delivery" \| "Godown Delivery"` | Route strip (`284`). Missing `"Port / CFS Delivery"` & `"Rail Siding"`. |
| 18 | Billing / RCM Party | `billingParty` | `964` `<select>` (unlinked label) | enum | `"Consignee"` | `"Consignee" \| "Consignor"` | Selects `billingGstin` for `supplyType` (`184`) and `gstPayableBy` under `rcm_5` (`88`). Missing `"Third-Party / Broker"`. |
| 19 | Consignor Name | `consignorName` | `996` `<Input>` (unlinked label) | `string` | `"Vidarbha Steel Rolling Mills Pvt Ltd"` | None | Consignor box (`304`), `Save Locally` (`259`). |
| 20 | Consignor GSTIN (15 chars) | `consignorGstin` | `1005` `<Input maxLength={15}>` (unlinked) | `string` | `"27BBBBB1111B1Z2"` | `isValidGstin` (`""` allowed) | Used for `billingState` when `billingParty === "Consignor"`. |
| 21 | Consignor Address | `consignorAddress` | `1018` `<Input>` (unlinked label) | `string` | `"MIDC Hingna Industrial Area, Nagpur, MH 440016"` | None | Consignor box (`306`). |
| 22 | Consignor Phone | `consignorPhone` | `1027` `<Input>` (**missing `type="tel"`**, unlinked) | `string` | `"+91-712-2401100"` | None | Consignor box (`310`). Missing `type="tel"` on mobile! |
| 23 | Consignee Name | `consigneeName` | `1051` `<Input>` (unlinked label) | `string` | `"Chakan Auto Components Ltd"` | None | Consignee box (`319`), `Save Locally` (`266`). |
| 24 | Consignee GSTIN (15 chars) | `consigneeGstin` | `1060` `<Input maxLength={15}>` (unlinked) | `string` | `"27CCCCC2222C1Z9"` | `isValidGstin` (`""` allowed) | Used for `billingState` when `billingParty === "Consignee"`. |
| 25 | Consignee Address | `consigneeAddress` | `1073` `<Input>` (unlinked label) | `string` | `"MIDC Phase II, Chakan, Pune, MH 410501"` | None | Consignee box (`321`). |
| 26 | Consignee Phone | `consigneePhone` | `1082` `<Input>` (**missing `type="tel"`**, unlinked) | `string` | `"+91-2135-660200"` | None | Consignee box (`325`). Missing `type="tel"` on mobile! |

### Tab 3: Truck & Cargo (`LrBiltyGenerator.tsx:1087-1287`)

> **Accessibility Defect Affecting ALL Controls in Tab 3:** Zero `htmlFor`/`id` bindings; `weightUnit` `<select>` (`1196`) has **no label or `aria-label` at all**.

| # | Field Label | State Key | JSX Line & Control | Type | Default | Bounds & Validation | Formula / Output Usage & Defects |
|---:|---|---|---|---|---|---|---|
| 27 | Truck Reg. Number | `truckNumber` | `1097` `<Input>` (unlinked) | `string` | `"MH-27-BX-4821"` | Uppercased; **no RC regex hint** | Header meta box (`254`), WhatsApp summary (`392`). |
| 28 | Vehicle Type | `vehicleType` | `1106` `<Input list="lr-vehicle-types">` (unlinked) | `string` | `"12W Taurus"` | Free text + 18 datalist presets | Header meta box (`258`). |
| 29 | Driver Name | `driverName` | `1121` `<Input>` (unlinked) | `string` | `"Rajesh Yadav"` | None | Route strip (`290`). Missing **Driver DL No.** field (common statutory/insurance check). |
| 30 | Driver Mobile | `driverPhone` | `1125` `<Input>` (**missing `type="tel"`**, unlinked) | `string` | `"+91-98901-12345"` | None | Route strip (`291`). Missing `type="tel"`. |
| 31 | Party Invoice No. | `invoiceNo` | `1145` `<Input>` (unlinked) | `string` | `"INV/26-27/0892"` | None | Invoice ref box (`397`). |
| 32 | Invoice Date | `invoiceDate` | `1149` `<Input type="date">` (unlinked) | `string` | `getIstDateIso()` | Native date picker | Printed raw `YYYY-MM-DD` (`398`). |
| 33 | Declared Value (₹) | `declaredValue` | `1159` `<Input type="number" min={0}>` (unlinked) | `string` | `"1850000"` | **NOT in `LR_CHARGE_KEYS`!** Negatives allowed via keyboard! | Printed as `₹18,50,000` (`404`). **Defect:** Typing `-50000` stores `"-50000"` and prints `"-"`. Does **not** trigger missing e-Way Bill alert when `>= 50000`! |
| 34 | e-Way Bill No. | `ewayBillNo` | `1172` `<Input maxLength={12}>` (unlinked) | `string` | `"271009845120"` | Strips `\D`; `isValidEwayBill` checks 12 digits if non-empty; **missing `inputMode="numeric"`** | Printed in ref box (`409`). Empty string shows zero warning even when `declaredValue = 1850000` (`₹18.5 Lakh`)! |
| 35 | e-Way Bill Expiry Date | `ewayBillExpiry` | `1183` `<Input type="date">` (unlinked) | `string` | `""` | Native date picker (no time component; no `expiry < lrDate` check!) | Printed in ref box (`413`). **Defect:** e-Way Bills expire at `23:59 IST` on a date, and user can pick an expiry date earlier than `lrDate` without warning! |
| 36 | *(Unlabeled Weight Unit)* | `weightUnit` | `1196` `<select>` (**no label/aria-label**) | enum | `"MT"` | `"MT" \| "kg"` | Column header & decimal places (`2` for `MT`, `0` for `kg` at `LrDocumentSheet.tsx:385, 388`). Switching `MT` <-> `kg` changes label only (no `×1000` conversion). |
| 37 | Cargo Row: Pkgs (×1..5) | `cargoItems[i].packages` | `1220` `<Input>` (unlinked) | `string` | `"4"` (new row `"1"`) | **NO `min`, NO clamping, NO `inputMode="numeric"`!** | Summed via `Number(r.packages) \|\| 0` (`LrDocumentSheet.tsx:115`). Negative numbers reduce total package count! |
| 38 | Cargo Row: Packing (×1..5) | `cargoItems[i].packingType` | `1228` `<select>` (unlinked) | `string` | `"Coils"` (new `"Cartons"`) | 7 options (`Coils`, `Cartons`, `Bags`, `Pallets`, `Drums`, `Bundles`, `Loose`) | Printed next to package count (`367`). Missing `"Boxes"`, `"Crates"`, `"IBC Tanks"`, `"Cylinders"`. |
| 39 | Cargo Row: Description (×1..5) | `cargoItems[i].description` | `1246` `<Input>` (unlinked) | `string` | `"HR Steel Coils..."` | None | Cargo table (`369`). Missing **HSN Code** field! |
| 40 | Cargo Row: Actual Wt (×1..5) | `cargoItems[i].actualWeight` | `1256` `<Input>` (unlinked) | `string` | `"24.5"` | **NO clamping, NO `inputMode="decimal"`!** | Summed raw in `LrDocumentSheet.tsx:116` (`-10` subtracts 10 MT!). |
| 41 | Cargo Row: Charged Wt (×1..5) | `cargoItems[i].chargedWeight` | `1266` `<Input>` (unlinked) | `string` | `"25.0"` | **NO clamping on input, NO `inputMode="decimal"`!** | Clamped `Math.max(0, ...)` in `liveMetrics` (`359`) **but unclamped** in `LrDocumentSheet.tsx:117`! No warning when `chargedWeight < actualWeight`! |

### Tab 4: Freight & GST (`LrBiltyGenerator.tsx:1290-1482`)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Bounds & Validation | Formula / Output Usage & Defects |
|---:|---|---|---|---|---|---|---|
| 42 | Freight Basis | `freightBasis` | `1300` `<select>` (unlinked) | enum | `"TBB (To Be Billed)"` | `"TBB (To Be Billed)" \| "To Pay" \| "Paid"` | Forces `balance = 0` when `"Paid"`, **but** fails to hide/disable `Advance Paid` (`LrDocumentSheet.tsx:495`), creating contradictory math on PDF! |
| 43–48 | Basic Freight, Loading/Hamali, Unloading, Bilty Charges, Other/Detention, Advance Paid (₹) | `basicFreight`, `loadingCharges`, `unloadingCharges`, `biltyCharges`, `otherCharges`, `advancePaid` | `1317–1369` `<Input type="number" min={0}>` (unlinked) | `string` | `"52000"`, `"1500"`, `"0"`, `"200"`, `"0"`, `"15000"` | Clamped via `clampLrCharge` (`< 0` -> `"0"`); raw `<input type="number">` allows scroll-wheel mutation & `"e"` | Summed into `subtotal`; `advancePaid` subtracted from `displayGrandTotal`. **Defect:** No warning when `advancePaid > displayGrandTotal`. |
| 49 | Tax Mode | `gstMode` | `1376` `<select>` (unlinked) | `LrGstMode` | `"rcm_5"` | `"rcm_5" \| "fcm_5" \| "fcm_18" \| "exempt"` | Controls GST rate & liability (`getLrGstMeta`). |
| 50 | Risk / Liability | `riskMode` | `1390` `<select>` (unlinked) | enum | `"At Owner's Risk"` | `"At Owner's Risk" \| "At Carrier's Risk"` | Route strip (`284`) & Terms Clause #1 (`545`). |
| 51 | Tax Split (`CGST + SGST` / `IGST`) | `supplyType` | `1402–1422` 2 buttons (no `aria-pressed`) | enum | `"intra"` | `"intra" \| "inter"` (visible only in `fcm_5` / `fcm_18`) | Hidden in `rcm_5`, leaving stale `supplyType` in RCM declaration if GSTIN is later cleared! |
| 52 | Hide Freight ₹ on Print | `hideFreightOnPrint` | `1427` `<input type="checkbox">` inside `<label>` | `boolean` | `false` | Boolean | Suppresses rupee amounts on sheet & KPIs. |
| 53 | Transit Insurance Covered | `insured` | `1436` `<input type="checkbox">` inside `<label>` | `boolean` | `false` | Boolean | Toggles `insurerName` & `policyNo` inputs and note (`LrDocumentSheet.tsx:417`). |
| 54–55 | Insurer Name / Policy Number | `insurerName`, `policyNo` | `1446–1456` `<Input>` (**placeholder only, NO `<label>` or `aria-label`!**) | `string` | `""`, `""` | Conditional on `insured === true` | Printed under invoice box (`418`). |
| 56 | Special Remarks (Optional) | `remarks` | `1462` `<Input>` (unlinked) | `string` | `""` | None | Printed inside GST declaration box (`528`). |

---

## D. Mathematical & Calculation Audit

### 1. Freight Subtotal, GST Split, Grand Total & Balance
- **Source Locations:**
  - `src/lib/tools/lr-helpers.ts:96-151` (`getLrGstMeta`)
  - `src/pages/resources/LrBiltyGenerator.tsx:346-379` (`liveMetrics`)
  - `src/components/resources/LrDocumentSheet.tsx:79-114` (`LrDocumentSheet`)
- **Extracted Formulas:**
  $$\text{subtotal} = \max(0, B) + \max(0, L) + \max(0, U) + \max(0, C_{\text{bilty}}) + \max(0, O)$$
  $$\text{ratePct} = \begin{cases} 0 & \text{if } \text{mode} = \text{exempt} \\ 18 & \text{if } \text{mode} = \text{fcm\_18} \\ 5 & \text{if } \text{mode} \in \{\text{rcm\_5}, \text{fcm\_5}\} \end{cases}$$
  $$\text{gstAmount} = \frac{\text{subtotal} \times \text{ratePct}}{100}$$
  - For `fcm_5` or `fcm_18`:
    - If `supplyType === "intra"`: $\text{cgst} = \text{gstAmount}/2$, $\text{sgst} = \text{gstAmount}/2$, $\text{igst} = 0$.
    - If `supplyType === "inter"`: $\text{igst} = \text{gstAmount}$, $\text{cgst} = 0$, $\text{sgst} = 0$.
    - $\text{displayGrandTotal} = \text{round}(\text{subtotal}) + \text{round}(\text{cgst}) + \text{round}(\text{sgst}) + \text{round}(\text{igst})$.
  - For `rcm_5` or `exempt`:
    - $\text{displayGrandTotal} = \text{round}(\text{subtotal})$.
  - Balance Payable:
    $$\text{displayBalance} = \begin{cases} 0 & \text{if } \text{freightBasis} = \text{"Paid"} \\ \max(0, \text{displayGrandTotal} - \text{round}(\text{advance})) & \text{otherwise} \end{cases}$$

### 2. Independently Verified Worked Examples & Confirmed Discrepancies

#### Example 1 — Default Sample (`rcm_5`, Nagpur -> Pune):
- Inputs: `basic = 52000`, `loading = 1500`, `unloading = 0`, `bilty = 200`, `other = 0`, `advance = 15000`, `gstMode = "rcm_5"`, `freightBasis = "TBB (To Be Billed)"`.
- Independent Calculation:
  - `subtotal` = $52,000 + 1,500 + 0 + 200 + 0 = ₹53,700$.
  - RCM GST liability (paid by Consignee directly to Govt, not added to GTA invoice) = $53,700 \times 5\% = ₹2,685$.
  - `displayGrandTotal` = $₹53,700$.
  - `displayBalance` = $53,700 - 15,000 = ₹38,700$.
  - Words (`balanceWords = true`): `"Rupees Thirty Eight Thousand Seven Hundred Only"`.
- **Actual Code Output vs Discrepancy #1 (`LrBiltyGenerator.tsx:1465-1477`):**
  - Top KPI & Printed Sheet: `Grand Total ₹53,700`, `Balance ₹38,700` (**Matches**).
  - **Tab 4 LCD Panel Defect:** Displays `Subtotal: ₹53,700 | Tax (5%): ₹2,685 | Balance: ₹38,700` without stating `"RCM (Party Pays)"`, making the 3 numbers on the LCD appear not to add up ($53,700 + 2,685 - 15,000 = 41,385 \neq 38,700$).

#### Example 2 — Half-Rupee Rounding Split Discrepancy (`fcm_5`, Intra-State):
- Inputs: `basic = 10010`, all other charges `0`, `advance = 0`, `gstMode = "fcm_5"`, `supplyType = "intra"`.
- Independent Calculation:
  - Exact 5% GST = $10,010 \times 0.05 = ₹500.50$ (`CGST 2.5% = ₹250.25`, `SGST 2.5% = ₹250.25`).
- **Actual Code Output (`LrDocumentSheet.tsx:104-108` vs `LrBiltyGenerator.tsx:1469`):**
  - `cgstAmt = Math.round(250.25) = ₹250`; `sgstAmt = Math.round(250.25) = ₹250`.
  - `displayGrandTotal = 10010 + 250 + 250 = ₹10,510`.
  - **Discrepancy #2:** Tab 4 LCD (`line 1469`) renders `Math.round(liveMetrics.gst.gstAmount)` = `Math.round(500.5)` = **`₹501`**, while `Balance` next to it renders **`₹10,510`** ($10,010 + 501 \neq 10,510$)!
  - **Discrepancy #3:** Under standard Indian GST invoicing practice, `CGST` and `SGST` are typically retained to 2 decimal places (`₹250.25 + ₹250.25 = ₹500.50`, rounded only at final invoice total with a `Round Off` line) rather than rounding each component individually to whole rupees (`losing ₹0.50–₹1.00`).

#### Example 3 — `"Paid"` Freight Basis + Non-Zero Advance Contradiction (`LrDocumentSheet.tsx:110-114, 495-509`):
- Inputs: Default charges (`subtotal = ₹53,700`, `advancePaid = ₹15,000`), user changes `Freight Basis` to `"Paid"`.
- **Actual Printed Output on PDF:**
  - `Grand Total: ₹53,700`
  - `Less: Advance Paid: −₹15,000`
  - `Balance Payable: ₹0`
- **Discrepancy #4 (Root Cause):** `displayBalance` hardcodes `0` when `freightBasis === "Paid"`, while `LrDocumentSheet.tsx:495` still renders the `Less: Advance Paid (−₹15,000)` and `Balance Payable (₹0)` rows whenever `advance > 0`, producing an arithmetic falsehood ($53,700 - 15,000 = 0$) on a statutory document.

#### Example 4 — Negative Cargo Row Weight Desync (`LrBiltyGenerator.tsx:359` vs `LrDocumentSheet.tsx:115-117`):
- Inputs: Row 1 `chargedWeight = "25.0"`, Row 2 `chargedWeight = "-10"`, `packages = "-3"`, `actualWeight = "-10"`.
- **Actual Output:**
  - Top KPI Strip (`LrBiltyGenerator.tsx:549`): **`25.0 MT`** (uses `Math.max(0, Number(r.chargedWeight) || 0)`).
  - Printed PDF Sheet (`LrDocumentSheet.tsx:388`): **`15.00 MT`** (`25 + (-10)` without `Math.max(0, ...)`) and `Total: 1` package (`4 + (-3)`).

### 3. Indian Number-to-Words (`numberToIndianWords`, `lr-helpers.ts:47-81`)
- Caps `safe` at `Math.min(Math.round(amount), 999999999)` (`₹99,99,99,999`, ~100 Crore).
- Tested boundaries:
  - `0` -> `"Zero Rupees Only"`
  - `53700` -> `"Rupees Fifty Three Thousand Seven Hundred Only"`
  - `38700` -> `"Rupees Thirty Eight Thousand Seven Hundred Only"`
  - `100000` -> `"Rupees One Lakh Only"`
  - `10000000` -> `"Rupees One Crore Only"`
  - **Edge Defect:** Fractional paise are discarded via `Math.round(amount)` (consistent with whole-rupee `displayGrandTotal`, but should support paise if 2-decimal GST is adopted). Amounts `>= 1,00,00,00,000` (100 Crore) silently clamp to `"Rupees Ninety Nine Crore Ninety Nine Lakh Ninety Nine Thousand Nine Hundred Ninety Nine Only"`.

### 4. LR Serial Incrementer (`incrementLrNumber`, `lr-helpers.ts:154-160`)
- Formula: `match = trimmed.match(/^(.*?)(\d+)$/)` -> `String(Number(digits) + 1).padStart(digits.length, "0")`.
- **Precision Defect:** If `digits` has `>= 16` digits (e.g. `20261230000000019`), `Number("20261230000000019")` loses IEEE-754 float precision (`> 9,007,199,254,740,991`), corrupting the serial number! Using `BigInt(digits) + 1n` eliminates this bug completely in 1 line.

---

## E. Business Logic Audit

1. **Taxable Base Inclusion (`LrDocumentSheet.tsx:85`):** Correctly includes `basicFreight + loadingCharges + unloadingCharges + biltyCharges + otherCharges` in the GTA composite taxable value under **CGST Section 15(2)(c)** (incidental expenses charged by the supplier before/at delivery).
2. **`Freight Basis = "Paid"` vs `"To Pay"` vs `"TBB"`:**
   - `"Paid"`: Consignor has settled freight at origin -> Consignor is normally the `billingParty`. Currently changing `Freight Basis` to `"Paid"` leaves `billingParty = "Consignee"` and keeps `Advance Paid = ₹15,000` active.
   - `"To Pay"`: Consignee pays balance (`Grand Total - Driver Cash Advance`) on delivery. Works properly unless `advancePaid > Grand Total` (silently shows `₹0` balance instead of warning).
3. **Charged Weight vs Actual Weight (`Minimum Guarantee Weight`):**
   - In Indian FTL trucking, `Charged Weight >= Actual Weight` (e.g., 24.5 MT actual billed at 25.0 MT truck guarantee). Entering `Actual = 24.5 MT` and `Charged = 2.5 MT` (typo) currently produces zero warning.
4. **Weight Unit Switcher (`MT` <-> `kg`):**
   - Toggling `Weight in MT` to `Weight in kg` changes the unit label and total decimal formatting (`24.50` -> `25`), **without converting** `24.5` to `24500`, and without warning the user.
5. **Detention / Free Unloading Hours in Terms (`LrDocumentSheet.tsx:545`):**
   - Hardcodes `"2. Demurrage/detention extra if unloading exceeds free hours"` without letting the transporter specify free unloading hours or per-day detention rate.

---

## F. Regulatory & Compliance Audit (Indian GST & Carriage by Road Act)

1. **GTA GST Rate Slabs (`SAC 996511`) — VERIFIED ACCURATE:**
   - **Authoritative Sources:**
     - **CBIC Notification No. 11/2017-Central Tax (Rate)** dated 28 June 2017 (Serial No. 9(iii)), as amended by **Notification No. 03/2022-CT(R)** dated 13 July 2022 and **Notification No. 15/2025-Central Tax (Rate)** dated 17 September 2025 (**effective 22 September 2025**, 56th GST Council revision raising the with-ITC GTA forward-charge slab from 12% to **18%** while retaining **5% RCM** and **5% FCM without ITC**).
     - **CBIC Notification No. 13/2017-Central Tax (Rate)** dated 28 June 2017 (Serial No. 1 — Reverse Charge on GTA services).
   - **Verdict on Lead 7.6 (Tax Rates):** The 4 implemented modes (`rcm_5`, `fcm_5`, `fcm_18`, `exempt`) accurately match post-22-Sept-2025 Indian GTA GST law.
2. **CGST Rule 54(3) & Rule 46 Consignment Note Mandatory Particulars — GAPS FOUND:**
   - Under **CGST Rule 54(3)**, a GTA consignment note / tax invoice must contain gross weight, consignor/consignee names, truck registration number, details of goods transported, origin & destination, GSTIN of the person liable to pay tax, and tax particulars.
   - **Gap F1 (Missing HSN Code of Goods):** Neither `LrCargoRow` nor the statutory reference box includes an **HSN Code** field (required on e-Way Bills and corporate shipper audits).
   - **Gap F2 (RCM Eligibility When Billing Party Is Unregistered):** Under **Notification No. 13/2017-CT(R) Entry 1** and **Notification No. 12/2017-CT(R) Entry 21A**, RCM applies only when the recipient belongs to the 7 specified categories (Factory, Society, Co-operative Society, **GST-Registered Person**, Body Corporate, Partnership Firm/AOP, or Casual Taxable Person); GTA services to an **unregistered individual / end-consumer** are **exempt**! Selecting `5% RCM` when `billingGstin` is blank (`"Unregistered"`) currently prints `"GST @ 5% (₹2,685) payable by Consignee under Reverse Charge"` without warning the user to confirm body-corporate/partnership status or switch to Exempt/FCM.
   - **Gap F3 (Place of Supply & Stuck `supplyType` under IGST Act Section 12(8)):**
     - Under **Section 12(8) of the IGST Act, 2017**, for a **registered** recipient, Place of Supply is the recipient's location (`billingState` vs `transporterState` — implemented at `LrBiltyGenerator.tsx:188-193`). For an **unregistered** recipient, Place of Supply is the **location where goods are handed over for transportation**.
     - Currently, when `billingGstin` is cleared (`billingState = null`), the `useEffect` at line 188 does nothing — leaving `supplyType` frozen at whatever previous value (`"intra"` or `"inter"`) was in state, and under `rcm_5` the manual `CGST+SGST / IGST` toggle is hidden (`line 1398`).
   - **Gap F4 (CGST Rule 138 e-Way Bill ₹50,000 Threshold):** Under **CGST Rule 138(1)**, movement of goods of consignment value exceeding `₹50,000` (statutory baseline; ₹1,00,000 intra-state in select states like Maharashtra) requires a 12-digit e-Way Bill. Currently `declaredValue = "1850000"` (`₹18,50,000`) with `ewayBillNo = ""` triggers **zero warning**.
   - **Gap F5 (Carriage by Road Act, 2007 — GTA Registration Certificate No.):** Section 3 of the **Carriage by Road Act, 2007** and Rule 10 (Form 10 Goods Forwarding Note / Form 11 Goods Receipt) reference the common carrier's Registration Number issued by the State Transport Authority; there is no optional `GTA / Carrier Reg. No.` field in Tab 1.

---

## G. Output Audit

1. **Top Live KPI Strip (`LrBiltyGenerator.tsx:540-571`):**
   - Shows `LR Number`, `Charged Weight`, `Gross Invoice Total`, and `Balance Due`.
   - Respects `hideFreightOnPrint` (`"As Agreed"` / `form.freightBasis`).
   - **Defect:** `Charged Weight` uses `.toFixed(1)` (`25.0 MT` or `25000.0 kg`), whereas the printed sheet (`LrDocumentSheet.tsx:388`) uses `.toFixed(2)` for `MT` (`25.00`) and `.toFixed(0)` for `kg` (`25000`).
2. **Live A4 Printable Sheet (`LrDocumentSheet.tsx`):**
   - `preserve-light bg-white text-navy` cleanly isolates paper contrast from the dark skeuomorphic editor.
   - Dates (`lrDate`, `invoiceDate`, `ewayBillExpiry`) print as raw ISO `2026-12-30` instead of Indian standard `30-12-2026` (`DD-MM-YYYY`).
   - `Advance Paid` prints `−₹15,000` even when `Freight Basis === "Paid"` and `Balance Payable === ₹0` (**P1 defect**).
3. **Copy Text / WhatsApp Share (`LrBiltyGenerator.tsx:387-402`):**
   - Clean 9–10 line plain-text summary; omits `Balance Due` (shows `Total` and `Advance`, forcing the driver/party to subtract mentally).
4. **Rasterized PDF & PNG Export (`LrBiltyGenerator.tsx:307-344, 1691-1732`, `lr-export.ts`):**
   - Preserves Hindi/Devanagari and `₹` symbol accurately because `html-to-image` rasterizes browser DOM rather than `jsPDF` WinAnsi fonts!
   - **Defects:** (a) Fixed `60ms` delay can race before font/logo decode on slow Android devices (`await document.fonts?.ready` missing); (b) `Download PNG Image` in `three-copy` mode silently exports only 1 copy; (c) Rasterized PDF text is not selectable/searchable and has larger file size (~600 KB–1.6 MB for 3 pages).

---

## H. UI/UX & Accessibility Audit

1. **35+ Unlinked Form Labels Across Tabs 2, 3, and 4 (WCAG 2.1 Level A 1.3.1 / 4.1.2 Failure):**
   - Tab 1 mostly wraps `<Input>` in `<label>`, **but Tabs 2, 3, and 4 (`lines 940–1468`) place `<label>` and `<Input>`/`<select>` as separate sibling elements inside `<div>` with no `htmlFor`/`id`**, and `weightUnit` (`1196`), `insurerName` (`1446`), and `policyNo` (`1451`) have no label element at all!
2. **Missing ARIA Roles on Tab Bar & Segmented Controls:**
   - The 4-step tab bar (`584-615`), `CGST+SGST / IGST` toggle (`1401-1421`), `Classic / Modern` toggle (`1545-1565`), and `Copy 1 / 2 / 3` switcher (`1568-1583`) lack `role="tablist"`/`role="tab"`/`aria-selected` or `aria-pressed`.
3. **Mobile Keyboard Ergonomics:**
   - `consignorPhone`, `consigneePhone`, `driverPhone` lack `type="tel"`.
   - `ewayBillNo` lacks `inputMode="numeric"`.
   - Cargo `packages`, `actualWeight`, `chargedWeight` lack `inputMode="numeric"` / `inputMode="decimal"`.
   - Freight fields use `<Input type="number">` (susceptible to accidental scroll-wheel changes) instead of `ToolNumberInput`.
4. **Skeuomorphic Dark Chassis Contrast:**
   - Inside `hw-workbench-canvas`, `text-slate-200` and `text-slate-100` labels meet WCAG AA contrast; `<select>` elements (`793`, `809`, `952`, `1196`, `1300`, `1376`) rely on global `.hw-workbench-canvas select` CSS styling rather than explicit `.hw-input` classes — verify focus ring consistency.

---

## I. Interaction Audit

| Interaction | Current Behaviour | Defect / Risk |
|---|---|---|
| Switching Tabs 1 -> 4 | Instant client state switch; no validation gate | Users can export PDF from Tab 1 with invalid GSTINs on Tab 2 unless they notice the small `!` indicator on Tab 2. |
| Clicking `+1 Next` on LR Number | Increments trailing digits (`0104` -> `0105`) | Safe up to 15 digits; corrupts 16+ digit serials (`Number` overflow); if no trailing digits (`LR-NAG`), appends `-1` (`LR-NAG-1`). |
| Uploading Logo (`PNG/JPG/WebP`) | Resizes width <= 320px on `<canvas>`, stores base64 PNG in `localStorage` | Very tall image or 15 MB photo can produce a huge base64 PNG string; no error toast if `localStorage` 5 MB quota throws (swallowed silently in `useToolStorage.ts:62`). |
| Clicking `Reset Sample` (`ToolActionBar`) | 2-click confirmation (`Confirm Reset?` within 3s) restores `defaultForm` | Does **not** clear `savedParties` (`zaftys_tool_lr_parties_v2`), which is desirable, **but** no `Clear All Blank` button (`onClearBlank` prop is omitted on `ToolActionBar` at `line 529`!) — forcing real transporters to manually delete 25 sample Nagpuri fields one by one! |
| Opening URL with `?gstMode=fcm_18&freight=65000` | Overwrites `form.gstMode` and `form.basicFreight` | Search params stay in URL; editing freight to `70000` and refreshing the browser **overwrites `70000` back to `65000`**! |

---

## J. Edge-Case Audit Matrix

| Edge Case | Input Tested | Actual Behaviour | Expected Behaviour | Severity |
|---|---|---|---|---|
| Empty `lrNumber` & `transporterName` | `""`, `""` | Exports PDF with `"TRANSPORT COMPANY NAME"` and `"LR No: -"` (`LR.pdf`) | Inline required warning before PDF download | P2 |
| Negative cargo row weight/pkgs | `packages="-5"`, `chargedWeight="-10"` | KPI shows `0.0 MT`; PDF prints `-5 Coils` and subtracts `-10` from multi-row total! | Clamp `>= 0` on input & inside `LrDocumentSheet` | **P1** |
| Non-numeric cargo weight | `actualWeight="24.5 MT"` | `Number("24.5 MT")` = `NaN` -> `0` in total row while row prints `"24.5 MT"`! | Strip non-numeric chars / use `ToolNumberInput` | **P1** |
| Negative `declaredValue` | `"-1850000"` | Stored raw; PDF prints `"-"` silently | Clamp `>= 0` via `LR_CHARGE_KEYS` / `ToolNumberInput` | P2 |
| `declaredValue >= 50000` + blank e-Way Bill | `declaredValue="1850000"`, `ewayBillNo=""` | Zero warning (`isValidEwayBill("") === true`) | Amber CGST Rule 138 warning badge | **P1** |
| `Freight Basis = "Paid"` + `advancePaid = "15000"` | Switch basis dropdown | PDF prints `Grand Total ₹53,700`, `Less Advance −₹15,000`, `Balance ₹0` | Hide/disable Advance Paid when Basis is `"Paid"` | **P1** |
| `advancePaid > displayGrandTotal` | `basic="10000"`, `advance="50000"` | PDF prints `Grand Total ₹10,000`, `Less Advance −₹50,000`, `Balance ₹0` | Inline warning `"Advance exceeds Grand Total"` | P2 |
| Unregistered interstate party (`rcm_5` / `fcm_18`) | Clear `consigneeGstin` on Nagpur -> Raipur load | `supplyType` freezes; no RCM eligibility warning for unregistered recipient | Show manual Place of Supply toggle + Entry 21A RCM note | **P1** |
| Half-rupee FCM GST (`subtotal = 10010`, `fcm_5`) | `basicFreight="10010"` | Tab 4 LCD shows `Tax ₹501` while `Balance` uses `₹500` (`₹10,510`) | Compute LCD tax from `cgstAmt + sgstAmt + igstAmt` | P2 |
| `ewayBillExpiry < lrDate` | `lrDate="2026-12-30"`, `ewayBillExpiry="2026-12-01"` | Prints expired e-Way Bill date silently | Show rose `"e-Way Bill expired before LR Date"` warning | P2 |

---

## K. Missing Features & Improvement Opportunities

- **Essential Missing Features (High Real-World GTA Value):**
  1. **`Clear Blank` action (`onClearBlank`)** alongside `Reset Sample` ( keeping optional checkbox `"Keep My Transporter Profile & Logo"` so a fleet owner clears only trip/party/cargo fields for a fresh bilty!).
  2. **HSN Code column** (4–8 digits) on cargo rows + **Driver Licence (DL) No.** field.
  3. **Statutory Alerts:** `declaredValue >= ₹50,000` without e-Way Bill; `ewayBillExpiry < lrDate`; `chargedWeight < actualWeight`; `advancePaid > Grand Total`; unregistered recipient under `5% RCM`.
  4. **Indian Date Formatting (`DD-MM-YYYY`)** on the printed LR sheet while keeping ISO `YYYY-MM-DD` in `<input type="date">`.
- **Important Improvements:**
  5. Choose which 2 copies print in **2-Up Half-A4** mode (e.g., `Consignor + Driver/POD` vs `Consignor + Consignee`) and export **all 3 PNGs (or explicit `"Download Copy 1 PNG"` label)** in `three-copy` mode.
  6. Auto-convert or prompt when toggling `Weight in MT` <-> `Weight in kg`.
- **Optional Enhancements:**
  7. Authorised Signatory / Stamp PNG upload (bottom-right `"For SHREE GANESH ROADLINES"` box).
  8. Free Unloading Hours & Detention Rate input reflected dynamically in Terms Clause #2.
- **Future Opportunities:**
  9. QR code on LR linking to e-Way Bill No. / verification summary; CSV batch import upsell bridge to ZAFTYS Print Studio.

---

## L. Recommended Improvements

| ID | Priority | Current Problem | Recommended Behaviour | Expected Benefit | Acceptance Criteria |
|---|---|---|---|---|---|
| `LR-01` | **P1** | Cargo row `packages`, `actualWeight`, `chargedWeight` accept negative & arbitrary strings, desyncing top KPI from PDF totals. | Use `ToolNumberInput` (`min={0}`) for cargo numeric columns AND clamp `Math.max(0, ...)` inside `LrDocumentSheet.tsx:115-117`; warn if `chargedWeight < actualWeight`. | Zero negative/NaN corruption on printed biltys. | Negative or `"24 MT"` text cannot produce negative totals or `0` sum mismatch between KPI and PDF. |
| `LR-02` | **P1** | `Freight Basis = "Paid"` with `advancePaid > 0` prints `Grand Total ₹53,700 − Advance ₹15,000 = Balance ₹0` on PDF; `advancePaid > Grand Total` also silently prints `₹0`. | Disable/hide `Advance Paid` row on sheet & editor when `freightBasis === "Paid"` (showing `"Paid in Full"`), and warn when `advancePaid > displayGrandTotal`. | Mathematically sound financial box on every printed LR. | Selecting `"Paid"` hides `Less: Advance Paid` on `LrDocumentSheet`; `advance > total` shows amber alert. |
| `LR-03` | **P1** | Unregistered billing party freezes `supplyType` and gives no warning under `5% RCM` (Entry 21A exemption / IGST Sec 12(8)); `declaredValue >= ₹50,000` with blank `ewayBillNo` shows no alert. | Show Place of Supply selector whenever `billingState === null`; show RCM unregistered-recipient caution; show CGST Rule 138 alert when `Number(declaredValue) >= 50000 && !ewayBillNo`. | Prevents wrong GST regime & missing e-Way Bill penalties at highway checkposts. | Clearing `consigneeGstin` reveals PoS toggle & RCM notice; `₹18.5L` without e-Way Bill displays amber warning. |
| `LR-04` | **P1** | No `Clear Blank` button — real users must manually erase 25 Nagpur sample fields; query params overwrite edits on refresh. | Wire `onClearBlank` (preserving transporter header/logo or offering `"New Blank Trip"` + `"Clear All"`), and clear consumed query params via `setSearchParams({}, { replace: true })`. | Cuts time-to-first-real-bilty from ~3 minutes to ~20 seconds. | Clicking `"New Blank LR"` clears parties/cargo/invoice while keeping GTA profile; reload preserves user edits. |
| `LR-05` | **P1** | 35+ `<label>` tags in Tabs 2–4 lack `htmlFor`/`id` (`weightUnit`, `insurerName`, `policyNo` have no labels at all); missing `type="tel"` and `inputMode`. | Bind every label via wrapping `<label>` or `htmlFor`/`id`, add `aria-label` to `weightUnit`, add `type="tel"` to all 3 phone inputs, and switch freight/declaredValue to `ToolNumberInput`. | WCAG 2.1 Level A compliance + proper mobile numeric/phone keyboards. | Every input/select has an accessible name; mobile opens numeric/tel pad on all numeric/phone boxes. |
| `LR-06` | **P2** | Tab 4 LCD shows `Math.round(gstAmount)` (`₹501` vs `₹500`) and shows `Tax (5%): ₹2,685` without `"RCM"` tag; dates print as `YYYY-MM-DD`; `incrementLrNumber` uses `Number()`; `lr-export.ts` doesn't await `document.fonts.ready`; HSN field missing. | Align Tab 4 LCD tax with `cgstAmt+sgstAmt+igstAmt` (or `"₹2,685 (RCM)"`), format sheet dates `DD-MM-YYYY`, use `BigInt` in `incrementLrNumber`, add optional `hsnCode` to `LrCargoRow`, await `document.fonts?.ready`, and clarify single-copy PNG label in `three-copy` mode. | Pixel-accurate tax math, standard Indian dates, zero font-race glitches. | `subtotal=10010` shows `Tax ₹500` matching `₹10,510`; `2026-12-30` prints `30-12-2026`; 20-digit LR increments cleanly. |

---

## M. Microscopic Implementation Roadmap (Phase 3 Tasks)

| Task ID | File Path | Function / Component | Exact Code-Level Change Required | Dependencies | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `LR-T1` | `src/lib/tools/lr-helpers.ts` | `incrementLrNumber` (`154`), `isValidGstin` (`10`), `formatIndianDate` (new) | Replace `Number(digits) + 1` with `(BigInt(digits) + 1n).toString().padStart(digits.length, "0")`; validate GSTIN 2-digit state code against valid Indian GST state set (`01–38`, `97`, `99`); export `formatIndianDate(iso)` (`YYYY-MM-DD` -> `DD-MM-YYYY`). | None | Unit test: `incrementLrNumber("LR-9007199254740999")` === `"LR-9007199254741000"`; `"00AAAAA0000A1Z5"` returns `false`; `"2026-12-30"` -> `"30-12-2026"`. |
| `LR-T2` | `src/components/resources/LrDocumentSheet.tsx` | `LrCargoRow` (`3`), `LrDocumentSheet` (`79–118`, `250`, `353–415`, `495–509`) | Add optional `hsnCode?: string` to `LrCargoRow`; clamp `Math.max(0, Number(r.packages) \|\| 0)`, `actualWeight`, `chargedWeight` at `115–117`; guard Advance/Balance block at `495` with `form.freightBasis !== "Paid" && advance > 0`; format `lrDate`, `invoiceDate`, `ewayBillExpiry` via `formatIndianDate`. | `LR-T1` | Unit/render test: `freightBasis="Paid"` + `advancePaid="15000"` hides `Less: Advance Paid`; negative row values clamp to `0`; dates render `DD-MM-YYYY`. |
| `LR-T3` | `src/pages/resources/LrBiltyGenerator.tsx` | `LR_CHARGE_KEYS` (`129`), `liveMetrics` (`346`), Tab 3 & Tab 4 financial UI (`1158–1478`) | Add `"declaredValue"` to `LR_CHARGE_KEYS`; replace raw `<Input type="number">` & cargo numeric `<Input>` with `ToolNumberInput` (`min={0}`); disable `advancePaid` input when `freightBasis === "Paid"`; warn when `advance > displayGrandTotal` or `chargedWeight < actualWeight`; in Tab 4 LCD (`1465–1471`), display `isFcm ? ₹(cgst+sgst+igst) : gstMode === "rcm_5" ? "₹... (RCM)" : "₹0"`. | `LR-T2` | `subtotal=10010, fcm_5` displays `Tax ₹500` and `Balance ₹10,510`; `rcm_5` labels tax `(RCM)`; scroll wheel cannot mutate freight inputs. |
| `LR-T4` | `src/pages/resources/LrBiltyGenerator.tsx` | GST & e-Way Bill alerts (`182–194`, `1155–1187`, `1375–1423`) | Render Place of Supply toggle (`intra` / `inter`) whenever `!billingState`; render amber alert when `gstMode === "rcm_5" && !billingGstin.trim()`; render amber CGST Rule 138 alert when `Number(declaredValue) >= 50000 && !ewayBillNo.trim()`; render rose alert when `ewayBillExpiry && lrDate && ewayBillExpiry < lrDate`. | None | Verified across all 4 alert states in DOM tests. |
| `LR-T5` | `src/pages/resources/LrBiltyGenerator.tsx` | `clearBlankTrip` (new), `useEffect` (`169`), Tabs 1–4 labels (`584–1468`) | Pass `onClearBlank` (`"New Blank Trip"` keeping GTA profile/logo) to `ToolActionBar`; consume query params once and clean URL with `setSearchParams`; wrap or bind `htmlFor`/`id` on all 35+ inputs/selects in Tabs 2–4, add `type="tel"` to phones, `inputMode="numeric"` to `ewayBillNo`, and `role="tablist"`/`role="tab"`/`aria-selected` to tabs. | None | Automated a11y check finds 0 unlabeled inputs; reload after `?freight=65000` preserves subsequent user edits. |
| `LR-T6` | `src/lib/tools/lr-export.ts` & `LrBiltyGenerator.tsx` | `renderNodePng` (`19`), `handleLogoUpload` (`203`), PNG CTA (`1649`) | Await `document.fonts?.ready` before `toPng`; cap logo canvas height (`maxH = 160`) and encode non-transparent JPEGs or check byte size with `onerror` toast; label PNG button `"Download Copy ${previewCopyIndex + 1} PNG"` when `printLayout === "three-copy"`. | None | Corrupt file upload shows clear error; PNG button in 3-copy mode explicitly names the active copy. |
