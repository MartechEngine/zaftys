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
  operatingSystem: "Web, Windows, macOS, Android",
  featureList: [
    "Dispatch and Command Center",
    "A4 and Thermal 3-copy LR / Bilty Print Studio",
    "One-Push Overflow to TranZfort Marketplace",
    "Offline-ready NAN-C AI Copilot",
    "Live GPS tracking and Digital ePOD",
    "Fleet maintenance, GST billing, and driver records",
    "Own vs Network labeling",
  ],
  offers: [
    {
      "@type": "Offer",
      name: "ZAFTYS TMS Monthly (5 Seats + NAN-C)",
      price: "2999",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "2999",
        priceCurrency: "INR",
        unitCode: "MON",
      },
      availability: "https://schema.org/InStock",
      description:
        "Flat monthly organization plan with 5 seats, Print Studio LR/Bilty, One-Push TranZfort overflow, fleet maintenance, GST billing, and NAN-C AI included. Zero per-trip commissions.",
    },
    {
      "@type": "Offer",
      name: "ZAFTYS TMS Annual (5 Seats + NAN-C)",
      price: "25000",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "25000",
        priceCurrency: "INR",
        unitCode: "ANN",
      },
      availability: "https://schema.org/InStock",
      description:
        "Annual plan (~₹2,083/month, ~30% savings) with single GST invoice procurement and zero per-trip commissions.",
    },
  ],
  description:
    "Enterprise Agentic Transport Management System for India at ₹2,999/month. Live dispatch, A4/Thermal LR & Bilty printing, One-Push TranZfort overflow, fleet maintenance, GST billing, and offline-ready NAN-C AI.",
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
  "@type": "SoftwareApplication",
  name: "TranZfort",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Android, Web",
  featureList: [
    "0% commission truck and load marketplace",
    "Post up to 20 loads a day for free with 2 to 30-day validity",
    "In-app chat with embedded load cards and booking approvals",
    "LR and POD photo uploads with KYC verification",
    "Hindi and English voice read-aloud (TTS) for mid-range Android phones",
    "Live One-Push Overflow from ZAFTYS TMS",
  ],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
    description:
      "0% commission forever. Post up to 20 loads a day for free with 2 to 30-day validity. No listing fees, no search fees, and no forced memberships.",
  },
  description:
    "Zero-commission truck and load marketplace for Bharat's shippers and truckers. Post up to 20 loads a day for free with 2-30 day validity, in-app chat load cards, booking approvals, and Hindi/English voice support.",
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

/** NAN-C local & offline-first logistics AI copilot schema. */
export const nanCSoftwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NAN-C",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Android, Windows, macOS, Web",
  featureList: [
    "Local small-LLM running on 4-12GB RAM Android phones and office hardware",
    "Adjustable Low, Medium, and High compute modes with ₹0 local token burn",
    "1,000 monthly managed credits included in ZAFTYS TMS for deep Bilty and POD OCR",
    "Bring Your Own Key (BYOK) support",
    "Human-in-the-loop mutation approvals with full audit trail",
  ],
  offers: {
    "@type": "Offer",
    name: "NAN-C Local Mode (Included in ZAFTYS TMS)",
    price: "0",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
    description:
      "NAN-C runs locally on 4-12GB RAM phones and office hardware with Low/Medium/High compute modes at ₹0 token burn inside ZAFTYS TMS (₹2,999/mo), plus 1,000 monthly managed OCR credits and optional packs from ₹499.",
  },
  description:
    "Offline-first logistics AI copilot built for Indian highways. Runs locally on 4-12GB RAM phones and office hardware with adjustable Low/Medium/High compute modes, zero metered token burn, and managed Bilty/POD OCR inside ZAFTYS TMS.",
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
    "Free no-login Indian logistics calculators and LR/Bilty maker from ZAFTYS. Runs locally in the browser.",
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
  operatingSystem: "Web, Android, iOS",
  url: `${BASE}/pricing`,
  provider: organizationRef,
  offers: [
    {
      "@type": "Offer",
      name: "TranZfort Supplier & Trucker Network",
      price: "0",
      priceCurrency: "INR",
      description: "0% commission forever. Post up to 20 loads/day with 2-30 day validity. Zero listing or search fees.",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "ZAFTYS TMS Monthly",
      price: "2999",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "2999",
        priceCurrency: "INR",
        unitCode: "MON",
      },
      description: "5 operational seats, dispatch board, A4/Thermal Print Studio, One-Push TranZfort overflow, fleet & billing, plus offline-ready NAN-C baseline & 1,000 monthly credits.",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "ZAFTYS TMS Annual",
      price: "25000",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "25000",
        priceCurrency: "INR",
        unitCode: "ANN",
      },
      description: "Annual plan (~₹2,083/month, ~30% savings) with single-invoice procurement.",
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
      "@type": "Organization",
      name: "ZAFTYS",
      url: BASE,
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

  return {
    "@context": "https://schema.org",
    "@type": articleType,
    headline: post.title,
    alternativeHeadline: post.seoTitle,
    description: post.seoDescription,
    inLanguage: "en-IN",
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: {
      "@type": "Organization",
      name: "ZAFTYS",
      url: BASE,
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
