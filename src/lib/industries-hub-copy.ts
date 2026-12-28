/**
 * /industries hub - Design B (locked): industrial lead bands + full index.
 * Logistics-first; no three-product framing.
 */

export const industriesHubFeaturedSlugs = [
  "cement",
  "container-transport",
  "coal-mining",
  "steel-metals",
] as const;

/** Full industry index order on /industries */
export const industriesHubIndexOrder = [
  "cement",
  "container-transport",
  "coal-mining",
  "steel-metals",
  "chemicals",
  "manufacturing",
  "fmcg",
  "industrial-logistics",
] as const;

export const industriesHubCopy = {
  hero: {
    badge: "Built for industrial freight",
    h1: "Plant windows. Axle reality. Industry desks.",
    lead:
      "Cement, port-to-city containers, mining products, steel coils, chemicals, manufacturing, and FMCG across 40 pan-India corridors. Body class, gate timing, and live TMS visibility first.",
  },
  all: {
    h2: "All industries",
    lead:
      "Eight vertical desks powered by owned fleet, labeled TranZfort capacity, and ZAFTYS TMS (QR yard gates, weighbridge audits, and digital ePOD).",
  },
  finalCta: {
    h2: "Get a quote for your vertical",
    lead: "Product, corridor, and trips per week. Same accountable desk across all 40 corridors.",
  },
} as const;