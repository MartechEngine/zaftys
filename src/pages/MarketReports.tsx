import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { ReportCover } from "@/components/market-reports/ReportCover";
import {
  MobileHorizontalAdCarousel,
  SidebarAdStack,
  StickyAdFirstRail,
} from "@/components/ads/SmartAdSlot";
import heroResources from "@/assets/hero-resources.webp";
import { pageHeroAlts } from "@/lib/page-heroes";
import { pageSeo } from "@/lib/page-seo";
import { pageHeroCopy } from "@/lib/page-hero-copy";
import { breadcrumbSchema, reportsCollectionSchema } from "@/lib/schema";
import {
  REPORT_SEGMENT_LABEL,
  formatReportDate,
  listReports,
} from "@/lib/market-reports-data";

const MarketReports = () => {
  const reports = listReports();

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.reports.title}
        description={pageSeo.reports.description}
        canonical="/reports"
        schema={[
          reportsCollectionSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: "Reports", path: "/reports" },
          ]),
        ]}
      />

      <PageHero
        badge={pageHeroCopy.reports.badge}
        title={pageHeroCopy.reports.h1}
        description={pageHeroCopy.reports.lead}
        imageSrc={heroResources}
        imageAlt={pageHeroAlts.reports}
      >
        <Badge className="bg-white/15 text-white border-white/20 hover:bg-white/20">
          {REPORT_SEGMENT_LABEL}
        </Badge>
      </PageHero>

      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding">
          <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_17rem]">
            <div>
              <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="mb-2 font-heading text-3xl font-bold text-navy">All reports</h2>
                  <p className="text-muted-foreground">
                    {reports.length} published in logistics &amp; supply chain
                  </p>
                </div>
                <Link to="/resources" className="text-sm font-semibold text-primary hover:underline">
                  Back to Resources
                </Link>
              </div>

              <MobileHorizontalAdCarousel className="mb-8 mt-0" />

              <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
                {reports.map((report) => (
                  <Card
                    key={report.slug}
                    className="flex w-full flex-col overflow-hidden border border-border bg-white transition-all"
                  >
                    {report.coverImage ? (
                      <Link
                        to={`/reports/${report.slug}`}
                        className="block shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <ReportCover src={report.coverImage} alt="" decorative />
                      </Link>
                    ) : null}
                    <CardContent className="flex min-h-0 flex-1 flex-col p-6">
                      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="secondary" className="text-[10px] uppercase tracking-wide">
                          {REPORT_SEGMENT_LABEL}
                        </Badge>
                        <time dateTime={report.publishedAt}>{formatReportDate(report.publishedAt)}</time>
                        <span aria-hidden="true">·</span>
                        <span>{report.pageCount} pages</span>
                      </div>
                      <h3 className="mb-3 font-heading text-lg font-bold leading-snug text-navy">
                        <Link
                          to={`/reports/${report.slug}`}
                          className="transition-colors hover:text-primary"
                        >
                          {report.title}
                        </Link>
                      </h3>
                      {report.kpis && report.kpis.length > 0 ? (
                        <p className="mb-3 text-xs font-medium leading-snug text-navy/80">
                          {report.kpis.map((k) => `${k.label}: ${k.value}`).join("  ·  ")}
                        </p>
                      ) : null}
                      <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {report.summary}
                      </p>
                      <Link to={`/reports/${report.slug}`} className="mt-auto">
                        <Button variant="accent" className="w-full">
                          View report <ArrowRight className="ml-2" size={16} />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <aside className="hidden xl:block">
              <StickyAdFirstRail>
                <SidebarAdStack />
              </StickyAdFirstRail>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MarketReports;
