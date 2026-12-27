import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Check,
  Cpu,
  Download,
  Globe2,
  Mail,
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
  COMPANY_EMAIL,
  WHATSAPP_TMS_ENTERPRISE_MESSAGE,
  WHATSAPP_TMS_FREE_VERIFY_MESSAGE,
  WHATSAPP_TMS_TEAM_MESSAGE,
  mailtoCompany,
  externalLinks,
} from "@/lib/constants";


type TierDef = {
  id: "solo" | "team" | "enterprise";
  badge: string;
  name: string;
  price: string;
  unit: string;
  subtitle: string;
  popular?: boolean;
  quotas: readonly string[];
  features: readonly string[];
  whatsappLabel: string;
  whatsappMessage: string;
  emailSubject: string;
  emailBody: string;
  secondaryLink: { label: string; to: string };
};

const domesticTiers: readonly TierDef[] = [
  {
    id: "solo",
    badge: "Free Forever · 1 User",
    name: "Domestic Solo",
    price: "$0",
    unit: "/ month · forever",
    subtitle:
      "Full single-user Domestic Road TMS with unlimited free local running NAN-C AI on your own PC or phone.",
    quotas: [
      "1 operational user",
      "3 tracked vehicles",
      "40 trips / month",
      "500 MB storage",
      "0 cloud AI (Unlimited Local NAN-C only · No BYOK)",
    ],
    features: [
      "Offline-First Downloadable Desktop App + Cloud Web Workspace",
      "Unlimited free local running NAN-C AI (on-device LLM, $0 token burn)",
      "Core dispatch board, trip lifecycle & public shipment tracking links",
      "A4 & Thermal Print Studio (branded 3-copy LR / Bilty / PDF docs)",
      "Live One-Push Overflow directly to 0%-commission TranZfort marketplace",
      "Zero per-trip or per-shipment commissions",
    ],
    whatsappLabel: "WhatsApp to Verify Solo ($0)",
    whatsappMessage: WHATSAPP_TMS_FREE_VERIFY_MESSAGE,
    emailSubject: "Verify & Activate ZAFTYS Domestic TMS Solo ($0/mo)",
    emailBody:
      "Hi ZAFTYS Team,\n\nPlease verify and activate my Free Domestic TMS Solo ($0/mo) account.\n\nName:\nCompany:\nCity / Country:\nWork Email:\n",
    secondaryLink: { label: "See how local NAN-C AI works →", to: paths.nanC },
  },
  {
    id: "team",
    badge: "Growing Road Fleets · 5 Seats",
    name: "Domestic Team",
    price: "$79",
    unit: "/ org / month",
    subtitle:
      "Full Domestic Road TMS with 5 role-based seats, Rate Cards, 3-Way Billing, Managed Cloud AI, and BYOK.",
    popular: true,
    quotas: [
      "5 operational seats",
      "25 tracked vehicles",
      "400 trips / month",
      "15 GB storage",
      "1,000 cloud AI credits/mo + Unlimited Local NAN-C & BYOK",
    ],
    features: [
      "Everything in Domestic Solo, scaled for multi-desk operations",
      "Own vs. Network fleet split, Rate Cards & L1→L2→L3 waterfall tendering",
      "3-Way Freight Audit & Commercial Billing (GST / TDS / VAT + party ledgers)",
      "Live GPS + digital ePOD + Shipper Visibility Portal",
      "1,000 monthly managed cloud AI credits + Bring Your Own Key (BYOK)",
      "Cloud SaaS + Downloadable Desktop App + Mobile Companion",
    ],
    whatsappLabel: "WhatsApp for Domestic Team ($79)",
    whatsappMessage: WHATSAPP_TMS_TEAM_MESSAGE,
    emailSubject: "Activate ZAFTYS Domestic TMS Team ($79/mo · 5 Seats)",
    emailBody:
      "Hi ZAFTYS Team,\n\nI want to verify and activate ZAFTYS Domestic TMS Team ($79/mo · 5 seats).\n\nName:\nCompany:\nCity / Country:\nFleet size / Monthly trips:\n",
    secondaryLink: { label: "Explore full ZAFTYS TMS capabilities →", to: paths.technology.tms },
  },
  {
    id: "enterprise",
    badge: "Multi-Branch & 3PLs · Starts at 25 Seats",
    name: "Domestic Enterprise",
    price: "$399",
    unit: "/ month (from)",
    subtitle:
      "High-volume fleets, 3PLs, and industrial shippers needing Dock & Yard (YMS), ERP connectors, and Autonomous NAN-C.",
    quotas: [
      "25 users (custom scaling)",
      "150 tracked vehicles",
      "2,500 trips / month",
      "150 GB storage",
      "5,000 cloud AI credits/mo + Unlimited Local NAN-C & BYOK",
    ],
    features: [
      "Everything in Domestic Team across unlimited branches & plants",
      "Dock Scheduling & Yard Management (YMS) with QR gate-pass & dwell timers",
      "Multi-branch ledgers & ERP connectors (Tally, SAP, Zoho, Odoo)",
      "Policy-bounded Autonomous NAN-C Agents with dual sign-off guardrails",
      "Dedicated onboarding, custom SLA & immutable compliance audit logs",
    ],
    whatsappLabel: "WhatsApp Enterprise ($399/mo)",
    whatsappMessage: WHATSAPP_TMS_ENTERPRISE_MESSAGE,
    emailSubject: "ZAFTYS Domestic TMS Enterprise (From $399/mo)",
    emailBody:
      "Hi ZAFTYS Team,\n\nI want to activate or scope ZAFTYS Domestic TMS Enterprise ($399/mo or custom).\n\nName:\nCompany:\nBranches / Fleet size:\nRequired ERP / API integrations:\n",
    secondaryLink: { label: "Explore ERP & Logistics APIs →", to: paths.technology.apis },
  },
];

const internationalTiers: readonly TierDef[] = [
  {
    id: "solo",
    badge: "Free Forever · 1 User · EXIM + Road",
    name: "International Solo",
    price: "$0",
    unit: "/ month · forever",
    subtitle:
      "Free single-user International EXIM TMS with 3D Container Loading, EXIM PDFs, Free Trade Data Mirror, and Local NAN-C AI.",
    quotas: [
      "1 operational user",
      "2 tracked vehicles",
      "15 EXIM shipments / month",
      "500 MB storage",
      "0 cloud AI (Unlimited Local NAN-C only · No BYOK)",
    ],
    features: [
      "Includes Domestic first- and last-mile road operations on one spine",
      "Unlimited free local running NAN-C AI (on-device LLM, $0 token burn)",
      "Offline Desktop App + Native 3D Container & Pallet Load Optimizer",
      "EXIM PDF Trade Docs (Commercial Invoice, Packing List, CoO templates)",
      "Free Trade Data Mirror (USITC HTS, UK/EU TARIC, CSL Sanctions, FX)",
      "Passive email & document parsing via local NAN-C AI",
    ],
    whatsappLabel: "WhatsApp to Verify EXIM Solo ($0)",
    whatsappMessage: WHATSAPP_TMS_FREE_VERIFY_MESSAGE,
    emailSubject: "Verify & Activate ZAFTYS International EXIM TMS Solo ($0/mo)",
    emailBody:
      "Hi ZAFTYS Team,\n\nPlease verify and activate my Free International EXIM TMS Solo ($0/mo) account.\n\nName:\nCompany:\nCountry / City:\nPrimary lanes (Ocean / Air / Rail):\nWork Email:\n",
    secondaryLink: { label: "Try 16 Free Browser EXIM & Dispatch Tools →", to: paths.freeTools },
  },
  {
    id: "team",
    badge: "EXIM Shippers & Forwarders · 5 Seats",
    name: "International Team",
    price: "$179",
    unit: "/ org / month",
    subtitle:
      "Multimodal Ocean, Air, Rail + Domestic TMS with Multi-Leg Graph, BYOC Carrier APIs, Demurrage Clocks & BYOK.",
    popular: true,
    quotas: [
      "5 operational seats",
      "25 tracked vehicles",
      "400 shipments / mo (Dom + EXIM)",
      "40 GB storage",
      "2,500 cloud AI credits/mo + Unlimited Local NAN-C & BYOK",
    ],
    features: [
      "Everything in Domestic Team + International Solo included",
      "Parent Shipment → Multi-Leg Execution Graph (Ocean, Air, Rail + Road)",
      "BYOC Carrier APIs (DCSA v3.0 Ocean & IATA ONE Record Air), $0 aggregator tax",
      "Automated Email / PDF / WhatsApp-to-DCSA ingestion & Demurrage Free-Day Clocks",
      "Multi-currency Landed Cost accounting, BAF/CAF audit & Incoterms 2020 splits",
      "2,500 monthly managed cloud AI credits + Bring Your Own Key (BYOK)",
    ],
    whatsappLabel: "WhatsApp for EXIM Team ($179)",
    whatsappMessage: WHATSAPP_TMS_TEAM_MESSAGE,
    emailSubject: "Activate ZAFTYS International EXIM TMS Team ($179/mo · 5 Seats)",
    emailBody:
      "Hi ZAFTYS Team,\n\nI want to verify and activate ZAFTYS International EXIM TMS Team ($179/mo · 5 seats).\n\nName:\nCompany:\nCountry / City:\nMonthly EXIM + Domestic shipments:\n",
    secondaryLink: { label: "Explore Multimodal EXIM TMS →", to: paths.technology.tms },
  },
  {
    id: "enterprise",
    badge: "Global 3PLs & Enterprises · Starts at 25 Seats",
    name: "International Enterprise",
    price: "$649",
    unit: "/ month (from)",
    subtitle:
      "Global multimodal control tower with Autonomous NAN-C AgentFleet, SAP/Oracle/NetSuite connectors & External MCP Server.",
    quotas: [
      "25 users (custom scaling)",
      "150 tracked vehicles",
      "2,000 shipments / mo (Dom + EXIM)",
      "200 GB storage",
      "10,000 cloud AI credits/mo + Unlimited Local NAN-C & BYOK",
    ],
    features: [
      "Everything in International Team scaled for global multi-entity ops",
      "Autonomous NAN-C AgentFleet (re-tendering, demurrage alerts, bill healing)",
      "Active Yard & Port Slot Management + empty-container return tracking",
      "SAP S/4HANA, Oracle, NetSuite, Odoo & WMS/OMS connectors",
      "External ZAFTYS MCP Server + Dedicated DB / On-Prem NAN-C deployment",
    ],
    whatsappLabel: "WhatsApp EXIM Enterprise ($649)",
    whatsappMessage: WHATSAPP_TMS_ENTERPRISE_MESSAGE,
    emailSubject: "ZAFTYS International EXIM Enterprise (From $649/mo)",
    emailBody:
      "Hi ZAFTYS Team,\n\nI want to activate or scope ZAFTYS International EXIM Enterprise ($649/mo or custom).\n\nName:\nCompany:\nCountries / Branches:\nRequired ERP / Customs / API integrations:\n",
    secondaryLink: { label: "Explore Logistics APIs & MCP →", to: paths.technology.apis },
  },
];

const pricingFaqs = [
  {
    question: "How do I activate my ZAFTYS TMS account? Is signup available?",
    answer:
      "Signup is available for both Domestic and International EXIM tracks, and every account is approved after quick verification to keep the platform clean and secure. Contact ZAFTYS via Email (info@zaftys.com) or WhatsApp with your company details for fast activation. India domestic operators can also verify as a Supplier on the TranZfort app (Google Play) and sign in directly to app.zaftys.com with the exact same credentials.",
  },
  {
    question: "What is included in the $0 Free Forever Solo plans (Domestic & International)?",
    answer:
      "Domestic Solo ($0/mo) includes 1 user, 3 tracked vehicles, 40 trips/month, 500 MB storage, offline Desktop App, Print Studio, and unlimited free local running NAN-C AI. International Solo ($0/mo) includes 1 user, 2 tracked vehicles, 15 EXIM shipments/month, 500 MB storage, 3D Container/Pallet Loader, EXIM PDF trade docs, Free Trade Data Mirror, and unlimited free local running NAN-C AI. Solo plans include local NAN-C AI only (no BYOK or cloud AI credits).",
  },
  {
    question: "Do hybrid shippers (Domestic + International EXIM) need two subscriptions?",
    answer:
      "No. Every International TMS tier ($0 Solo, $179/mo Team, and $649/mo Enterprise) includes full Domestic first-mile and last-mile road operations on the exact same Parent Shipment → Multi-Leg Execution Graph.",
  },
  {
    question: "What happens if we hit our monthly trip, shipment, or vehicle quota?",
    answer:
      "We only cap active live-GPS tracked vehicles, your passive vehicle directory is unlimited. All monthly trip/shipment quotas include a soft cap with a 10% grace buffer and proactive NAN-C alerts at 80% and 100%, so dispatch is never blocked mid-shift. Simply add a Volume Pack ($35/mo) or upgrade on the next billing cycle.",
  },
  {
    question: "How do Local NAN-C AI, Managed Cloud AI Credits, and BYOK work?",
    answer:
      "Local NAN-C AI runs on your own PC or phone (target 4–32 GB RAM, depending on model variant and device) with $0 token burn on every plan, including $0 Solo. Team ($79 / $179/mo) and Enterprise ($399 / $649/mo) unlock monthly Managed Cloud AI credits (1,000 to 10,000/mo) for heavy multimodal OCR and complex re-planning, plus Bring Your Own Key (BYOK) so you can plug in your own AI provider keys with zero markup. Optional Cloud AI Packs (+3,000 credits) are $25/mo.",
  },
  {
    question: "What is BYOC (Bring Your Own Carrier Credentials) on International TMS?",
    answer:
      "Instead of charging punitive per-container aggregator fees like legacy visibility vendors, ZAFTYS ships pre-built DCSA v3.0 (Ocean) and IATA ONE Record (Air) adapters plus automated Email/PDF-to-DCSA parsing. Plug in your own free carrier API keys (Maersk, Hapag-Lloyd, CMA CGM, DHL, FedEx) at $0 markup, or use our optional Global PAYG Wallet ($1.50/container) only for spot fallbacks.",
  },
  {
    question: "Are there any per-trip or per-shipment commissions?",
    answer:
      "Zero. Whether you run Domestic FTL/PTL or International Ocean/Air/Rail EXIM, ZAFTYS charges 0% per-trip and 0% per-shipment commissions across every tier. TranZfort (our India load & truck marketplace) is also always free at $0 and 0% commission forever.",
  },
  {
    question: "How are Indian customers billed? Do I get a GST invoice?",
    answer:
      "Plan rates are published in USD per month so Domestic and International tiers stay consistent. For Indian businesses, applicable GST, invoicing currency, and accepted payment methods are confirmed with your team during workspace activation before any charge is issued. Monthly plans can be adjusted on the next billing cycle.",
  },
] as const;

export default function Pricing() {
  const [searchParams] = useSearchParams();
  const requestedTrack = searchParams.get("track");

  useEffect(() => {
    trackEvent("pricing_plan_view", { page: paths.pricing, track: "all" });
    // Keep legacy ?track=international deep links working: scroll to that section.
    if (requestedTrack === "international") {
      document.getElementById("international-pricing")?.scrollIntoView();
    }
  }, [requestedTrack]);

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
          <Button asChild variant="accent" size="lg" className="font-semibold">
            <a href="#domestic-pricing">
              <Truck className="mr-2" size={16} /> Domestic TMS Plans
            </a>
          </Button>
          <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
            <a href="#international-pricing">
              <Globe2 className="mr-2" size={16} /> International EXIM Plans
            </a>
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
            Both Domestic and International plans are billed monthly in USD; applicable taxes (GST/VAT) and billing terms are confirmed at activation. Contact ZAFTYS via Email or WhatsApp to verify and activate your workspace.
          </p>
        </div>
      </div>

      {/* 3-Tier Plan Cards */}
      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          {(["domestic", "international"] as const).map((track) => {
          const activeTiers = track === "domestic" ? domesticTiers : internationalTiers;
          return (
          <div key={track} id={`${track}-pricing`} className="mb-16 scroll-mt-24">
          <div className="mb-10 text-center">
            <Badge variant="secondary" className="mb-3">
              {track === "domestic"
                ? "Track 1 · Domestic Road FTL, PTL & Fleet TMS"
                : "Track 2 · International Multimodal EXIM (Ocean, Air, Rail + Domestic Legs)"}
            </Badge>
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
                      ? "border-2 border-emerald-500/40 shadow-sm"
                      : "border-2 border-border shadow-sm"
                }`}
              >
                {tier.popular ? (
                  <div className="absolute -top-3.5 right-6 rounded-full bg-[image:var(--gradient-navy-orange)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                    Most Popular · 5 Seats
                  </div>
                ) : null}

                <CardHeader className="pb-4">
                  <Badge
                    className={`mb-2 w-fit ${
                      tier.id === "solo"
                        ? "bg-emerald-700 text-white hover:bg-emerald-700"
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
                  <p className="mt-2 text-sm text-muted-foreground lg:min-h-[6.5rem]">{tier.subtitle}</p>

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
                            tier.id === "solo" ? "text-emerald-700" : "text-primary"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col gap-2.5 pt-2">
                    <WhatsAppButton
                      label={tier.whatsappLabel}
                      message={tier.whatsappMessage}
                      placement={`pricing_${track}_${tier.id}_wa`}
                      intent={`tms_${track}_${tier.id}`}
                      className="w-full font-semibold"
                    />
                    <Button asChild variant="outline" size="lg" className="w-full font-semibold">
                      <a
                        href={mailtoCompany(tier.emailSubject, tier.emailBody)}
                        onClick={() =>
                          trackEvent("cta_mailto", {
                            placement: `pricing_${track}_${tier.id}_email`,
                          })
                        }
                      >
                        <Mail size={16} className="mr-2" /> Email {COMPANY_EMAIL} to Verify
                      </a>
                    </Button>
                    <p className="text-center text-[11px] leading-relaxed text-muted-foreground lg:min-h-[2.75rem]">
                      Signup available: contact ZAFTYS via Email or WhatsApp to verify &amp; activate your account.
                    </p>
                    <Link
                      to={tier.secondaryLink.to}
                      className="text-center text-xs font-semibold text-primary hover:underline lg:min-h-[2rem]"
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
          })}

          {/* Dedicated TranZfort Always-Free Banner */}
          <Card className="mt-10 border-2 border-navy/15 bg-white shadow-sm">
            <CardContent className="p-6 md:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">TranZfort Load &amp; Truck Network</Badge>
                    <Badge className="bg-emerald-700 text-white hover:bg-emerald-700">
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
                  <span>Volume Pack (+500 Dom OR +250 EXIM + 25 GB)</span>
                  <strong className="text-navy">$35 / mo</strong>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>Cloud AI Pack (+3,000 managed AI/OCR credits)</span>
                  <strong className="text-navy">$25 / mo</strong>
                </div>
                <div className="flex justify-between">
                  <span>Local NAN-C AI (All Plans) &amp; BYOK (Team+)</span>
                  <strong className="text-emerald-700">$0 extra</strong>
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
                  <strong className="text-emerald-700">$0 markup</strong>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10 flex items-start gap-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
            <ShieldCheck className="mt-0.5 shrink-0 text-emerald-700" size={24} />
            <div>
              <h3 className="font-heading text-base font-bold text-navy">
                Soft-Cap Grace Buffer &amp; Zero-Commission Guarantee
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-navy/80">
                Only active live-GPS vehicles count toward fleet caps, passive vehicle directories are unlimited. All monthly trip/shipment quotas include a 10% grace buffer with NAN-C alerts at 80% and 100%, so operations never stop mid-dispatch. Local NAN-C AI stays unlimited at $0 token burn across every tier.
              </p>
            </div>
          </div>

          {/* Enterprise NAN-C Core On-Premise Licensing + PoV */}
          <div className="mt-10 grid items-center gap-8 rounded-2xl bg-navy p-8 text-white lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Badge variant="outline" className="mb-3 border-silver/40 text-silver">
                Enterprise · Air-Gapped On-Premise
              </Badge>
              <h3 className="font-heading text-2xl font-bold md:text-3xl">
                NAN-C Core On-Premise Node License &amp; Schema-Validation PoV
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Built for 3PLs, forwarders, and enterprises requiring zero outbound cloud API traffic. Annual site/node licensing (USD) replaces volatile per-token bills, paired with a one-time onboarding fee and a Continuous Constraint-Tuning SLA (hot-swappable schema updates with 100% regression gate and instant rollback).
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
                alt="ZAFTYS TMS Command Center running with USD flat-fee tiers and local NAN-C AI"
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
