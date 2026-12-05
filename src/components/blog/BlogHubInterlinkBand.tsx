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
    hub: { label: "TranZfort Free Load Board (₹0)", to: paths.network.tranzfort },
    tool: { label: "32ft Container Load & CFT Calculator", to: paths.tools.container32ftCalculator },
    corridor: { label: "Pune ↔ Nagpur / Chandrapur Corridor", to: "/logistics/corridors/pune-nagpur-chandrapur" },
  },
  "gst-on-gta-rcm-forward-charge-consignment-note-rules-guide": {
    hub: { label: "Documents & Print Studio", to: paths.documents },
    tool: { label: "GTA GST 5% RCM vs 18% FCM Calculator", to: paths.tools.gtaGstRcmCalculator },
    corridor: { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator },
  },
  "india-axle-load-gvw-limits-heavy-freight": {
    hub: { label: "ZAFTYS TMS (₹2,999/mo)", to: paths.technology.tms },
    tool: { label: "India Axle Load & GVW Calculator", to: paths.tools.axleLoadCalculator },
    corridor: { label: "Surat-Hazira → Nagpur / Chandrapur", to: "/logistics/corridors/surat-hazira-nagpur-chandrapur" },
  },
  "diesel-surcharge-freight-contract-india": {
    hub: { label: "ZAFTYS TMS Pricing (₹2,999/mo)", to: paths.pricing },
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
    tool: { label: "e-Way Bill Validity (20 km/day ODC)", to: paths.tools.ewayBillValidityCalculator },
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
    hub: { label: "Documents & Print Studio", to: paths.documents },
    tool: { label: "e-Way Bill Validity Calculator", to: paths.tools.ewayBillValidityCalculator },
    corridor: { label: "Nancy AI (POD & Bilty OCR)", to: paths.nancyAi },
  },
  "online-truck-load-marketplaces-india-freight-apps-guide": {
    hub: { label: "TranZfort Free Load Board (₹0)", to: paths.network.tranzfort },
    tool: { label: "Truck Trip Profit Calculator", to: paths.tools.tripProfitCalculator },
    corridor: { label: "Mundra Port EXIM Corridor", to: "/logistics/corridors/mundra-port-exim" },
  },
  "ftl-vs-ptl-freight-services-india-cost-break-even-guide": {
    hub: { label: "Dedicated Fleet Services", to: paths.logistics.dedicated },
    tool: { label: "32ft Container & Truck Load Calculator", to: paths.tools.container32ftCalculator },
    corridor: { label: "South India FTL Corridors", to: "/logistics/corridors/south-india-hyderabad-bengaluru-chennai" },
  },
};

const DEFAULT_INTERLINKS: InterlinkSet = {
  hub: { label: "ZAFTYS TMS & Pricing (₹2,999/mo)", to: paths.pricing },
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
