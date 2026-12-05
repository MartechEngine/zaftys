import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Calculator, Clock, FileText, Fuel, IndianRupee, Printer, Receipt, Scale, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { SmartAdSlot } from "@/components/ads/SmartAdSlot";
import heroResources from "@/assets/hero-resources.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { pageSeo } from "@/lib/page-seo";
import { breadcrumbSchema, resourcesHubSchema } from "@/lib/schema";
import { listReports } from "@/lib/market-reports-data";
import { listPosts } from "@/lib/blog-data";
import { paths } from "@/lib/site-paths";

const freeTools = [
  {
    icon: Printer,
    title: "Free Online LR / Bilty PDF Maker",
    badge: "Most Popular",
    description:
      "Create and print GST Rule 54 Lorry Receipts (Consignor, Consignee, Driver copies) with HSN 996511 & RCM/FCM toggle.",
    to: paths.tools.lrBiltyGenerator,
  },
  {
    icon: Truck,
    title: "32ft Container & Truck Load Calculator",
    badge: "SXL vs MXL",
    description:
      "Compute CFT, CBM, cargo density (kg/CFT), cube-out vs. weigh-out alert, and best chassis from 14ft to 32ft High Cube.",
    to: paths.tools.container32ftCalculator,
  },
  {
    icon: Scale,
    title: "India Axle Load & GVW Limit Calculator",
    badge: "MoRTH Rules",
    description:
      "Check legal GVW caps (6W–18W & trailers), net payload after tare, 5% tolerance, and Section 194 overload fine risk.",
    to: paths.tools.axleLoadCalculator,
  },
  {
    icon: Fuel,
    title: "Diesel Escalation & Negative Adjustment",
    badge: "Contract Clause",
    description:
      "Calculate upward fuel escalation or downward freight negative adjustment (Weightage % or KMPL) + copyable clause.",
    to: paths.tools.dieselEscalationCalculator,
  },
  {
    icon: Calculator,
    title: "Truck Freight Rate & PTKM Calculator",
    badge: "2026 Cost Stack",
    description:
      "Benchmark Indian FTL ₹/km, ₹/MT, and PTKM from diesel, mileage, FASTag toll, standing EMI, and empty-return risk.",
    to: paths.tools.freightRateCalculator,
  },
  {
    icon: Clock,
    title: "e-Way Bill Validity Calculator",
    badge: "Normal & ODC",
    description:
      "Calculate exact GST e-Way Bill expiry date and days under CGST Rule 138(10): 200 km/day normal vs. 20 km/day ODC.",
    to: paths.tools.ewayBillValidityCalculator,
  },
  {
    icon: Receipt,
    title: "GTA GST RCM vs. Forward Charge",
    badge: "HSN 996511",
    description:
      "Check 5% RCM vs. 5%/18% FCM applicability, ITC eligibility, and copy the exact LR/invoice GST declaration.",
    to: paths.tools.gtaGstRcmCalculator,
  },
  {
    icon: IndianRupee,
    title: "Truck Trip Profit & Margin Calculator",
    badge: "Fleet Owners",
    description:
      "Compute net profit per trip, margin %, breakeven ₹/km, and broker commission impact after diesel, toll, and EMI.",
    to: paths.tools.tripProfitCalculator,
  },
] as const;

const Resources = () => {
  const reportCount = listReports().length;
  const postCount = listPosts().length;

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.resources.title}
        description={pageSeo.resources.description}
        canonical="/resources"
        schema={[
          resourcesHubSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
          ]),
        ]}
      />

      <PageHero
        badge="Free Logistics Tools · No Login Required"
        title="Free Indian Logistics Calculators, LR Maker & Operational Guides"
        description="Use our browser-local LR/Bilty PDF Maker, 32ft SXL/MXL load calculator, MoRTH axle checker, diesel escalation tool, and deep corridor guides—100% free without logging in."
        imageSrc={heroResources}
        imageAlt={pageHeroAlts.resources}
      >
        <CTAGroup className="justify-start sm:justify-start">
          <Link to={paths.tools.lrBiltyGenerator}>
            <Button size="lg" variant="accent">
              Open Free LR / Bilty Maker <ArrowRight className="ml-2" size={18} />
            </Button>
          </Link>
          <Link to="/blog">
            <Button size="lg" variant="on-dark-outline">
              Read {postCount} Ops Guides
            </Button>
          </Link>
        </CTAGroup>
      </PageHero>

      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Badge className="mb-2 bg-emerald-600 text-white hover:bg-emerald-600">
                Zero Login · Runs Locally in Browser
              </Badge>
              <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
                Free Indian Transport & Logistics Tools
              </h2>
            </div>
            <Link to={paths.pricing} className="text-sm font-semibold text-primary hover:underline">
              Want automated dispatch & billing? See ZAFTYS TMS (₹2,999/mo) →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {freeTools.map((tool) => (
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

          <div className="mt-10 flex justify-center">
            <SmartAdSlot slotId="post_answer" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
            <Card className="border border-border bg-white shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-primary/35 hover:shadow-md">
              <CardContent className="flex h-full flex-col p-8 md:p-10">
                <div className="mb-5 flex h-12 w-12 items-center justify-center border border-border bg-surface text-primary shadow-sm">
                  <BookOpen size={24} />
                </div>
                <h2 className="mb-3 font-heading text-2xl font-bold text-navy">Operations Blog</h2>
                <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">
                  Deep guides on 32ft SXL/MXL sizing, MoRTH axle norms, ODC permits, GTA GST, diesel clauses, plant TAT, and TMS control. {postCount} articles published.
                </p>
                <Link to="/blog">
                  <Button variant="accent" className="w-full sm:w-auto">
                    Open blog <ArrowRight className="ml-2" size={16} />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border border-border bg-white shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-primary/35 hover:shadow-md">
              <CardContent className="flex h-full flex-col p-8 md:p-10">
                <div className="mb-5 flex h-12 w-12 items-center justify-center border border-border bg-surface text-primary shadow-sm">
                  <FileText size={24} />
                </div>
                <h2 className="mb-3 font-heading text-2xl font-bold text-navy">Market Reports</h2>
                <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">
                  Institutional market reports on global logistics and digital freight matching: open HTML briefs and downloadable PDFs. {reportCount} reports available.
                </p>
                <Link to="/reports">
                  <Button variant="outline-brand" className="w-full sm:w-auto">
                    Browse reports <ArrowRight className="ml-2" size={16} />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
