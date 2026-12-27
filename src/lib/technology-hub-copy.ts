/**
 * /zaftys-tms - Platform landing for ZAFTYS-TMS & ZAFTYS-OS.
 * Reflects verified capabilities in 09-MICROSCOPIC-SYSTEM-BLUEPRINT.md.
 */

import { paths } from "@/lib/site-paths";

export const technologyHubCopy = {
  hero: {
    badge: "ZAFTYS-TMS & ZAFTYS-OS · Domestic Road & Global EXIM",
    h1: "The 150-Screen AI Transport OS Built on an Immutable Truth Spine.",
    lead: "Dispatch domestic FTL/PTL, run multi-leg Ocean/Air/Rail EXIM, enforce SHA-256 rate locks, print 5 doc kinds across 7 paper sizes, run QR yard gates, manage tyres & maintenance, hire drivers, and run NAN-C AI locally, at 0% per-trip commission.",
  },
  scaleStrip: [
    { value: "150", label: "Live UI Screens" },
    { value: "322", label: "Fail-Closed RBAC APIs" },
    { value: "82", label: "Postgres Tables (FORCE RLS)" },
    { value: "46", label: "NAN-C AI Tools" },
    { value: "7", label: "Zero-Login Portals" },
    { value: "0.00%", label: "DB-Locked Commission" },
  ],
  truthSpine: {
    eyebrow: "ZAFTYS-OS Truth Spine",
    h2: "What makes ZAFTYS-TMS different from legacy transport software?",
    answer:
      "ZAFTYS-TMS combines 150 live operational screens and 322 fail-closed RBAC APIs with a database-enforced Truth Spine: SHA-256 rate snapshots freeze automatically on dispatch, Postgres triggers block silent edits on the double-entry Khata ledger, 5 pre-flight guards verify vehicle docs, driver DL, margin, e-Way Bill, and payload before departure, and 7 zero-login portals eliminate WhatsApp tracking chaos.",
    pillars: [
      {
        title: "SHA-256 Rate Snapshot Freeze",
        body: "First vehicle/driver assignment automatically freezes an immutable SHA-256 rate snapshot with revision history. Every subsequent rate edit requires a mandatory audit reason.",
      },
      {
        title: "Immutable Double-Entry Ledger",
        body: "Database triggers reject silent UPDATE and DELETE mutations on rate snapshots, ledger entries, and dispatch events. Corrections happen strictly via reversal journals.",
      },
      {
        title: "5-Rule Dispatch Pre-Flight Gate",
        body: "Blocks departures automatically for expired vehicle docs, expired driver DL, negative margin, missing/expired e-Way Bill, or payload overload, with audited admin overrides.",
      },
    ],
  },
  intro: {
    eyebrow: "Platform Foundations",
    h2: "Built for real freight desks across India & global EXIM lanes",
    lead: "Operators run domestic plants, weighbridges, port terminals, and multi-branch billing on one unified platform, paired with TranZfort 0% overflow, free driver hiring, and proprietary 3-tier NAN-C AI.",
    pillars: [
      {
        title: "USD Flat Pricing · $0 Solo",
        body: "$0/mo forever for 1 user with local NAN-C AI. Scale to 5-seat Domestic Team ($79/mo) or International EXIM Team ($179/mo) with 0% per-shipment commissions.",
      },
      {
        title: "Unified Domestic + EXIM Spine",
        body: "Execute 1-leg domestic road trips and multi-leg Ocean/Air/Rail EXIM shipments with 3D container loading, BYOC DCSA 3.0 / ONE Record, and demurrage clocks.",
      },
      {
        title: "Proprietary 3-Tier NAN-C AI",
        body: "46 operational tools, 0-credit fast paths, 5 Copilot Playbooks, 24-hour undo, and a < 1s kill-switch across NAN-C Cloud, Core (On-Prem), and Edge (Mobile).",
      },
      {
        title: "6 Roles · 6 Region Packs",
        body: "Role-based access across Admin, Dispatcher, Fleet Manager, Accounts, Client, and Partner, with region defaults for IN, US, UK, EU, GCC, and Global.",
      },
    ],
  },
  workflow: {
    eyebrow: "Connected workflow",
    h2: "From indent to immutable ledger without leaving the trip",
    lead: "Every operational milestone writes back to one canonical trip record powering live analytics, 3-way freight audits, and NAN-C AI playbooks.",
    steps: [
      "Order & Quote",
      "5-Rule Pre-Flight",
      "Rate Freeze (SHA-256)",
      "Dispatch / YMS Gate",
      "Live Map & Portals",
      "OCR Weighbridge / Slip",
      "Delivery & ePOD",
      "Double-Entry Khata",
      "GST / TDS & Tally",
      "Analytics & ESG",
    ],
  },
  modules: [
    {
      id: "tms",
      title: "Command Center, Dispatch & Keyboard Velocity",
      status: "Available",
      lead: "Plan, dispatch, track, and close out transportation from one keyboard-first operational desk. Switch cleanly between Classic (150 screens) and Agentic (NAN-C) modes.",
      points: [
        "Table, Kanban & Map views with bulk BFS multi-hop status moves",
        "High-velocity shortcuts: Cmd/Ctrl+K palette, N (new), J/K (rows), A (assign), P (print), ?",
        "Morning Digest & live exception queues instead of scattered WhatsApp threads",
        "Dual-mode Classic ↔ Agentic workspace with live Approvals badge",
      ],
      image: "/images/tms/2026-command-center.webp",
      imageAlt: "ZAFTYS TMS Command Center with operational KPIs",
      caption: "Command Center · ZAFTYS TMS",
      cta: { label: "Sign in / Request access", path: paths.login },
      secondaryCta: { label: "View Pricing ($0 Solo · $79/$179 Team)", path: paths.pricing },
    },
    {
      id: "yms-hub",
      title: "Yard (YMS), Hub, Cross-Dock & Reverse Logistics",
      status: "Available",
      lead: "Control dock queues, gate check-ins, godown receiving, and reverse orders without spreadsheets or paper registers.",
      points: [
        "80mm thermal QR gate-passes & 4-digit Guard PIN kiosk (/gate/[token])",
        "Hub / CFS GRN & WHR piece receiving, OS&D checks & returnable asset ledger",
        "RTO reverse orders, 3-stop CVRP route solver & 3D LIFO load planning",
        "24×7 dual-signed Shift Handoff Cockpit between outgoing & incoming dispatchers",
      ],
      image: "/images/tms/2026-dispatch-board.webp",
      imageAlt: "ZAFTYS TMS Dispatch board for yard and hub coordination",
      caption: "Dispatch & Yard · ZAFTYS TMS",
      cta: { label: "Contract Logistics & YMS", path: paths.logistics.contract },
    },
    {
      id: "print-studio",
      title: "Print Studio: 5 Doc Kinds × 7 Paper Sizes",
      status: "Available",
      lead: "Issue branded, immutable operational documents tied directly to live trips, even when branch Wi-Fi drops.",
      points: [
        "5 domestic kinds: LR, Bilty, Broker Slip, Memo & Challan (+ EXIM Invoice & Packing List)",
        "7 paper sizes: A5 landscape/portrait, A4 portrait, A4 2-up, US Letter, 80mm thermal & Dot-Matrix A5",
        "3 zero-AGPL templates (Classic, Modern, Compact), 4 accents & 1–4 labeled copies",
        "Offline branch doc-series leasing so evening counter dispatch never stops",
      ],
      image: "/images/tms/2026-print-studio.webp",
      imageAlt: "ZAFTYS Print Studio generating branded LR and Bilty templates",
      caption: "Print Studio · 5 doc kinds × 7 paper sizes",
      cta: { label: "Explore Print Studio", path: paths.documents },
    },
    {
      id: "finance",
      title: "Financial Core: GTA GST, TDS, Khata & Tally",
      status: "Available",
      lead: "Exact integer-math tax and accounting built specifically for Indian transport operations and global multi-currency billing.",
      points: [
        "GTA GST engine (SAC 996511): RCM 5%, FCM 5/12/18%, exempt, CGST+SGST vs IGST & GSTR-1 CSV",
        "TDS engine: § 194C (1%/2% from PAN), § 194C(6) nil-TDS <=10-truck gate & § 206AA 20% check",
        "Trip P&L & Party/Driver Khata across 10 ledger kinds and 5 payment modes (cash/UPI/bank/fuel/FASTag)",
        "Formula-safe Tally XML/CSV export + live Tally loopback bridge in Windows Desktop App",
      ],
      image: "/images/tms/2026-billing-gst.webp",
      imageAlt: "ZAFTYS TMS GST billing, TDS, and immutable Khata ledger screen",
      caption: "Financial Core · GTA GST, TDS & Khata",
      cta: { label: "ZAFTYS vs Tally-Only", path: paths.compare.vsTally },
    },
    {
      id: "fleet",
      title: "Fleet, Tyre CPK & Preventive Maintenance",
      status: "Available",
      lead: "Track every truck, trailer, tyre, fuel fill, fault, and compliance expiry inside the same database dispatch reads from.",
      points: [
        "Serialized axle-position tyre lifecycle, anti-swap audit & retread CPK tracking",
        "Maintenance work orders, fault reports, parts inventory & preventive schedules",
        "Per-fill fuel transaction logs & consumption reports",
        "Vehicle & driver compliance alerts feeding the 5-rule dispatch pre-flight gate",
      ],
      image: "/images/tms/2026-fleet-compliance.webp",
      imageAlt: "ZAFTYS TMS Fleet compliance, vehicle docs, and preventive alerts screen",
      caption: "Fleet & Compliance · ZAFTYS TMS",
      cta: { label: "Fleet Management", path: paths.technology.fleetManagement },
    },
    {
      id: "tranzfort-hiring",
      title: "TranZfort 0% Bridge & Driver Hiring Desk",
      status: "Available",
      lead: "Manage marketplace capacity and hire verified commercial drivers straight from your TMS without double data entry.",
      points: [
        "1-push Super Load overflow tagged at 0.00% commission (DB-enforced)",
        "Unified Action Inbox for TranZfort bids, bookings, POD proofs & Driver Jobs",
        "Live Driver Hiring desk (/network/jobs): private 5-min DL photo viewer & call controls",
        "1-click '+ Add to TMS Fleet' onboarding once a driver applicant is marked Hired",
      ],
      image: "/images/tms/visual-tranzfort-bridge.webp",
      imageAlt: "TranZfort Android app: dashboard, Super Loads feed, and in-app chat with pinned load card",
      caption: "TranZfort 0% Bridge · Dashboard, Super Loads & Chat",
      cta: { label: "Explore TranZfort & Hiring", path: paths.network.tranzfort },
    },
    {
      id: "tracking",
      title: "EXIM Multi-Leg, Visibility Tower & Carbon/ESG",
      status: "Available",
      lead: "Run domestic road legs alongside Ocean, Air & Rail EXIM, with live GPS replay, Cold-Chain telemetry, Voice CX, and Scope 1–3 emissions.",
      points: [
        "Live Map, historical GPS Journey Replay & 7 zero-login public token portals",
        "BYOC DCSA v3.0 Ocean & IATA ONE Record Air tracking ($0 aggregator markup)",
        "Cold-Chain GDP / Arrhenius MKT & 11-language Voice CX Tower",
        "Built-in Scope 1–3 Carbon/ESG reporting for enterprise shipper audits",
      ],
      image: "/images/tms/visual-exim-visibility.webp",
      imageAlt: "Global EXIM multimodal logistics: container ship, port gantry cranes, freight trucks, and cargo aircraft",
      caption: "EXIM Multi-Leg & Visibility Tower",
      cta: { label: "Tracking & Visibility", path: paths.technology.tracking },
      secondaryCta: { label: "International EXIM TMS", path: paths.eximTms },
    },
    {
      id: "apis",
      title: "Logistics APIs, Webhooks & Enterprise Security",
      status: "Available",
      lead: "322 fail-closed RBAC API routes with PostgreSQL FORCE RLS, HMAC-SHA256 webhooks, and an external MCP server for enterprise IT teams.",
      points: [
        "HMAC-SHA256 inbound/outbound webhooks with 5-minute replay guard & DLQ replay",
        "Pre-built integrations: Traccar, Fleetbase, Telematics, Tally & S3/R2 storage",
        "Immutable hash-chained audit logs & 6 strict RBAC roles",
        "External MCP Server (/api/mcp) & BYOK AI vault for enterprise governance",
      ],
      image: "/images/banners/nan-c-banner-poster.webp",
      imageAlt: "ZAFTYS enterprise API governance, RBAC guardrails, and zero-egress NAN-C security",
      caption: "APIs, Webhooks & Enterprise Security",
      cta: { label: "Logistics APIs & Security", path: paths.technology.apis },
    },
  ],
  publicPortals: [
    { name: "Live Tracking", path: "/track/[token]", desc: "Zero-login shipper shipment status & map" },
    { name: "Driver Trip Link", path: "/driver/[token]", desc: "No app install for trip updates & POD" },
    { name: "Guard Gate Kiosk", path: "/gate/[token]", desc: "4-digit PIN QR dock check-in" },
    { name: "Client Quote", path: "/quote/[token]", desc: "Accept or review freight quotes" },
    { name: "Carrier RFQ", path: "/rfq/[token]", desc: "Collect carrier bids cleanly" },
    { name: "Dispute Portal", path: "/dispute/[token]", desc: "Structured evidence & resolution" },
    { name: "Client Access", path: "/c/[token]", desc: "Branded customer read-only view" },
  ],
  buyers: {
    eyebrow: "Who it is for",
    h2: "Shippers, fleets, forwarders & IT leaders on one stack",
    items: [
      {
        title: "Shippers & industrial plants",
        body: "Zero-login tracking, QR yard gates, 5-rule dispatch preflight, 3-way freight audits, and Scope 1–3 Carbon/ESG reporting.",
      },
      {
        title: "Fleet, 3PL & transport offices",
        body: "Print Studio (5×7 formats), GST/TDS/Khata, Tyre CPK, Maintenance, TranZfort 0% overflow, and Driver Hiring in one workspace.",
      },
      {
        title: "EXIM forwarders & IT teams",
        body: "BYOC DCSA 3.0 & ONE Record, 322 fail-closed APIs, FORCE RLS, and air-gapped NAN-C Core with a Schema-Validation PoV.",
      },
    ],
  },
  live: {
    eyebrow: "Production",
    h2: "Live today at app.zaftys.com",
    lead: "Powering live industrial corridors, owned fleet execution, TranZfort overflow, and driver hiring every day.",
    points: [
      "150 live operational screens across Domestic Road & EXIM",
      "Windows Desktop App (Tauri v2) verified with browser OAuth & Tally loopback bridge",
      "Immutable SHA-256 rate freeze & double-entry ledger enforced in Postgres",
      "Driver Hiring desk live at /network/jobs with private 5-min DL photo viewer",
    ],
    primary: { label: "Login at app.zaftys.com", path: paths.login },
    secondary: { label: "Book a demo", path: `${paths.contact}?intent=demo` },
  },
  faqs: [
    {
      question: "Is ZAFTYS-TMS a live production platform?",
      answer:
        "Yes. ZAFTYS-TMS runs daily at app.zaftys.com with 150 UI screens, 322 fail-closed RBAC API routes, and 82 Postgres tables enforced with FORCE RLS. Request a demo or activate $0 Solo via WhatsApp/Email.",
    },
    {
      question: "What is the ZAFTYS-OS Truth Spine?",
      answer:
        "The Truth Spine enforces database-level immutability: SHA-256 rate snapshots freeze automatically on first dispatch assignment, Postgres triggers reject silent UPDATE/DELETE edits on the double-entry ledger, and corrections occur strictly through reversal journals.",
    },
    {
      question: "How many operational tools does NAN-C execute inside ZAFTYS-TMS?",
      answer:
        "NAN-C executes 46 live, schema-validated tools across shipments, fleet compliance, Print Studio, Trip P&L/invoices, TranZfort bridge, maintenance, and EXIM (D&D, sanctions, HS tariffs, watchdogs), with 0-credit fast paths, 24-hour undo, and a < 1s kill-switch.",
    },
    {
      question: "Do customers, drivers, or gate guards need to install an app?",
      answer:
        "No. ZAFTYS-TMS generates 7 zero-login public token portals: Live Tracking (/track), Driver Trip Link (/driver), Guard PIN Gate Kiosk (/gate), Client Quote (/quote), Carrier RFQ (/rfq), Dispute Portal (/dispute), and Client Access (/c).",
    },
    {
      question: "Can we keep our accounting in Tally while running dispatch in ZAFTYS-TMS?",
      answer:
        "Yes. Export formula-safe Tally XML/CSV vouchers directly from the web app, or use the live Tally loopback bridge built into the Windows Desktop App (Tauri v2). Indian GTA GST (SAC 996511, GSTR-1 CSV) and TDS (194C, 194C(6), 206AA) are calculated deterministically.",
    },
    {
      question: "Can we hire commercial drivers directly from ZAFTYS-TMS?",
      answer:
        "Yes. Verified orgs post driver vacancies from /network/jobs (live today), inspect applicant availability, HMV status, and optional private DL photos (5-min signed URLs), call directly, and onboard hired drivers into /fleet/drivers in one click ('+ Add to TMS Fleet').",
    },
    {
      question: "Does ZAFTYS-TMS support International EXIM shipments?",
      answer:
        "Yes. Manage multi-leg Ocean, Air, Rail, and domestic road legs on one shipment graph with BYOC DCSA v3.0 & IATA ONE Record adapters ($0 aggregator markup), 3D container loading, demurrage clocks, and a free Trade Data Mirror.",
    },
    {
      question: "How is ZAFTYS-TMS priced?",
      answer:
        "All published plans are flat USD monthly pricing with 0% per-trip commissions: $0/mo Solo forever (Domestic or EXIM), $79/mo Domestic Team (5 seats), $179/mo EXIM Team (5 seats), Enterprise from $399/$649/mo, and custom annual On-Premise NAN-C Core licensing.",
    },
  ],
  related: {
    eyebrow: "Connected ecosystem",
    h2: "Explore the full 4-pillar ZAFTYS platform",
    links: [
      {
        name: "NAN-C AI Engine",
        path: paths.nanC,
        blurb: "3-tier Zero-GPU logistics AI, 46 tools & Schema-Validation PoV",
      },
      {
        name: "TranZfort (0% + Hiring)",
        path: paths.network.tranzfort,
        blurb: "20 free loads/day & free commercial driver hiring",
      },
      {
        name: "Print Studio & Docs",
        path: paths.documents,
        blurb: "5 doc kinds × 7 paper sizes with offline leasing",
      },
      {
        name: "International EXIM TMS",
        path: paths.eximTms,
        blurb: "BYOC DCSA 3.0, ONE Record & 3D container loading",
      },
    ],
  },
  finalCta: {
    h2: "Activate your workspace or book a live walkthrough",
    lead: "Start $0 Solo forever (USD pricing, 0% commissions) or request a guided demo / NAN-C Schema-Validation PoV.",
    primaryLabel: "Book a TMS demo",
    secondaryLabel: "Login at app.zaftys.com",
    secondaryPath: paths.login,
  },
} as const;

export const technologyDemoMail = {
  subject: "ZAFTYS TMS demo request",
  body: "Hi ZAFTYS,\n\nI want to book a demo of ZAFTYS TMS.\n\nCompany:\nRole:\nUse case:\n\n",
} as const;
