import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  Cpu,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AgenticSurfacesBand } from "@/components/AgenticSurfacesBand";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import { breadcrumbSchema, faqSchema, pricingSoftwareSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";
import {
  WHATSAPP_TMS_ENTERPRISE_MESSAGE,
  WHATSAPP_TMS_FREE_VERIFY_MESSAGE,
  WHATSAPP_TMS_TEAM_MESSAGE,
} from "@/lib/constants";

const pricingFaqs = [
  {
    question: "How do I get access to ZAFTYS TMS? Is there direct self-signup?",
    answer:
      "ZAFTYS TMS does not have open self-signup — we only approve verified transport operators and businesses. You can activate in two fast ways: (1) message our desk on WhatsApp for quick verification, or (2) verify as a Supplier inside the TranZfort Android app (Google Play) — that exact same verified TranZfort login works directly on app.zaftys.com.",
  },
  {
    question: "Is ZAFTYS TMS really free for a single user, including local AI?",
    answer:
      "Yes. Once verified, single-user ZAFTYS TMS is ₹0 forever—not a 14-day trial. You get core dispatch, A4/Thermal Bilty & LR Print Studio, fleet records, GST billing, One-Push TranZfort overflow, and unlimited free local running NAN-C AI on your own device with ₹0 token burn.",
  },
  {
    question: "What is the difference between Local NAN-C AI, Gemini AI, and BYOK?",
    answer:
      "Local NAN-C AI runs directly on your 4–12GB RAM Android phone or office PC—completely free, unlimited, private, and offline-ready on highway dead zones. On the ₹2,999/month Team plan, you also unlock built-in Gemini cloud AI for heavy Bilty/POD OCR and deeper reasoning, plus Bring Your Own Key (BYOK) so you can plug in your own AI provider keys with zero markup.",
  },
  {
    question: "Are there any per-trip commissions on ZAFTYS TMS or TranZfort?",
    answer:
      "Zero per-trip or per-LR commissions on ZAFTYS TMS—whether you are on the Free Solo plan, the ₹2,999/month Team plan, or Enterprise. TranZfort is also always free at 0% commission forever: post up to 20 loads/day with 2 to 30-day validity.",
  },
  {
    question: "What is included in the ₹2,999/month Team plan, and how do extra seats work?",
    answer:
      "The Team plan is a flat ₹2,999/month per organization and includes 5 operational seats with role-based permissions, unlimited local NAN-C LLM, built-in Gemini AI, BYOK support, Cloud + Desktop + Mobile access, Print Studio, fleet care, and GST billing. Need more seats? Add extra seats anytime at ₹399/seat/month.",
  },
  {
    question: "When should we choose Enterprise custom pricing?",
    answer:
      "Choose Enterprise if you run multiple branches, need custom seat blocks or dedicated fleet limits, want ERP/Tally/Logistics API integrations, require private AI deployment, or need a dedicated onboarding SLA and consolidated procurement invoicing.",
  },
  {
    question: "How does One-Push Overflow work between ZAFTYS TMS and TranZfort?",
    answer:
      "One-Push Overflow is live on every TMS plan, including Free Solo. Don't do data entry twice—push your open loads directly from ZAFTYS TMS to the always-free, 0%-commission TranZfort marketplace in one click while keeping your LR, ePOD, and GST billing unified.",
  },
] as const;

const soloFeatures = [
  "1 operational user seat — free forever, no trial expiry",
  "Unlimited free local running NAN-C AI (on-device LLM, ₹0 token burn, works offline)",
  "Dispatch board, trip lifecycle & public shipment tracking links",
  "A4 & Thermal Print Studio (branded 3-copy LR / Bilty / GR tied to trips)",
  "Live One-Push Overflow directly to always-free TranZfort marketplace",
  "Fleet registry, maintenance logs, party ledgers & GST billing",
  "Cloud Web SaaS + Downloadable Desktop App included",
] as const;

const teamFeatures = [
  "Everything in Free Solo, scaled for multi-desk transport teams",
  "5 operational seats with role-based permissions (Owner, Dispatch, Accounts, Counter)",
  "Unlimited free local running NAN-C LLM (offline-ready, ₹0 token burn)",
  "Built-in Gemini Cloud AI for deep Bilty/POD OCR & complex dispatch reasoning",
  "Bring Your Own Key (BYOK) — connect your own model API keys directly",
  "Cloud SaaS + Downloadable Desktop App + Mobile Companion synced live",
  "GST & TDS 194C billing, fleet compliance alerts & full audit trails",
] as const;

const enterpriseFeatures = [
  "Everything in Team, tailored for multi-branch fleets, 3PLs & shippers",
  "Custom seat blocks, branch hierarchies & granular approval controls",
  "Local LLM + Gemini + BYOK + custom or private AI deployment options",
  "Custom ERP, SAP/Tally, e-Way Bill & Logistics API integrations",
  "Dedicated onboarding engineer, data migration & custom LR templates",
  "Priority SLA support & consolidated GST procurement invoicing",
] as const;

const tranzfortFeatures = [
  "Always free, 0% commission forever — zero hidden brokerage margins",
  "Post up to 20 loads/day free with 2 to 30-day validity",
  "Free local NAN-C AI built into the TranZfort Android app (works offline)",
  "In-app chat with embedded load cards, booking approvals & LR/POD uploads",
  "Live One-Push Overflow directly from ZAFTYS TMS",
] as const;

export default function Pricing() {
  useEffect(() => {
    trackEvent("pricing_plan_view", { page: paths.pricing });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={pageSeo.pricing.title}
        description={pageSeo.pricing.description}
        canonical={paths.pricing}
        schema={[
          pricingSoftwareSchema,
          faqSchema(pricingFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: paths.pricing },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="bg-navy pt-32 pb-16 text-white md:pt-40 md:pb-24">
        <div className="container mx-auto container-padding max-w-5xl text-center">
          <Badge variant="outline" className="mb-4 border-cyan/40 text-cyan">
            Free TMS · Unlimited Free Local AI · 0% Commission Network
          </Badge>
          <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
            Free Transport Software. Unlimited Local Running AI.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-gray-300 md:text-lg">
            Run single-user ZAFTYS TMS completely free with unlimited local running NAN-C AI—zero token bills, zero per-trip commissions. Scale to 5 seats with Gemini AI &amp; BYOK at ₹2,999/month, or go Custom Enterprise. TranZfort is always free.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-emerald-200">
              <Cpu size={14} /> Free Single-User TMS + Unlimited Local LLM
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-gray-200">
              <Sparkles size={14} className="text-cyan" /> ₹2,999/mo · 5 Seats + Local LLM + Gemini + BYOK
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-gray-200">
              <Truck size={14} className="text-accent" /> TranZfort Always Free (0% Commission)
            </span>
          </div>
        </div>
      </section>

      {/* 3-Tier ZAFTYS TMS Plans */}
      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-12 text-center">
            <Badge variant="secondary" className="mb-3">
              ZAFTYS TMS Plans
            </Badge>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Start Free Forever. Upgrade Only When Your Team Grows.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
              Every plan includes unlimited free local running NAN-C AI and zero per-trip commissions. No per-truck software tax.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Tier 1: Free Single-User TMS */}
            <Card className="flex flex-col border-2 border-emerald-500/40 bg-white shadow-sm">
              <CardHeader className="pb-4">
                <Badge className="mb-2 w-fit bg-emerald-600 text-white hover:bg-emerald-600">
                  Free Forever · 1 User
                </Badge>
                <CardTitle className="font-heading text-2xl text-navy">ZAFTYS TMS Solo</CardTitle>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-bold text-navy">₹0</span>
                  <span className="text-sm text-muted-foreground">/ forever · 1 user</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Full single-user TMS with unlimited free local running NAN-C AI directly on your PC or phone.
                </p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between space-y-6">
                <ul className="space-y-3 text-sm text-navy/90">
                  {soloFeatures.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 pt-2">
                  <WhatsAppButton
                    label="WhatsApp to Verify Free TMS"
                    message={WHATSAPP_TMS_FREE_VERIFY_MESSAGE}
                    placement="pricing_solo_card"
                    intent="tms_free_verify"
                    className="w-full font-semibold"
                  />
                  <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                    No direct self-signup. Approve via WhatsApp, or verify as a Supplier on TranZfort (Play Store) — same login works on app.zaftys.com.
                  </p>
                  <Link to={paths.nanC} className="text-center text-xs font-semibold text-primary hover:underline">
                    See how unlimited local NAN-C AI works →
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Tier 2: Team ₹2,999/mo (5 Seats) */}
            <Card className="relative flex flex-col border-2 border-primary bg-white shadow-lg">
              <div className="absolute -top-3.5 right-6 rounded-full bg-[image:var(--gradient-navy-orange)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                Most Popular · 5 Seats
              </div>
              <CardHeader className="pb-4">
                <Badge className="mb-2 w-fit bg-primary text-white">Team Transport OS</Badge>
                <CardTitle className="font-heading text-2xl text-navy">ZAFTYS TMS Team</CardTitle>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-bold text-navy">₹2,999</span>
                  <span className="text-sm text-muted-foreground">/ org / month</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  5 role-based seats with unlimited local LLM, built-in Gemini cloud AI, and Bring Your Own Key (BYOK).
                </p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between space-y-6">
                <ul className="space-y-3 text-sm text-navy/90">
                  {teamFeatures.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 pt-2">
                  <WhatsAppButton
                    label="WhatsApp for Team AI TMS"
                    message={WHATSAPP_TMS_TEAM_MESSAGE}
                    placement="pricing_team_card"
                    intent="tms_team_verify"
                    className="w-full font-semibold"
                  />
                  <Link
                    to={paths.technology.tms}
                    className="text-center text-xs font-semibold text-primary hover:underline"
                  >
                    Explore full ZAFTYS TMS capabilities →
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Tier 3: Enterprise (Custom Pricing) */}
            <Card className="flex flex-col border-2 border-border bg-white shadow-sm">
              <CardHeader className="pb-4">
                <Badge variant="secondary" className="mb-2 w-fit">
                  Multi-Branch &amp; 3PLs
                </Badge>
                <CardTitle className="font-heading text-2xl text-navy">Enterprise</CardTitle>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-bold text-navy">Custom</span>
                  <span className="text-sm text-muted-foreground">/ tailored pricing</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  For large fleets, manufacturers, and multi-branch logistics companies needing custom scale and ERP APIs.
                </p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between space-y-6">
                <ul className="space-y-3 text-sm text-navy/90">
                  {enterpriseFeatures.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-navy" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 pt-2">
                  <WhatsAppButton
                    label="WhatsApp Enterprise Sales"
                    message={WHATSAPP_TMS_ENTERPRISE_MESSAGE}
                    placement="pricing_enterprise_card"
                    intent="tms_enterprise"
                    className="w-full font-semibold"
                  />
                  <Link
                    to={paths.technology.apis}
                    className="text-center text-xs font-semibold text-primary hover:underline"
                  >
                    Explore ERP &amp; Logistics APIs →
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dedicated TranZfort Always-Free Banner */}
          <Card className="mt-10 border-2 border-navy/15 bg-white shadow-sm">
            <CardContent className="p-6 md:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">Supplier &amp; Trucker Marketplace</Badge>
                    <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
                      ₹0 · Always Free · 0% Commission
                    </Badge>
                  </div>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-navy">
                    TranZfort Network — Always Free for Shippers &amp; Truckers
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Stop losing 10–24% on hidden brokerage margins. Use TranZfort standalone on Android or connect it via One-Push Overflow directly from ZAFTYS TMS.
                  </p>
                  <ul className="mt-4 grid gap-2.5 text-sm text-navy/90 sm:grid-cols-2">
                    {tranzfortFeatures.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-5 lg:border-l lg:border-border lg:pl-8">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-4xl font-bold text-navy">₹0</span>
                    <span className="text-sm font-medium text-muted-foreground">/ Always Free Forever</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Ready to download on Google Play. Verify as a Supplier on TranZfort and use the exact same verified login on app.zaftys.com.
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

      {/* Modular Add-Ons (Seat/Fleet + Compliance, no AI Credit Packs) */}
      <section id="addons" className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Modular Pay-As-You-Grow Add-Ons
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
              Add extra team seats, fleet blocks, or India compliance connectors only when your operation needs them. Local NAN-C AI stays unlimited and free.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border border-border">
              <CardHeader>
                <Users className="mb-2 text-primary" size={24} />
                <CardTitle className="text-lg text-navy">Team &amp; Fleet Scale</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between border-b pb-2">
                  <span>Extra Operational Seat</span>
                  <strong className="text-navy">₹399 / seat / mo</strong>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>Fleet Scale Block (+25 trucks)</span>
                  <strong className="text-navy">₹799 / mo</strong>
                </div>
                <div className="flex justify-between">
                  <span>Archive &amp; Storage Expansion</span>
                  <strong className="text-navy">Catalog Add-On</strong>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border">
              <CardHeader>
                <Truck className="mb-2 text-primary" size={24} />
                <CardTitle className="text-lg text-navy">India Compliance &amp; Comms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between border-b pb-2">
                  <span>WhatsApp Utility Pack</span>
                  <strong className="text-navy">₹499 tier</strong>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>VAHAN Compliance Pack</span>
                  <strong className="text-navy">₹299 tier</strong>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>FASTag Sync Add-On</span>
                  <strong className="text-navy">₹499 / mo</strong>
                </div>
                <div className="flex justify-between">
                  <span>e-Way / GSP &amp; Tally Connectors</span>
                  <strong className="text-navy">Catalog Add-On</strong>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10 flex items-start gap-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
            <ShieldCheck className="mt-0.5 shrink-0 text-emerald-700" size={24} />
            <div>
              <h3 className="font-heading text-base font-bold text-navy">
                Zero-Meter AI &amp; Pricing Fairness Guarantee
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-navy/80">
                Core TMS workflows (dispatch, LR/Bilty printing, fleet maintenance, and GST billing) and your local running NAN-C AI remain 100% usable with zero token burn. Upgrade to Team (₹2,999/mo) for 5 seats, built-in Gemini AI, and Bring Your Own Key (BYOK) control whenever your desk is ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AgenticSurfacesBand />

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-3xl">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-navy md:text-3xl">
            Pricing &amp; Billing FAQ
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
