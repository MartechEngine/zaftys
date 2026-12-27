import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Calculator, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ReportCover } from "@/components/market-reports/ReportCover";
import {
  MobileHorizontalAdCarousel,
  SidebarAdStack,
  SmartAdSlot,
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
import { paths } from "@/lib/site-paths";

const MarketReports = () => {
  const reports = listReports();

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.reports.title}
        description={pageSeo.reports.description}
        canonical="/reports"
        locale="en_US"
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
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge className="border-white/20 bg-white/15 text-white hover:bg-white/20">
              {REPORT_SEGMENT_LABEL}
            </Badge>
            <Badge className="border-cyan/40 bg-cyan/15 text-cyan hover:bg-cyan/20">
              {reports.length} Flagship Institutional Editions
            </Badge>
          </div>
          <CTAGroup className="justify-start sm:justify-start">
            <Button asChild size="lg" variant="on-dark">
              <a href="#reports-catalog">
                Browse reports
              </a>
            </Button>
            <WhatsAppButton label="Request custom lane study" />
          </CTAGroup>
        </div>
      </PageHero>

      {/* Below-hero horizontal ad band (desktop wide banner + mobile/tablet carousel) */}
      <div className="border-b border-border/60 bg-surface/60 py-4 md:py-5">
        <div className="container mx-auto container-padding">
          <div className="mx-auto hidden max-w-5xl lg:block">
            <SmartAdSlot slotId="post_answer" context="reports" className="my-0" />
          </div>
          <MobileHorizontalAdCarousel context="reports" className="my-0" />
        </div>
      </div>

      <section id="reports-catalog" className="section-padding bg-surface scroll-mt-28">
        <div className="container mx-auto container-padding">
          <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_17rem]">
            <div className="min-w-0">
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-1 text-[11px] font-heading font-bold uppercase tracking-widest text-primary">
                    ZAFTYS Research Desk
                  </p>
                  <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
                    Published Market Intelligence
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {reports.length} institutional reports in {REPORT_SEGMENT_LABEL.toLowerCase()}: executive previews + full PDF editions.
                  </p>
                </div>
                <Link
                  to={paths.resources}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  All Resources <ArrowRight size={14} />
                </Link>
              </div>

              <div className="space-y-8">
                {reports.map((report, index) => (
                  <Card
                    key={report.slug}
                    className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all hover:border-primary/35 hover:shadow-md"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[270px_minmax(0,1fr)] items-stretch">
                      <Link
                        to={`/reports/${report.slug}`}
                        className="relative block overflow-hidden bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {report.coverImage ? (
                          <ReportCover
                            src={report.coverImage}
                            alt=""
                            decorative
                            className="h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-2 p-6 text-white/80">
                            <FileText size={32} />
                            <span className="text-xs font-semibold uppercase tracking-widest">
                              {report.pageCount} Pages · PDF
                            </span>
                          </div>
                        )}
                        <span className="absolute left-3 top-3 rounded bg-navy/90 px-2.5 py-1 text-[10px] font-heading font-bold uppercase tracking-widest text-cyan shadow-sm backdrop-blur-sm">
                          {index === 0 ? "Flagship Edition" : "Market Study"}
                        </span>
                      </Link>

                      <div className="flex flex-col p-6 lg:p-8">
                        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant="secondary" className="text-[10px] uppercase tracking-wide">
                            {REPORT_SEGMENT_LABEL}
                          </Badge>
                          {report.reportId ? (
                            <>
                              <span className="font-mono text-[11px] font-semibold text-navy/70">
                                {report.reportId}
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          ) : null}
                          <time dateTime={report.publishedAt}>
                            {formatReportDate(report.publishedAt)}
                          </time>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-navy/80">{report.pageCount} pages</span>
                        </div>

                        <h3 className="mb-2.5 font-heading text-xl font-bold leading-snug text-navy lg:text-2xl">
                          <Link
                            to={`/reports/${report.slug}`}
                            className="transition-colors hover:text-primary"
                          >
                            {report.title}
                          </Link>
                        </h3>

                        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                          {report.summary}
                        </p>

                        {report.kpis && report.kpis.length > 0 ? (
                          <div className="mb-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                            {report.kpis.slice(0, 3).map((kpi) => (
                              <div
                                key={kpi.label}
                                className="rounded-lg border border-border/80 bg-surface/80 px-3.5 py-2.5"
                              >
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                  {kpi.label}
                                </p>
                                <p className="mt-0.5 font-heading text-base font-bold text-navy">
                                  {kpi.value}
                                </p>
                              </div>
                            ))}
                          </div>
                        ) : null}

                        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                          <Button asChild variant="accent">
                            <Link to={`/reports/${report.slug}`}>
                              View report &amp; preview <ArrowRight className="ml-2" size={16} />
                            </Link>
                          </Button>
                          <Button asChild variant="outline-brand">
                            <Link to={`/reports/${report.slug}/read`} rel="nofollow">
                              <BookOpen className="mr-2" size={15} /> Read PDF online
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* In-flow mid horizontal ad banner */}
              <div className="mt-10 hidden lg:block">
                <SmartAdSlot slotId="mid_card" context="reports" className="my-0" />
              </div>

              {/* Cross-navigation utility strip */}
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Link
                  to={paths.blog}
                  className="group flex items-start gap-4 rounded-xl border border-border bg-white p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-navy group-hover:bg-primary group-hover:text-white transition-colors">
                    <BookOpen size={18} />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-navy group-hover:text-primary transition-colors">
                      Deep Research &amp; Ops Blog
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Tactical playbooks on Indian freight procurement, axle norms, GST RCM, and TMS rollout.
                    </p>
                  </div>
                </Link>
                <Link
                  to={paths.freeTools}
                  className="group flex items-start gap-4 rounded-xl border border-border bg-white p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-navy group-hover:bg-primary group-hover:text-white transition-colors">
                    <Calculator size={18} />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-navy group-hover:text-primary transition-colors">
                      24 Free Freight Calculators
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      No-login LR/Bilty PDF maker, 32ft container load planner, GVW axle, diesel &amp; ODC permit calculators.
                    </p>
                  </div>
                </Link>
                <Link
                  to={paths.freeTools}
                  className="group flex items-start gap-4 rounded-xl border border-border bg-white p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-navy group-hover:bg-primary group-hover:text-white transition-colors">
                    <Calculator size={18} />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-navy group-hover:text-primary transition-colors">
                      Global EXIM &amp; US Freight Tools
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      CBM &amp; DIM weight, 3D container load, NMFC class, LCL/FCL landed cost, and export PDFs.
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            <aside className="hidden xl:block">
              <StickyAdFirstRail>
                <SidebarAdStack context="reports" />
              </StickyAdFirstRail>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MarketReports;
