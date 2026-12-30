/**
 * Zone B Smart Ad Slot Configuration (STRICTLY Zone B: /free-tools/*, /resources, /blog/*, /reports/*).
 * Zone A commercial pages MUST NEVER import or render SmartAdSlot or SidebarAdStack.
 * See docs/adsense-and-sponsor-monetization.md.
 */

export type AdSlotId =
  | "post_answer"
  | "mid_card"
  | "sidebar"
  | "sidebar_1"
  | "sidebar_2"
  | "sidebar_3";

export type AdSlotMode = "house" | "sponsor" | "adsense";

export type AdContext = "default" | "ftl_freight" | "global_exim" | "compliance_docs" | "reports";

export type AdMediaAsset = {
  /** Use "image" for static WebP/PNG/JPG, animated WebP, or GIF; "video" for silent WebM/MP4 loops. */
  kind: "image" | "video";
  /** Wide banner: 1456×260 px (2× of 728×130) for desktop post_answer, mid_card & wide carousel. */
  wideSrc: string;
  /** Card banner: 600×500 px (2× of 300×250) for desktop sidebar rail & mobile carousel (<640px). */
  cardSrc: string;
  /** Optional static fallback poster for video loops. */
  posterWideSrc?: string;
  posterCardSrc?: string;
  alt: string;
};

export type SponsorCreative = {
  id: string;
  badge: string;
  /** Fallback text fields used only when `media` is not yet configured. */
  headline: string;
  body: string;
  ctaLabel: string;
  /** Customizable campaign divert URL (internal route or external URL with UTMs). */
  href: string;
  external?: boolean;
  /**
   * Optional real product UI screenshot shown on context-aware cards
   * (Global EXIM, Compliance/Docs, Market Reports) instead of repeating trucker videos.
   */
  previewImg?: string;
  previewAlt?: string;
  /**
   * Optional full-bleed clickable visual banner (image / animated WebP / GIF / silent video).
   * When set, SmartAdSlot renders ONLY the clickable media asset (no text card or CTA button).
   */
  media?: AdMediaAsset;
};

export type AdSlotConfig = {
  mode: AdSlotMode;
  adsenseClient?: string;
  adsenseSlot?: string;
  sponsor?: SponsorCreative;
  house: SponsorCreative;
};

const ADSENSE_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT?.trim() || "";

const sidebarCard1: AdSlotConfig = {
  mode: ADSENSE_CLIENT ? "adsense" : "house",
  adsenseClient: ADSENSE_CLIENT,
  adsenseSlot: import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR_1?.trim() || "",
  house: {
    id: "house-tms-webapp",
    badge: "ZAFTYS TMS",
    headline: "Free $0 Solo Domestic & EXIM AI TMS (Team from $79/mo)",
    body: "Unlimited free local NAN-C AI on $0 Solo, or 5 seats + Cloud AI + BYOK from $79/mo (Dom) / $179/mo (EXIM).",
    ctaLabel: "Explore ZAFTYS TMS",
    href: "/pricing?utm_source=zoneb_banner&utm_campaign=zaftys_tms",
    media: {
      kind: "image",
      wideSrc: "/images/banners/tms-wide.png",
      cardSrc: "/images/banners/tms-card.jpg",
      alt: "ZAFTYS TMS - Free $0 Solo Domestic & International EXIM AI TMS (Team from $79/mo)",
    },
  },
};

const sidebarCard2: AdSlotConfig = {
  mode: ADSENSE_CLIENT ? "adsense" : "house",
  adsenseClient: ADSENSE_CLIENT,
  adsenseSlot: import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR_2?.trim() || "",
  house: {
    id: "house-tranzfort-supplier",
    badge: "TranZfort · Suppliers",
    headline: "Post Industrial Loads Free & Book Verified Trucks (0% Commission)",
    body: "Direct transporter bids, in-app chat with embedded load cards & fast dispatch.",
    ctaLabel: "Download on Play Store",
    href: "https://play.google.com/store/apps/details?id=com.tranzfort.app",
    external: true,
    media: {
      kind: "video",
      wideSrc: "/images/banners/tranzfort-supplier-wide.mp4",
      cardSrc: "/images/banners/tranzfort-supplier-card.mp4",
      posterWideSrc: "/images/banners/tranzfort-supplier-wide.webp",
      posterCardSrc: "/images/banners/tranzfort-supplier-card.jpg",
      alt: "TranZfort for Shippers & Suppliers - Post 20 Loads/Day Free at 0% Commission",
    },
  },
};

const sidebarCard3: AdSlotConfig = {
  mode: ADSENSE_CLIENT ? "adsense" : "house",
  adsenseClient: ADSENSE_CLIENT,
  adsenseSlot: import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR_3?.trim() || "",
  house: {
    id: "house-tranzfort-trucker",
    badge: "TranZfort · Truckers",
    headline: "Find Direct Return Loads at 0% Commission on TranZfort",
    body: "Eliminate layered broker commissions. Chat directly with shippers & book return trips.",
    ctaLabel: "Download on Play Store",
    href: "https://play.google.com/store/apps/details?id=com.tranzfort.app",
    external: true,
    media: {
      kind: "video",
      wideSrc: "/images/banners/tranzfort-trucker-wide.mp4",
      cardSrc: "/images/banners/tranzfort-trucker-card.mp4",
      posterWideSrc: "/images/banners/tranzfort-trucker-wide.webp",
      posterCardSrc: "/images/banners/tranzfort-trucker-card.jpg",
      alt: "TranZfort for Fleet Owners & Truckers - Find Direct Return Loads at 0% Commission",
    },
  },
};

/**
 * Default mode is "house" until AdSense publisher ID (VITE_ADSENSE_CLIENT) or
 * a paid Direct B2B Sponsor is configured, guaranteeing zero blank boxes and zero CLS.
 */
export const adSlotsConfig: Record<AdSlotId, AdSlotConfig> = {
  post_answer: {
    mode: ADSENSE_CLIENT ? "adsense" : "house",
    adsenseClient: ADSENSE_CLIENT,
    adsenseSlot: import.meta.env.VITE_ADSENSE_SLOT_POST_ANSWER?.trim() || "",
    house: {
      id: "house-tms-post-answer",
      badge: "ZAFTYS TMS",
      headline: "Free $0 Solo Domestic & International EXIM AI TMS",
      body: "Print Studio + 3D Loader + Local NAN-C AI free for 1 user, or 5 seats + Cloud AI + BYOK from $79/mo.",
      ctaLabel: "See TMS Pricing",
      href: "/pricing?utm_source=zoneb_post_answer&utm_campaign=zaftys_tms",
      media: {
        kind: "image",
        wideSrc: "/images/banners/tms-wide.png",
        cardSrc: "/images/banners/tms-card.jpg",
        alt: "ZAFTYS TMS - Free $0 Solo Domestic & International EXIM AI TMS (Team from $79/mo)",
      },
    },
  },
  mid_card: {
    mode: ADSENSE_CLIENT ? "adsense" : "house",
    adsenseClient: ADSENSE_CLIENT,
    adsenseSlot: import.meta.env.VITE_ADSENSE_SLOT_MID_CARD?.trim() || "",
    house: {
      id: "house-tranzfort-mid-card",
      badge: "TranZfort · 0% Commission",
      headline: "Find direct return loads or post loads free on TranZfort",
      body: "Direct supplier and trucker matching on Android across Indian corridors.",
      ctaLabel: "Download TranZfort Free",
      href: "https://play.google.com/store/apps/details?id=com.tranzfort.app",
      external: true,
      media: {
        kind: "video",
        wideSrc: "/images/banners/tranzfort-trucker-wide.mp4",
        cardSrc: "/images/banners/tranzfort-trucker-card.mp4",
        posterWideSrc: "/images/banners/tranzfort-trucker-wide.webp",
        posterCardSrc: "/images/banners/tranzfort-trucker-card.jpg",
        alt: "TranZfort for Fleet Owners & Truckers - Find Direct Return Loads at 0% Commission",
      },
    },
  },
  sidebar: sidebarCard1,
  sidebar_1: sidebarCard1,
  sidebar_2: sidebarCard2,
  sidebar_3: sidebarCard3,
};

/**
 * Context-aware house creatives so Global EXIM blogs, GST/TDS/document compliance guides,
 * and institutional Market Reports show relevant real product UI screenshots instead of
 * repeating domestic TranZfort trucker videos.
 */
const contextualHouseCreatives: Record<
  Exclude<AdContext, "default">,
  Partial<Record<AdSlotId, SponsorCreative>>
> = {
  ftl_freight: {
    post_answer: {
      id: "ctx-ftl-corridors-wide",
      badge: "ZAFTYS FTL Freight Desk · Own Fleet + Verified Network",
      headline: "Book 32ft Containers, 40ft Coil Trailers & Heavy FTL Trucks",
      body: "Up-and-down owned fleet across Mumbai, Navi Mumbai, JNPT, Wada, Pune, Aurangabad, Jalna, Nagpur, Hinganghat, Chandrapur, Hazira, Vapi, Silvassa, Raipur & Durg.",
      ctaLabel: "Book FTL Truck",
      href: "/logistics/corridors?utm_source=zoneb_ftl&utm_campaign=ftl_freight",
      previewImg: "/images/corridors/corridor-trunks.webp",
      previewAlt: "ZAFTYS heavy FTL container and trailer trucks on Indian highway corridors",
    },
    mid_card: {
      id: "ctx-ftl-central-west-mid",
      badge: "Central India ↔ Western Coast · Up & Down",
      headline: "Need Spot FTL or Monthly Contract Trucks on Maharashtra, Gujarat & CG Lanes?",
      body: "Rate-locked indents, 5-Rule RC/DL gate checks, weighbridge audit, and zero-login live GPS tracking links from one operations desk.",
      ctaLabel: "Get Lane Quote",
      href: "/logistics?utm_source=zoneb_ftl_mid&utm_campaign=ftl_freight",
      previewImg: "/images/corridors/corridor-steel.webp",
      previewAlt: "ZAFTYS steel coil flatbed trailer and industrial freight operations",
    },
    sidebar_1: {
      id: "ctx-ftl-s1",
      badge: "ZAFTYS FTL Desk",
      headline: "Book FTL Trucks: MH, South GJ & Central India",
      body: "Mumbai, JNPT, Wada, Pune, Aurangabad, Jalna, Nagpur, Chandrapur, Hazira & Raipur up-down FTL.",
      ctaLabel: "Get Truck Quote",
      href: "/logistics/corridors?utm_source=zoneb_ftl_rail&utm_campaign=ftl_freight",
      previewImg: "/images/corridors/corridor-ports.webp",
      previewAlt: "ZAFTYS port container and highway FTL freight",
    },
    sidebar_2: {
      id: "ctx-ftl-s2",
      badge: "TranZfort · 0% App",
      headline: "Post 20 Loads/Day Free or Find Return Loads (0%)",
      body: "0% commission and $0 monthly charges for shippers, fleet owners, and truck drivers.",
      ctaLabel: "Explore TranZfort",
      href: "/network/tranzfort?utm_source=zoneb_ftl_rail&utm_campaign=tranzfort",
      previewImg: "/images/tms/2026-fleet-hub.webp",
      previewAlt: "TranZfort 0% commission freight network",
    },
    sidebar_3: {
      id: "ctx-ftl-s3",
      badge: "ZAFTYS TMS · $0 Solo",
      headline: "Free $0 Solo Domestic & EXIM Transport OS",
      body: "3-copy LR/Bilty Print Studio, Party vs Truck-Hire ledger, Tally sync & local NAN-C AI.",
      ctaLabel: "See TMS Pricing",
      href: "/pricing?utm_source=zoneb_ftl_rail&utm_campaign=zaftys_tms",
      previewImg: "/images/tms/2026-command-center.webp",
      previewAlt: "ZAFTYS TMS operational command center",
    },
  },
  global_exim: {
    post_answer: {
      id: "ctx-exim-tms-wide",
      badge: "ZAFTYS EXIM TMS",
      headline: "Multi-Leg Ocean, Air & Rail EXIM TMS ($0 Solo Forever)",
      body: "BYOC DCSA v3.0 & IATA ONE Record tracking at $0 markup, 3D container load planner, demurrage clocks, and local NAN-C doc parsing.",
      ctaLabel: "Explore EXIM TMS",
      href: "/exim-tms?utm_source=zoneb_exim&utm_campaign=exim_tms",
      previewImg: "/images/exim/exim-overview.webp",
      previewAlt: "ZAFTYS TMS International EXIM & Customs overview screen",
    },
    mid_card: {
      id: "ctx-exim-nanc-mid",
      badge: "NAN-C Local AI",
      headline: "Parse Commercial Invoices, Packing Lists & MBL/HBL Offline",
      body: "Zero data egress. Deterministic validators check weights, totals, and HS codes with schema-validated JSON output.",
      ctaLabel: "Explore NAN-C",
      href: "/nan-c?utm_source=zoneb_exim&utm_campaign=nan_c",
      previewImg: "/images/tms/2026-nan-c-approve.webp",
      previewAlt: "NAN-C AI approval guardrail screen inside ZAFTYS TMS",
    },
    sidebar_1: {
      id: "ctx-exim-s1",
      badge: "ZAFTYS EXIM TMS",
      headline: "EXIM AI TMS: $0 Solo · $179/mo Team",
      body: "Multi-leg Ocean, Air & Rail shipments, BYOC carrier APIs, 3D load planner & free trade data mirror.",
      ctaLabel: "Explore EXIM TMS",
      href: "/exim-tms?utm_source=zoneb_exim_rail&utm_campaign=exim_tms",
      previewImg: "/images/exim/exim-containers-dd.webp",
      previewAlt: "ZAFTYS TMS Containers, D&D Clocks & ISO 6346 validator screen",
    },
    sidebar_2: {
      id: "ctx-exim-s2",
      badge: "NAN-C · On-Prem AI",
      headline: "Local Sovereign AI for Trade Docs & ERP",
      body: "Schema-validated JSON payloads, local workstation execution (4-16 GB / 24-32 GB GPU), zero outbound API calls, and Schema-Validation PoV.",
      ctaLabel: "Explore NAN-C",
      href: "/nan-c?utm_source=zoneb_exim_rail&utm_campaign=nan_c",
      previewImg: "/images/tms/2026-nan-c-approve.webp",
      previewAlt: "NAN-C local AI approval workflow",
    },
    sidebar_3: {
      id: "ctx-exim-s3",
      badge: "Pricing",
      headline: "Start $0 Solo Forever. Flat Team Tiers.",
      body: "No per-container or per-shipment markups. Windows desktop app included free.",
      ctaLabel: "See Pricing",
      href: "/pricing?utm_source=zoneb_exim_rail&utm_campaign=pricing",
      previewImg: "/images/tms/2026-shipments-lifecycle.webp",
      previewAlt: "ZAFTYS TMS shipment lifecycle screen",
    },
  },
  compliance_docs: {
    post_answer: {
      id: "ctx-docs-studio-wide",
      badge: "Print Studio",
      headline: "3-Copy LR/Bilty, Challan & GST Invoice Print Studio ($0 Solo)",
      body: "5 document types across 7 paper sizes (A4, A5, 80mm thermal, dot-matrix) with GST RCM, TDS 194C/393 rules, and offline doc-series leasing.",
      ctaLabel: "Explore Print Studio",
      href: "/documents?utm_source=zoneb_docs&utm_campaign=print_studio",
      previewImg: "/images/tms/2026-print-studio.webp",
      previewAlt: "ZAFTYS Print Studio LR and Bilty layout screenshot",
    },
    mid_card: {
      id: "ctx-docs-gst-mid",
      badge: "Billing & Audit",
      headline: "Immutable Double-Entry Freight Ledger + Tally Sync",
      body: "Verify base freight, GST checksums, e-Way Bill validity, and 3-way weighbridge variances without manual re-typing.",
      ctaLabel: "Explore ZAFTYS TMS",
      href: "/zaftys-tms?utm_source=zoneb_docs&utm_campaign=zaftys_tms",
      previewImg: "/images/tms/2026-billing-gst.webp",
      previewAlt: "ZAFTYS TMS GST billing and audit screen",
    },
    sidebar_1: {
      id: "ctx-docs-s1",
      badge: "Print Studio",
      headline: "LR/Bilty & GST Docs (5 Types × 7 Sizes)",
      body: "Print A4, A5, 80mm thermal & dot-matrix copies with offline number-series leasing.",
      ctaLabel: "Explore Print Studio",
      href: "/documents?utm_source=zoneb_docs_rail&utm_campaign=print_studio",
      previewImg: "/images/tms/2026-print-studio.webp",
      previewAlt: "ZAFTYS Print Studio screenshot",
    },
    sidebar_2: {
      id: "ctx-docs-s2",
      badge: "NAN-C OCR",
      headline: "Local Bilty & Invoice OCR (No LLM Math)",
      body: "Extract messy carrier PDFs on-device while deterministic code checks GST & totals.",
      ctaLabel: "Explore NAN-C",
      href: "/nan-c?utm_source=zoneb_docs_rail&utm_campaign=nan_c",
      previewImg: "/images/tms/2026-nan-c-approve.webp",
      previewAlt: "NAN-C approval guardrails screenshot",
    },
    sidebar_3: {
      id: "ctx-docs-s3",
      badge: "GST & Tally Sync",
      headline: "Dual-Ledger Khata & Tally Prime Export",
      body: "Stop silent edits with SHA-256 rate freeze, TDS 194C/393 checks, and clean GST exports.",
      ctaLabel: "See TMS Pricing",
      href: "/pricing?utm_source=zoneb_docs_rail&utm_campaign=pricing",
      previewImg: "/images/tms/2026-billing-gst.webp",
      previewAlt: "ZAFTYS TMS GST billing screen",
    },
  },
  reports: {
    post_answer: {
      id: "ctx-rep-tms-wide",
      badge: "ZAFTYS Transport OS",
      headline: "Domestic & EXIM Agentic Transport OS Built on an Immutable Truth Spine",
      body: "Role-scoped RBAC APIs, row-level tenant isolation, YMS QR gate control, 3-way freight audit, and Scope 1-3 ESG reporting.",
      ctaLabel: "Explore ZAFTYS TMS",
      href: "/zaftys-tms?utm_source=zoneb_reports&utm_campaign=zaftys_tms",
      previewImg: "/images/tms/2026-command-center.webp",
      previewAlt: "ZAFTYS TMS command center screenshot",
    },
    mid_card: {
      id: "ctx-rep-nanc-mid",
      badge: "Enterprise AI",
      headline: "Book a NAN-C Core Schema-Validation PoV (Zero Data Egress)",
      body: "Benchmark our proprietary 3-tier logistics AI against your anonymized LRs, invoices, and ERP schemas locally before signing an annual node license.",
      ctaLabel: "Explore NAN-C",
      href: "/nan-c?utm_source=zoneb_reports&utm_campaign=nan_c",
      previewImg: "/images/tms/2026-nan-c-approve.webp",
      previewAlt: "NAN-C governance and approval screen",
    },
    sidebar_1: {
      id: "ctx-rep-s1",
      badge: "ZAFTYS TMS",
      headline: "Agentic AI Transport OS ($0 Solo)",
      body: "Domestic FTL/PTL + multi-leg EXIM, Tally sync, YMS QR gate & 7 zero-login portals.",
      ctaLabel: "Explore TMS",
      href: "/zaftys-tms?utm_source=zoneb_reports_rail&utm_campaign=zaftys_tms",
      previewImg: "/images/tms/2026-command-center.webp",
      previewAlt: "ZAFTYS TMS command center",
    },
    sidebar_2: {
      id: "ctx-rep-s2",
      badge: "NAN-C Core",
      headline: "Air-Gapped On-Premise Logistics AI",
      body: "Local data-sovereign inference (4-16 GB / 24-32 GB GPU), NO_LLM_MATH, and < 1s kill-switch.",
      ctaLabel: "Book PoV",
      href: "/nan-c?utm_source=zoneb_reports_rail&utm_campaign=nan_c",
      previewImg: "/images/tms/2026-nan-c-approve.webp",
      previewAlt: "NAN-C approval screen",
    },
    sidebar_3: {
      id: "ctx-rep-s3",
      badge: "TranZfort · 0%",
      headline: "0% Commission Loads & Free Driver Hiring",
      body: "DB-locked 0.00% commission freight marketplace connected natively to ZAFTYS TMS.",
      ctaLabel: "Explore TranZfort",
      href: "/network/tranzfort?utm_source=zoneb_reports_rail&utm_campaign=tranzfort",
      previewImg: "/images/tms/2026-fleet-hub.webp",
      previewAlt: "ZAFTYS fleet and TranZfort network hub",
    },
  },
};

export function getContextualHouseCreative(
  slotId: AdSlotId,
  context: AdContext = "default",
): SponsorCreative {
  if (context === "default") return adSlotsConfig[slotId].house;
  const resolvedKey: AdSlotId = slotId === "sidebar" ? "sidebar_1" : slotId;
  return contextualHouseCreatives[context][resolvedKey] ?? adSlotsConfig[slotId].house;
}

export function resolveAdContextForPost(post: {
  slug: string;
  locale?: string;
}): AdContext {
  if (post.locale === "en_US") return "global_exim";
  const s = post.slug.toLowerCase();
  if (
    /32-feet-container|odc-|axle-load|truck-freight-rates|container-trucking|chemical-hazchem|rail-rakes|diesel-surcharge|plant-detention|spot-market-vs-dedicated|freight-procurement|transporter-indent/.test(
      s,
    )
  ) {
    return "ftl_freight";
  }
  if (
    /gst|tds|rcm|bilty|lorry-receipt|eway-bill|e-way-bill|dual-ledger|epod|invoice|tms-software-pricing|offline-local-ai/.test(
      s,
    )
  ) {
    return "compliance_docs";
  }
  return "default";
}

/**
 * Returns the 0-based section index after which to insert the in-flow `mid_card` slot.
 * Returns -1 when the article is too short to warrant a mid-article unit.
 */
export function midArticleInsertAfterIndex(sectionCount: number): number {
  if (sectionCount < 3) return -1;
  return Math.min(1, Math.floor(sectionCount / 2) - 1);
}
