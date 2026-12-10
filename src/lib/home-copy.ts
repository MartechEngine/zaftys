/** Locked homepage copy - sections map to src/components/home/* */
/** No em dash, en dash, or spaced hyphen used as a dash. */

export const homeCopy = {
  hero: {
    badge: "Free Single-User TMS · Unlimited Local NAN-C AI · Always-Free TranZfort",
    h1: ["Real Trucks.", "Real Logistics.", "Radical Transport Tech."],
    lead:
      "We move heavy industrial freight across India and give transporters our software free: a single-user TMS with unlimited free local running NAN-C AI, the always-free TranZfort marketplace, and ₹2,999/mo Team plans (5 seats + Gemini + BYOK).",
    tagline: "Free 1-User TMS + Unlimited Local LLM · Always-Free TranZfort · Zero Per-Trip Commissions",
    heroImageAlt: "ZAFTYS commercial trucks and transport technology platform across India",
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
    eyebrow: "ZAFTYS TMS · Free for 1 User + Unlimited Local AI",
    h2: "Free Single-User TMS. Unlimited Local Running AI. Zero Commissions.",
    lead: "Stop overpaying for bloated cloud ERP or metered AI tokens. Start free forever with 1-user ZAFTYS TMS and unlimited local running NAN-C AI—complete with A4/Thermal LR & Bilty printing, GST billing, fleet maintenance, and One-Push TranZfort overflow. Scale to 5 seats + Gemini + BYOK for ₹2,999/mo.",
    tms: {
      badge: "Free for 1 User · ₹2,999/mo Team (5 Seats)",
      h3: "The exact system our Amravati desk dispatches on daily.",
      lead: "Plan, dispatch, print 3-copy biltys, push overflow loads to TranZfort in one click, and run unlimited local NAN-C AI on 4–12GB RAM phones or office PCs at ₹0 token burn.",
      bullets: [
        "₹0 forever for 1 user + unlimited free local running NAN-C AI",
        "₹2,999/mo Team: 5 seats + Local LLM + Gemini Cloud AI + BYOK",
        "Live One-Push Overflow to always-free TranZfort + A4/Thermal Print Studio",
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
    h2: "Move freight or start your Free AI Transport OS today.",
    lead: "Start free forever with single-user ZAFTYS TMS + unlimited local NAN-C AI, scale to 5 seats + Gemini + BYOK at ₹2,999/mo, or post 20 free loads/day on TranZfort.",
  },
} as const;

export const homeQuoteEmail = {
  label: "Request Transportation",
  subject: "Freight quote request",
  body: "Hi ZAFTYS,\n\nI'd like to request transportation capacity.\n\nFrom:\nTo:\nLoad type:\nTimeline:\n\n",
  bodyShort: "Hi ZAFTYS,\n\nI'd like to request transportation capacity.\n\n",
} as const;
