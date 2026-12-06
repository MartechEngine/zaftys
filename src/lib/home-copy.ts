/** Locked homepage copy - sections map to src/components/home/* */
/** No em dash, en dash, or spaced hyphen used as a dash. */

export const homeCopy = {
  hero: {
    badge: "Asset-Backed 3PL · ₹2,999/mo Agentic TMS · 0% Commission Marketplace",
    h1: ["Real Trucks.", "Real Logistics.", "Radical Transport Tech."],
    lead:
      "We move heavy industrial freight across India. We also build the software that powers it: an Agentic TMS for ₹2,999/month, the zero-commission TranZfort marketplace, and offline-first NAN-C AI.",
    tagline: "Owned Fleet First · One-Push Overflow · Zero Per-Trip TMS Commissions",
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
    eyebrow: "ZAFTYS TMS · Live SaaS",
    h2: "Enterprise Agentic TMS. ₹2,999/Month. Zero Per-Trip Commissions.",
    lead: "Stop overpaying for bloated cloud ERP. ZAFTYS TMS gives your dispatch desk A4/Thermal LR & Bilty printing, GST billing, fleet maintenance, One-Push TranZfort overflow, and offline-ready NAN-C AI with 5 seats included.",
    tms: {
      badge: "ZAFTYS TMS · ₹2,999/mo (₹25,000/yr)",
      h3: "The exact system our Amravati desk dispatches on daily.",
      lead: "Plan, dispatch, print 3-copy biltys, push overflow loads to TranZfort in one click, and run NAN-C locally on 4–12GB RAM phones or office hardware.",
      bullets: [
        "₹2,999/mo or ₹25,000/yr (Save ~30%) with 5 seats included",
        "Live One-Push Overflow: push open TMS loads to free TranZfort in 1 click",
        "Offline-ready NAN-C AI + A4/Thermal Print Studio included",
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
    h2: "Move freight or upgrade your transport OS today.",
    lead: "Start ZAFTYS TMS at ₹2,999/mo, post 20 free loads/day on TranZfort, or indent industrial capacity with our Amravati desk.",
  },
} as const;

export const homeQuoteEmail = {
  label: "Request Transportation",
  subject: "Freight quote request",
  body: "Hi ZAFTYS,\n\nI'd like to request transportation capacity.\n\nFrom:\nTo:\nLoad type:\nTimeline:\n\n",
  bodyShort: "Hi ZAFTYS,\n\nI'd like to request transportation capacity.\n\n",
} as const;
