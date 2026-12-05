import { Link, useParams } from "react-router-dom";
import { ArrowRight, Building2, Check, FileText, GitBranch, Truck } from "lucide-react";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IntelligenceProductShot } from "@/components/intelligence/IntelligenceVisuals";
import { pageSeo } from "@/lib/page-seo";
import { paths, useCasePath } from "@/lib/site-paths";
import { breadcrumbSchema } from "@/lib/schema";

type UseCaseDef = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  summary: string;
  hubs: string;
  pains: readonly string[];
  solutions: readonly string[];
  primaryCta: { label: string; to: string };
};

export const useCaseList: readonly UseCaseDef[] = [
  {
    slug: "sme-transporters",
    title: "10–50 Truck SME Transporters",
    seoTitle: "TMS for 10-50 Truck Transporters India | ZAFTYS",
    seoDescription:
      "Replace WhatsApp and Excel with ZAFTYS TMS at ₹2,999/mo: dispatch board, LR/Bilty Print Studio, fleet maintenance, and billing for growing Indian fleets.",
    eyebrow: "Moving Off WhatsApp & Excel",
    summary:
      "Built for fleet owners and transport offices across hubs like Nagpur, Amravati, Raipur, Pune, and Indore who outgrew spreadsheets but refuse ₹25,000+/mo enterprise ERP bloat.",
    hubs: "Nagpur · Amravati · Raipur · Indore · Pune",
    pains: [
      "Trip status and truck availability trapped in personal WhatsApp chats",
      "Missed RC, fitness, insurance, and permit renewals causing highway fines",
      "45-day billing delays waiting for paper biltys and PODs to return to the office",
    ],
    solutions: [
      "Single dispatch board with 5 included operational seats at ₹2,999/mo",
      "Branded LR/Bilty Print Studio + public shipment tracking links for shippers",
      "Fleet compliance alerts, maintenance work orders, and Nancy AI POD OCR",
    ],
    primaryCta: { label: "See ₹2,999/mo Pricing", to: paths.pricing },
  },
  {
    slug: "multi-branch-dispatch",
    title: "Multi-Branch Transport Offices",
    seoTitle: "Multi-Branch Transport Dispatch Software India | ZAFTYS",
    seoDescription:
      "Coordinate branch-wise LR number series, role-based dispatch boards, and centralized party billing across Pune, Bhiwandi, Ahmedabad, and Surat hubs.",
    eyebrow: "Branch Control & Role Permissions",
    summary:
      "Keep head-office billing, branch dispatchers, and yard supervisors aligned across major transport nagars (Bhiwandi, Pune Chakan, Ahmedabad, Surat, Chennai, Bengaluru) on one shared workspace.",
    hubs: "Bhiwandi · Pune Chakan · Ahmedabad · Surat · Bengaluru",
    pains: [
      "Duplicate LR numbers and inconsistent freight rate cards across branches",
      "No real-time view of branch-level margin, detention, or pending PODs",
      "Per-truck enterprise licensing that punishes multi-branch growth",
    ],
    solutions: [
      "Role-based access with branch-scoped LR series and centralized audit trail",
      "Add extra seats at ₹399/seat/mo and fleet blocks at ₹799/mo (+25 trucks)",
      "Unified party ledger, GST 5% RCM / 18% FCM billing, and Tally export workflow",
    ],
    primaryCta: { label: "Book Multi-Branch Demo", to: `${paths.contact}?intent=demo` },
  },
  {
    slug: "brokerage-overflow-network",
    title: "Freight Brokers & Market-Truck Execution",
    seoTitle: "Brokerage & Overflow Truck Dispatch Software India | ZAFTYS",
    seoDescription:
      "Pair ZAFTYS TMS with always-free TranZfort (₹0) to source verified market trucks, manage overflow indents, and keep zero-commission margin.",
    eyebrow: "TMS + TranZfort Overflow",
    summary:
      "Run contracted shipper indents inside ZAFTYS TMS and route peak overflow or return-load matching straight to TranZfort (₹0 forever) without losing trip control.",
    hubs: "Pan-India Industrial & Port Corridors",
    pains: [
      "Unverified trucks from random WhatsApp groups risking fake-truck fraud",
      "High broker cuts eating into tight FTL corridor margins",
      "Zero visibility once an overflow load is handed to an outside truck",
    ],
    solutions: [
      "Free load posting & truck discovery on TranZfort (₹0 forever)",
      "VAHAN RC verification add-on (₹299 tier) & FASTag sync (₹499/mo tier)",
      "Public tracking links and clean ePOD close-out on every overflow trip",
    ],
    primaryCta: { label: "Explore TranZfort Free (₹0)", to: paths.network.tranzfort },
  },
  {
    slug: "bilty-billing-operations",
    title: "Bilty-Heavy & Billing-Intensive Operations",
    seoTitle: "Bilty & Freight Billing Automation Software India | ZAFTYS",
    seoDescription:
      "Automate 3-copy LR/Bilty printing, ePOD capture, GST 5% RCM vs 18% FCM rules, and TDS 194C freight billing in ZAFTYS Print Studio.",
    eyebrow: "Print Studio + ePOD + GST",
    summary:
      "Designed for high-volume dispatch desks where every lost LR or GST mismatch delays payment by weeks.",
    hubs: "Bhiwandi · Surat · Ahmedabad · Ludhiana · Jaipur",
    pains: [
      "Handwritten biltys with arithmetic errors and missing GST Rule 54 declarations",
      "Manual re-entry of LR data into invoices and accounting ledgers",
      "Unreconciled diesel escalations and short-delivery deductions",
    ],
    solutions: [
      "Branded 3-copy LR/Bilty Print Studio linked directly to trip & party records",
      "Nancy AI OCR to extract bilty and POD details with human approval",
      "Free no-login LR PDF maker available anytime for instant testing",
    ],
    primaryCta: { label: "Try Free LR / Bilty Maker", to: paths.tools.lrBiltyGenerator },
  },
] as const;

const icons = [Truck, GitBranch, Building2, FileText];

export default function UseCases() {
  const { slug } = useParams<{ slug?: string }>();
  const active = slug ? useCaseList.find((u) => u.slug === slug) : undefined;

  if (active) {
    return (
      <div className="min-h-screen bg-white pt-24">
        <SEO
          title={active.seoTitle}
          description={active.seoDescription}
          canonical={useCasePath(active.slug)}
          schema={[
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Use Cases", path: paths.useCases },
              { name: active.title, path: useCasePath(active.slug) },
            ]),
          ]}
        />

        <section className="bg-navy py-16 text-white md:py-24">
          <div className="container mx-auto container-padding max-w-5xl">
            <Badge variant="outline" className="mb-4 border-cyan/40 text-cyan">
              {active.eyebrow}
            </Badge>
            <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">{active.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
              {active.summary}
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-cyan">
              Key Transport Hubs Served: {active.hubs}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to={active.primaryCta.to}>
                <Button variant="accent" size="lg" className="font-semibold">
                  {active.primaryCta.label} <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
              <Link to={`${paths.contact}?intent=demo`}>
                <Button variant="on-dark-outline" size="lg" className="font-semibold">
                  Book 15-Min Live Demo
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="section-padding bg-slate-50">
          <div className="container mx-auto container-padding max-w-5xl grid gap-8 md:grid-cols-2">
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

          <div className="container mx-auto container-padding mt-10 max-w-4xl">
            <IntelligenceProductShot
              src={
                active.slug === "bilty-billing-operations"
                  ? "/images/tms/2026-billing-gst.webp"
                  : active.slug === "brokerage-overflow-network"
                    ? "/images/tms/2026-fleet-hub.webp"
                    : active.slug === "multi-branch-dispatch"
                      ? "/images/tms/2026-shipments-lifecycle.webp"
                      : "/images/tms/2026-dispatch-board.webp"
              }
              videoSrc={`/media/use-case-${active.slug}.webm`}
              alt={`${active.title} product walkthrough from ZAFTYS TMS`}
              caption={`${active.title} · silent product loop`}
            />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24">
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

      <section className="bg-navy py-16 text-white md:py-24">
        <div className="container mx-auto container-padding max-w-5xl text-center">
          <Badge variant="outline" className="mb-4 border-cyan/40 text-cyan">
            ZAFTYS Transport OS Use Cases
          </Badge>
          <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
            Built for how Indian transport offices actually run.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
            Whether you run 15 own trucks, a multi-branch transport booking office, or brokered overflow lanes, start at ₹2,999/mo with free TranZfort capacity.
          </p>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2">
            {useCaseList.map((item, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <Card key={item.slug} className="border border-border bg-white shadow-sm transition-shadow hover:shadow-md">
                  <CardHeader>
                    <Icon className="mb-2 text-primary" size={24} />
                    <Badge variant="secondary" className="mb-2 w-fit">{item.eyebrow}</Badge>
                    <CardTitle className="font-heading text-xl text-navy">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                    <Link
                      to={useCasePath(item.slug)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      Explore workflow <ArrowRight size={15} />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
