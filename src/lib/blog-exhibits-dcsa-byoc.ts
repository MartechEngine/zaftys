/** Deep-research exhibits: DCSA 3.0, IATA ONE Record & BYOC tracking in EXIM TMS.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const dcsaByocKpis: readonly BlogKpi[] = [
  {
    value: "3 event families",
    label: "Unified DCSA 3.0 taxonomy",
    detail:
      "SHIPMENT (docs/booking), TRANSPORT (vessel arrival/departure), and EQUIPMENT (load/discharge/gate-in/gate-out), each tagged PLN / EST / ACT.",
  },
  {
    value: "1 shared object",
    label: "IATA ONE Record model",
    detail:
      "Replaces 14 out-of-sync PDF/XML copies across airline, ground handler, forwarder, and broker with OAuth2-governed JSON-LD linked data.",
  },
  {
    value: "$6,444 vs $56k*",
    label: "3-year TCO (250 boxes/mo)",
    detail:
      "*ZAFTYS $179/mo Team EXIM TMS (5 seats + BYOC) vs custom 5-carrier legacy EDI ($20k setup + $1k/mo VAN) - 88.5% lower cost.",
  },
  {
    value: "1 box = paid*",
    label: "Monthly demurrage payback",
    detail:
      "*Preventing just 2 days of port demurrage on 1 container/month (2 x $150 = $300) covers the $179/mo Team TMS with +$121 net gain.",
  },
  {
    value: "ISO 6346 Mod-11",
    label: "Zero-typo API gate",
    detail:
      "Validating container check digits (e.g. ZFTU123456-9) locally prevents wasted webhooks and failed carrier lookups.",
  },
  {
    value: "BYOC + BYOK",
    label: "Zero carrier markup",
    detail:
      "Connect your own carrier credentials directly with 0% per-shipment visibility surcharges plus optional local NAN-C AI on 4-16 GB / 24-32 GB GPU.",
  },
] as const;

export const dcsaByocTakeaways = [
  "Legacy EDIFACT/X12 EDI fails mid-market forwarders on cost and fragility, not capability - $20k+ setup and VAN fees destroy ROI under 1,000 TEU/mo.",
  "DCSA 3.0 standardizes ocean tracking into one OpenAPI schema (ACT / EST / PLN across GTIN, GTOT, DISC, ARRI) so one workflow handles multiple carriers.",
  "IATA ONE Record replaces conflicting Cargo-IMP/XML email copies with one shared, OAuth2-protected JSON-LD Logistics Object.",
  "BYOC eliminates the $2-$4/container aggregator tax - saving $22,500 over 3 years on 250 boxes/mo on top of base TMS seats.",
  "Always run ISO 6346 Mod-11 and IATA MAWB Mod-7 validation locally before firing any carrier webhook or EDI feed.",
] as const;

export const dcsaByocReferences = [
  "[Digital Container Shipping Association (DCSA)](https://dcsa.org) - Track & Trace 3.0, Booking, and eBL OpenAPI standards.",
  "[IATA ONE Record & e-AWB](https://www.iata.org) - air cargo semantic JSON-LD linked-data standards.",
  "[UN/CEFACT (EDIFACT)](https://unece.org) and [X12 (ANSI X12)](https://x12.org) - legacy IFTSTA, IFTMIN, 315, and 214 standards.",
  "[ICEGATE](https://www.icegate.gov.in) · [CBIC](https://www.cbic.gov.in) · [US FMC 46 CFR Part 541](https://www.fmc.gov) - customs and demurrage billing references.",
  "Related ZAFTYS guides: [Bill of Lading vs Sea Waybill vs Telex](/blog/bill-of-lading-vs-sea-waybill-telex-release-hawb-mawb) · [Demurrage vs Detention vs Per Diem](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide) · [Rail Rakes vs Road FTL (DFC)](/blog/rail-rakes-vs-road-ftl-india-dedicated-freight-corridor).",
] as const;

export const dcsaByocExhibits: Record<string, readonly BlogExhibit[]> = {
  "Legacy EDI (IFTSTA / 315 / 214) vs DCSA 3.0 & IATA ONE Record": [
    {
      kind: "table",
      caption: "Legacy EDI vs DCSA 3.0 (ocean) vs IATA ONE Record (air)",
      source: "Verify carrier-by-carrier live endpoint availability before deprecating EDI fallbacks.",
      headers: ["Dimension", "Legacy EDI (EDIFACT / X12)", "DCSA 3.0 (ocean)", "IATA ONE Record (air)"],
      rows: [
        ["Governing body", "UN/CEFACT / X12", "DCSA", "IATA"],
        ["Common messages", "IFTSTA, IFTMIN, 315, 214", "TNT 3.0, Booking, eBL", "Logistics Objects"],
        ["Wire format", "Positional flat text", "REST JSON + OpenAPI", "JSON-LD (linked data)"],
        ["Transport layer", "Paid VAN / SFTP batch", "HTTPS API + webhooks", "HTTPS API + OAuth2"],
        ["Typical latency", "4-24 hour batch cycles", "Near real-time push", "Single live truth object"],
        ["Small-team fit", "Poor ($20k+ setup)", "High (via BYOC TMS)", "High (growing rollout)"],
      ],
    },
  ],
  "Where 100 visibility hours go on legacy carrier EDI": [
    {
      kind: "donut",
      caption: "100 ops/IT hours of legacy EDI & portal-hopping friction (illustrative*)",
      source: "*Illustrative ongoing visibility friction denominator = 100 hours; slices sum to 100%.",
      slices: [
        { label: "Manual portal-hopping on EDI lag (36 hrs)", value: 36, color: "#D96610" },
        { label: "Custom carrier qualifier fixes (24 hrs)", value: 24, color: "#0A1420" },
        { label: "Emailing PDF / stale ETA updates (20 hrs)", value: 20, color: "#172331" },
        { label: "Container / MAWB typo cleanup (12 hrs)", value: 12, color: "#64748B" },
        { label: "New carrier VAN onboarding (8 hrs)", value: 8, color: "#F07818" },
      ],
    },
    {
      kind: "bars",
      caption: "3-year visibility & tracking TCO at 250 containers/month (illustrative USD*)",
      source: "*Excludes base TMS seats on the aggregator add-on line. ZAFTYS Team includes 5 seats + BYOC.",
      unit: " USD",
      items: [
        { label: "Custom 5-carrier EDI ($20k + $1k/mo)", value: 56000 },
        { label: "Per-container aggregator ($2.50/box)", value: 22500 },
        { label: "ZAFTYS $179/mo Team EXIM (BYOC)", value: 6444 },
        { label: "ZAFTYS $0 Forever Solo (BYOC/NAN-C)", value: 0 },
      ],
    },
  ],
  "Side-by-side payload: cryptic EDIFACT vs clean DCSA JSON": [
    {
      kind: "callout",
      caption: "Illustrative EDIFACT IFTSTA fragment vs DCSA 3.0 EQUIPMENT JSON event",
      source: "Actual gate-out of laden 40ft High Cube (45G1) at Nhava Sheva (INNSA / JNPT).",
      items: [
        {
          title: "Legacy EDIFACT IFTSTA fragment",
          body: "One misplaced +, :, or undocumented STS qualifier 24 silently breaks parsers.",
          tone: "warm",
          copyLabel: "Copy IFTSTA snippet",
          copyText: `UNH+0001+IFTSTA:D:99B:UN'
BGM+23+STATUS2026+9'
CNI+1+ZFTU1234569'
STS+1+24'
DTM+334:202612211430:203'
LOC+11+INNSA'
UNT+7+0001'`,
        },
        {
          title: "Modern DCSA-style EQUIPMENT JSON",
          body: "Human-readable and AI-ready: Actual Gate-Out, laden 40HC (45G1), at INNSA (JNPT).",
          tone: "teal",
          copyLabel: "Copy DCSA JSON snippet",
          copyText: `{
  "eventType": "EQUIPMENT",
  "eventClassifierCode": "ACT",
  "equipmentEventTypeCode": "GTOT",
  "eventDateTime": "2026-12-21T14:30:00+05:30",
  "equipmentReference": "ZFTU1234569",
  "ISOEquipmentCode": "45G1",
  "emptyIndicatorCode": "LADEN",
  "eventLocation": { "UNLocationCode": "INNSA" }
}`,
        },
      ],
    },
  ],
  "DCSA 3.0 event model: three families you must map": [
    {
      kind: "table",
      caption: "DCSA 3.0 core event families & operational triggers",
      source: "Always separate PLN (planned), EST (estimated), and ACT (actual) - only ACT drives demurrage/detention clocks.",
      headers: ["Event family", "Key codes", "Real-world meaning", "Team action triggered"],
      rows: [
        ["SHIPMENT", "CONF, ISSU, RELS, SURR, HOLD", "Booking, B/L issued, released, Telex, hold", "Release check, LC clock, DO follow-up"],
        ["TRANSPORT", "ARRI, DEPA", "Vessel/rail arrives or departs UN/LOCODE", "Berth ETA alert & Advance BoE on ICEGATE"],
        ["EQUIPMENT", "STUF, GTIN, LOAD, DISC, GTOT, STRP", "Stuffed, gate-in, loaded, discharged, gate-out, empty", "Demurrage/detention clock & trailer dispatch"],
      ],
    },
  ],
  "BYOC vs aggregator vs custom EDI: 3-year TCO math": [
    {
      kind: "imageGrid",
      caption: "ISO 6346 Mod-11 check-digit proof and 3-year BYOC TCO cards",
      source: "*Illustrative 250 containers/mo (9,000 boxes / 3 yr). Check digit maps remainder 10 -> 0.",
      columns: 2,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/dcsa-iso6346-formula.png",
          alt: "Formula card showing ISO 6346 Mod-11 check for ZFTU 123456-9: weighted sum equals 5,586, remainder mod 11 equals 9, mapping remainder 10 to 0",
          caption: "Formula card: ISO 6346 container check digit",
        },
        {
          src: "/images/blog/dcsa-byoc-tco-card.png",
          alt: "Stat card comparing 3-year visibility TCO for 250 boxes/month: custom EDI $56,000, aggregator $22,500, ZAFTYS Team $6,444 (-88.5% vs EDI), with 1 delayed box saving $300",
          caption: "Stat card: 3-year TCO - EDI vs aggregator vs BYOC",
        },
      ],
    },
  ],
  "8-step BYOC rollout process board & 20-point API audit matrix": [
    {
      kind: "image",
      caption: "4-step BYOC API migration flow card",
      source: "Keep legacy EDI or NAN-C local PDF OCR fallback only for lagging regional feeders.",
      src: "/images/blog/dcsa-byoc-rollout-flow.png",
      alt: "Vertical 4-step rollout: Scope top 5 carriers, Validate ISO 6346 and Mod-7 locally, Connect BYOC OAuth2 push webhooks, Execute ICEGATE BoE and TranZfort/3PL trailer dispatch",
    },
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point EXIM API & BYOC readiness audit matrix (score 1-5 each)",
      source: "80-100: zero-lock-in stack. 55-79: tighten ISO 6346 & EST/ACT clocks. Below 55: high portal-hop drag.",
      headers: ["#", "Architecture / ops control", "Pillar", "Score (1-5)"],
      rows: [
        ["1", "Top 5 ocean/air carriers ranked by volume", "Scope", "___ / 5"],
        ["2", "Live DCSA / ONE Record endpoints verified", "Scope", "___ / 5"],
        ["3", "Fallback kept for regional feeders (PDF + NAN-C)", "Scope", "___ / 5"],
        ["4", "ISO 6346 Mod-11 runs on every container entry", "Data Quality", "___ / 5"],
        ["5", "IATA Mod-7 runs on every 11-digit MAWB", "Data Quality", "___ / 5"],
        ["6", "UN/LOCODE enforced instead of free text", "Data Quality", "___ / 5"],
        ["7", "Carrier creds owned by company (BYOC)", "Governance", "___ / 5"],
        ["8", "Zero per-container visibility surcharge", "Governance", "___ / 5"],
        ["9", "Own AI keys (BYOK) or local NAN-C AI used", "Governance", "___ / 5"],
        ["10", "OAuth2 scopes hide buy/sell margins", "Security", "___ / 5"],
        ["11", "PLN / EST / ACT separated visually in UI", "Event Model", "___ / 5"],
        ["12", "RELS/HOLD alerts routed to docs/LC desk", "Event Model", "___ / 5"],
        ["13", "ARRI/DEPA shifts trigger Advance BoE alerts", "Event Model", "___ / 5"],
        ["14", "DISC/GTOT drive separate demurrage/detention", "Event Model", "___ / 5"],
        ["15", "Webhook push used instead of hourly polling", "Reliability", "___ / 5"],
        ["16", "Duplicate / out-of-order events handled", "Reliability", "___ / 5"],
        ["17", "Raw JSON payloads archived for FMC audits", "Reliability", "___ / 5"],
        ["18", "GTOT triggers Indian trailer (3PL/TranZfort)", "Execution", "___ / 5"],
        ["19", "Actual vs advertised transit reviewed quarterly", "Execution", "___ / 5"],
        ["20", "Milestone logs exported cleanly for 72 mo", "Execution", "___ / 5"],
      ],
    },
  ],
};
