# Global 10 Blogs — Master Deep-Research Brief (International Traffic → Tools)

**Date:** 2026-12-09  
**Goal:** Drive **international** organic traffic (US / EU / UK / APAC / Gulf / LatAm English SERPs) into ZAFTYS **global free tools**, with deep-research posts that only state facts we can cite.

**Live cluster posts (slug → primary tool):**

| # | Slug | Primary tool | Supporting tools / posts |
|---:|---|---|---|
| 1 | `chargeable-weight-vs-actual-weight-air-courier-lcl-formulas` | `/tools/cbm-dim-weight-calculator` | packing list, LCL/FCL landed cost |
| 2 | `commercial-invoice-packing-list-customs-hold-mistakes-guide` | `/tools/commercial-invoice-generator` | packing list, Incoterms |
| 3 | `demurrage-vs-detention-vs-per-diem-free-time-dispute-guide` | `/tools/landed-cost-lcl-fcl-calculator` | ocean surcharges, commercial invoice |
| 4 | `eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit` | `/tools/container-pallet-load-calculator` | container dimensions, ISPM 15 |
| 5 | `incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide` | `/tools/landed-cost-lcl-fcl-calculator` | commercial invoice |
| 6 | `lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide` | `/tools/landed-cost-lcl-fcl-calculator` | CBM calculator, surcharges |
| 7 | `ltl-accessorial-fees-liftgate-limited-access-tonu-detention-guide` | `/tools/freight-class-density-calculator` | NMFC density post |
| 8 | `nmfc-freight-class-density-chart-ltl-reclassification-guide` | `/tools/freight-class-density-calculator` | LTL accessorials, packing list |
| 9 | `ocean-freight-surcharges-decoded-gri-baf-caf-pss-thc-guide` | `/tools/landed-cost-lcl-fcl-calculator` | demurrage, Incoterms |
| 10 | `shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide` | `/tools/container-pallet-load-calculator` | CBM calculator, packing list / VGM |

**Per-topic research addenda** live at the bottom of each `docs/blogs/global-*.md` file under:

`## Deep Research Addendum (2026-12-09)`

---

## Editorial rules for international deep research

1. **Cite or qualify.** Statutory / standards claims need a URL (ICC, ISO, IMO, FMC/eCFR, NMFTA, EPAL, CBP, carrier official pages). Market dollar bands must say **illustrative**.
2. **No India-only framing** in H1/meta; India examples OK only as optional case boxes.
3. **Tool-first conversion.** QuickAnswer + mid-CTA + end-CTA must name the exact `/tools/...` route.
4. **Cluster interlinks.** Every post links ≥2 sibling global posts + ≥1 tool; avoid cannibalizing Indian domestic blogs.
5. **Deep-research layout.** Keep Quick Answer → numbered chapters → worked examples → checklist → FAQs → About/references.

---

## Highest-trust citation stack (shared)

| Domain | Why it matters | Example URLs |
|---|---|---|
| **ICC** | Incoterms 2020 risk/cost/insurance | library.iccwbo.org Incoterms pages + 2020 checklist PDF |
| **IATA / carriers** | Air & courier DIM divisors | IATA Res. 502 (via ACCC), FedEx, UPS, DHL, Maersk |
| **NMFTA** | NMFC Docket 2025-1 13-tier density | Disposition Bulletin 1371; nmfta.org news/help |
| **FMC / eCFR** | US demurrage/detention billing | 46 CFR Part 541; Federal Register 2024-02926 |
| **CBP / eCFR Title 19** | Commercial invoice & packing list | 19 CFR 141.86, 142.3; CBP Importing guide |
| **ISO / carriers** | Container dimensions | ISO 668:2020; Hapag-Lloyd container spec PDF |
| **IMO** | SOLAS VGM | MSC.1/Circ.1475 |
| **EPAL / IPPC / CBP** | Pallet sizes & ISPM 15 | epal-pallets.org; ISPM 15 PDF; CBP WPM |
| **US Code / CFR** | LTL billing disputes | 49 U.S.C. § 13710; 49 CFR Part 378 |

---

## Brainstorm priorities (what to expand next in the MD bodies)

### Wave A — strongest statute/standard hooks (ship first into live TSX)
1. **Incoterms** — ICC primary quotes + CIF insurance trap
2. **NMFC density** — Docket 2025-1 official table (already aligned)
3. **Demurrage/detention** — map dispute checklist to 46 CFR 541.6 fields
4. **Commercial invoice** — 19 CFR 141.86 field checklist
5. **Container dims + VGM** — ISO 668 + MSC.1/Circ.1475 Method 1/2

### Wave B — market-economics posts (formula-led, ranges labeled illustrative)
6. Chargeable weight / DIM
7. LCL vs FCL break-even
8. Ocean surcharges glossary
9. LTL accessorials
10. EUR/GMA/ISO pallet fit

---

## Known draft risks to fix before deepening live posts

| Issue | Where | Fix |
|---|---|---|
| Unsourced “70% of customs holds…” | Commercial invoice MD | Soften to qualitative until cited |
| UPS always “139” | Chargeable weight MD | Split Daily 139 vs Retail 166 |
| Free-time days as if FMC law | Demurrage MD | Label typical; cite 30-day **invoice** rule as law |
| Fake precision on pallet/container counts | Pallet + container MDs | Ranges + “verify CSC / loading pattern” |
| Dollar fee bands without “illustrative” | LCL, LTL, surcharges | Prefix every band |

---

## Next execution steps

1. ✅ Research addenda appended to all 10 `global-*.md` files (this pass).
2. Expand MD chapter text where addenda mark **corrections** (especially DIM, demurrage, invoice %).
3. Port expanded chapters + `references[]` into `src/lib/blog-post-*.ts` / `blog-data.ts` deep-research modules.
4. Add mid-CTA copy blocks that name the free tools explicitly for international SERPs.
5. Optional: locale case-study boxes (US CBP, EU ICS2, UK CDS, SG/AU biosecurity) without diluting the global H1.
