# ZAFTYS Old Blogs Content Mapping & Ecosystem Sync Plan (27 Existing Articles)

*Generated: December 8, 2026*  
*Scope: Deep codebase audit of Articles 01–27 (`src/lib/blog-data.ts` + `blog-post-*.ts` + `blog-exhibits-*.ts`) vs. live website routes (`src/lib/site-paths.ts`, `src/lib/free-tools-catalog.ts`, `Pricing.tsx`, `NanC.tsx`, `Network.tsx`) and the 10 new December 2026 pillar blogs.*

---

## 1. Critical Route & Tool Reality Check (Draft Plan vs. Live Codebase)

Before updating any existing blog, **every URL in the draft Master Directory must be normalized to the live canonical routes** in `src/lib/site-paths.ts` and `src/lib/free-tools-catalog.ts`. Using the draft URLs verbatim would introduce **404 errors** or **301 redirect hops**.

### 1.1 Platform, Service & AI Endpoints
| Funnel / Product | Draft Plan URL (Do Not Use) | Live Canonical URL (`src/lib/site-paths.ts`) | Verified Live Product Positioning (`Pricing.tsx`, `NanC.tsx`, `Network.tsx`) |
| :--- | :--- | :--- | :--- |
| **ZAFTYS TMS Pricing** | `https://zaftys.com/pricing` | `https://zaftys.com/pricing` *(Match)* | ₹2,999/month or ₹25,000/year (~₹2,083/mo, ~30% savings), 5 operational seats included (₹399/extra seat/mo), 0% per-trip commission, A4 & 3-inch Thermal Print Studio, 1,000 monthly managed AI credits, One-Push Overflow to TranZfort. |
| **ZAFTYS TMS Platform** | *(implied)* | `https://zaftys.com/zaftys-tms` | Leaves: `/zaftys-tms/fleet-management`, `/zaftys-tms/tracking`, `/zaftys-tms/apis`, plus `/documents` (A4 & Thermal LR/Bilty Print Studio). Note: `/tms`, `/platform`, `/technology`, `/technology/*` 301-redirect here. |
| **TranZfort Load Board** | `https://zaftys.com/tranzfort` *(404!)* | `https://zaftys.com/network/tranzfort` | 0% commission forever for truckers & suppliers, up to 20 free loads/day (2–30 day validity), direct dial & in-app chat, One-Push Overflow from ZAFTYS TMS. Leaves: `/network/transporter-network`, `/network/truck-capacity`. |
| **NAN-C Local AI Engine** | `https://zaftys.com/technology/nan-c-ai` *(404!)* | `https://zaftys.com/nan-c` | Local small-LLM on 4GB–12GB RAM Android phones & office hardware, Low/Medium/High compute modes, ₹0 token burn offline in highway dead zones, free inside TranZfort & ZAFTYS TMS, 1,000 monthly managed credits for Bilty/POD OCR, optional packs from ₹499, BYOK support. Note: `/nancy-ai` & `/intelligence/ai` 301-redirect here. |
| **Contract Logistics / 3PL** | `https://zaftys.com/services/contract-logistics` *(404!)* | `https://zaftys.com/logistics/contract-logistics` | Also `/logistics/3pl-transportation`, `/logistics/dedicated-fleet`, `/logistics/industrial-freight`, `/logistics/container-transportation`, `/logistics/corridors`. Note: `/services` redirects to `/logistics`. |
| **Owned Heavy Fleet** | `https://zaftys.com/fleet` | `https://zaftys.com/fleet` *(Match)* | Multi-axle trailers, coil-well flatbeds, hydraulic modular rigs, dedicated steel/cement/port corridors. |

### 1.2 Canonical 8 Free Tools (`/free-tools/*`)
| Tool | Draft Plan URL (Do Not Use) | Live Canonical URL (`src/lib/free-tools-catalog.ts`) | Status |
| :--- | :--- | :--- | :--- |
| **1. Online LR / Bilty PDF Maker** | `/free-tools/online-lr-bilty-pdf-maker` | `/free-tools/lr-bilty-generator` | Slug mismatch in draft plan |
| **2. 32ft Container & Truck Load Calc** | `/free-tools/container-truck-load-calculator` | `/free-tools/32ft-container-load-calculator` | Slug mismatch in draft plan |
| **3. India Axle Load & GVW Calc** | `/free-tools/axle-load-gvw-limit-calculator` | `/free-tools/axle-load-gvw-calculator` | Slug mismatch in draft plan |
| **4. Diesel Escalation & Neg. Adj.** | `/free-tools/diesel-escalation-negative-adjustment-calculator` | `/free-tools/diesel-escalation-calculator` | Slug mismatch in draft plan |
| **5. Truck Freight Rate & PTKM Calc** | `/free-tools/truck-freight-rate-calculator` | `/free-tools/freight-rate-calculator` | Slug mismatch in draft plan |
| **6. e-Way Bill Validity Calculator** | `/free-tools/eway-bill-validity-calculator` | `/free-tools/eway-bill-validity-calculator` | Exact match |
| **7. MoRTH ODC Permit & Trailer Matcher** | *(Omitted from draft list)* | `/free-tools/odc-permit-trailer-matcher` | Live 8th tool in catalog |
| **8. Truck Trip Profit & Margin Calc** | `/free-tools/truck-trip-profit-calculator` | `/free-tools/trip-profit-calculator` | Slug mismatch in draft plan |
| **GTA GST 5% RCM vs 18% FCM Calc** | `/free-tools/gta-gst-calculator` | **Does NOT exist** (`/free-tools/gta-gst-rcm-calculator` 301s to the GTA GST blog) | **Decision needed:** Build standalone tool OR route CTAs to `/free-tools/lr-bilty-generator` (has RCM/FCM toggle) |

---

## 2. Ecosystem-Wide Audit Findings (Articles 01–27)

1. **4 Older Blogs Contain Broken `/blog/*` Links (404s):**
   - `tms-for-heavy-haul` → `/blog/technology-eliminate-empty-return-trips-transport-services-india/`
   - `cement-plant-loading-windows` → `/blog/best-logistics-software-cement-industry-india-2026/` & `/blog/logistics-challenges-in-cement-industry/`
   - `planning-industrial-shipments` → `/blog/logistics-challenges-in-cement-industry/`
   - `reduce-empty-return-trips` → `/blog/technology-eliminate-empty-return-trips-transport-services-india/`
2. **1 New Blog Contains a 301 Redirect Hop:**
   - `truck-trip-profit-breakeven-emi-empty-return-broker-commission-india` links to `/logistics/corridors/pune-round-trip` (redirects to `/logistics/corridors/pune-nagpur-chandrapur`).
3. **Zero `/nan-c` Links in Any of the 27 Old Blogs:**
   - Not a single existing article (01–27) links to `/nan-c` or explains offline-first local AI on 4–12GB RAM devices (`₹0` token burn) + 1,000 managed OCR credits.
4. **19 of 27 Old Blogs Have Zero `/free-tools/*` Links:**
   - Only 8 old blogs (`04`, `05`, `10`, `12`, `14`, `19`, `26`, `27`) currently link to any free tool. Articles `01`, `02`, `03`, `06`, `07`, `08`, `09`, `11`, `13`, `15`, `16`, `17`, `18`, `20`, `21`, `22`, `23`, `24`, `25` have **zero** tool links.
5. **24 of 27 Old Blogs Lack `/pricing` Links:**
   - Only `12`, `25`, `27` link to `/pricing`. Articles `01`–`11`, `13`–`24`, `26` miss the transparent `₹2,999/mo` (`₹25,000/yr`, 5 seats, 0% per-trip fee, One-Push Overflow) conversion hook.
6. **12 Old Blogs (`01`–`12`) Have `faqs: 0` in `blog-data.ts`:**
   - Because `faqs` is empty/missing on Articles `01`–`12` (and also `28`–`37`), no `FAQPage` JSON-LD schema is generated for those URLs.
7. **26 of 27 Old Blogs Have Zero Links to the 10 New Dec 2026 Blogs:**
   - Only `[10] odc-cargo-india-morth-hydraulic-trailer-route-survey-permits` currently links to the new Dec 2026 cluster. All other 26 old blogs need contextual peer links + `relatedSlugs` updates pointing to the new 10 posts.
8. **Slug Discrepancies Between Draft Plan & Live `blog-data.ts`:**
   - 19 of the 27 Part B slugs in the draft plan differ from the live production slugs in `blog-data.ts`. **Never change live production slugs** without 301s; keep live slugs and update all internal links to match the exact live slugs below.

---

## 3. Detailed Blog-by-Blog Content Mapping (Articles 01–27)

*Ordered by their position in `src/lib/blog-data.ts` (`[01]`–`[27]`), cross-referenced to Part B article numbers (`#11`–`#37`) from the Master Directory.*

### [01] Freight Procurement Strategy in India *(Dir #12)*
- **Live Slug:** `freight-procurement-strategy-india-marketplace-managed-transport-dedicated-fleet` *(Draft plan wrote `freight-procurement-strategy-india`)*
- **Current State:** `pub=2026-12-01` | ~3,523 words | 11 headings | `faqs=0` | `relatedSlugs=8` | `exhibits=none`
- **Current Links:** `/logistics/contract-logistics`, `/network/tranzfort`, `/zaftys-tms`, 7 old blog links. **Missing:** `/free-tools/*`, `/pricing`, `/nan-c`, new Dec 2026 blogs.
- **Keywords:** `freight procurement strategy India`, `dedicated fleet vs spot market`, `total cost of sourcing logistics`, `lane level transport procurement`
- **Target Queries:** *"When should a plant switch from open brokers to dedicated contract fleet"*, *"Break-even formula for dedicated truck fleets"*, *"75 100 125 load utilization model"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/trip-profit-calculator` (*"Model Dedicated Fleet Utilization & Breakeven"*) & `/free-tools/freight-rate-calculator` (*"Benchmark Lane Cost per Ton-Km"*).
  - **Platform/AI/Pricing:** Add `/pricing` (*"Compare ₹2,999/mo Flat TMS vs. Brokerage Spread"*); mention One-Push Overflow from `/zaftys-tms` to `/network/tranzfort` (0% commission, 20 free loads/day).
  - **Peer Blogs:** Add `tms-software-pricing-india-2026-3-year-tco-comparison` and `truck-trip-profit-breakeven-emi-empty-return-broker-commission-india` to body + `relatedSlugs`.
  - **Schema:** Add 5–6 `faqs` in `blog-data.ts` for `FAQPage` JSON-LD.

### [02] Transporter Indent Management & OTIF in India *(Dir #13)*
- **Live Slug:** `transporter-indent-management-otif-india-placement-sla-guide` *(Draft plan wrote `transporter-indent-management-otif-sla-india`)*
- **Current State:** `pub=2026-11-18` | ~3,102 words | 10 headings | `faqs=0` | `relatedSlugs=9` | `exhibits=none`
- **Current Links:** `/logistics/contract-logistics`, `/network/tranzfort`, `/zaftys-tms`, 6 old blog links. **Missing:** `/free-tools/*`, `/pricing`, `/nan-c`, new Dec 2026 blogs.
- **Keywords:** `transporter indent management system`, `transporter placement ratio India`, `OTIF calculation freight`, `non-placement penalty transport contract`
- **Target Queries:** *"How to automate L1 L2 transporter indent cascading in TMS"*, *"Section 73 Contract Act risk-purchase clause for freight"*, *"Formula for On-Time In-Full truck placement"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/freight-rate-calculator` (*"Benchmark Indent Spot Premiums"*).
  - **Platform/AI/Pricing:** Add `/pricing` (*"Deploy Automated Indent Cascading in ZAFTYS TMS at ₹2,999/mo"*), highlight One-Push Overflow to `/network/tranzfort` and `/nan-c` exception alerts.
  - **Peer Blogs:** Link to `dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan` & `tms-software-pricing-india-2026-3-year-tco-comparison`.
  - **Schema:** Add 5 `faqs` in `blog-data.ts`.

### [03] Commercial Vehicle Verification in India *(Dir #14)*
- **Live Slug:** `commercial-vehicle-verification-india-bogus-trucks-fraud-prevention` *(Draft plan wrote `commercial-vehicle-verification-india`)*
- **Current State:** `pub=2026-11-18` | ~3,487 words | 10 headings | `faqs=0` | `relatedSlugs=8` | `exhibits=none`
- **Current Links:** `/logistics/contract-logistics`, `/network/tranzfort`, `/zaftys-tms`, 6 old blog links. **Missing:** `/free-tools/*`, `/pricing`, `/fleet`, `/nan-c`, new Dec 2026 blogs.
- **Keywords:** `truck verification vahan commercial vehicle`, `bogus truck fraud logistics India`, `farzi gaadi detection`, `sarathi driver license verification API`
- **Target Queries:** *"How to identify cloned registration plates at factory gate"*, *"Pencil rubbing of chassis number SOP"*, *"Checking FASTag crossing signals before loading high-value cargo"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/axle-load-gvw-calculator` (*"Verify Registered RC Gross Vehicle Weight"*).
  - **Platform/AI/Pricing:** Add `/pricing` (*"Enable VAHAN, SARATHI & ULIP Verification in ZAFTYS TMS"*), `/fleet` (*"Book 100% Owned & Verified Fleet from ZAFTYS"*), `/nan-c` (*"Scan RC & DL Offline with NAN-C OCR"*).
  - **Peer Blogs:** Add `commercial-fastag-kyv-blacklist-ulip-sim-gps-truck-tracking-2026` & `lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3` (critical 2026 KYV/ULIP tie-in).
  - **Schema:** Add 5 `faqs` in `blog-data.ts`.

### [04] 32-Foot Container Trucks in India: SXL vs. MXL *(Dir #15)*
- **Live Slug:** `32-feet-container-truck-dimensions-payload-sxl-mxl-guide` *(Draft plan wrote `32-foot-container-truck-sxl-vs-mxl-payload-cft-india`)*
- **Current State:** `pub=2026-11-18` | ~3,757 words | 10 headings | `faqs=0` | `relatedSlugs=9` | `exhibits=none`
- **Current Links:** `/free-tools/32ft-container-load-calculator`, `/logistics/contract-logistics`, `/network/tranzfort`, `/zaftys-tms`, 9 old blogs.
- **Keywords:** `32ft container truck capacity`, `32 feet SXL vs MXL payload`, `volumetric freight calculation CFT to CBM`, `high cube container truck volume`
- **Target Queries:** *"How many CFT fit in 32ft MXL HQ container"*, *"Net payload of 32ft single axle truck after tare deduction"*, *"CMVR maximum height limit for container trucks"*
- **Required Updates:**
  - **Tools:** Already links `/free-tools/32ft-container-load-calculator`; add `/free-tools/axle-load-gvw-calculator` (*"Check Legal GVW vs Axle Limits"*) & `/free-tools/trip-profit-calculator`.
  - **Platform/AI/Pricing:** Add `/pricing` and `/logistics/container-transportation`.
  - **Peer Blogs:** Link to `truck-trip-profit-breakeven-emi-empty-return-broker-commission-india` & `lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3`.
  - **Schema:** Add 5 `faqs` in `blog-data.ts`.

### [05] GST on Goods Transport Agencies (GTA) in India *(Dir #16)*
- **Live Slug:** `gst-on-gta-rcm-forward-charge-consignment-note-rules-guide` *(Draft plan wrote `gst-on-gta-rcm-forward-charge-india`)*
- **Current State:** `pub=2026-11-18` | ~4,109 words | 10 headings | `faqs=0` | `relatedSlugs=8` | `exhibits=none`
- **Current Links:** `/free-tools/lr-bilty-generator`, `/documents`, `/logistics/contract-logistics`, `/network/tranzfort`, `/zaftys-tms`, 7 old blogs.
- **Keywords:** `GST on GTA rules 2026`, `RCM on freight 5 vs 18`, `GTA 18% GST forward charge with ITC`, `consignment note under GST GTA`
- **Target Queries:** *"When can GTA claim ITC on truck purchases and tyres"*, *"Annexure V portal declaration due dates for GTA"*, *"Who pays GST under RCM on freight bills"*
- **Required Updates:**
  - **Tools:** Keep `/free-tools/lr-bilty-generator` (*"Generate GST Rule 54(3) Bilty with 5% RCM / 18% FCM Toggle"*); optionally build `/free-tools/gta-gst-calculator` if standalone GTA GST calculator is desired.
  - **Platform/AI/Pricing:** Add `/pricing` (*"Automate GSTR-2B Matching & Freight Invoicing in ZAFTYS TMS"*), `/nan-c` (*"Parse Freight Bills & Consignment Notes with Local AI"*).
  - **Peer Blogs:** **High priority** — add `lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3`, `tds-on-freight-section-393-194c-10-truck-declaration-fy-2026-27`, & `dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan`.
  - **Schema:** Add 5–6 `faqs` in `blog-data.ts`.

### [06] Online Truck Load Marketplaces in India *(Dir #17)*
- **Live Slug:** `online-truck-load-marketplaces-india-freight-apps-guide` *(Draft plan wrote `online-truck-load-marketplaces-india-digital-freight-platforms`)*
- **Current State:** `pub=2026-11-18` | ~3,123 words | 10 headings | `faqs=0` | `relatedSlugs=11` | `exhibits=none`
- **Current Links:** `/logistics/contract-logistics`, `/network/tranzfort`, `/zaftys-tms`, 10 old blogs. **Missing:** `/free-tools/*`, `/pricing`, `/nan-c`.
- **Keywords:** `online truck load marketplace India`, `digital freight platform free`, `broker commission vs free matching`, `truck load booking app`
- **Target Queries:** *"How do freight aggregators make money in India"*, *"Hidden margins of logistics brokers on spot loads"*, *"SOP for posting industrial truck loads online without brokerage"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/trip-profit-calculator` (*"Calculate Margin Lost to Middlemen Brokers"*).
  - **Platform/AI/Pricing:** Highlight TranZfort's **20 free loads/day (2–30 day validity), 0% commission forever, built-in free NAN-C local AI** (`/network/tranzfort`, `/nan-c`, `/pricing`).
  - **Peer Blogs:** Add `truck-trip-profit-breakeven-emi-empty-return-broker-commission-india` & `commercial-fastag-kyv-blacklist-ulip-sim-gps-truck-tracking-2026`.
  - **Schema:** Add 5 `faqs` in `blog-data.ts`.

### [07] FTL vs PTL Freight in India *(Dir #18)*
- **Live Slug:** `ftl-vs-ptl-freight-services-india-cost-break-even-guide` *(Exact match)*
- **Current State:** `pub=2026-11-12` | ~3,120 words | 12 headings | `faqs=0` | `relatedSlugs=6` | `exhibits=none`
- **Current Links:** `/logistics/contract-logistics`, `/logistics/dedicated-fleet`, `/logistics/industrial-freight`, `/zaftys-tms`, 7 old blogs. **Missing:** `/free-tools/*`, `/network/tranzfort`, `/pricing`.
- **Keywords:** `FTL vs PTL freight India`, `full truckload vs part load break even weight`, `landed logistics cost formula`, `PTL transshipment damage`
- **Target Queries:** *"At what weight does FTL become cheaper than PTL in India"*, *"Formula for landed transport cost including FOV and ODA charges"*, *"How transshipment hubs cause cargo shortage"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/32ft-container-load-calculator` (*"Calculate Volumetric Weight for FTL Sizing"*) & `/free-tools/freight-rate-calculator` (*"Compare FTL ₹/km vs PTL ₹/kg"*).
  - **Platform/AI/Pricing:** Add `/network/tranzfort` (*"Find Direct Part/Full Capacity at 0% Commission"*) & `/pricing`.
  - **Peer Blogs:** Add `lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3` & `eway-bill-validity-extension-odc-20km-180-day-rule-india`.
  - **Schema:** Add 5 `faqs` in `blog-data.ts`.

### [08] Transit Damage & Shortage Claims in India *(Dir #19)*
- **Live Slug:** `transit-damage-shortage-cargo-insurance-india-carrier-liability-guide` *(Exact match)*
- **Current State:** `pub=2026-11-11` | ~3,859 words | 15 headings | `faqs=0` | `relatedSlugs=7` | `exhibits=none`
- **Current Links:** `/contact`, `/industries/cement`, `/industries/steel-metals`, `/logistics/*`, `/zaftys-tms`, 5 old blogs. **Missing:** `/free-tools/*`, `/pricing`, `/nan-c`, new Dec 2026 blogs.
- **Keywords:** `transit damage cargo claims India`, `Carriage by Road Act carrier liability`, `clean LR vs qualified endorsement`, `cargo insurance transit claim SOP`
- **Target Queries:** *"How to issue Section 10 notice of loss to transporter within 180 days"*, *"Can transporter disown shortage if LR says said to contain"*, *"SOP for marine cargo insurance survey after road accident"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/lr-bilty-generator` (*"Generate Legally Defensible LRs with Carrier Liability Terms"*).
  - **Platform/AI/Pricing:** Add `/pricing` (*"Upload Incident Photos & Damage Claims in ZAFTYS TMS"*), `/nan-c` (*"Extract Damaged LR & Weighbridge Variances Offline"*).
  - **Peer Blogs:** Link to `lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3` & `commercial-fastag-kyv-blacklist-ulip-sim-gps-truck-tracking-2026`.
  - **Schema:** Add 5 `faqs` in `blog-data.ts`.

### [09] Rail Freight vs Road Freight in India *(Dir #20)*
- **Live Slug:** `rail-rakes-vs-road-ftl-india-dedicated-freight-corridor` *(Draft plan wrote `rail-freight-vs-road-freight-india-dfc-break-even-distance`)*
- **Current State:** `pub=2026-10-28` | ~5,743 words | 10 headings | `faqs=0` | `relatedSlugs=5` | `exhibits=none`
- **Current Links:** `/industries/steel-metals`, `/logistics/dedicated-fleet`, `/logistics/industrial-freight`, `/zaftys-tms`, 8 old blogs. **Missing:** `/free-tools/*`, `/logistics/contract-logistics`, `/pricing`.
- **Keywords:** `rail freight vs road freight India`, `DFC break-even distance logistics`, `BFNS coil wagon vs trailer cost`, `rake siding demurrage rules`
- **Target Queries:** *"At what distance does railway freight beat road transport in India"*, *"Cost of road last-mile transport at both ends of a railway rake"*, *"Working capital locked into 3000-tonne railway rakes"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/freight-rate-calculator` (*"Compare Per Tonne-Kilometre (PTKM) Road Baseline"*) & `/free-tools/axle-load-gvw-calculator`.
  - **Platform/AI/Pricing:** Add `/logistics/contract-logistics` (*"Contract Multimodal Plant-to-Siding Road Fleets"*) & `/pricing`.
  - **Peer Blogs:** Add `truck-trip-profit-breakeven-emi-empty-return-broker-commission-india`.
  - **Schema:** Add 5 `faqs` in `blog-data.ts`.

### [10] Over Dimensional Cargo (ODC) Guidelines India *(Dir #11)*
- **Live Slug:** `odc-cargo-india-morth-hydraulic-trailer-route-survey-permits` *(Draft plan wrote `over-dimensional-cargo-odc-guidelines-india`)*
- **Current State:** `pub=2026-10-28` | ~5,930 words | 10 headings | `faqs=0` | `relatedSlugs=8` | `exhibits=none`
- **Current Links:** Already updated with `/free-tools/axle-load-gvw-calculator`, `/free-tools/eway-bill-validity-calculator`, `/logistics/dedicated-fleet`, `/zaftys-tms`, and all 3 new ODC companion blogs (`eway-bill-validity-extension-odc-20km-180-day-rule-india`, `odc-route-survey-civil-work-power-shutdown-state-pwd-permits-india`, `odc-trailer-selection-flatbed-semi-low-bed-low-bed-hydraulic-india`).
- **Required Updates:**
  - **Tools:** Add `/free-tools/odc-permit-trailer-matcher` (*"Match ODC Cargo Dimensions & Estimate MoRTH Permit Fees"*).
  - **Platform/AI/Pricing:** Add `/fleet` (*"Hire Dedicated Hydraulic Multi-Axle Rigs"*) & `/logistics/contract-logistics`.
  - **Schema:** Add 5–6 `faqs` in `blog-data.ts`.

### [11] Chemical Transportation Rules in India *(Dir #21)*
- **Live Slug:** `chemical-hazchem-transportation-india-peso-trem-tanker-safety` *(Draft plan wrote `chemical-transportation-rules-india-peso-trem-cards-tanker-safety`)*
- **Current State:** `pub=2026-10-28` | ~7,173 words | 21 headings | `faqs=0` | `relatedSlugs=5` | `exhibits=none`
- **Current Links:** `/industries/chemicals`, `/logistics/dedicated-fleet`, `/zaftys-tms`, 8 old blogs. **Missing:** `/free-tools/*`, `/fleet`, `/nan-c`.
- **Keywords:** `chemical transportation rules India`, `PESO petroleum tanker licence`, `TREM card format`, `hazardous cargo road transport CMVR`
- **Target Queries:** *"Rule 131 to 137 CMVR hazardous goods driver endorsement"*, *"Methanol road tanker ullage calculation"*, *"Class A Class B petroleum road movement requirements"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/axle-load-gvw-calculator` (*"Verify Tanker Tare vs Gross Permissible Weight"*).
  - **Platform/AI/Pricing:** Add `/fleet` (*"Explore Dedicated Hazardous & Chemical Tanker Capacity"*), `/nan-c` (*"Offline TREM Card & Hazchem SOP Lookup on Driver Phones"*).
  - **Peer Blogs:** Add `lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3` & `eway-bill-validity-extension-odc-20km-180-day-rule-india`.
  - **Schema:** Add 5 `faqs` in `blog-data.ts`.

### [12] How to Calculate Truck Freight Rates in India *(Dir #22)*
- **Live Slug:** `truck-freight-rates-india-cost-rate-benchmarking-guide` *(Draft plan wrote `truck-freight-rates-india-per-km`)*
- **Current State:** `pub=2026-10-19` | ~5,571 words | 15 headings | `faqs=0` | `relatedSlugs=11` | `exhibits=none`
- **Current Links:** `/free-tools/freight-rate-calculator`, `/intelligence/freight-rates`, `/logistics/contract-logistics`, `/logistics/dedicated-fleet`, `/pricing`, `/zaftys-tms`, 11 old blogs. **Missing:** `/free-tools/diesel-escalation-calculator`, `/network/tranzfort`, new Dec 2026 blogs.
- **Keywords:** `how to calculate truck freight rate`, `freight rate per km India`, `truck cost stack diesel toll emi`, `cost per ton km PTKM formula`
- **Target Queries:** *"Formula to calculate transport rate from Mumbai to Nagpur"*, *"Fixed vs variable operating costs of 18 wheeler trailer"*, *"How much does AdBlue add to truck running cost per km"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/diesel-escalation-calculator` & `/free-tools/trip-profit-calculator`.
  - **Platform/AI/Pricing:** Add `/network/tranzfort` (*"Benchmark Real-Time Lane Rates at 0% Commission on TranZfort"*).
  - **Peer Blogs:** Add `truck-trip-profit-breakeven-emi-empty-return-broker-commission-india` & `commercial-fastag-kyv-blacklist-ulip-sim-gps-truck-tracking-2026`.
  - **Schema:** Add 5 `faqs` in `blog-data.ts`.

### [13] TMS Beyond GPS: Dispatch Board & Plant Windows *(Dir #33)*
- **Live Slug:** `tms-for-heavy-haul` *(Draft plan wrote `tms-beyond-gps-dispatch-documents-plant-windows`)*
- **Current State:** `pub=2026-08-06` | ~1,358 words | 12 headings | `faqs=4` | `relatedSlugs=4` | `exhibits=none`
- **Current Links:** `/logistics`, `/network/tranzfort`, `/zaftys-tms`, 4 old blogs + **1 BROKEN LINK** (`/blog/technology-eliminate-empty-return-trips-transport-services-india/`).
- **Keywords:** `TMS beyond GPS tracking`, `transport dispatch board software`, `plant loading window management`, `fleet management vs TMS`
- **Target Queries:** *"Why a moving dot on a map is not a transport management system"*, *"How to automate truck loading bays and driver documents in software"*, *"Replacing informal WhatsApp dispatch coordination with structured TMS"*
- **Required Updates:**
  - **Fix Broken Link:** Replace `/blog/technology-eliminate-empty-return-trips-transport-services-india/` with `/blog/reduce-empty-return-trips`.
  - **Tools:** Add `/free-tools/lr-bilty-generator` (*"Use Free Browser-Local Bilty Generator"*) & `/free-tools/eway-bill-validity-calculator`.
  - **Platform/AI/Pricing:** Add `/pricing` (*"Get Full Dispatch Control in ZAFTYS TMS for ₹2,999/mo"*) & `/nan-c` (*"AI Exception Triage for Dispatch Desks"*).
  - **Peer Blogs:** Add `industrial-tms-control-stack-india`, `tms-evaluation-guide-indian-manufacturers`, & `tms-software-pricing-india-2026-3-year-tco-comparison`.

### [14] Steel Coil Transport Basics *(Dir #34)*
- **Live Slug:** `steel-coil-transport-basics` *(Draft plan wrote `steel-coil-transport-basics-axle-discipline-weighbridge`)*
- **Current State:** `pub=2026-08-05` | ~1,551 words | 12 headings | `faqs=4` | `relatedSlugs=5` | `exhibits=none`
- **Current Links:** `/fleet`, `/free-tools/axle-load-gvw-calculator`, `/industries/steel-metals`, `/network/tranzfort`, `/zaftys-tms`, 4 old blogs.
- **Keywords:** `steel coil transport India`, `coil well cradle trailer`, `point load axle weight distribution`, `steel coil lashing strapping SOP`
- **Target Queries:** *"Why placing a steel coil 1 metre forward overloads the steer axle"*, *"Flatbed vs cradle well trailers for hot rolled coils"*, *"MoRTH axle compliance at steel plant weighbridges"*
- **Required Updates:**
  - **Tools:** Keep `/free-tools/axle-load-gvw-calculator`; add `/free-tools/freight-rate-calculator` (*"Benchmark Dedicated Flatbed Freight Rates"*).
  - **Platform/AI/Pricing:** Add `/logistics/contract-logistics` & `/pricing`.
  - **Peer Blogs:** Add `india-axle-load-gvw-limits-heavy-freight` & `odc-trailer-selection-flatbed-semi-low-bed-low-bed-hydraulic-india`.

### [15] Cement Plant Loading Windows & Detention *(Dir #35)*
- **Live Slug:** `cement-plant-loading-windows` *(Draft plan wrote `cement-plant-loading-windows-detention`)*
- **Current State:** `pub=2026-08-04` | ~1,438 words | 12 headings | `faqs=4` | `relatedSlugs=4` | `exhibits=none`
- **Current Links:** `/industries/cement`, `/logistics`, `/network/tranzfort`, `/zaftys-tms`, 3 old blogs + **2 BROKEN LINKS** (`/blog/best-logistics-software-cement-industry-india-2026/` & `/blog/logistics-challenges-in-cement-industry/`).
- **Keywords:** `cement plant loading windows`, `cement truck detention management`, `bagged vs bulk cement logistics`, `bulker turnaround time`
- **Target Queries:** *"How cement packing plant queues wipe out corridor transport margins"*, *"Managing fly ash bulker loading windows and gross weight"*, *"Aligning tipper capacity and loading slot tokens"*
- **Required Updates:**
  - **Fix Broken Links:** Replace the 2 broken `/blog/*` links with `/blog/tms-evaluation-guide-indian-manufacturers` & `/blog/plant-detention-tat-yard-gate-india`.
  - **Tools:** Add `/free-tools/trip-profit-calculator` (*"Compute Profit Losses from Cement Plant Detention"*) & `/free-tools/axle-load-gvw-calculator`.
  - **Platform/AI/Pricing:** Add `/logistics/contract-logistics` & `/pricing`.
  - **Peer Blogs:** Add `5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide`.

### [16] Planning Commercial Shipments *(Dir #36)*
- **Live Slug:** `planning-industrial-shipments` *(Draft plan wrote `planning-commercial-shipments-body-type-payload-plant-windows`)*
- **Current State:** `pub=2026-08-03` | ~1,379 words | 12 headings | `faqs=4` | `relatedSlugs=5` | `exhibits=none`
- **Current Links:** `/fleet`, `/logistics`, `/logistics/industrial-freight`, `/network/tranzfort`, `/zaftys-tms`, 3 old blogs + **1 BROKEN LINK** (`/blog/logistics-challenges-in-cement-industry/`).
- **Keywords:** `planning commercial shipments`, `truck body type selection`, `payload planning India`, `factory dispatch scheduling SOP`
- **Target Queries:** *"When to use LCV instead of multi-axle trailer for plant dispatch"*, *"Checklist before staging commercial vehicle at loading bay"*, *"Matching industrial cargo density to open high-side vs closed body"*
- **Required Updates:**
  - **Fix Broken Link:** Replace `/blog/logistics-challenges-in-cement-industry/` with `/blog/cement-plant-loading-windows`.
  - **Tools:** Add `/free-tools/32ft-container-load-calculator` & `/free-tools/axle-load-gvw-calculator`.
  - **Platform/AI/Pricing:** Add `/pricing` (*"Schedule Plant Dispatch Windows with ZAFTYS TMS"*).
  - **Peer Blogs:** Add `32-feet-container-truck-dimensions-payload-sxl-mxl-guide` & `transporter-indent-management-otif-india-placement-sla-guide`.

### [17] How to Reduce Empty Return Trips on FTL Lanes *(Dir #37)*
- **Live Slug:** `reduce-empty-return-trips` *(Draft plan wrote `how-to-reduce-empty-return-trips`)*
- **Current State:** `pub=2026-08-02` | ~1,418 words | 10 headings | `faqs=4` | `relatedSlugs=4` | `exhibits=none`
- **Current Links:** `/logistics`, `/network/tranzfort`, `/zaftys-tms`, 2 old blogs + **1 BROKEN LINK** (`/blog/technology-eliminate-empty-return-trips-transport-services-india/`).
- **Keywords:** `reduce empty return trips India`, `FTL backhaul matching`, `truck corridor planning`, `eliminate deadhead kilometers`
- **Target Queries:** *"How to find return loads on western industrial corridors (Nagpur, Mumbai, Pune)"*, *"Backhaul pricing strategies for fleet owners"*, *"Using direct digital networks to eliminate empty miles"*
- **Required Updates:**
  - **Fix Broken Link:** Replace `/blog/technology-eliminate-empty-return-trips-transport-services-india/` with `/blog/truck-trip-profit-breakeven-emi-empty-return-broker-commission-india`.
  - **Tools:** Add `/free-tools/trip-profit-calculator` & `/free-tools/freight-rate-calculator`.
  - **Platform/AI/Pricing:** Add `/logistics/contract-logistics` & `/nan-c` (*"Voice/Offline Return Load Lookup in TranZfort"*).
  - **Peer Blogs:** Add `container-trucking-logistics-india` & `truck-trip-profit-breakeven-emi-empty-return-broker-commission-india`.

### [18] TMS Evaluation Guide for Indian Manufacturers *(Dir #28)*
- **Live Slug:** `tms-evaluation-guide-indian-manufacturers` *(Exact match)*
- **Current State:** `pub=2026-08-14` | ~3,984 words | 14 headings | `faqs=5` | `relatedSlugs=5` | `exhibits=tmsEvalExhibits`
- **Current Links:** `/industries/manufacturing`, `/network/tranzfort`, `/zaftys-tms`, 8 old blogs. **Missing:** `/free-tools/*`, `/pricing`, `/nan-c`, new Dec 2026 blogs.
- **Keywords:** `TMS evaluation guide manufacturers`, `transportation management system scorecard`, `tri-hybrid tracking GPS FASTag SIM`, `Indian manufacturing TMS RFP`
- **Target Queries:** *"25-point demo checklist for evaluating transport management software"*, *"Why SAP TM and Oracle OTM struggle with Indian spot brokers"*, *"How to roll out factory yard TMS without security guard rejection"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/freight-rate-calculator` (*"Audit Software Payback Against Fleet Cost Per Ton-Km"*).
  - **Platform/AI/Pricing:** Add `/pricing` (*"ZAFTYS TMS Flat ₹2,999/mo · 5 Seats · ₹25,000/yr"*) & `/nan-c` (*"Offline AI Gate & Bilty OCR"*).
  - **Peer Blogs:** Add `tms-software-pricing-india-2026-3-year-tco-comparison` & `offline-local-ai-indian-logistics-bilty-ocr-rate-privacy-nan-c`.

### [19] India's Axle Load Norms & GVW Limits *(Dir #32)*
- **Live Slug:** `india-axle-load-gvw-limits-heavy-freight` *(Draft plan wrote `understanding-india-axle-load-norms-gvw-limits`)*
- **Current State:** `pub=2026-08-10` | ~2,243 words | 14 headings | `faqs=4` | `relatedSlugs=5` | `exhibits=axleGvwExhibits`
- **Current Links:** `/free-tools/axle-load-gvw-calculator`, `/industries/steel-metals`, `/logistics`, `/logistics/industrial-freight`, `/network/tranzfort`, `/zaftys-tms`, 8 old blogs.
- **Keywords:** `India axle load norms 2026`, `MoRTH GVW limits S.O. 3467(E)`, `Section 194 overloading fines`, `weighbridge gross vehicle weight`
- **Target Queries:** *"Why net payload can look legal while one axle row is overloaded"*, *"Tandem vs tridem axle weight limits under Indian motor law"*, *"Preventing roadside offloading of steel and minerals"*
- **Required Updates:**
  - **Tools:** Keep `/free-tools/axle-load-gvw-calculator`; add `/free-tools/odc-permit-trailer-matcher`.
  - **Platform/AI/Pricing:** Add `/fleet` & `/pricing`.
  - **Peer Blogs:** Add `odc-trailer-selection-flatbed-semi-low-bed-low-bed-hydraulic-india` & `odc-route-survey-civil-work-power-shutdown-state-pwd-permits-india`.

### [20] Spot Market vs Dedicated Contract Fleets in India *(Dir #29)*
- **Live Slug:** `spot-market-vs-dedicated-fleet-india` *(Draft plan wrote `spot-market-vs-dedicated-contract-fleets-india`)*
- **Current State:** `pub=2026-08-13` | ~3,565 words | 16 headings | `faqs=9` | `relatedSlugs=8` | `exhibits=spotDedicatedExhibits`
- **Current Links:** `/industries/*`, `/logistics`, `/logistics/dedicated-fleet`, `/network/tranzfort`, `/zaftys-tms`, 7 old blogs. **Missing:** `/free-tools/*`, `/pricing`, `/logistics/contract-logistics`.
- **Keywords:** `spot freight vs dedicated fleet India`, `hybrid industrial logistics sourcing`, `dedicated truck fleet cost formula`, `spot market rate volatility`
- **Target Queries:** *"80/20 rule for contracting dedicated trucks and spot capacity"*, *"When does a dedicated fleet become cheaper than hiring spot brokers"*, *"Hedging against month-end transporter rate spikes"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/trip-profit-calculator` & `/free-tools/freight-rate-calculator`.
  - **Platform/AI/Pricing:** Add `/logistics/contract-logistics` & `/pricing`.
  - **Peer Blogs:** Add `freight-procurement-strategy-india-marketplace-managed-transport-dedicated-fleet` & `transporter-indent-management-otif-india-placement-sla-guide`.

### [21] Plant Detention & Turnaround Time (TAT) in India *(Dir #30)*
- **Live Slug:** `plant-detention-tat-yard-gate-india` *(Exact match)*
- **Current State:** `pub=2026-08-12` | ~3,205 words | 15 headings | `faqs=10` | `relatedSlugs=6` | `exhibits=plantTatExhibits`
- **Current Links:** `/industries/manufacturing`, `/logistics`, `/network/tranzfort`, `/zaftys-tms`, 6 old blogs. **Missing:** `/free-tools/*`, `/pricing`, `/logistics/contract-logistics`, `/nan-c`.
- **Keywords:** `plant detention turnaround time India`, `factory gate truck TAT guide`, `unloading detention charges per day`, `yard slot booking system`
- **Target Queries:** *"Standard free-time before truck detention applies in Indian plants"*, *"Calculating the financial cost of a 14-hour yard turnaround delay"*, *"SOP to eliminate factory gate queues and demurrage disputes"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/trip-profit-calculator` (*"Model Daily Truck Detention Loss on Operating Margins"*).
  - **Platform/AI/Pricing:** Add `/pricing`, `/logistics/contract-logistics`, & `/nan-c` (*"Offline Weighbridge Gate-In OCR"*).
  - **Peer Blogs:** Add `5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide` & `dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan`.

### [22] ePOD, FASTag, and e-Way Bill Compliance in India *(Dir #31)*
- **Live Slug:** `epod-fastag-eway-bill-billing-india` *(Draft plan wrote `epod-fastag-eway-bill-compliance-india`)*
- **Current State:** `pub=2026-08-11` | ~3,199 words | 17 headings | `faqs=11` | `relatedSlugs=8` | `exhibits=epodBillingExhibits`
- **Current Links:** `/logistics`, `/network/tranzfort`, `/zaftys-tms`, 8 old blogs. **Missing:** `/free-tools/*`, `/pricing`, `/nan-c`, new Dec 2026 blogs.
- **Keywords:** `ePOD FASTag e-way bill compliance`, `electronic proof of delivery software`, `3-way matching freight invoice`, `fast track freight settlement`
- **Target Queries:** *"How mobile camera ePOD reduces invoice approval from 45 days to 2 days"*, *"Validating physical delivery with FASTag toll crossing timestamps"*, *"Matching IRN e-invoice with signed consignment note"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/lr-bilty-generator` & `/free-tools/eway-bill-validity-calculator`.
  - **Platform/AI/Pricing:** Add `/pricing` & `/nan-c` (*"Offline POD & Bilty OCR Extraction"*).
  - **Peer Blogs:** Add `eway-bill-validity-extension-odc-20km-180-day-rule-india`, `lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3`, & `commercial-fastag-kyv-blacklist-ulip-sim-gps-truck-tracking-2026`.

### [23] Container Trucking in India *(Dir #27)*
- **Live Slug:** `container-trucking-logistics-india` *(Draft plan wrote `container-trucking-india-jnpt-mundra-backhaul`)*
- **Current State:** `pub=2026-08-17` | ~4,449 words | 20 headings | `faqs=13` | `relatedSlugs=4` | `exhibits=containerIndiaExhibits`
- **Current Links:** `/contact`, `/industries/container-transport`, `/network/tranzfort`, `/zaftys-tms`, 7 old blogs. **Missing:** `/free-tools/*`, `/fleet`, `/logistics/container-transportation`, `/pricing`.
- **Keywords:** `container trucking India`, `JNPT Mundra port trailer transport`, `TEU backhaul container logistics`, `dry container shortage inland depot`
- **Target Queries:** *"How port congestion at Nhava Sheva affects inland factory dispatch"*, *"Sourcing return loads for 40ft skeletal container trailers"*, *"Difference between shipping line container detention and trailer detention"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/32ft-container-load-calculator` & `/free-tools/trip-profit-calculator`.
  - **Platform/AI/Pricing:** Add `/fleet`, `/logistics/container-transportation`, & `/pricing`.
  - **Peer Blogs:** Add `32-feet-container-truck-dimensions-payload-sxl-mxl-guide` & `truck-trip-profit-breakeven-emi-empty-return-broker-commission-india`.

### [24] Industrial TMS Control Stack for India *(Dir #26)*
- **Live Slug:** `industrial-tms-control-stack-india` *(Exact match)*
- **Current State:** `pub=2026-08-22` | ~3,952 words | 23 headings | `faqs=18` | `relatedSlugs=6` | `exhibits=tmsControlStackExhibits`
- **Current Links:** `/contact`, `/logistics/industrial-freight`, `/network/tranzfort`, `/zaftys-tms`, 8 old blogs. **Missing:** `/free-tools/*`, `/pricing`, `/nan-c`, `/documents`, new Dec 2026 blogs.
- **Keywords:** `industrial TMS India`, `transport management control stack`, `gate weigh documents ePOD pay`, `weighbridge software integration`
- **Target Queries:** *"5-stage control stack for industrial truck dispatch in India"*, *"Why generic Western logistics software fails at Indian factory gates"*, *"How to link weighbridge gross tare readings to digital bilty"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/lr-bilty-generator` & `/free-tools/eway-bill-validity-calculator`.
  - **Platform/AI/Pricing:** Add `/pricing` (*"₹2,999/mo Flat · 5 Seats · A4/Thermal Print Studio"*), `/nan-c`, & `/documents`.
  - **Peer Blogs:** Add `dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan` & `tms-software-pricing-india-2026-3-year-tco-comparison`.

### [25] 5 Hidden Cost Leaks in Heavy Industrial Freight *(Dir #25)*
- **Live Slug:** `5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide` *(Draft plan wrote `5-hidden-cost-leaks-industrial-freight-3pl-tms`)*
- **Current State:** `pub=2026-08-31` | ~5,321 words | 23 headings | `faqs=15` | `relatedSlugs=8` | `exhibits=costLeaksExhibits`
- **Current Links:** `/contact`, `/industries/*`, `/logistics/*`, `/network/tranzfort`, `/pricing`, `/zaftys-tms`, 9 old blogs. **Missing:** `/free-tools/*`, `/nan-c`, new Dec 2026 blogs.
- **Keywords:** `cost leaks industrial freight`, `reduce plant logistics cost`, `weighbridge discrepancy loss`, `delayed ePOD working capital lockup`
- **Target Queries:** *"Top 5 hidden freight cost leaks in steel and cement plants"*, *"How uncalibrated weighbridges cause lakhs in monthly billing disputes"*, *"Shortage deduction recovery SOP for industrial shippers"*
- **Required Updates:**
  - **Tools:** Add `/free-tools/trip-profit-calculator` & `/free-tools/axle-load-gvw-calculator`.
  - **Platform/AI/Pricing:** Add `/nan-c` (*"Catch Weighbridge & Shortage Variances Locally"*).
  - **Peer Blogs:** Add `dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan` & `tms-software-pricing-india-2026-3-year-tco-comparison`.

### [26] Diesel Surcharge Clause for Indian Freight Contracts *(Dir #23)*
- **Live Slug:** `diesel-surcharge-freight-contract-india` *(Draft plan wrote `diesel-surcharge-clause-indian-freight-contracts`)*
- **Current State:** `pub=2026-10-08` | ~4,974 words | 13 headings | `faqs=13` | `relatedSlugs=8` | `exhibits=dieselClauseExhibits`
- **Current Links:** `/free-tools/diesel-escalation-calculator`, `/intelligence/freight-rates`, `/logistics/contract-logistics`, `/logistics/dedicated-fleet`, `/zaftys-tms`, 7 old blogs. **Missing:** `/pricing`, `/network/tranzfort`, new Dec 2026 blogs.
- **Keywords:** `diesel surcharge clause freight contract`, `fuel escalation formula transport India`, `negative diesel adjustment clause`, `AITWA diesel formula`
- **Target Queries:** *"How to write a fair diesel escalation clause in logistics contract"*, *"Base diesel price city selection IOCL PPAC"*, *"Why fixed freight rates collapse during diesel price spikes"*
- **Required Updates:**
  - **Tools:** Keep `/free-tools/diesel-escalation-calculator`; add `/free-tools/freight-rate-calculator`.
  - **Platform/AI/Pricing:** Add `/pricing` & `/network/tranzfort`.
  - **Peer Blogs:** Add `tds-on-freight-section-393-194c-10-truck-declaration-fy-2026-27` & `truck-trip-profit-breakeven-emi-empty-return-broker-commission-india`.

### [27] FASTag, Barrier-Free Tolling, and GNSS *(Dir #24)*
- **Live Slug:** `fastag-mlff-gnss-tolling-india-freight` *(Draft plan wrote `fastag-mlff-gnss-tolling-indian-freight`)*
- **Current State:** `pub=2026-10-08` | ~3,000 words | 7 headings | `faqs=8` | `relatedSlugs=5` | `exhibits=tollGnssExhibits`
- **Current Links:** `/free-tools/freight-rate-calculator`, `/logistics/contract-logistics`, `/pricing`, `/zaftys-tms`, 5 old blogs. **Missing:** `/network/tranzfort`, `/nan-c`, new Dec 2026 KYV/ULIP blog.
- **Keywords:** `GNSS tolling India freight`, `barrier free tolling MLFF NHAI`, `commercial FASTag satellite tracking`, `toll cost optimization logistics`
- **Target Queries:** *"How satellite GNSS tolling will charge commercial trucks in India"*, *"What happens to FASTag when GNSS on-board units become mandatory"*, *"Eliminating toll plaza idling with multi-lane free flow"*
- **Required Updates:**
  - **Tools:** Keep `/free-tools/freight-rate-calculator`; add `/free-tools/trip-profit-calculator`.
  - **Platform/AI/Pricing:** Add `/zaftys-tms/tracking`, `/zaftys-tms/apis`, & `/network/tranzfort`.
  - **Peer Blogs:** **High priority** — add `commercial-fastag-kyv-blacklist-ulip-sim-gps-truck-tracking-2026`.

---

## 4. Also Flagged in Part A (New 10 Dec 2026 Blogs, `[28]`–`[37]`)

During the audit, these gaps were also surfaced in the 10 new Dec 2026 blogs:
1. **`faqs: 0` on all 10 new blogs (`28`–`37`):** Adding 4–5 structured `faqs` to each in `blog-data.ts` will enable `FAQPage` JSON-LD rich results.
2. **Redirect Hop in `[34]`:** `truck-trip-profit-breakeven-emi-empty-return-broker-commission-india` links to `/logistics/corridors/pune-round-trip` → update to `/logistics/corridors/pune-nagpur-chandrapur`.
3. **`/nan-c` Link Coverage:** Only `[36]` currently links to `/nan-c`. Add `/nan-c` contextual links in `[31]` (handwritten LR OCR) and `[33]` (dual-ledger invoice/challan extraction).

---

## 5. Prioritized Execution Roadmap

| Phase | Scope | Target Files | Outcome |
| :--- | :--- | :--- | :--- |
| **Phase 1: Broken Links & Redirects (Immediate)** | Fix all 4 broken `/blog/*` links in `[13]`, `[15]`, `[16]`, `[17]` + the `/logistics/corridors/pune-round-trip` redirect hop in `[34]`. | `src/lib/blog-data.ts`, `src/lib/blog-post-trip-profit.ts` | Zero 404s or 301 hops inside blog content. |
| **Phase 2: Tool, Pricing, TranZfort & NAN-C Funnels** | Inject canonical `/free-tools/*`, `/pricing` (₹2,999/mo · ₹25,000/yr), `/network/tranzfort` (0% commission, 20 free loads/day), and `/nan-c` (offline local AI) CTAs into all 19 missing old blogs (`01`–`03`, `06`–`09`, `11`, `13`, `15`–`18`, `20`–`25`) + `[26]`/`[27]`. | `src/lib/blog-data.ts` & `src/lib/blog-post-*.ts` | Every blog routes cleanly to the 8 free tools + all 4 product pillars. |
| **Phase 3: Bidirectional Peer Interlinking** | Update body links & `relatedSlugs` across Articles `01`–`27` to link into the 10 new Dec 2026 pillar blogs (using exact live slugs). | `src/lib/blog-data.ts` & `src/lib/blog-post-*.ts` | Full 37-article topic cluster mesh (ODC, GST/TDS/LR, TMS/TCO/AI, Fleet/FASTag/Profit). |
| **Phase 4: `FAQPage` Schema Completion** | Add 4–6 targeted `faqs` (matching Target Queries above) to Articles `01`–`12` and `28`–`37` in `blog-data.ts`. | `src/lib/blog-data.ts` | 100% of 37 blogs emit `Article` + `BreadcrumbList` + `FAQPage` JSON-LD. |
