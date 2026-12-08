import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Cpu, KeyRound, Lock, ShieldCheck, Sparkles } from "lucide-react";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IntelligenceProductShot } from "@/components/intelligence/IntelligenceVisuals";
import { AgentChatMediaPair } from "@/components/AgentChatMediaPair";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import { breadcrumbSchema, faqSchema, nanCSoftwareSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";

const nanCFaqs = [
  {
    question: "Is NAN-C free in TranZfort and ZAFTYS TMS?",
    answer:
      "Yes. Local NAN-C AI runs free on-device inside both the TranZfort app (for suppliers and truckers) and ZAFTYS TMS on 4–12GB RAM Android phones and office hardware with Low/Medium/High compute modes and ₹0 token burn. ZAFTYS TMS organizations (₹2,999/mo or ₹25,000/yr for 5 seats) also include 1,000 monthly managed cloud AI credits, document OCR, human-in-the-loop approvals, and BYOK support.",
  },
  {
    question: "Does NAN-C work offline in highway dead zones?",
    answer:
      "Yes. Indian highways have dead zones where cloud-only AI fails. NAN-C runs locally on 4GB to 12GB RAM phones and office hardware so fast lookups and operational Q&A keep running at ₹0 metered token burn.",
  },
  {
    question: "Does ZAFTYS TMS stop working if my managed AI credits run out?",
    answer:
      "Never. Execution continuity is guaranteed—dispatch, Print Studio, fleet maintenance, tracking, and billing remain 100% operational. You can continue on local NAN-C at ₹0 burn, connect your own API key (BYOK), or add an optional credit pack starting at ₹499.",
  },
  {
    question: "Can NAN-C edit my trips or invoices without permission?",
    answer:
      "No. NAN-C can search records, extract bilty/POD fields, and draft summaries freely, but any state-changing mutation requires explicit human approval and writes an audit trail.",
  },
] as const;

export default function NanC() {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={pageSeo.nanC.title}
        description={pageSeo.nanC.description}
        canonical={paths.nanC}
        schema={[
          nanCSoftwareSchema,
          faqSchema(nanCFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "NAN-C", path: paths.nanC },
          ]),
        ]}
      />

      <section className="bg-navy pt-32 pb-16 text-white md:pt-40 md:pb-24">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Badge variant="outline" className="mb-4 border-silver/40 text-silver">
                NAN-C · Local &amp; Offline-First Copilot · Shipped in ZAFTYS TMS
              </Badge>
              <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
                NAN-C: The Logistics AI Copilot That Doesn't Need 5G.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">
                Indian highways have dead zones. Cloud AI fails when the signal drops. NAN-C is a local small-LLM built to run directly on 4GB to 12GB RAM phones and office hardware with Low/Medium/High compute modes and ₹0 token burn—backed by 1,000 monthly managed credits for deep Bilty/POD OCR.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild variant="on-dark" size="lg" className="font-semibold">
                  <Link
                    to={`${paths.contact}?intent=demo&topic=nan-c`}
                    onClick={() => trackEvent("ai_page_cta_click", { intent: "demo" })}
                  >
                    See NAN-C in Action <ArrowRight size={16} className="ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
                  <Link
                    to={`${paths.pricing}#ai-packs`}
                    onClick={() => trackEvent("ai_page_cta_click", { intent: "pricing" })}
                  >
                    View AI Credit Packs (from ₹499)
                  </Link>
                </Button>
              </div>
            </div>
            <IntelligenceProductShot
              src="/images/tms/2026-agent-chat-desktop.webp"
              videoSrc="/media/agent-chat-desktop.webm"
              alt="NAN-C agentic chat on desktop answering what needs attention with exception shipments"
              caption="NAN-C agentic chat · desktop & mobile · live capture from app.zaftys.com/agent"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <AgentChatMediaPair
            heading="Run the TMS from chat — 4–12GB RAM phones and office desktops"
            subcopy="Same offline-ready NAN-C workflow on both surfaces: ask in plain language, review exceptions, then confirm before anything writes. Local Low/Medium/High compute, managed OCR credits, or BYOK."
          />
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Adjustable Compute Modes (Low / Medium / High) + 3-Mode AI Economics
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
              Adjust NAN-C's compute mode based on your device RAM (4GB to 12GB). Get fast lookups and operational Q&amp;A with ₹0 token burn on local hardware, or use managed premium credits for deep Bilty/POD OCR.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border border-border bg-white">
              <CardHeader>
                <Cpu className="mb-2 text-primary" size={24} />
                <Badge variant="secondary" className="mb-2 w-fit">₹0 Token Burn · 4–12GB RAM</Badge>
                <CardTitle className="text-lg text-navy">1. Local Small-LLM (Low / Med / High)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                Runs directly on 4GB to 12GB RAM Android phones and office hardware with adjustable Low, Medium, and High compute modes for offline operational Q&amp;A and fast lookups with zero metered token burn.
              </CardContent>
            </Card>

            <Card className="border-2 border-primary bg-white shadow-sm">
              <CardHeader>
                <Sparkles className="mb-2 text-primary" size={24} />
                <Badge className="mb-2 w-fit bg-primary text-white">Included in ₹2,999/mo TMS</Badge>
                <CardTitle className="text-lg text-navy">2. Managed Premium Credits</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                50 credits/day & 1,000 credits/month included for Bilty/POD OCR and structured summaries. Optional packs: S (₹499), M (₹1,199), L (₹2,999).
              </CardContent>
            </Card>

            <Card className="border border-border bg-white">
              <CardHeader>
                <KeyRound className="mb-2 text-primary" size={24} />
                <Badge variant="secondary" className="mb-2 w-fit">Full Cost Control</Badge>
                <CardTitle className="text-lg text-navy">3. Bring Your Own Key (BYOK)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                Connect your own model provider API key directly when you want direct billing, custom models, or higher volume control.
              </CardContent>
            </Card>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Card className="border border-border bg-white">
              <CardHeader>
                <ShieldCheck className="mb-2 text-emerald-600" size={24} />
                <CardTitle className="text-lg text-navy">Human-in-the-Loop Safety & Audit Logs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-navy/80">
                <p className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                  Search trips, extract LR/POD details, and draft updates freely.
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                  Every state-changing mutation requires explicit user approval and records an audit log entry.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border bg-white">
              <CardHeader>
                <Lock className="mb-2 text-primary" size={24} />
                <CardTitle className="text-lg text-navy">Execution Continuity & Roadmap</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-navy/80">
                <p>
                  <strong>Zero-Lock Guarantee:</strong> Core TMS tools never lock when premium AI credits reach zero.
                </p>
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                  <Badge variant="outline" className="mb-1 border-amber-400 text-amber-900">
                    Coming Soon
                  </Badge>
                  <p>
                    Deeper multi-step autonomous workflow orchestration across dispatch, exception escalation, and billing reconciliation.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-3xl">
          <h2 className="mb-6 font-heading text-2xl font-bold text-navy">NAN-C FAQ</h2>
          <div className="space-y-4">
            {nanCFaqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-border bg-slate-50 p-5">
                <h3 className="font-heading text-sm font-bold text-navy">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/80">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
