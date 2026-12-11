/** Locked homepage copy - sections map to src/components/home/* */
/** No em dash, en dash, or spaced hyphen used as a dash. */

export const homeCopy = {
  hero: {
    badge: "Domestic 3PL & Brokerage · Domestic AI TMS · International EXIM AI TMS",
    h1: ["Real Freight.", "Global AI TMS.", "Zero Commissions."],
    lead:
      "We run domestic 3PL, contract logistics, and freight brokerage—and ship the chat-first AI TMS that powers both Domestic Road and International EXIM freight. Start $0 Solo forever with unlimited free local NAN-C AI; scale to 5-seat Team from $79/mo (Domestic) or $179/mo (EXIM).",
    tagline: "Domestic 3PL & Broker · $0 Solo Dom & EXIM AI TMS · Unlimited Local NAN-C · Always-Free TranZfort",
    heroImageAlt: "ZAFTYS commercial trucks, global EXIM containers, and AI transport management platform",
  },
  operatingModel: {
    eyebrow: "One operational desk",
    h2: "We move freight. We run the desk.",
    lead:
      "One commercial relationship. Owned capacity and network capacity stay labeled. Own vs Network never blended.",
    supporting:
      "Not a broker that vanishes after booking. Not software built by people who have never waited at a weighbridge.",
    tagline: "A named desk on the trip - from allotment through POD.",
    flowLabel: "How capacity comes together on your lane",
  },
  industries: {
    eyebrow: "Who we serve",
    h2: "Industries we haul for",
    lead: "That operating model runs across heavy industrial verticals. Different cargo and truck class, same desk.",
  },
  platform: {
    eyebrow: "ZAFTYS AI TMS · Domestic Road & International EXIM",
    h2: "Free Domestic & International AI TMS. Unlimited Local NAN-C AI.",
    lead: "Run Domestic FTL/PTL road ops and International Ocean, Air, and Rail EXIM on one unified chat-first AI TMS. Start at $0/mo Solo forever with unlimited local running NAN-C AI—or scale to 5-seat Team with Cloud AI, BYOK & BYOC from $79/mo (Domestic) or $179/mo (International).",
    tms: {
      badge: "$0 Solo Forever · $79/mo Dom · $179/mo EXIM",
      h3: "One chat-first AI Transport OS for Domestic Road and Global EXIM.",
      lead: "Dispatch domestic trucks, print 3-copy LR/Biltys, plan 3D container loads, track DCSA 3.0 & IATA ONE Record legs, and run unlimited local NAN-C AI on 4–12 GB RAM devices at $0 token burn.",
      bullets: [
        "$0/mo Solo forever (Domestic & International EXIM) + unlimited free local NAN-C AI",
        "$79/mo Domestic Team & $179/mo International Team (5 seats + Cloud AI + BYOK + BYOC)",
        "0% per-shipment commissions + 1-click overflow to always-free TranZfort",
      ],
    },
  },
  network: {
    eyebrow: "TranZfort · 0% Commission Marketplace",
    h2: "ZAFTYS operates. TranZfort connects at 0% commission.",
    lead: "Stop losing 10-24% on hidden brokerage margins. Post 20 loads a day for free with 2 to 30-day validity directly on TranZfort with zero hidden fees and zero forced memberships.",
    tranzfort: {
      badge: "TranZfort · 0% Commission · Free",
      h3: "20 free loads/day. 2 to 30-day validity. Zero hidden fees.",
      lead: "Built for mid-range Android phones. In-app chat with embedded load cards, one-click booking approvals, LR/POD uploads, and Hindi/English voice read-aloud.",
    },
  },
  insights: {
    eyebrow: "Tools & Intelligence",
    h2: "Free calculators and insights from operations",
    lead: "Browser-local Indian logistics tools (no login), plus analytics and market reports built on freight we move.",
    freeTools: {
      title: "8 Free Logistics Tools",
      description: "No-login LR/Bilty PDF Maker, 32ft SXL/MXL, Axle GVW, Freight Rate & GTA GST calculators",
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
    h2: "Move freight or activate your Free Domestic & International AI TMS.",
    lead: "Verify via Email or WhatsApp to activate $0 Solo Domestic or EXIM TMS with unlimited local NAN-C AI, scale to Team from $79/mo, or book 3PL & brokerage capacity with our desk.",
  },
} as const;

export const homeQuoteEmail = {
  label: "Request Transportation",
  subject: "Freight quote request",
  body: "Hi ZAFTYS,\n\nI'd like to request transportation capacity.\n\nFrom:\nTo:\nLoad type:\nTimeline:\n\n",
  bodyShort: "Hi ZAFTYS,\n\nI'd like to request transportation capacity.\n\n",
} as const;
