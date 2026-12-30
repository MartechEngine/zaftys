# Tool 19 Audit: Broker & Carrier Verification Checklist (Microscopic v2)

## A. Tool Overview

- **Tool Name:** Broker & Carrier Verification (`Broker & Carrier Verification Checklist`)
- **Public URL:** `https://zaftys.com/free-tools/broker-carrier-verification`
- **Catalog Entry:** `src/lib/global-tools-catalog.ts:145-154` (`slug: "broker-carrier-verification"`, `category: "US & EU Compliance"`)
- **Source Code Locations (100% Inspected):**
  - Page Component & Anti-Fraud Audit Engine: `src/pages/tools/BrokerCarrierVerification.tsx` (lines `1–428`)
  - Shared Dependencies: `GlobalToolShell.tsx`, `ToolActionBar.tsx`, `tool-pdf.ts`, `useToolStorage.ts`, `tool-themes.ts` (`tone: "violet"`)
- **Current Purpose:** Anti-double-brokering and freight-fraud compliance workflow linking dispatchers directly to official government authority/licensing portals across `US`, `Canada`, `UK`, and `EU`, detecting free-webmail spoofing and remittance/NOA hijack red flags, and exporting a UTC-timestamped compliance audit PDF.
- **Actual Implemented Functionality & MICROSCOPIC DISCOVERIES (5 Concrete Issues):**
  1. **P2 EU Dropdown Label Contradicts Page's Own Regulatory Guidance (`BrokerCarrierVerification.tsx:58` vs `line 256`):**
     - `OFFICIAL_REGISTRIES.EU.guidance` (`line 58`) accurately explains: *"ERRU is an enforcement-only backend network (not publicly searchable)"* and links to **EU VIES VAT validation** (`https://ec.europa.eu/taxation_customs/vies/`).
     - Yet the `<select>` option at `line 256` still labels EU as **`European Union (ERRU)`**! Rename to `European Union (VIES & National Registers)`.
  2. **P2 `counterpartyRole` (`Carrier` vs `Broker`) Has Zero Effect on Checklist Items or Links (`lines 36-43, 108-120, 260, 315`):**
     - Selecting `Freight Broker / 3PL` in `United States (FMCSA)` displays the exact same generic checklist as `Motor Carrier / Haulier`, instead of switching US Broker verification to **`Active BROKER Property Authority on FMCSA L&I`**, **`$75,000 BMC-84 Surety Bond / BMC-85 Trust Fund`**, and **`BOC-3 Process Agent`** (vs Carrier **`AUTHORIZED FOR PROPERTY`**, **`BIPD BMC-91/91X ($750k–$1M+)`**, **`Cargo Insurance`**, and **`Out-of-Service / Safety Rating`**)!
     - Also, `https://li-public.fmcsa.dot.gov` (FMCSA Licensing & Insurance — where insurance & broker bonds actually live, since SAFER Snapshot alone does not show detailed L&I filings!) is embedded as unclickable plain text inside `guidance` (`line 40`) instead of a 2nd clickable portal button!
  3. **P2 Missing `India` Region (`Parivahan Vahan RC` + `GST Portal GSTIN Search`) & Missing Handoff to Tool 18 (`lines 14, 198`):**
     - Despite ZAFTYS serving Indian and global shippers/transporters, `VerificationRegion` (`US | Canada | UK | EU`) omits **`India (GST Portal & Parivahan Vahan)`** (`https://services.gst.gov.in/services/searchtp` & `https://vahan.parivahan.gov.in/`).
     - Clicking `Open Rate Con Generator` (`nextStepTo` at `line 198`) does **not** push the verified `legalName`, `authorityNumber`, `contactEmail`, or `contactPhone` into `saveSharedDispatchLoad()`, forcing manual re-typing in Tool 18!
  4. **P2 Unsanitized `authorityNumber` / `legalName` in PDF Download Filename (`line 138`):**
     - Entering `"MC-612094 / USDOT 3401928"` passes slashes and spaces directly into `filename: \`zaftys-verification-log-${state.authorityNumber || ...}.pdf\``.
  5. **P3 Email Format & Domain Extraction Edge Cases (`lines 97-100, 290`):**
     - Typing `"dispatch@gmail.com "` or `"bad-email"` without `@` triggers no invalid-email warning; `split("@").pop()` is safer than `split("@")[1]`, and expanded disposable/free webmail domains (`yandex.com`, `tutamail.com`, `tuta.com`, `fastmail.com`, `me.com`, `mac.com`) can be included.

---

## B. Existing Feature Audit

| # | Feature | Classification | Source Evidence (`file:line`) | Microscopic Notes |
|---:|---|---|---|---|
| 1 | 4-Region Official Government Registry Launcher (`US`, `CA`, `UK`, `EU`) | **Partially implemented** | `BrokerCarrierVerification.tsx:33-63, 228-246` | All 4 URLs verified official (`safer.fmcsa.dot.gov`, `tc.canada.ca`, `vehicle-operator-licensing.service.gov.uk`, `ec.europa.eu/taxation_customs/vies/`); US L&I secondary link not clickable; EU `<option>` mislabeled `(ERRU)`; India missing. |
| 2 | Free-Webmail Domain Detector (`14` domains) + Callback Cross-Check | **Fully implemented** | `BrokerCarrierVerification.tsx:82-107` | Smart non-punitive logic: clears the webmail red flag once `checkedCallbackOnOfficialNumber` is ticked! |
| 3 | Remittance / Factoring NOA Hijack Red-Flag Gate | **Fully implemented** | `BrokerCarrierVerification.tsx:102-104, 118-123, 336-347` | Keeps status locked at `"Red Flag, Hold Dispatch & Verify"` whenever `remittanceChangedRecently` is ticked, even if all 5 routine boxes are checked! |
| 4 | 5-Point Manual Verification Checklist & Timestamped Audit PDF | **Partially implemented** | `BrokerCarrierVerification.tsx:137-182, 312-334` | Honest positioning (no fake automated trust score); PDF filename unsanitized; checklist text doesn't tailor Broker vs Carrier items. |

---

## C. Input-Field Audit (All 13 Controls — 100% Wrapped in `<label>`)

| # | Field Label | State Key | JSX Line & Control | Type | Default | Validation & Notes |
|---:|---|---|---|---|---|---|
| 1 | Region | `region` | `250` `<select>` inside `<label>` | `VerificationRegion` | `"US"` | 4 regions (add `"India"`; fix `"EU"` label). |
| 2 | Counterparty Role | `counterpartyRole` | `261` `<select>` inside `<label>` | `"Carrier" \| "Broker"` | `"Carrier"` | Stored & printed, but doesn't tailor checklist wording. |
| 3 | Legal Company Name | `legalName` | `273` `<Input>` inside `<label>` | `string` | `""` | Required for `"Manual Review Checklist Complete"`. |
| 4 | USDOT / MC / Licence # | `authorityNumber` | `282` `<Input>` inside `<label>` | `string` | `""` | Required; no US `MC`/`USDOT` numeric format hint; unsanitized in PDF filename. |
| 5 | Contact Email | `contactEmail` | `293` `<Input type="email">` inside `<label>` | `string` | `""` | Checked against `FREE_EMAIL_DOMAINS`; blank email does NOT block `"Manual Review Checklist Complete"` even when `"Email domain matches company"` is ticked! |
| 6 | Contact Phone | `contactPhone` | `303` `<Input type="tel">` inside `<label>` | `string` | `""` | Blank phone allowed even when `"Callback completed"` is ticked. |
| 7–11 | 5 Anti-Fraud Checkboxes | `checkedOfficialAuthority`..`checkedRemittanceSafety` | `315–332` `<input type="checkbox">` | `boolean` | `false` | All 5 required for green completion. |
| 12 | Flag: Recent Remittance Change | `remittanceChangedRecently` | `338` `<input type="checkbox">` | `boolean` | `false` | Forces `"Red Flag, Hold Dispatch & Verify"`. |
| 13 | Reviewer Audit Notes | `reviewerNotes` | `351` `<Input>` inside `<label>` | `string` | `""` | Saved in PDF audit log. |

---

## D. Mathematical & Decision-Logic Audit

- **Boolean State Machine (`lines 96-125`):**
  - $\text{redFlag}_1 = \text{remittanceChangedRecently}$
  - $\text{redFlag}_2 = \text{usesFreeWebmail} \land \neg\text{checkedCallbackOnOfficialNumber}$
  - $\text{complete} = (\text{legalName} \neq \text{""}) \land (\text{authorityNumber} \neq \text{""}) \land \bigwedge_{k=1}^5 \text{check}_k$
  - $\text{Status} = \begin{cases} \text{"Red Flag, Hold Dispatch \& Verify"} & |\text{redFlags}| > 0 \\ \text{"Manual Review Checklist Complete"} & |\text{redFlags}| = 0 \land |\text{pendingChecks}| = 0 \\ \text{"Verification In Progress"} & \text{otherwise} \end{cases}$
- **Edge Logic Flaw Found:** If `contactEmail = ""` and `contactPhone = ""`, a user can tick all 5 checkboxes (including `"Confirmed load/identity by calling..."` and `"Email domain & physical address match..."`) and get **`Manual Review Checklist Complete`** with blank contact email & phone in the PDF audit log!

---

## E. Business Logic, F. Regulatory, G. Output & M. Microscopic Implementation Roadmap

- **External Verification Note:** Verify all 4 government registry URLs (`safer.fmcsa.dot.gov`, `li-public.fmcsa.dot.gov`, `tc.canada.ca`, `vehicle-operator-licensing.service.gov.uk`, `ec.europa.eu/taxation_customs/vies/`) remain live before Phase 3 updates.

| Task ID | Priority | File Path | Function / Component | Exact Code-Level Change Required | Test & Acceptance Criteria |
|---|---|---|---|---|---|
| `BCV-T1` | **P2** | `src/pages/tools/BrokerCarrierVerification.tsx` | `OFFICIAL_REGISTRIES` (`33`), Region `<select>` (`250`), Role-aware checklist (`315`), PDF (`138`) | Fix EU `<option>` label to `"European Union (VIES & National Registers)"`; add clickable secondary portal CTA (`FMCSA L&I Portal` `https://li-public.fmcsa.dot.gov` for US); add `"India"` region (`GST Portal Search` + `Parivahan Vahan`); tailor checklist item #2 for `Broker` (`$75k BMC-84/85 Surety Bond / Trust`) vs `Carrier` (`BIPD BMC-91/91X & Cargo COI`); require `contactEmail` or `contactPhone` non-empty before green completion; sanitize PDF filename; add `"Save Verified Party to Rate Con"` button calling `saveSharedDispatchLoad`. | Selecting `US + Broker` highlights `$75k BMC-84/85` + clickable FMCSA L&I link; PDF filename contains zero `/` characters; 1-click pushes verified party to Tool 18. |
