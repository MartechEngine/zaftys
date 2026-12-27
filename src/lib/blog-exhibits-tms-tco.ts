/** Deep-research exhibits: TMS Pricing in India (2026): 3-Year TCO Comparison.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const tmsTcoKpis: readonly BlogKpi[] = [
  {
    value: "₹150-₹800",
    label: "Per-vehicle SaaS / month",
    detail:
      "Standard Indian fleet SaaS charges ₹150-₹300/truck (basic) up to ₹800/truck/mo (full suite), scaling painfully with fleet size.",
  },
  {
    value: "₹3.5L-₹20L+",
    label: "Enterprise TMS / year",
    detail:
      "Annual enterprise TMS licensing in India before custom ERP/SAP integration or migration fees.",
  },
  {
    value: "₹12L-₹35L",
    label: "Custom SQL build cost",
    detail:
      "Upfront custom software development cost before server hosting, security patches, and developer retainers.",
  },
  {
    value: "$0 Solo · $79/mo",
    label: "ZAFTYS TMS Solo & Team",
    detail:
      "Free forever for 1 user + unlimited local NAN-C AI, or $79/mo Domestic Team ($179/mo EXIM) for 5 seats + Cloud AI + BYOK, 0% per-trip fee.",
  },
  {
    value: "0%",
    label: "Per-LR / per-trip fee",
    detail:
      "Peak-season dispatch volume never triggers transaction surcharges.",
  },
  {
    value: "₹4L-₹10L+",
    label: "3-year TCO savings (40 trucks)",
    detail:
      "Flat org pricing eliminates per-vehicle multipliers and hidden onboarding/hardware lock-ins over 36 months.",
  },
] as const;

export const tmsTcoTakeaways = [
  "Per-vehicle SaaS (₹150-₹800/truck/mo) looks cheap at 5 trucks, but a 40-truck fleet pays ₹1.9L-₹3.8L/year before AIS-140 hardware, WhatsApp credits, or NIC API surcharges.",
  "Always check whether market-attached / hired trucks count toward your per-vehicle billing cap - many vendors charge for every RC entered.",
  "Per-LR or per-trip micro-fees spike unpredictably during peak Q3-Q4 dispatch months.",
  "Free single-user TMS + unlimited local NAN-C AI ($0 forever) or flat $79/mo Domestic Team ($179/mo EXIM; 5 seats + Cloud AI + BYOK, 0% per-trip fee) keeps 3-year TCO predictable, with optional modular add-ons ($15-$35/mo).",
] as const;

export const tmsTcoReferences = [
  "[ULIP - Unified Logistics Interface Platform (goulip.in)](https://www.goulip.in/): official API gateway for VAHAN, SARATHI, and FASTag compliance integrations.",
  "[NIC e-Way Bill & e-Invoice Portal](https://ewaybillgst.gov.in/): GSP/API compliance workflows integrated into modern Indian TMS platforms.",
  "[MoRTH AIS-140 Vehicle Location Tracking Standard](https://morth.nic.in/): hardware & telematics mandate context.",
  "[ZAFTYS TMS Evaluation Guide for Manufacturers](/blog/tms-evaluation-guide-indian-manufacturers) and [ZAFTYS Pricing](/pricing).",
] as const;

export const tmsTcoExhibits: Record<string, readonly BlogExhibit[]> = {
  "The four Indian TMS pricing models & hidden TCO traps": [
    {
      kind: "table",
      caption: "2026 Indian TMS pricing models and what vendors often omit from the headline quote",
      source: "2026 Indian logistics SaaS market comparison and ZAFTYS transparent pricing (/pricing).",
      headers: ["Pricing Model", "Headline Rate", "Hidden Cost Traps", "Best / Worst Fit"],
      rows: [
        [
          "Per-Vehicle / Month SaaS",
          "₹150 - ₹800 / truck / mo",
          "Attached market trucks billed; AIS-140 hardware lock-in",
          "Painful above 20+ trucks or heavy market-fleet mix",
        ],
        [
          "Per-Trip / Per-LR Fee",
          "₹15 - ₹50 / trip or 1%-2%",
          "Peak-season volume spikes; penalizes growth",
          "Expensive for high-frequency PTL/FTL agencies",
        ],
        [
          "Enterprise / Custom SQL",
          "₹3.5L-₹20L/yr or ₹12L-₹35L build",
          "Data migration, SAP connectors, developer retainers",
          "Overkill for 15-100 truck fleets & 3PLs",
        ],
        [
          "Flat Org Pricing (ZAFTYS)",
          "$0 Solo (1 user) · $79/mo Dom · $179/mo EXIM",
          "Transparent optional packs ($15-$35/mo); 0% per-trip fee",
          "Built for 15-100+ truck fleets, agencies & 3PLs",
        ],
      ],
    },
  ],
  "3-year TCO math: 15 trucks vs 40 trucks vs 100 trucks": [
    {
      kind: "bars",
      caption: "Illustrative 3-year (36-month) software TCO for a 40-truck Indian fleet",
      source: "Workshop TCO arithmetic: Per-Vehicle SaaS (@ ₹400/truck/mo x 40 x 36 = ₹5.76L), Per-Trip (@ ₹25 x 400 trips/mo x 36 = ₹3.60L), Enterprise (₹3.5L/yr x 3 = ₹10.5L), ZAFTYS Domestic Team ($79/mo x 36 = $2,844, ~₹2.42L at ₹85/USD; Solo 1-User = $0).",
      unit: "₹",
      items: [
        { label: "ZAFTYS TMS Dom Team ($79/mo x 36 ≈ ₹2.42L)", value: 241740 },
        { label: "Per-Trip Fee (@ ₹25 x 400/mo x 36)", value: 360000 },
        { label: "Per-Vehicle SaaS (@ ₹400/truck/mo x 40 x 36)", value: 576000 },
        { label: "Entry Enterprise TMS (₹3.5L/yr x 3)", value: 1050000 },
      ],
    },
  ],
  "ROI check: recovering $79/month in Week 1": [
    {
      kind: "tiles",
      caption: "Four operational leaks where one recovery pays for an entire year of flat-fee TMS",
      source: "ZAFTYS TMS operational ROI benchmarks.",
      items: [
        {
          title: "1 Unbilled Plant Detention",
          body: "Recovering two ₹3,500 detention days pays for an entire month of the 5-seat Domestic Team TMS ($79/mo), while solo users pay $0 forever.",
        },
        {
          title: "1 Prevented Sec 129 EWB Fine",
          body: "Automated T-8h e-Way Bill alerts stop a single 200% tax detention.",
        },
        {
          title: "1 Caught Petrol-Pump Slip",
          body: "Dual-ledger trip tagging prevents duplicate advance or diesel-slip deductions.",
        },
        {
          title: "0% Commission Return Loads",
          body: "Pairing TMS with TranZfort (/network/tranzfort) saves ₹4,000-₹8,000 per return leg.",
        },
      ],
    },
  ],
  "Seven-point TMS pricing audit checklist before signing any annual contract": [
    {
      kind: "steps",
      caption: "7 questions to ask every TMS vendor before paying an onboarding invoice",
      source: "ZAFTYS Buyer Protection Checklist.",
      items: [
        {
          title: "Do attached/market trucks count toward the per-vehicle limit?",
          body: "Avoid surprise overage bills when hiring seasonal market vehicles.",
        },
        {
          title: "Are there per-LR, per-trip, or per-ePOD surcharges?",
          body: "Demand 0% per-transaction fees so scaling volume never raises software cost.",
        },
        {
          title: "Is GPS hardware mandatory to use the TMS?",
          body: "Keep tracking modular (SIM, ULIP FASTag, or existing GPS) without hardware lock-in.",
        },
        {
          title: "Are NIC e-Way Bill & compliance APIs included or modular?",
          body: "Confirm exact monthly add-on pricing (transparent $15-$35/mo modular packs on ZAFTYS /pricing).",
        },
        {
          title: "Is local AI unlimited or metered by token credits?",
          body: "Verify core dispatch and billing stay 100% usable at $0 AI spend (NAN-C Pricing Fairness).",
        },
        {
          title: "Test unit economics in Trip Profit & Diesel Calculators",
          body: "Check /free-tools/trip-profit-calculator and /free-tools/diesel-escalation-calculator.",
        },
        {
          title: "Compare final 3-year TCO on /pricing",
          body: "Review ZAFTYS TMS plans: Free $0 Solo (+ unlimited local NAN-C AI), $79/mo Domestic Team / $179/mo EXIM Team (5 seats + Cloud AI + BYOK), and Enterprise.",
        },
      ],
    },
  ],
};
