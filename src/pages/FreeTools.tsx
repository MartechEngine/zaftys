import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { MobileHorizontalAdCarousel } from "@/components/ads/SmartAdSlot";
import heroResources from "@/assets/hero-resources.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { pageSeo } from "@/lib/page-seo";
import { breadcrumbSchema, freeToolsHubSchema } from "@/lib/schema";
import { freeToolsCatalog } from "@/lib/free-tools-catalog";
import { paths } from "@/lib/site-paths";

type ToolCategory = "All" | "Documents & GST" | "Load & Compliance" | "Pricing & Profit";

const categoryBySlug: Record<string, Exclude<ToolCategory, "All">> = {
  "lr-bilty-generator": "Documents & GST",
  "eway-bill-validity-calculator": "Documents & GST",
  "32ft-container-load-calculator": "Load & Compliance",
  "axle-load-gvw-calculator": "Load & Compliance",
  "odc-permit-trailer-matcher": "Load & Compliance",
  "freight-rate-calculator": "Pricing & Profit",
  "diesel-escalation-calculator": "Pricing & Profit",
  "trip-profit-calculator": "Pricing & Profit",
};

const categories: readonly ToolCategory[] = [
  "All",
  "Documents & GST",
  "Load & Compliance",
  "Pricing & Profit",
];

const workflowSteps = [
  { step: "1", label: "Size Truck & Axle", to: paths.tools.container32ftCalculator },
  { step: "2", label: "Benchmark Freight", to: paths.tools.freightRateCalculator },
  { step: "3", label: "Check e-Way & ODC", to: paths.tools.ewayBillValidityCalculator },
  { step: "4", label: "Print LR / Bilty", to: paths.tools.lrBiltyGenerator },
] as const;

const FreeTools = () => {
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>("All");

  const visibleTools =
    selectedCategory === "All"
      ? freeToolsCatalog
      : freeToolsCatalog.filter((t) => categoryBySlug[t.slug] === selectedCategory);

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.freeTools.title}
        description={pageSeo.freeTools.description}
        canonical={paths.freeTools}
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
        badge="Free Logistics Tools · No Login Required"
        title="Free Indian Logistics Calculators & LR / Bilty Maker"
        description="Browser-local LR/Bilty PDF Maker (3-copy & 2-up A5), 32ft SXL/MXL load calculator, MoRTH axle checker, ODC permit & trailer matcher, diesel escalation, freight rate, e-Way Bill, and trip profit tools, 100% free without logging in."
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
            <Link to={paths.globalTools}>
              Global EXIM Tools
            </Link>
          </Button>
        </CTAGroup>
      </PageHero>

      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          {/* 4-Step Dispatch Workflow Strip */}
          <div className="mb-8 rounded-xl border border-border bg-white p-4 shadow-sm">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Typical Indian Dispatch Workflow
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {workflowSteps.map((w) => (
                <Link
                  key={w.step}
                  to={w.to}
                  className="flex items-center gap-2.5 rounded-lg border border-border/80 bg-slate-50 px-3 py-2 text-xs font-semibold text-navy transition-colors hover:border-primary/40 hover:bg-primary/5"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy text-[10px] font-bold text-white">
                    {w.step}
                  </span>
                  <span className="truncate">{w.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Badge className="mb-2 bg-emerald-600 text-white hover:bg-emerald-600">
                Zero Login · Runs Locally in Browser
              </Badge>
              <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
                All {freeToolsCatalog.length} free transport tools
              </h2>
            </div>
            <Link to={paths.pricing} className="text-sm font-semibold text-primary hover:underline">
              Want automated dispatch &amp; billing? See ZAFTYS TMS (₹2,999/mo) →
            </Link>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                type="button"
                size="sm"
                variant={selectedCategory === cat ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {visibleTools.map((tool) => (
              <Card
                key={tool.to}
                className="border border-border bg-white shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-primary/40 hover:shadow-md"
              >
                <CardContent className="flex h-full flex-col p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-slate-50 text-primary">
                      <tool.icon size={22} />
                    </div>
                    <Badge variant="secondary" className="text-[11px]">
                      {tool.badge}
                    </Badge>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy">{tool.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {tool.description}
                  </p>
                  <Link
                    to={tool.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Use Free Tool <ArrowRight size={15} />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <MobileHorizontalAdCarousel visibility="always" className="mt-10" />

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-navy/15 bg-navy p-6 text-white md:flex-row md:items-center md:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                ZAFTYS TMS · ₹2,999/mo (5 Seats + NAN-C)
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold md:text-2xl">
                Running 10+ trips a week?
              </h2>
              <p className="mt-1.5 text-sm text-gray-300">
                Automate A4/Thermal LR &amp; Bilty series, GST billing, live One-Push TranZfort overflow, and offline-ready NAN-C AI inside ZAFTYS TMS with zero per-trip commissions.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button asChild variant="accent" size="lg">
                <Link to={paths.pricing}>
                  See Pricing <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
              <Button asChild variant="on-dark-outline" size="lg">
                <Link to={`${paths.contact}?intent=demo`}>
                  Book Demo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FreeTools;
