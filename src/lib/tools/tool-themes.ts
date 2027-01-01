export type ToolTone = "brand";

export type ToolThemeConfig = {
  tone: ToolTone;
  category:
    | "Documents & GST"
    | "Load & Compliance"
    | "Pricing & Profit"
    | "Calculators"
    | "Shipping Docs"
    | "US & EU Compliance";
  /* Light Silver & Navy page header / switcher tokens */
  lightIconBgClass: string;
  lightBadgeTextClass: string;
  lightActiveBtnClass: string;
  /* Dark skeuomorphic hardware unit tokens */
  iconBgClass: string;
  accentBarClass: string;
  badgeTextClass: string;
  activeBtnClass: string;
  hoverBtnClass: string;
  softPanelClass: string;
};

const BRAND_TOOL_TOKENS: Omit<ToolThemeConfig, "category"> = {
  tone: "brand",
  lightIconBgClass: "bg-gradient-to-br from-navy to-navy-surface text-accent-light shadow-sm",
  lightBadgeTextClass: "text-accent",
  lightActiveBtnClass: "bg-accent text-white border-accent shadow-sm",
  iconBgClass: "hw-icon-bezel-orange text-white",
  accentBarClass: "from-accent to-accent-light",
  badgeTextClass: "text-accent-light",
  activeBtnClass: "hw-key-tone-orange text-white",
  hoverBtnClass: "group-hover:text-accent",
  softPanelClass: "hw-meter-orange",
};

const makeTheme = (category: ToolThemeConfig["category"]): ToolThemeConfig => ({
  category,
  ...BRAND_TOOL_TOKENS,
});

export const toolThemeBySlug: Record<string, ToolThemeConfig> = {
  "lr-bilty-generator": makeTheme("Documents & GST"),
  "32ft-container-load-calculator": makeTheme("Load & Compliance"),
  "axle-load-gvw-calculator": makeTheme("Load & Compliance"),
  "diesel-escalation-calculator": makeTheme("Pricing & Profit"),
  "freight-rate-calculator": makeTheme("Pricing & Profit"),
  "eway-bill-validity-calculator": makeTheme("Documents & GST"),
  "odc-permit-trailer-matcher": makeTheme("Load & Compliance"),
  "trip-profit-calculator": makeTheme("Pricing & Profit"),
  "cbm-dim-weight-calculator": makeTheme("Calculators"),
  "container-pallet-load-calculator": makeTheme("Calculators"),
  "freight-class-density-calculator": makeTheme("US & EU Compliance"),
  "landed-cost-lcl-fcl-calculator": makeTheme("Calculators"),
  "commercial-invoice-generator": makeTheme("Shipping Docs"),
  "packing-list-generator": makeTheme("Shipping Docs"),
  "load-comparison-calculator": makeTheme("Calculators"),
  "detention-layover-calculator": makeTheme("Calculators"),
  "fuel-surcharge-calculator": makeTheme("Calculators"),
  "rate-confirmation-generator": makeTheme("Shipping Docs"),
  "broker-carrier-verification": makeTheme("US & EU Compliance"),
  "pod-invoice-checklist": makeTheme("Shipping Docs"),
  "dispatch-fee-calculator": makeTheme("Calculators"),
  "driver-pay-settlement-calculator": makeTheme("Calculators"),
  "freight-factoring-calculator": makeTheme("Calculators"),
  "weekly-dispatch-planner": makeTheme("Calculators"),
};

export const defaultToolTheme: ToolThemeConfig = toolThemeBySlug["freight-rate-calculator"];
