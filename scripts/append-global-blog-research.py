# Append deep-research addenda to the 10 global blog MD briefs.
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "docs" / "blogs"
MARKER = "## Deep Research Addendum (2026-12-09)"

ADDENDA: dict[str, str] = {}

ADDENDA["global-chargeable-weight-vs-actual-weight-air-courier-lcl-formulas.md"] = """
---

## Deep Research Addendum (2026-12-09) — Citations, Traffic Strategy & Expansion Notes

> **Objective:** Rank for US/EU/APAC queries on DIM / chargeable weight and convert to `/tools/cbm-dim-weight-calculator` (+ packing-list and LCL/FCL tools).
> **Status:** Draft body exists; this addendum locks authenticated facts, corrections, and deep-research expansion.

### A. Verified Facts (primary / carrier URLs)

| Claim in draft | Verdict | Source |
| :--- | :--- | :--- |
| Air volumetric weight ≈ `(L×W×H cm) ÷ 6,000` | **Confirmed** — IATA Resolution 502 low-density cargo basis (`6,000 cm³ = 1 kg`; `166 in³ = 1 lb`) | [ACCC filing quoting IATA Res. 502](https://www.accc.gov.au/system/files/public-registers/documents/D04%2B42224.pdf); [Maersk chargeable weight](https://www.maersk.com/logistics-explained/transportation-and-freight/2025/03/10/air-cargo-chargeable-weight) |
| Express courier divisor `÷ 5,000` / `÷ 139` | **Confirmed** for DHL (5000/139) and FedEx / UPS Daily Rates (139) | [DHL volumetric weight](https://www.dhl.com/discover/en-us/ship-with-dhl/services/get-a-rate-quote-and-transit-time); [FedEx dim weight](https://www.fedex.com/en-us/shipping/packaging/what-is-dimensional-weight.html); [UPS dimensions & weight](https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight) |
| UPS Retail Rates use divisor **166** (not 139) | **Add this nuance** — draft currently oversimplifies “UPS = 139” | [UPS support](https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight) |
| FedEx International Deferred Freight may use **166** | **Add as exception** | [FedEx Service Guide 2026](https://www.fedex.com/content/dam/fedex/us-united-states/services/Service_Guide_2026.pdf) |
| Chargeable weight = max(actual, volumetric) | **Confirmed** | Same carrier sources |
| Ocean LCL W/M ≈ 1 CBM = 1,000 kg | **Industry convention** (carrier/tariff practice) — do not call it a statute | Forwarder / consolidator practice |

### B. Corrections to bake into live post

1. Do **not** cite “366 in³/lb” as the imperial air equivalent of 6,000 — correct pairing is **6,000 cm³/kg ↔ 166 in³/lb** (IATA Res. 502).
2. Explicitly label **UPS Daily Rates = 139** vs **UPS Retail = 166**.
3. Mark all worked `$` rate examples as **illustrative**, not live market rates.
4. EU road `1 CBM = 333 kg` / LDM rules vary by network — cite as common groupage practice, not universal law.

### C. International SEO / traffic brief

- **Primary intents:** `chargeable weight vs actual weight`, `dimensional weight calculator air freight`, `air freight volumetric weight 6000`, `DHL volumetric weight 5000`, `how to calculate CBM for shipping`.
- **Geo angles:** US parcel (139), EU air export, India→EU/US LCL W/M, APAC e-commerce.
- **Snippet bait:** divisor table + one worked multi-box example + FAQ “why 5000 vs 6000”.
- **Tool conversion:** every example ends with [/tools/cbm-dim-weight-calculator](/tools/cbm-dim-weight-calculator); secondary packing list + LCL/FCL landed cost.

### D. Deep-research chapter expansion

1. Mode divisor matrix with citations
2. Why divisors differ (aircraft vs sortation vs ocean)
3. Worked multi-box air vs courier vs LCL
4. Pallet / ULD height traps
5. Per-piece vs aggregate rounding
6. Break-weight / pivot-weight air tariffs
7. Pre-dispatch checklist → tools
8. Invoice audit & dispute pack
9. FAQs + About-this-guide source list

### E. Authoritative references (for post `references[]`)

1. https://www.accc.gov.au/system/files/public-registers/documents/D04%2B42224.pdf — IATA Resolution 502 volumetric ratio
2. https://www.maersk.com/logistics-explained/transportation-and-freight/2025/03/10/air-cargo-chargeable-weight — Maersk chargeable weight
3. https://www.fedex.com/en-us/shipping/packaging/what-is-dimensional-weight.html — FedEx dim weight
4. https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight — UPS DIM divisors
5. https://www.dhl.com/discover/en-us/ship-with-dhl/services/get-a-rate-quote-and-transit-time — DHL volumetric weight
6. https://www.iata.org/contentassets/e9cb5a72b88f4f68a5cfc572a50b60c9/cah801-en-final.pdf — IATA Cargo Agent’s Handbook (chargeable weight fields)
"""

ADDENDA["global-incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide.md"] = """
---

## Deep Research Addendum (2026-12-09) — Citations, Traffic Strategy & Expansion Notes

> **Objective:** Capture US/EU/UK/IN importer queries on FOB vs CIF vs DAP vs DDP → `/tools/landed-cost-lcl-fcl-calculator` + commercial invoice generator.

### A. Verified Facts

| Claim | Verdict | Source |
| :--- | :--- | :--- |
| FOB risk transfers when goods are **on board** at named port of shipment | **Confirmed** | [ICC Incoterms overview — FOB](https://library.iccwbo.org/clp/clp-incoterms.htm?AGENT=ICC_HQ) |
| CIF: seller pays freight + **minimum** insurance; risk still transfers **on board at origin** | **Confirmed** | Same; [ICC Incoterms 2020 checklist](https://library.iccwbo.org/content/clp/Others/incoterms_2020_checklist_2024-update.pdf) |
| CIF minimum = Institute Cargo Clauses **(C)**; CIP upgraded to Clauses **(A)** in 2020 | **Confirmed** | [ICC 2020 vs 2010 insurance split](https://library.iccwbo.org/clp/clp-incoterms-2020vs2010.htm) |
| DAP: ready for unloading at named place; **buyer** clears import | **Confirmed** | ICC DAP definition |
| DDP: seller clears import and pays duties | **Confirmed** | ICC DDP definition |
| Containerized multimodal → prefer FCA/CPT/CIP over FOB/CIF | **Confirmed ICC guidance** | ICC 2020 checklist |

### B. Corrections

1. Worked Rotterdam cost table is **illustrative pedagogy** — label every cell “example”.
2. Rephrase anecdotal “80%+ of POs still say FOB” as commercial shorthand vs ICC preference for FCA on containers.
3. Always require `RULE + named place + Incoterms® 2020` on invoices/contracts.

### C. SEO / tool conversion

- Primaries: `FOB vs CIF vs DAP vs DDP`, `Incoterms 2020 risk transfer`, `who pays duty under DAP vs DDP`, `why CIF is risky for buyers`.
- Snippet: cost/risk matrix + one-sentence CIF trap.
- Tools: landed-cost calculator; commercial invoice for compliant Incoterm string.

### D. Authoritative references

1. https://library.iccwbo.org/clp/clp-incoterms.htm?AGENT=ICC_HQ — ICC Incoterms definitions
2. https://library.iccwbo.org/content/clp/Others/incoterms_2020_checklist_2024-update.pdf — ICC checklist/flowcharts
3. https://library.iccwbo.org/clp/clp-incoterms-2020vs2010.htm — CIF Clause C / CIP Clause A
4. https://2go.iccwbo.org/explore-our-products/ebooks/incoterms/icc-guide-to-incoterms-2020.html — ICC Guide to Incoterms 2020
"""

ADDENDA["global-nmfc-freight-class-density-chart-ltl-reclassification-guide.md"] = """
---

## Deep Research Addendum (2026-12-09) — Citations, Traffic Strategy & Expansion Notes

> **Objective:** Own US LTL NMFC / density / reclass SERPs → `/tools/freight-class-density-calculator`.

### A. Verified Facts

| Claim | Verdict | Source |
| :--- | :--- | :--- |
| NMFC Docket **2025-1** adopted standard **13-sub** density scale | **Confirmed**; effective **19 Jul 2025** | [Disposition Bulletin 1371 PDF](https://nmfta.org/wp-content/media/2025/03/Disposition-Bulletin-1371-1.pdf); [NMFTA implementation news](https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/) |
| Density breaks Sub1 `<1→400` … Sub13 `≥50→50` | **Confirmed exact table** | Same bulletin; [Decoding Density](https://nmfta.org/news/decoding-density-the-freight-factor-you-cant-afford-to-overlook/); [FAQ 13-sub](https://help.nmfta.org/hc/en-us/articles/38932132157979-NMFC-Changes-FAQ-Can-you-share-with-us-the-density-and-class-breaks-for-the-new-13-sub-structure) |
| Handling / stowability / liability still override pure density | **Confirmed** | [NMFTA Classification FAQs](https://help.nmfta.org/hc/en-us/articles/32790591446427-NMFC-Classification-FAQs) |
| Shipper must contest motor-carrier bill within **180 days** | **Confirmed** | [49 U.S.C. § 13710](https://uscode.house.gov/us/usc/119-149/t49/s13710/); [49 CFR Part 378](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-378) |
| `$150–$400` W&I / overhang dollar examples | **Illustrative carrier practice** — not NMFTA-mandated | Carrier rules tariffs (vary) |

### B. Corrections

1. Keep the 13-tier chart — it matches NMFTA.
2. Non-stackable “96-inch” treatment = **carrier tariff practice**, not an NMFTA statute.
3. Mention ClassIT+ as official lookup; our calculator is density→class education + lead gen.

### C. SEO / tool conversion

- Primaries: `NMFC freight class density chart 2026`, `how to calculate freight class PCF`, `NMFC Docket 2025-1`, `LTL reclassification fee`.
- Mid-CTA after overhang example → freight-class calculator.

### D. Authoritative references

1. https://nmfta.org/wp-content/media/2025/03/Disposition-Bulletin-1371-1.pdf
2. https://nmfta.org/news/decoding-density-the-freight-factor-you-cant-afford-to-overlook/
3. https://help.nmfta.org/hc/en-us/articles/38932132157979-NMFC-Changes-FAQ-Can-you-share-with-us-the-density-and-class-breaks-for-the-new-13-sub-structure
4. https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/
5. https://uscode.house.gov/us/usc/119-149/t49/s13710/
6. https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-378
"""

ADDENDA["global-shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide.md"] = """
---

## Deep Research Addendum (2026-12-09) — Citations, Traffic Strategy & Expansion Notes

> **Objective:** Rank for global equipment queries (`20ft vs 40ft HC`, `how many pallets in 40ft`) → `/tools/container-pallet-load-calculator`.

### A. Verified Facts

| Claim | Verdict | Source |
| :--- | :--- | :--- |
| Series 1 containers classified by external dims / ratings in **ISO 668:2020** | **Confirmed** | [ISO 668:2020](https://www.iso.org/standard/76912.html) |
| Typical usable internals ~20ft `5.90×2.35×2.39 m` / 40HC `12.03×2.35×2.69 m` | **Confirmed as typical carrier specs** (not single universal number) | [Hapag-Lloyd Container Specification PDF](https://www.hapag-lloyd.com/content/dam/website/downloads/press_and_media/publications/15211_Container_Specification_engl_Gesamt_web.pdf) |
| Door opening is **lower** than internal height | **Confirmed** — critical loading trap | Hapag-Lloyd / ISO door-opening mins |
| SOLAS VGM Method 1 = weigh packed container; Method 2 = weigh contents + tare | **Confirmed** | [IMO MSC.1/Circ.1475](https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/MSC.1%20Circ.1475.pdf); [IMO VGM page](https://www.imo.org/en/ourwork/safety/pages/verification-of-the-gross-mass.aspx) |
| US road payload often below CSC plate payload | **Keep as planning caveat**; cite Federal Bridge Formula / state overweight practice when expanding | US DOT bridge formula materials (expand live post) |

### B. Corrections

1. Label all L×W×H and payload figures as **typical / manufacturer-dependent**; tell readers to read the CSC plate on the actual box.
2. Distinguish **ISO minimums** vs **carrier published nominals**.
3. 53ft dry van is **North American domestic equipment**, not an ISO ocean box — keep that boundary crystal clear for international readers.

### C. SEO / tool conversion

- Primaries: `20ft vs 40ft vs 40ft high cube dimensions`, `how many pallets fit in a 40ft container`, `53ft dry van internal dimensions`, `shipping container max payload`.
- Tool: container & pallet load calculator after every fit example; packing list for VGM Method 2 documentation.

### D. Authoritative references

1. https://www.iso.org/standard/76912.html — ISO 668:2020
2. https://www.hapag-lloyd.com/content/dam/website/downloads/press_and_media/publications/15211_Container_Specification_engl_Gesamt_web.pdf — carrier container specs
3. https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/MSC.1%20Circ.1475.pdf — SOLAS VGM guidelines
4. https://www.imo.org/en/ourwork/safety/pages/verification-of-the-gross-mass.aspx — IMO VGM overview
"""

ADDENDA["global-demurrage-vs-detention-vs-per-diem-free-time-dispute-guide.md"] = """
---

## Deep Research Addendum (2026-12-09) — Citations, Traffic Strategy & Expansion Notes

> **Objective:** Capture US/EU importer disputes on demurrage/detention/per diem → educate + push landed-cost tool and related ocean blogs.

### A. Verified Facts

| Claim | Verdict | Source |
| :--- | :--- | :--- |
| US FMC demurrage/detention invoice must include free-time start/end, rates, contacts, etc. | **Confirmed** | [46 CFR Part 541](https://www.ecfr.gov/current/title-46/chapter-IV/subchapter-B/part-541); [Federal Register final rule](https://www.federalregister.gov/documents/2024/02/26/2024-02926/demurrage-and-detention-billing-requirements) |
| Invoice must be issued within **30 calendar days** of last charge date or billed party need not pay | **Confirmed** | [46 CFR 541.7](https://www.ecfr.gov/current/title-46/section-541.7) |
| Missing required invoice fields eliminates payment obligation | **Confirmed** | [46 CFR 541.5](https://www.ecfr.gov/current/title-46/chapter-IV/subchapter-B/part-541) |
| FMC does **not** set a universal free-time day count | **Confirmed** — free time is carrier/terminal/contract specific | Federal Register response on free-time definitions |
| “Demurrage = inside terminal; detention/per diem = outside with carrier equipment” | **Industry-standard framing**; always define per tariff because some lines use “per diem” for both | Carrier tariffs + FMC Part 541 definitions (“demurrage or detention” including per diem) |

### B. Corrections

1. Typical “4–5 dry / 2–3 reefer free days” = **market norms**, not FMC law — label as typical.
2. Separate **terminal storage** (terminal operator) from **carrier demurrage** when expanding chapters.
3. Dispute checklist should map 1:1 to 46 CFR 541.6 required fields.

### C. SEO / tool conversion

- Primaries: `demurrage vs detention vs per diem`, `how to dispute demurrage charges`, `FMC detention demurrage billing rule`, `container free time`.
- Soft CTA: landed-cost calculator (model free-time burn into import economics); link surcharges + commercial invoice blogs.

### D. Authoritative references

1. https://www.ecfr.gov/current/title-46/chapter-IV/subchapter-B/part-541 — 46 CFR Part 541
2. https://www.ecfr.gov/current/title-46/section-541.7 — 30-day issuance rule
3. https://www.federalregister.gov/documents/2024/02/26/2024-02926/demurrage-and-detention-billing-requirements — Final rule preamble
4. https://www.fmc.gov/articles/fmc-publishes-final-rule-on-detention-and-demurrage-billing-practices/ — FMC announcement
"""

ADDENDA["global-commercial-invoice-packing-list-customs-hold-mistakes-guide.md"] = """
---

## Deep Research Addendum (2026-12-09) — Citations, Traffic Strategy & Expansion Notes

> **Objective:** Rank for exporters/importers searching invoice/packing-list errors → `/tools/commercial-invoice-generator` + `/tools/packing-list-generator`.

### A. Verified Facts

| Claim | Verdict | Source |
| :--- | :--- | :--- |
| US commercial invoice must include parties, detailed description, quantities, prices, currency, charges, origin, assists, package marks | **Confirmed** | [19 CFR 141.86](https://www.ecfr.gov/current/title-19/chapter-I/part-141/subpart-F/section-141.86) |
| Commercial invoice generally required at entry summary | **Confirmed** | [19 CFR 141.83](https://www.ecfr.gov/current/title-19/chapter-I/part-141/subpart-F) |
| Packing list required “where appropriate” as entry documentation | **Confirmed** | [19 CFR 142.3](https://www.ecfr.gov/current/title-19/chapter-I/part-142) |
| Invoice should effectively contain packing-list detail (contents of each package) | **Confirmed guidance** | [CBP Importing into the United States PDF](https://www.cbp.gov/sites/default/files/documents/Importing%20into%20the%20U.S.pdf) |
| “70% of holds from vague descriptions…” | **Editorial estimate** — rephrase as “common automated-risk triggers” unless we cite a study | Keep as operational claim, not statistic, until sourced |

### B. Corrections

1. Replace unsourced “70%+” with qualitative “most common triggers” or find a broker/CBP study later.
2. HS/HTS digit-length guidance differs by regime (US HTS often 10 digits for entry; EU TARIC longer) — spell out by jurisdiction.
3. Tie Incoterms named-place rule to ICC + show invoice field in our generator CTA.

### C. SEO / tool conversion

- Primaries: `commercial invoice packing list mistakes`, `commercial invoice requirements CBP`, `packing list vs commercial invoice`, `free commercial invoice generator`.
- Dual CTA band: invoice generator ↔ packing-list generator 1-click handoff.

### D. Authoritative references

1. https://www.ecfr.gov/current/title-19/chapter-I/part-141/subpart-F/section-141.86 — Contents of invoices
2. https://www.ecfr.gov/current/title-19/chapter-I/part-141/subpart-F — Invoice types
3. https://www.ecfr.gov/current/title-19/chapter-I/part-142 — Entry documentation (packing list)
4. https://www.cbp.gov/sites/default/files/documents/Importing%20into%20the%20U.S.pdf — CBP importer guide
5. https://library.iccwbo.org/clp/clp-incoterms.htm?AGENT=ICC_HQ — Incoterms named-place discipline on invoices
"""

ADDENDA["global-eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit.md"] = """
---

## Deep Research Addendum (2026-12-09) — Citations, Traffic Strategy & Expansion Notes

> **Objective:** Rank for EUR vs GMA vs ISO pallet queries → `/tools/container-pallet-load-calculator`.

### A. Verified Facts

| Claim | Verdict | Source |
| :--- | :--- | :--- |
| EPAL Euro pallet (EPAL 1) = **1200 × 800 × 144 mm**, ~25 kg, SWL 1,500 kg | **Confirmed** (EPAL datasheet lists 800 mm × 1,200 mm × 144 mm — same footprint) | [EPAL Euro pallet page](https://www.epal-pallets.org/eu-en/load-carriers/epal-euro-pallet); [EPAL datasheet PDF](https://www.epal-pallets.org/fileadmin/user_upload/ntg_package/images/Produktdownloads/Produktdatenbla__tter/GB/230309_EPAL_Produktdatenblatt_GB.pdf) |
| New EPAL pallets HT-treated to **ISPM 15** since 1 Jan 2010; MB prohibited for EPAL | **Confirmed** | EPAL ISPM 15 notes on same pages |
| ISPM 15 requires approved treatment + permanent mark for wood packaging in international trade | **Confirmed** | [IPPC ISPM 15 (2018)](https://www.ippc.int/static/media/files/publication/en/2019/02/ISPM_15_2018_En_WoodPackaging_Post-CPM13_Rev_Annex1and2_Fixed_2019-02-01.pdf); [CBP WPM](https://www.cbp.gov/border-security/protecting-agriculture/wpm) |
| US grocery / GMA footprint **48 × 40 in** is a dominant ANSI MH1 size | **Confirmed** | [ANSI MH1-2016 preview](https://webstore.ansi.org/preview-pages/MHIA/preview_ANSI+MH1-2016.pdf) |
| Stacked laden EPAL max 5,500 kg on bottom pallet (solid even surface) | **Confirmed EPAL spec** | EPAL datasheet |

### B. Corrections

1. Always show both conventions: **1200×800 mm** (trade) and EPAL’s 800×1200 labeling order.
2. “ISO pallet 1200×1000 / 1100×1100” — treat as regional common sizes; cite ISO 6780 family when expanding.
3. Container fit counts depend on loading pattern (straight vs pinwheel) — keep ranges, not fake precision.

### C. SEO / tool conversion

- Primaries: `EUR EPAL vs GMA 48x40`, `how many EUR pallets in 40ft container`, `ISPM 15 pallet requirements`, `pallet dimensions for shipping`.
- Tool: container-pallet calculator after every fit table.

### D. Authoritative references

1. https://www.epal-pallets.org/eu-en/load-carriers/epal-euro-pallet
2. https://www.epal-pallets.org/fileadmin/user_upload/ntg_package/images/Produktdownloads/Produktdatenbla__tter/GB/230309_EPAL_Produktdatenblatt_GB.pdf
3. https://www.ippc.int/static/media/files/publication/en/2019/02/ISPM_15_2018_En_WoodPackaging_Post-CPM13_Rev_Annex1and2_Fixed_2019-02-01.pdf
4. https://www.cbp.gov/border-security/protecting-agriculture/wpm
5. https://webstore.ansi.org/preview-pages/MHIA/preview_ANSI+MH1-2016.pdf — ANSI MH1 pallet sizes
"""

ADDENDA["global-lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide.md"] = """
---

## Deep Research Addendum (2026-12-09) — Citations, Traffic Strategy & Expansion Notes

> **Objective:** Capture `LCL vs FCL break-even` / destination fee queries → `/tools/landed-cost-lcl-fcl-calculator`.

### A. Research stance (authenticated framing)

| Topic | How to write it (trustworthy) | Sources / method |
| :--- | :--- | :--- |
| Break-even CBM (often ~12–15 CBM vs 20ft) | Present as **formula + worked example**, not a universal constant; fees move the tipping point | Use CBM ÷ all-in math; cite carrier/NVO quotes as examples only |
| Destination CFS / THC / DO / ISPS fees | Define each fee; warn that cheap origin LCL can hide destination charges | [Maersk surcharge glossary](https://www.maersk.com/support/glossaries/surcharge-definition) for THC/related; BBC/BIMCO-style chartering glossaries for GRI/BAF context |
| W/M = max(CBM, MT) | Same as chargeable-weight blog — consolidator practice | Cross-link chargeable-weight post |
| Incoterms effect on who sees destination fees | Buyer under FOB/FCA/CIF typically pays destination THC/CFS; DDP seller absorbs | ICC Incoterms links from Incoterms brief |
| Damage / customs-hold risk higher on LCL | Operational claim — support with consolidation handling narrative; avoid fake percentages | Qualitative unless we later cite insurer/loss data |

### B. Corrections

1. Any `$40–$80/CBM` or `$500–$950` destination fee bands must be labeled **illustrative 2024–2026 market ranges**.
2. Always show **all-in door-to-door or port-to-door** comparison, not ocean linehaul alone.
3. Tie SOLAS VGM / packing list accuracy to FCL chapter; LCL still needs accurate CBM for W/M.

### C. SEO / tool conversion

- Primaries: `LCL vs FCL break even`, `LCL destination fees`, `when to switch from LCL to FCL`, `CBM break even ocean freight`.
- Primary CTA: landed-cost LCL/FCL calculator; secondary CBM calculator + Incoterms / surcharges blogs.

### D. Authoritative / supporting references

1. https://www.maersk.com/support/glossaries/surcharge-definition — THC / PSS / bunker-related surcharge definitions
2. https://library.iccwbo.org/clp/clp-incoterms.htm?AGENT=ICC_HQ — who pays destination costs under each rule
3. Cross-link internal: chargeable-weight, container dimensions, demurrage, ocean surcharges posts
4. Expand later with specific terminal tariff PDFs (LA/LB, Rotterdam, Singapore) as locale case studies
"""

ADDENDA["global-ltl-accessorial-fees-liftgate-limited-access-tonu-detention-guide.md"] = """
---

## Deep Research Addendum (2026-12-09) — Citations, Traffic Strategy & Expansion Notes

> **Objective:** Rank for US/Canada LTL accessorial queries → density calculator + related NMFC blog (fee avoidance via correct class/dims).

### A. Verified Facts

| Claim | Verdict | Source |
| :--- | :--- | :--- |
| Shipper must contest motor-carrier charges within **180 days** of bill receipt | **Confirmed** | [49 U.S.C. § 13710](https://uscode.house.gov/us/usc/119-149/t49/s13710/) |
| Overcharge claim procedure (ack 30 days / disposition 60 days) | **Confirmed** | [49 CFR Part 378](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-378) |
| Liftgate / limited access / residential / TONU / detention amounts | **Carrier-tariff specific** — publish as typical ranges, always point to rules tariff | Example carrier rules tariffs (e.g. published LTL rules PDFs) |
| Reclass often pairs with accessorial surprise invoices | Operational — cross-link NMFC Docket 2025-1 density accuracy | NMFTA sources in NMFC brief |

### B. Corrections

1. Do not present dollar bands as federal mandates.
2. Define each accessorial from carrier rules language (liftgate, limited access, inside, appointment, TONU, detention, notification).
3. Dispute pack: BOL, delivery receipt, photos, appointment logs, tariff item number, 180-day clock.

### C. SEO / tool conversion

- Primaries: `LTL accessorial fees`, `LTL liftgate fee`, `TONU trucking`, `LTL detention charges`, `limited access surcharge LTL`.
- Soft convert to freight-class density calculator (prevent reclass accessorials) + packing list for accurate dims.

### D. Authoritative references

1. https://uscode.house.gov/us/usc/119-149/t49/s13710/
2. https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-378
3. NMFTA density / Docket 2025-1 links (shared with NMFC brief)
4. Add 2–3 major LTL carrier rules-tariff PDFs as examples when expanding live chapters (clearly attributed)
"""

ADDENDA["global-ocean-freight-surcharges-decoded-gri-baf-caf-pss-thc-guide.md"] = """
---

## Deep Research Addendum (2026-12-09) — Citations, Traffic Strategy & Expansion Notes

> **Objective:** Rank for ocean surcharge glossary queries → landed-cost calculator (all-in quote audit).

### A. Verified / attributable definitions

| Acronym | Trustworthy definition source | Notes for draft |
| :--- | :--- | :--- |
| **BAF** (Bunker Adjustment Factor) | [Maersk surcharge glossary](https://www.maersk.com/support/glossaries/surcharge-definition) | Fuel/bunker cost adjustment; formulas vary by carrier |
| **PSS** (Peak Season Surcharge) | Maersk glossary | Seasonal high-volume trades |
| **EBS** / emergency bunker variants | Maersk glossary | Extraordinary bunker moves beyond standard BAF |
| **GRI** (General Rate Increase) | Chartering glossaries (BBC Chartering terms) | Base-rate increase on trades / periods |
| **CAF** (Currency Adjustment Factor) | BBC / industry glossaries | FX protection on tariff currency |
| **THC** (Terminal Handling Charge) | Maersk / industry glossaries | Terminal handling at origin/destination — often excluded from “ocean only” spot quotes |

### B. Corrections

1. There is **no single global statute** fixing BAF/GRI amounts — write as carrier tariff / contract economics.
2. Always teach **all-in audit**: base ocean + BAF/PSS/GRI + OTHC/DTHC + docs/ISPS + inland.
3. Link demurrage/detention brief (time costs) and Incoterms brief (who pays which line).

### C. SEO / tool conversion

- Primaries: `ocean freight surcharges explained`, `what is BAF CAF GRI PSS THC`, `all-in ocean freight quote`, `terminal handling charge`.
- CTA: landed-cost calculator with surcharge line items; secondary LCL vs FCL + demurrage blogs.

### D. Authoritative / supporting references

1. https://www.maersk.com/support/glossaries/surcharge-definition
2. BBC Chartering / industry shipping term guides (attribute clearly; definitions can vary by trade)
3. ICC Incoterms pages — allocation of freight vs destination charges
4. Expand with carrier tariff rule examples (Maersk / MSC / Hapag announcements) as dated case studies — never present as eternal rates
"""

def append_all() -> None:
    for name, block in ADDENDA.items():
        path = ROOT / name
        if not path.exists():
            raise SystemExit(f"missing: {path}")
        text = path.read_text(encoding="utf-8")
        if MARKER in text:
            print(f"skip (already present): {name}")
            continue
        path.write_text(text.rstrip() + "\n" + block.lstrip("\n"), encoding="utf-8")
        print(f"appended: {name}")

if __name__ == "__main__":
    append_all()
