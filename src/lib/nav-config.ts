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
      { name: "ZAFTYS TMS", path: paths.technology.tms },
      { name: "EXIM TMS", path: paths.eximTms },
      { name: "Documents Studio", path: paths.documents },
      { name: "Connectors & APIs", path: paths.technology.apis },
      { name: "NAN-C AI", path: paths.nanC },
      { name: "TranZfort", path: paths.network.tranzfort },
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
      { name: "Free Tools", path: paths.freeTools },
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
    title: "Platform & AI",
    links: [
      { name: "ZAFTYS TMS", path: paths.technology.tms },
      { name: "EXIM TMS", path: paths.eximTms },
      { name: "NAN-C AI", path: paths.nanC },
      { name: "Documents Studio", path: paths.documents },
      { name: "Pricing", path: paths.pricing },
      { name: "Use Cases", path: paths.useCases },
      { name: "Compare TMS", path: paths.alternatives.tmsIndia },
      { name: "Tracking & Visibility", path: paths.technology.tracking },
      { name: "Fleet Management", path: paths.technology.fleetManagement },
      { name: "Logistics APIs", path: paths.technology.apis },
      { name: "Login", path: paths.login },
    ],
  },
  {
    title: "Network",
    links: [
      { name: "TranZfort (0% App)", path: paths.network.tranzfort },
      { name: "Driver Hiring", path: `${paths.network.tranzfort}#driver-hiring` },
      { name: "Transporter Network", path: paths.network.transporterNetwork },
      { name: "Truck Capacity", path: paths.network.truckCapacity },
      { name: "Network Hub", path: paths.network.hub },
      { name: "Freight Intelligence", path: paths.intelligence.freightRates },
      { name: "ZAFTYS Analytics", path: paths.intelligence.analytics },
      { name: "Supply Chain AI", path: paths.intelligence.ai },
    ],
  },
  {
    title: "Freight & Corridors",
    links: [
      { name: "All Corridors & Ports", path: paths.logistics.corridors },
      { name: "3PL Transportation", path: paths.logistics.threePl },
      { name: "Contract Logistics", path: paths.logistics.contract },
      { name: "Dedicated Fleet", path: paths.logistics.dedicated },
      { name: "Industrial Freight", path: paths.logistics.industrial },
      { name: "Container Freight", path: paths.logistics.container },
      { name: "Our Fleet", path: paths.fleet },
      { name: "Industries", path: paths.industries },
    ],
  },
  {
    title: "Resources & Company",
    links: [
      { name: "Resources Hub", path: paths.resources },
      { name: "Free Tools (24)", path: paths.freeTools },
      { name: "Operations Blog", path: paths.blog },
      { name: "Market Reports", path: paths.reports },
      { name: "About", path: paths.about },
      { name: "Careers", path: paths.careers },
      { name: "Become a Partner", path: paths.partner },
      { name: "Contact", path: paths.contact },
    ],
  },
] as const;

export const footerFeaturedCorridors = footerCorridorLinks;
