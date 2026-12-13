/**
 * Single source of truth for ZAFTYS 100% USD pricing, quotas, and canonical product claims.
 * Locked 2026-12-13 (see docs/code-writing-rules-dec-26.md & docs/review-dec-12-26.md).
 * Import from here rather than hardcoding prices or legacy INR tiers across pages/blogs/tools.
 */

export const PRICING_CONFIG = {
  currency: "USD",
  symbol: "$",
  domestic: {
    solo: { name: "Domestic Solo", price: "$0", cadence: "/mo forever", seats: "1 user", vehicles: "3 tracked vehicles", quota: "40 trips/mo" },
    team: { name: "Domestic Team", price: "$79", cadence: "/mo", seats: "5 seats", vehicles: "25 tracked vehicles", quota: "400 trips/mo" },
    enterprise: { name: "Domestic Enterprise", price: "$399", cadence: "/mo", seats: "25+ seats", vehicles: "150 tracked vehicles", quota: "2,500 trips/mo" },
  },
  international: {
    solo: { name: "International EXIM Solo", price: "$0", cadence: "/mo forever", seats: "1 user", vehicles: "2 tracked vehicles", quota: "15 EXIM shipments/mo" },
    team: { name: "International EXIM Team", price: "$179", cadence: "/mo", seats: "5 seats", vehicles: "25 tracked vehicles", quota: "400 Dom+EXIM shipments/mo" },
    enterprise: { name: "International EXIM Enterprise", price: "$649", cadence: "/mo", seats: "25+ seats", vehicles: "150 tracked vehicles", quota: "2,000 shipments/mo" },
  },
  addons: {
    domesticSeat: "$15/user/mo",
    eximSeat: "$19/user/mo",
    fleetPack: "$25/mo",
    volumePack: "$35/mo",
    cloudAiPack: "$25/mo",
    fallbackTracking: "$1.50/container",
    customsEdi: "$2.50/filing",
  },
  tranzfort: {
    price: "$0",
    canonicalClaim:
      "TranZfort: free to list and search. 0% commission on loads booked through the app. Post up to 20 free loads a day (2-30 day validity).",
  },
  nanC: {
    ramSpec: "4–32 GB RAM",
  },
  shortSummary: "$0 Solo forever (+ local NAN-C AI) or Team from $79/mo Domestic & $179/mo EXIM (5 seats + Cloud AI + BYOK)",
} as const;
