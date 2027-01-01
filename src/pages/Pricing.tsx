import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Cpu,
  Download,
  Globe2,
  KeyRound,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AgenticSurfacesBand } from "@/components/AgenticSurfacesBand";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import heroTechnology from "@/assets/hero-technology.webp";
import { breadcrumbSchema, faqSchema, pricingSoftwareSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";
import {
  WHATSAPP_TMS_ENTERPRISE_MESSAGE,
  WHATSAPP_TMS_FREE_VERIFY_MESSAGE,
  WHATSAPP_TMS_TEAM_MESSAGE,
  externalLinks,
} from "@/lib/constants";


type TierDef = {
  id: "solo" | "team" | "enterprise";
  planCode: string;
  badge: string;
  name: string;
  price: string;
  unit: string;
  subtitle: string;
  popular?: boolean;
  quotas: readonly string[];
  features: readonly string[];
  ctaLabel: string;
  whatsappLabel: string;
  whatsappMessage: string;
  secondaryLink: { label: string; to: string };
};

const domesticTiers: readonly TierDef[] = [
  {
    id: "solo",
    planCode: "dom_solo",
    badge: "Free Forever · 1 User",
    name: "Domestic Solo",
    price: "$0",
    unit: "/ month · forever",
    subtitle:
      "Single-user Domestic Road TMS with 100 Cloud AI credits/mo, Free BYOK, and local NAN-C AI on supported PCs.",
    quotas: [
      "1 operational user",
      "3 tracked vehicles",
      "40 trips / month",
      "250 MB cloud storage",
      "100 Cloud AI credits/mo + Local NAN-C (1-PC) + Free BYOK",
    ],
    features: [
      "Offline-First Downloadable Desktop App + Cloud Web Workspace",
      "Local NAN-C AI ($0 per-token cloud API fees on supported 4-16 GB GPU / 24-32 GB GPU hardware)",
      "Core dispatch board, trip lifecycle & zero-login shipper tracking links",
      "A4 & Thermal Print Studio (branded 3-copy LR / Bilty / PDF docs)",
      "1-Push Overflow directly to 0%-commission TranZfort marketplace",
      "Zero per-trip or per-shipment commissions",
    ],
    ctaLabel: "Request Free Solo Access",
    whatsappLabel: "WhatsApp Desk",
    whatsappMessage: WHATSAPP_TMS_FREE_VERIFY_MESSAGE,
    secondaryLink: { label: "See how local NAN-C AI works →", to: paths.nanC },
  },
  {
    id: "team",
    planCode: "dom_team",
    badge: "Growing Road Fleets · 5 Seats",
    name: "Domestic Team",
    price: "$79",
    unit: "/ org / month",
    subtitle:
      "Full Domestic Road TMS with 5 role-based seats, Rate Cards, 3-Way Billing, 1,500 Cloud AI credits, and 14-day Reverse Trial.",
    popular: true,
    quotas: [
      "5 operational seats",
      "25 tracked vehicles",
      "400 trips / month",
      "5 GB cloud storage",
      "1,500 Cloud AI credits/mo + Local NAN-C + Free BYOK",
    ],
    features: [
      "Everything in Domestic Solo, scaled for multi-desk operations",
      "Own vs. Network fleet split, Rate Cards & L1→L2→L3 waterfall tendering",
      "3-Way Freight Audit & Commercial Billing (GST / TDS / VAT + party ledgers)",
      "Live GPS + digital ePOD + Shipper Visibility Portal",
      "1,500 monthly Cloud AI credits + Bring Your Own Key ($0 markup)",
      "Optional SME LAN Node add-on (+$49/mo) for shared office NAN-C",
    ],
    ctaLabel: "Start 14-Day Team Trial",
    whatsappLabel: "WhatsApp Desk",
    whatsappMessage: WHATSAPP_TMS_TEAM_MESSAGE,
    secondaryLink: { label: "Explore full ZAFTYS TMS capabilities →", to: paths.technology.tms },
  },
  {
    id: "enterprise",
    planCode: "dom_ent",
    badge: "Multi-Branch & 3PLs · Starts at 25 Seats",
    name: "Domestic Enterprise",
    price: "$399",
    unit: "/ month (from)",
    subtitle:
      "High-volume fleets, 3PLs, and industrial shippers needing Dock & Yard (YMS), ERP connectors, and Included Enterprise Node.",
    quotas: [
      "25 users (custom scaling)",
      "150 tracked vehicles",
      "2,500 trips / month",
      "25 GB cloud storage",
      "Dedicated Cloud AI pool + Included Enterprise Node + Free BYOK",
    ],
    features: [
      "Everything in Domestic Team across unlimited branches & plants",
      "Dock Scheduling & Yard Management (YMS) with QR gate-pass & dwell timers",
      "Multi-branch ledgers & TallyPrime XML / ERP connectors",
      "Policy-bounded NAN-C Co-Workers with dual sign-off & < 1s Kill-Switch",
      "Dedicated onboarding, custom SLA & immutable compliance audit logs",
    ],
    ctaLabel: "Scope Enterprise & PoV",
    whatsappLabel: "WhatsApp Enterprise",
    whatsappMessage: WHATSAPP_TMS_ENTERPRISE_MESSAGE,
    secondaryLink: { label: "Explore ERP & Logistics APIs →", to: paths.technology.apis },
  },
];

const internationalTiers: readonly TierDef[] = [
  {
    id: "solo",
    planCode: "exim_solo",
    badge: "Free Forever · 1 User · EXIM + Road",
    name: "International Solo",
    price: "$0",
    unit: "/ month · forever",
    subtitle:
      "Free single-user International EXIM TMS with 3D Container Loading, EXIM PDFs, Free Trade Data Mirror, and 100 Cloud AI credits.",
    quotas: [
      "1 operational user",
      "2 tracked vehicles",
      "15 EXIM shipments / month",
      "250 MB cloud storage",
      "100 Cloud AI credits/mo + Local NAN-C (1-PC) + Free BYOK",
    ],
    features: [
      "Includes Domestic first- and last-mile road operations on one spine",
      "Local NAN-C AI ($0 per-token cloud API fees on supported 4-16 GB GPU / 24-32 GB GPU hardware)",
      "Offline Desktop App + Native 3D Container & Pallet Load Optimizer",
      "EXIM PDF Trade Docs (Commercial Invoice, Packing List, CoO templates)",
      "Free Trade Data Mirror (USITC HTS, UK/EU TARIC, CSL Sanctions, FX)",
      "Email & document parsing via local NAN-C AI with human review",
    ],
    ctaLabel: "Request Free EXIM Solo",
    whatsappLabel: "WhatsApp Desk",
    whatsappMessage: WHATSAPP_TMS_FREE_VERIFY_MESSAGE,
    secondaryLink: { label: "Try 24 Free Browser EXIM & Dispatch Tools →", to: paths.freeTools },
  },
  {
    id: "team",
    planCode: "exim_team",
    badge: "EXIM Shippers & Forwarders · 5 Seats",
    name: "International Team",
    price: "$179",
    unit: "/ org / month",
    subtitle:
      "Multimodal Ocean, Air, Rail + Domestic TMS with Multi-Leg Graph, BYOC Carrier APIs, Demurrage Clocks & 3,000 Cloud AI credits.",
    popular: true,
    quotas: [
      "5 operational seats",
      "25 tracked vehicles",
      "400 shipments / mo (Dom + EXIM)",
      "10 GB cloud storage",
      "3,000 Cloud AI credits/mo + Local NAN-C + Free BYOK",
    ],
    features: [
      "Everything in Domestic Team + International Solo included",
      "Parent Shipment → Multi-Leg Execution Graph (Ocean, Air, Rail + Road)",
      "BYOC Carrier APIs (DCSA v3.0 Ocean & IATA ONE Record Air), $0 aggregator tax",
      "Automated Email / PDF / WhatsApp-to-DCSA ingestion & Demurrage Free-Day Clocks",
      "Multi-currency Landed Cost accounting, BAF/CAF audit & Incoterms 2020 splits",
      "3,000 monthly Cloud AI credits + Bring Your Own Key ($0 markup)",
    ],
    ctaLabel: "Start 14-Day EXIM Trial",
    whatsappLabel: "WhatsApp Desk",
    whatsappMessage: WHATSAPP_TMS_TEAM_MESSAGE,
    secondaryLink: { label: "Explore Multimodal EXIM TMS →", to: paths.eximTms },
  },
  {
    id: "enterprise",
    planCode: "exim_ent",
    badge: "Global 3PLs & Enterprises · Starts at 25 Seats",
    name: "International Enterprise",
    price: "$649",
    unit: "/ month (from)",
    subtitle:
      "Global multimodal control tower with Included Enterprise NAN-C Node, ERP connectors & External MCP Server.",
    quotas: [
      "25 users (custom scaling)",
      "150 tracked vehicles",
      "2,000 shipments / mo (Dom + EXIM)",
      "50 GB cloud storage",
      "Dedicated Cloud AI pool + Included Enterprise Node + Free BYOK",
    ],
    features: [
      "Everything in International Team scaled for global multi-entity ops",
      "NAN-C Co-Workers (@ops, @finance, @cx, @tower) with human Confirm Cards",
      "Active Yard & Port Slot Management + empty-container return tracking",
      "TallyPrime XML + planned ERP/WMS EDI connectors (SAP, Oracle, NetSuite)",
      "External ZAFTYS MCP Server + Dedicated DB / On-Prem NAN-C deployment",
    ],
    ctaLabel: "Scope Enterprise & PoV",
    whatsappLabel: "WhatsApp Enterprise",
    whatsappMessage: WHATSAPP_TMS_ENTERPRISE_MESSAGE,
    secondaryLink: { label: "Explore Logistics APIs & Connectors →", to: paths.technology.apis },
  },
];

const pricingFaqs = [
  {
    question: "How do I request access to ZAFTYS TMS? Why is there a quick review?",
    answer:
      "Click Request Access on any plan to open app.zaftys.com/request-access directly. Workspace requests are reviewed within 1 business day to prevent spam accounts and protect carrier/shipper data. Verified Indian TranZfort Suppliers can sign in immediately at app.zaftys.com.",
  },
  {
    question: "What is included in the $0 Free Forever Solo plans (Domestic & International)?",
    answer:
      "Domestic Solo ($0/mo) includes 1 user, 3 tracked vehicles, 40 trips/month, 250 MB cloud storage, 100 Cloud AI credits/month, Free BYOK, and local NAN-C AI (1-PC). International Solo ($0/mo) includes 1 user, 2 tracked vehicles, 15 EXIM shipments/month, 250 MB cloud storage, 3D Container/Pallet Loader, EXIM PDF trade docs, Free Trade Data Mirror, 100 Cloud AI credits/month, and local NAN-C AI.",
  },
  {
    question: "Do hybrid shippers (Domestic + International EXIM) need two subscriptions?",
    answer:
      "No. Every International TMS tier ($0 Solo, $179/mo Team, and $649/mo Enterprise) includes full Domestic first-mile and last-mile road operations on the exact same Parent Shipment → Multi-Leg Execution Graph.",
  },
  {
    question: "What happens if we hit our monthly trip, shipment, or vehicle quota?",
    answer:
      "We only cap active live-GPS tracked vehicles; passive vehicle directories are unlimited. All monthly trip/shipment quotas include a soft cap with a 10% grace buffer and proactive alerts at 80% and 100%, so dispatch is never blocked mid-shift.",
  },
  {
    question: "How do Local NAN-C AI, Managed Cloud AI Credits, and BYOK work?",
    answer:
      "Running NAN-C locally gives your team full data sovereignty with $0 per-token cloud API fees on supported 4-16 GB GPU (Core) or 24-32 GB GPU (Max) hardware (customers supply PC/server hardware, power, IT upkeep, and applicable SME +$49/mo LAN Node or Enterprise node licenses). All tiers also include monthly Cloud AI credits (100 to 3,000/mo) and Free BYOK at $0 markup.",
  },
  {
    question: "How are TranZfort and ZAFTYS TMS connected?",
    answer:
      "TranZfort and ZAFTYS TMS are separate systems connected by 1-push overflow load publishing. TranZfort stays free ($0, 0% commission) for up to 20 loads/day, and verified Indian TranZfort Suppliers can sign in at app.zaftys.com.",
  },
  {
    question: "How are Indian customers billed? Do I get a GST invoice?",
    answer:
      "Plan rates are published in USD per month so Domestic and International tiers stay consistent. For Indian businesses, applicable GST, invoicing currency, and accepted payment methods are confirmed during workspace onboarding before any charge is issued.",
  },
] as const;

export default function Pricing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTrack = searchParams.get("track");
  const [selectedTrack, setSelectedTrack] = useState<"domestic" | "international">(
    requestedTrack === "international" ? "international" : "domestic",
  );

  useEffect(() => {
    trackEvent("pricing_plan_view", { page: paths.pricing, track: selectedTrack });
    if (requestedTrack === "international") {
      setSelectedTrack("international");
    }
  }, [requestedTrack, selectedTrack]);

  function switchTrack(next: "domestic" | "international") {
    setSelectedTrack(next);
    setSearchParams(next === "international" ? { track: "international" } : {}, { replace: true });
  }

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={pageSeo.pricing.title}
        description={pageSeo.pricing.description}
        canonical={paths.pricing}
        image="/images/og/pricing.png"
        schema={[
          pricingSoftwareSchema,
          faqSchema(pricingFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: paths.pricing },
          ]),
        ]}
      />

      <PageHero
        badge="Domestic Road & EXIM · $0 Solo Forever · 0% Commission"
        title="Free Domestic & International AI TMS. Flat Monthly Pricing."
        description="Start free forever on Domestic Road or International EXIM Solo ($0/mo) with unlimited local NAN-C AI. Scale to 5-seat Team plans with Cloud AI, BYOK & BYOC from $79/mo (Domestic) or $179/mo (International)."
        imageSrc={heroTechnology}
        imageAlt="ZAFTYS TMS and NAN-C AI logistics software pricing"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant={selectedTrack === "domestic" ? "accent" : "on-dark-outline"}
            size="lg"
            className="font-semibold"
            onClick={() => switchTrack("domestic")}
          >
            <Truck className="mr-2" size={16} /> Domestic Road ($0 / $79)
          </Button>
          <Button
            type="button"
            variant={selectedTrack === "international" ? "accent" : "on-dark-outline"}
            size="lg"
            className="font-semibold"
            onClick={() => switchTrack("international")}
          >
            <Globe2 className="mr-2" size={16} /> International EXIM ($0 / $179)
          </Button>
          <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
            <a
              href={externalLinks.tmsDesktopWin}
              download
              onClick={() => trackEvent("cta_desktop_download", { placement: "pricing-hero", os: "windows" })}
            >
              <Download className="mr-2" size={16} /> Windows (.exe)
            </a>
          </Button>
        </div>
      </PageHero>

      <div className="border-b border-border bg-white py-3">
        <div className="container mx-auto container-padding max-w-6xl">
          <p className="text-xs text-muted-foreground">
            All plans are billed monthly in USD with 0% per-trip commission. Click any plan to request access directly at{" "}
            <span className="font-semibold text-navy">app.zaftys.com/request-access</span> (company &amp; phone/GST check completed within 1 business day to keep the network spam-free).
          </p>
        </div>
      </div>

      {/* 3-Tier Plan Cards (Focused Track Switcher) */}
      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8 flex justify-center">
            <div className="inline-flex rounded-xl border border-border bg-white p-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => switchTrack("domestic")}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                  selectedTrack === "domestic"
                    ? "bg-accent text-white shadow-sm"
                    : "text-navy/75 hover:text-navy"
                }`}
              >
                Track 1 · Domestic Road ($0 / $79 / $399)
              </button>
              <button
                type="button"
                onClick={() => switchTrack("international")}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                  selectedTrack === "international"
                    ? "bg-accent text-white shadow-sm"
                    : "text-navy/75 hover:text-navy"
                }`}
              >
                Track 2 · International EXIM ($0 / $179 / $649)
              </button>
            </div>
          </div>

          {(() => {
          const track = selectedTrack;
          const activeTiers = track === "domestic" ? domesticTiers : internationalTiers;
          return (
          <div key={track} id={`${track}-pricing`} className="mb-14 scroll-mt-24">
          <div className="mb-10 text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-gradient-to-r from-transparent to-accent/75 sm:w-10"
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent sm:text-xs">
                {track === "domestic"
                  ? "Track 1 · Domestic Road FTL, PTL & Fleet TMS"
                  : "Track 2 · International Multimodal EXIM (Ocean, Air, Rail + Domestic Legs)"}
              </p>
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-gradient-to-l from-transparent to-accent/75 sm:w-10"
              />
            </div>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              {track === "domestic"
                ? "Domestic TMS Plans: Start at $0/mo Forever"
                : "International EXIM TMS Plans: Start at $0/mo Forever"}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
              0% per-trip and per-shipment commission across all tiers. Soft monthly quotas with a 10% grace buffer so dispatch never stops mid-shift.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {activeTiers.map((tier) => (
              <Card
                key={`${track}-${tier.id}`}
                className={`relative flex h-full flex-col bg-white ${
                  tier.popular
                    ? "border-2 border-primary shadow-lg"
                    : tier.id === "solo"
                      ? "border-2 border-navy/20 shadow-sm"
                      : "border-2 border-border shadow-sm"
                }`}
              >
                {tier.popular ? (
                  <div className="absolute -top-3.5 right-6 rounded-full bg-[image:var(--gradient-navy-orange)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                    14-Day Reverse Trial · 5 Seats
                  </div>
                ) : null}

                <CardHeader className="pb-4">
                  <Badge
                    className={`mb-2 w-fit ${
                      tier.id === "solo"
                        ? "bg-navy text-white hover:bg-navy"
                        : tier.popular
                          ? "bg-primary text-white"
                          : "bg-secondary text-white"
                    }`}
                  >
                    {tier.badge}
                  </Badge>
                  <CardTitle className="font-heading text-2xl text-navy">{tier.name}</CardTitle>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-heading text-4xl font-bold text-navy">{tier.price}</span>
                    <span className="text-sm text-muted-foreground">{tier.unit}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground lg:min-h-[5.5rem]">{tier.subtitle}</p>

                  {/* Monthly Quotas Box */}
                  <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 lg:min-h-[10.5rem]">
                    <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-navy">
                      Included Monthly Quotas
                    </p>
                    <ul className="space-y-1 text-xs text-navy/85">
                      {tier.quotas.map((q) => (
                        <li key={q} className="flex items-start gap-1.5">
                          <Cpu size={12} className="mt-0.5 shrink-0 text-primary" />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-6">
                  <ul className="flex-1 space-y-2.5 text-sm text-navy/90">
                    {tier.features.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          size={16}
                          className={`mt-0.5 shrink-0 ${
                            tier.id === "solo" ? "text-accent" : "text-primary"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col gap-2.5 pt-2">
                    {tier.id === "enterprise" ? (
                      <Button asChild variant="accent" size="lg" className="w-full font-semibold">
                        <Link to={`${paths.contact}?intent=pov&plan=${tier.planCode}`}>
                          {tier.ctaLabel} <ArrowRight size={16} className="ml-2" />
                        </Link>
                      </Button>
                    ) : (
                      <Button asChild variant="accent" size="lg" className="w-full font-semibold">
                        <a
                          href={`${externalLinks.app}/request-access?plan=${tier.planCode}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <KeyRound size={16} className="mr-2" /> {tier.ctaLabel}
                        </a>
                      </Button>
                    )}
                    <WhatsAppButton
                      label={tier.whatsappLabel}
                      message={tier.whatsappMessage}
                      placement={`pricing_${track}_${tier.id}_wa`}
                      intent={`tms_${track}_${tier.id}`}
                      className="w-full font-semibold"
                    />
                    <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                      {tier.id === "enterprise"
                        ? "Custom onboarding, local NAN-C PoV & SLA scoping."
                        : "Reviewed within 1 business day at app.zaftys.com."}
                    </p>
                    <Link
                      to={tier.secondaryLink.to}
                      className="text-center text-xs font-semibold text-primary hover:underline"
                    >
                      {tier.secondaryLink.label}
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          </div>
          );
          })()}

          {/* Dedicated TranZfort Always-Free Banner */}
          <Card className="mt-10 border-2 border-navy/15 bg-white shadow-sm">
            <CardContent className="p-6 md:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">TranZfort Load &amp; Truck Network</Badge>
                    <Badge className="bg-navy text-white hover:bg-navy">
                      $0 · Always Free · 0% Commission
                    </Badge>
                  </div>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-navy">
                    TranZfort Network: Always Free Liquidity for Shippers &amp; Truckers
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Post up to 20 loads/day free with 2 to 30-day validity, zero brokerage commissions, and live One-Push Overflow directly from ZAFTYS TMS.
                  </p>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-5 lg:border-l lg:border-border lg:pl-8">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-4xl font-bold text-navy">$0</span>
                    <span className="text-sm font-medium text-muted-foreground">/ Always Free Forever</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Ready to download on Google Play. Verify as a Supplier on TranZfort and sign in to app.zaftys.com with the exact same credentials.
                  </p>
                  <TranZfortAppCta
                    label="Download TranZfort on Google Play"
                    placement="pricing_card"
                    variant="accent"
                    className="mt-1 w-full font-semibold"
                    showArrow
                  />
                  <Link
                    to={paths.network.tranzfort}
                    className="text-center text-xs font-semibold text-primary hover:underline"
                  >
                    Learn how TranZfort works →
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Unified USD Add-Ons */}
      <section id="addons" className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Unified Modular Add-Ons (Domestic &amp; International)
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
              Scale seats, live GPS vehicle blocks, shipment volume, or cloud AI credits only when you need them. Passive vehicle directories stay unlimited.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border border-border">
              <CardHeader>
                <Users className="mb-2 text-primary" size={24} />
                <CardTitle className="text-lg text-navy">Team &amp; Fleet Scale</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between border-b pb-2">
                  <span>Extra Seat (Domestic)</span>
                  <strong className="text-navy">$15 / user / mo</strong>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>Extra Seat (International)</span>
                  <strong className="text-navy">$19 / user / mo</strong>
                </div>
                <div className="flex justify-between">
                  <span>Fleet Pack (+25 live GPS vehicles)</span>
                  <strong className="text-navy">$25 / mo</strong>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border">
              <CardHeader>
                <Sparkles className="mb-2 text-primary" size={24} />
                <CardTitle className="text-lg text-navy">Volume &amp; Cloud AI Packs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between border-b pb-2">
                  <span>Volume Pack (+500 Dom OR +250 EXIM)</span>
                  <strong className="text-navy">$35 / mo</strong>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>Extra Cloud Storage (+10 GB)</span>
                  <strong className="text-navy">$5 / mo</strong>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>Cloud AI Pack (+3,000 managed AI/OCR credits)</span>
                  <strong className="text-navy">$25 / mo</strong>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>NAN-C SME LAN Node (Team add-on)</span>
                  <strong className="text-navy">+$49 / mo</strong>
                </div>
                <div className="flex justify-between">
                  <span>Local NAN-C (1-PC) &amp; BYOK ($0 markup)</span>
                  <strong className="text-accent">$0 extra</strong>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border">
              <CardHeader>
                <Globe2 className="mb-2 text-primary" size={24} />
                <CardTitle className="text-lg text-navy">Global Pay-As-You-Go Wallet</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between border-b pb-2">
                  <span>Fallback Container Tracking (non-BYOC)</span>
                  <strong className="text-navy">$1.50 / container</strong>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>Certified US / EU Customs EDI Filing</span>
                  <strong className="text-navy">$2.50 / filing</strong>
                </div>
                <div className="flex justify-between">
                  <span>BYOC Carrier Keys (DCSA 3.0 / ONE Record)</span>
                  <strong className="text-accent">$0 markup</strong>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10 flex items-start gap-4 rounded-xl border border-accent/30 border-l-4 border-l-accent bg-white p-6 shadow-sm">
            <ShieldCheck className="mt-0.5 shrink-0 text-accent" size={24} />
            <div>
              <h3 className="font-heading text-base font-bold text-navy">
                Soft-Cap Grace Buffer &amp; Zero-Commission Guarantee
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-navy/80">
                Only active live-GPS vehicles count toward fleet caps; passive vehicle directories are unlimited. All monthly trip/shipment quotas include a 10% grace buffer with proactive alerts at 80% and 100%, so operations never stop mid-dispatch. Running NAN-C locally keeps rate cards and documents inside your boundary with $0 per-token cloud API fees on supported 4-16 GB / 24-32 GB GPU hardware.
              </p>
            </div>
          </div>

          {/* Enterprise NAN-C Core On-Premise Licensing + PoV */}
          <div className="mt-10 grid items-center gap-8 rounded-2xl bg-navy p-8 text-white lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-gradient-to-r from-transparent to-accent/75 sm:w-10"
                />
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent sm:text-xs">
                  Enterprise · Air-Gapped On-Premise
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-gradient-to-l from-transparent to-accent/75 sm:w-10"
                />
              </div>
              <h3 className="font-heading text-2xl font-bold md:text-3xl">
                NAN-C Core On-Premise Node License &amp; Schema-Validation PoV
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Built for 3PLs, forwarders, and enterprises requiring zero outbound cloud API traffic. Annual site/node licensing replaces volatile per-token bills, paired with a one-time onboarding fee and a Continuous Constraint-Tuning SLA (hot-swappable schema updates with 100% regression gate and instant rollback).
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="accent" size="lg">
                  <Link to={`${paths.contact}?intent=pov`}>Book a Schema-Validation PoV</Link>
                </Button>
                <Button asChild variant="on-dark-outline" size="lg">
                  <Link to={paths.nanC}>Explore 3-Tier NAN-C</Link>
                </Button>
              </div>
              <p className="mt-4 text-xs text-slate-300">
                TranZfort stays always free ($0, 0.00% DB-locked commission) for 20 loads/day and free commercial driver hiring.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/15 bg-black/20">
              <img
                src="/images/tms/2026-command-center.webp"
                alt="ZAFTYS TMS Command Center running with flat-fee tiers and local NAN-C AI"
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <AgenticSurfacesBand />

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-3xl">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-navy md:text-3xl">
            Pricing, Quotas &amp; Activation FAQ
          </h2>
          <div className="space-y-4">
            {pricingFaqs.map((faq) => (
              <details
                key={faq.question}
                onToggle={(e) => {
                  if ((e.currentTarget as HTMLDetailsElement).open) {
                    trackEvent("pricing_faq_expand", { intent: faq.question.slice(0, 40) });
                  }
                }}
                className="rounded-xl border border-border bg-white p-5"
              >
                <summary className="cursor-pointer font-heading text-sm font-bold text-navy">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-navy/80">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
