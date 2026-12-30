import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Calculator, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import heroResources from "@/assets/hero-resources.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { pageSeo } from "@/lib/page-seo";
import { breadcrumbSchema, resourcesHubSchema } from "@/lib/schema";
import { listReports } from "@/lib/market-reports-data";
import { listPosts } from "@/lib/blog-data";
import { freeToolsCatalog } from "@/lib/free-tools-catalog";
import { globalToolsCatalog } from "@/lib/global-tools-catalog";
import { paths } from "@/lib/site-paths";

const Resources = () => {
  const reportCount = listReports().length;
  const postCount = listPosts().length;
  const indiaToolCount = freeToolsCatalog.length;
  const globalToolCount = globalToolsCatalog.filter((t) => t.available).length;
  const toolCount = indiaToolCount + globalToolCount;

  const hubs = [
    {
      icon: Calculator,
      title: "Free Tools",
      body: `${toolCount} browser-local calculators and PDF generators (${indiaToolCount} India road & GST tools + ${globalToolCount} Global EXIM tools): LR/Bilty maker, 32ft load, axle GVW, e-Way Bill, CBM/DIM weight, commercial invoice, and packing list. Zero login.`,
      to: paths.freeTools,
      cta: `Browse all ${toolCount} free tools`,
      variant: "accent" as const,
    },
    {
      icon: BookOpen,
      title: "Blogs",
      body: `Deep operational guides on container sizing, MoRTH axle norms, ODC, GTA GST, diesel clauses, plant TAT, and TMS control. ${postCount} articles published.`,
      to: paths.blog,
      cta: "Open blog",
      variant: "outline-brand" as const,
    },
    {
      icon: FileText,
      title: "Market Reports",
      body: `Institutional market reports on global logistics and digital freight matching: open HTML briefs and downloadable PDFs. ${reportCount} reports available.`,
      to: paths.reports,
      cta: "Browse reports",
      variant: "outline-brand" as const,
    },
  ] as const;

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.resources.title}
        description={pageSeo.resources.description}
        canonical={paths.resources}
        schema={[
          resourcesHubSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: paths.resources },
          ]),
        ]}
      />

      <PageHero
        badge="Resources Hub"
        title="Free tools, ops blogs, and market reports"
        description="One place to open no-login logistics calculators, read corridor-ready operational guides, and download institutional freight market reports."
        imageSrc={heroResources}
        imageAlt={pageHeroAlts.resources}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <Button asChild size="lg" variant="accent">
            <Link to={paths.freeTools}>
              Open {toolCount} Free Tools <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
          <Button asChild size="lg" variant="on-dark-outline">
            <Link to={paths.blog}>
              Read {postCount} Ops Blogs
            </Link>
          </Button>
          <Button asChild size="lg" variant="on-dark-outline">
            <Link to={paths.reports}>
              Market Reports
            </Link>
          </Button>
        </CTAGroup>
      </PageHero>

      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              What you can open from Resources
            </h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              Three directories only, tools live under Free Tools; blogs and reports keep their own hubs.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
            {hubs.map((hub) => (
              <Card
                key={hub.to}
                className="rounded-xl border border-border bg-white shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-primary/35 hover:shadow-md"
              >
                <CardContent className="flex h-full flex-col p-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-surface text-primary shadow-sm">
                    <hub.icon size={24} />
                  </div>
                  <h2 className="mb-3 font-heading text-2xl font-bold text-navy">{hub.title}</h2>
                  <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">{hub.body}</p>
                  <Button asChild variant={hub.variant} className="w-full">
                    <Link to={hub.to}>
                      {hub.cta} <ArrowRight className="ml-2" size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mx-auto mt-12 max-w-6xl rounded-xl border border-border bg-surface p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold text-navy md:text-2xl">
              Built directly from live domestic FTL and global EXIM operations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Every calculator, regulatory guide, and market report in this hub reflects real dispatch workflows run on ZAFTYS TMS and the TranZfort freight network. Use the India tools for GST Lorry Receipt (LR/Bilty) PDFs, CGST Rule 138(10) e-Way Bill validity, MoRTH axle-load limits, diesel escalation formulas, and per-trip truck profitability. Use the Global EXIM tools for air and ocean CBM/DIM chargeable weight, 20ft/40ft/53ft container pallet fit, US NMFC freight class density, LCL vs FCL landed cost break-even, and zero-watermark commercial invoice and export packing list PDFs.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild size="sm" variant="outline-brand">
                <Link to={paths.tools.lrBiltyGenerator}>LR / Bilty PDF Maker</Link>
              </Button>
              <Button asChild size="sm" variant="outline-brand">
                <Link to={paths.tools.ewayBillValidityCalculator}>e-Way Bill Calculator</Link>
              </Button>
              <Button asChild size="sm" variant="outline-brand">
                <Link to={paths.globalToolsMap.cbmDimWeightCalculator}>CBM &amp; DIM Calculator</Link>
              </Button>
              <Button asChild size="sm" variant="outline-brand">
                <Link to={paths.globalToolsMap.commercialInvoiceGenerator}>Commercial Invoice PDF</Link>
              </Button>
              <Button asChild size="sm" variant="outline-brand">
                <Link to={paths.pricing}>ZAFTYS TMS ($0 Solo)</Link>
              </Button>
              <Button asChild size="sm" variant="outline-brand">
                <Link to={paths.nanC}>NAN-C 3-Tier AI</Link>
              </Button>
              <Button asChild size="sm" variant="outline-brand">
                <Link to={paths.network.tranzfort}>TranZfort (0% &amp; Driver Hiring)</Link>
              </Button>
              <Button asChild size="sm" variant="outline-brand">
                <Link to={paths.logistics.corridors}>40 Pan-India Corridors</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
