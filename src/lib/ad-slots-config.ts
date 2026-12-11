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
    body: "Unlimited free local NAN-C AI on $0 Solo — or 5 seats + Cloud AI + BYOK from $79/mo (Dom) / $179/mo (EXIM).",
    ctaLabel: "Explore ZAFTYS TMS",
    href: "/pricing?utm_source=zoneb_banner&utm_campaign=zaftys_tms",
    media: {
      kind: "video",
      wideSrc: "/images/banners/tms-wide.mp4",
      cardSrc: "/images/banners/tms-card.mp4",
      posterWideSrc: "/images/banners/tms-wide.png",
      posterCardSrc: "/images/banners/tms-card.jpg",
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
    headline: "Post Industrial Loads Free & Book Verified Trucks (₹0 Commission)",
    body: "Direct transporter bids, in-app chat with embedded load cards & fast dispatch.",
    ctaLabel: "Download on Play Store",
    href: "https://play.google.com/store/apps/details?id=com.tranzfort.app",
    external: true,
    media: {
      kind: "video",
      wideSrc: "/images/banners/tranzfort-supplier-wide.mp4",
      cardSrc: "/images/banners/tranzfort-supplier-card.mp4",
      posterWideSrc: "/images/banners/tranzfort-supplier-wide.png",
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
    headline: "Find Direct Return Loads at ₹0 Commission on TranZfort",
    body: "Stop paying 5-10% broker cuts. Chat directly with shippers & book return trips.",
    ctaLabel: "Download on Play Store",
    href: "https://play.google.com/store/apps/details?id=com.tranzfort.app",
    external: true,
    media: {
      kind: "video",
      wideSrc: "/images/banners/tranzfort-trucker-wide.mp4",
      cardSrc: "/images/banners/tranzfort-trucker-card.mp4",
      posterWideSrc: "/images/banners/tranzfort-trucker-wide.png",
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
        kind: "video",
        wideSrc: "/images/banners/tms-wide.mp4",
        cardSrc: "/images/banners/tms-card.mp4",
        posterWideSrc: "/images/banners/tms-wide.png",
        posterCardSrc: "/images/banners/tms-card.jpg",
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
      badge: "TranZfort · ₹0 Commission",
      headline: "Find direct return loads or post loads free on TranZfort",
      body: "Direct supplier and trucker matching on Android across Indian corridors.",
      ctaLabel: "Download TranZfort Free",
      href: "https://play.google.com/store/apps/details?id=com.tranzfort.app",
      external: true,
      media: {
        kind: "video",
        wideSrc: "/images/banners/tranzfort-trucker-wide.mp4",
        cardSrc: "/images/banners/tranzfort-trucker-card.mp4",
        posterWideSrc: "/images/banners/tranzfort-trucker-wide.png",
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
 * Returns the 0-based section index after which to insert the in-flow `mid_card` slot.
 * Returns -1 when the article is too short to warrant a mid-article unit.
 */
export function midArticleInsertAfterIndex(sectionCount: number): number {
  if (sectionCount < 3) return -1;
  return Math.min(1, Math.floor(sectionCount / 2) - 1);
}
