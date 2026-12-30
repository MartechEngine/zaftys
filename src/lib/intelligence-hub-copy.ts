/**
 * /intelligence hub - product-complete logistics intelligence.
 * Ops-first; capabilities labeled Available / Beta / Research.
 * No invented market rates or fake KPI counts.
 * No em dash, en dash, or spaced hyphen used as a dash.
 */

import { paths } from "@/lib/site-paths";

export type IntelStatus = "Available" | "Beta" | "Research";

export const intelligenceHubCopy = {
  hero: {
    badge: "Logistics Intelligence",
    h1: "Decisions from the trips you actually run.",
    lead:
      "ZAFTYS Intelligence sits directly on top of live domestic and EXIM trips inside ZAFTYS TMS: Trip & Job P&L, SHA-256 rate snapshots, 3-way freight audit, Scope 1-3 ESG, institutional research, and proprietary NAN-C AI.",
  },
  intro: {
    eyebrow: "What it is",
    h2: "A decision layer for industrial freight & EXIM desks",
    lead:
      "Built directly on top of ZAFTYS TMS so analytics match plant windows, GST/TDS ledgers, Own vs Network labeling, and multi-leg EXIM shipments.",
    pillars: [
      {
        title: "Operations analytics & BI",
        body: "Command Center KPIs, Trip P&L, Executive BI, Morning Digest, OTIF shape, and ePOD cycle time directly from live trips.",
      },
      {
        title: "Rate snapshots & 3-way audit",
        body: "SHA-256 frozen rate snapshots, ±2% weighbridge OCR audit, and Beta corridor benchmarks backed by real contract records.",
      },
      {
        title: "Trade mirror & ESG reporting",
        body: "Free Trade Data Mirror (UN/LOCODE, HS/HTS, CSL, FX), EDPMS/IDPMS/DGFT Job P&L, and Scope 1-3 Carbon/ESG emissions reporting.",
      },
      {
        title: "NAN-C AI Engine (Live)",
        body: "Proprietary 3-tier AI (Edge 4 GB+ RAM mobile, Core 4-16 GB GPU, Max 24-32 GB GPU or Cloud) with live TMS tools, 5 Copilot Playbooks, 0-credit fast paths, and < 1s kill-switch.",
      },
    ],
  },
  buyers: {
    eyebrow: "Who it is for",
    h2: "Built for people who own the lane, not a slide deck",
    items: [
      {
        title: "Shippers and manufacturers",
        body: "See corridor reliability, detention pressure, and carrier score without calling the control room for every status.",
      },
      {
        title: "Fleet and 3PL operators",
        body: "Dispatch KPIs, empty-km pressure, and partner performance on the same stack ZAFTYS runs internally.",
      },
      {
        title: "Procurement and logistics heads",
        body: "Lane cost context and market reports to support contract vs spot decisions. Not a substitute for your negotiated rate.",
      },
    ],
  },
  modules: [
    {
      id: "analytics",
      title: "Operations Analytics",
      status: "Available" as IntelStatus,
      lead:
        "KPI dashboards and drill-downs on transportation ZAFTYS executes. Lane reliability, cost against trip records, owned fleet vs labeled network, and delivery close-out.",
      points: [
        "Corridor transit and exception patterns from live trip history",
        "Owned fleet and partner performance measured separately",
        "Cost views tied to dispatch and billing records where TMS is live",
        "Shipper and operator views from the same operational truth",
      ],
      image: "/images/tms/2026-command-center.webp",
      imageAlt: "ZAFTYS TMS Command Center with operational KPIs",
      cta: { label: "Explore ZAFTYS Analytics", path: paths.intelligence.analytics },
    },
    {
      id: "control",
      title: "Exception and control views",
      status: "Available" as IntelStatus,
      lead:
        "Visibility only helps if the desk can act. Intelligence surfaces delay, deviation, and gate pressure from ZAFTYS TMS shipments and live map, then hands the trip back to dispatch.",
      points: [
        "Shipment list and status aligned to the trip lifecycle",
        "Live map for active contracted moves",
        "Exception queues instead of scattered WhatsApp threads",
        "Same system our central dispatch desk uses on company trips",
      ],
      image: "/images/tms/2026-shipments-lifecycle.webp",
      imageAlt: "ZAFTYS TMS Shipments screen with live load status",
      cta: { label: "See tracking and TMS", path: paths.technology.tracking },
      secondaryCta: { label: "Open ZAFTYS TMS", path: paths.technology.tms },
    },
    {
      id: "freight-rates",
      title: "Freight Rate Intelligence",
      status: "Beta" as IntelStatus,
      lead:
        "Lane-level rate context for corridors you operate. Built from operational and commercial records, not a scraped national average you cannot defend in a plant meeting.",
      points: [
        "Corridor rate movement over time for lanes in your program",
        "Context for contract renewals and spot overflow decisions",
        "Linked to trip data where ZAFTYS TMS is deployed",
        "Explicitly Beta: early access, phased corridors, labeled limits",
      ],
      image: "/images/intelligence/freight-rate-intelligence.webp",
      imageAlt: "ZAFTYS Freight Rate Intelligence dashboard with lane rates, trends, and alerts",
      cta: { label: "Freight rate intelligence", path: paths.intelligence.freightRates },
    },
    {
      id: "market",
      title: "Market Intelligence",
      status: "Available" as IntelStatus,
      lead:
        "Institutional research on logistics markets and digital freight matching. Open a preview, unlock the full PDF with a company email.",
      points: [
        "Global logistics market outlook reports",
        "Digital freight matching research",
        "Ops-informed framing, not generic SEO summaries",
        "Also linked from blog deep research on plant TAT, ePOD, and FTL",
      ],
      image: "/images/reports/global-logistics-market-2027-2036-preview.webp",
      imageAlt: "ZAFTYS Analytics market report cover preview",
      cta: { label: "Browse market reports", path: paths.reports },
      secondaryCta: { label: "Market intelligence page", path: paths.intelligence.marketIntelligence },
    },
    {
      id: "ai",
      title: "NAN-C Logistics AI Engine",
      status: "Available" as IntelStatus,
      lead:
        "Proprietary 3-tier AI (NAN-C Edge mobile, Core 4-16 GB GPU, Max 24-32 GB GPU or Cloud) engineered strictly for logistics schemas, deterministic tool-calling, and local document OCR with zero data egress.",
      points: [
        "Live operational TMS tools, 5 Copilot Playbooks & 24-hour undo",
        "Schema-validated JSON payloads and 'No LLM Math' deterministic validators",
        "Air-gapped Core On-Premise license + Schema-Validation PoV for enterprises",
        "NAN-C Edge runs live and free on 4 GB+ RAM mobile phones inside TranZfort Android",
      ],
      image: "/images/tms/2026-nan-c-approve.webp",
      imageAlt: "NAN-C AI approval guardrails and human-in-the-loop controls in ZAFTYS TMS",
      cta: { label: "Explore 3-Tier NAN-C AI", path: paths.nanC },
    },
  ],
  dataFoundation: {
    eyebrow: "Data foundation",
    h2: "Intelligence is only as good as the trip record",
    lead:
      "Industry platforms promise predictive ETAs and lane benchmarks. Those only hold if indent, gate, weigh, GPS, ePOD, and billing land in one system. ZAFTYS Intelligence assumes ZAFTYS TMS on contracted trips.",
    points: [
      "Dispatch and trip lifecycle from app.zaftys.com",
      "Own fleet and labeled TranZfort overflow kept distinct in reporting",
      "Plant and port windows treated as first-class events, not a single map pin",
      "No invented corridor counts or blended owned fleet tallies on marketing pages",
    ],
    ctaTms: { label: "See ZAFTYS TMS", path: paths.technology.tms },
    ctaLogistics: { label: "Logistics services", path: paths.logistics.hub },
  },
  honesty: {
    eyebrow: "How we label capability",
    h2: "Available. Beta. Research. Say it on the page.",
    items: [
      {
        status: "Available",
        body: "In production for ZAFTYS operations and offered to customers under normal onboarding.",
      },
      {
        status: "Beta",
        body: "Early access with limited corridors or features. Limits are stated before you buy.",
      },
      {
        status: "Research",
        body: "Active development. Not sold as a finished module. Status updates before launch.",
      },
    ],
  },
  finalCta: {
    h2: "Put your corridors on a decision layer that matches the desk",
    lead: "Ask for an intelligence walkthrough, open market reports, or start from the TMS we already run.",
    primaryLabel: "Explore logistics intelligence",
    secondaryLabel: "Browse market reports",
  },
} as const;

export const intelligenceInquiryMail = {
  subject: "Logistics intelligence inquiry",
  body: "Hi ZAFTYS,\n\nI want to explore Logistics Intelligence.\n\nCompany:\nRole:\nCorridors / use case:\nModules of interest (Analytics / Rates / Reports / AI):\n\n",
} as const;
