export type ToolTone =
  | "orange"
  | "sky"
  | "amber"
  | "rose"
  | "indigo"
  | "teal"
  | "violet"
  | "emerald";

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

export const toolThemeBySlug: Record<string, ToolThemeConfig> = {
  "lr-bilty-generator": {
    tone: "orange",
    category: "Documents & GST",
    lightIconBgClass: "bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-sm",
    lightBadgeTextClass: "text-orange-600",
    lightActiveBtnClass: "bg-orange-600 text-white border-orange-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-orange text-white",
    accentBarClass: "from-orange-500 to-amber-500",
    badgeTextClass: "text-orange-400",
    activeBtnClass: "hw-key-tone-orange text-white",
    hoverBtnClass: "group-hover:text-orange-600",
    softPanelClass: "hw-meter-orange",
  },
  "32ft-container-load-calculator": {
    tone: "sky",
    category: "Load & Compliance",
    lightIconBgClass: "bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sm",
    lightBadgeTextClass: "text-sky-700",
    lightActiveBtnClass: "bg-sky-600 text-white border-sky-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-sky text-white",
    accentBarClass: "from-sky-400 to-blue-500",
    badgeTextClass: "text-sky-400",
    activeBtnClass: "hw-key-tone-sky text-white",
    hoverBtnClass: "group-hover:text-sky-700",
    softPanelClass: "hw-meter-sky",
  },
  "axle-load-gvw-calculator": {
    tone: "amber",
    category: "Load & Compliance",
    lightIconBgClass: "bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-sm",
    lightBadgeTextClass: "text-amber-700",
    lightActiveBtnClass: "bg-amber-600 text-white border-amber-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-amber text-white",
    accentBarClass: "from-amber-400 to-yellow-500",
    badgeTextClass: "text-amber-400",
    activeBtnClass: "hw-key-tone-amber text-white",
    hoverBtnClass: "group-hover:text-amber-700",
    softPanelClass: "hw-meter-amber",
  },
  "diesel-escalation-calculator": {
    tone: "rose",
    category: "Pricing & Profit",
    lightIconBgClass: "bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-sm",
    lightBadgeTextClass: "text-rose-600",
    lightActiveBtnClass: "bg-rose-600 text-white border-rose-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-rose text-white",
    accentBarClass: "from-rose-400 to-pink-500",
    badgeTextClass: "text-rose-400",
    activeBtnClass: "hw-key-tone-rose text-white",
    hoverBtnClass: "group-hover:text-rose-600",
    softPanelClass: "hw-meter-rose",
  },
  "freight-rate-calculator": {
    tone: "indigo",
    category: "Pricing & Profit",
    lightIconBgClass: "bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-sm",
    lightBadgeTextClass: "text-indigo-700",
    lightActiveBtnClass: "bg-indigo-600 text-white border-indigo-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-indigo text-white",
    accentBarClass: "from-indigo-400 to-blue-500",
    badgeTextClass: "text-indigo-400",
    activeBtnClass: "hw-key-tone-indigo text-white",
    hoverBtnClass: "group-hover:text-indigo-700",
    softPanelClass: "hw-meter-indigo",
  },
  "eway-bill-validity-calculator": {
    tone: "teal",
    category: "Documents & GST",
    lightIconBgClass: "bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-sm",
    lightBadgeTextClass: "text-teal-700",
    lightActiveBtnClass: "bg-teal-600 text-white border-teal-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-teal text-white",
    accentBarClass: "from-teal-400 to-cyan-500",
    badgeTextClass: "text-teal-400",
    activeBtnClass: "hw-key-tone-teal text-white",
    hoverBtnClass: "group-hover:text-teal-700",
    softPanelClass: "hw-meter-teal",
  },
  "odc-permit-trailer-matcher": {
    tone: "violet",
    category: "Load & Compliance",
    lightIconBgClass: "bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-sm",
    lightBadgeTextClass: "text-violet-700",
    lightActiveBtnClass: "bg-violet-600 text-white border-violet-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-violet text-white",
    accentBarClass: "from-violet-400 to-purple-500",
    badgeTextClass: "text-violet-400",
    activeBtnClass: "hw-key-tone-violet text-white",
    hoverBtnClass: "group-hover:text-violet-700",
    softPanelClass: "hw-meter-violet",
  },
  "trip-profit-calculator": {
    tone: "emerald",
    category: "Pricing & Profit",
    lightIconBgClass: "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-sm",
    lightBadgeTextClass: "text-emerald-700",
    lightActiveBtnClass: "bg-emerald-600 text-white border-emerald-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-emerald text-white",
    accentBarClass: "from-emerald-400 to-green-500",
    badgeTextClass: "text-emerald-400",
    activeBtnClass: "hw-key-tone-emerald text-white",
    hoverBtnClass: "group-hover:text-emerald-700",
    softPanelClass: "hw-meter-emerald",
  },
  "cbm-dim-weight-calculator": {
    tone: "sky",
    category: "Calculators",
    lightIconBgClass: "bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sm",
    lightBadgeTextClass: "text-sky-700",
    lightActiveBtnClass: "bg-sky-600 text-white border-sky-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-sky text-white",
    accentBarClass: "from-sky-400 to-blue-500",
    badgeTextClass: "text-sky-400",
    activeBtnClass: "hw-key-tone-sky text-white",
    hoverBtnClass: "group-hover:text-sky-700",
    softPanelClass: "hw-meter-sky",
  },
  "container-pallet-load-calculator": {
    tone: "teal",
    category: "Calculators",
    lightIconBgClass: "bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-sm",
    lightBadgeTextClass: "text-teal-700",
    lightActiveBtnClass: "bg-teal-600 text-white border-teal-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-teal text-white",
    accentBarClass: "from-teal-400 to-emerald-500",
    badgeTextClass: "text-teal-400",
    activeBtnClass: "hw-key-tone-teal text-white",
    hoverBtnClass: "group-hover:text-teal-700",
    softPanelClass: "hw-meter-teal",
  },
  "freight-class-density-calculator": {
    tone: "violet",
    category: "US & EU Compliance",
    lightIconBgClass: "bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-sm",
    lightBadgeTextClass: "text-violet-700",
    lightActiveBtnClass: "bg-violet-600 text-white border-violet-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-violet text-white",
    accentBarClass: "from-violet-400 to-purple-500",
    badgeTextClass: "text-violet-400",
    activeBtnClass: "hw-key-tone-violet text-white",
    hoverBtnClass: "group-hover:text-violet-700",
    softPanelClass: "hw-meter-violet",
  },
  "landed-cost-lcl-fcl-calculator": {
    tone: "emerald",
    category: "Calculators",
    lightIconBgClass: "bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-sm",
    lightBadgeTextClass: "text-emerald-700",
    lightActiveBtnClass: "bg-emerald-600 text-white border-emerald-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-emerald text-white",
    accentBarClass: "from-emerald-400 to-green-500",
    badgeTextClass: "text-emerald-400",
    activeBtnClass: "hw-key-tone-emerald text-white",
    hoverBtnClass: "group-hover:text-emerald-700",
    softPanelClass: "hw-meter-emerald",
  },
  "commercial-invoice-generator": {
    tone: "orange",
    category: "Shipping Docs",
    lightIconBgClass: "bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-sm",
    lightBadgeTextClass: "text-orange-700",
    lightActiveBtnClass: "bg-orange-600 text-white border-orange-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-orange text-white",
    accentBarClass: "from-orange-400 to-amber-500",
    badgeTextClass: "text-orange-400",
    activeBtnClass: "hw-key-tone-orange text-white",
    hoverBtnClass: "group-hover:text-orange-700",
    softPanelClass: "hw-meter-orange",
  },
  "packing-list-generator": {
    tone: "amber",
    category: "Shipping Docs",
    lightIconBgClass: "bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm",
    lightBadgeTextClass: "text-amber-700",
    lightActiveBtnClass: "bg-amber-600 text-white border-amber-600 shadow-sm",
    iconBgClass: "hw-icon-bezel-amber text-white",
    accentBarClass: "from-amber-400 to-orange-500",
    badgeTextClass: "text-amber-400",
    activeBtnClass: "hw-key-tone-amber text-white",
    hoverBtnClass: "group-hover:text-amber-700",
    softPanelClass: "hw-meter-amber",
  },
};

export const defaultToolTheme: ToolThemeConfig = toolThemeBySlug["freight-rate-calculator"];
