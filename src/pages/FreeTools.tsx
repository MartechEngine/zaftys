import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { MobileHorizontalAdCarousel } from "@/components/ads/SmartAdSlot";
import heroResources from "@/assets/hero-resources.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { pageSeo } from "@/lib/page-seo";
import { breadcrumbSchema, freeToolsHubSchema } from "@/lib/schema";
import { freeToolsCatalog } from "@/lib/free-tools-catalog";
import { globalToolsCatalog } from "@/lib/global-tools-catalog";
import { paths } from "@/lib/site-paths";
import { externalLinks } from "@/lib/constants";
import { PRODUCT_COPY } from "@/lib/product-marketing";
import type { LucideIcon } from "lucide-react";

type Category =
  | "Indian Transport & Logistics"
  | "Global Freight"
  | "Load Planning"
  | "Cost Calculators"
  | "Shipping Documents"
  | "Compliance";

type Jurisdiction = "India" | "Global" | "US";

type DirectoryTool = {
  slug: string;
  title: string;
  description: string;
  to: string;
  icon: LucideIcon;
  jurisdiction: Jurisdiction;
  categories: readonly Category[];
};

const IN: Category = "Indian Transport & Logistics";
const GL: Category = "Global Freight";

/** Category + jurisdiction metadata keyed by tool slug (catalog files own title/description/URL). */
const meta: Record<string, { jurisdiction: Jurisdiction; categories: readonly Category[] }> = {
  "lr-bilty-generator": { jurisdiction: "India", categories: [IN, "Shipping Documents", "Compliance"] },
  "32ft-container-load-calculator": { jurisdiction: "India", categories: [IN, "Load Planning"] },
  "axle-load-gvw-calculator": { jurisdiction: "India", categories: [IN, "Load Planning", "Compliance"] },
  "odc-permit-trailer-matcher": { jurisdiction: "India", categories: [IN, "Compliance", "Load Planning"] },
  "diesel-escalation-calculator": { jurisdiction: "India", categories: [IN, "Cost Calculators"] },
  "freight-rate-calculator": { jurisdiction: "India", categories: [IN, "Cost Calculators"] },
  "eway-bill-validity-calculator": { jurisdiction: "India", categories: [IN, "Compliance"] },
  "trip-profit-calculator": { jurisdiction: "India", categories: [IN, "Cost Calculators"] },
  "cbm-dim-weight-calculator": { jurisdiction: "Global", categories: [GL, "Load Planning", "Cost Calculators"] },
  "container-pallet-load-calculator": { jurisdiction: "Global", categories: [GL, "Load Planning"] },
  "freight-class-density-calculator": { jurisdiction: "US", categories: [GL, "Compliance", "Cost Calculators"] },
  "landed-cost-lcl-fcl-calculator": { jurisdiction: "Global", categories: [GL, "Cost Calculators"] },
  "commercial-invoice-generator": { jurisdiction: "Global", categories: [GL, "Shipping Documents"] },
  "packing-list-generator": { jurisdiction: "Global", categories: [GL, "Shipping Documents"] },
  "load-comparison-calculator": { jurisdiction: "Global", categories: [GL, "Cost Calculators"] },
  "detention-layover-calculator": { jurisdiction: "Global", categories: [GL, "Cost Calculators"] },
  "fuel-surcharge-calculator": { jurisdiction: "Global", categories: [GL, "Cost Calculators"] },
  "rate-confirmation-generator": { jurisdiction: "US", categories: [GL, "Shipping Documents"] },
  "broker-carrier-verification": { jurisdiction: "Global", categories: [GL, "Compliance"] },
  "pod-invoice-checklist": { jurisdiction: "Global", categories: [GL, "Shipping Documents", "Compliance"] },
  "dispatch-fee-calculator": { jurisdiction: "US", categories: [GL, "Cost Calculators"] },
  "driver-pay-settlement-calculator": { jurisdiction: "Global", categories: [GL, "Cost Calculators"] },
  "freight-factoring-calculator": { jurisdiction: "US", categories: [GL, "Cost Calculators"] },
  "weekly-dispatch-planner": { jurisdiction: "Global", categories: [GL, "Cost Calculators", "Load Planning"] },
};

const directory: readonly DirectoryTool[] = [
  ...freeToolsCatalog.map((t) => ({ ...t, ...meta[t.slug] })),
  ...globalToolsCatalog.filter((t) => t.available).map((t) => ({ ...t, ...meta[t.slug] })),
];

const categories: readonly ("All" | Category)[] = [
  "All",
  "Indian Transport & Logistics",
  "Global Freight",
  "Load Planning",
  "Cost Calculators",
  "Shipping Documents",
  "Compliance",
];

const jurisdictionLabel: Record<Jurisdiction, string> = {
  India: "India",
  Global: "Global / Intl.",
  US: "US / North America",
};

const FreeTools = () => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | Category>("All");
  const [selectedMarket, setSelectedMarket] = useState<"All" | Jurisdiction>("All");
  const [query, setQuery] = useState("");

  const visibleTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return directory.filter((t) => {
      if (selectedCategory !== "All" && !t.categories.includes(selectedCategory)) return false;
      if (selectedMarket !== "All" && t.jurisdiction !== selectedMarket) return false;
      if (!q) return true;
      return `${t.title} ${t.description} ${t.jurisdiction}`.toLowerCase().includes(q);
    });
  }, [selectedCategory, selectedMarket, query]);

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.freeTools.title}
        description={pageSeo.freeTools.description}
        canonical={paths.freeTools}
        image="/images/og/free-tools.png"
        schema={[
          freeToolsHubSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: paths.resources },
            { name: "Free Tools", path: paths.freeTools },
          ]),
        ]}
      />

      <PageHero
        badge="Free Tools · India & Global"
        title="Free Logistics Tools & Calculators"
        description={`${directory.length} free tools for transport, freight costing, load planning, compliance and shipping documents: Indian trucking tools (LR/Bilty, e-Way Bill, axle load, freight rate) plus global freight tools (CBM, container loading, NMFC class, LCL vs FCL, export documents).`}
        imageSrc={heroResources}
        imageAlt={pageHeroAlts.resources}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <Button asChild size="lg" variant="accent">
            <Link to={paths.tools.lrBiltyGenerator}>
              Open Free LR / Bilty Maker <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
          <Button asChild size="lg" variant="on-dark-outline">
            <Link to={paths.pricing}>Start Free with ZAFTYS TMS</Link>
          </Button>
        </CTAGroup>
      </PageHero>

      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              All {directory.length} free tools
            </h2>
            <div className="relative w-full md:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={16}
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools (e.g. CBM, e-Way, invoice)"
                aria-label="Search free logistics tools"
                className="pl-9"
              />
            </div>
          </div>

          <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filter tools by market">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Market:
            </span>
            {(["All", "India", "Global", "US"] as const).map((mkt) => (
              <Button
                key={mkt}
                type="button"
                size="sm"
                variant={selectedMarket === mkt ? "default" : "outline"}
                aria-pressed={selectedMarket === mkt}
                onClick={() => setSelectedMarket(mkt)}
              >
                {mkt === "All" ? "All Markets" : mkt === "Global" ? "Global / EXIM" : mkt}
              </Button>
            ))}
          </div>

          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter tools by category">
            {categories.map((cat) => (
              <Button
                key={cat}
                type="button"
                size="sm"
                variant={selectedCategory === cat ? "default" : "outline"}
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {visibleTools.length} tools shown
          </p>

          {visibleTools.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-white p-10 text-center">
              <p className="font-semibold text-navy">No tools match your search.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a different keyword or clear the category filter.
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                  setSelectedMarket("All");
                }}
              >
                Reset filters
              </Button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleTools.map((tool) => (
                <li key={tool.slug}>
                  <Card className="h-full border border-border bg-white shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-primary/40 hover:shadow-md">
                    <CardContent className="flex h-full flex-col p-6">
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-slate-50 text-primary">
                          <tool.icon size={22} aria-hidden="true" />
                        </div>
                        <Badge variant="secondary" className="text-[11px]">
                          {jurisdictionLabel[tool.jurisdiction]}
                        </Badge>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-navy">{tool.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {tool.description}
                      </p>
                      <Link
                        to={tool.to}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                        aria-label={`Use tool: ${tool.title}`}
                      >
                        Use Tool <ArrowRight size={15} />
                      </Link>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-6 text-xs text-muted-foreground">
            Calculators give estimates for planning. Verify regulatory outputs (GST, e-Way Bill, MoRTH, US
            NMFC) against the current official notification before relying on them. Looking for a GTA GST
            RCM reference?{" "}
            <Link to="/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide" className="underline">
              Read the GTA GST guide
            </Link>
            .
          </p>

          <MobileHorizontalAdCarousel visibility="always" className="mt-10" />

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-navy/15 bg-navy p-6 text-white md:flex-row md:items-center md:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">ZAFTYS TMS</p>
              <h2 className="mt-1 font-heading text-xl font-bold md:text-2xl">
                Ready to run dispatch and billing in one place?
              </h2>
              <p className="mt-1.5 text-sm text-gray-300">{PRODUCT_COPY.tms.soloStatement}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button asChild variant="accent" size="lg">
                <Link to={paths.pricing}>
                  {PRODUCT_COPY.cta.startFree} <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
              <Button asChild variant="on-dark-outline" size="lg">
                <a href={`${externalLinks.app}/request-access`} target="_blank" rel="noopener noreferrer">
                  Signup ($0 Solo)
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FreeTools;
