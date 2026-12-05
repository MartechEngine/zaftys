import { footerCorridorLinks } from "@/lib/corridors-data";
import { paths } from "@/lib/site-paths";

export type NavLink = { name: string; path: string };

export type NavDropdown = {
  type: "dropdown";
  id: string;
  label: string;
  /** Hub route - parent label links here; used for active-state prefix matching */
  hubPath: string;
  items: readonly NavLink[];
};

export type NavFlatLink = {
  type: "link";
  id: string;
  label: string;
  path: string;
};

export type HeaderNavEntry = NavDropdown | NavFlatLink;

/**
 * Primary header navigation (Dec 2026 5-Pillar Lock — docs/page-copy-and-ia-blueprint.md).
 * Order: Platform ▾ · TranZfort ▾ · Freight Desk ▾ · Pricing · Resources ▾
 * Right-side actions (in Navigation.tsx): Login + Book Demo.
 *
 * All HARD-LOCKED /logistics/* leaves and /logistics/corridors/* remain in footerColumns.
 */
export const headerNav: readonly HeaderNavEntry[] = [
  {
    type: "dropdown",
    id: "platform",
    label: "Platform",
    hubPath: paths.technology.tms,
    items: [
      { name: "ZAFTYS TMS", path: paths.technology.tms },
      { name: "Documents & Print Studio", path: paths.documents },
      { name: "Nancy AI (Agentic)", path: paths.nancyAi },
      { name: "Desktop & Mobile Apps", path: `${paths.technology.tms}#downloads` },
      { name: "Use Cases", path: paths.useCases },
      { name: "Fleet Management", path: paths.technology.fleetManagement },
      { name: "Tracking & Visibility", path: paths.technology.tracking },
    ],
  },
  {
    type: "dropdown",
    id: "tranzfort",
    label: "TranZfort",
    hubPath: paths.network.tranzfort,
    items: [
      { name: "TranZfort Network (₹0)", path: paths.network.tranzfort },
      { name: "Network Hub", path: paths.network.hub },
      { name: "Become a Partner", path: paths.partner },
    ],
  },
  {
    type: "dropdown",
    id: "freight-desk",
    label: "Freight Desk",
    hubPath: paths.logistics.hub,
    items: [
      { name: "Transportation Services", path: paths.logistics.hub },
      { name: "Our Fleet", path: paths.fleet },
      { name: "Industries", path: paths.industries },
      { name: "Routes & Corridors", path: paths.logistics.corridors },
    ],
  },
  {
    type: "link",
    id: "pricing",
    label: "Pricing",
    path: paths.pricing,
  },
  {
    type: "dropdown",
    id: "resources",
    label: "Resources",
    hubPath: paths.resources,
    items: [
      { name: "Resources Hub", path: paths.resources },
      { name: "Free Tools (No Login)", path: paths.freeTools },
      { name: "Operations Blog", path: paths.blog },
      { name: "Market Reports", path: paths.reports },
    ],
  },
] as const;

/** @deprecated Use headerNav */
export const navGroups = headerNav.filter((e): e is NavDropdown => e.type === "dropdown");

export const footerColumns = [
  {
    title: "Logistics",
    links: [
      { name: "Transportation", path: paths.logistics.hub },
      { name: "3PL Transportation", path: paths.logistics.threePl },
      { name: "Contract Logistics", path: paths.logistics.contract },
      { name: "Dedicated Fleet", path: paths.logistics.dedicated },
      { name: "Industrial Freight", path: paths.logistics.industrial },
      { name: "Container Transportation", path: paths.logistics.container },
      { name: "Our Fleet", path: paths.fleet },
    ],
  },
  {
    title: "Routes & Corridors",
    links: [
      { name: "All corridors", path: paths.logistics.corridors },
      ...footerCorridorLinks,
    ],
  },
  {
    title: "Platform",
    links: [
      { name: "ZAFTYS TMS", path: paths.technology.tms },
      { name: "Documents & Print Studio", path: paths.documents },
      { name: "Nancy AI", path: paths.nancyAi },
      { name: "Pricing", path: paths.pricing },
      { name: "Use Cases", path: paths.useCases },
      { name: "Tracking & Visibility", path: paths.technology.tracking },
      { name: "Fleet Management", path: paths.technology.fleetManagement },
      { name: "Logistics APIs", path: paths.technology.apis },
      { name: "Login", path: paths.login },
    ],
  },
  {
    title: "Network",
    links: [
      { name: "Network", path: paths.network.hub },
      { name: "TranZfort", path: paths.network.tranzfort },
      { name: "Transporter Network", path: paths.network.transporterNetwork },
      { name: "Truck Capacity", path: paths.network.truckCapacity },
    ],
  },
  {
    title: "Intelligence",
    links: [
      { name: "ZAFTYS Analytics", path: paths.intelligence.analytics },
      { name: "Freight Rate Intelligence", path: paths.intelligence.freightRates },
      { name: "Market Intelligence", path: paths.intelligence.marketIntelligence },
      { name: "Supply Chain AI", path: paths.intelligence.ai },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", path: paths.about },
      { name: "Industries", path: paths.industries },
      { name: "Contact", path: paths.contact },
      { name: "Careers", path: paths.careers },
      { name: "Become a Partner", path: paths.partner },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Resources Hub", path: paths.resources },
      { name: "Free Tools (No Login)", path: paths.freeTools },
      { name: "LR / Bilty PDF Maker", path: paths.tools.lrBiltyGenerator },
      { name: "32ft Load Calculator", path: paths.tools.container32ftCalculator },
      { name: "Axle & GVW Calculator", path: paths.tools.axleLoadCalculator },
      { name: "Blog", path: paths.blog },
      { name: "Market Reports", path: paths.reports },
    ],
  },
] as const;
