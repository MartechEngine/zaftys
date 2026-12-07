import {
  Calculator,
  Clock,
  Fuel,
  IndianRupee,
  Printer,
  Ruler,
  Scale,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { paths } from "@/lib/site-paths";

export type FreeToolCard = {
  icon: LucideIcon;
  title: string;
  badge: string;
  description: string;
  to: string;
  slug: string;
};

/** Shared catalog for `/free-tools` hub + redirects + schema. */
export const freeToolsCatalog: readonly FreeToolCard[] = [
  {
    icon: Printer,
    title: "Free Online LR / Bilty PDF Maker",
    badge: "Most Popular",
    description:
      "Create and print GST Rule 54 Lorry Receipts (Consignor, Consignee, Driver copies) with HSN 996511 & RCM/FCM toggle.",
    to: paths.tools.lrBiltyGenerator,
    slug: "lr-bilty-generator",
  },
  {
    icon: Truck,
    title: "32ft Container & Truck Load Calculator",
    badge: "SXL vs MXL",
    description:
      "Compute CFT, CBM, cargo density (kg/CFT), cube-out vs. weigh-out alert, and best chassis from 14ft to 32ft High Cube.",
    to: paths.tools.container32ftCalculator,
    slug: "32ft-container-load-calculator",
  },
  {
    icon: Scale,
    title: "India Axle Load & GVW Limit Calculator",
    badge: "MoRTH Rules",
    description:
      "Check legal GVW caps (6W–18W & trailers), net payload after tare, 5% tolerance, and Section 194 overload fine risk.",
    to: paths.tools.axleLoadCalculator,
    slug: "axle-load-gvw-calculator",
  },
  {
    icon: Fuel,
    title: "Diesel Escalation & Negative Adjustment",
    badge: "Contract Clause",
    description:
      "Calculate upward fuel escalation or downward freight negative adjustment (Weightage % or KMPL) + copyable clause.",
    to: paths.tools.dieselEscalationCalculator,
    slug: "diesel-escalation-calculator",
  },
  {
    icon: Calculator,
    title: "Truck Freight Rate & PTKM Calculator",
    badge: "2026 Cost Stack",
    description:
      "Benchmark Indian FTL ₹/km, ₹/MT, and PTKM from diesel, mileage, FASTag toll, standing EMI, and empty-return risk.",
    to: paths.tools.freightRateCalculator,
    slug: "freight-rate-calculator",
  },
  {
    icon: Clock,
    title: "e-Way Bill Validity Calculator",
    badge: "Normal & ODC",
    description:
      "Calculate exact GST e-Way Bill expiry date and days under CGST Rule 138(10): 200 km/day normal vs. 20 km/day ODC.",
    to: paths.tools.ewayBillValidityCalculator,
    slug: "eway-bill-validity-calculator",
  },
  {
    icon: Ruler,
    title: "MoRTH ODC Permit & Trailer Matcher",
    badge: "CMVR & HT-1..13",
    description:
      "Check ODC/OWC status under CMVR Rule 93 & GSR 435(E), match flatbed to HT-13 hydraulic axles, and estimate NH permit fees.",
    to: paths.tools.odcPermitMatcher,
    slug: "odc-permit-trailer-matcher",
  },
  {
    icon: IndianRupee,
    title: "Truck Trip Profit & Margin Calculator",
    badge: "Fleet Owners",
    description:
      "Compute net profit per trip, margin %, breakeven ₹/km, and broker commission impact after diesel, toll, and EMI.",
    to: paths.tools.tripProfitCalculator,
    slug: "trip-profit-calculator",
  },
] as const;

export const freeToolSlugs = freeToolsCatalog.map((t) => t.slug);

export function isFreeToolSlug(slug: string | undefined): boolean {
  return Boolean(slug && (freeToolSlugs as readonly string[]).includes(slug));
}
