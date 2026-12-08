# ZAFTYS Free Tools — Microscopic Audit, UX/Flow Review & Zero-Backend Upgrade Blueprint (Dec 2026)

> **Audit Date:** 2026-12-08 (Updated with Pass 2: UX, User Flow, Buttons/CTAs, Ad Placement, Missing Inputs, Document Generation & Medium-Effort Zero-Backend Upgrades)  
> **Scope:** Strictly read-only microscopic audit of all **14 live free tools** (8 India tools under `/free-tools/*` + 6 Global tools under `/tools/*`), shared math engines (`calculators.ts`, `tool-pdf.ts`, `lr-helpers.ts`, `lr-export.ts`, `useToolStorage.ts`), layouts (`ToolPageLayout.tsx`, `GlobalToolShell.tsx`, `ToolActionBar.tsx`), hubs (`FreeTools.tsx`, `GlobalTools.tsx`), ad config (`ad-slots-config.ts`), themes (`tool-themes.ts`), nav (`nav-config.ts`), and JSON-LD schema (`schema.ts`).  
> **Zero-Login & Privacy Verdict:** **PASS (14/14 tools)** — 100% client-side, zero login, zero API calls, zero PII transmitted.  
> **Already-Installed Zero-Backend Arsenal:** `jspdf`, `html-to-image`, `sonner` (toasts), `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `useToolStorage.ts`, `lr-export.ts`, and `.hw-paper-stage` / `@media print` CSS already exist — all recommended upgrades require **zero backend and zero new dependencies**.

---

## 1. Executive Summary & Master Severity Matrix

| Priority | Category | Highest-Impact Findings (Verified with Line Numbers) |
| :--- | :--- | :--- |
| **P0 — Critical** | Broken UI, CSS, 404s, Garbled PDFs & Bad Math | 1. **`GlobalTools.tsx:59–76`**: Wrong `<PageHero>` props (`eyebrow/subtitle/backgroundImage/compact`) & invalid `<Button>` variants (`hero/heroOutline`) — hero renders blank.<br>2. **10 Broken 404 `/blog/*` `relatedLinks`** across all 6 Global Tools (blogs only exist as drafts in `docs/blogs/`).<br>3. **`tool-pdf.ts` + `CommercialInvoiceGenerator.tsx`**: WinAnsi `helvetica` **garbles `₹`, `−`, `→`** on 5 India PDFs + INR Commercial Invoices; no multi-page footers; unwrapped labels collide.<br>4. **`ToolPageLayout.tsx:228`**: `.hw-tool-housing` `overflow-hidden` **breaks `lg:sticky`** on 6 of 8 India tools.<br>5. **`OdcPermitMatcher.tsx:431` + `calculators.ts:963,1080,1089`**: Non-existent `.hw-lcd` class (missing `.hw-lcd-panel`); rigid truck checked vs `55T` instead of `49T` (false `IN-GAUGE`); fails to suggest Lowbed before Modular Hydraulic; broken decimal/backspace typing.<br>6. **`TripProfitCalculator.tsx:50–57,121–125`**: `costBars` plots unscaled EMI/Toll/Batta in Round-Trip mode (50% under-reported) + silent doubling without "One-Way" labels.<br>7. **`ContainerPalletLoadCalculator.tsx:74,82–92,141`**: **50% capacity drop on DEFAULT values** after Metric→Imperial→Metric toggle (`40 → 15.75 → 40.01 cm`); floor plan lights up all 24 slots even when 10 used.<br>8. **`LandedCostLclFclCalculator.tsx:46–53`**: Ignores 20ft container capacity in `bestOption` (recommends single 20ft FCL even for 45–90 CBM).<br>9. **`CommercialInvoiceGenerator.tsx` & `PackingListGenerator.tsx`**: **Zero `doc.addPage()` pagination** (>18 rows clip totals/signature); **unlabeled/crushed 40px inputs** on Packing List (`L286–310`); **ghost `SKU-104`/`SKU-209`** printed on Invoice PDF with no UI input; missing `pkgType` dropdown & `Date` on Packing List; missing `step="0.1"` fails HTML5 validation on default `19.5`/`13.2`! |
| **P1 — High** | UX Friction, Dead Controls, Ad/Copy Leaks & Unsendable Docs | 1. **Dead `unitSystem` toggles** on Global Tools #12 & #13.<br>2. **India copy, schema & ad leakage on Global Tools**: `ToolPageLayout.tsx` leaks `"Worked Indian Example"`, MoRTH/CGST Scope Note, `"₹2,999/mo"` sidebar CTA; `tool-themes.ts` missing all 6 global slugs (eyebrow reads `"Pricing & Profit"`); `webToolHowToSchema` emits `/free-tools/` 404 URLs; `tool-pdf.ts` stamps `(IST)` & `/free-tools`; `ad-slots-config.ts` serves India ₹2,999 TMS house videos on Global pages.<br>3. **`/tools` is an orphan hub** (0 links in `nav-config.ts`, `FreeTools.tsx`, `Resources.tsx`).<br>4. **`FreeTools.tsx:92`**: Ad carousel sits **above** the workflow bar and tool cards on desktop & mobile.<br>5. **`ToolActionBar.tsx`**: Placed only at top (mobile scroll trap), no confirm/undo on `Reset` (`LrBilty` wipes saved company profile & logo!), no toast feedback, missing on Tools #13 & #14, all `.hw-key-tone-*` classes compile to same gradient.<br>6. **Unsendable PDFs**: Missing Document Header Metadata (Company/Client/Route/Truck/Ref/Date) & missing itemized tables across 32ft Load, Axle, Diesel, Freight Rate (exposes internal margin!), Trip Profit (only 6 lines!), and NMFC (omits pallet rows!).<br>7. **Data loss**: Only 1 of 14 tools (`LrBiltyGenerator`) uses `useToolStorage` — the other 13 lose all inputs on refresh. |
| **P2 — Medium** | Zero-Backend Competitor-Beating Upgrades | Live A4 HTML preview sheets + Logo/Stamp upload + `window.print()` on Tools #13 & #14 (vs. IncoDocs); Multi-SKU + 2D/Elevation SVG load diagrams on Tools #2 & #10 (vs. SeaRates/EasyCargo); Side-Profile Clearance SVG on Tool #7; Per-Axle Weighbridge + kg/MT toggle on Tool #3; Live Countdown + Google Calendar link + 10-Truck EWB Watchlist on Tool #6; Local LR & Trip P&L CSV Registers on Tools #1 & #8; Multi-Lane Bulk Escalation on Tool #4; SVG Landed-Cost Waterfall & Break-Even Chart on Tool #12; inline `?` tooltips via Radix Tooltip across all 14 tools. |

---

## 2. Cross-Cutting Platform, Shell, Hub, CTA & Ad-Placement Findings

### 2.1 `ToolPageLayout.tsx` (`src/components/resources/ToolPageLayout.tsx`)
- **CSS Sticky Bug (`L228`)**: `.hw-tool-housing` uses `overflow-hidden`, which disables `position: sticky` (`lg:sticky lg:top-24`) on the output column across 6 India tools. **Fix:** Switch `overflow-hidden` → `overflow-x-clip`.
- **India Copy Leaks onto Global Tools (`L108, L178–180, L276, L350–354, L365–366`)**: Hardcodes `"Formula, Rules & Worked Indian Example"`, India MoRTH/CGST Scope Note, and `"Print Studio, fleet & billing from ₹2,999/mo (5 seats)."` **Fix:** Add optional `guideHeading`, `scopeNote`, and `sidebarCard` props (branching cleanly when `hubPath === paths.globalTools`).
- **Switcher Scroll Cue (`L193–217`)**: Horizontal tool switcher (`overflow-x-auto no-scrollbar`) has no right-edge fade cue on mobile/tablet. **Fix:** Add subtle edge gradient mask + scroll-snap.
- **Laptop Track Width (`L225`)**: `lg:grid-cols-[minmax(0,1fr)_17.5rem]` leaves ~650px for the workbench on 1024–1279px laptops, crushing dense multi-column forms (Tools #13, #14). **Fix:** Use structured 2-row cards for multi-field rows inside tools, or shift sidebar rail to `xl:grid-cols-[minmax(0,1fr)_18.5rem]`.
- **Ad & CTA Placement (`L245–298, L358–376`)**:
  - `post_answer` (`L270`) and `mid_card` (`L294`) are cleanly below the workbench (good!).
  - Desktop right sidebar stacks 3 large 4:3 cards (`SidebarAdStack`), pushing the TMS/Next-Tool card below the fold on 1080p screens.
  - **`ad-slots-config.ts:57–177`**: All 5 house video ads promote India ₹2,999/mo GST TMS & TranZfort — add a global/EXIM house creative variant (or AdSense-only fallback) for `/tools/*`.

### 2.2 `ToolActionBar.tsx` (`src/components/resources/ToolActionBar.tsx`)
- **Top-Only Placement Friction**: Rendered only above inputs on all calculators; mobile users finish reading results at the bottom and must scroll all the way back up to export PDF or share. **Fix:** Render a compact sticky/bottom export strip directly beneath the Results card (or duplicate primary `Download PDF` + `Copy/Share` inside the Results footer).
- **Destructive `Reset` Without Confirmation (`L65–68, L108–117`)**: Single click immediately wipes all data. **Fix:** Two-step confirm (`"Confirm Reset?"` 3s toggle) OR `sonner` Undo toast restoring previous state.
- **Button Hierarchy & Missing Actions (`L72–117`)**: Put **Primary `Download PDF`** first with distinct high-contrast styling (currently `.hw-key-tone-*` in `src/index.css:929–936` all compile to the identical steel-cobalt gradient!), followed by `Print`, `Copy Summary`, `Export CSV` / `Copy Share Link`, `WhatsApp / Email`, and subtle `Reset`. Add `sonner` toasts on copy/PDF success & error.
- **Missing on Tools #13 & #14**: Wire `ToolActionBar` into `CommercialInvoiceGenerator` & `PackingListGenerator` for GA4 `tool_pdf_download` tracking and consistent UX.

### 2.3 `tool-pdf.ts` (`src/lib/tools/tool-pdf.ts`) — Document Generation Engine
- **CRITICAL — Corrupted Unicode Glyphs (`L35, 40, 46, 74, 85, 105`)**: Built-in Type1 `helvetica` (WinAnsi) cannot render `₹`, `−`, or `→`, garbling PDFs from **Tools 3, 4, 5, 7, 8, and 12/13 (INR)**. **Fix:** Add `sanitizePdfText()` (`₹` → `Rs. `, `−` → `-`, `→` → `->`).
- **Global Timezone & URL Leaks (`L52, L99, L117`)**: Hardcodes `(IST)`, `"NOTES & STATUTORY REFERENCES"`, and `zaftys.com/free-tools`. **Fix:** Support optional `timezone?: "IST" | "UTC"` (with `getIstTimeHm()` for IST), `notesHeading`, and `footerUrl`.
- **Layout & Sendable-Doc Upgrades**: Wrap `label`, `title`, and `subtitle` via `splitTextToSize`; loop `doc.setPage(i)` for multi-page footers + `Page X of Y`; add optional `headerMeta` block (`Company`, `Client`, `Route/Lane`, `Vehicle/Container #`, `Ref #`, `Date`), KPI highlight strip, multi-column table support, and optional `signatories?: [string, string]`.

### 2.4 Hub Pages (`FreeTools.tsx`, `GlobalTools.tsx`), `GlobalToolShell.tsx`, `nav-config.ts`, `tool-themes.ts` & `schema.ts`
- **`FreeTools.tsx`**:
  - `L92`: Move `<MobileHorizontalAdCarousel visibility="always" />` **below** the tool grid (currently sits above workflow strip & cards on desktop AND mobile!).
  - `L38–43`: Complete the workflow strip with directional arrows and links covering all 8 tools; add counts to category tabs (`All (8)`); make entire tool card clickable + add export badges (`PDF / PNG`, `.ics Alarm`, `Clause`).
  - `L82–86`: Replace weak `"Back to Resources"` secondary CTA with `"Global EXIM Tools →"` (`/tools`).
- **`GlobalTools.tsx`**:
  - `L59–76`: Fix `<PageHero>` props (`badge`, `description`, `imageSrc`, `imageAlt`) and `<Button>` variants (`accent`, `on-dark-outline`); add `globalToolsHubSchema` (`CollectionPage`).
  - `L28–33`: Expand workflow strip to 5 steps (add Packing List PDF) + US LTL (NMFC) callout; replace `"India Domestic Tools (/free-tools)"` raw slug copy; remove dead `"Coming Soon"` branches; make full cards clickable; add counts & `aria-pressed` to filter pills.
- **`GlobalToolShell.tsx`**:
  - Add `showUnitSystem?: boolean` (default `true`) + `aria-pressed` on toggles + expanded currencies (`CAD`, `AUD`, `CNY`, `JPY`, `AED`, `SGD`).
  - Replace hardcoded `conversionCtaTo={paths.freeTools}` (`L130–132`) with per-tool `nextStepText` / `nextStepCtaLabel` / `nextStepTo` props.
- **`nav-config.ts` & `Resources.tsx`**: Add `"Global EXIM Tools"` (`/tools`) to header nav, footer Resources column, and `Resources.tsx` so `/tools` is no longer an orphan hub.
- **`tool-themes.ts`**: Add all 6 global tool slugs with accurate categories (`Calculators`, `Shipping Docs`, `US & EU Compliance`).
- **`schema.ts`**: Pass `hubPath` into `webToolHowToSchema` (`L433`) and default `priceCurrency` in `webToolApplicationSchema` (`L405`) to `"USD"` on `/tools/*`.
- **10 Broken `/blog/*` `relatedLinks` in Global Tools**: Point to live `/tools/*` calculators until the 10 drafted global blog posts in `docs/blogs/global-*.md` are ported into `src/lib/blog-data.ts`.

---

## 3. Microscopic Review — 8 India Free Tools (`/free-tools/*`)

### Tool 1: LR / Bilty PDF Maker (`src/pages/resources/LrBiltyGenerator.tsx` + `LrDocumentSheet.tsx` + `lr-helpers.ts`)
- **Bugs & Edge Cases:**
  1. **₹1 Words-vs-Figures Mismatch (`LrDocumentSheet.tsx:103,443–448,507–508`)**: Freight table sums rounded CGST/SGST (`₹1,060`), while `numberToIndianWords()` uses unrounded `gst.grandTotal` (`₹1,060.50` → `"One Thousand Sixty One"`). When `advance >= grandTotal`, prints `"Balance in Words: Rupees Zero Only"` instead of Grand Total in words.
  2. **Negative Inputs Corrupt Totals (`LrBiltyGenerator.tsx:330–335,342`)**: Negative `loadingCharges`/`otherCharges` hide from table (`> 0`) yet subtract from `subtotal`. Clamp all numeric inputs `>= 0`.
  3. **3-Copy PNG Trap (`L313–315`)**: Always exports `pages[0]` (Copy 1), ignoring `previewCopyIndex`. Export `pages[previewCopyIndex]` and label `"Download Copy ${previewCopyIndex + 1} PNG"`.
  4. **`numberToIndianWords` Overflow (`lr-helpers.ts:62,68`)**: Values `>= 1000 Crore` produce `undefined`.
- **User Flow, Buttons & CTAs:**
  - **Destructive `Reset Sample` (`L133–136, L497–504`)**: Wipes saved company name, GSTIN, PAN, and uploaded logo without warning! Split `localStorage` into `transporterProfile` vs `currentConsignment` + add **"New LR (+1 Serial & Keep Profile)"**.
  - **Misleading Top `Download PDF / PNG` (`L490–496`)**: Only scrolls to `#lr-export-ctas`; clean up header button clutter.
  - **Silent `?ewayExpiry=` Arrival (`L148–159`)**: Opens Tab 1 with no banner saying Tab 3 was pre-filled.
  - **Saved Parties (`L232–272`)**: No toast on save; silently drops 6th party; missing **"Swap Consignor ↔ Consignee"** button.
  - **Missing Placeholders & Keyboards (`L598–1225`)**: Add format placeholders (`27AAAAA0000A1Z5`, `MH-27-BX-4821`) and `inputMode="decimal"` on cargo numbers; add pre-export warning if GSTIN/EWB is invalid.
  - **Thermal Print Claim (`L1689`)**: Remove `"Thermal"` claim until 80mm CSS is built, or add an 80mm thermal stylesheet.
- **Missing Input Fields & Document Generation Gaps:**
  - Rate column (`Rate / MT` or `Rate / Pkg` auto-calculating Basic Freight), per-line **HSN Code**, **PO / Delivery Challan No.**, **Ship-To Address**, **Driver DL No.**, **Seal No.**, **Weighbridge Slip No.**, **Insurance Value & Date**, **Per-Copy Hide Freight** (*"Hide ₹ on Driver/POD Copy Only"*), **Editable Detention/T&C**, **Rubber Stamp / Signature PNG Upload**, **POD Shortage/Damage/Seal checkboxes**, and **pure-SVG QR Code** on header.
- **Medium-Effort Zero-Backend Upgrades:** Split Profile vs Consignment storage + **Local LR Register (last 20 LRs + Duplicate + CSV Export)** + Desktop Side-by-Side Split View toggle (`xl:grid-cols-2`) + inline `"Compute e-Way Expiry →"` / `"Check Axle GVW →"` links.

---

### Tool 2: 32ft Container & Truck Load Calculator (`src/pages/resources/Container32ftCalculator.tsx` + `calculators.ts:28–195`)
- **Bugs & Edge Cases:**
  1. **Floor Fill % vs Sq Ft Contradiction (`calculators.ts:100–103,185` & `L540`)**: Displays uncapped `totalFloorRequiredSqFt` next to height-capped `floorFillPct`. Return & render `truckFloorSqFt`.
  2. **No Item L/W Check (`calculators.ts:110–151`)**: Only checks `heightExceeds`; a `10×10 ft` crate passes on an `8 ft` wide truck! Add `dimExceeds` (allowing 90° rotation) + real `7.6×7.5 ft` door-clearance amber warning.
  3. **`"Height Exceeds"` Masked by `"Multi-Truck"` (`calculators.ts:131–132`)**; `qty = 0` marks 14ft `"Best Fit"` (`L128,154`); `Max Layers` input (`L439–442`) prevents backspacing to empty.
- **User Flow, Buttons & CTAs:**
  - **Destructive Preset Click (`L147–152`)**: Replaces entire SKU list without warning — add `"Append as SKU"` toggle.
  - **No Per-SKU CFT/kg/% Micro-Badges (`L322–447`)**, no **Duplicate SKU**, no bottom **`+ Add SKU`**, no `useToolStorage`, no helper text on `Packing Efficiency (%)`, silent row-click on comparison table (`L633–643`), broken `lg:sticky` (`L483`).
  - Add **"Verify Axle GVW →"** (on Weigh-Out) and **"Create LR / Bilty (Pre-fill Pkgs & Wt) →"** handoffs.
- **Missing Input Fields & Document Generation Gaps (`L174–211`):**
  - Custom Truck/Container Size & RC Payload override (e.g., 32ft SXL 7T vs 9T), per-SKU Rotation/Top-Load-Only flags, Door Clearance toggle, and optional Dispatch Header (Company, PO/Ref, Lane, Date).
  - **PDF severely incomplete**: Omits the **entire itemized SKU table**, omits the **9-truck comparison table**, and omits **height/dimension warnings**!
- **Medium-Effort Zero-Backend Upgrades:** `useToolStorage` + **2D SVG Top-Down & Side-Profile Load Bay Visualizer** + Complete Load Plan PDF (Dispatch Header + Itemized SKU Table + Chassis Matrix + Warnings) + CSV Manifest Export.

---

### Tool 3: India Axle Load & GVW Calculator (`src/pages/resources/AxleLoadGvwCalculator.tsx` + `calculators.ts:198–615`)
- **Bugs & Edge Cases:**
  1. **Axle Schematic Sum Mismatch (`L51–54`)**: Pneumatic `+1T` bonus scales front steer AND adds `+1T` to rear tandem (`29.3T` on a `29.0T` truck). Apply bonus only to pneumatic rear group.
  2. **Weighbridge `grossSlipMt < tareMt` (`L142–143`, `calculators.ts:569`)**: Displays `tareMt` instead of entered slip.
  3. **Mode Switch Stale State (`L355,364`)**: `plan ↔ weighbridge` doesn't sync `grossSlipMt = tareMt + cargoMt`.
  4. **Category Filter Wipes `cargoMt` & `tareMt` (`L114–120`)**; **Self-Upgrade Recommendation (`calculators.ts:588`)** when RC-derated; **Pneumatic Checkbox Appears Dead** after selecting OEM truck (because `rcGvwOverride` caps GVW); **`handleSelectMasterTruck` (`L127–140`)** doesn't reset `pneumatic` to `false` or scroll/toast.
  5. **PDF `₹` glyph corruption** + PDF/WhatsApp print full fine even within 5% tolerance (`L178–179,220–224`).
- **Missing Input Fields & Document Generation Gaps (`L194–236`):**
  - **`kg` / `MT` Input Toggle** with `step="0.01"` (Indian Dharam Kanta slips print in **kg**!).
  - **Optional Per-Axle Weighbridge Inputs** (catch single-axle overload on steel coils) + **Body-Type Tare Preset Chips** (`Open HSD`, `Container`, `Tipper`, `Tanker`) + **Sec 194(1B) ₹40,000 refusal fine** visibility.
  - **RTO Compliance PDF missing**: Vehicle Reg. No., Kanta Slip No., Route, Date/Time, **Axle-Group Limit Breakdown Table**, and rasterized `AxleSchematicSvg`.
- **Buttons, CTAs & Zero-Backend Upgrades:** Add **1-Click `"Switch to Recommended Upgrade"`** button (`L587–599`), **"Exceeds 55T? Open ODC Hydraulic Matcher →"**, **"Benchmark Freight Rate →"**, live color-coded axle rings on `AxleSchematicSvg`, and `useToolStorage`.

---

### Tool 4: Diesel Escalation Calculator (`src/pages/resources/DieselEscalationCalculator.tsx` + `calculators.ts:621–766`)
- **Bugs & Edge Cases:**
  1. **Hidden `750 km` Multiplier (`calculators.ts:681–687`, `L309–349`)**: In `weightage + ₹/km` mode, `distanceKm` input is hidden yet silently multiplies Monthly Impact by `750 km`. Show `distanceKm` whenever `method === "kmpl" || rateUnit === "km"`.
  2. **`Math.round()` Breaks `₹/km` Precision (`L112,477,499,599,602,216,224`)**: Turns `+₹0.45/km` into `+₹0` across cards, ladder, summary, and PDF! Format with 2 decimals when `rateUnit === "km"`.
  3. **`resetAll()` omits `setPayloadMt(16)` (`L89–104`)**; unclamped `fuelWeightage` (`L314–321`); sensitivity ladder highlights `step===0` instead of `currentDiesel`; **PDF `₹` & `−` corruption**.
- **User Flow, Missing Inputs & Document Generation Gaps (`L203–230`):**
  - Fixed 8-city IOCL `<select>` excludes major hubs (Hyderabad, Surat, Jaipur, Indore, Raipur) → switch to editable `<Input list="...">`.
  - Add inline numerical example for `Deadband Full vs Excess` (`L414–424`), **GST Impact Toggle** (5% RCM / 5% FCM / 18% FCM), **Two-Way vs Escalation-Only + Cap/Floor**, and **Contract Header Metadata** (Shipper, Transporter, Agreement Ref, Lane, Effective Date).
  - **Annexure PDF missing**: Contract Header, **Step-by-Step Worked Formula Audit Box**, and **Dual Authorized Signatory lines** (For Shipper / For Transporter).
- **Buttons, CTAs & Zero-Backend Upgrades:** Add **1-Click "Copy Client Rate-Revision Notice (WhatsApp/Email)"**, editable clause text before copy/PDF, **Multi-Lane Bulk Rate-Card Revision Table** (up to 10 lanes + CSV/PDF), `useToolStorage`, and handoffs to `Trip Profit` & `LR / Bilty` (`?freight=`).

---

### Tool 5: Truck Freight Rate & PTKM Calculator (`src/pages/resources/FreightRateCalculator.tsx` + `calculators.ts:772–869`)
- **Bugs & Edge Cases:**
  1. **Margin Clamp Label Mismatch (`calculators.ts:825`, `L287,591`)**: Typing `90%` calculates at `80%` while UI/PDF print `90%`.
  2. **Quote Band Gap (`calculators.ts:845–850`)**: Quotes between `totalBaseCost` and `lowQuote` mislabeled `"Fair Market Band"` → add `"Below Market Band (Thin Margin)"`.
  3. **Corridor Name Discarded (`L242–258`)**: Clicking `"Nagpur → Pune (710 km)"` drops the lane name from outputs, summary, and PDF!
  4. **Quote Reality Check Omitted from Exports (`L160–167,264–294`)**; **`?payload=` Ignored Without `?truck=` (`L54–64`)**; **Blank `distanceKm` Spikes to `₹17,000+/km`**; **Incomplete Handoff to `TripProfit` (`L154–158`)** drops `driverAndMisc`; **PDF `₹` corruption**; 3-shades-of-grey cost bar (`L543–549`).
- **Missing Input Fields & Document Generation Gaps (`L263–295`):**
  - **Origin & Destination** inputs, separate **Hamali / Driver Batta / Misc**, **GST Treatment Toggle**, collapsible **Daily Standing Cost Builder** (EMI+Salary+Ins+Maint ÷ 26d), and inline auto-sync hints (`₹4.5/km toll`, `350 km/d + 1d`).
  - **PDF Exposes Internal Margin**: Exporting `"Operator Margin"` & `"Empty Return Buffer"` makes the PDF unusable to send to a client!
- **Buttons, CTAs & Zero-Backend Upgrades:** Add **Dual PDF Export Modes** (**Internal Cost Benchmark PDF** with diesel/kmpl/quote-verdict vs **Client Freight Quotation PDF** hiding internal margin, adding Client/Transporter header, Payment/Detention/Validity terms & Signature), **`Create LR / Bilty (₹{midQuote}) →`** (`?freight=`), **`Diesel Clause →`**, OEM applied badge, and `useToolStorage`.

---

### Tool 6: e-Way Bill Validity Calculator (`src/pages/resources/EwayBillValidityCalculator.tsx` + `calculators.ts:875–926`)
- **Statutory Check:** CGST Rule 138(10) (`200 km/day` normal, `20 km/day` ODC, midnight `23:59 IST`, `±8 hr` extension) is **100% accurate**.
- **Bugs & Edge Cases:**
  1. **Stale `liveStatus` & Unused `hoursRemaining` (`L29–39`, `calculators.ts:897,922`)**: Never ticks and never displays remaining hours!
  2. **Misleading Timeline Bar (`L367–389`)**: Places `-8h Ext. Opens` visually at `50%` instead of proportional `~92.5%`!
  3. **Negative `expectedHours` shown verbatim (`L328–329,371`)**; blank `distanceKm`/`generatedDate` mismatch in summary/PDF; past-dated `.ics` downloads without warning; silent `?cargoType=odc` arrival.
- **Missing Input Fields & Document Generation Gaps (`L55–86,200–224`):**
  - **Optional Trip Identity Accordion**: **12-digit EWB No.** (regex validated + forwarded to `LrBilty`), **Truck Reg. No.**, **Route**, **Driver Mobile**.
  - **Part-B Mid-Trip Extension Tab** (enter Remaining km from current stop) + **NIC 180-Day Max Extension Cap** check + **`00:05 AM (Max Validity)`** quick time button + inline **Late-Night Warning** (`21:00–23:59 IST`).
  - **PDF omits Transit Stress-Test** (`expectedHours` vs `totalHoursAvailable` & `delayRisk`); `.ics` lacks EWB/Truck/Route and lacks a second alarm before `+8h` final cutoff.
- **Buttons, CTAs & Zero-Backend Upgrades:** Move **`Add to Google Calendar`** (1-tap Android web link!) + **`Download .ics Alarm`** directly inside the **`8-Hour Extension Window` card (`L391–405`)**, add live 60s countdown, add **Local 10-Truck Active EWB Watchlist (`localStorage`)**, and forward `?ewayNo=&truck=&ewayExpiry=` to `LrBiltyGenerator`.

---

### Tool 7: MoRTH ODC Permit & Trailer Matcher (`src/pages/resources/OdcPermitMatcher.tsx` + `calculators.ts:929–1163`)
- **Critical Bugs:**
  1. **Missing CSS Class (`L431`)**: `hw-lcd` doesn't exist in `index.css` (should be `hw-lcd-panel`) — primary verdict card renders unstyled!
  2. **False `IN-GAUGE` on Rigid Truck (`calculators.ts:963,1080`)**: Checks `> 55.0T` instead of `deck.maxLegalGcwMt` (`49.0T`), passing a `52.5T` rigid truck as `IN-GAUGE`.
  3. **False Modular Hydraulic Jump (`calculators.ts:1089–1104`)**: A `34T, 4.1m`-tall load on a selected `Flatbed` (`5.6m > 4.75m`) skips `Lowbed` (`4.65m <= 4.75m`) and recommends a Modular Hydraulic Trailer!
  4. **Broken Typing/Decimals (`L307–368`)**: Round-tripping `toMeters`/`fromMeters` on every keystroke snaps blank to `0`/`1` (`400` → `1400`) and breaks decimals in `ft`.
  5. **Other Logic Bugs**: Compares `cargoLengthM` vs `18.75m` (full combination length instead of ~`12.2m` usable deck); >576 MT silently caps at `HT-13`; e-Way handoff (`L521`) always forces `cargoType=odc` even when `IN-GAUGE`; **PDF `₹` corruption**; styling mismatch (`hw-chassis`, missing `.hw-well`, missing active preset highlight, missing `lg:sticky`).
- **Missing Input Fields & Document Generation Gaps (`L173–222`):**
  - **Bridge Limit Toggle** (`Standard 18T/row` vs `Restricted 15T/row`) recalculating HT class & NH permit fees live, **Custom Deck Height Override**, **Project/Equipment/Route/States Header** for PDF, and **Dimension Envelope Table** + full Route Survey/Escort/DISCOM checklist in PDF.
- **Buttons, CTAs & Zero-Backend Upgrades:** Add **1-Click "Switch to Lowbed (Saves 0.95m Height!)"** optimization CTA, **Live Side-Profile SVG Clearance Diagram** (`4.0m / 4.75m / 5.5m ROB` dashed lines), **Collapsible MoRTH HT-1..13 Directory**, `hw-key` e-Way & Axle handoffs, and `useToolStorage`.

---

### Tool 8: Truck Trip Profit & Margin Calculator (`src/pages/resources/TripProfitCalculator.tsx` + `calculators.ts:1169–1236`)
- **Critical Bugs:**
  1. **Round-Trip `costBars` Bug (`L55–57, L119–125, L632–662`)**: `totalExpense` scales Toll, Batta, and EMI by `returnScale`, yet `costBars` plots raw unscaled values (halving displayed expense %!).
  2. **Silent Round-Trip Doubling (`L50–57,389–500`)**: Silently doubles Direct Diesel, Toll, Batta, and EMI without labeling inputs as `"One-Way"` (while NOT scaling Loading/Detention).
  3. **Misleading `"Loss-Making Trip"` Label (`calculators.ts:1217–1218`)**: Flags positive `0%–4.9%` profit as `"Loss-Making Trip"` → fix to `"Critical / Near-Breakeven"` when `netProfit >= 0`.
  4. **Confusing Broker Cut Copy on Loss-Making Trips (`L664–673`)**, empty `?revenue=` deep-link bug (`L39–46`), and **PDF `₹` corruption**.
- **Missing Input Fields & Document Generation Gaps (`L239–267`):**
  - **Truck Class Presets**, **Monthly EMI-to-Trip Helper**, **Return Broker Commission `₹ / %` toggle**, **Empty Return Leg toggle**, **AdBlue/DEF**, **RTO/Border Tax**, **Advance Received (₹)** (for Day-1 Cash Flow vs 30–60d POD Receivable), **Sec 194C TDS (1%/2%)**, **Fleet Size (N Trucks)**, and **Trip Sheet Metadata** (Truck Reg. No., Route, Driver, Date, Party).
  - **PDF Omits Entire Expense Ledger**: Exports only 6 total lines — missing every itemized expense (Diesel, Toll, Batta, Loading, Commission, Detention, EMI)!
- **Buttons, CTAs & Zero-Backend Upgrades:** Add **1-Click `"Simulate ₹0 Commission"`** interactive toggle inside the amber Broker Cut card, **Itemized Trip Settlement & P&L PDF**, **Local Trip P&L Register (last 25 trips + Monthly Rollup + CSV)**, cross-tool handoffs to `LR / Bilty` (`?freight=`) & `Freight Rate`, and `useToolStorage`.

---

## 4. Microscopic Review — 6 Global Free Tools (`/tools/*`)

### Tool 9: Universal CBM, Chargeable & DIM Weight Calculator (`src/pages/tools/CbmDimWeightCalculator.tsx`)
- **Bugs & Edge Cases:**
  1. **Unit Toggle Drift (`L60–74`)**: Mutating `rows` via `round2` drifts `60 cm → 23.62 in → 59.99 cm`. Store canonical metric floats internally.
  2. **Imperial DIM Divisor Mismatch (`L30–31` vs `L122–132`)**: UI states `÷166 in³` / `÷139 in³`, but math multiplies CBM by `166.6667`/`200` (`166.091`/`138.409` effective). Compute `totalCubicInches / 166` or `/ 139` directly in Imperial mode.
  3. **Cosmetic-Only `stackable` Checkbox (`L57,282–290`)**; missing `|| 0` `NaN` guards (`L108–111`); zero-snap inputs (`L311–380`); `(+0 kg)` badge on empty shipment (`L409`); mobile `grid-cols-2` orphan row 4 (`L305–391`); Trash not disabled on 1 row; Container Fill bar stays blue >100% and ignores payload limits (`L458–474`); PDF omits Ocean LCL Revenue Tons (`L170–201`); bottom CTA (`L486–494`) says *"Compare LCL vs 20ft FCL"* yet links to `/tools` instead of `/tools/landed-cost-lcl-fcl-calculator`!
- **Missing Inputs & Zero-Backend Upgrades:** Quick Cargo Presets (`60×40×40 Carton`, `EUR Pallet`, `GMA Pallet`, `Air Parcel`), **Per-Row CBM/DIM micro-readout**, **Carrier Rounding Rule** (`Exact` / `Next 0.5 kg` / `Next 1 kg` / `Next 1 lb`) & custom DIM divisor, **Optional Freight Rate (`$/kg` or `$/CBM`)** showing instant **DIM Surcharge Cost ($)** + **"Headspace Savings Estimator"**, **Duplicate Row**, Shipment Ref for PDF, `useToolStorage`, CSV export, and **"Send to LCL vs FCL / Packing List →"** data handoff.

---

### Tool 10: Visual Container & Pallet Load Calculator (`src/pages/tools/ContainerPalletLoadCalculator.tsx`)
- **Critical Bugs:**
  1. **50% Capacity Drop on Default Values After Unit Toggle (`L74,82–92,141`)**: `40 cm → 15.75 in → 40.01 cm → Math.floor(80 / 40.01) = 1` (drops from 4 to 2 boxes/layer!). Store canonical metric floats + `1e-6` epsilon.
  2. **HTML5 Validation Bug on Imperial Switch (`L86–90,341–370`)**: Writes decimals (`23.62`) into `<Input type="number">` with **no `step="0.1"` / `step="any"`**.
  3. **Broken Visual Floor Plan (`L148–154,415–430`)**: Renders `24` EUR pallets in a `10`-col grid (broken 3rd row of 4), truncates floor-loaded cartons at `36` tiles without warning, and lights up all 24 slots even when only 10 pallets are used!
  4. **No ISO Door Opening Clearance Check (`L34–40`)**: Allows `235 cm` stacks through a `228 cm` dry container door!
  5. **Other Bugs**: Zero-qty displays `"1 / 0"` (`L103,390`); Imperial `min={20}` assumes cm; results stay locked in `cm/CBM/kg`; `maxBoxes` ignores payload weight cap; backward CTA chains to CBM instead of forward to LCL/FCL or Packing List.
- **Missing Inputs & Zero-Backend Upgrades:** **Multi-SKU mixed cartons** (matching India's `Container32ftCalculator`), **Pallet Max Weight & Tare Override** (1,000/1,500 kg warning), **Door Opening Height/Width check** + **Reefer & Custom Container sizes**, **Containers Needed (`ceil(qty/maxBoxes)`)**, **3 Pure-SVG Visuals** (1. Single Pallet Layer Layout, 2. Proportional Container Top-Down Floor Plan with occupied vs empty slots, 3. Side-View Elevation showing stack vs Door vs Roof!), `useToolStorage`, and forward handoff to LCL/FCL & Packing List.

---

### Tool 11: US NMFC Freight Class & Density Calculator (`src/pages/tools/FreightClassDensityCalculator.tsx`)
- **Bugs & Edge Cases:**
  1. **Unit Toggle Drift (`L62–76`)** & **Missing `step="0.1"`** on Metric switch (`L230–243`).
  2. **Non-Stackable Zero-Height Bug (`L114`)**: Blank/`0` height becomes `96"` phantom volume (`hIn > 0 && hIn < 96`).
  3. **Zero-Input Reports `Class 400` (`L120–123`)**: Guard `totalCft > 0 && totalLbs > 0`.
  4. **Overlength Alert Includes Height (`L113`)**: Check `Math.max(lIn, wIn) >= 96` for overlength; separate overheight check for `hIn > 96`.
  5. **PDF Omits All Handling Unit Rows (`L142–164`)**: Unusable for a BOL or carrier W&I reclass dispute!
  6. **No Per-Unit PCF & Class Breakdown (`L106–120`)**; Metric mode hides `CBM/kg` in results (`L266–273`); mobile hides `Examples` column without a matched-tier example summary.
- **Missing Inputs & Zero-Backend Upgrades:** Commodity/Pallet Presets, **Per-Unit PCF & Class badges + Mixed-Class BOL Alert**, **Linear Foot (≥12 ft) / Cubic Capacity (≥750 cu ft) & Accessorial Checklist**, **BOL Ref & Commodity Name** for a dispute-ready PDF Density Certificate (including all unit rows!), **Interactive Density Spectrum & "Next Lower Class" Optimizer** (*"Trim 2 in height to drop Class 85 → Class 70"*), `"Copy BOL Class Line"`, and `useToolStorage`.

---

### Tool 12: LCL vs. FCL Break-Even & Landed Cost Calculator (`src/pages/tools/LandedCostLclFclCalculator.tsx`)
- **Critical Bugs:**
  1. **Container Capacity Ignored (`L46–53,238–241`)**: Recommends a **single 20ft FCL even for 45–90 CBM** because `fcl20AllIn <= fcl40AllIn`! Enforce realistic 20ft (~28–33.2 CBM / 28,200 kg) and 40ft (~60–67.7 CBM / 26,500 kg) caps + multi-container scaling.
  2. **DEAD `unitSystem` Toggle (`L24,143–144`)**: Wire `CBM/kg ↔ CFT/lbs` conversion OR set `showUnitSystem={false}`.
  3. **40ft FCL Omitted from KPI Cards (`L248–269`)**; cannot toggle which mode (`LCL / 20ft / 40ft`) drives Landed Cost; Weight-billed LCL message says `"CBM"` instead of `"W/M"`; Insurance uses 100% instead of standard **110% of CIF**; unclamped negatives (`L42–60`); **PDF `₹` corruption** when `INR` selected; `handleReset` misses `unitSystem`.
- **Missing Inputs & Zero-Backend Upgrades:** **Trade Lane Quick Presets** (`CN→US FOB+MPF/HMF`, `IN→EU CIF+19% VAT`, `VN→UK CIF+20% VAT`, `CN→IN CIF+18% IGST`), **US CBP MPF (0.3464%) & HMF (0.125%)** checkbox, **Customs Brokerage / Drayage / Port Fees**, **VAT Recoverable Toggle** (Net COGS vs Customs Cash Needed), **Target Selling Price → Gross Margin % & ROI %**, **SVG Stacked Landed-Cost Waterfall Bar + Break-Even Crossover Chart**, `useToolStorage`, and **1-Click Pre-fill into Commercial Invoice** (carrying FOB, Freight, Insurance, Currency).

---

### Tool 13: Free Commercial Invoice Generator (`src/pages/tools/CommercialInvoiceGenerator.tsx`)
- **Critical UX, Data & PDF Bugs:**
  1. **NO Column Headers / `<label>` on Line-Item Table (`L284–304`) & NO Labels on Exporter/Consignee (`L232–244`)**: Pre-filled inputs hide placeholders, leaving raw unlabeled numbers and no per-row Line Total!
  2. **Ghost `sku` Bug (`L17,55–56,134,291–303`)**: Prints `"SKU-104"` / `"SKU-209"` onto official exported PDFs with **NO UI input** to edit or clear it!
  3. **DEAD `unitSystem` Toggle (`L32,201–202`)** (unless Net/Gross Weight fields are added, or pass `showUnitSystem={false}`).
  4. **PDF Pagination Overflow & Collisions (`L82–168`)**: Zero `doc.addPage()` (>18 items vanish off-page); fixed `y += 7` collides wrapped descriptions; fixed `y += 24` collides multi-line addresses; unwrapped metadata clips right margin; **`₹` glyph corruption**; unsanitized filename (`/`).
  5. **Broken Invoice → Packing List Handoff (`L170–191`)**: Drops `poNumber`, `portLoading`, `portDischarge`, `invoiceDate`, and turns `200 PCS` into **200 cartons**!
  6. **Missing Live A4 Preview, `ToolActionBar`, `Print`, `Reset`, `localStorage` persistence, loading spinner, and GA4 tracking**; unclamped negative PDF math (`L133,150,153`).
- **Missing Customs Fields:** Visible column headers + `SKU` input + per-row Line Total, `B/L or AWB #`, `Carrier / Vessel / Flight`, `Mode of Transport`, `Payment Terms`, `Country of Export & Final Destination`, `Exporter & Consignee Phone / Email` (mandatory for DHL/FedEx/UPS), `Total Packages / Net Wt / Gross Wt`, `Discount / Packing / Other Charges`, `Amount in Words`, `Bank / Wire / SWIFT Details`, `Invoice Type` (`Commercial` vs `Proforma`), `Editable Export Declaration` (Origin/ECCN/REX), **`Company Logo` Upload**, and **`Authorized Signatory Name, Title & Stamp/Signature Upload`**.
- **Medium-Effort Zero-Backend Upgrades:** Build a **Live A4 `CommercialInvoiceSheet` Preview** (inside `.hw-paper-stage`) exported via existing `html-to-image` + `jsPDF` (`lr-export.ts` pattern — automatically solving `₹`/Unicode/logo/pagination!) + native `window.print()` + `Download PNG` + **Shared `localStorage` Exporter Profile & Saved Consignees** + `ToolActionBar` + CSV item import/export.

---

### Tool 14: Free Packing List Generator (`src/pages/tools/PackingListGenerator.tsx`)
- **Critical UX, Layout & PDF Bugs:**
  1. **NO Column Headers / `<label>` on 8-Input Rows + Crushed 40px Inputs (`L286–310`)**: Six unlabeled numbers sit side-by-side (`20 | 18 | 19.5 | 60 | 40 | 40`); `sm:col-span-1` inside a 650px workbench shrinks inputs to **~40px (~16px text area)**, clipping `19.5` and `120`!
  2. **HTML5 Validation Failure on Default Load (`L43, L300–304`)**: Default `19.5` & `13.2` fail browser validation because `<Input type="number">` lacks `step="0.1"` / `step="any"`.
  3. **Missing `pkgType` Control (`L16,43–44,195`)**: PDF hardcodes `(Carton)` with **NO UI dropdown** (`Carton / Pallet / Crate / Drum / Bag / IBC`).
  4. **Imperial/Metric Mix-Up in UI & PDF (`L179–201, L312–329`)**: Switching to Imperial keeps totals in `kg`/`CBM`, while PDF prints `Net (kg)`/`Gross (kg)` next to raw **inches** under an unlabeled `Dims` column (and overlaps `CBM` at `x=194`)!
  5. **Other Critical Bugs**: **NO `Date` field** anywhere; **zero `doc.addPage()` pagination** & fixed `y += 7` / `y += 20` collisions; `addRow` (`L126–131`) inserts metric defaults while in Imperial (`1.31 CBM/carton`); no `grossWt >= netWt` validation; stale `sessionStorage` draft overwrites user edits on reload (`L47–84`); missing Shipper/Consignee labels & placeholders; missing Live Preview, `ToolActionBar`, `Print`, `Reset`, `localStorage`, and GA4 tracking.
- **Missing Customs & SOLAS VGM Fields:** **2-Row Structured Package Cards** (Row 1: `Pkg Range/Marks`, **`Package Type` dropdown**, `Description`, `Units/Pkg`, `# of Pkgs`; Row 2: `Net Wt/Pkg`, `Gross Wt/Pkg`, `L`, `W`, `H` + live `Row Net / Row Gross / Row CBM` badges!), **`Packing List #` & `Date`**, **`PO #` & `B/L or AWB #`**, **`Container #`, `Seal #`, & `Container Tare` → Auto-Calculated `SOLAS VGM (Verified Gross Mass)`**, `Port of Loading/Discharge`, `Vessel/Flight`, **`Company Logo` Upload**, **`Remarks / Special Handling`** (`ISPM-15`, `Fragile`, `Non-Stackable`), and **`Authorized Signatory Name & Title`**.
- **Medium-Effort Zero-Backend Upgrades:** Build a **Live A4 `PackingListSheet` Preview** + `html-to-image`/`jsPDF` export + `window.print()` + **Shared `localStorage` Company Profile & 2-Way Sync with Commercial Invoice** (syncing Total Packages, Net Wt, Gross Wt back to Commercial Invoice) + **Auto-Range Package Numbering** (`CTN 1–20`, `CTN 21–25`) + **Net ≤ Gross inline error** + **1-Click Send Rows to CBM / Container Load Calculator**.

---

## 5. Prioritized Zero-Backend Implementation Roadmap

### Sprint A — P0 Critical Bugs, Broken UI, 404s & Garbled PDFs (1–2 Days)
1. **Shared Chrome & PDF Engine:**
   - Fix `GlobalTools.tsx` `<PageHero>` & `<Button>` props + add `globalToolsHubSchema`.
   - Fix `ToolPageLayout.tsx:228` (`overflow-hidden` → `overflow-x-clip` restoring `lg:sticky`), and fix India copy leaks (`guideHeading`, `scopeNote`, `sidebarCard`).
   - Fix `tool-pdf.ts` (`sanitizePdfText` for `₹`/`−`/`→`, `timezone: "IST" | "UTC"`, `footerUrl`, wrapped labels/titles, multi-page footers + `Page X of Y`).
   - Fix all 10 broken 404 `/blog/*` `relatedLinks` across the 6 Global Tools.
2. **Critical Math & Usability Fixes:**
   - `OdcPermitMatcher.tsx` + `calculators.ts`: Fix `.hw-lcd` → `.hw-lcd-panel`, fix `49T` rigid truck check, fix Lowbed recommendation before Modular Hydraulic, fix dimension keystroke typing.
   - `TripProfitCalculator.tsx`: Fix `costBars` round-trip scaling (`effectiveEmi`/`effectiveToll`/`effectiveBatta`) + `"One-Way (×2.0)"` labels + `"Critical / Near-Breakeven"` verdict.
   - `ContainerPalletLoadCalculator.tsx`: Store canonical metric floats (fixes 50% toggle collapse), add `step="0.1"`, fix floor-plan occupied vs empty slots & door height check.
   - `LandedCostLclFclCalculator.tsx`: Enforce 20ft/40ft container capacity caps in `bestOption`, show 40ft KPI card, wire or hide `unitSystem`.
   - `CommercialInvoiceGenerator.tsx` & `PackingListGenerator.tsx`: Add explicit column headers / 2-row cards (fixing 40px crush), add `step="0.1"`, expose `SKU` input & `pkgType` dropdown + `Date`, fix Imperial `addRow`/PDF units & Invoice→Packing List carton mapping, add `doc.addPage()` pagination (or `lr-export.ts` sheet export), add `grossWt >= netWt` validation.

### Sprint B — P1 Consistency, Navigation, Persistence & Sendable Docs (2–3 Days)
1. **Nav, Themes, Schema & Ad Hygiene:**
   - Link `/tools` in `nav-config.ts`, `FreeTools.tsx`, `Resources.tsx`.
   - Add all 6 global slugs to `tool-themes.ts`; pass `hubPath` to `webToolHowToSchema` & `"USD"` to `webToolApplicationSchema`.
   - Move `FreeTools.tsx:92` ad carousel below the tool grid; add global house-ad creatives in `ad-slots-config.ts`.
   - Upgrade `ToolActionBar.tsx` (distinct primary PDF button, confirm/undo Reset, `sonner` toasts, bottom/result-adjacent export bar on mobile, wire into Tools #13 & #14).
2. **Persistence & Remaining P1 India Tool Fixes:**
   - Adopt `useToolStorage` across all 13 remaining tools + split `LrBilty` Transporter Profile vs Consignment (`"New LR +1"`).
   - Fix `LrBilty` ₹1 rounding mismatch + 3-copy PNG index; `Container32ft` L/W check + `truckFloorSqFt`; `AxleLoad` pneumatic schematic sum + `kg/MT` toggle + sync `plan↔weighbridge`; `DieselEscalation` `₹/km` 2-decimal precision + visible `distanceKm` + `resetAll` payload + editable city combobox; `FreightRate` preserve lane name + quote verdict in exports + pass `batta` to Trip Profit; `EwayBill` live 60s countdown + proportional `-8h` bar + Google Calendar link inside Extension Card.
3. **Sendable Business Document Upgrades (All 14 Tools):**
   - Add optional collapsible **Document Header Metadata** (Company, Client, Route, Truck/Container #, Ref #, Date) to all calculator PDFs.
   - Add missing tables to PDFs: Itemized SKU Table (`Container32ft`), Axle-Group Table (`AxleLoad`), Formula Audit + Dual Signatures (`DieselEscalation`), Dual-Mode Client Quote PDF (`FreightRate`), Stress-Test (`EwayBill`), Envelope + Checklist (`OdcPermit`), Itemized Expense Ledger (`TripProfit`), Handling Unit Rows (`FreightClass`).

### Sprint C — P2 Medium-Effort Zero-Backend Differentiators (3–4 Days)
1. **Export Document Studio (Tools #13 & #14):** Live A4 `CommercialInvoiceSheet` & `PackingListSheet` previews, Logo & Stamp upload, `window.print()`, SOLAS VGM box, 2-way Invoice↔Packing List sync, and Shared `localStorage` Exporter Profile.
2. **Visuals & Retention (Calculators):**
   - Pure-SVG 2D Load Diagrams (`Container32ft`, `ContainerPalletLoad`), Side-Profile Clearance SVG (`OdcPermit`), Stacked Landed-Cost Waterfall & Break-Even SVG (`LandedCost`), Density Spectrum & "Next Lower Class" Optimizer (`FreightClass`), Per-Axle color-coded rings (`AxleLoad`).
   - Local Registers with CSV Export: Last 20 LRs (`LrBilty`), Last 25 Trips (`TripProfit`), 10-Truck Active EWB Watchlist (`EwayBill`), Multi-Lane Bulk Escalation (`DieselEscalation`).
   - Inline Radix `?` helper tooltips for industry terms across all 14 tools + bidirectional cross-tool chaining with arrival confirmation banners.
