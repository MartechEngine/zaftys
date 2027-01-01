/** JSON-LD structured data  -  site-wide helpers */

import {
  COMPANY_EMAIL,
  COMPANY_PHONE_DISPLAY,
  companyAddress,
  externalLinks,
  organizationSameAs,
} from "@/lib/constants";
import {
  gbpBusinessDescription,
  gbpServiceCities,
  gbpServiceStates,
  type CorridorDef,
} from "@/lib/corridors-data";
import { stripMarkdownLinks } from "@/lib/markdown-links";

const BASE = "https://zaftys.com";
const ORG_ID = `${BASE}/#organization`;
const LOCAL_ID = `${BASE}/#localbusiness`;

const organizationRef = { "@id": ORG_ID };

/** GBP-aligned geo entities for Organization / LocalBusiness / LogisticsService. */
export const schemaAreaServed = [
  { "@type": "Country", name: "India" },
  ...gbpServiceStates.map((name) => ({ "@type": "State", name })),
  ...gbpServiceCities.map((name) => ({ "@type": "City", name })),
];

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "ZAFTYS",
  legalName: "ZAFTYS Logistics Solutions Pvt Ltd",
  alternateName: [
    "ZAFTYS Logistics Solutions Pvt Ltd",
    "ZAFTYS Logistics",
    "Zaftys",
    "ZAFTYS TMS",
    "TranZfort",
  ],
  url: BASE,
  logo: `${BASE}/logo-header.png`,
  description: gbpBusinessDescription,
  sameAs: [...organizationSameAs],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: COMPANY_PHONE_DISPLAY,
    email: COMPANY_EMAIL,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: companyAddress.streetAddress,
    addressLocality: companyAddress.locality,
    addressRegion: companyAddress.region,
    postalCode: companyAddress.postalCode,
    addressCountry: "IN",
  },
  areaServed: schemaAreaServed,
  knowsAbout: [
    "FTL Full Truckload Freight Transport India",
    "3PL & Contract Logistics India",
    "Agentic Transport Management System (TMS)",
    "AI Transport Management System (TMS)",
    "Domestic FTL & PTL Road Freight",
    "International Multimodal EXIM TMS (DCSA v3.0 & IATA ONE Record)",
    "NAN-C (Neural Agentic Network for Cargo) Local Logistics AI",
    "Zero-Commission Freight Marketplace (TranZfort)",
    "Free Commercial Truck Driver Hiring India",
    "Indian GTA GST (SAC 996511) & TDS 194C/206AA Compliance",
    "Yard Management System (YMS) & QR Gate-Pass",
    "Immutable Double-Entry Freight Ledger & 3-Way Audit",
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ZAFTYS",
  alternateName: ["ZAFTYS Logistics Solutions Pvt Ltd", "ZAFTYS Logistics", "Zaftys"],
  url: BASE,
  publisher: organizationRef,
  inLanguage: "en-IN",
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": LOCAL_ID,
  name: "ZAFTYS",
  legalName: "ZAFTYS Logistics Solutions Pvt Ltd",
  alternateName: [
    "ZAFTYS Logistics Solutions Pvt Ltd",
    "ZAFTYS Logistics",
    "Zaftys",
    "ZAFTYS TMS",
    "TranZfort",
  ],
  image: `${BASE}/logo-header.png`,
  url: BASE,
  telephone: COMPANY_PHONE_DISPLAY,
  email: COMPANY_EMAIL,
  description: gbpBusinessDescription,
  address: {
    "@type": "PostalAddress",
    streetAddress: companyAddress.streetAddress,
    addressLocality: companyAddress.locality,
    addressRegion: companyAddress.region,
    postalCode: companyAddress.postalCode,
    addressCountry: "IN",
  },
  areaServed: schemaAreaServed,
  knowsAbout: [
    "Logistics service",
    "Transportation service",
    "Freight forwarding agency",
    "Trucking company",
    "Full Truckload (FTL) Pan-India Transport",
    "Contract Logistics & Dedicated Fleet Services",
    "JNPT / Nhava Sheva Port Haulage & Container Transport",
    "Mundra Port EXIM Freight & Dedicated Trailer Services",
  ],
  parentOrganization: organizationRef,
};

export const logisticsServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "ZAFTYS",
  alternateName: ["ZAFTYS Logistics Solutions Pvt Ltd", "ZAFTYS Logistics", "Zaftys"],
  url: BASE,
  image: `${BASE}/og-image.png`,
  description: gbpBusinessDescription,
  provider: organizationRef,
  areaServed: schemaAreaServed,
  serviceType:
    "Commercial freight transport, FTL, contract logistics, TMS software, and freight marketplace",
};

export const truckingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Commercial trucking and logistics",
  provider: organizationRef,
  areaServed: schemaAreaServed,
  description:
    "FTL and contract transport across LCV, open truck, trailer, container, bulker, tanker, tipper, reefer, parcel, and ODC, plus TranZfort marketplace capacity.",
};

export const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ZAFTYS TMS",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Windows, Android",
  featureList: [
    "Unified Domestic Road (FTL/PTL) and International Multimodal EXIM (Ocean, Air, Rail)",
    "Agentic NAN-C AI with MCP Tool Bus and Green/Yellow/Red Guardrails",
    "Offline-First Desktop App with A4/Thermal Print Studio (LR/Bilty & EXIM Trade Docs)",
    "3D Container & Pallet Load Optimization and Free Trade Data Mirror (HTS, TARIC, CSL, FX)",
    "BYOC Carrier APIs (DCSA v3.0 & IATA ONE Record), Email/PDF-to-DCSA Parsing & Demurrage Clocks",
    "Rate Cards, 3-Way Freight Audit, Multi-Currency Landed Cost & GST/TDS/VAT Billing",
    "One-Push Overflow to 0%-Commission TranZfort Marketplace",
  ],
  offers: [
    {
      "@type": "Offer",
      name: "Domestic TMS Solo (Free Forever · 1 User + Local NAN-C AI)",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      description:
        "Free forever for 1 user (3 tracked vehicles, 40 trips/mo, 250 MB cloud storage) with 100 Cloud AI credits/mo, Free BYOK, local NAN-C AI, offline Desktop App, Print Studio, and TranZfort overflow.",
    },
    {
      "@type": "Offer",
      name: "International EXIM TMS Solo (Free Forever · 1 User + Local NAN-C AI)",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      description:
        "Free forever for 1 user (2 tracked vehicles, 15 EXIM shipments/mo, 250 MB cloud storage) with 100 Cloud AI credits/mo, Free BYOK, local NAN-C AI, 3D Container Loader, EXIM PDF docs, and Free Trade Data Mirror.",
    },
    {
      "@type": "Offer",
      name: "Domestic TMS Team (5 Seats + Cloud AI + BYOK)",
      price: "79",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "79",
        priceCurrency: "USD",
        unitCode: "MON",
      },
      availability: "https://schema.org/InStock",
      description:
        "5 users, 25 tracked vehicles, 400 trips/mo, 5 GB cloud storage, 1,500 cloud AI credits/mo + local NAN-C & Free BYOK. Zero per-trip commissions.",
    },
    {
      "@type": "Offer",
      name: "International EXIM TMS Team (5 Seats + Multi-Leg + BYOC + BYOK)",
      price: "179",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "179",
        priceCurrency: "USD",
        unitCode: "MON",
      },
      availability: "https://schema.org/InStock",
      description:
        "5 users, 25 tracked vehicles, 400 Dom + EXIM shipments/mo, 10 GB cloud storage, 3,000 cloud AI credits/mo + local NAN-C & Free BYOK, DCSA 3.0 & ONE Record BYOC, demurrage clocks.",
    },
    {
      "@type": "Offer",
      name: "Domestic TMS Enterprise (Starts 25 Seats)",
      price: "399",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "399",
        priceCurrency: "USD",
        unitCode: "MON",
      },
      availability: "https://schema.org/InStock",
      description:
        "25 users, 150 tracked vehicles, 2,500 trips/mo, 25 GB cloud storage, YMS, TallyPrime/ERP connectors, NAN-C Co-Workers, SLA & audit logs.",
    },
    {
      "@type": "Offer",
      name: "International EXIM TMS Enterprise (Starts 25 Seats)",
      price: "649",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "649",
        priceCurrency: "USD",
        unitCode: "MON",
      },
      availability: "https://schema.org/InStock",
      description:
        "25 users, 150 tracked vehicles, 2,000 Dom + EXIM shipments/mo, 50 GB cloud storage, NAN-C Co-Workers, ERP connectors & External MCP Server.",
    },
  ],
  description:
    "Global Domestic & International EXIM Agentic Transport Management System. Start $0 Solo forever with local data-sovereign NAN-C AI, or scale with $79/mo Domestic Team, $179/mo International Team, and Enterprise plans.",
  provider: organizationRef,
  url: `${BASE}/zaftys-tms`,
  installUrl: "https://app.zaftys.com",
  screenshot: [
    {
      "@type": "ImageObject",
      url: `${BASE}/images/tms/2026-command-center.webp`,
      caption: "ZAFTYS TMS Command Center with live KPIs and exception queue",
    },
    {
      "@type": "ImageObject",
      url: `${BASE}/images/tms/2026-dispatch-board.webp`,
      caption: "ZAFTYS TMS Dispatch board with backlog and TranZfort post actions",
    },
    {
      "@type": "ImageObject",
      url: `${BASE}/images/tms/2026-shipments-lifecycle.webp`,
      caption:
        "ZAFTYS TMS Shipments screen listing live loads, trip status, origin-destination lanes, and TranZfort marketplace updates",
    },
    {
      "@type": "ImageObject",
      url: `${BASE}/images/tms/2026-live-map.webp`,
      caption:
        "ZAFTYS TMS Live Map with real-time GPS tracking of own-fleet and network vehicles across Indian lanes",
    },
    {
      "@type": "ImageObject",
      url: `${BASE}/images/tms/2026-fleet-hub.webp`,
      caption: "ZAFTYS TMS network view for partner capacity and lane coverage",
    },
  ],
};

/** TranZfort Android marketplace app - downloadUrl = Google Play. */
export const tranzfortSoftwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "TranZfort",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Android, Web",
  featureList: [
    "0.00% commission truck and load marketplace (locked at database level)",
    "Post up to 20 loads a day for free with 2 to 30-day validity",
    "Free commercial driver hiring: no truck or RC needed, 10-second Driver Card, optional private DL photo",
    "Post driver jobs from ZAFTYS-TMS (live today) or TranZfort Android app (staged for v2.2)",
    "In-app chat with embedded load cards and booking approvals",
    "LR and POD photo uploads with KYC verification",
    "Hindi and English voice read-aloud (TTS) for mid-range Android phones",
    "Live One-Push Overflow from ZAFTYS TMS",
  ],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    description:
      "0% commission forever. Post up to 20 loads a day free (2 to 30-day validity) and apply free for verified commercial driving jobs. No listing fees, no forced memberships.",
  },
  description:
    "Zero-commission truck load board and free commercial driver hiring marketplace for Bharat's shippers, fleet owners, and drivers. 20 free loads/day, in-app chat load cards, Hindi/English TTS, and live ZAFTYS TMS bridge.",
  provider: organizationRef,
  url: `${BASE}/network/tranzfort`,
  downloadUrl: externalLinks.tranzfortPlayStore,
  installUrl: externalLinks.tranzfortPlayStore,
  screenshot: [
    {
      "@type": "ImageObject",
      url: `${BASE}/images/blog/tranzfort-walkthrough/02-supplier-home-post-load.jpeg`,
      caption: "TranZfort supplier home screen with free daily load posting quota",
    },
    {
      "@type": "ImageObject",
      url: `${BASE}/images/blog/tranzfort-walkthrough/06-in-app-chat.png`,
      caption: "TranZfort in-app chat with embedded load card and route details",
    },
  ],
};

/** NAN-C proprietary 3-tier logistics AI engine schema. */
export const nanCSoftwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NAN-C (Neural Agentic Network for Cargo)",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Android, Windows, Linux, Web",
  featureList: [
    "Proprietary 3-profile family: NAN-C Edge (4 GB+ RAM mobile only), NAN-C Core (4-16 GB GPU workstation/LAN), and NAN-C Max (24-32 GB GPU or Cloud)",
    "Deterministic Core First (NO_LLM_MATH) with schema-constrained JSON output and Null Escape Hatch on blurry scans",
    "4 Co-Workers (@ops, @finance, @cx, @tower) with 0-credit deterministic fast paths and 24-hour undo",
    "Three execution modes: Local NAN-C runtime (data sovereignty), Bring-Your-Own-Key (BYOK at $0 markup), and metered Managed Cloud",
    "4-tier fail-safe governance (Tier 0 Auto to Tier 3 Dual Control) with <1s DB kill-switch and PostgreSQL FORCE RLS",
    "Air-gapped Enterprise On-Premise licensing with Schema-Validation PoV and offline Ed25519 license verification",
  ],
  offers: {
    "@type": "Offer",
    name: "NAN-C Local / BYOK Mode (Included in $0 Solo TMS & TranZfort)",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    description:
      "Data sovereignty with $0 per-token cloud API fees when running NAN-C Core (4-16 GB GPU) or Max (24-32 GB GPU) locally (customers supply hardware, power, IT upkeep, and applicable SME +$49/mo or Enterprise node licenses), plus Cloud AI credits and Free BYOK across all tiers.",
  },
  description:
    "Proprietary 3-profile logistics intelligence engine (NAN-C Edge, NAN-C Core, NAN-C Max). Deterministic NO_LLM_MATH financial calculators, human Confirm Cards, 24-hour undo, <1s kill-switch, and local data sovereignty.",
  provider: organizationRef,
  url: `${BASE}/nan-c`,
  installUrl: "https://app.zaftys.com",
};

/** Per-leaf LogisticsService helper (kept for future product pages) */
export function logisticsServiceLeafSchema(opts: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}): Record<string, unknown> {
  const path = opts.url.startsWith("http") ? opts.url : `${BASE}${opts.url}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: path,
    serviceType: opts.serviceType,
    provider: organizationRef,
    areaServed: schemaAreaServed,
  };
}

/** Corridor / lane Service + DeliveryService JSON-LD (geo-SEO leaves). */
export function corridorServiceSchema(corridor: CorridorDef): Record<string, unknown> {
  const pageUrl = `${BASE}/logistics/corridors/${corridor.slug}`;
  const placeNames = [...new Set([...corridor.origins, ...corridor.destinations])];

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: corridor.title,
    description: corridor.seoDescription,
    url: pageUrl,
    serviceType: corridor.title,
    provider: organizationRef,
    areaServed: placeNames.map((name) => ({ "@type": "Place", name })),
    potentialAction: {
      "@type": "CommunicateAction",
      target: `${BASE}/contact`,
      name: "Request corridor freight quote",
    },
  };
}

export function corridorsHubCollectionSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ZAFTYS Routes & Corridors",
    description:
      "Industrial FTL corridors operated by ZAFTYS: Gujarat-Vidarbha, Pune round-trips, Mumbai long-haul, Haldia westbound, JNPT, Mundra, and South India lanes.",
    url: `${BASE}/logistics/corridors`,
    publisher: organizationRef,
    about: schemaAreaServed,
  };
}

export const blogPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "ZAFTYS Blog",
  description:
    "Practical logistics guides from corridor operations: FTL, plant windows, steel and cement freight, TMS, and TranZfort.",
  publisher: organizationRef,
  url: `${BASE}/blog`,
};

export const resourcesHubSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "ZAFTYS Resources",
  description:
    "Hub for free logistics calculators, operational blog guides, and freight market reports from ZAFTYS.",
  publisher: organizationRef,
  url: `${BASE}/resources`,
};

export const freeToolsHubSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "ZAFTYS Free Logistics Tools",
  description:
    "Free Indian and global logistics calculators and document generators from ZAFTYS: transport, freight costing, load planning, compliance and shipping documents.",
  publisher: organizationRef,
  url: `${BASE}/free-tools`,
};

export function webToolApplicationSchema(tool: {
  slug: string;
  name: string;
  description: string;
  hubPath?: string;
  priceCurrency?: string;
}): Record<string, unknown> {
  const hub = tool.hubPath ?? "/free-tools";
  const currency = tool.priceCurrency ?? (hub === "/tools" ? "USD" : "INR");
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.description,
    url: `${BASE}${hub}/${tool.slug}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript. Runs locally in browser without login.",
    provider: organizationRef,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: currency,
      availability: "https://schema.org/InStock",
    },
  };
}

export function webToolHowToSchema(tool: {
  slug: string;
  name: string;
  description: string;
  hubPath?: string;
  steps: readonly { heading: string; paragraphs: readonly string[] }[];
}): Record<string, unknown> | null {
  if (tool.steps.length === 0) return null;
  const hub = tool.hubPath ?? "/free-tools";
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to use ${tool.name}`,
    description: tool.description,
    totalTime: "PT2M",
    tool: {
      "@type": "HowToTool",
      name: tool.name,
    },
    step: tool.steps.map((section, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: section.heading,
      text: section.paragraphs.join(" "),
      url: `${BASE}${hub}/${tool.slug}`,
    })),
  };
}

export const pricingSoftwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ZAFTYS TMS",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Windows, Android",
  url: `${BASE}/pricing`,
  provider: organizationRef,
  offers: [
    {
      "@type": "Offer",
      name: "Domestic TMS Solo (Free Forever · 1 User + Local NAN-C AI)",
      price: "0",
      priceCurrency: "USD",
      description:
        "1 user, 3 tracked vehicles, 40 trips/mo, 250 MB cloud storage, 100 Cloud AI credits/mo, Free BYOK, local NAN-C AI, offline Desktop App, dispatch, Print Studio, and TranZfort overflow.",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Domestic TMS Team (5 Seats + Cloud AI + BYOK)",
      price: "79",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "79",
        priceCurrency: "USD",
        unitCode: "MON",
      },
      description:
        "5 users, 25 tracked vehicles, 400 trips/mo, 5 GB cloud storage, 1,500 cloud AI credits/mo + local NAN-C & Free BYOK. Full Road TMS, Rate Cards, 3-Way Audit, GPS/ePOD.",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Domestic TMS Enterprise (Starts 25 Seats)",
      price: "399",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "399",
        priceCurrency: "USD",
        unitCode: "MON",
      },
      description:
        "25 users, 150 tracked vehicles, 2,500 trips/mo, 25 GB cloud storage, YMS, multi-branch ledgers, TallyPrime/ERP connectors & NAN-C Co-Workers.",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "International EXIM TMS Solo (Free Forever · 1 User + Local NAN-C AI)",
      price: "0",
      priceCurrency: "USD",
      description:
        "1 user, 2 tracked vehicles, 15 EXIM shipments/mo, 250 MB cloud storage, 100 Cloud AI credits/mo, Free BYOK, local NAN-C AI, 3D Container/Pallet Loader, EXIM PDF Docs, Free Trade Data Mirror.",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "International EXIM TMS Team (5 Seats + Multi-Leg + BYOC + BYOK)",
      price: "179",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "179",
        priceCurrency: "USD",
        unitCode: "MON",
      },
      description:
        "5 users, 25 tracked vehicles, 400 Dom + EXIM shipments/mo, 10 GB cloud storage, 3,000 cloud AI credits/mo + local NAN-C & Free BYOK, Multi-Leg Graph, DCSA 3.0 & ONE Record BYOC, Demurrage Clocks.",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "International EXIM TMS Enterprise (Starts 25 Seats)",
      price: "649",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "649",
        priceCurrency: "USD",
        unitCode: "MON",
      },
      description:
        "25 users, 150 tracked vehicles, 2,000 Dom + EXIM shipments/mo, 50 GB cloud storage, NAN-C Co-Workers, ERP Connectors & External MCP Server.",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "TranZfort Supplier & Trucker Network (Always Free)",
      price: "0",
      priceCurrency: "USD",
      description:
        "Always free, 0% commission forever. Post up to 20 loads/day with 2-30 day validity. Zero listing or search fees.",
      availability: "https://schema.org/InStock",
    },
  ],
};

export const reportsCollectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "ZAFTYS Analytics Market Reports",
  description:
    "Institutional market research on the global logistics market and digital freight matching platforms: size, forecast, segments, and competitive outlook.",
  publisher: organizationRef,
  url: `${BASE}/reports`,
};

/** @deprecated Prefer blogPageSchema */
export const resourcesPageSchema = resourcesHubSchema;

export function marketReportSchema(report: {
  slug: string;
  title: string;
  seoDescription: string;
  publishedAt: string;
  updatedAt?: string;
  pdfPath: string;
  coverImage?: string;
}): Record<string, unknown> {
  const imagePath = (report.coverImage ?? "/og-image.png").split("?")[0] || "/og-image.png";
  const image = imagePath.startsWith("http") ? imagePath : `${BASE}${imagePath}`;

  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: report.title,
    name: report.title,
    description: report.seoDescription,
    datePublished: report.publishedAt,
    dateModified: report.updatedAt ?? report.publishedAt,
    author: {
      "@type": "Person",
      name: "Tabish Khan",
      jobTitle: "CEO",
      worksFor: organizationRef,
    },
    reviewedBy: {
      "@type": "Person",
      name: "Tabish Khan",
      jobTitle: "CEO",
      worksFor: organizationRef,
    },
    publisher: organizationRef,
    image,
    url: `${BASE}/reports/${report.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE}/reports/${report.slug}`,
    },
    isAccessibleForFree: true,
    // PDF is gated behind company-email unlock - do not advertise a public contentUrl.
    encoding: {
      "@type": "MediaObject",
      encodingFormat: "application/pdf",
      name: `${report.title} (PDF)`,
    },
  };
}

export function blogPostingSchema(post: {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription: string;
  category?: string;
  tags?: readonly string[];
  publishedAt: string;
  updatedAt?: string;
  author: string;
  heroImage?: string;
  heroWidth?: number;
  heroHeight?: number;
  template?: string;
  locale?: string;
}): Record<string, unknown> {
  const image = post.heroImage
    ? post.heroImage.startsWith("http")
      ? post.heroImage
      : `${BASE}${post.heroImage}`
    : `${BASE}/og-image.png`;

  const categoryLabel =
    post.category === "operations"
      ? "Operations"
      : post.category === "industries"
        ? "Industries"
        : post.category === "technology"
          ? "Technology"
          : undefined;

  const articleType = post.template === "deep-research" ? "TechArticle" : "BlogPosting";
  const inLanguage = post.locale === "en_US" ? "en-US" : "en-IN";

  return {
    "@context": "https://schema.org",
    "@type": articleType,
    headline: post.title,
    alternativeHeadline: post.seoTitle,
    description: post.seoDescription,
    inLanguage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: {
      "@type": "Person",
      name: "Tabish Khan",
      jobTitle: "CEO",
      worksFor: organizationRef,
    },
    reviewedBy: {
      "@type": "Person",
      name: "Tabish Khan",
      jobTitle: "CEO",
      worksFor: organizationRef,
    },
    publisher: organizationRef,
    image:
      post.heroWidth && post.heroHeight
        ? {
            "@type": "ImageObject",
            url: image,
            width: post.heroWidth,
            height: post.heroHeight,
          }
        : image,
    ...(categoryLabel ? { articleSection: categoryLabel } : {}),
    ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE}/blog/${post.slug}`,
    },
    url: `${BASE}/blog/${post.slug}`,
    isAccessibleForFree: true,
  };
}

export function breadcrumbSchema(
  items: readonly { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqPageSchema(
  faqs: readonly { question: string; answer: string }[],
): Record<string, unknown> {
  const stripMdLinks = (text: string) =>
    stripMarkdownLinks(text);

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripMdLinks(faq.answer),
      },
    })),
  };
}

export const faqSchema = faqPageSchema;

