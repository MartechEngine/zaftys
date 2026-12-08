import {
  Box,
  Calculator,
  Container,
  FileSpreadsheet,
  PackageCheck,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { paths } from "@/lib/site-paths";

export type GlobalToolCategory = "Calculators" | "Shipping Docs" | "US & EU Compliance";

export type GlobalToolCard = {
  icon: LucideIcon;
  title: string;
  shortTitle: string;
  badge: string;
  category: GlobalToolCategory;
  description: string;
  to: string;
  slug: string;
  available: boolean;
};

/** Shared catalog for `/tools` hub + `<GlobalToolShell>` switcher. */
export const globalToolsCatalog: readonly GlobalToolCard[] = [
  {
    icon: Box,
    title: "Universal CBM, Chargeable & DIM Weight Calculator",
    shortTitle: "CBM & DIM Weight",
    badge: "Air · Ocean · Courier",
    category: "Calculators",
    description:
      "Multi-box CBM, cubic feet (CFT), Air (÷6000/166), Courier (÷5000/139), Ocean LCL W/M, and live 20ft/40ft container fill %.",
    to: paths.globalToolsMap.cbmDimWeightCalculator,
    slug: "cbm-dim-weight-calculator",
    available: true,
  },
  {
    icon: Container,
    title: "3D / Visual Container & Pallet Load Calculator",
    shortTitle: "Container & Pallet",
    badge: "20ft · 40ft · 53ft",
    category: "Calculators",
    description:
      "Fit cartons onto EUR, GMA 48×40, or ISO pallets and into 20ft, 40ft HC, or 53ft Dry Van containers with payload & stack checks.",
    to: paths.globalToolsMap.containerPalletLoadCalculator,
    slug: "container-pallet-load-calculator",
    available: true,
  },
  {
    icon: Scale,
    title: "US NMFC Freight Class & Density Calculator",
    shortTitle: "NMFC Freight Class",
    badge: "Docket 2025-1",
    category: "US & EU Compliance",
    description:
      "Calculate PCF density and map to the official 13-tier NMFC freight class scale (50–400) with LTL reclassification risk alerts.",
    to: paths.globalToolsMap.freightClassDensityCalculator,
    slug: "freight-class-density-calculator",
    available: true,
  },
  {
    icon: Calculator,
    title: "LCL vs. FCL Break-Even & Landed Cost Calculator",
    shortTitle: "LCL vs FCL Cost",
    badge: "CIF · Duty · VAT",
    category: "Calculators",
    description:
      "Compare LCL W/M + destination CFS fees against 20ft/40ft FCL, add insurance, duty %, and VAT/GST to find per-unit landed cost.",
    to: paths.globalToolsMap.landedCostLclFclCalculator,
    slug: "landed-cost-lcl-fcl-calculator",
    available: true,
  },
  {
    icon: FileSpreadsheet,
    title: "Free Commercial Invoice Generator (PDF)",
    shortTitle: "Commercial Invoice",
    badge: "Zero Watermark",
    category: "Shipping Docs",
    description:
      "Create customs-ready Commercial Invoices with HS codes, Incoterms 2020, EORI/EIN/IEC fields, and 1-click PDF download.",
    to: paths.globalToolsMap.commercialInvoiceGenerator,
    slug: "commercial-invoice-generator",
    available: true,
  },
  {
    icon: PackageCheck,
    title: "Free Packing List Generator (PDF)",
    shortTitle: "Packing List PDF",
    badge: "Auto CBM & Weight",
    category: "Shipping Docs",
    description:
      "Generate export Packing Lists with auto-calculated CBM, net/gross weights, and 1-click import from your Commercial Invoice.",
    to: paths.globalToolsMap.packingListGenerator,
    slug: "packing-list-generator",
    available: true,
  },
] as const;

export const liveGlobalTools = globalToolsCatalog.filter((t) => t.available);
export const globalToolSwitcherLabels: Record<string, string> = Object.fromEntries(
  globalToolsCatalog.map((t) => [t.slug, t.shortTitle]),
);
