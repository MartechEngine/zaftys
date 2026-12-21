import { Link } from "react-router-dom";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Globe2,
  Layers,
  Mail,
  Plane,
  Ship,
  Train,
} from "lucide-react";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CTAGroup } from "@/components/CTAGroup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  externalLinks,
  mailtoCompany,
  WHATSAPP_TMS_FREE_VERIFY_MESSAGE,
} from "@/lib/constants";
import { globalToolsCatalog } from "@/lib/global-tools-catalog";
import { pageSeo } from "@/lib/page-seo";
import { breadcrumbSchema, faqPageSchema, softwareApplicationSchema } from "@/lib/schema";
import { paths } from "@/lib/site-paths";

const eximPillars = [
  {
    icon: Layers,
    title: "Parent Shipment → Multi-Leg Graph",
    body: "Manage first-mile road haulage, port gate-in, ocean FCL/LCL or air AWB main carriage, customs clearance, and destination last-mile delivery on one unified shipment timeline.",
  },
  {
    icon: Ship,
    title: "DCSA v3.0 Ocean & BYOC Carrier APIs",
    body: "Connect your own carrier credentials directly (BYOC) with pre-built DCSA v3.0 Ocean adapters plus Email/PDF-to-DCSA fallback—zero punitive per-container aggregator tax.",
  },
  {
    icon: Plane,
    title: "IATA ONE Record Air & Rail Intermodal",
    body: "Track Air Waybill milestones, chargeable vs actual weight splits, and cross-border rail intermodal legs alongside domestic trucking in a single workspace.",
  },
  {
    icon: Box,
    title: "3D Container & Pallet Load Planning",
    body: "Validate 20ft, 40ft, 40ft HC, and 53ft container utilization across EUR EPAL, GMA 48×40, and ISO pallets before booking space or committing LCL vs FCL quotes.",
  },
  {
    icon: FileText,
    title: "EXIM Trade Document Print Studio",
    body: "Generate zero-watermark Commercial Invoices, Export Packing Lists, Shipper's Letters of Instruction, and domestic LR/Bilty sets from one structured shipment record.",
  },
  {
    icon: Cpu,
    title: "Local NAN-C AI (4–32 GB RAM) + BYOK",
    body: "Run unlimited free local NAN-C AI on 4–32 GB RAM hardware at $0 token burn on $0 Solo, or unlock 2,500–10,000 managed Cloud AI credits + Bring Your Own Key on Team & Enterprise.",
  },
] as const;

const eximTiers = [
  {
    name: "International EXIM Solo",
    price: "$0",
    cadence: "/mo forever",
    badge: "Free Forever",
    points: [
      "1 user · 2 tracked vehicles · 15 EXIM shipments/mo",
      "Unlimited local NAN-C AI (4–32 GB RAM, $0 token burn)",
      "3D Container Loading + Commercial Invoice & Packing List PDFs",
      "Full Domestic first-mile & last-mile road ops included",
    ],
  },
  {
    name: "International EXIM Team",
    price: "$179",
    cadence: "/mo · 5 seats",
    badge: "Most Popular",
    points: [
      "5 operational seats · 25 tracked vehicles · 400 Dom+EXIM shipments/mo",
      "2,500 managed Cloud AI credits/mo + Local NAN-C + BYOK ($0 markup)",
      "BYOC Carrier APIs (DCSA v3.0 Ocean & IATA ONE Record Air)",
      "0% per-shipment commissions · 40 GB document storage",
    ],
  },
  {
    name: "International EXIM Enterprise",
    price: "$649",
    cadence: "/mo or Custom",
    badge: "Global Scale",
    points: [
      "25+ seats · 150 tracked vehicles · 2,000 shipments/mo",
      "10,000 managed Cloud AI credits/mo + custom ERP/WMS APIs",
      "Dedicated onboarding, multi-country branches & custom SLAs",
      "Optional PAYG fallback container tracking ($1.50) & EDI ($2.50)",
    ],
  },
] as const;

const eximFaqs = [
  {
    question: "Does International EXIM TMS include domestic road trucking legs?",
    answer:
      "Yes. Every International EXIM tier ($0 Solo, $179/mo Team, and $649/mo Enterprise) includes first-mile and last-mile domestic road dispatch on the same Parent Shipment → Multi-Leg Graph.",
  },
  {
    question: "How does BYOC (Bring Your Own Carrier) avoid per-container tracking markups?",
    answer:
      "ZAFTYS ships pre-built DCSA v3.0 (Ocean) and IATA ONE Record (Air) adapters plus automated Email/PDF milestone parsing. You connect your own carrier API keys at $0 markup, with optional $1.50/container fallback tracking only when needed.",
  },
  {
    question: "What runs locally with NAN-C AI on $0 Solo EXIM?",
    answer:
      "Local NAN-C AI runs on compatible 4–32 GB RAM PCs or phones at $0 token burn for daily shipment queries, document extraction, and drafting. Managed Cloud AI credits and BYOK unlock on Team ($179/mo) and Enterprise ($649/mo).",
  },
  {
    question: "How do global teams activate an EXIM TMS workspace?",
    answer:
      "Contact ZAFTYS via Email (info@zaftys.com) or WhatsApp for quick workspace verification and activation on app.zaftys.com. You can also test our 16 zero-login Global EXIM & dispatch calculators and PDF generators immediately without an account.",
  },
] as const;

const EximTms = () => {
  const availableGlobalTools = globalToolsCatalog.filter((t) => t.available);

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={pageSeo.eximTms.title}
        description={pageSeo.eximTms.description}
        canonical={paths.eximTms}
        image="/images/og/exim-tms.png"
        locale="en_US"
        schema={[
          softwareApplicationSchema,
          faqPageSchema(eximFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "ZAFTYS TMS", path: paths.technology.tms },
            { name: "International EXIM TMS", path: paths.eximTms },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="bg-navy pb-16 pt-28 text-white md:pb-20 md:pt-32">
        <div className="container mx-auto container-padding max-w-6xl">
          <Badge variant="outline" className="mb-4 border-cyan/40 bg-cyan/10 text-cyan">
            International EXIM AI TMS · Ocean, Air, Rail &amp; Road
          </Badge>
          <h1 className="max-w-4xl font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Global EXIM AI TMS. $0 Solo Forever. Zero Per-Shipment Fees.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-gray-200 md:text-xl">
            Run Ocean FCL/LCL, Air Freight, Rail Intermodal, and Domestic Road legs on one chat-first
            Parent Shipment → Multi-Leg Graph. Built with DCSA v3.0, IATA ONE Record, 3D container
            planning, and unlimited free local NAN-C AI (4–32 GB RAM).
          </p>

          <div className="mt-8">
            <CTAGroup className="justify-start sm:justify-start">
              <Button asChild size="lg" variant="accent" className="font-semibold">
                <a
                  href={mailtoCompany(
                    "Activate ZAFTYS International EXIM AI TMS ($0 Solo / $179 Team)",
                    "Hi ZAFTYS Team,\n\nPlease verify and activate my International EXIM AI TMS workspace.\n\nName:\nCompany:\nCountry:\nPlan (EXIM Solo $0 / EXIM Team $179 / Enterprise $649):\nPrimary modes (Ocean / Air / Rail / Road):\n",
                  )}
                >
                  <Mail className="mr-2" size={18} /> Email to Activate EXIM TMS
                </a>
              </Button>
              <WhatsAppButton
                label="WhatsApp Onboarding"
                message={WHATSAPP_TMS_FREE_VERIFY_MESSAGE}
                placement="exim-tms-hero"
                intent="tms_exim_verify"
              />
              <Button asChild size="lg" variant="on-dark-outline">
                <a href={externalLinks.app} target="_blank" rel="noopener noreferrer">
                  Sign in at app.zaftys.com <ExternalLink className="ml-2" size={16} />
                </a>
              </Button>
            </CTAGroup>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-gray-300">
              <Link to={paths.pricing} className="inline-flex items-center gap-1 hover:text-cyan">
                Compare Full USD Pricing ($0 / $179 / $649) <ArrowRight size={13} />
              </Link>
              <span aria-hidden="true" className="text-white/30">·</span>
              <a
                href="/downloads/zaftys-sample-commercial-invoice-packing-list.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-cyan"
              >
                <Download size={13} /> Download Sample Commercial Invoice PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Unified Global Architecture
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-4xl">
              Built for exporters, importers, and freight forwarders
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Replace fragmented spreadsheets, email-thread tracking, and per-container aggregator
              fees with one operational system across Ocean, Air, Rail, and Road.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {eximPillars.map((item) => (
              <Card key={item.title} className="border-border bg-surface">
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                    <item.icon size={20} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* USD EXIM Pricing Summary */}
      <section className="section-padding border-y border-border bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Transparent Flat USD Pricing
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-4xl">
              International EXIM TMS Plans
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
              0% per-shipment commission across every tier. Includes domestic first-mile and
              last-mile road ops on the same shipment graph.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {eximTiers.map((tier) => (
              <Card key={tier.name} className="flex flex-col border-border bg-white shadow-sm">
                <CardContent className="flex flex-1 flex-col p-6">
                  <Badge variant="secondary" className="mb-3 w-fit">
                    {tier.badge}
                  </Badge>
                  <h3 className="font-heading text-xl font-bold text-navy">{tier.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-heading text-4xl font-bold text-navy">{tier.price}</span>
                    <span className="text-sm text-muted-foreground">{tier.cadence}</span>
                  </div>
                  <ul className="mt-5 flex-1 space-y-2.5 text-sm text-navy/85">
                    {tier.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline-brand" className="mt-6 w-full">
                    <Link to={`${paths.pricing}#international-pricing`}>
                      See Full Plan Details <ArrowRight className="ml-2" size={15} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Free Zero-Login EXIM Tools Strip */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Try Before You Activate
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
                16 Free Browser-Local Global EXIM & Dispatch Tools (Zero Login)
              </h2>
            </div>
            <Button asChild variant="outline-brand" size="sm">
              <Link to={paths.freeTools}>
                Browse All 24 Free Tools <ArrowRight className="ml-2" size={14} />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {availableGlobalTools.map((tool) => (
              <Link
                key={tool.slug}
                to={tool.to}
                className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/40 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-bold text-navy group-hover:text-primary">
                    {tool.title}
                  </h3>
                  <ArrowRight size={15} className="shrink-0 text-muted-foreground group-hover:text-primary" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding border-t border-border bg-slate-50">
        <div className="container mx-auto container-padding max-w-4xl">
          <div className="mb-8 text-center">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              International EXIM TMS FAQ
            </h2>
          </div>
          <div className="space-y-3">
            {eximFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-border bg-white px-5 py-4"
              >
                <summary className="cursor-pointer list-none font-heading text-base font-bold text-navy flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-primary text-lg leading-none group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-navy/80">
            <span className="inline-flex items-center gap-1.5">
              <Globe2 size={14} className="text-primary" /> Ocean · Air · Rail · Road
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Train size={14} className="text-primary" /> Parent Shipment Multi-Leg Graph
            </span>
            <span aria-hidden="true">·</span>
            <Link to={paths.technology.tms} className="text-primary hover:underline">
              Explore Domestic India TMS →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EximTms;
