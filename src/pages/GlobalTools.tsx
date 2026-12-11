import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CTAGroup } from "@/components/CTAGroup";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { MobileHorizontalAdCarousel } from "@/components/ads/SmartAdSlot";
import heroResources from "@/assets/hero-resources.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { breadcrumbSchema } from "@/lib/schema";
import {
  globalToolsCatalog,
  type GlobalToolCategory,
} from "@/lib/global-tools-catalog";
import { paths } from "@/lib/site-paths";

type FilterCategory = "All" | GlobalToolCategory;

const categories: readonly FilterCategory[] = [
  "All",
  "Calculators",
  "Shipping Docs",
  "US & EU Compliance",
];

const workflowSteps = [
  { step: "1", label: "CBM & DIM Weight", to: paths.globalToolsMap.cbmDimWeightCalculator },
  { step: "2", label: "Container & Pallet Fit", to: paths.globalToolsMap.containerPalletLoadCalculator },
  { step: "3", label: "LCL vs FCL Cost", to: paths.globalToolsMap.landedCostLclFclCalculator },
  { step: "4", label: "Export Invoice PDF", to: paths.globalToolsMap.commercialInvoiceGenerator },
] as const;

const GlobalTools = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("All");

  const visibleTools =
    selectedCategory === "All"
      ? globalToolsCatalog
      : globalToolsCatalog.filter((t) => t.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title="Free Global Freight Calculators & Export Doc Tools"
        description="Zero-login global logistics tools: CBM & DIM weight, container & pallet load planner, US NMFC freight class, LCL vs FCL landed cost, and PDF export docs."
        canonical={paths.globalTools}
        locale="en_US"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "ZAFTYS Global Supply Chain Tools",
            url: `https://zaftys.com${paths.globalTools}`,
            description:
              "Free browser-local international freight calculators and zero-watermark export PDF generators.",
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: paths.resources },
            { name: "Global Tools", path: paths.globalTools },
          ]),
        ]}
      />

      <PageHero
        badge="Global Supply Chain Utility · Zero Login"
        title="Free Global Freight Calculators & Export Doc Generators"
        description="Browser-local calculators and zero-watermark PDF generators for international air, ocean, and US/EU road freight. Switch seamlessly between Metric and Imperial."
        imageSrc={heroResources}
        imageAlt={pageHeroAlts.resources}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <Button asChild size="lg" variant="accent">
            <Link to={paths.globalToolsMap.cbmDimWeightCalculator}>
              Open CBM & DIM Calculator <ArrowRight className="ml-2" size={16} />
            </Link>
          </Button>
          <Button asChild size="lg" variant="on-dark-outline">
            <Link to={`${paths.pricing}?track=international`}>
              Free $0 International EXIM TMS <ArrowRight className="ml-2" size={15} />
            </Link>
          </Button>
          <Button asChild size="lg" variant="on-dark-outline">
            <Link to={paths.freeTools}>
              <Globe2 className="mr-2" size={15} /> India Freight Tools
            </Link>
          </Button>
        </CTAGroup>
      </PageHero>

      <section className="border-b border-border bg-amber-50 py-3 text-center text-sm"><Link to={paths.freeTools} className="font-semibold text-primary hover:underline">See all 14 free logistics tools in the consolidated directory at /free-tools →</Link></section>
      <section className="border-b border-border bg-surface py-4">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Recommended EXIM Workflow
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {workflowSteps.map((s) => (
                <Link
                  key={s.step}
                  to={s.to}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-2.5 py-1 text-xs font-medium text-navy transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-navy text-[10px] font-bold text-white">
                    {s.step}
                  </span>
                  {s.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? "border-navy bg-navy text-white"
                      : "border-border bg-white text-slate-700 hover:border-navy/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              100% browser-local · No account or watermark
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Card
                  key={tool.slug}
                  className={`flex flex-col justify-between border-border transition-shadow ${
                    tool.available ? "hover:shadow-md" : "opacity-80"
                  }`}
                >
                  <CardContent className="p-5">
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy/5 text-navy">
                        <Icon size={20} />
                      </div>
                      <Badge variant="secondary" className="text-[11px]">
                        {tool.available ? tool.badge : "Coming Soon"}
                      </Badge>
                    </div>
                    <h2 className="font-heading text-lg font-bold text-navy">
                      {tool.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {tool.description}
                    </p>
                  </CardContent>
                  <div className="border-t border-border/70 px-5 py-3">
                    {tool.available ? (
                      <Link
                        to={tool.to}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                      >
                        Launch Tool <ArrowRight size={14} />
                      </Link>
                    ) : (
                      <span className="text-xs font-medium text-slate-400">
                        In Phase 2 Rollout
                      </span>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-8">
            <MobileHorizontalAdCarousel />
          </div>
        </div>
      </section>
    </div>
  );
};

export default GlobalTools;
