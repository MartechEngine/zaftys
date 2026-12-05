/** Canonical public paths. Keep menu labels, sitemap, and redirects in sync. */

export const paths = {
  logistics: {
    hub: "/logistics",
    threePl: "/logistics/3pl-transportation",
    contract: "/logistics/contract-logistics",
    dedicated: "/logistics/dedicated-fleet",
    industrial: "/logistics/industrial-freight",
    container: "/logistics/container-transportation",
    /** Geo-SEO corridors hub + leaves under /logistics/corridors */
    corridors: "/logistics/corridors",
  },
  network: {
    hub: "/network",
    tranzfort: "/network/tranzfort",
    transporterNetwork: "/network/transporter-network",
    truckCapacity: "/network/truck-capacity",
  },
  technology: {
    /** Platform / ZAFTYS TMS. Leaves nest under /zaftys-tms. */
    tms: "/zaftys-tms",
    fleetManagement: "/zaftys-tms/fleet-management",
    tracking: "/zaftys-tms/tracking",
    apis: "/zaftys-tms/apis",
  },
  documents: "/documents",
  nancyAi: "/nancy-ai",
  pricing: "/pricing",
  useCases: "/use-cases",
  intelligence: {
    hub: "/intelligence",
    analytics: "/intelligence/analytics",
    freightRates: "/intelligence/freight-rates",
    marketIntelligence: "/intelligence/market-intelligence",
    /** @deprecated Redirects 301 to /nancy-ai */
    ai: "/nancy-ai",
  },
  fleet: "/fleet",
  industries: "/industries",
  partner: "/partner",
  about: "/about",
  contact: "/contact",
  careers: "/careers",
  reports: "/reports",
  blog: "/blog",
  resources: "/resources",
  tools: {
    lrBiltyGenerator: "/resources/lr-bilty-generator",
    container32ftCalculator: "/resources/32ft-container-load-calculator",
    axleLoadCalculator: "/resources/axle-load-gvw-calculator",
    dieselEscalationCalculator: "/resources/diesel-escalation-calculator",
    freightRateCalculator: "/resources/freight-rate-calculator",
    ewayBillValidityCalculator: "/resources/eway-bill-validity-calculator",
    gtaGstRcmCalculator: "/resources/gta-gst-rcm-calculator",
    tripProfitCalculator: "/resources/trip-profit-calculator",
  },
  login: "/login",
} as const;

export function useCasePath(slug: string): string {
  return `${paths.useCases}/${slug}`;
}

/** @deprecated Use paths.network.tranzfort */
export const legacyNetworkPath = "/tranzfort-network";

export function reportPath(slug: string): string {
  return `${paths.reports}/${slug}`;
}

export function reportReadPath(slug: string): string {
  return `${paths.reports}/${slug}/read`;
}

export function industryPath(slug: string): string {
  return `${paths.industries}/${slug}`;
}

export function corridorPath(slug: string): string {
  return `${paths.logistics.corridors}/${slug}`;
}
