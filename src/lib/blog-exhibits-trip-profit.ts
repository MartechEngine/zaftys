/** Deep-research exhibits: The True Arithmetic of Truck Trip Profit in 2026.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const tripProfitKpis: readonly BlogKpi[] = [
  {
    value: "₹42-₹58/km",
    label: "19ft truck operating cost",
    detail:
      "~5.5 km/L mileage, ~7-8T payload; full cost-build including diesel, toll, driver, tyres & standing EMI/day.",
  },
  {
    value: "₹55-₹70/km",
    label: "32ft SXL operating cost",
    detail:
      "~4.0 km/L mileage, ~7-8.5T payload; market freight benchmarks ₹81-₹115/km on balanced lanes.",
  },
  {
    value: "₹70-₹92/km",
    label: "32ft MXL operating cost",
    detail:
      "~3.5 km/L mileage, ~16-18T payload; market freight benchmarks ₹85-₹127/km.",
  },
  {
    value: "15%-30%",
    label: "Empty return cost buffer",
    detail:
      "Deadheading on one-way corridors inflates effective loaded-km break-even by 15%-20%.",
  },
  {
    value: "5%-24%",
    label: "Brokerage spread drag",
    detail:
      "Single broker takes 5%-8% (₹1,000-₹3,000/trip); multi-layer spot chains erase 10%-24% of gross freight.",
  },
  {
    value: "₹0 / 0%",
    label: "TranZfort load matching",
    detail:
      "20 free direct loads/day on TranZfort with zero commission so owners keep 100% of return-leg freight.",
  },
] as const;

export const tripProfitTakeaways = [
  "Diesel is only 40%-50% of a truck's real trip cost; ignoring standing EMI, insurance, national permit, and tyre reserves turns a ₹60,000 headhaul into negative net cash.",
  "One-way industrial corridors force a 15%-30% empty-return buffer, raising true loaded break-even by 15%-20% compared to two-way corridors.",
  "A single broker commission of 5%-8% (₹1,000-₹3,000/trip) or multi-layer 10%-24% spot spread quietly consumes an owner's entire annual net profit.",
  "Always compute round-trip break-even ₹/km in /free-tools/trip-profit-calculator before accepting any return load, and claim 0%-commission direct loads on TranZfort.",
] as const;

export const tripProfitReferences = [
  "[Indian Oil Corporation (IOCL) Retail HSD Diesel Prices](https://iocl.com/): city-wise daily diesel baseline driving 40%-50% of operating cost.",
  "[NHAI Toll Information System (TIS)](https://tis.nhai.gov.in/): plaza-wise commercial vehicle FASTag toll tariffs.",
  "[MoRTH Road Transport Statistics](https://morth.nic.in/): national permit, fitness, and commercial axle-class frameworks.",
  "[ZAFTYS Truck Freight Rates India Guide](/blog/truck-freight-rates-india-cost-rate-benchmarking-guide) and [ZAFTYS Reduce Empty Return Trips](/blog/reduce-empty-return-trips).",
] as const;

export const tripProfitExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why 'diesel + driver = profit' bankrupts small fleet owners": [
    {
      kind: "donut",
      caption: "Illustrative 100-rupee cost stack on a 32ft MXL long-haul trip (excluding broker cut)",
      source: "Illustrative workshop cost build (summing to 100%): diesel 46%, standing EMI/insurance/permit 22%, toll 14%, driver/bhatta 10%, tyres/maintenance 8%.",
      slices: [
        { label: "Diesel (HSD)", value: 46, color: zaftysViz.navy },
        { label: "Standing EMI, Insurance & Permit", value: 22, color: zaftysViz.amber },
        { label: "FASTag Toll", value: 14, color: zaftysViz.teal },
        { label: "Driver Salary & Bhatta", value: 10, color: zaftysViz.slate },
        { label: "Tyres & Maintenance Reserve", value: 8, color: zaftysViz.muted },
      ],
    },
  ],
  "Operating cost & break-even ₹/km across 19ft, 32ft SXL, 32ft MXL & 40ft": [
    {
      kind: "table",
      caption: "2026 Indian FTL operating cost floor vs market freight benchmarks",
      source: "Indicative 2026 Indian full-cost-build benchmarks (diesel, toll, driver, tyres & standing EMI/day).",
      headers: ["Vehicle Class", "Avg Mileage", "Operating Cost Floor", "Market Freight Benchmark", "Empty-Return Risk"],
      rows: [
        ["19ft Truck (7-8T)", "~5.5 km/L", "₹42 - ₹58 / km", "₹52 - ₹82 / km", "High on rural/non-hub lanes"],
        ["32ft SXL (7-8.5T)", "~4.0 km/L", "₹55 - ₹70 / km", "₹81 - ₹115 / km", "15%-20% buffer on one-way lanes"],
        ["32ft MXL (16-18T)", "~3.5 km/L", "₹70 - ₹92 / km", "₹85 - ₹127 / km", "Severe if industrial backhaul missing"],
        ["40ft Flatbed / Trailer (25-35T)", "~2.5-3.0 km/L", "₹88 - ₹115 / km", "₹105 - ₹145 / km", "20%-30% deadhead buffer"],
      ],
    },
  ],
  "The 5%-24% brokerage spread: how middlemen erase annual truck profit": [
    {
      kind: "bars",
      caption: "Annualized commission lost on one 32ft MXL truck doing 8 round trips/month (₹65,000/leg)",
      source: "Illustrative workshop math: 96 return legs/yr x ₹65,000 = ₹62.4L gross return freight.",
      unit: "₹/year",
      items: [
        { label: "TranZfort Direct (0% Commission)", value: 0 },
        { label: "Single Broker (6% avg spread)", value: 374400 },
        { label: "2-Layer Spot Chain (12% spread)", value: 748800 },
        { label: "Urgent Multi-Broker (18% spread)", value: 1123200 },
      ],
    },
  ],
  "Seven-step round-trip profit & direct return-load SOP": [
    {
      kind: "steps",
      caption: "7-step profit protection routine for Indian fleet owners",
      source: "ZAFTYS Fleet Economics & TranZfort SOP.",
      items: [
        {
          title: "Calculate daily standing burn (EMI + Insurance + Permit) / 26 days",
          body: "Know your exact per-day fixed cost before quoting or parking a truck.",
        },
        {
          title: "Run round-trip break-even in Trip Profit Calculator",
          body: "Plug mileage, toll, and empty-return km into /free-tools/trip-profit-calculator.",
        },
        {
          title: "Check SXL vs MXL payload fit in 32ft Calculator",
          body: "Avoid overloading fines or wasted cube via /free-tools/32ft-container-load-calculator.",
        },
        {
          title: "Search direct return loads 24 hours before unloading",
          body: "Claim 0%-commission direct loads on TranZfort (/network/tranzfort) before reaching destination.",
        },
        {
          title: "Verify shipper/transporter KYC & payment terms",
          body: "Confirm TBB/advance split and POD timelines upfront.",
        },
        {
          title: "Protect against diesel spikes with contract escalation",
          body: "Benchmark fuel clauses in /free-tools/diesel-escalation-calculator.",
        },
        {
          title: "Track vehicle-wise net margin in ZAFTYS TMS",
          body: "Monitor EMI, tyre life, and net profit per truck in /zaftys-tms/fleet-management.",
        },
      ],
    },
  ],
};
