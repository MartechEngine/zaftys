import { Link } from "react-router-dom";
import { ArrowRight, Calculator, Compass, Layers } from "lucide-react";
import { paths } from "@/lib/site-paths";

type InterlinkSet = {
  hub: { label: string; to: string };
  tool: { label: string; to: string };
  corridor: { label: string; to: string };
};

/**
 * Deterministic 5-Hub + Free Tool + Live Corridor interlink map across all 27 blog slugs.
 * Aligns 1:1 with docs/blog-audit-and-interlink-map.md §3.
 */
const INTERLINK_BY_SLUG: Record<string, InterlinkSet> = {
  "32-feet-container-truck-dimensions-payload-sxl-mxl-guide": {
    hub: { label: "TranZfort Free Load Board ($0)", to: paths.network.tranzfort },
    tool: { label: "32ft Container Load & CFT Calculator", to: paths.tools.container32ftCalculator },
    corridor: { label: "Pune ↔ Nagpur / Chandrapur Corridor", to: "/logistics/corridors/pune-nagpur-chandrapur" },
  },
  "gst-on-gta-rcm-forward-charge-consignment-note-rules-guide": {
    hub: { label: "Documents & Print Studio", to: paths.documents },
    tool: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
    corridor: { label: "JNPT / Nhava Sheva Container Haulage", to: "/logistics/corridors/jnpt-nhava-sheva-container" },
  },
  "india-axle-load-gvw-limits-heavy-freight": {
    hub: { label: "ZAFTYS TMS ($0 Solo · Dom & EXIM)", to: paths.technology.tms },
    tool: { label: "India Axle Load & GVW Calculator", to: paths.tools.axleLoadCalculator },
    corridor: { label: "Surat-Hazira → Nagpur / Chandrapur", to: "/logistics/corridors/surat-hazira-nagpur-chandrapur" },
  },
  "diesel-surcharge-freight-contract-india": {
    hub: { label: "ZAFTYS TMS Pricing ($0 Solo · $79/$179 Team)", to: paths.pricing },
    tool: { label: "Diesel Escalation & Negative Adjustment", to: paths.tools.dieselEscalationCalculator },
    corridor: { label: "Contract Logistics Services", to: paths.logistics.contract },
  },
  "truck-freight-rates-india-cost-rate-benchmarking-guide": {
    hub: { label: "ZAFTYS TMS Pricing", to: paths.pricing },
    tool: { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator },
    corridor: { label: "Pune ↔ Nagpur / Chandrapur Corridor", to: "/logistics/corridors/pune-nagpur-chandrapur" },
  },
  "odc-cargo-india-morth-hydraulic-trailer-route-survey-permits": {
    hub: { label: "Dedicated Fleet Services", to: paths.logistics.dedicated },
    tool: { label: "MoRTH ODC Permit & Trailer Matcher", to: paths.tools.odcPermitMatcher },
    corridor: { label: "Surat-Hazira → Nagpur / Chandrapur", to: "/logistics/corridors/surat-hazira-nagpur-chandrapur" },
  },
  "steel-coil-transport-basics": {
    hub: { label: "Steel & Metals Freight Desk", to: "/industries/steel-metals" },
    tool: { label: "India Axle Load & GVW Calculator", to: paths.tools.axleLoadCalculator },
    corridor: { label: "Surat-Hazira → Nagpur / Chandrapur", to: "/logistics/corridors/surat-hazira-nagpur-chandrapur" },
  },
  "chemical-hazchem-transportation-india-peso-trem-tanker-safety": {
    hub: { label: "Chemicals Freight Desk", to: "/industries/chemicals" },
    tool: { label: "e-Way Bill Validity Calculator", to: paths.tools.ewayBillValidityCalculator },
    corridor: { label: "Haldia → Surat & Mumbai Corridor", to: "/logistics/corridors/haldia-surat-mumbai" },
  },
  "container-trucking-logistics-india": {
    hub: { label: "Container Transport Desk", to: "/industries/container-transport" },
    tool: { label: "32ft Container Load Calculator", to: paths.tools.container32ftCalculator },
    corridor: { label: "JNPT / Nhava Sheva Container Haulage", to: "/logistics/corridors/jnpt-nhava-sheva-container" },
  },
  "rail-rakes-vs-road-ftl-india-dedicated-freight-corridor": {
    hub: { label: "Industrial Freight Execution", to: paths.logistics.industrial },
    tool: { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator },
    corridor: { label: "Mumbai → Kolkata & Raipur Long-Haul", to: "/logistics/corridors/mumbai-kolkata-raipur" },
  },
  "epod-fastag-eway-bill-billing-india": {
    hub: { label: "NAN-C (POD & Bilty OCR)", to: paths.nanC },
    tool: { label: "e-Way Bill Validity Calculator", to: paths.tools.ewayBillValidityCalculator },
    corridor: { label: "Mumbai ↔ Delhi-NCR Corridor", to: "/logistics/corridors/mumbai-hazira-delhi-ncr" },
  },
  "online-truck-load-marketplaces-india-freight-apps-guide": {
    hub: { label: "TranZfort Free Load Board ($0)", to: paths.network.tranzfort },
    tool: { label: "Truck Trip Profit Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "Mundra Port EXIM Corridor", to: "/logistics/corridors/mundra-port-exim" },
  },
  "ftl-vs-ptl-freight-services-india-cost-break-even-guide": {
    hub: { label: "Dedicated Fleet Services", to: paths.logistics.dedicated },
    tool: { label: "32ft Container & Truck Load Calculator", to: paths.tools.container32ftCalculator },
    corridor: { label: "South India FTL Corridors", to: "/logistics/corridors/south-india-hyderabad-bengaluru-chennai" },
  },
  "nmfc-freight-class-density-chart-ltl-reclassification-guide": {
    hub: { label: "All Global EXIM & US Tools", to: paths.freeTools },
    tool: { label: "NMFC Freight Class & PCF Calculator", to: paths.globalToolsMap.freightClassDensityCalculator },
    corridor: { label: "Container & Pallet Load Calculator", to: paths.globalToolsMap.containerPalletLoadCalculator },
  },
  "ltl-accessorial-fees-liftgate-limited-access-tonu-detention-guide": {
    hub: { label: "All Global EXIM & US Tools", to: paths.freeTools },
    tool: { label: "NMFC Freight Class & PCF Calculator", to: paths.globalToolsMap.freightClassDensityCalculator },
    corridor: { label: "LCL vs FCL Landed Cost Calculator", to: paths.globalToolsMap.landedCostLclFclCalculator },
  },
  "chargeable-weight-vs-actual-weight-air-courier-lcl-formulas": {
    hub: { label: "All Global EXIM & US Tools", to: paths.freeTools },
    tool: { label: "CBM & DIM Weight Calculator", to: paths.globalToolsMap.cbmDimWeightCalculator },
    corridor: { label: "Packing List PDF Generator", to: paths.globalToolsMap.packingListGenerator },
  },
  "shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide": {
    hub: { label: "All Global EXIM & US Tools", to: paths.freeTools },
    tool: { label: "Container & Pallet Load Calculator", to: paths.globalToolsMap.containerPalletLoadCalculator },
    corridor: { label: "CBM & DIM Weight Calculator", to: paths.globalToolsMap.cbmDimWeightCalculator },
  },
  "eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit": {
    hub: { label: "All Global EXIM & US Tools", to: paths.freeTools },
    tool: { label: "Container & Pallet Load Calculator", to: paths.globalToolsMap.containerPalletLoadCalculator },
    corridor: { label: "Packing List PDF Generator", to: paths.globalToolsMap.packingListGenerator },
  },
  "lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide": {
    hub: { label: "All Global EXIM & US Tools", to: paths.freeTools },
    tool: { label: "LCL vs FCL Landed Cost Calculator", to: paths.globalToolsMap.landedCostLclFclCalculator },
    corridor: { label: "CBM & DIM Weight Calculator", to: paths.globalToolsMap.cbmDimWeightCalculator },
  },
  "ocean-freight-surcharges-decoded-gri-baf-caf-pss-thc-guide": {
    hub: { label: "All Global EXIM & US Tools", to: paths.freeTools },
    tool: { label: "LCL vs FCL Landed Cost Calculator", to: paths.globalToolsMap.landedCostLclFclCalculator },
    corridor: { label: "Commercial Invoice PDF Generator", to: paths.globalToolsMap.commercialInvoiceGenerator },
  },
  "demurrage-vs-detention-vs-per-diem-free-time-dispute-guide": {
    hub: { label: "All Global EXIM & US Tools", to: paths.freeTools },
    tool: { label: "LCL vs FCL Landed Cost Calculator", to: paths.globalToolsMap.landedCostLclFclCalculator },
    corridor: { label: "Container & Pallet Load Calculator", to: paths.globalToolsMap.containerPalletLoadCalculator },
  },
  "incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide": {
    hub: { label: "All Global EXIM & US Tools", to: paths.freeTools },
    tool: { label: "LCL vs FCL Landed Cost Calculator", to: paths.globalToolsMap.landedCostLclFclCalculator },
    corridor: { label: "Commercial Invoice PDF Generator", to: paths.globalToolsMap.commercialInvoiceGenerator },
  },
  "commercial-invoice-packing-list-customs-hold-mistakes-guide": {
    hub: { label: "All Global EXIM & US Tools", to: paths.freeTools },
    tool: { label: "Commercial Invoice PDF Generator", to: paths.globalToolsMap.commercialInvoiceGenerator },
    corridor: { label: "Packing List PDF Generator", to: paths.globalToolsMap.packingListGenerator },
  },
  "freight-procurement-strategy-india-marketplace-managed-transport-dedicated-fleet": {
    hub: { label: "Global Logistics Market Report", to: "/reports/global-logistics-market-2027-2036" },
    tool: { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator },
    corridor: { label: "Raipur–Durg → Nagpur–Chandrapur Corridor", to: "/logistics/corridors/raipur-durg-nagpur-chandrapur" },
  },
  "transporter-indent-management-otif-india-placement-sla-guide": {
    hub: { label: "Digital Freight Matching Report", to: "/reports/digital-freight-matching-market-2027-2036" },
    tool: { label: "Truck Trip Profit & Breakeven Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "Bellary → Mumbai Industrial Corridor", to: "/logistics/corridors/bellary-mumbai" },
  },
  "commercial-vehicle-verification-india-bogus-trucks-fraud-prevention": {
    hub: { label: "TranZfort Verified Load Board (0%)", to: paths.network.tranzfort },
    tool: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
    corridor: { label: "Mumbai ↔ Delhi-NCR Corridor", to: "/logistics/corridors/mumbai-hazira-delhi-ncr" },
  },
  "transit-damage-shortage-cargo-insurance-india-carrier-liability-guide": {
    hub: { label: "Documents & Print Studio (Bilty / LR)", to: paths.documents },
    tool: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
    corridor: { label: "Bellary → Mumbai Steel Corridor", to: "/logistics/corridors/bellary-mumbai" },
  },
  "tms-for-heavy-haul": {
    hub: { label: "ZAFTYS TMS ($0 Solo · $79/$179 Team)", to: paths.technology.tms },
    tool: { label: "Axle Load & GVW Compliance Calculator", to: paths.tools.axleLoadCalculator },
    corridor: { label: "Raipur–Durg → Nagpur–Chandrapur Corridor", to: "/logistics/corridors/raipur-durg-nagpur-chandrapur" },
  },
  "cement-plant-loading-windows": {
    hub: { label: "Industrial Freight & Plant Dispatch", to: paths.logistics.industrial },
    tool: { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator },
    corridor: { label: "Raipur–Durg → Nagpur–Chandrapur Corridor", to: "/logistics/corridors/raipur-durg-nagpur-chandrapur" },
  },
  "planning-industrial-shipments": {
    hub: { label: "Contract Logistics & Dedicated Fleet", to: paths.logistics.contract },
    tool: { label: "32ft Container & Truck Load Calculator", to: paths.tools.container32ftCalculator },
    corridor: { label: "Surat / Hazira → Nagpur & Chandrapur", to: "/logistics/corridors/surat-hazira-nagpur-chandrapur" },
  },
  "reduce-empty-return-trips": {
    hub: { label: "TranZfort 0% Commission Load Board", to: paths.network.tranzfort },
    tool: { label: "Truck Trip Profit & Return-Load Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "Pune ↔ Nagpur & Chandrapur Round-Trip", to: "/logistics/corridors/pune-nagpur-chandrapur" },
  },
  "tms-evaluation-guide-indian-manufacturers": {
    hub: { label: "ZAFTYS TMS Pricing & ROI", to: paths.pricing },
    tool: { label: "Diesel Escalation Clause Calculator", to: paths.tools.dieselEscalationCalculator },
    corridor: { label: "Global Logistics Market Report", to: "/reports/global-logistics-market-2027-2036" },
  },
  "spot-market-vs-dedicated-fleet-india": {
    hub: { label: "Dedicated Fleet Services", to: paths.logistics.dedicated },
    tool: { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator },
    corridor: { label: "Bellary → Mumbai Industrial Corridor", to: "/logistics/corridors/bellary-mumbai" },
  },
  "plant-detention-tat-yard-gate-india": {
    hub: { label: "ZAFTYS TMS Dispatch & Yard Control", to: paths.technology.tms },
    tool: { label: "Truck Trip Profit & Detention Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "Raipur–Durg → Nagpur–Chandrapur Corridor", to: "/logistics/corridors/raipur-durg-nagpur-chandrapur" },
  },
  "industrial-tms-control-stack-india": {
    hub: { label: "ZAFTYS TMS Architecture", to: paths.technology.tms },
    tool: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
    corridor: { label: "Digital Freight Matching Report", to: "/reports/digital-freight-matching-market-2027-2036" },
  },
  "5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide": {
    hub: { label: "3PL Transportation & Contract Freight", to: paths.logistics.threePl },
    tool: { label: "Truck Trip Profit & Breakeven Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "Bellary → Mumbai Industrial Corridor", to: "/logistics/corridors/bellary-mumbai" },
  },
  "fastag-mlff-gnss-tolling-india-freight": {
    hub: { label: "ZAFTYS Fleet Tracking & Visibility", to: paths.technology.tracking },
    tool: { label: "Truck Freight Rate & Toll Calculator", to: paths.tools.freightRateCalculator },
    corridor: { label: "Mumbai ↔ Delhi-NCR Corridor", to: "/logistics/corridors/mumbai-hazira-delhi-ncr" },
  },
  "eway-bill-validity-extension-odc-20km-180-day-rule-india": {
    hub: { label: "Documents & Print Studio", to: paths.documents },
    tool: { label: "e-Way Bill Validity & Extension Calculator", to: paths.tools.ewayBillValidityCalculator },
    corridor: { label: "Haldia → Surat & Mumbai Corridor", to: "/logistics/corridors/haldia-surat-mumbai" },
  },
  "odc-route-survey-civil-work-power-shutdown-state-pwd-permits-india": {
    hub: { label: "Industrial & ODC Heavy Freight", to: paths.logistics.industrial },
    tool: { label: "MoRTH ODC Permit & Trailer Matcher", to: paths.tools.odcPermitMatcher },
    corridor: { label: "Bellary → Mumbai Heavy Haul Corridor", to: "/logistics/corridors/bellary-mumbai" },
  },
  "odc-trailer-selection-flatbed-semi-low-bed-low-bed-hydraulic-india": {
    hub: { label: "ZAFTYS Heavy Fleet & Trailers", to: paths.fleet },
    tool: { label: "MoRTH ODC Permit & Trailer Matcher", to: paths.tools.odcPermitMatcher },
    corridor: { label: "Raipur–Durg → Nagpur–Chandrapur Corridor", to: "/logistics/corridors/raipur-durg-nagpur-chandrapur" },
  },
  "lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3": {
    hub: { label: "Documents & Print Studio (A4 / Thermal)", to: paths.documents },
    tool: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
    corridor: { label: "Surat / Hazira → Nagpur & Chandrapur", to: "/logistics/corridors/surat-hazira-nagpur-chandrapur" },
  },
  "tds-on-freight-section-393-194c-10-truck-declaration-fy-2026-27": {
    hub: { label: "Documents & Freight Billing Studio", to: paths.documents },
    tool: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
    corridor: { label: "Pune ↔ Nagpur & Chandrapur Round-Trip", to: "/logistics/corridors/pune-nagpur-chandrapur" },
  },
  "dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan": {
    hub: { label: "ZAFTYS TMS Billing & Ledgers", to: paths.technology.tms },
    tool: { label: "Truck Trip Profit & Margin Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "All Active FTL Routes & Corridors", to: paths.logistics.corridors },
  },
  "truck-trip-profit-breakeven-emi-empty-return-broker-commission-india": {
    hub: { label: "TranZfort 0% Commission Load Board", to: paths.network.tranzfort },
    tool: { label: "Truck Trip Profit & Breakeven Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "South India FTL Corridors", to: "/logistics/corridors/south-india-hyderabad-bengaluru-chennai" },
  },
  "tms-software-pricing-india-2026-3-year-tco-comparison": {
    hub: { label: "ZAFTYS TMS Pricing ($0 Solo · $79/$179)", to: paths.pricing },
    tool: { label: "Truck Trip Profit & Breakeven Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "Global Logistics Market Report", to: "/reports/global-logistics-market-2027-2036" },
  },
  "offline-local-ai-indian-logistics-bilty-ocr-rate-privacy-nan-c": {
    hub: { label: "NAN-C Offline Logistics AI Copilot", to: paths.nanC },
    tool: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
    corridor: { label: "Digital Freight Matching Report", to: "/reports/digital-freight-matching-market-2027-2036" },
  },
  "commercial-fastag-kyv-blacklist-ulip-sim-gps-truck-tracking-2026": {
    hub: { label: "ZAFTYS Fleet Tracking & ULIP Visibility", to: paths.technology.tracking },
    tool: { label: "e-Way Bill Validity & Extension Calculator", to: paths.tools.ewayBillValidityCalculator },
    corridor: { label: "JNPT / Nhava Sheva Container Corridor", to: "/logistics/corridors/jnpt-nhava-sheva-container" },
  },
  "excel-tally-transport-management-vs-free-ai-tms": {
    hub: { label: "ZAFTYS TMS vs Tally", to: paths.compare.vsTally },
    tool: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
    corridor: { label: "ZAFTYS TMS Pricing", to: paths.pricing },
  },
  "freight-broker-vs-forwarder-vs-3pl-nvocc-cha-guide": {
    hub: { label: "International EXIM TMS", to: paths.eximTms },
    tool: { label: "LCL vs FCL Landed Cost Calculator", to: paths.globalToolsMap.landedCostLclFclCalculator },
    corridor: { label: "Mundra Port EXIM Corridor", to: "/logistics/corridors/mundra-port-exim" },
  },
  "dcsa-3-iata-one-record-byoc-tracking-exim-tms": {
    hub: { label: "International EXIM TMS (BYOC)", to: paths.eximTms },
    tool: { label: "CBM & DIM Weight Calculator", to: paths.globalToolsMap.cbmDimWeightCalculator },
    corridor: { label: "JNPT / Nhava Sheva Container Haulage", to: "/logistics/corridors/jnpt-nhava-sheva-container" },
  },
  "3d-container-loading-stuffing-plan-cbm-weight-balance": {
    hub: { label: "International EXIM TMS", to: paths.eximTms },
    tool: { label: "Container & Pallet Load Calculator", to: paths.globalToolsMap.containerPalletLoadCalculator },
    corridor: { label: "32ft Container & Truck Load Calculator", to: paths.tools.container32ftCalculator },
  },
  "return-load-corridors-india-khali-gaadi-backhaul-guide": {
    hub: { label: "TranZfort 0% Loads & Hiring", to: paths.network.tranzfort },
    tool: { label: "Truck Trip Profit & Breakeven Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "Bellary ↔ Mumbai Heavy Corridor", to: "/logistics/corridors/bellary-mumbai" },
  },
  "whatsapp-truck-load-groups-vs-load-apps-india": {
    hub: { label: "TranZfort vs BlackBuck & Vahak", to: paths.compare.tranzfortVsBlackbuck },
    tool: { label: "Truck Trip Profit Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "TranZfort Free Load Board ($0)", to: paths.network.tranzfort },
  },
  "indian-transport-document-pack-loading-slip-challan-pod": {
    hub: { label: "Documents & Print Studio", to: paths.documents },
    tool: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
    corridor: { label: "Surat / Hazira ↔ Nagpur Corridor", to: "/logistics/corridors/surat-hazira-nagpur-chandrapur" },
  },
  "bill-of-lading-vs-sea-waybill-telex-release-hawb-mawb": {
    hub: { label: "International EXIM TMS", to: paths.eximTms },
    tool: { label: "Commercial Invoice PDF Generator", to: paths.globalToolsMap.commercialInvoiceGenerator },
    corridor: { label: "Packing List PDF Generator", to: paths.globalToolsMap.packingListGenerator },
  },
  "import-landed-cost-calculator-formula-bcd-sws-igst-fob": {
    hub: { label: "International EXIM TMS", to: paths.eximTms },
    tool: { label: "LCL vs FCL Landed Cost Calculator", to: paths.globalToolsMap.landedCostLclFclCalculator },
    corridor: { label: "Mundra Port EXIM Corridor", to: "/logistics/corridors/mundra-port-exim" },
  },
  "how-to-start-transport-brokerage-business-india": {
    hub: { label: "TranZfort 0% Loads & Driver Hiring", to: paths.network.tranzfort },
    tool: { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator },
    corridor: { label: "ZAFTYS TMS ($0 Solo)", to: paths.technology.tms },
  },
};

const DEFAULT_INTERLINKS: InterlinkSet = {
  hub: { label: "ZAFTYS TMS & Pricing ($0 Solo · $79/$179)", to: paths.pricing },
  tool: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
  corridor: { label: "All Active FTL Routes & Corridors", to: paths.logistics.corridors },
};

export function BlogHubInterlinkBand({ slug }: { slug: string }) {
  const set = INTERLINK_BY_SLUG[slug] ?? DEFAULT_INTERLINKS;

  return (
    <section
      aria-label="Explore related ZAFTYS tools and corridors"
      className="mt-10 rounded-xl border border-navy/15 bg-surface p-5 md:p-6"
    >
      <p className="mb-3 text-[11px] font-heading font-bold uppercase tracking-widest text-navy/60">
        Put This Guide Into Action
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        <Link
          to={set.tool.to}
          className="group flex flex-col justify-between rounded-lg border border-border bg-white p-4 transition-all hover:border-navy/35 hover:shadow-sm"
        >
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
            <Calculator size={13} /> Free Tool (No Login)
          </span>
          <p className="mt-1.5 text-sm font-semibold text-navy group-hover:text-primary">
            {set.tool.label}
          </p>
          <span className="mt-2 inline-flex items-center text-xs font-semibold text-primary">
            Open Tool <ArrowRight size={13} className="ml-1" />
          </span>
        </Link>

        <Link
          to={set.hub.to}
          className="group flex flex-col justify-between rounded-lg border border-border bg-white p-4 transition-all hover:border-navy/35 hover:shadow-sm"
        >
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
            <Layers size={13} /> Platform Hub
          </span>
          <p className="mt-1.5 text-sm font-semibold text-navy group-hover:text-primary">
            {set.hub.label}
          </p>
          <span className="mt-2 inline-flex items-center text-xs font-semibold text-primary">
            Explore <ArrowRight size={13} className="ml-1" />
          </span>
        </Link>

        <Link
          to={set.corridor.to}
          className="group flex flex-col justify-between rounded-lg border border-border bg-white p-4 transition-all hover:border-navy/35 hover:shadow-sm"
        >
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
            <Compass size={13} /> Corridor / Desk
          </span>
          <p className="mt-1.5 text-sm font-semibold text-navy group-hover:text-primary">
            {set.corridor.label}
          </p>
          <span className="mt-2 inline-flex items-center text-xs font-semibold text-primary">
            View Details <ArrowRight size={13} className="ml-1" />
          </span>
        </Link>
      </div>
    </section>
  );
}
