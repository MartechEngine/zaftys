/** Homepage copy - unified 4-pillar story (Freight + AI TMS + TranZfort/Hiring + 3-Tier NAN-C). No em dashes. */

export const homeCopy = {
  hero: {
    badge: "Pan-India 3PL · ZAFTYS Transport OS · 0% TranZfort Network",
    h1: ["Move Freight.", "Manage Every Trip.", "Zero Commissions."],
    lead:
      "Asset-backed trucking and port containers across India, run on our own Transport OS and 0% freight network—software transporters can also deploy for their fleet.",
    tagline: "Owned Fleet + Verified Overflow · $0 Solo TMS · Local NAN-C AI",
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
    verticals: [
      {
        id: "ports",
        label: "Ports & Containers",
        image: "/images/corridors/corridor-ports.webp",
        imageAlt: "Port container drayage and coastal freight corridor operations",
        sampleLane: "JNPT / Mundra -> Pune, Ahmedabad & NCR ICDs",
        defaultOrigin: "JNPT (Nhava Sheva)",
        defaultDestination: "Pune",
        defaultBodyType: "20ft / 40ft Port Container",
        specs: [
          { key: "Equipment", val: "20ft / 40ft ISO Container Chassis & Skeletal Trailers" },
          { key: "Port Coverage", val: "14 major Indian ports incl. JNPT, Mundra, Hazira & Chennai" },
          { key: "D&D Protection", val: "Last Free Day alerts, e-Gate passes & empty yard return tracking" },
          { key: "Capacity Rule", val: "Owned fleet first; verified TranZfort overflow labeled" },
        ],
      },
      {
        id: "steel",
        label: "Steel & Flatbed",
        image: "/images/corridors/corridor-steel.webp",
        imageAlt: "Heavy steel coil and industrial flatbed trailer corridor",
        sampleLane: "Raipur / Jamshedpur -> Mumbai, Pune & Chennai",
        defaultOrigin: "Raipur",
        defaultDestination: "Pune",
        defaultBodyType: "40ft Flatbed / Trailer (Steel / Coils)",
        specs: [
          { key: "Equipment", val: "40ft Flatbed, High-Bed & Semi-Lowbed Trailers (Coils, Plates, TMT)" },
          { key: "Core Clusters", val: "MH, CG, JH, OR, GJ & KA industrial steel belts" },
          { key: "Shipper Proof", val: "Weighbridge slip audit, lashing photos & 5-Rule RC/DL gate check" },
          { key: "Billing Control", val: "Rate-locked indent on dispatch with TallyPrime-ready GTA GST" },
        ],
      },
      {
        id: "mining",
        label: "Mining & Bulk",
        image: "/images/corridors/corridor-mining.webp",
        imageAlt: "Mining, ore and bulk tipper corridor logistics",
        sampleLane: "Nagpur / Chandrapur -> Raipur, Vizag & Coastal Plants",
        defaultOrigin: "Nagpur",
        defaultDestination: "Raipur",
        defaultBodyType: "Tipper / Bulker (Mining / Cement)",
        specs: [
          { key: "Equipment", val: "Hydraulic Tippers, Bulkers & 10W-18W Open High-Side Trucks" },
          { key: "Core States", val: "MH (Vidarbha), CG, MP, TS & KA mineral and cement belts" },
          { key: "Control & Audit", val: "Tonnage reconciliation, weighbridge variance lock & e-Way validation" },
          { key: "Capacity Rule", val: "Owned fleet first; verified TranZfort overflow labeled" },
        ],
      },
      {
        id: "agri",
        label: "Agri & General FTL",
        image: "/images/corridors/corridor-agri.webp",
        imageAlt: "Agricultural bulk and regional full-truckload corridor",
        sampleLane: "Indore / Amravati -> Mumbai, Surat & Hyderabad",
        defaultOrigin: "Amravati",
        defaultDestination: "Mumbai",
        defaultBodyType: "Open Body / High-Side (10W - 18W)",
        specs: [
          { key: "Equipment", val: "10W-16W Open Body, Tarpaulin-Secured FTL & Regional LCV Feeders" },
          { key: "Core Corridors", val: "MP, MH, GJ, TS & KA mandi-to-port and mill-to-market lanes" },
          { key: "Shipper Visibility", val: "Zero-login GPS tracking link shared directly with consignee" },
          { key: "Documentation", val: "Instant digital LR, e-POD upload & clean GST billing ledger" },
        ],
      },
      {
        id: "express",
        label: "Pan-India Express",
        image: "/images/corridors/corridor-trunks.webp",
        imageAlt: "Pan-India highway trunk full-truckload express corridor",
        sampleLane: "Bhiwandi / Pune -> Delhi NCR, Bengaluru & Kolkata",
        defaultOrigin: "Mumbai",
        defaultDestination: "Delhi NCR",
        defaultBodyType: "32ft Container (SXL / MXL)",
        specs: [
          { key: "Equipment", val: "32ft SXL / MXL Closed Containers & Dedicated SLA Fleet" },
          { key: "Active Network", val: "40 dedicated pan-India trunk corridors with hub handoffs" },
          { key: "Compliance Gate", val: "Automated RC, fitness, insurance, DL & e-Way expiry block" },
          { key: "Contract Mode", val: "Spot FTL placement or monthly dedicated lane RFQs" },
        ],
      },
    ],
  },
  industries: {
    eyebrow: "Who we serve",
    h2: "Industries we haul for",
    lead: "Plant windows, axle compliance, and QR yard gates across India's heaviest industrial verticals.",
  },
  platform: {
    eyebrow: "Pillar 2 · ZAFTYS Transport OS (Domestic & EXIM)",
    h2: "Dispatch, documents, EXIM clocks, and GST billing on one spine.",
    lead: "Run domestic FTL/PTL and multi-leg Ocean/Air/Rail EXIM without spreadsheets or billing re-entry. Start on $0/mo Solo forever, or upgrade to $79/mo Domestic Team and $179/mo EXIM Team at 0% commission.",
    tms: {
      badge: "Live · Domestic & EXIM Transport OS",
      h3: "Operational control from indent to final TallyPrime ledger.",
      lead: "Includes 5-rule dispatch preflight, rate-locked billing, 7 zero-login shipper/CHA tracking portals, BYOC DCSA/ONE Record connectors, and NAN-C AI with human Confirm Cards.",
      bullets: [
        "$0/mo Solo forever (Domestic & EXIM) · $79/mo Dom Team · $179/mo EXIM Team",
        "3-way freight & weighbridge audit, e-LR/Bilty Print Studio & TallyPrime XML export",
        "Local NAN-C AI ($0 per-token cloud API fees locally) + 24h Undo & < 1s Kill-Switch",
      ],
    },
  },
  network: {
    eyebrow: "TranZfort · Free for Suppliers, Truckers & Drivers",
    h2: "0% Commission Loads & Free Commercial Driver Hiring.",
    lead: "Zero commission and $0 monthly charges for suppliers, truck owners, and drivers. Post up to 20 free loads a day, book direct return trips, hire verified drivers, or find truck driving jobs (no truck or RC required).",
    roleCards: [
      {
        id: "suppliers",
        role: "Suppliers & Brokers",
        title: "Post 20 free loads every day",
        body: "0% commission and $0 monthly charges. 2 to 30-day validity with in-app chat and pinned load cards.",
        ctaLabel: "Download TranZfort (Free)",
        ctaType: "playstore" as const,
      },
      {
        id: "hiring",
        role: "Fleet Owners · Hire Drivers",
        title: "Hire drivers via TMS or TranZfort",
        body: "Review private DL photos via 5-minute signed links and add hired drivers to your fleet in 1 click ($0 fee).",
        ctaLabel: "Hire Drivers via TMS",
        ctaType: "tms" as const,
      },
      {
        id: "drivers",
        role: "Commercial Drivers · Jobs",
        title: "Find driving jobs — no truck needed",
        body: "Create a 10-second Driver Card with no RC required. $0 fee, $0 monthly charges, Hindi & English voice.",
        ctaLabel: "Find Driver Jobs (Free)",
        ctaType: "playstore" as const,
      },
    ],
    tranzfort: {
      badge: "TranZfort · 0% Commission · $0 Monthly Fee",
      h3: "20 free loads/day + 1-push overflow directly from ZAFTYS TMS.",
      lead: "In-app chat with pinned load cards, Hindi/English voice read-aloud, and private DL photo sharing. TranZfort and ZAFTYS TMS are separate systems connected by 1-push overflow publishing.",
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
    h2: "Move industrial freight or deploy ZAFTYS OS for your fleet.",
    lead: "Request a truck or port container quote across 40 active corridors, or request vetted access to $0 Solo TMS at app.zaftys.com.",
  },
} as const;

export const homeQuoteEmail = {
  label: "Request Transportation",
  subject: "Freight quote request",
  body: "Hi ZAFTYS,\n\nI'd like to request transportation capacity.\n\nFrom:\nTo:\nLoad type:\nTimeline:\n\n",
  bodyShort: "Hi ZAFTYS,\n\nI'd like to request transportation capacity.\n\n",
} as const;
