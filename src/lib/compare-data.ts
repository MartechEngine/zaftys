/**
 * Bottom-of-funnel Comparison & Alternatives data (Zone A, 100% ad-free).
 * Compares pricing models & operational architecture honestly without unverified competitor claims.
 * All ZAFTYS prices locked to 100% USD ($0 Solo / $79 Dom / $179 EXIM Team / $399-$649 Enterprise).
 */
import { paths } from "@/lib/site-paths";

export type CompareRow = {
  dimension: string;
  zaftys: string;
  alternative: string;
};

export type ComparePageData = {
  path: string;
  slug: string;
  badge: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  alternativeName: string;
  bestForZaftys: readonly string[];
  bestForAlternative: readonly string[];
  rows: readonly CompareRow[];
  faqs: readonly { question: string; answer: string }[];
  relatedLinks: readonly { label: string; to: string }[];
};

export const comparePages: readonly ComparePageData[] = [
  {
    path: paths.alternatives.tmsIndia,
    slug: "tms-software-india",
    badge: "TMS Alternatives Guide · India & Global · Dec 2026",
    seoTitle: "TMS Software Alternatives India (2026 Guide) | ZAFTYS",
    seoDescription:
      "Compare flat-fee $0 Solo & $79/mo ZAFTYS TMS against enterprise TMS suites, per-truck SaaS, and Tally spreadsheets across 3-year TCO and local AI.",
    h1: "TMS Software Alternatives in India: Flat-Fee AI TMS vs Legacy Models",
    lead:
      "Compare how ZAFTYS TMS ($0 Solo forever + local NAN-C AI, $79/mo Domestic Team, $179/mo EXIM Team) stacks up against enterprise freight platforms, per-vehicle SaaS, and Tally-only dispatch workflows.",
    alternativeName: "Legacy Per-Truck / Enterprise TMS",
    bestForZaftys: [
      "10–150 truck fleet owners, transport offices, and 3PLs who want flat monthly pricing ($0 Solo or $79/mo 5-seat Domestic Team) with 0% per-trip fees",
      "Teams needing A4/thermal LR/Bilty Print Studio, dual-ledger Party vs Truck-Hire accounting, and local data-sovereign NAN-C AI (Edge mobile, Core 4–16 GB GPU, Max 24–32 GB GPU)",
      "Exporters, importers, and forwarders running both Domestic Road and International Ocean/Air/Rail EXIM on one Parent Shipment graph ($179/mo EXIM Team)",
      "Operators pairing TMS dispatch with 1-click overflow to 0%-commission TranZfort",
    ],
    bestForAlternative: [
      "Large multi-division enterprises already running multi-year SAP/Oracle implementations with dedicated IT teams and custom procurement auctions",
      "Single-purpose last-mile courier / e-commerce parcel networks focused strictly on rider routing rather than heavy FTL, Bilty, and EXIM legs",
    ],
    rows: [
      {
        dimension: "Entry & Solo Pricing",
        zaftys: "$0/mo Solo forever (1 user + unlimited local NAN-C AI)",
        alternative: "Typically annual contracts or paid per-vehicle minimums",
      },
      {
        dimension: "Team Pricing Model",
        zaftys: "Flat $79/mo Domestic Team or $179/mo EXIM Team (5 seats)",
        alternative: "Per-truck/month, per-LR transaction fees, or custom annual licensing",
      },
      {
        dimension: "Per-Trip / Per-LR Commission",
        zaftys: "0% per-trip and 0% per-shipment commission on all tiers",
        alternative: "Often scales with shipment/LR volume or attached-truck counts",
      },
      {
        dimension: "Local Offline AI (OCR & Chat)",
        zaftys: "Built-in local NAN-C AI (Edge mobile / 4–16 GB or 24–32 GB GPU, $0 per-token cloud API fees locally) + BYOK on Team",
        alternative: "Cloud-only add-ons or metered AI credits",
      },
      {
        dimension: "Domestic Bilty + Global EXIM",
        zaftys: "Unified Domestic FTL/PTL + Ocean/Air/Rail EXIM (DCSA v3.0 & ONE Record)",
        alternative: "Usually separate domestic road and international forwarding products",
      },
      {
        dimension: "Overflow Load Marketplace",
        zaftys: "Live One-Push Overflow to 0%-commission TranZfort (20 free loads/day)",
        alternative: "Separate broker phone calls or commission-based load boards",
      },
    ],
    faqs: [
      {
        question: "Why compare TMS platforms by pricing model rather than feature checklists?",
        answer:
          "Over 36 months, per-truck and per-LR billing multipliers often cost 2x to 5x more than the initial quote once seasonal market trucks and peak-month dispatches are included. Flat-fee org pricing ($0 Solo or $79/mo Domestic Team) keeps 3-year TCO predictable.",
      },
      {
        question: "Can we test ZAFTYS tools before migrating our whole transport office?",
        answer:
          "Yes. All 24 India & Global EXIM calculators and PDF makers on /free-tools run 100% in your browser with zero login, and $0 Solo lets a single operator run live dispatch and Print Studio before scaling to a 5-seat Team.",
      },
    ],
    relatedLinks: [
      { label: "ZAFTYS vs SuperProcure", to: paths.compare.vsSuperProcure },
      { label: "ZAFTYS vs Shipsy", to: paths.compare.vsShipsy },
      { label: "ZAFTYS vs Tally for Transport", to: paths.compare.vsTally },
      { label: "TranZfort vs BlackBuck & Vahak", to: paths.compare.tranzfortVsBlackbuck },
      { label: "3-Year TMS TCO Teardown (2026)", to: "/blog/tms-software-pricing-india-2026-3-year-tco-comparison" },
    ],
  },
  {
    path: paths.compare.vsSuperProcure,
    slug: "zaftys-vs-superprocure",
    badge: "TMS Comparison · Flat-Fee vs Enterprise Procurement",
    seoTitle: "SuperProcure Alternative: Flat-Fee AI TMS India | ZAFTYS",
    seoDescription:
      "Compare ZAFTYS TMS ($0 Solo, $79/mo Team) vs enterprise freight procurement platforms like SuperProcure on pricing, Bilty Print Studio, and local AI.",
    h1: "ZAFTYS TMS vs SuperProcure: Operator-Built TMS vs Enterprise Procurement",
    lead:
      "Enterprise freight sourcing suites focus heavily on corporate shipper reverse auctions and ERP-driven indent management. ZAFTYS combines operator-built TMS execution ($0 Solo / $79 Dom / $179 EXIM), Bilty Print Studio, local NAN-C AI, and 0%-commission TranZfort overflow.",
    alternativeName: "SuperProcure (Enterprise Shipper Procurement)",
    bestForZaftys: [
      "Transporters, fleet owners, 3PLs, and mid-market shippers needing transparent flat pricing ($0 Solo forever, $79/mo Domestic Team, $179/mo EXIM Team)",
      "Offices that need A4/thermal LR/Bilty printing, Party vs Truck-Hire dual ledgers, and Tally Connector export out of the box",
      "Teams wanting local data-sovereign NAN-C AI (Core 4–16 GB GPU / Max 24–32 GB GPU, $0 per-token cloud API fees locally) and 1-click overflow to 0%-commission TranZfort",
    ],
    bestForAlternative: [
      "Large multi-plant corporate shippers prioritizing enterprise-wide vendor reverse auctions and custom SAP/Oracle procurement workflows",
      "Organizations with dedicated procurement IT budgets seeking custom enterprise rollouts rather than self-contained flat-fee tiers",
    ],
    rows: [
      {
        dimension: "Primary Focus",
        zaftys: "End-to-end operator TMS (Dispatch, LR/Bilty, Dual-Ledger, ePOD, EXIM) + 0% TranZfort",
        alternative: "Enterprise shipper freight sourcing, indent allocation & bidding workflows",
      },
      {
        dimension: "Published Pricing",
        zaftys: "Public flat tiers: $0 Solo, $79/mo Dom Team, $179/mo EXIM Team",
        alternative: "Custom enterprise quotes based on plants, volume & modules",
      },
      {
        dimension: "LR / Bilty & Print Studio",
        zaftys: "Built-in A4 3-copy & thermal Bilty Print Studio + free browser maker",
        alternative: "Primarily shipper-side indent/dispatch rather than transporter bilty counter",
      },
      {
        dimension: "Local Offline AI",
        zaftys: "Local NAN-C AI on 4–16 GB / 24–32 GB GPU hardware ($0 per-token cloud API fees locally) + BYOK",
        alternative: "Cloud enterprise workflow automation",
      },
      {
        dimension: "International EXIM (Ocean/Air)",
        zaftys: "Native EXIM track with DCSA v3.0, IATA ONE Record & 3D Container Loader",
        alternative: "Focused primarily on domestic industrial shipper procurement",
      },
    ],
    faqs: [
      {
        question: "Is ZAFTYS suitable for industrial shippers as well as fleet operators?",
        answer:
          "Yes. ZAFTYS runs both contracted industrial 3PL corridors (cement, steel, mining, manufacturing) and shipper-visible ePOD/TMS portals, while also giving transporters full bilty and dual-ledger accounting.",
      },
      {
        question: "How does ZAFTYS pricing compare over 3 years?",
        answer:
          "ZAFTYS publishes flat monthly pricing starting at $0 Solo forever and $79/mo for a 5-seat Domestic Team with 0% per-trip fees, avoiding annual enterprise licensing overhead.",
      },
    ],
    relatedLinks: [
      { label: "All TMS Software Alternatives India", to: paths.alternatives.tmsIndia },
      { label: "ZAFTYS vs Shipsy", to: paths.compare.vsShipsy },
      { label: "ZAFTYS Pricing ($0 Solo · $79/$179)", to: paths.pricing },
    ],
  },
  {
    path: paths.compare.vsShipsy,
    slug: "zaftys-vs-shipsy",
    badge: "TMS Comparison · Flat-Fee AI TMS vs Enterprise SaaS",
    seoTitle: "Shipsy Alternative: Flat-Fee Dom & EXIM AI TMS | ZAFTYS",
    seoDescription:
      "Compare ZAFTYS ($0 Solo, $79 Dom / $179 EXIM Team, BYOC DCSA/ONE Record & local NAN-C AI) vs enterprise logistics platforms like Shipsy.",
    h1: "ZAFTYS vs Shipsy: Flat-Fee Domestic & EXIM AI TMS vs Enterprise Suite",
    lead:
      "Both address domestic and cross-border freight visibility, but with opposite commercial models. ZAFTYS ships $0 Solo forever, flat $79/$179/mo 5-seat teams, BYOC carrier APIs with $0 aggregator markup, and local data-sovereign NAN-C AI.",
    alternativeName: "Shipsy (Enterprise Logistics SaaS)",
    bestForZaftys: [
      "Mid-market 3PLs, transporters, and exporters who want public flat pricing ($0 Solo, $79/mo Dom Team, $179/mo EXIM Team) without enterprise lock-in",
      "Teams wanting BYOC (Bring Your Own Carrier) DCSA v3.0 & IATA ONE Record tracking at $0 markup instead of per-container aggregator fees",
      "Operators needing local data-sovereign NAN-C AI (Edge mobile / 4–16 GB or 24–32 GB GPU) + BYOK Cloud AI with zero per-shipment commissions",
    ],
    bestForAlternative: [
      "Large enterprise retail, courier, and global conglomerate networks requiring high-touch enterprise implementations and courier/parcel last-mile fleets",
      "Organizations prioritizing custom enterprise SLAs across massive multi-country parcel hubs",
    ],
    rows: [
      {
        dimension: "Pricing Transparency",
        zaftys: "Public flat: $0 Solo, $79/mo Dom Team, $179/mo EXIM Team",
        alternative: "Custom enterprise sales-quoted licensing",
      },
      {
        dimension: "Ocean & Air Tracking Model",
        zaftys: "BYOC (DCSA v3.0 & IATA ONE Record) at $0 markup + optional $1.50 fallback",
        alternative: "Enterprise visibility suite pricing",
      },
      {
        dimension: "AI Execution & Token Cost",
        zaftys: "Local NAN-C AI (4–16 GB / 24–32 GB GPU, $0 per-token cloud API fees locally) + Managed Credits + BYOK",
        alternative: "Cloud-hosted enterprise AI modules",
      },
      {
        dimension: "India Road & Bilty Counter",
        zaftys: "Native GST LR/Bilty Print Studio, Party vs Hire dual ledger & TranZfort",
        alternative: "Stronger focus on enterprise retail, courier, and 3PL control towers",
      },
      {
        dimension: "Zero-Login Free Tools",
        zaftys: "24 free India & Global EXIM/dispatch calculators & zero-watermark PDF generators",
        alternative: "Demo-gated enterprise platform",
      },
    ],
    faqs: [
      {
        question: "What does BYOC mean in ZAFTYS International EXIM TMS?",
        answer:
          "Bring Your Own Carrier (BYOC) lets you plug your own ocean and air carrier API credentials into ZAFTYS's pre-built DCSA v3.0 and IATA ONE Record adapters at $0 aggregator markup.",
      },
      {
        question: "Does ZAFTYS lock features if Cloud AI credits run out?",
        answer:
          "No. Core dispatch, Print Studio, tracking, billing, and local data-sovereign NAN-C AI stay 100% functional even at zero cloud AI credit balance.",
      },
    ],
    relatedLinks: [
      { label: "Explore International EXIM TMS", to: paths.eximTms },
      { label: "All TMS Software Alternatives India", to: paths.alternatives.tmsIndia },
      { label: "ZAFTYS Pricing ($0 Solo · $79/$179)", to: paths.pricing },
    ],
  },
  {
    path: paths.compare.vsTally,
    slug: "zaftys-vs-tally-for-transport",
    badge: "Transport Accounting · TMS + Tally Connector",
    seoTitle: "Tally vs Dedicated Transport Bilty & TMS Software | ZAFTYS",
    seoDescription:
      "Why Tally alone struggles with LR/Bilty printing, attached truck-hire challans & POD holds, and how $0 Solo ZAFTYS TMS pairs cleanly with Tally.",
    h1: "ZAFTYS TMS vs Tally-Only Transport Billing: Run Dispatch in TMS, Books in Tally",
    lead:
      "Tally is the gold standard for statutory Indian accounting, but it was never built to manage daily truck indents, 3-copy LR/Bilty counters, attached truck-owner hire challans, or POD-gated balance holds. Use ZAFTYS TMS for operations and export clean vouchers to Tally.",
    alternativeName: "Tally + Excel / WhatsApp Only",
    bestForZaftys: [
      "Transport agencies issuing 10–500+ LRs/month who want auto-numbered A4/thermal Biltys tied directly to GST Freight Bills",
      "Offices managing both Party Receivable ledgers and Attached Truck-Owner Hire Challans (advances, diesel slips, shortage holds, balance release on POD)",
      "Teams that want to keep their CA on Tally while eliminating manual re-typing via Tally Connector exports",
    ],
    bestForAlternative: [
      "Final statutory GST returns, balance sheets, audit trails, and CA compliance, which is why ZAFTYS exports to Tally rather than asking you to replace it",
    ],
    rows: [
      {
        dimension: "LR / Bilty Counter & Printing",
        zaftys: "Native A4 3-copy, 2-up A5 & thermal Bilty Print Studio with saved GSTINs",
        alternative: "Manual Excel/Word templates or costly third-party Tally TDL hacks",
      },
      {
        dimension: "Dual-Ledger (Party vs Truck Hire)",
        zaftys: "One trip auto-links Party Freight Bill + Truck Hire Challan & advances",
        alternative: "Double manual voucher entry; easy to miss diesel slips or detention",
      },
      {
        dimension: "POD-Gated Balance Release",
        zaftys: "Locks final truck hire payout until clean ePOD upload & shortage check",
        alternative: "No native trip-stage or mobile ePOD workflow",
      },
      {
        dimension: "e-Way Bill & Compliance Alerts",
        zaftys: "Part-B expiry & RC/permit alerts tied directly to active trips",
        alternative: "Manual portal checks outside accounting software",
      },
      {
        dimension: "Cost to Start",
        zaftys: "$0 Solo forever (+ local NAN-C AI) · $79/mo 5-seat Team",
        alternative: "Tally license + recurring manual clerical rework & missed detention",
      },
    ],
    faqs: [
      {
        question: "Do I have to stop using Tally if I adopt ZAFTYS TMS?",
        answer:
          "No. Most Indian transporters keep Tally for final books and CA filings while running daily dispatch, LR/Bilty printing, truck hire challans, and ePOD billing in ZAFTYS TMS, then exporting clean GST vouchers to Tally.",
      },
      {
        question: "Can I try LR/Bilty printing right now without signing up?",
        answer:
          "Yes. Open /free-tools/lr-bilty-generator to create and download GST-compliant A4 or 3-copy LR/Bilty PDFs in your browser with zero login.",
      },
    ],
    relatedLinks: [
      { label: "Dual-Ledger Transport Accounting Guide", to: "/blog/dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan" },
      { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
      { label: "Bilty & Billing Operations Use Case", to: `${paths.useCases}/bilty-billing-operations` },
    ],
  },
  {
    path: paths.compare.tranzfortVsBlackbuck,
    slug: "tranzfort-vs-blackbuck-vahak",
    badge: "Load Board Comparison · 0% Commission India",
    seoTitle: "TranZfort vs BlackBuck & Vahak: 0% Load Board | ZAFTYS",
    seoDescription:
      "Compare 0%-commission TranZfort (20 free loads/day, 2-30 day validity, TMS One-Push) against paid load boards and commission marketplaces in India.",
    h1: "TranZfort vs BlackBuck & Vahak: 0% Commission Load Board Comparison",
    lead:
      "TranZfort is built as a permanently 0%-commission freight marketplace for Indian truck owners, fleet operators, and industrial shippers, with 20 free load posts/day (2–30 day validity), in-app chat with embedded load cards, and live One-Push Overflow from ZAFTYS TMS.",
    alternativeName: "Commission / Paid-Membership Load Boards",
    bestForZaftys: [
      "Fleet owners and highway truckers who want direct shipper FTL & return loads at strictly 0% commission with no forced paid memberships",
      "Shippers and transport offices posting up to 20 loads/day free with 2–30 day validity and structured in-app booking approvals",
      "ZAFTYS TMS operators pushing unallocated indents straight to TranZfort in one click",
    ],
    bestForAlternative: [
      "Operators specifically looking for bundled third-party FASTag financing, fuel cards, or tyre/GPS credit ecosystems tied to a marketplace membership",
    ],
    rows: [
      {
        dimension: "Commission on Booked Loads",
        zaftys: "0% commission forever ($0 Always Free)",
        alternative: "Often monetized via brokerage spreads, paid memberships, or lead unlocks",
      },
      {
        dimension: "Free Daily Load Posting",
        zaftys: "Up to 20 free load posts/day with 2–30 day validity",
        alternative: "Frequently capped or gated behind recurring subscription tiers",
      },
      {
        dimension: "TMS Integration",
        zaftys: "Live One-Push Overflow from ZAFTYS TMS to 0%-commission TranZfort",
        alternative: "Standalone mobile load board separate from your office TMS & bilty",
      },
      {
        dimension: "Negotiation & Clarity",
        zaftys: "In-app chat with embedded load cards + 1-tap booking approve/reject",
        alternative: "Often relies on cold phone calls and unlogged WhatsApp threads",
      },
      {
        dimension: "Low-Bandwidth Android UX",
        zaftys: "Lightweight Android app with Hindi/English voice read-aloud (TTS)",
        alternative: "Heavier multi-product super-apps",
      },
    ],
    faqs: [
      {
        question: "Is TranZfort really 0% commission for both shippers and truckers?",
        answer:
          "Yes. Listing and search are free, and TranZfort charges 0% commission on loads booked through the app (up to 20 free loads/day with 2–30 day validity). Freight rates and payment terms are agreed directly between shipper and transporter.",
      },
      {
        question: "Is ZAFTYS TMS inside the TranZfort Play Store app?",
        answer:
          "No, TranZfort (Android load marketplace) and ZAFTYS TMS (app.zaftys.com full dispatch, bilty & accounting OS) are paired products. TMS workspaces are activated via app.zaftys.com/request-access and support live One-Push Overflow publishing directly to TranZfort.",
      },
    ],
    relatedLinks: [
      { label: "Explore TranZfort Marketplace", to: paths.network.tranzfort },
      { label: "Return Load App for Truckers", to: `${paths.useCases}/return-load-truckers` },
      { label: "All TMS Software Alternatives India", to: paths.alternatives.tmsIndia },
    ],
  },
] as const;

export const compareByPath = new Map(comparePages.map((p) => [p.path, p]));
