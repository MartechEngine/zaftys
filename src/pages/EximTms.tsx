import { useEffect, useRef, useState } from "react";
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
  Pause,
  Plane,
  Play,
  Ship,
  Train,
} from "lucide-react";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { IntelligenceProductShot } from "@/components/intelligence/IntelligenceVisuals";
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
    body: "Connect your own carrier credentials directly (BYOC) with pre-built DCSA v3.0 Ocean adapters plus Email/PDF-to-DCSA fallback, zero punitive per-container aggregator tax.",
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
    title: "Local NAN-C AI (Data Sovereignty) + BYOK",
    body: "Run local NAN-C Core (4-16 GB GPU) or Max (24-32 GB GPU) at $0 per-token cloud API fees, or unlock 3,000 managed Cloud AI credits + Bring Your Own Key on Team ($179/mo) & Enterprise.",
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
      "Local NAN-C AI (4-16 GB / 24-32 GB GPU, $0 per-token cloud API fees)",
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
      "0% per-shipment commissions · 10 GB Team / 50 GB Ent cloud storage",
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
      "Local NAN-C AI runs on supported 4-16 GB GPU (Core) or 24-32 GB GPU (Max) hardware at $0 per-token cloud API fees so sensitive EXIM docs stay inside your boundary. Managed Cloud AI credits and BYOK unlock on Team ($179/mo) and Enterprise ($649/mo).",
  },
  {
    question: "How do global teams activate an EXIM TMS workspace?",
    answer:
      "Contact ZAFTYS via Email (info@zaftys.com) or WhatsApp for quick workspace verification and activation on app.zaftys.com. You can also test our 16 zero-login Global EXIM & dispatch calculators and PDF generators immediately without an account.",
  },
] as const;

const eximWorkspaceTabs: readonly {
  id: string;
  route: string;
  label: string;
  title: string;
  summary: string;
  highlights: readonly string[];
  screenshot?: string;
  screenshotAlt?: string;
}[] = [
  {
    id: "overview",
    route: "/exim",
    label: "Overview",
    title: "Unified EXIM Job File & Multi-Leg Spine",
    summary:
      "Select any export, import, or cross-trade job once and run Trade Data Mirror lookups, DCSA v3.0 Ocean / IATA ONE Record Air tracking, and multi-leg transitions on one shared shipment record.",
    highlights: [
      "UN/LOCODE port metadata, HS/HTS tariff lookup & ECB FX mirror",
      "First-mile India road legs bridge to 0% TranZfort (ocean/air legs hard-blocked)",
      "4 live EXIM NAN-C AI tools: D&D check, sanctions, HS tariff & watchdogs",
    ],
    screenshot: "/images/exim/exim-overview.webp",
    screenshotAlt: "ZAFTYS TMS International EXIM & Customs overview showing Unified Job File, Free Trade Data Mirror, and Multi-Leg Spine",
  },
  {
    id: "consoles",
    route: "/exim/consoles",
    label: "Consoles (MBL/HBL)",
    title: "Master BL to House BL Consolidation Console",
    summary:
      "Group multiple customer LCL/FCL shipments under one Master Bill of Lading (MBL) or Master Air Waybill (MAWB), tracking per-house weights, volumes, freight terms, and profitability.",
    highlights: [
      "Interactive MBL ↔ HBL and MAWB ↔ HAWB grouping",
      "W/M chargeable weight split across consolidated shippers",
      "Separate house-level billing with consolidated carrier cost allocation",
    ],
    screenshot: "/images/exim/exim-consoles-mbl-hbl.webp",
    screenshotAlt: "ZAFTYS TMS EXIM Consoles MBL to HBL and MAWB to HAWB consolidation screen",
  },
  {
    id: "containers",
    route: "/exim/containers",
    label: "Containers & D&D",
    title: "ISO 6346 Containers, LFD & Demurrage Clocks",
    summary:
      "Validate container numbers mathematically with ISO 6346 check digits, monitor free-time cut-offs, and calculate tiered demurrage, detention, and per-diem exposure before fees accrue.",
    highlights: [
      "ISO 6346 container number check-digit & IATA AWB Mod-7 validation",
      "Free-day slab calculator for demurrage, detention & per-diem",
      "Proactive LFD alerts (-48h / -24h / overdue) routed to Action Inbox",
    ],
    screenshot: "/images/exim/exim-containers-dd.webp",
    screenshotAlt: "ZAFTYS TMS Containers, D&D Clocks, and ISO 6346 Mod-11 Validator screen",
  },
  {
    id: "customs",
    route: "/exim/customs",
    label: "Customs & CHA",
    title: "6-Corridor Customs Checklists & ICEGATE / CHA",
    summary:
      "Track mandatory filings across IN_EXP, IN_IMP, US_IMP, EU_IMP, UK_IMP, and GCC_IMP with dedicated fields for Indian ICEGATE, e-Sanchit IRNs, e-Form 13, VGM weight, AD Code, and LUT ARN.",
    highlights: [
      "Share zero-login CHA upload links for external customs brokers",
      "Separate Pure-Agent statutory duty (0% GST) vs taxable CHA fee (18% GST)",
      "Bill of Entry (BoE) >24h late-fee and SI/VGM cut-off monitoring",
    ],
    screenshot: "/images/exim/exim-customs-cha.webp",
    screenshotAlt: "ZAFTYS TMS Customs, CHA Clearance and CSL Screening 6-corridor workbench screen",
  },
  {
    id: "documents",
    route: "/exim/documents",
    label: "Documents",
    title: "8 Binary EXIM Trade PDFs from One Record",
    summary:
      "Generate crisp, zero-watermark trade PDFs directly from structured job data with Draft to Final workflow and locked Delivery Order release checks.",
    highlights: [
      "HBL Draft & Final, HAWB, Commercial Invoice & Export Packing List",
      "Cargo Arrival Notice, Delivery Order (locked until cleared) & Agent D/C Note",
      "Consistent company branding across domestic LR/Bilty and global trade docs",
    ],
    screenshot: "/images/exim/exim-documents-suite.webp",
    screenshotAlt: "ZAFTYS TMS EXIM Document Suite showing HBL, HAWB, Commercial Invoice, Packing List, and locked Delivery Orders",
  },
  {
    id: "rates",
    route: "/exim/rates",
    label: "Rates & Landed Cost",
    title: "All 11 Incoterms 2020 & Multi-SKU Landed Cost",
    summary:
      "Compare FCL, LCL, and Air freight buy/sell rates, allocate freight and insurance across SKUs, and compute true unit landed cost under EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU, and DDP.",
    highlights: [
      "Exact deterministic math across all 11 Incoterms 2020 cost boundaries",
      "Multi-currency FX conversion with duty percentage per SKU",
      "Zero LLM math: every landed-cost breakdown runs in pure TypeScript",
    ],
    screenshot: "/images/exim/exim-rates-landed-cost.webp",
    screenshotAlt: "ZAFTYS TMS EXIM Rates & Incoterms 2020 Landed Cost calculator and rate sheet screen",
  },
  {
    id: "trade-finance",
    route: "/exim/trade-finance",
    label: "Trade Finance & DGFT",
    title: "EDPMS / IDPMS / LC Clocks & DGFT Incentives",
    summary:
      "Track export and import remittance reconciliation, Letter of Credit expiry clocks, and Indian export incentive schemes directly alongside shipment-level Job P&L.",
    highlights: [
      "RBI EDPMS & IDPMS tracking for export proceeds and import payments",
      "Letter of Credit (LC) document presentation & expiry deadline clocks",
      "RoDTEP, Duty Drawback (DBK), Advance Auth & EPCG benefit ledger",
    ],
    screenshot: "/images/exim/exim-trade-finance-dgft.webp",
    screenshotAlt: "ZAFTYS TMS Trade Finance EDPMS, IDPMS, LC reconciliation, DGFT incentives, and Job P&L screen",
  },
] as const;

const eximSpecsRows = [
  { area: "Container & Air Validation", standard: "ISO 6346 check digit · IATA AWB Mod-7", benefit: "Blocks mistyped container & waybill numbers before carrier filing" },
  { area: "Carrier Tracking Spine", standard: "DCSA v3.0 (Ocean) · IATA ONE Record (Air)", benefit: "Connect your own carrier API keys (BYOC) at $0 markup" },
  { area: "Trade Terms & Costing", standard: "All 11 Incoterms 2020 · W/M Chargeable Weight", benefit: "Exact buyer vs seller cost split & unit landed cost" },
  { area: "Customs Corridors", standard: "IN_EXP · IN_IMP · US_IMP · EU_IMP · UK_IMP · GCC_IMP", benefit: "ICEGATE, e-Sanchit IRN, e-Form 13, VGM & zero-login CHA link" },
  { area: "Trade Finance & Incentives", standard: "EDPMS · IDPMS · LC Clocks · RoDTEP · DBK · EPCG", benefit: "Remittance reconciliation & incentive tracking next to Job P&L" },
  { area: "Region Tax Packs", standard: "IN (GST) · US (Sales Tax) · UK/EU/GCC (VAT) · Global", benefit: "Multi-currency invoicing with zero-rated export & pure-agent lines" },
] as const;

const EximTms = () => {
  const availableGlobalTools = globalToolsCatalog.filter((t) => t.available);
  const [activeTabId, setActiveTabId] = useState<(typeof eximWorkspaceTabs)[number]["id"]>("overview");
  const [tabsPaused, setTabsPaused] = useState(false);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const activeTabIdx = Math.max(0, eximWorkspaceTabs.findIndex((t) => t.id === activeTabId));
  const activeTab = eximWorkspaceTabs[activeTabIdx] ?? eximWorkspaceTabs[0];

  useEffect(() => {
    if (tabsPaused) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      const next = eximWorkspaceTabs[(activeTabIdx + 1) % eximWorkspaceTabs.length];
      setActiveTabId(next.id);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [activeTabIdx, tabsPaused]);

  useEffect(() => {
    const el = tabRefs.current[activeTabId];
    const parent = el?.parentElement;
    if (el && parent && parent.scrollWidth > parent.clientWidth) {
      const targetLeft = el.offsetLeft - parent.clientWidth / 2 + el.clientWidth / 2;
      parent.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [activeTabId]);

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

      <PageHero
        badge="Freight Forwarding & International EXIM Software · Ocean, Air, Rail & Road"
        title="Freight Forwarding & EXIM Logistics Software. $0 Solo Forever."
        description="Manage Ocean FCL/LCL, Air Freight, container demurrage alerts, Commercial Invoice & Packing List PDFs, 3D container loading, and DCSA v3.0 / IATA ONE Record carrier tracking on one unified EXIM TMS."
        imageSrc="/images/corridors/corridor-ports.webp"
        imageAlt="Global EXIM container port terminal with gantry cranes and freight trailers"
      >
        <CTAGroup className="justify-start sm:justify-start">
          <Button asChild size="lg" variant="accent" className="font-semibold">
            <a
              href={`${externalLinks.app}/request-access?plan=exim_solo`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Signup ($0 EXIM Solo) <ArrowRight className="ml-2" size={18} />
            </a>
          </Button>
          <WhatsAppButton
            label="WhatsApp Desk"
            message={WHATSAPP_TMS_FREE_VERIFY_MESSAGE}
            placement="exim-tms-hero"
            intent="tms_exim_verify"
          />
          <Button asChild size="lg" variant="on-dark-outline">
            <Link to={paths.login}>
              Login <ExternalLink className="ml-2" size={16} />
            </Link>
          </Button>
        </CTAGroup>
      </PageHero>

      <div className="border-b border-border bg-white py-3">
        <div className="container mx-auto container-padding flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-navy/80">
          <Link to={paths.pricing} className="inline-flex items-center gap-1 hover:text-primary">
            Compare Full Pricing ($0 / $179 / $649) <ArrowRight size={13} />
          </Link>
          <span aria-hidden="true" className="text-border">·</span>
          <Link to={`${paths.contact}?intent=pov`} className="inline-flex items-center gap-1 hover:text-primary">
            Book NAN-C Schema-Validation PoV <ArrowRight size={13} />
          </Link>
          <span aria-hidden="true" className="text-border">·</span>
          <a
            href={externalLinks.tmsDesktopWin}
            download
            className="inline-flex items-center gap-1 hover:text-primary"
          >
            <Download size={13} /> Download Desktop (Win)
          </a>
          <span aria-hidden="true" className="text-border">·</span>
          <a
            href="/downloads/zaftys-sample-commercial-invoice-packing-list.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-primary"
          >
            <Download size={13} /> Sample Commercial Invoice PDF
          </a>
        </div>
      </div>

      {/* Multimodal EXIM Showcase + Interactive 7-Tab Workspace Explorer */}
      <section className="border-b border-border bg-surface py-12 md:py-16">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              7-Screen EXIM Workspace in ZAFTYS TMS
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
              One Unified Workspace for Ocean, Air, Rail, Customs &amp; Trade Finance
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Go beyond basic shipment tracking: run MBL/HBL consolidation, ISO 6346 container D&amp;D clocks, 6-corridor customs/CHA checklists, 8 trade PDFs, Incoterms 2020 landed cost, and RBI EDPMS/IDPMS + DGFT incentives inside one platform.
            </p>
          </div>

          {/* Interactive 7-Tab Module Explorer (matches EXIM_NAV in ZAFTYS TMS) */}
          <div
            className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm"
            onMouseEnter={() => setTabsPaused(true)}
          >
            <div className="flex items-center justify-between gap-2 border-b border-border bg-slate-50 px-2 py-2">
              <div
                role="tablist"
                aria-label="EXIM workspace modules"
                className="flex flex-1 gap-1 overflow-x-auto"
              >
                {eximWorkspaceTabs.map((tab) => {
                  const selected = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[tab.id] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setTabsPaused(true);
                        setActiveTabId(tab.id);
                      }}
                      className={
                        selected
                          ? "shrink-0 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white shadow-sm"
                          : "shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold text-navy/75 transition-colors hover:bg-white hover:text-navy"
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setTabsPaused((p) => !p)}
                aria-label={tabsPaused ? "Resume EXIM tab rotation" : "Pause EXIM tab rotation"}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-white px-2.5 py-2 text-[11px] font-semibold text-navy/80 hover:border-navy/30 hover:text-navy"
              >
                {tabsPaused ? <Play size={11} /> : <Pause size={11} />}
                <span className="hidden sm:inline">{tabsPaused ? "Resume" : "Auto"}</span>
              </button>
            </div>
            <div className="grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-8">
              <div>
                <p className="font-mono text-xs font-semibold text-primary">
                  app.zaftys.com{activeTab.route}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-navy md:text-2xl">
                  {activeTab.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {activeTab.summary}
                </p>
              </div>
              <ul className="space-y-3 rounded-xl border border-border bg-surface/70 p-5 text-sm text-navy/90">
                {activeTab.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            {activeTab.screenshot ? (
              <div className="border-t border-border bg-slate-50/70 p-4 md:p-6">
                <IntelligenceProductShot
                  src={activeTab.screenshot}
                  alt={activeTab.screenshotAlt ?? activeTab.title}
                  caption={`app.zaftys.com${activeTab.route} · Live screen`}
                />
              </div>
            ) : null}
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border bg-slate-50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Module / Area</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Deterministic Standards</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Operational Benefit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {eximSpecsRows.map((row) => (
                  <tr key={row.area}>
                    <td className="px-5 py-3.5 font-semibold text-navy">{row.area}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-primary">{row.standard}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{row.benefit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            6 Region Packs supported out of the box: India (INR/GST) · United States (USD/Sales Tax) · United Kingdom (GBP/VAT) · European Union (EUR/VAT) · GCC (AED/USD/VAT) · Global (USD/Zero-Rated).
          </p>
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
              Transparent Flat Pricing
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
