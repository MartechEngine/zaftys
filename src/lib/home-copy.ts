/** Homepage copy - unified 4-pillar story (Freight + AI TMS + TranZfort/Hiring + 3-Tier NAN-C). No em dashes. */

export const homeCopy = {
  hero: {
    badge: "Pan-India 3PL · Global AI TMS · 0% TranZfort & Driver Hiring · NAN-C AI",
    h1: ["Real Freight.", "Best-in-Class AI TMS.", "Zero Commissions."],
    lead:
      "Asset-backed 3PL and owned fleet across pan-India industrial and port corridors, running on the same 150-screen Domestic & EXIM AI TMS, 0% TranZfort load & driver hiring network, and air-gapped NAN-C AI engine you can deploy today.",
    tagline: "$0 Solo TMS · 46 AI Tools · 0% Commission · Free Driver Hiring",
    heroImageAlt: "ZAFTYS commercial trucks, global EXIM containers, and AI transport management platform",
  },
  operatingModel: {
    eyebrow: "Pillar 1 · Managed Freight",
    h2: "We move industrial freight across pan-India corridors.",
    lead:
      "Owned fleet first across major industrial and port corridors, with labeled network overflow never silently blended.",
    supporting:
      "One commercial relationship from plant gate through weighbridge, digital ePOD, and GST/TDS billing.",
    tagline: "A named desk on every trip, backed by ZAFTYS-OS.",
    flowLabel: "How capacity comes together on your lane",
  },
  industries: {
    eyebrow: "Who we serve",
    h2: "Industries we haul for",
    lead: "Plant windows, axle compliance, and QR yard gates across India's heaviest industrial verticals.",
  },
  platform: {
    eyebrow: "Pillar 2 · ZAFTYS AI TMS (Domestic & EXIM)",
    h2: "One 150-Screen Transport OS Built on an Immutable Truth Spine.",
    lead: "Dispatch domestic FTL/PTL, run multi-leg Ocean/Air/Rail EXIM, freeze SHA-256 rate snapshots, print 5 doc kinds across 7 paper sizes, manage QR yard gates & tyres, and sync Tally, at $0/mo Solo forever, $79/mo Domestic Team, or $179/mo EXIM Team (USD, 0% commissions).",
    tms: {
      badge: "150 Screens · 322 RBAC APIs · $0 Solo",
      h3: "Best-in-class AI Transport OS + Proprietary 3-Tier NAN-C.",
      lead: "Includes immutable double-entry ledger, 5-rule dispatch preflight, 7 zero-login public portals, BYOC DCSA 3.0 / ONE Record, and NAN-C (Cloud · Core On-Prem · Edge Mobile) with 46 live tools and < 1s kill-switch.",
      bullets: [
        "$0/mo Solo forever (Domestic & EXIM) · $79/mo Dom Team · $179/mo EXIM Team (USD)",
        "46 live NAN-C AI tools · 0-credit fast paths · 5 Copilot Playbooks · 24h Undo",
        "1-push Super Load overflow to TranZfort + live Driver Hiring desk (/network/jobs)",
      ],
    },
  },
  network: {
    eyebrow: "Pillars 3 & 4 · TranZfort (0% Loads & Free Driver Hiring)",
    h2: "0% Commission Loads & Free Commercial Driver Hiring.",
    lead: "Post 20 commercial loads a day free (2 to 30-day validity), book direct return trips at 0.00% commission (DB-locked), and hire verified drivers from ZAFTYS TMS (live) or TranZfort App (v2.2). 100% free signup for drivers, no truck needed.",
    tranzfort: {
      badge: "TranZfort · 0% Commission · Free Driver Hiring",
      h3: "20 free loads/day + 10-second Driver Card (no truck or RC required).",
      lead: "In-app chat with pinned load cards, Hindi/English TTS read-aloud, private DL photo sharing (5-min signed link), and 1-click '+ Add to TMS Fleet' onboarding.",
    },
  },
  insights: {
    eyebrow: "Tools & Intelligence",
    h2: "Free calculators and insights from operations",
    lead: "24 browser-local logistics tools (no login), 57 deep-research guides, and institutional market reports.",
    freeTools: {
      title: "24 Free Logistics Tools",
      description: "No-login India & Global EXIM tools: LR/Bilty PDF, e-Way Bill, Axle GVW, CBM/DIM Weight, Commercial Invoice & Packing List",
    },
    intelligence: {
      title: "Logistics Intelligence",
      description: "Analytics, freight rates, market intelligence, and operational benchmarks",
    },
    reports: {
      title: "Market Reports",
      description: "Institutional research from ZAFTYS Analytics",
    },
  },
  finalCta: {
    h2: "Move freight, deploy ZAFTYS TMS, or book a NAN-C Schema PoV.",
    lead: "Start $0 Solo Domestic or EXIM TMS (USD pricing, 0% commission), explore air-gapped NAN-C Core On-Prem, or request industrial freight capacity.",
  },
} as const;

export const homeQuoteEmail = {
  label: "Request Transportation",
  subject: "Freight quote request",
  body: "Hi ZAFTYS,\n\nI'd like to request transportation capacity.\n\nFrom:\nTo:\nLoad type:\nTimeline:\n\n",
  bodyShort: "Hi ZAFTYS,\n\nI'd like to request transportation capacity.\n\n",
} as const;
