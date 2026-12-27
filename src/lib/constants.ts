export const WHATSAPP_PHONE = "919270923581";

/** Primary public phone - display + tel must stay 1:1 with schema / Contact / Footer (NAP). */
export const COMPANY_PHONE_DISPLAY = "+91-927-092-3581";
export const COMPANY_PHONE_TEL = "+919270923581";
/** Secondary desk line shown on Contact only (not primary NAP / schema). */
export const COMPANY_PHONE_ALT_DISPLAY = "+91-989-092-3581";
export const COMPANY_PHONE_ALT_TEL = "+919890923581";

export const COMPANY_EMAIL = "info@zaftys.com";
export const CONTACT_FORM_EMAIL = "info@zaftys.com";
export const SUBSCRIBERS_EMAIL = "subscribers@zaftys.com";

/**
 * Registered corporate legal entity (MCA incorporated).
 * Public brand & trademark target is strictly bare `ZAFTYS` (`brandEntity.brandName`).
 * See docs/brand-entity-and-legal-name-plan.md.
 */
export const legalEntity = {
  name: "ZAFTYS Logistics Solutions Pvt Ltd",
  statutoryName: "ZAFTYS LOGISTICS SOLUTIONS PVT LTD",
  credentialsShort: "GST compliant",
  credentialsLong: "GST compliant operations",
  billingNote: "Formal billing through ZAFTYS Logistics Solutions Pvt Ltd",
  transactionsNote:
    "Trips and software subscriptions contracted through ZAFTYS are billed by ZAFTYS Logistics Solutions Pvt Ltd with GST-compliant invoicing.",
} as const;

const MAPS_QUERY = "Old Town, Badnera, Amravati, 444701, Maharashtra, India";

export const companyAddress = {
  line1: "Old Town, Badnera",
  line2: "Amravati, 444701",
  line3: "Maharashtra, India",
  streetAddress: "Old Town, Badnera",
  locality: "Amravati",
  region: "Maharashtra",
  postalCode: "444701",
  country: "IN",
  mapsQuery: MAPS_QUERY,
  mapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&z=15&output=embed`,
  mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAPS_QUERY)}`,
} as const;

/** Canonical NAP + bare-brand demand copy - keep GBP / directories / signatures aligned. */
export const brandEntity = {
  brandName: "ZAFTYS",
  legalName: legalEntity.name,
  website: "https://zaftys.com",
  googleSearchCue: "Search ZAFTYS on Google",
  /** Single-line NAP for GBP, directories, and citations */
  napLine: `${companyAddress.line1}, ${companyAddress.line2}, ${companyAddress.line3}`,
  phonePrimary: COMPANY_PHONE_DISPLAY,
  email: COMPANY_EMAIL,
  categoriesGbp: [
    "Logistics service",
    "Transportation service",
    "Freight forwarding agency",
    "Trucking company",
  ] as const,
  gbpNamePreferred: "ZAFTYS",
  gbpNameAlt: "ZAFTYS - Industrial Logistics & Fleet",
  /** Keep 1:1 with live Google Business Profile description. */
  gbpDescription:
    "ZAFTYS is a technology-driven 3PL, transportation, and contract logistics provider offering heavy freight transportation across Maharashtra, Gujarat, West Bengal, and pan-India industrial corridors. Powered by our owned fleet and the extensive TranZfort carrier network, we run regular full truckload (FTL) and contract logistics on key routes including Kolkata-Mumbai, Haldia-Surat/Mumbai, Hazira/Surat to Nagpur & Chandrapur, Pune-Nagpur-Chandrapur round trips, as well as South corridors to Hyderabad, Bengaluru, and Chennai. We specialize in heavy cargo, industrial dispatches, and multi-axle freight with transparent, digital dispatch tracking.",
} as const;

/** Paste into email signatures, LinkedIn, and outbound WhatsApp (team → contacts). */
export const brandDemandCopy = {
  emailSignature: [
    " - ",
    brandEntity.brandName,
    brandEntity.legalName,
    brandEntity.napLine,
    brandEntity.phonePrimary,
    brandEntity.email,
    brandEntity.website,
    brandEntity.googleSearchCue,
  ].join("\n"),
  linkedInPost:
    "We are ZAFTYS - industrial freight, owned fleet, TMS, and TranZfort.\n\nFind us as ZAFTYS on Google → https://zaftys.com\n\n#ZAFTYS #LogisticsIndia #FTL",
  whatsappOutboundClose: `\n\n - ${brandEntity.brandName}\n${brandEntity.website}\n${brandEntity.googleSearchCue}`,
  partnerLinkAnchor: "ZAFTYS",
  pressBoilerplate: `${brandEntity.brandName} (${brandEntity.legalName}) is an India freight desk with owned fleet first, labeled network capacity, ZAFTYS TMS, and TranZfort marketplace matching. Headquarters: ${brandEntity.napLine}. Web: ${brandEntity.website}.`,
} as const;

export function mailtoCompany(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${COMPANY_EMAIL}${query ? `?${query}` : ""}`;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi ZAFTYS, I need a freight quote.\n\nFrom:\nTo:\nLoad type (LCV / open / tipper / container / bulker / tanker):\nWeight / trips:\n";

export const WHATSAPP_POST_LOAD_MESSAGE =
  "Hi ZAFTYS, I want to post a load on TranZfort.\n\nFrom:\nTo:\nTruck type:\nTimeline:\n";

export const WHATSAPP_TMS_DEMO_MESSAGE =
  "Hi ZAFTYS, I'd like to verify and activate ZAFTYS AI TMS.\n\nCompany:\nRole:\nTrack (Domestic TMS / International EXIM TMS):\nPlan (Solo $0 / Team $79 or $179 / Enterprise $399 or $649):\nUse case (dispatch / EXIM / Print Studio / NAN-C AI):\n";

export const WHATSAPP_TMS_FREE_VERIFY_MESSAGE =
  "Hi ZAFTYS, I want to verify and activate my Free Solo ZAFTYS AI TMS ($0/mo with unlimited free local NAN-C AI).\n\nName:\nCompany:\nCountry / City:\nTrack (Domestic Road TMS / International EXIM TMS):\nWork Email:\n";

export const WHATSAPP_TMS_TEAM_MESSAGE =
  "Hi ZAFTYS, I want to verify and activate ZAFTYS AI TMS Team (5 seats + Local NAN-C + Cloud AI + BYOK).\n\nName:\nCompany:\nCountry / City:\nTrack (Domestic Team $79/mo / International EXIM Team $179/mo):\nFleet / Monthly shipments:\n";

export const WHATSAPP_TMS_ENTERPRISE_MESSAGE =
  "Hi ZAFTYS, I want to activate ZAFTYS AI TMS Enterprise (25+ seats + YMS + ERP APIs + Autonomous NAN-C).\n\nName:\nCompany:\nCountry / Branches:\nTrack (Domestic $399/mo / International EXIM $649/mo / Custom):\nRequired integrations (ERP / Tally / SAP / Oracle / APIs):\n";

export const WHATSAPP_NANC_AI_TMS_MESSAGE =
  "Hi ZAFTYS, I want to verify and activate ZAFTYS AI TMS with NAN-C Local & Agentic AI.\n\nName:\nCompany:\nTrack (Domestic TMS / International EXIM TMS):\nPlan (Solo $0 Local AI / Team $79 or $179 / Enterprise $399 or $649):\nDevice (Windows / Mac / Android):\n";

export const WHATSAPP_TMS_ACTIVATE_MESSAGE =
  "Hi ZAFTYS, please verify and activate my ZAFTYS AI TMS account.\n\nCompany:\nCountry / City:\nTrack (Domestic TMS / International EXIM TMS):\nPlan (Solo $0 / Team / Enterprise):\n";

export const WHATSAPP_PARTNER_MESSAGE =
  "Hi ZAFTYS, I want to talk about becoming a partner (fleet / TranZfort or truck ownership).\n\nPath:\nCompany:\nFleet size or capital band:\nCorridors:\n";

export const WHATSAPP_TRANSIT_DAMAGE_MESSAGE =
  "Hi ZAFTYS - transit damage / shortage / LR liability.\n\nCompany:\nCorridors:\nIssue (damage / weighbridge shortage / clean LR / insurance repudiation):\nI can share: shortage clause / last rejected claim pack / neither yet:\n";

export const WHATSAPP_FTL_VS_PTL_MESSAGE =
  "Hi ZAFTYS - FTL vs PTL consolidation quote.\n\nCompany:\nOrigin:\nDestination:\nCargo / kg or tonnes per week:\nCube (CBM) if known:\nCurrently on PTL / sundry? (yes/no):\n";

export const WHATSAPP_LOAD_MARKETPLACE_MESSAGE =
  "Hi ZAFTYS - truck load marketplace / TranZfort + ZAFTYS hybrid.\n\nCompany:\nRole (shipper / fleet / dispatcher):\nOrigin:\nDestination:\nTruck body / tonnes:\nNeed: post load / find return load / TMS overflow:\n";

export const WHATSAPP_GTA_GST_MESSAGE =
  "Hi ZAFTYS - GTA GST / RCM vs forward charge desk help.\n\nCompany:\nRole (CFO / AP / logistics):\nMonthly freight band:\nCurrent route (5% RCM / 18% forward with ITC / 5% forward no ITC / mixed / unsure):\nIssue (Annexure V / consignment note / 2B / TMS automation):\n";

export const WHATSAPP_32FT_CONTAINER_MESSAGE =
  "Hi ZAFTYS - 32ft container sizing (SXL vs MXL).\n\nCompany:\nOrigin:\nDestination:\nCargo / approx kg:\nApprox CFT or pallet count:\nNeed: SXL / MXL / HQ / unsure:\n";

export const WHATSAPP_VEHICLE_VERIFICATION_MESSAGE =
  "Hi ZAFTYS - commercial vehicle verification / gate SOP.\n\nCompany:\nPlants / corridors:\nIssue (bogus truck / cloned plate / insurance repudiation / gate automation):\nCurrent checks (paper only / mParivahan / TMS API / none):\n";

export const WHATSAPP_INDENT_OTIF_MESSAGE =
  "Hi ZAFTYS - transporter indent / OTIF cascading desk.\n\nCompany:\nPlant / corridors:\nDaily truck band:\nIssue (dropouts / OTIF / risk-purchase / TMS cascade):\nCurrent process (WhatsApp / Excel / TMS):\n";

export const WHATSAPP_FREIGHT_PROCUREMENT_MESSAGE =
  "Hi ZAFTYS - freight procurement strategy / lane allocation.\n\nCompany:\nPrimary corridors:\nMonthly FTL volume:\nCurrent mix (spot / marketplace / managed / dedicated):\nGoal (TCOS review / managed transport / dedicated fleet / TMS):\n";

/** Vertical quote prefills - keep in sync with industry desk language. */
export const whatsappIndustryPrefill = {
  cement:
    "Hi ZAFTYS, I need a quote for cement / construction freight.\n\nPlant / origin:\nDestination:\nCargo (bagged / bulk / clinker / fly ash / aggregates):\nVolume / trips per week:\n",
  steel:
    "Hi ZAFTYS, I need a quote for steel / coil freight.\n\nMill / origin:\nDestination:\nProduct (coil / plate / TMT / billets):\nWeight / pieces:\n",
  mining:
    "Hi ZAFTYS, I need a quote for mining products freight.\n\nPit / quarry / origin:\nDestination:\nMineral:\nTrips per shift / week:\n",
  container:
    "Hi ZAFTYS, I need a quote for container road haulage.\n\nPort / CFS / origin:\nDestination:\nSize (32 ft / 40 ft):\nWindow:\n",
  manufacturing:
    "Hi ZAFTYS, I need a quote for manufacturing logistics.\n\nPlant / origin:\nDestination:\nFlow (inbound / outbound / inter-plant):\nFrequency / shift window:\n",
} as const;

export const externalLinks = {
  tranzfort: "https://www.tranzfort.com",
  tranzfortAlt: "https://tranzfort.com",
  /** Google Play listing for the TranZfort Android app. */
  tranzfortPlayStore: "https://play.google.com/store/apps/details?id=com.tranzfort.app",
  /** Single-click Windows desktop installer (place built .exe in public/downloads/ or swap to GitHub Release URL). */
  tmsDesktopWin: "/downloads/ZAFTYS-TMS-Setup.exe",
  app: "https://app.zaftys.com",
  linkedin: "https://www.linkedin.com/company/zaftys",
  facebook: "https://www.facebook.com/zaftys",
  instagram: "https://www.instagram.com/zaftys_/",
  /** Add to organizationSameAs only after the Crunchbase org page is live. */
  crunchbase: "https://www.crunchbase.com/organization/zaftys",
  /** Channel display name: ZAFTYS Logistics · handle @ZAFTYS */
  youtube: "https://www.youtube.com/@ZAFTYS",
  /** X (Twitter) · @zaftyslogistics */
  x: "https://x.com/zaftyslogistics",
} as const;

/** Footer social icons (order shown left → right). */
export const footerSocialLinks = [
  { id: "linkedin", label: "ZAFTYS on LinkedIn", href: externalLinks.linkedin },
  { id: "facebook", label: "ZAFTYS on Facebook", href: externalLinks.facebook },
  { id: "instagram", label: "ZAFTYS on Instagram", href: externalLinks.instagram },
  { id: "youtube", label: "ZAFTYS on YouTube", href: externalLinks.youtube },
] as const;

/** Organization schema sameAs - only live third-party entity profiles. */
export const organizationSameAs = [
  externalLinks.linkedin,
  externalLinks.facebook,
  externalLinks.instagram,
  externalLinks.youtube,
  externalLinks.x,
  externalLinks.tranzfort,
] as const;

/** Marketplace claims locked with founder (Dec 2026): strictly 0% commission. */
export const tranzfortCopy = {
  matching: "AI-powered matching",
  listingFree: "0% commission. Post up to 20 loads/day free with 2 to 30-day validity.",
  zeroCommission: "0% commission. Zero hidden fees. Zero forced memberships.",
  listingAndBroker:
    "0% commission. Post up to 20 loads a day for free with 2 to 30-day validity. No listing fees, no search fees, and no forced memberships.",
} as const;

export function whatsappUrl(message = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

/** Grid rule: card counts should divide evenly into row columns (2, 3, or 4). */

export const homeLogisticsServices = [
  {
    id: "3pl",
    title: "3PL Transportation",
    description: "Transportation execution with owned fleet and verified partner capacity.",
    link: "/logistics/3pl-transportation",
  },
  {
    id: "contract",
    title: "Contract Logistics",
    description: "Dedicated programs for recurring freight with SLA management.",
    link: "/logistics/contract-logistics",
  },
  {
    id: "dedicated",
    title: "Dedicated Fleet",
    description: "Assigned trucks and drivers on plant, mill, or DC programs.",
    link: "/logistics/dedicated-fleet",
  },
  {
    id: "industrial",
    title: "Industrial Freight",
    description: "Heavy freight for steel, cement, mining, and project cargo.",
    link: "/logistics/industrial-freight",
  },
  {
    id: "container",
    title: "Container Transportation",
    description: "Port-to-market, factory-to-port, and city movements.",
    link: "/logistics/container-transportation",
  },
  {
    id: "fleet",
    title: "Our Fleet",
    description: "Owned heavy-vehicle capacity from LCV through ODC.",
    link: "/fleet",
  },
] as const;

/** @deprecated Use homeLogisticsServices */
export const homeProducts = homeLogisticsServices;

/** 6 catalogue cards: 5 vehicle classes + contract as a program (2 rows x 3 cols) */
export const vehicleClasses = [
  {
    id: "lcv",
    title: "LCV",
    tagline: "Distribution and regional FTL",
    kind: "class" as const,
    description:
      "Open and closed LCV: Ace, Dost, and 14ft to 24ft, including 6W container. Not house shifting. Not two-wheeler last mile.",
    link: "/fleet#lcv",
  },
  {
    id: "heavy",
    title: "Heavy load",
    tagline: "Multi-axle, flatbed, project cargo",
    kind: "class" as const,
    description:
      "Open truck, trailer, tipper, and ODC: coils, machinery, low bed, and oversize-aware work. Plant windows, weighbridge, and axle limits.",
    link: "/fleet#heavy",
  },
  {
    id: "container",
    title: "Container",
    tagline: "Sealed and box-body freight",
    kind: "class" as const,
    description:
      "Container trailers and closed body for palletised, weather-sensitive, and high-value cargo, including plant-to-warehouse moves.",
    link: "/fleet#container",
  },
  {
    id: "tanker",
    title: "Tanker",
    tagline: "Liquids",
    kind: "class" as const,
    description:
      "Tankers quoted per cargo: water, chemical, acid, petroleum, and edible oil.",
    link: "/fleet#tanker",
  },
  {
    id: "bulker",
    title: "Bulker",
    tagline: "Loose and bagged bulk",
    kind: "class" as const,
    description:
      "Cement, fly ash, lime, and powder bulkers on plant-to-project lanes.",
    link: "/fleet#bulker",
  },
  {
    id: "contract",
    title: "Contract fleet",
    tagline: "Dedicated lanes (program)",
    kind: "program" as const,
    description:
      "Assigned trucks and drivers on a plant, mill, or DC program. Any class, on a longer ticket.",
    link: "/fleet#contract",
  },
] as const;

/** Industries shown on homepage - keep in sync with industries-data */
export const homeIndustries = [
  { name: "Cement & Construction", slug: "cement", image: "/images/marketing/industry-cement.webp?v=2" },
  { name: "Port & Container Road", slug: "container-transport", image: "/images/marketing/industry-container.webp" },
  { name: "Mining Products", slug: "coal-mining", image: "/images/marketing/industry-coal-mining.webp?v=2" },
  { name: "Steel & Metals", slug: "steel-metals", image: "/images/marketing/industry-steel-metals.webp?v=2" },
  { name: "Manufacturing", slug: "manufacturing", image: "/images/marketing/industry-manufacturing.webp?v=2" },
  { name: "FMCG", slug: "fmcg", image: "/images/marketing/industry-fmcg.webp" },
  { name: "Chemicals", slug: "chemicals", image: "/images/marketing/industry-chemicals.webp" },
  { name: "Industrial Logistics", slug: "industrial-logistics", image: "/images/marketing/industry-industrial-logistics.webp" },
] as const;

/** 3 operating-model pillars for homepage section 2 (not a service catalog) */
export const homeOperatingModel = [
  {
    id: "fleet",
    step: "01",
    title: "Owned fleet",
    description: "Company trucks from LCV through ODC on corridors we run every week.",
    link: "/fleet",
  },
  {
    id: "contract",
    step: "02",
    title: "Contract logistics",
    description: "Dedicated programs for recurring plant, mill, and DC freight with SLA management.",
    link: "/logistics/contract-logistics",
  },
  {
    id: "network",
    step: "03",
    title: "Network capacity",
    description: "Verified partners and TranZfort when surge exceeds owned fleet. Always labeled clearly.",
    link: "/network",
  },
] as const;

/** 4 primary services on homepage - full list lives on /logistics */
export const homeFeaturedLogisticsServices = homeLogisticsServices.filter((s) =>
  (["3pl", "contract", "industrial", "container"] as const).includes(s.id as "3pl" | "contract" | "industrial" | "container"),
);

/** 4 primary industries on homepage - full grid on /industries */
export const homeFeaturedIndustries = homeIndustries.filter((i) =>
  (["cement", "steel-metals", "coal-mining", "manufacturing"] as const).includes(i.slug as "cement" | "steel-metals" | "coal-mining" | "manufacturing"),
);

export const truckTypes = [
  {
    id: "lcv",
    title: "LCV",
    tagline: "Distribution · regional FTL",
    description:
      "Open and closed LCV: Ace, Dost, and 14ft to 24ft, including 6W container. Not house shifting. Not two-wheeler last mile.",
  },
  {
    id: "open-body",
    title: "Open Body",
    tagline: "7-35T · bulk solids",
    description: "High-side and flat-deck trucks for coal, aggregates, bagged cement, and steel lengths.",
  },
  {
    id: "tipper",
    title: "Tipper / Dumper",
    tagline: "16-35T · loose bulk",
    description: "Hydraulic discharge for sand, ore, overburden, and mine outbound on pit-to-plant lanes.",
  },
  {
    id: "flatbed",
    title: "Flatbed / Low-bed",
    tagline: "20-40T · heavy load",
    description: "Open deck and multi-axle trailers for steel coils, machinery, pipes, and project cargo.",
  },
  {
    id: "tanker",
    title: "Bulk Tanker",
    tagline: "Liquids",
    description: "Water, chemical, acid, petroleum, and edible oil, quoted per cargo and corridor.",
  },
  {
    id: "container",
    title: "Container / Box",
    tagline: "Sealed freight",
    description: "Box-body and container configurations for palletized, weather-sensitive, and high-value cargo.",
  },
] as const;

export const materialTypes = [
  {
    id: "mining",
    title: "Mining & Bulk",
    description: "Coal, iron ore, limestone, bauxite, and quarry aggregates on tipper programs.",
  },
  {
    id: "construction",
    title: "Construction",
    description: "Cement, clinker, sand, and ready-mix inputs for plants, projects, and dealer networks.",
  },
  {
    id: "metals",
    title: "Metals & Steel",
    description: "Coils, plates, billets, and structural sections with weighbridge and axle discipline.",
  },
  {
    id: "energy",
    title: "Energy & Chemicals",
    description: "Petroleum products, industrial chemicals, and lubricants with haz-route awareness.",
  },
  {
    id: "fmcg",
    title: "FMCG",
    description: "Regional FTL and commercial LCV with OTIF focus on factory-to-DC and hub lanes.",
  },
  {
    id: "agriculture",
    title: "Agriculture",
    description: "Seasonal grain and agri bulk with scalable capacity during harvest windows.",
  },
] as const;

export const networkHighlights = [
  { title: "20 free loads/day (2–30 day validity)", desc: "Post daily industrial or spot loads for free with 2 to 30-day validity, no listing fees or forced memberships." },
  { title: "0% commission, zero hidden margins", desc: "Eliminate layered broker commissions. Connect directly with verified shippers and truck owners." },
  { title: "In-app chat + embedded load cards", desc: "Route, weight, and rate cards stay pinned inside chat, no messy WhatsApp screenshots." },
  { title: "Hindi & English voice (TTS)", desc: "Built for mid-range Android phones with Hindi and English text-to-speech read-aloud on the highway." },
  { title: "Verified truckers & LR/POD uploads", desc: "KYC, RC verification, one-click booking approvals, and LR/POD photo proofs inside the app." },
  { title: "Live One-Push from ZAFTYS TMS", desc: "Push open loads straight from your ZAFTYS TMS dispatch board to TranZfort in one click." },
] as const;

/** Qualitative & pricing trust strip - verified labels */
export const homeTrustStrip = [
  { label: "$0 Forever", sublabel: "Free Solo Dom & EXIM TMS" },
  { label: "Free Local AI", sublabel: "Unlimited Offline NAN-C" },
  { label: "$79 / $179", sublabel: "5-Seat Dom & EXIM Team" },
  { label: "0% Commission", sublabel: "Zero Per-Shipment Fees" },
  { label: "DCSA & ONE Record", sublabel: "BYOC Global Visibility" },
  { label: "3PL & Brokerage", sublabel: "Own Fleet + TranZfort" },
] as const;
