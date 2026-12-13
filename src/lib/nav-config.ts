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
 * Primary header navigation (Dec 2026 5-Pillar Lock: docs/page-copy-and-ia-blueprint.md).
 * Order: Platform ▾ · TranZfort ▾ · Freight Desk ▾ · Pricing · Resources ▾
 * Right-side actions (in Navigation.tsx): Login + Book Demo.
 *
 * All HARD-LOCKED /logistics/* leaves and /logistics/corridors/* remain in footerColumns.
 */
export const headerNav: readonly HeaderNavEntry[] = [
  {
    type: "dropdown",
    id: "tech-stack",
    label: "Tech Stack",
    hubPath: paths.technology.tms,
    items: [
      { name: "ZAFTYS TMS ($0 Solo · Dom & EXIM)", path: paths.technology.tms },
      { name: "International EXIM TMS (Ocean & Air)", path: paths.eximTms },
      { name: "TranZfort Marketplace ($0 Free)", path: paths.network.tranzfort },
      { name: "NAN-C (Free Local AI Agent)", path: paths.nanC },
      { name: "Free Tools (No Login)", path: paths.freeTools },
      { name: "Documents & Print Studio", path: paths.documents },
      { name: "Use Cases", path: paths.useCases },
    ],
  },
  {
    type: "dropdown",
    id: "freight-operations",
    label: "Freight Operations",
    hubPath: paths.logistics.hub,
    items: [
      { name: "Corridors", path: paths.logistics.corridors },
      { name: "Fleet", path: paths.fleet },
      { name: "3PL Services", path: paths.logistics.hub },
      { name: "Industries", path: paths.industries },
      { name: "Become a Partner", path: paths.partner },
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
      { name: "Operations Blog", path: paths.blog },
      { name: "Market Reports", path: paths.reports },
      { name: "Resources Hub", path: paths.resources },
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
      { name: "International EXIM TMS", path: paths.eximTms },
      { name: "Documents & Print Studio", path: paths.documents },
      { name: "NAN-C", path: paths.nanC },
      { name: "Pricing", path: paths.pricing },
      { name: "Use Cases", path: paths.useCases },
      { name: "TMS Alternatives India", path: paths.alternatives.tmsIndia },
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
