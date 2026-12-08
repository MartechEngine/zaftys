import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ShieldCheck, Sparkles, Truck, Users } from "lucide-react";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AgenticSurfacesBand } from "@/components/AgenticSurfacesBand";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import { breadcrumbSchema, faqSchema, pricingSoftwareSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";
import { externalLinks } from "@/lib/constants";

const pricingFaqs = [
  {
    question: "What happens if my monthly NAN-C managed credits finish?",
    answer:
      "Core ZAFTYS TMS workflows—dispatch board, A4/Thermal Bilty/LR Print Studio, fleet records, maintenance, tracking links, and billing—remain 100% usable. You can continue using built-in local NAN-C on 4–12GB RAM phones or office hardware at ₹0 token burn, plug in your own API key (BYOK), or add an optional AI Credit Pack starting at ₹499.",
  },
  {
    question: "Are there any per-trip commissions on ZAFTYS TMS or TranZfort?",
    answer:
      "Zero per-trip commissions on ZAFTYS TMS. You pay a flat organization fee (₹2,999/month or ₹25,000/year). TranZfort is strictly 0% commission forever—post up to 20 loads a day for free with 2 to 30-day validity.",
  },
  {
    question: "How many users and branches are included in the ₹2,999/month plan?",
    answer:
      "Every ZAFTYS TMS organization includes 5 operational seats with role-based permissions. Additional seats can be added anytime at ₹399/seat/month.",
  },
  {
    question: "Can we get a single GST invoice for annual procurement?",
    answer:
      "Yes. The annual plan is billed at ₹25,000/year (~₹2,083/month, saving ~30%) with a single GST-compliant tax invoice issued by ZAFTYS Logistics Solutions Pvt Ltd.",
  },
  {
    question: "How does One-Push Overflow work between ZAFTYS TMS and TranZfort?",
    answer:
      "One-Push Overflow is live today. Don't do data entry twice—push your open loads directly from ZAFTYS TMS to the 0%-commission TranZfort marketplace with one click while keeping your LR, ePOD, and GST billing unified.",
  },
  {
    question: "Does NAN-C work offline on highway dead zones?",
    answer:
      "Yes. NAN-C is a local small-LLM built to run directly on 4GB to 12GB RAM Android phones and office hardware with adjustable Low/Medium/High compute modes and ₹0 metered token burn.",
  },
] as const;

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  useEffect(() => {
    trackEvent("pricing_plan_view", { page: paths.pricing });
  }, []);

  const toggleBilling = (isAnnual: boolean) => {
    setAnnual(isAnnual);
    trackEvent("pricing_annual_toggle", { plan: isAnnual ? "annual" : "monthly" });
  };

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

      <section className="bg-navy pt-32 pb-16 text-white md:pt-40 md:pb-24">
        <div className="container mx-auto container-padding max-w-5xl text-center">
          <Badge variant="outline" className="mb-4 border-cyan/40 text-cyan">
            Transparent India SaaS & Network Pricing
          </Badge>
          <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
            Simple transport software pricing. Zero per-trip commissions.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
            Run ZAFTYS TMS at ₹2,999/month or ₹25,000/year (~₹2,083/month). TranZfort supplier and trucker access is always free.
          </p>

          <div className="mt-8 inline-flex items-center rounded-xl border border-white/15 bg-white/5 p-1.5">
            <button
              type="button"
              onClick={() => toggleBilling(false)}
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                !annual ? "bg-accent text-white" : "text-gray-300 hover:text-white"
              }`}
            >
              Monthly (₹2,999/mo)
            </button>
            <button
              type="button"
              onClick={() => toggleBilling(true)}
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                annual ? "bg-accent text-white" : "text-gray-300 hover:text-white"
              }`}
            >
              Annual (₹25,000/yr · Save ~30%)
            </button>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-2 border-border bg-white shadow-sm">
              <CardHeader className="pb-4">
                <Badge variant="secondary" className="mb-2 w-fit">
                  Supplier & Trucker Network
                </Badge>
                <CardTitle className="font-heading text-2xl text-navy">TranZfort Network</CardTitle>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-bold text-navy">₹0</span>
                  <span className="text-sm text-muted-foreground">/ Always Free</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  0% commission. Stop losing 10-24% on hidden brokerage margins. Post 20 loads/day free with 2 to 30-day validity.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3 text-sm text-navy/90">
                  {[
                    "0% commission forever — free for all suppliers & truckers, zero hidden fees",
                    "Post up to 20 loads/day for free with 2 to 30-day validity",
                    "Free local NAN-C AI built into the TranZfort Android app (works offline)",
                    "In-app chat with embedded load cards, booking approvals & LR/POD uploads",
                    "Live One-Push Overflow directly from ZAFTYS TMS",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 pt-2">
                  <Button asChild variant="outline" size="lg" className="w-full font-semibold">
                    <a
                      href={externalLinks.tranzfort}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("cta_tranzfort", { placement: "pricing_card" })}
                    >
                      Join TranZfort Free (₹0) <ArrowRight size={16} className="ml-2" />
                    </a>
                  </Button>
                  <Link to={paths.network.tranzfort} className="text-center text-xs font-semibold text-primary hover:underline">
                    Learn how TranZfort works →
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="relative border-2 border-primary bg-white shadow-lg">
              <div className="absolute -top-3.5 right-6 rounded-full bg-[image:var(--gradient-navy-orange)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                Most Popular · 5 Seats Included
              </div>
              <CardHeader className="pb-4">
                <Badge className="mb-2 w-fit bg-primary text-white">Core Transport OS</Badge>
                <CardTitle className="font-heading text-2xl text-navy">ZAFTYS TMS</CardTitle>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-bold text-navy">
                    {annual ? "₹25,000" : "₹2,999"}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {annual ? "/ org / year (~₹2,083/mo)" : "/ org / month"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {annual
                    ? "Save ~30% (2+ months free) with single-invoice GST procurement."
                    : "Flat monthly organization plan. Switch to annual anytime."}
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3 text-sm text-navy/90">
                  {[
                    "5 operational seats with role-based permissions",
                    "Cloud SaaS + Downloadable Desktop App + Mobile Companion included",
                    "Dispatch board, trip lifecycle & public shipment tracking links",
                    "A4 & Thermal Print Studio (branded 3-copy LR / Bilty / GR tied to trips)",
                    "Live One-Push Overflow directly to 0%-commission TranZfort marketplace",
                    "Fleet registry, compliance alerts, maintenance & work orders",
                    "Commercial billing, party ledgers, GST & TDS 194C workflows",
                    "NAN-C AI included: 4–12GB RAM local small-LLM (₹0 burn) + 1,000/mo OCR credits + BYOK",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 pt-2">
                  <Button asChild variant="accent" size="lg" className="w-full font-semibold">
                    <Link
                      to={`${paths.contact}?intent=demo&plan=${annual ? "annual" : "monthly"}`}
                      onClick={() => trackEvent("cta_demo", { placement: "pricing_tms_card", plan: annual ? "annual" : "monthly" })}
                    >
                      Book 15-Min Live Demo <ArrowRight size={16} className="ml-2" />
                    </Link>
                  </Button>
                  <Link to={paths.technology.tms} className="text-center text-xs font-semibold text-primary hover:underline">
                    Explore full ZAFTYS TMS capabilities →
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="addons" className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Modular Pay-As-You-Grow Add-Ons
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
              Add seats, fleet blocks, NAN-C credit packs, or India compliance connectors only when your operation needs them.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border border-border">
              <CardHeader>
                <Users className="mb-2 text-primary" size={24} />
                <CardTitle className="text-lg text-navy">Team & Fleet Scale</CardTitle>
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
                  <span>Archive & Storage Expansion</span>
                  <strong className="text-navy">Catalog Add-On</strong>
                </div>
              </CardContent>
            </Card>

            <Card id="ai-packs" className="border border-border">
              <CardHeader>
                <Sparkles className="mb-2 text-primary" size={24} />
                <CardTitle className="text-lg text-navy">NAN-C Credit Packs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between border-b pb-2">
                  <span>AI Pack S (+1,000 credits)</span>
                  <strong className="text-navy">₹499</strong>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>AI Pack M (+3,000 credits)</span>
                  <strong className="text-navy">₹1,199</strong>
                </div>
                <div className="flex justify-between">
                  <span>AI Pack L (+10,000 OCR tier)</span>
                  <strong className="text-navy">₹2,999</strong>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border">
              <CardHeader>
                <Truck className="mb-2 text-primary" size={24} />
                <CardTitle className="text-lg text-navy">India Compliance & Comms</CardTitle>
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
                  <span>e-Way / GSP & Tally Connectors</span>
                  <strong className="text-navy">Catalog Add-On</strong>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10 flex items-start gap-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
            <ShieldCheck className="mt-0.5 shrink-0 text-emerald-700" size={24} />
            <div>
              <h3 className="font-heading text-base font-bold text-navy">Pricing Fairness Guarantee</h3>
              <p className="mt-1 text-sm leading-relaxed text-navy/80">
                Core TMS workflows (dispatch, LR/Bilty printing, fleet maintenance, and billing) remain 100% usable even when premium NAN-C credits reach zero. Bring Your Own Key (BYOK) and built-in local NAN-C keep your monthly software bill predictable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AgenticSurfacesBand />

      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-3xl">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-navy md:text-3xl">
            Pricing & Billing FAQ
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
