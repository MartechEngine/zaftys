/** Deep-research exhibits: Private Offline AI (4GB-12GB RAM) vs Cloud AI APIs in Indian Trucking.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const nanCAiKpis: readonly BlogKpi[] = [
  {
    value: "4GB-12GB",
    label: "Local RAM footprint",
    detail:
      "NAN-C local small-LLM baseline runs on everyday transport-office PCs and laptops without expensive GPU servers.",
  },
  {
    value: "₹0 Floor",
    label: "Pricing Fairness Guarantee",
    detail:
      "Core dispatch, LR printing, trip ledgers, and ePOD stay 100% usable even at zero cloud AI credits.",
  },
  {
    value: "BYOK",
    label: "Bring Your Own Key",
    detail:
      "Use local baseline, managed credits, or plug in your own external LLM API key with zero vendor markup.",
  },
  {
    value: "Zero Upload",
    label: "8 Browser-Local Free Tools",
    detail:
      "All 14 India & Global EXIM calculators and PDF makers in /free-tools run 100% client-side in your browser.",
  },
  {
    value: "Hindi + EN",
    label: "Bilingual dispatch & voice",
    detail:
      "Built for Transport Nagar WhatsApp indents, driver voice workflows (TranZfort), and bilingual LR/POD checks.",
  },
  {
    value: "100%",
    label: "Rate-card privacy",
    detail:
      "Sensitive party freight contracts and broker margins never need to train third-party cloud models.",
  },
] as const;

export const nanCAiTakeaways = [
  "Cloud-only AI fails in Indian transport nagars and remote factory weighbridges where 4G/5G drops and per-token API bills spike during high-volume bilty & POD parsing.",
  "Uploading corporate rate cards, party GSTINs, and attached-truck margins to external cloud AI creates unnecessary commercial confidentiality and DPDP compliance exposure.",
  "NAN-C Local AI inside ZAFTYS TMS pairs an offline small-LLM baseline (4GB-12GB RAM) with optional managed credits and BYOK (Bring Your Own Key).",
  "Under ZAFTYS's Pricing Fairness Guarantee, zero AI credits never block core dispatch, LR printing, or freight billing.",
] as const;

export const nanCAiReferences = [
  "[MeitY - IndiaAI & Digital Personal Data Protection (DPDP) Act Framework](https://www.meity.gov.in/): data minimization and enterprise confidentiality principles.",
  "[ULIP / Open Logistics Architecture (goulip.in)](https://www.goulip.in/): interoperable Indian logistics data standards.",
  "[ZAFTYS NAN-C Local AI Overview](/nan-c) and [ZAFTYS Free Browser-Local Tools](/free-tools).",
] as const;

export const nanCAiExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why cloud-only AI fails at Indian transport nagars & weighbridges": [
    {
      kind: "table",
      variant: "compare",
      caption: "Cloud-Only AI APIs vs Local-First NAN-C AI in Indian Freight Operations",
      source: "Architectural comparison of cloud-only SaaS AI vs ZAFTYS NAN-C hybrid local baseline (/nan-c).",
      headers: ["Operational Dimension", "Cloud-Only AI APIs", "NAN-C Local + BYOK (ZAFTYS)"],
      rows: [
        ["Weighbridge / Yard 4G Drop", "Workflow stalls until connectivity returns", "Local baseline continues dispatch prep offline"],
        ["Rate-Card & Margin Privacy", "Sent to external third-party inference servers", "Stays on your local 4GB-12GB RAM machine"],
        ["Monthly Bill Predictability", "Per-token / per-OCR page spikes in peak season", "Local baseline included; optional credits or BYOK"],
        ["Zero-Credit Fallback", "AI features lock behind paywall", "Core TMS dispatch stays 100% operational"],
      ],
    },
  ],
  "Four everyday transport office workflows powered by local AI": [
    {
      kind: "tiles",
      caption: "Four practical Transport Nagar tasks without exposing rate cards to the cloud",
      source: "ZAFTYS NAN-C & TranZfort workflow architecture.",
      items: [
        {
          title: "WhatsApp Indent -> Trip Draft",
          body: "Convert messy Hindi/English WhatsApp truck requests into structured origin, destination, and tonnage drafts.",
        },
        {
          title: "Bilty / LR & POD OCR",
          body: "Extract LR number, vehicle RC, gross weight, and shortage remarks from scanned slips locally.",
        },
        {
          title: "Bilingual Hindi/English Voice",
          body: "Driver-friendly load discovery and status updates on TranZfort without complex English menus.",
        },
        {
          title: "Contract & Detention Summary",
          body: "Flag unbilled halting hours and missing PODs across active trip ledgers.",
        },
      ],
    },
  ],
  "Local-first proof today: 14 zero-upload browser tools": [
    {
      kind: "flow",
      caption: "How ZAFTYS proves local-first privacy before you ever install TMS",
      source: "Client-side browser execution across /free-tools.",
      items: [
        {
          title: "1. Open any of the 14 tools (/free-tools)",
          body: "No login, no OTP gate, and no server-side database storing your party names or freight rates.",
        },
        {
          title: "2. Run LR PDF, ODC Match, or Trip Profit",
          body: "All math and PDF generation execute locally in your browser's memory.",
        },
        {
          title: "3. Scale into ZAFTYS TMS + NAN-C",
          body: "Move to desktop/web TMS (/zaftys-tms) with local 4GB-12GB RAM AI, managed credits, or BYOK.",
        },
      ],
    },
  ],
};
