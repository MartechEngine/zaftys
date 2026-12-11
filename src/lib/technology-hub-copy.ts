/**
 * /zaftys-tms - Platform landing for ZAFTYS TMS.
 * Ops-first. The stack we dispatch on. No invented public metrics.
 * No em dash, en dash, or spaced hyphen used as a dash.
 */

import { paths } from "@/lib/site-paths";

export const technologyHubCopy = {
  hero: {
    badge: "ZAFTYS AI TMS · Domestic Road & International EXIM · $0 Solo",
    h1: "Free Domestic & International AI TMS. Unlimited Local NAN-C.",
    lead: "Run Domestic FTL/PTL road freight and International Ocean, Air, and Rail EXIM on one Parent Shipment → Multi-Leg Graph. Start $0/mo Solo forever with unlimited local NAN-C AI, or scale to Team ($79/mo Dom · $179/mo EXIM) and Enterprise ($399/$649/mo).",
  },
  intro: {
    eyebrow: "What it is",
    h2: "Platform technology shaped by the Amravati desk",
    lead: "Peers sell generic TMS suites. We ship the stack that already runs plant windows, weighbridge loops, Own vs Network labeling, One-Push TranZfort overflow, and ePOD close-out on corridors ZAFTYS executes.",
    pillars: [
      {
        title: "$0 Solo · $79 Dom · $179 EXIM",
        body: "$0/mo forever for 1 user with unlimited local NAN-C AI (no BYOK). Scale to 5 seats + Managed Cloud AI + BYOK + BYOC on Team, or Enterprise from $399/mo.",
      },
      {
        title: "Unified Domestic + EXIM Spine",
        body: "Execute 1-leg domestic road trips and multi-leg Ocean/Air/Rail EXIM shipments with 3D container loading, DCSA 3.0 / ONE Record BYOC, and demurrage clocks.",
      },
      {
        title: "Unlimited Free Local NAN-C AI",
        body: "Chat-first MCP Agent OS running locally on 4–12 GB RAM devices at $0 token burn. Unlock Managed Cloud AI & BYOK on Team and Enterprise.",
      },
      {
        title: "Built for Indian gates",
        body: "Plant windows, multi-axle, LCV drops, Own vs Network labeling, and document checks treated as first-class events.",
      },
    ],
  },
  workflow: {
    eyebrow: "Connected workflow",
    h2: "From indent to analytics without leaving the trip",
    lead: "Every step writes back to the same movement, powering live Analytics and ready-today NAN-C AI copilot workflows.",
    steps: [
      "Order",
      "Load planning",
      "Capacity sourcing",
      "Vehicle allocation",
      "Dispatch",
      "Tracking",
      "Delivery",
      "ePOD",
      "Billing",
      "Analytics",
    ],
  },
  modules: [
    {
      id: "tms",
      title: "Command Center and dispatch",
      status: "Available",
      lead: "Plan, dispatch, track, and close out transportation from one operational system. Command Center, Dispatch, Shipments, and Live Map are the screens the desk already trusts.",
      points: [
        "Trip lifecycle from indent through billing",
        "Exception queues instead of scattered WhatsApp threads",
        "Same platform ZAFTYS dispatches on daily",
        "Shipper and operator views from one operational truth",
      ],
      image: "/images/tms/2026-command-center.webp",
      imageAlt: "ZAFTYS TMS Command Center with operational KPIs",
      caption: "Command Center · ZAFTYS TMS",
      cta: { label: "Sign in / Request access", path: paths.login },
      secondaryCta: { label: "View Pricing ($0 Solo · $79/$179 Team)", path: paths.pricing },
    },
    {
      id: "tracking",
      title: "Tracking and visibility",
      status: "Available",
      lead: "Live GPS, shipment status, and digital ePOD on contracted trips. Shippers see the load without calling the control room for every update.",
      points: [
        "Live map for active contracted moves",
        "Shipper portal for tracking and documents",
        "Digital ePOD linked to the trip record",
        "Exception visibility for desk and customer teams",
      ],
      image: "/images/tms/2026-live-map.webp",
      imageAlt: "ZAFTYS TMS Live Map with real-time GPS tracking",
      caption: "Live Map · GPS on contracted trips",
      cta: { label: "Tracking and visibility", path: paths.technology.tracking },
    },
    {
      id: "fleet",
      title: "Fleet management",
      status: "Available",
      lead: "Vehicle registry, drivers, documents, and maintenance inside the same TMS stack. Built so trucks are not stopped at the gate for expired paperwork.",
      points: [
        "Vehicle and driver records in one place",
        "Document expiry and maintenance alerts",
        "Assignment history tied to dispatch",
        "Used on ZAFTYS own fleet every day",
      ],
      image: "/images/tms/2026-dispatch-board.webp",
      imageAlt: "ZAFTYS TMS Dispatch board used with fleet assignment",
      caption: "Dispatch · fleet and trip assignment",
      cta: { label: "Fleet management", path: paths.technology.fleetManagement },
    },
    {
      id: "apis",
      title: "Logistics APIs",
      status: "Available",
      lead: "Connect trip, fleet, and visibility data with ERP and commercial systems. We only discuss endpoints that are implemented. Scope is confirmed in enterprise onboarding.",
      points: [
        "Trip data for downstream systems",
        "Status events where supported",
        "Integration planning for shippers and operators",
        "Built around real dispatch workflows, not generic middleware",
      ],
      image: "/images/tms/2026-fleet-hub.webp",
      imageAlt: "ZAFTYS TMS network view for capacity and integrations context",
      caption: "Network · capacity and partner context",
      cta: { label: "Logistics APIs", path: paths.technology.apis },
    },
  ],
  buyers: {
    eyebrow: "Who it is for",
    h2: "Shippers and operators on the same stack",
    items: [
      {
        title: "Shippers and manufacturers",
        body: "Portal tracking and ePOD without chasing driver photos. Lane performance when Analytics is in play.",
      },
      {
        title: "Fleet and 3PL operators",
        body: "Dispatch, fleet records, and trip close-out on the system ZAFTYS runs internally.",
      },
      {
        title: "Technology and IT leads",
        body: "One operational spine to connect ERP later, with API scope stated during onboarding.",
      },
    ],
  },
  live: {
    eyebrow: "Production",
    h2: "Live today at app.zaftys.com",
    lead: "Not a slideware TMS. The Amravati desk runs contracted trips on this stack.",
    points: [
      "Dispatch and trip lifecycle in production",
      "Client portal for shipment visibility and ePOD",
      "Fleet, driver, and document records on one system",
      "Plant windows, weighbridge, multi-axle, and LCV drops as first-class events",
    ],
    primary: { label: "Login at app.zaftys.com", path: paths.login },
    secondary: { label: "Book a demo", path: paths.contact },
  },
  faqs: [
    {
      question: "Is ZAFTYS TMS a live product?",
      answer:
        "Yes. ZAFTYS TMS powers ZAFTYS dispatch operations daily and is available to shippers and fleet operators via app.zaftys.com. Request a demo if you want a guided walkthrough.",
    },
    {
      question: "Who should use ZAFTYS TMS?",
      answer:
        "Shippers who need shipment visibility, and fleet operators who want dispatch, fleet records, documentation, and trip reporting in one platform. It is not limited to heavy-haul work.",
    },
    {
      question: "How is this different from generic TMS tools?",
      answer:
        "ZAFTYS TMS is shaped by our own transport desk: plant loading windows, weighbridge loops, LCV drops, multi-axle work, and TranZfort when a trip needs a partner truck.",
    },
  ],
  related: {
    eyebrow: "Connected products",
    h2: "TMS feeds Logistics Intelligence",
    links: [
      {
        name: "ZAFTYS Analytics",
        path: paths.intelligence.analytics,
        blurb: "Operations KPIs on the same trip spine",
      },
      {
        name: "Logistics Intelligence",
        path: paths.intelligence.hub,
        blurb: "Live operations analytics, rate context, and NAN-C AI",
      },
      {
        name: "Logistics services",
        path: paths.logistics.hub,
        blurb: "Capacity and contract transportation",
      },
      {
        name: "TranZfort",
        path: paths.network.tranzfort,
        blurb: "Marketplace when the lane needs network capacity",
      },
    ],
  },
  finalCta: {
    h2: "Start with the live portal",
    lead: "Log in at app.zaftys.com, or request a guided demo for your operations team.",
    primaryLabel: "Book a TMS demo",
    secondaryLabel: "Login at app.zaftys.com",
    secondaryPath: paths.login,
  },
} as const;

export const technologyDemoMail = {
  subject: "ZAFTYS TMS demo request",
  body: "Hi ZAFTYS,\n\nI want to book a demo of ZAFTYS TMS.\n\nCompany:\nRole:\nUse case:\n\n",
} as const;
