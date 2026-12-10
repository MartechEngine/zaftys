import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calculator,
  Check,
  Factory,
  FileText,
  GitBranch,
  MapPin,
  Route,
  Sparkles,
  Truck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IntelligenceProductShot } from "@/components/intelligence/IntelligenceVisuals";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { pageSeo } from "@/lib/page-seo";
import { paths, getUseCasePath } from "@/lib/site-paths";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import NotFound from "@/pages/NotFound";
import {
  stackComparisonRows,
  useCaseList,
  type UseCaseDef,
} from "@/lib/use-cases-data";

const iconByKey: Record<UseCaseDef["iconKey"], LucideIcon> = {
  truck: Truck,
  branch: GitBranch,
  broker: Building2,
  bilty: FileText,
  factory: Factory,
  route: Route,
};

const hubFreeTools = [
  { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator, tag: "Documents" },
  { label: "Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, tag: "Pricing" },
  { label: "India Axle Load & GVW Checker", to: paths.tools.axleLoadCalculator, tag: "Compliance" },
  { label: "MoRTH ODC & Trailer Matcher", to: paths.tools.odcPermitMatcher, tag: "ODC" },
] as const;

export default function UseCases() {
  const { slug } = useParams<{ slug?: string }>();
  const active = slug ? useCaseList.find((u) => u.slug === slug) : undefined;

  if (slug && !active) {
    return <NotFound />;
  }

  if (active) {
    const ActiveIcon = iconByKey[active.iconKey];
    const activeIdx = useCaseList.findIndex((u) => u.slug === active.slug);
    const otherCases = [1, 2, 3].map(
      (offset) => useCaseList[(activeIdx + offset) % useCaseList.length],
    );

    return (
      <div className="min-h-screen bg-white">
        <SEO
          title={active.seoTitle}
          description={active.seoDescription}
          canonical={getUseCasePath(active.slug)}
          schema={[
            faqSchema(active.faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Use Cases", path: paths.useCases },
              { name: active.title, path: getUseCasePath(active.slug) },
            ]),
          ]}
        />

        {/* Hero */}
        <section className="bg-navy pt-32 pb-16 text-white md:pt-40 md:pb-24">
          <div className="container mx-auto container-padding max-w-5xl">
            <Link
              to={paths.useCases}
              className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-silver hover:text-white"
            >
              <ArrowLeft size={14} /> All 6 Use Cases
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="outline" className="border-cyan/40 text-cyan">
                {active.eyebrow}
              </Badge>
              <Badge className="bg-accent/20 text-accent hover:bg-accent/20">
                {active.priceAnchor}
              </Badge>
            </div>

            <div className="mt-4 flex items-start gap-4">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-accent sm:flex">
                <ActiveIcon size={24} />
              </div>
              <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
                {active.title}
              </h1>
            </div>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-gray-300 md:text-lg">
              {active.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-silver">
              <MapPin size={14} className="text-accent" />
              <span className="font-semibold uppercase tracking-wider">Key Hubs:</span>
              <span>{active.hubs}</span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {active.stackPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-white/90"
                >
                  {pill}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="accent" size="lg" className="font-semibold">
                <Link to={active.primaryCta.to}>
                  {active.primaryCta.label} <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
                <Link to={active.secondaryCta.to}>
                  {active.secondaryCta.label}
                </Link>
              </Button>
              <WhatsAppButton label="WhatsApp Desk" placement={`use-case-${active.slug}`} />
            </div>
          </div>
        </section>

        {/* 4-Stage Day-in-the-Life: Before vs With ZAFTYS */}
        <section className="section-padding border-b border-border bg-white">
          <div className="container mx-auto container-padding max-w-6xl">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Day-in-the-Life Workflow
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
                How daily operations change with ZAFTYS
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{active.transformation}</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {active.workflow.map((step) => (
                <Card key={step.stage} className="flex flex-col border border-border bg-slate-50/70">
                  <CardHeader className="pb-3">
                    <CardTitle className="font-heading text-sm font-bold uppercase tracking-wide text-navy">
                      {step.stage}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-3 text-xs leading-relaxed">
                    <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-amber-950">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                        Old Way
                      </p>
                      <p>{step.before}</p>
                    </div>
                    <div className="flex-1 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-emerald-950">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                        With ZAFTYS
                      </p>
                      <p>{step.after}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Bottlenecks vs Solutions + Cost Breakdown + Product Walkthrough */}
        <section className="section-padding bg-slate-50">
          <div className="container mx-auto container-padding max-w-5xl">
            <div className="grid gap-8 md:grid-cols-2">
              <Card className="border border-border bg-white">
                <CardHeader>
                  <CardTitle className="text-xl text-navy">Operational Bottlenecks Today</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-navy/85">
                    {active.pains.map((p) => (
                      <li key={p} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/25 bg-white">
                <CardHeader>
                  <CardTitle className="text-xl text-navy">How ZAFTYS Solves It</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-navy/85">
                    {active.solutions.map((s) => (
                      <li key={s} className="flex items-start gap-2.5">
                        <Check size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Transparent Cost & ROI Box */}
            <div className="mt-8 rounded-2xl border border-navy/15 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                <Sparkles size={14} className="text-accent" /> Transparent Economics
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                    ZAFTYS Stack Cost
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-navy">{active.costBreakdown.zaftysLine}</p>
                </div>
                <div className="rounded-xl border border-border bg-slate-50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Legacy ERP / Broker Leakage
                  </p>
                  <p className="mt-1.5 text-sm text-navy/80">{active.costBreakdown.legacyLine}</p>
                </div>
              </div>
              <p className="mt-4 text-sm font-semibold text-navy">{active.costBreakdown.highlight}</p>
            </div>

            {/* Product Walkthrough */}
            <div className="mx-auto mt-10 max-w-4xl">
              <IntelligenceProductShot
                src={active.media.src}
                videoSrc={active.media.videoSrc}
                alt={`${active.title} product walkthrough from ZAFTYS`}
                caption={active.media.caption}
              />
            </div>
          </div>
        </section>

        {/* Try Free Tools for This Workflow */}
        <section className="section-padding border-t border-border bg-white">
          <div className="container mx-auto container-padding max-w-5xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Try Before You Buy · Zero Login
                </p>
                <h2 className="mt-1 font-heading text-2xl font-bold text-navy">
                  Free tools built for this workflow
                </h2>
              </div>
              <Link to={paths.freeTools} className="text-sm font-semibold text-primary hover:underline">
                Open all 8 free tools →
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {active.freeTools.map((tool) => (
                <Link
                  key={tool.to}
                  to={tool.to}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-slate-50 p-5 transition-all hover:border-primary/40 hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <Calculator size={18} className="mb-2.5 text-accent" />
                    <h3 className="font-heading text-sm font-bold text-navy group-hover:text-primary">
                      {tool.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {tool.blurb}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center text-xs font-semibold text-primary">
                    Launch Free Tool <ArrowRight size={13} className="ml-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs + Other Use Cases */}
        <section className="section-padding border-t border-border bg-slate-50">
          <div className="container mx-auto container-padding max-w-5xl space-y-12">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-6 font-heading text-2xl font-bold text-navy">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {active.faqs.map((faq) => (
                  <div key={faq.question} className="rounded-xl border border-border bg-white p-5">
                    <h3 className="font-heading text-sm font-bold text-navy">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy/80">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-5 font-heading text-xl font-bold text-navy">
                Explore Other Transport Use Cases
              </h2>
              <div className="grid gap-4 md:grid-cols-3">
                {otherCases.map((other) => (
                  <Link
                    key={other.slug}
                    to={getUseCasePath(other.slug)}
                    className="group rounded-xl border border-border bg-white p-5 transition-all hover:border-primary/40 hover:shadow-sm"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-accent">
                      {other.priceAnchor}
                    </p>
                    <h3 className="mt-1 font-heading text-base font-bold text-navy group-hover:text-primary">
                      {other.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center text-xs font-semibold text-primary">
                      View Playbook <ArrowRight size={13} className="ml-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-navy py-14 text-white md:py-16">
          <div className="container mx-auto container-padding max-w-4xl text-center">
            <h2 className="font-heading text-2xl font-bold md:text-3xl">
              Ready to upgrade this workflow?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-300 md:text-base">
              Book a 15-minute walkthrough with our Amravati operations desk, or start testing our free browser tools immediately.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button asChild variant="accent" size="lg" className="font-semibold">
                <Link to={active.primaryCta.to}>
                  {active.primaryCta.label} <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
              <WhatsAppButton label="Chat on WhatsApp" placement={`use-case-footer-${active.slug}`} />
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={pageSeo.useCases.title}
        description={pageSeo.useCases.description}
        canonical={paths.useCases}
        schema={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Use Cases", path: paths.useCases },
          ]),
        ]}
      />

      {/* Hub Hero with Dual CTAs & 6 Role Quick-Jump Pills */}
      <section className="bg-navy pt-32 pb-16 text-white md:pt-40 md:pb-24">
        <div className="container mx-auto container-padding max-w-5xl text-center">
          <Badge variant="outline" className="mb-4 border-cyan/40 text-cyan">
            ZAFTYS Transport OS · 6 Operational Playbooks
          </Badge>
          <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
            Built for how Indian transport offices, fleets, and plants actually run.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-gray-300 md:text-lg">
            Whether you run 15 own trucks, a multi-branch transport nagar office, brokered overflow lanes, or an industrial plant — start free with single-user TMS + unlimited local NAN-C AI, scale to ₹2,999/mo Team (5 seats + Gemini + BYOK), and connect always-free TranZfort.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="accent" size="lg" className="font-semibold">
              <Link to={`${paths.contact}?intent=demo`}>
                Book 15-Min Live Demo <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
            <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
              <Link to={paths.pricing}>
                See Free &amp; ₹2,999/mo Pricing
              </Link>
            </Button>
            <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
              <Link to={paths.freeTools}>
                Try 8 Free Tools
              </Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {useCaseList.map((u) => (
              <Link
                key={u.slug}
                to={getUseCasePath(u.slug)}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-gray-200 transition-colors hover:border-accent hover:text-white"
              >
                {u.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Rich 6-Card Persona Grid */}
      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Choose Your Operational Role
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
              6 workflows powered by one Transport OS
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {useCaseList.map((item) => {
              const Icon = iconByKey[item.iconKey];
              return (
                <Card
                  key={item.slug}
                  className="flex h-full flex-col border border-border bg-white shadow-sm transition-all hover:border-primary/35 hover:shadow-md"
                >
                  <CardHeader className="pb-3">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-slate-50 text-primary">
                        <Icon size={20} />
                      </div>
                      <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-bold text-accent">
                        {item.priceAnchor}
                      </span>
                    </div>
                    <Badge variant="secondary" className="mb-2 w-fit text-[11px]">
                      {item.eyebrow}
                    </Badge>
                    <CardTitle className="font-heading text-lg leading-snug text-navy">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col space-y-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.summary}</p>

                    <div className="rounded-lg border border-border/80 bg-slate-50 p-3 text-xs leading-relaxed text-navy/90">
                      <span className="font-bold text-emerald-700">Impact: </span>
                      {item.transformation}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {item.stackPills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded border border-border bg-white px-2 py-0.5 text-[11px] font-medium text-navy/80"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                      <Link
                        to={getUseCasePath(item.slug)}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                      >
                        Read Full Playbook <ArrowRight size={15} />
                      </Link>
                      <Link
                        to={item.primaryCta.to}
                        className="text-xs font-semibold text-accent hover:underline"
                      >
                        {item.primaryCta.label} →
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Which Stack Fits Your Operation Comparison Matrix */}
      <section className="section-padding border-t border-border bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Stack Selector
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
              Which ZAFTYS setup fits your operation?
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-slate-50 text-xs uppercase tracking-wider text-navy">
                  <th className="px-5 py-3.5">Operation Profile</th>
                  <th className="px-5 py-3.5">Recommended Stack</th>
                  <th className="px-5 py-3.5">Transparent Pricing</th>
                  <th className="px-5 py-3.5">Key Capabilities</th>
                  <th className="px-5 py-3.5 text-right">Next Step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {stackComparisonRows.map((row) => (
                  <tr key={row.profile} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-semibold text-navy">{row.profile}</td>
                    <td className="px-5 py-4 font-medium text-primary">{row.recommended}</td>
                    <td className="px-5 py-4 font-bold text-navy">{row.price}</td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-muted-foreground">
                      {row.highlights}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Button asChild variant="outline-brand" size="sm">
                        <Link to={row.ctaTo}>
                          {row.ctaLabel}
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Try Free Tools Strip */}
      <section className="section-padding border-t border-border bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Zero Login · Browser-Local
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-navy">
                Test the workflow free before booking a demo
              </h2>
            </div>
            <Link to={paths.freeTools} className="text-sm font-semibold text-primary hover:underline">
              Explore all 8 free calculators →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hubFreeTools.map((tool) => (
              <Link
                key={tool.to}
                to={tool.to}
                className="group rounded-xl border border-border bg-white p-5 transition-all hover:border-primary/40 hover:shadow-sm"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                  {tool.tag}
                </span>
                <p className="mt-1.5 font-heading text-sm font-bold text-navy group-hover:text-primary">
                  {tool.label}
                </p>
                <span className="mt-3 inline-flex items-center text-xs font-semibold text-primary">
                  Open Free Tool <ArrowRight size={13} className="ml-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final Conversion Band */}
      <section className="bg-navy py-16 text-white">
        <div className="container mx-auto container-padding max-w-4xl text-center">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Not sure which setup fits your desk?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-300 md:text-base">
            Tell our Amravati operations desk your truck count, branches, or corridors — we will map the exact Free Solo TMS, ₹2,999/mo Team, Enterprise, or always-free TranZfort setup in 15 minutes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="accent" size="lg" className="font-semibold">
              <Link to={`${paths.contact}?intent=demo`}>
                Book 15-Min Walkthrough <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
            <WhatsAppButton label="WhatsApp Our Desk" placement="use-cases-hub-footer" />
            <TranZfortAppCta
              label="Download TranZfort Free"
              placement="use-cases-hub-footer"
              variant="on-dark-outline"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
