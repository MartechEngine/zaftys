/**
 * Single source of truth for ZAFTYS 100% USD pricing, quotas, and canonical product claims.
 * Synced to Spec 14. Import from here rather than hardcoding prices or legacy INR tiers.
 */

export const PRICING_CONFIG = {
  currency: "USD",
  symbol: "$",
  domestic: {
    solo: {
      name: "Domestic Solo",
      planCode: "dom_solo",
      price: "$0",
      cadence: "/mo forever",
      seats: "1 user",
      vehicles: "3 tracked vehicles",
      quota: "40 trips/mo",
      storage: "250 MB cloud storage",
      aiCredits: "100 Cloud AI credits/mo + Local NAN-C (1-PC) + Free BYOK",
    },
    team: {
      name: "Domestic Team",
      planCode: "dom_team",
      price: "$79",
      cadence: "/mo",
      seats: "5 seats",
      vehicles: "25 tracked vehicles",
      quota: "400 trips/mo",
      storage: "5 GB cloud storage",
      aiCredits: "1,500 Cloud AI credits/mo + Local NAN-C + Free BYOK (14d Reverse Trial)",
    },
    enterprise: {
      name: "Domestic Enterprise",
      planCode: "dom_ent",
      price: "$399",
      cadence: "/mo",
      seats: "25+ seats",
      vehicles: "150 tracked vehicles",
      quota: "2,500 trips/mo",
      storage: "25 GB cloud storage",
      aiCredits: "Dedicated Cloud AI pool + Included Enterprise Node + Free BYOK",
    },
  },
  international: {
    solo: {
      name: "International EXIM Solo",
      planCode: "exim_solo",
      price: "$0",
      cadence: "/mo forever",
      seats: "1 user",
      vehicles: "2 tracked vehicles",
      quota: "15 EXIM shipments/mo",
      storage: "250 MB cloud storage",
      aiCredits: "100 Cloud AI credits/mo + Local NAN-C (1-PC) + Free BYOK",
    },
    team: {
      name: "International EXIM Team",
      planCode: "exim_team",
      price: "$179",
      cadence: "/mo",
      seats: "5 seats",
      vehicles: "25 tracked vehicles",
      quota: "400 Dom+EXIM shipments/mo",
      storage: "10 GB cloud storage",
      aiCredits: "3,000 Cloud AI credits/mo + Local NAN-C + Free BYOK (14d Reverse Trial)",
    },
    enterprise: {
      name: "International EXIM Enterprise",
      planCode: "exim_ent",
      price: "$649",
      cadence: "/mo",
      seats: "25+ seats",
      vehicles: "150 tracked vehicles",
      quota: "2,000 shipments/mo",
      storage: "50 GB cloud storage",
      aiCredits: "Dedicated Cloud AI pool + Included Enterprise Node + Free BYOK",
    },
  },
  sovereignCustom: {
    name: "Sovereign Custom",
    price: "$1,500+",
    cadence: "/mo",
  },
  addons: {
    domesticSeat: "$15/user/mo",
    eximSeat: "$19/user/mo",
    fleetPack: "$25/mo",
    volumePack: "$35/mo",
    storagePack: "$5/mo (+10 GB)",
    cloudAiPack: "$25/mo",
    smeLanNode: "+$49/mo",
    fallbackTracking: "$1.50/container",
    customsEdi: "$2.50/filing",
  },
  tranzfort: {
    price: "$0",
    canonicalClaim:
      "TranZfort: free to list and search. 0% commission on loads booked through the app. Post up to 20 free loads a day (2-30 day validity).",
  },
  nanC: {
    edgeSpec: "4 GB+ RAM (Mobile Only)",
    coreSpec: "4-16 GB GPU",
    maxSpec: "24-32 GB GPU or Cloud",
  },
  shortSummary:
    "$0 Solo forever (+ local NAN-C & BYOK) or Team from $79/mo Domestic & $179/mo EXIM (5 seats + Cloud AI + 14d Reverse Trial)",
} as const;
