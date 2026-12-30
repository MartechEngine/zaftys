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
      "NAN-C (Neural Agentic Network for Cargo) is ZAFTYS's proprietary 3-tier logistics AI engine: NAN-C Edge (4 GB+ RAM mobile), NAN-C Core (4-16 GB GPU), and NAN-C Max (24-32 GB GPU or Cloud).",
    hardware:
      "Runs on 4 GB+ RAM mobile phones (NAN-C Edge), office workstations/servers (NAN-C Core, 4-16 GB GPU), and 24-32 GB GPU servers or Cloud (NAN-C Max) for data sovereignty.",
    capabilities:
      "Live operational TMS tools, schema-validated JSON payloads, 3-stage 'No LLM Math' document OCR, 5 Copilot Playbooks, 24h undo, and a < 1s kill-switch.",
    status: "available" as ClaimStatus,
  },
  cta: {
    startFree: "Signup ($0 Solo)",
    choosePlan: "Choose Plan",
    bookDemo: "Request Access",
    useTool: "Use Tool",
  },
} as const;
