# Live Blog Audit, CTR Rescue Plan & 5-Hub Interlink Map (`docs/blog-audit-and-interlink-map.md`)

**Branch:** `SEO-content-improvement-dec-26`  
**Audit Date:** 5 Dec 2026  
**Live Inventory Audited:** All **27 live blog posts** in `src/lib/blog-data.ts` (`15 deep-research` + `12 basics`)  
**Companion Docs:** [`review-improvement.md`](./review-improvement.md) · [`keywords-bank.md`](./keywords-bank.md) · [`free-tools-spec.md`](./free-tools-spec.md) · [`zaftys-intelligence-methodology.md`](./zaftys-intelligence-methodology.md)

---

## 1. Executive Audit Findings (From Live `src/lib/blog-data.ts`)

1. **Meta Title & Description Hygiene Issues:**
   - **Overlong `seoTitle` (>60 chars — truncated by Google):**
     - `transit-damage-shortage-cargo-insurance-india-carrier-liability-guide` (`67 chars` + `200 char` description!)
     - `chemical-hazchem-transportation-india-peso-trem-tanker-safety` (`63 chars`)
     - `5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide` (`62 chars` + `176 char` description!)
     - `diesel-surcharge-freight-contract-india` (`61 chars`)
   - **Overlong `seoDescription` (>155 chars):** `transit-damage` (200), `5-hidden-cost-leaks` (176), `ftl-vs-ptl` (172), `odc-cargo` (162), `online-truck-load-marketplaces` (159), `chemical-hazchem` (159), `rail-rakes` (158), `freight-procurement` (156), `container-trucking` (156).
   - **Missing `| ZAFTYS` suffix** in `seoTitle` on 13 older posts (#1, #13–#24) — standardize so `SEO.tsx` never produces double suffixes or truncated titles.
2. **Snippet Poisoning & Low CTR on High-Impression Posts:**
   - Top-of-page hedging caveats (*"Workshop only"*, *"Hypothetical internals"*) and missing concrete numbers (`32×8×8 ft`, `7–18T`, `2026`, `Calculator`) keep CTR at `0.34%–1.04%` on Page-1 posts.
   - **Fix:** Add a **60-Second Quick Answer + Action Bar** directly below H1, keep statutory disclaimers strictly in the bottom *"About this guide"* footer (`zaftys-intelligence-methodology.md` stays intact!).
3. **Commercial Hub & Corridor Interlink Blind Spots:**
   - Live blog inbound links to Zone A hubs today: `/zaftys-tms` (`26`), `/network/tranzfort` (`19`), `/logistics` (`9`), `/logistics/dedicated-fleet` (`8`), `/logistics/contract-logistics` (`7`), `/logistics/industrial-freight` (`6`), `/industries/steel-metals` (`6`), `/industries/cement` (`4`), `/industries/manufacturing` (`3`), `/industries/chemicals` (`2`), `/fleet` (`2`), `/industries/container-transport` (`1`), `/industries/coal-mining` (`1`).
   - **ZERO blog links today** to:
     - `/logistics/corridors/*` (all 7 live Geo-SEO corridor pages have **0** inbound links from blogs!)
     - Upcoming Phase 2/3 Hubs: `/pricing`, `/documents`, `/nancy-ai`, `/use-cases/*`, and `/resources/*` (8 Free Tools).
4. **Orphan / Under-Linked Blog Posts (Need Inbound Links):**
   - `freight-procurement-strategy-india-marketplace-managed-transport-dedicated-fleet` — **0 inline inbound links** (`inRel: 2`, `inLink: 0`)
   - `32-feet-container-truck-dimensions-payload-sxl-mxl-guide` — **only 1 inline inbound link** (`inRel: 2`, `inLink: 1`) despite 2,065 GSC impressions!
   - `cement-plant-loading-windows` — **only 1 `relatedSlugs` inbound** (`inRel: 1`, `inLink: 5`)
   - `ftl-vs-ptl`, `transporter-indent-management`, `commercial-vehicle-verification`, `gst-on-gta-rcm` — only **2 inline inbound links** each.

---

## 2. Priority P0 CTR Rescue Plan (Top 9 High-Impression Pages)

**Rule:** Never change any live slug. Keep H1 natural and human-readable; put concrete dimensions, tonnage, formulas, and year in `seoTitle` (≤60 chars), `seoDescription` (≤155 chars), and the **60-Second Quick Answer Box**.

| # | Slug (Keep Unchanged) | New `seoTitle` (≤60 chars) | New `seoDescription` (≤155 chars) | Above-the-Fold Quick Answer + Visual Asset | Primary Tool & Hub CTA |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `32-feet-container-truck-dimensions-payload-sxl-mxl-guide` | `32 Ft Container Truck Dimensions & Capacity (SXL/MXL) \| ZAFTYS` *(trim: `32 Ft Container Dimensions & Capacity (SXL 8T/MXL 16T)` — 54c)* | `32ft container truck size (32×8×8 ft): SXL carries 7–9T, MXL 14–18T (~2,048 CFT / 58 CBM). Compare High Cube height, tare weight & free CFT calculator.` (152c) | **4-row table:** `SXL (7-9T)` vs `MXL (14-18T)` vs `HQ (9.5ft H)` + ground-to-roof height schematic (`32ft-sxl-vs-mxl-dimensions-diagram.webp`). | `/resources/32ft-container-load-calculator` + `/network/tranzfort` |
| 2 | `india-axle-load-gvw-limits-heavy-freight` | `India Axle Load Limits & GVW Chart (MoRTH 2026) \| ZAFTYS` (57c) | `MoRTH axle load & GVW chart (18.5T 6W to 55T 6-axle trailer), net payload after tare, 5% tolerance & Section 194 overload fines (₹20,000 + ₹2,000/T).` (150c) | **Quick GVW Chart Table** (6W–18W & trailers) + labeled axle schematic (`indian-truck-axle-load-chart.webp`). | `/resources/axle-load-gvw-calculator` + `/zaftys-tms` |
| 3 | `truck-freight-rates-india-cost-rate-benchmarking-guide` | `Truck Freight Rates per km India (2026 Cost Guide) \| ZAFTYS` (59c) | `Calculate Indian FTL truck freight rates per km & per ton (PTKM) from diesel, FASTag toll, EMI & empty return. Benchmark 14ft to 40ft trailer quotes.` (150c) | **Indicative ₹/km Cost-Build Summary Table** (14ft, 32ft SXL/MXL, 10W, 40ft) + direct Calculator jump button. | `/resources/freight-rate-calculator` + `/pricing` |
| 4 | `odc-cargo-india-morth-hydraulic-trailer-route-survey-permits` | `MoRTH ODC Guidelines India: Permits & Hydraulic \| ZAFTYS` (57c) | `MoRTH ODC circular (HT-1 to HT-13, 18T/axle row), ₹1,200–₹4,800/50 km fee bands, Rule 93 limits, 20 km/day e-Way Bill & route survey checklist.` (145c) | **ODC Screening Summary Card** + **NEW "ODC Route Survey & Partner Quote" Lead Form** (monetizes #1 traffic driver via verified TranZfort/partner supply without claiming own hydraulic fleet). | `/resources/eway-bill-validity-calculator` + ODC Partner Quote |
| 5 | `steel-coil-transport-basics` | `Steel Coil Flatbed Transport India: Axle & Safety \| ZAFTYS` (59c) | `Flatbed & side-wall trailer transport for HR/CR steel coils in India: cradle/saddle securing, eye-to-sky vs horizontal, axle limits & mill gate SOPs.` (149c) | **Coil Trailer Spec Card** + real/labeled flatbed coil saddle photos (`steel-coil-flatbed-cradle-loading.webp`, `alt="Flatbed trailer transporting HR steel coils with wooden saddle and lashing chains in India"`) to capture `fletbed coil transport` (322 impr / 0 clicks!). | `/industries/steel-metals` + `/fleet` |
| 6 | `5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide` | `Cut Industrial Freight Cost Leaks: Detention & POD \| ZAFTYS` (59c) | `Fix the 5 biggest freight cost leaks in India: plant detention, weighbridge variance, paper POD delays, spot surge & billing errors with TMS controls.` (151c) | **5-Leak Action Table** (Leak → Root Cause → TMS Control) + direct link to `/zaftys-tms` & `/pricing`. | `/zaftys-tms` + `/pricing` |
| 7 | `diesel-surcharge-freight-contract-india` | `Diesel Escalation & Negative Adjustment Formula \| ZAFTYS` (57c) | `Exact diesel escalation & freight negative adjustment formulas for Indian transport contracts (weightage & KMPL methods) with IOCL trigger & calculator.` (151c) | **Formula Box** (Escalation + Negative Adjustment) + 1-click jump to Diesel Escalation Calculator. | `/resources/diesel-escalation-calculator` + `/zaftys-tms` |
| 8 | `gst-on-gta-rcm-forward-charge-consignment-note-rules-guide` | `GTA GST 2026: 5% RCM vs 18% Forward Charge Rules \| ZAFTYS` (58c) | `Complete GTA GST guide for India: 5% RCM vs 18% FCM with ITC, HSN 996511, mandatory consignment note (LR/Bilty) fields & Annexure V rules.` (140c) | **3-Row GST Decision Table** (`5% RCM` / `5% FCM` / `18% FCM`) + Print Studio LR upsell. | `/resources/gta-gst-rcm-calculator` + `/documents` |
| 9 | `fastag-mlff-gnss-tolling-india-freight` | `FASTag, MLFF Barrier-Free & GNSS Tolling India \| ZAFTYS` (56c) | `2026 India highway tolling status for fleets: FASTag rules, barrier-free MLFF plazas, GNSS rollout reality & how to track toll deductions in TMS.` (145c) | **Tolling Status Table** (`FASTag: Live` · `MLFF: Named Plazas` · `GNSS: Not National Billing`) + FASTag Sync TMS link. | `/zaftys-tms` + `/pricing` |

### Additional Meta Length Cleanup (Phase 1 Hygiene — Remaining Overlong Posts)
- `transit-damage-shortage-cargo-insurance-india-carrier-liability-guide`: Trim `seoTitle` from 67 → ≤58 chars (`Transit Damage & Shortage Claims India: Rule 12 | ZAFTYS`) and `seoDescription` from 200 → ≤155 chars.
- `chemical-hazchem-transportation-india-peso-trem-tanker-safety`: Trim `seoTitle` from 63 → ≤58 chars (`Chemical Tanker Rules India: PESO & TREM Card | ZAFTYS`) and `seoDescription` from 159 → ≤155 chars.
- `ftl-vs-ptl-freight-services-india-cost-break-even-guide`: Trim `seoDescription` from 172 → ≤155 chars.
- `online-truck-load-marketplaces-india-freight-apps-guide`: Trim `seoDescription` from 159 → ≤155 chars.
- `rail-rakes-vs-road-ftl-india-dedicated-freight-corridor`: Trim `seoDescription` from 158 → ≤155 chars.
- `freight-procurement-strategy-india-marketplace-managed-transport-dedicated-fleet`: Add `| ZAFTYS` (trim to ≤58 chars) and trim `seoDescription` from 156 → ≤155 chars.
- `container-trucking-logistics-india`: Trim `seoDescription` from 156 → ≤155 chars.

---

## 3. Master 5-Hub, Free Tool & Corridor Interlink Matrix (All 27 Live Posts)

**Interlinking Rules (Mandatory for Every Blog Post):**
1. **1 Primary Commercial Hub** (from the 5 SaaS/Network Hubs OR Freight Desk Industry/Logistics Hub).
2. **1 Secondary Adjacent Hub** (e.g., `/pricing`, `/documents`, `/nancy-ai`, or `/network/tranzfort`).
3. **1 Matching Free Tool (`/resources/*`)** once shipped in Phase 3/4.
4. **1 Live Corridor Page (`/logistics/corridors/*`)** wherever the post discusses industrial lanes, ports, steel, cement, or containers.
5. **3–4 Sibling `relatedSlugs`** (prioritizing under-linked posts like `freight-procurement-strategy...`, `32-feet-container...`, and `cement-plant-loading-windows`).

| # | Live Blog Slug | Primary Hub (Zone A) | Secondary Hub (Zone A) | Matching Free Tool (Zone B) | Corridor / Industry Link |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `freight-procurement-strategy-india-marketplace-managed-transport-dedicated-fleet` | `/zaftys-tms` | `/pricing` | `/resources/freight-rate-calculator` | `/logistics/contract-logistics` |
| 02 | `transporter-indent-management-otif-india-placement-sla-guide` | `/zaftys-tms` | `/network/tranzfort` | `/resources/trip-profit-calculator` | `/use-cases/multi-branch-dispatch` |
| 03 | `commercial-vehicle-verification-india-bogus-trucks-fraud-prevention` | `/zaftys-tms` | `/pricing` *(VAHAN add-on)* | `/resources/lr-bilty-generator` | `/network/tranzfort` |
| 04 | `32-feet-container-truck-dimensions-payload-sxl-mxl-guide` | `/network/tranzfort` | `/fleet` | `/resources/32ft-container-load-calculator` | `/logistics/corridors/pune-nagpur-chandrapur` |
| 05 | `gst-on-gta-rcm-forward-charge-consignment-note-rules-guide` | `/documents` | `/pricing` | `/resources/gta-gst-rcm-calculator` | `/resources/lr-bilty-generator` |
| 06 | `online-truck-load-marketplaces-india-freight-apps-guide` | `/network/tranzfort` | `/zaftys-tms` | `/resources/trip-profit-calculator` | `/use-cases/brokerage-overflow-network` |
| 07 | `ftl-vs-ptl-freight-services-india-cost-break-even-guide` | `/logistics/dedicated-fleet` | `/network/tranzfort` | `/resources/32ft-container-load-calculator` | `/logistics/corridors/south-india-hyderabad-bengaluru-chennai` |
| 08 | `transit-damage-shortage-cargo-insurance-india-carrier-liability-guide` | `/documents` | `/logistics/contract-logistics` | `/resources/lr-bilty-generator` | `/industries/steel-metals` |
| 09 | `rail-rakes-vs-road-ftl-india-dedicated-freight-corridor` | `/logistics/industrial-freight` | `/industries/steel-metals` | `/resources/freight-rate-calculator` | `/logistics/corridors/mumbai-kolkata-raipur` |
| 10 | `odc-cargo-india-morth-hydraulic-trailer-route-survey-permits` | `/logistics/dedicated-fleet` | `/network/tranzfort` *(ODC lead)* | `/resources/eway-bill-validity-calculator` | `/logistics/corridors/surat-hazira-nagpur-chandrapur` |
| 11 | `chemical-hazchem-transportation-india-peso-trem-tanker-safety` | `/industries/chemicals` | `/zaftys-tms` | `/resources/eway-bill-validity-calculator` | `/logistics/corridors/haldia-surat-mumbai` |
| 12 | `truck-freight-rates-india-cost-rate-benchmarking-guide` | `/pricing` | `/logistics/contract-logistics` | `/resources/freight-rate-calculator` | `/logistics/corridors/pune-nagpur-chandrapur` |
| 13 | `tms-for-heavy-haul` | `/zaftys-tms` | `/nancy-ai` | `/resources/lr-bilty-generator` | `/use-cases/sme-transporters` |
| 14 | `steel-coil-transport-basics` | `/industries/steel-metals` | `/fleet` | `/resources/axle-load-gvw-calculator` | `/logistics/corridors/surat-hazira-nagpur-chandrapur` |
| 15 | `cement-plant-loading-windows` | `/industries/cement` | `/zaftys-tms` | `/resources/trip-profit-calculator` | `/logistics/corridors/pune-nagpur-chandrapur` |
| 16 | `planning-industrial-shipments` | `/logistics/industrial-freight` | `/fleet` | `/resources/32ft-container-load-calculator` | `/logistics/corridors` |
| 17 | `reduce-empty-return-trips` | `/network/tranzfort` | `/zaftys-tms` | `/resources/trip-profit-calculator` | `/logistics/corridors/pune-nagpur-chandrapur` |
| 18 | `tms-evaluation-guide-indian-manufacturers` | `/zaftys-tms` | `/pricing` + `/nancy-ai` | `/resources/lr-bilty-generator` | `/use-cases/multi-branch-dispatch` |
| 19 | `india-axle-load-gvw-limits-heavy-freight` | `/zaftys-tms` | `/industries/steel-metals` | `/resources/axle-load-gvw-calculator` | `/industries/coal-mining` |
| 20 | `spot-market-vs-dedicated-fleet-india` | `/logistics/dedicated-fleet` | `/network/tranzfort` | `/resources/freight-rate-calculator` | `/logistics/corridors/mumbai-kolkata-raipur` |
| 21 | `plant-detention-tat-yard-gate-india` | `/industries/manufacturing` | `/zaftys-tms` | `/resources/trip-profit-calculator` | `/industries/cement` |
| 22 | `epod-fastag-eway-bill-billing-india` | `/documents` | `/nancy-ai` *(POD OCR)* | `/resources/eway-bill-validity-calculator` | `/use-cases/bilty-billing-operations` |
| 23 | `container-trucking-logistics-india` | `/industries/container-transport` | `/logistics/container-transportation` | `/resources/32ft-container-load-calculator` | `/logistics/corridors/jnpt-nhava-sheva-container` + `mundra-port-exim` |
| 24 | `industrial-tms-control-stack-india` | `/zaftys-tms` | `/documents` + `/nancy-ai` | `/resources/lr-bilty-generator` | `/pricing` |
| 25 | `5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide` | `/zaftys-tms` | `/pricing` | `/resources/trip-profit-calculator` | `/industries/coal-mining` |
| 26 | `diesel-surcharge-freight-contract-india` | `/logistics/contract-logistics` | `/zaftys-tms` | `/resources/diesel-escalation-calculator` | `/pricing` |
| 27 | `fastag-mlff-gnss-tolling-india-freight` | `/zaftys-tms` | `/pricing` *(FASTag add-on)* | `/resources/freight-rate-calculator` | `/logistics/corridors` |

---

## 4. Orphan & Under-Linked Post Fix Queue

Add contextual inline links + `relatedSlugs` pointers in Phase 1/3:
1. **`freight-procurement-strategy-india-marketplace-managed-transport-dedicated-fleet`** (`inLink: 0`): Link into it from `spot-market-vs-dedicated-fleet-india`, `online-truck-load-marketplaces-india-freight-apps-guide`, `transporter-indent-management-otif-india-placement-sla-guide`, and `5-hidden-cost-leaks...`.
2. **`32-feet-container-truck-dimensions-payload-sxl-mxl-guide`** (`inLink: 1`): Link into it from `planning-industrial-shipments`, `container-trucking-logistics-india`, `ftl-vs-ptl...`, `truck-freight-rates...`, and `india-axle-load-gvw-limits...`.
3. **`cement-plant-loading-windows`** (`inRel: 1`): Add to `relatedSlugs` of `plant-detention-tat-yard-gate-india`, `india-axle-load-gvw-limits-heavy-freight`, and `spot-market-vs-dedicated-fleet-india`.
4. **`/logistics/corridors/*` (7 live leaves, 0 blog links):** Wire at least 2–3 contextual blog links into every corridor leaf per the table in Section 3 above.

---

## 5. Required Visual & Diagram Assets (Capture Google Images & Visual SERP Clicks)

| Asset Filename (`public/images/blog/...`) | Target Page(s) | Exact `alt` Text Pattern |
| :--- | :--- | :--- |
| `steel-coil-flatbed-cradle-loading.webp` | `steel-coil-transport-basics`, `/industries/steel-metals` | `Flatbed trailer transporting HR steel coils on wooden cradle saddles with lashing chains in India` |
| `32ft-sxl-vs-mxl-dimensions-diagram.webp` | `32-feet-container...`, `/resources/32ft-container-load-calculator` | `32 feet SXL vs MXL container truck internal dimensions 32x8x8 ft and ground-to-roof height schematic` |
| `indian-truck-axle-load-chart.webp` | `india-axle-load...`, `/resources/axle-load-gvw-calculator` | `India MoRTH truck axle load and GVW weight limit chart for 6-wheeler to 18-wheeler rigid and trailer trucks` |
| `diesel-escalation-formula-card.webp` | `diesel-surcharge...`, `/resources/diesel-escalation-calculator` | `Indian transport contract diesel price escalation and freight negative adjustment formula diagram` |
| `gta-gst-rcm-vs-fcm-flowchart.webp` | `gst-on-gta-rcm...`, `/resources/gta-gst-rcm-calculator` | `GTA GST decision chart comparing 5 percent RCM and 18 percent forward charge with ITC in India` |
