/**
 * Zone B Smart Ad Slot Configuration (STRICTLY Zone B: /resources/*, /blog/*, /reports/*).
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

export type SponsorCreative = {
  id: string;
  badge: string;
  headline: string;
  body: string;
  ctaLabel: string;
  href: string;
  external?: boolean;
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
    id: "sidebar-tms-pricing",
    badge: "Ad Slot 1 · Sponsored / House",
    headline: "Run dispatch, bilty & billing from ₹2,999/mo",
    body: "5 seats, Print Studio, Nancy AI (local + 1,000 credits + BYOK) & desktop local print.",
    ctaLabel: "See TMS Pricing",
    href: "/pricing",
  },
};

const sidebarCard2: AdSlotConfig = {
  mode: ADSENSE_CLIENT ? "adsense" : "house",
  adsenseClient: ADSENSE_CLIENT,
  adsenseSlot: import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR_2?.trim() || "",
  house: {
    id: "sidebar-b2b-sponsor-tyres-gps",
    badge: "Ad Slot 2 · B2B Partner",
    headline: "Fleet Partner Slot (Tyres · AIS-140 GPS · Finance)",
    body: "Reach Indian fleet owners, plant dispatchers & industrial shippers reading Zone B tools.",
    ctaLabel: "Sponsor This Slot",
    href: "/contact?intent=support",
  },
};

const sidebarCard3: AdSlotConfig = {
  mode: ADSENSE_CLIENT ? "adsense" : "house",
  adsenseClient: ADSENSE_CLIENT,
  adsenseSlot: import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR_3?.trim() || "",
  house: {
    id: "sidebar-tranzfort-free",
    badge: "Ad Slot 3 · Sponsored / House",
    headline: "Find direct return loads at ₹0 on TranZfort",
    body: "Post loads, chat with embedded load cards & approve bookings on Android—zero commission.",
    ctaLabel: "Explore TranZfort",
    href: "/network/tranzfort",
  },
};

/**
 * Default mode is "house" until AdSense publisher ID (VITE_ADSENSE_CLIENT) or
 * a paid Direct B2B Sponsor is configured — guaranteeing zero blank boxes and zero CLS.
 */
export const adSlotsConfig: Record<AdSlotId, AdSlotConfig> = {
  post_answer: {
    mode: ADSENSE_CLIENT ? "adsense" : "house",
    adsenseClient: ADSENSE_CLIENT,
    adsenseSlot: import.meta.env.VITE_ADSENSE_SLOT_POST_ANSWER?.trim() || "",
    house: {
      id: "house-print-studio",
      badge: "ZAFTYS Tool",
      headline: "Create GST-ready 3-copy LR / Bilty PDFs free — no login required",
      body: "Generate Consignor, Consignee & Driver copies with HSN 996511 / RCM toggle, or automate branded Print Studio inside ZAFTYS TMS (₹2,999/mo).",
      ctaLabel: "Open Free LR Maker",
      href: "/resources/lr-bilty-generator",
    },
  },
  mid_card: {
    mode: ADSENSE_CLIENT ? "adsense" : "house",
    adsenseClient: ADSENSE_CLIENT,
    adsenseSlot: import.meta.env.VITE_ADSENSE_SLOT_MID_CARD?.trim() || "",
    house: {
      id: "house-tranzfort-zero",
      badge: "Sponsored Partner / Network",
      headline: "Find return loads or fill overflow trucks on TranZfort (₹0 Forever)",
      body: "Direct supplier and trucker matching with in-app chat load cards across Indian industrial corridors.",
      ctaLabel: "Explore TranZfort Free",
      href: "/network/tranzfort",
    },
  },
  sidebar: sidebarCard1,
  sidebar_1: sidebarCard1,
  sidebar_2: sidebarCard2,
  sidebar_3: sidebarCard3,
};

/**
 * Returns the 0-based section index after which to insert the in-flow `mid_card` slot.
 * Returns -1 when the article is too short to warrant a mid-article unit.
 */
export function midArticleInsertAfterIndex(sectionCount: number): number {
  if (sectionCount < 3) return -1;
  return Math.min(1, Math.floor(sectionCount / 2) - 1);
}
