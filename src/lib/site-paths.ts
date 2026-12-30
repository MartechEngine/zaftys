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
    driverJobs: "/network/driver-jobs",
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
  eximTms: "/exim-tms",
  nanC: "/nan-c",
  pricing: "/pricing",
  useCases: "/use-cases",
  alternatives: {
    tmsIndia: "/alternatives/tms-software-india",
  },
  compare: {
    vsSuperProcure: "/compare/zaftys-vs-superprocure",
    vsShipsy: "/compare/zaftys-vs-shipsy",
    vsTally: "/compare/zaftys-vs-tally-for-transport",
    tranzfortVsBlackbuck: "/compare/tranzfort-vs-blackbuck-vahak",
  },
  intelligence: {
    hub: "/intelligence",
    analytics: "/intelligence/analytics",
    freightRates: "/intelligence/freight-rates",
    marketIntelligence: "/intelligence/market-intelligence",
    /** @deprecated Redirects 301 to /nan-c */
    ai: "/nan-c",
  },
  fleet: "/fleet",
  industries: "/industries",
  partner: "/partner",
  about: "/about",
  contact: "/contact",
  careers: "/careers",
  reports: "/reports",
  blog: "/blog",
  /** Hub: Free Tools · Blog · Market Reports widgets only */
  resources: "/resources",
  /** Free no-login tools directory + individual calculators */
  freeTools: "/free-tools",
  tools: {
    lrBiltyGenerator: "/free-tools/lr-bilty-generator",
    container32ftCalculator: "/free-tools/32ft-container-load-calculator",
    axleLoadCalculator: "/free-tools/axle-load-gvw-calculator",
    dieselEscalationCalculator: "/free-tools/diesel-escalation-calculator",
    freightRateCalculator: "/free-tools/freight-rate-calculator",
    ewayBillValidityCalculator: "/free-tools/eway-bill-validity-calculator",
    odcPermitMatcher: "/free-tools/odc-permit-trailer-matcher",
    tripProfitCalculator: "/free-tools/trip-profit-calculator",
  },
  /** Global EXIM & US/EU/dispatch tools, unified under /free-tools/* (old /tools/* 301-redirects) */
  globalTools: "/free-tools",
  globalToolsMap: {
    cbmDimWeightCalculator: "/free-tools/cbm-dim-weight-calculator",
    containerPalletLoadCalculator: "/free-tools/container-pallet-load-calculator",
    freightClassDensityCalculator: "/free-tools/freight-class-density-calculator",
    landedCostLclFclCalculator: "/free-tools/landed-cost-lcl-fcl-calculator",
    commercialInvoiceGenerator: "/free-tools/commercial-invoice-generator",
    packingListGenerator: "/free-tools/packing-list-generator",
    loadComparisonCalculator: "/free-tools/load-comparison-calculator",
    detentionLayoverCalculator: "/free-tools/detention-layover-calculator",
    fuelSurchargeCalculator: "/free-tools/fuel-surcharge-calculator",
    rateConfirmationGenerator: "/free-tools/rate-confirmation-generator",
    brokerCarrierVerification: "/free-tools/broker-carrier-verification",
    podInvoiceChecklist: "/free-tools/pod-invoice-checklist",
    dispatchFeeCalculator: "/free-tools/dispatch-fee-calculator",
    driverPaySettlementCalculator: "/free-tools/driver-pay-settlement-calculator",
    freightFactoringCalculator: "/free-tools/freight-factoring-calculator",
    weeklyDispatchPlanner: "/free-tools/weekly-dispatch-planner",
  },
  login: "/login",
  loginActivate: "/login/activate",
} as const;

/** Legacy tool URLs under /resources/*, 301 to /free-tools/* */
export function legacyResourceToolPath(slug: string): string {
  return `/resources/${slug}`;
}

export function freeToolPath(slug: string): string {
  return `${paths.freeTools}/${slug}`;
}

export function getUseCasePath(slug: string): string {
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
