import {
  Box,
  Calculator,
  CalendarRange,
  Clock,
  Container,
  FileCheck2,
  FileSpreadsheet,
  Fuel,
  Landmark,
  PackageCheck,
  Percent,
  ReceiptText,
  Scale,
  ShieldCheck,
  TrendingUp,
  UserCheck,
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
  {
    icon: TrendingUp,
    title: "Load Comparison & Best Load Picker",
    shortTitle: "Load Comparison",
    badge: "All-In RPM · Net Profit",
    category: "Calculators",
    description:
      "Compare up to 5 freight offers side-by-side by true all-in RPM, deadhead %, dispatch/factoring fees, net profit, and profit per day.",
    to: paths.globalToolsMap.loadComparisonCalculator,
    slug: "load-comparison-calculator",
    available: true,
  },
  {
    icon: Clock,
    title: "Detention, Layover & TONU Calculator",
    shortTitle: "Detention & TONU",
    badge: "Accessorial Claims",
    category: "Calculators",
    description:
      "Calculate pickup/delivery detention with free time, grace periods, rounding rules, layover days, and TONU with a PDF claim summary.",
    to: paths.globalToolsMap.detentionLayoverCalculator,
    slug: "detention-layover-calculator",
    available: true,
  },
  {
    icon: Fuel,
    title: "Contract Fuel Surcharge (FSC) Calculator",
    shortTitle: "Fuel Surcharge (FSC)",
    badge: "MPG · km/L · L/100km",
    category: "Calculators",
    description:
      "Compute per-mile, percentage, or banded diesel fuel surcharges using your own base/current fuel index across US, UK, Canada, and EU units.",
    to: paths.globalToolsMap.fuelSurchargeCalculator,
    slug: "fuel-surcharge-calculator",
    available: true,
  },
  {
    icon: FileCheck2,
    title: "Free Rate Confirmation Generator (PDF)",
    shortTitle: "Rate Con PDF",
    badge: "Zero Watermark",
    category: "Shipping Docs",
    description:
      "Create structured broker-carrier Rate Confirmations with stops, linehaul, FSC, detention/TONU clauses, and 1-click PDF export.",
    to: paths.globalToolsMap.rateConfirmationGenerator,
    slug: "rate-confirmation-generator",
    available: true,
  },
  {
    icon: ShieldCheck,
    title: "Broker & Carrier Verification Checklist",
    shortTitle: "Carrier Verification",
    badge: "FMCSA · UK · EU · CA",
    category: "US & EU Compliance",
    description:
      "Audit carrier/broker authority, insurance, domain, and remittance safety with direct links to official US, Canada, UK, and EU registries.",
    to: paths.globalToolsMap.brokerCarrierVerification,
    slug: "broker-carrier-verification",
    available: true,
  },
  {
    icon: ReceiptText,
    title: "POD & Freight Invoice Packet Checker",
    shortTitle: "POD & Invoice Check",
    badge: "Billing Readiness",
    category: "Shipping Docs",
    description:
      "Verify Rate Con, BOL, signed POD, accessorial receipts, rate variance, and Net payment due date before billing or factoring.",
    to: paths.globalToolsMap.podInvoiceChecklist,
    slug: "pod-invoice-checklist",
    available: true,
  },
  {
    icon: Percent,
    title: "Dispatch Fee & ROI Calculator",
    shortTitle: "Dispatch Fee ROI",
    badge: "% vs Flat vs In-House",
    category: "Calculators",
    description:
      "Compare percentage dispatch fees, flat weekly rates, and in-house dispatch costs with break-even rate uplift and owner time value.",
    to: paths.globalToolsMap.dispatchFeeCalculator,
    slug: "dispatch-fee-calculator",
    available: true,
  },
  {
    icon: UserCheck,
    title: "Driver Pay & Weekly Settlement Calculator",
    shortTitle: "Driver Settlement",
    badge: "Per-Mile · % · Flat",
    category: "Calculators",
    description:
      "Calculate driver gross pay, detention/layover additions, advances, deductions, and export clean PDF weekly settlement statements.",
    to: paths.globalToolsMap.driverPaySettlementCalculator,
    slug: "driver-pay-settlement-calculator",
    available: true,
  },
  {
    icon: Landmark,
    title: "Freight Factoring Cost & Cashflow Calculator",
    shortTitle: "Freight Factoring",
    badge: "APR · Reserve · QuickPay",
    category: "Calculators",
    description:
      "Compare factoring fees, reserve holdbacks, and wire charges against Broker QuickPay or waiting Net 30 with annualized cost breakdowns.",
    to: paths.globalToolsMap.freightFactoringCalculator,
    slug: "freight-factoring-calculator",
    available: true,
  },
  {
    icon: CalendarRange,
    title: "Weekly Truck Dispatch & Revenue Planner",
    shortTitle: "Weekly Planner",
    badge: "7-Day Truck P&L",
    category: "Calculators",
    description:
      "Plan a truck's weekly load sequence, deadhead %, all-in RPM, fixed overhead, and driver share against your weekly net profit goal.",
    to: paths.globalToolsMap.weeklyDispatchPlanner,
    slug: "weekly-dispatch-planner",
    available: true,
  },
] as const;

export const liveGlobalTools = globalToolsCatalog.filter((t) => t.available);
export const globalToolSwitcherLabels: Record<string, string> = Object.fromEntries(
  globalToolsCatalog.map((t) => [t.slug, t.shortTitle]),
);
