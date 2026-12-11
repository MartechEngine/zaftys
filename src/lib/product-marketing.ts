/**
 * Single source of truth for recurring product positioning, plan labels and CTA labels.
 * Import from here instead of hardcoding these claims in pages.
 *
 * Status vocabulary: "available" | "beta" | "planned" | "unverified".
 * Do NOT add prices here until the business owner confirms them (see pricing report notes).
 */
export type ClaimStatus = "available" | "beta" | "planned" | "unverified";

export const PRODUCT_COPY = {
  zaftys:
    "ZAFTYS is a logistics technology brand bringing together transport management software, freight marketplace capabilities, logistics tools and logistics-focused AI.",
  tranzfort: {
    summary:
      "TranZfort is a free freight marketplace for suppliers and truckers. Post loads, discover transport opportunities, connect with counterparties and coordinate bookings.",
    access: "Marketplace access is free for suppliers and truckers.",
    terms:
      "Suppliers and truckers agree freight rates and payment conditions directly. ZAFTYS does not guarantee loads, bookings, payment, truck availability or successful transport.",
    separation: "TranZfort is separate from ZAFTYS TMS subscription pricing.",
  },
  tms: {
    soloStatement:
      "ZAFTYS TMS offers an always-free Solo plan for domestic and international users, with paid upgrades for teams and businesses that need additional capabilities.",
    soloNote: "Solo is a single-user plan with usage limits shown on the pricing page.",
  },
  nanC: {
    summary:
      "NAN-C is ZAFTYS's logistics- and supply-chain-focused AI initiative, designed to support local model execution on compatible hardware, with model variants and quantization suited to different devices.",
    hardware:
      "Target hardware range: 4–32 GB RAM, using suitable model sizes and quantization. This is a target range, not a guarantee of equal performance on every device.",
    openModel:
      "A dedicated logistics/supply-chain model is planned for public release on Hugging Face. Coming Soon: no download is available yet.",
    openModelStatus: "planned" as ClaimStatus,
  },
  cta: {
    startFree: "Start Free",
    choosePlan: "Choose Plan",
    bookDemo: "Book a Demo",
    useTool: "Use Tool",
  },
} as const;
