/** Deep-research exhibits: Bill of Lading vs Sea Waybill vs Telex vs Switch B/L (+ HAWB & MAWB).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const blWaybillKpis: readonly BlogKpi[] = [
  {
    value: "3 core functions",
    label: "Original Bill of Lading (OB/L)",
    detail:
      "Goods receipt, evidence of carriage contract, and negotiable document of title. Sea Waybills and Air Waybills perform only the first two.",
  },
  {
    value: "$1,184 vs $0*",
    label: "Illustrative 6-day delay hit",
    detail:
      "*On a 40ft HC ($60k cargo, 5 free days), courier OB/L arriving Day 11 triggers $1,000 demurrage + $85 courier + $99 finance drag vs $50 Telex or $0 SWB.",
  },
  {
    value: "21 calendar days",
    label: "UCP 600 Article 14(c) rule",
    detail:
      "Default bank Letter of Credit presentation window after shipment date; missing it triggers a stale B/L discrepancy unless the LC specifies otherwise.",
  },
  {
    value: "26 SDR / kg",
    label: "Montreal Convention air cap",
    detail:
      "ICAO inflation-adjusted air cargo liability limit effective 28 December 2024 (up from 22 SDR/kg). Verify live SDR rate on imf.org.",
  },
  {
    value: "3/3 cancelled",
    label: "Switch B/L mandatory rule",
    detail:
      "Every original from the first B/L set must be physically surrendered and cancelled before issuing a switched set. Never leave two live sets circulating.",
  },
  {
    value: "DCSA & ONE Record",
    label: "Paperless release standard",
    detail:
      "Digital container eBL (DCSA) and semantic air-cargo records (IATA ONE Record), supported via BYOC inside ZAFTYS International EXIM AI TMS.",
  },
] as const;

export const blWaybillTakeaways = [
  "Never mail an Original B/L unless payment control or a bank Letter of Credit requires it: use a Sea Waybill or eBL on open-account, prepaid, and intercompany lanes.",
  "Telex Release is a post-surrender message, not a new legal document: all 3/3 Original B/Ls must be surrendered at origin after cleared funds hit your bank.",
  "In Switch B/L cross-trade, never allow two live sets and never alter shipment dates, hazards, or real country of origin for customs declarations.",
  "Under HBL or HAWB, importers clear against the forwarder Delivery Order (DO), not the line directly. Cap destination local charges in writing pre-booking.",
  "Do not rely on carrier liability for valuable air freight: even at 26 SDR/kg, a 500 kg $40,000 shipment leaves over $22,000 uncovered without cargo insurance.",
] as const;

export const blWaybillReferences = [
  "[Bills of Lading Act, 2025 & Carriage of Goods by Sea Act, 2025](https://www.indiacode.nic.in) - India's modernized maritime statutes replacing the 1856 and 1925 Acts.",
  "[ICEGATE](https://www.icegate.gov.in) and [CBIC](https://www.cbic.gov.in) - Customs Act, 1962, Bill of Entry, and Out of Charge (OOC) release requirements.",
  "[ICC UCP 600 & Incoterms](https://iccwbo.org) - Articles 14(c), 20, 21, 23, and 27 governing bank LC transport document checks.",
  "[CMI Uniform Rules for Sea Waybills, 1990](https://comitemaritime.org) - non-negotiable ocean waybill framework.",
  "[IATA e-AWB & ONE Record](https://www.iata.org) · [ICAO Montreal Convention 1999 (26 SDR/kg)](https://www.icao.int) · [IMF SDR Valuation](https://www.imf.org).",
  "[DCSA eBL & Track and Trace 3.0](https://dcsa.org) · [US FMC 46 CFR Part 541](https://www.fmc.gov) - digital ocean standards and demurrage/detention billing rules.",
  "Related ZAFTYS guides: [Transit Damage & Shortage Claims](/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide) · [Rail Rakes vs Road FTL (DFC)](/blog/rail-rakes-vs-road-ftl-india-dedicated-freight-corridor) · [5 Hidden Cost Leaks](/blog/5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide).",
] as const;

export const blWaybillExhibits: Record<string, readonly BlogExhibit[]> = {
  "Master comparison: OB/L vs Sea Waybill vs Telex Release vs Switch B/L vs eBL": [
    {
      kind: "table",
      caption: "Every ocean cargo release instrument side by side",
      source: "Verify carrier surrender fees and eBL acceptance with counterparties prior to booking.",
      headers: ["Instrument", "Title doc?", "Negotiable?", "Paper mailed?", "Best use case", "Biggest risk"],
      rows: [
        ["Original B/L (OB/L)", "Yes", "Yes (To Order)", "Yes (3/3 set)", "Bank LC, D/P, new buyers", "Courier delay, 200% LOI if lost, demurrage"],
        ["Sea Waybill (SWB)", "No", "No (named party)", "No", "Intercompany, prepaid, trusted", "Zero payment leverage after sailing"],
        ["Telex / Express Release", "Surrendered", "Cancelled", "No (post msg)", "Paid after OB/L printed", "Held until fee + all 3/3 surrendered"],
        ["Switch B/L", "Yes (2nd set)", "Yes", "1st cancelled", "Triangular trade", "Two live sets = fraud, voided cover"],
        ["Electronic B/L (eBL)", "Yes (digital)", "Yes (token)", "No (registry)", "Fast LCs via DCSA", "Legacy paper request by bank/customs"],
      ],
    },
  ],
  "Why shipments miss free time on document holds": [
    {
      kind: "donut",
      caption: "Why 100 held ocean Delivery Orders stall past free time (illustrative*)",
      source: "*Illustrative audit denominator = 100 held DO shipments. Slices sum strictly to 100%.",
      slices: [
        { label: "OB/L stuck in bank LC / courier (38%)", value: 38, color: "#D97706" },
        { label: "Unpaid freight / local THC hold (27%)", value: 27, color: "#0F172A" },
        { label: "Telex pending / MBL-HBL gap (18%)", value: 18, color: "#2563EB" },
        { label: "Switch B/L cancel / query delay (11%)", value: 11, color: "#64748B" },
        { label: "To Order endorsement typo (6%)", value: 6, color: "#0D9488" },
      ],
    },
    {
      kind: "bars",
      caption: "Typical vessel-arrival to DO-issued lead time (illustrative days*)",
      source: "*Illustrative ranges; actual release speed depends on port congestion, LC checks, and carrier desk hours.",
      unit: " days",
      items: [
        { label: "OB/L via Bank LC (discrepant)", value: 12.0 },
        { label: "OB/L via Courier (open account)", value: 6.0 },
        { label: "Switch B/L (cross-trade)", value: 4.0 },
        { label: "Telex Release (post-surrender)", value: 1.5 },
        { label: "Sea Waybill / DCSA eBL", value: 0.5 },
      ],
    },
  ],
  "Delay cost, air liability & AWB check-digit math": [
    {
      kind: "imageGrid",
      caption: "6-day paper OB/L demurrage hit and 26 SDR/kg air liability gap (illustrative*)",
      source: "*Illustrative carrier tariff ($150/$250 per day) and $1.35/SDR assumption. Verify live IMF SDR.",
      columns: 2,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/bl-delay-cost-card.png",
          alt: "Stat card showing $1,184 total 6-day delay cost on a 40HC with 5 free days: $1,085 courier plus demurrage and $99 trade finance drag, compared to $50 Telex Release and $0 Sea Waybill",
          caption: "Stat card: 6-day OB/L delay ($1,184) vs Telex ($50) vs SWB ($0)",
        },
        {
          src: "/images/blog/bl-air-montreal-cap.png",
          alt: "Formula card showing 500 kg times 26 SDR/kg equals 13,000 SDR ($17,550 at $1.35/SDR illustrative) versus $40,000 invoice value, leaving $22,450 uncovered without cargo insurance",
          caption: "Formula card: ICAO 26 SDR/kg Montreal Convention cap",
        },
      ],
    },
    {
      kind: "stacked",
      caption: "Inside the $1,184 delayed OB/L cost per 40ft HC (illustrative*)",
      source: "*Illustrative Day-11 arrival (6 extra days beyond 5 free days). Excludes port storage and chassis detention.",
      items: [
        { label: "Port demurrage Days 6-10 (5 x $150)", value: 750, color: "#0F172A" },
        { label: "Port demurrage Day 11 (1 x $250)", value: 250, color: "#D97706" },
        { label: "6-day finance drag ($60k @ 10% p.a.)", value: 99, color: "#2563EB" },
        { label: "International courier (3/3 OB/L)", value: 85, color: "#64748B" },
      ],
    },
    {
      kind: "callout",
      caption: "IATA MAWB Mod-7 check-digit validation (zero-typo rule)",
      source: "Standard 3-digit airline prefix + 7-digit serial + 1 Mod-7 check digit.",
      items: [
        {
          title: "Example MAWB: 176-12345675",
          body: "Divide serial 1,234,567 by 7 = 176,366 remainder 5. Check digit is 5 -> VALID. Any single-digit typo such as 176-12345674 fails Mod-7 instantly before e-AWB / ONE Record filing.",
          tone: "teal",
        },
      ],
    },
  ],
  "Sea Waybill vs Telex Release (stop confusing these two)": [
    {
      kind: "table",
      variant: "compare",
      caption: "Sea Waybill vs Telex / Express Release",
      source: "Golden rule: never trigger Telex Release on a PDF SWIFT copy - wait for cleared funds.",
      headers: ["Comparison point", "Sea Waybill (SWB)", "Telex / Express Release"],
      rows: [
        ["How it is born", "Issued as SWB at loading (no OB/L)", "Starts as 3/3 OB/L, then surrendered"],
        ["Typical carrier fee", "Usually $0", "Usually $25-$100 surrender fee"],
        ["Legal rulebook", "CMI Uniform Rules 1990", "Carrier / NVOCC surrender protocol"],
        ["Redirect cargo en route?", "Yes, before consignee claims", "Only before destination release"],
        ["Safe for new buyers?", "No - use OB/L or LC", "Only after 100% funds clear"],
        ["Accepted by bank LCs?", "Only if UCP 600 Art 21 allowed", "No - never accepted for LC payout"],
      ],
    },
  ],
  "Switch Bill of Lading & MBL vs HBL": [
    {
      kind: "table",
      variant: "compare",
      caption: "Master B/L (MBL) vs House B/L (HBL)",
      source: "Confirm destination HBL local charges in writing before booking CIF/CFR shipments.",
      headers: ["Feature", "Master B/L (MBL)", "House B/L (HBL)"],
      rows: [
        ["Issued by", "Ocean carrier (VOCC)", "Freight forwarder / NVOCC"],
        ["Shipper / consignee", "Origin fwd to destination fwd", "Actual exporter to actual importer"],
        ["DO flow", "Forwarder collects carrier DO", "Importer collects forwarder DO"],
        ["Biggest surprise", "Single carrier charge set", "Double-DO & local fee surprise"],
      ],
    },
  ],
  "8-step release selection process board & 20-point EXIM audit matrix": [
    {
      kind: "image",
      caption: "Ocean release instrument decision flow card",
      source: "ZAFTYS International EXIM release selection guide.",
      src: "/images/blog/bl-release-decision-flow.png",
      alt: "Vertical 4-option ocean release decision flow: LC or new buyer uses Original B/L (3/3), paid or trusted uses Sea Waybill ($0, same-day), paid late uses Telex Release after surrendering 3/3 OB/Ls, cross-trade uses Switch B/L after cancelling 1st full set",
    },
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point ocean & air release audit matrix (score 1-5 each)",
      source: "80-100: fast, hold-free EXIM desk. 55-79: tighten pre-sailing drafts. Below 55: high demurrage & fraud risk.",
      headers: ["#", "Release control", "Pillar", "Score (1-5)"],
      rows: [
        ["1", "Payment term checked before picking OB/L vs SWB", "Selection", "___ / 5"],
        ["2", "SWB / eBL used on intercompany & prepaid fast lanes", "Selection", "___ / 5"],
        ["3", "Telex Release ordered only after cleared bank funds", "Selection", "___ / 5"],
        ["4", "Draft B/L proofread character-by-character pre-sailing", "Drafting", "___ / 5"],
        ["5", "Container, seal, weight & HS match CI / Packing List", "Drafting", "___ / 5"],
        ["6", "LC verified vs UCP 600 Arts. 14(c), 20 & 27", "Bank / LC", "___ / 5"],
        ["7", "21-day stale B/L presentation deadline tracked", "Bank / LC", "___ / 5"],
        ["8", "Switch B/L issued only after 3/3 first set cancelled", "Cross-Trade", "___ / 5"],
        ["9", "Real country of origin preserved on CoO & BoE", "Cross-Trade", "___ / 5"],
        ["10", "HBL/HAWB destination local fees capped pre-booking", "Forwarders", "___ / 5"],
        ["11", "Origin forwarder confirms MBL/MAWB release timing", "Forwarders", "___ / 5"],
        ["12", "AWB validated with Mod-7 check digit before EDI", "Air Cargo", "___ / 5"],
        ["13", "All-risk insurance bought above 26 SDR/kg air cap", "Air Cargo", "___ / 5"],
        ["14", "Arrival Notice email domain & bank acct verified", "DO & Port", "___ / 5"],
        ["15", "Advance Bill of Entry queued on ICEGATE pre-berth", "DO & Port", "___ / 5"],
        ["16", "Demurrage & detention free days tracked separately", "DO & Port", "___ / 5"],
        ["17", "OB/L courier AWB pinned inside shipment timeline", "Visibility", "___ / 5"],
        ["18", "Container milestones tracked via DCSA 3.0 / BYOC", "Visibility", "___ / 5"],
        ["19", "Inland port trailer scheduled before free-time Day 4", "Gate-Out", "___ / 5"],
        ["20", "All release docs, DO & gate slips archived 72+ months", "Gate-Out", "___ / 5"],
      ],
    },
  ],
};
