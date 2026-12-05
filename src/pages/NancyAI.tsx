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
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";

const nancyFaqs = [
  {
    question: "Is Nancy AI live today inside ZAFTYS TMS?",
    answer:
      "Yes. Nancy AI chat surfaces, document extraction/OCR, human-in-the-loop approval constructs, audit logs, local small-LLM baseline, managed credit tiers (50/day & 1,000/month included), and BYOK support are shipped in ZAFTYS TMS. Deeper multi-step autonomous workflow orchestration is labeled Coming Soon.",
  },
  {
    question: "Does ZAFTYS TMS stop working if my managed AI credits run out?",
    answer:
      "Never. Execution continuity is guaranteed—dispatch, Print Studio, fleet maintenance, tracking, and billing remain 100% operational. You can continue on local AI, connect your own API key (BYOK), or add an optional credit pack starting at ₹499.",
  },
  {
    question: "Can Nancy AI edit my trips or invoices without permission?",
    answer:
      "No. Nancy can search records, extract bilty/POD fields, and draft summaries freely, but any state-changing mutation requires explicit human approval and writes an audit trail.",
  },
] as const;

export default function NancyAI() {
  return (
    <div className="min-h-screen bg-white pt-24">
      <SEO
        title={pageSeo.nancyAi.title}
        description={pageSeo.nancyAi.description}
        canonical={paths.nancyAi}
        schema={[
          faqSchema(nancyFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Nancy AI", path: paths.nancyAi },
          ]),
        ]}
      />

      <section className="bg-navy py-16 text-white md:py-24">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Badge variant="outline" className="mb-4 border-silver/40 text-silver">
                Nancy AI · Shipped inside ZAFTYS TMS
              </Badge>
              <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
                Nancy AI: Practical transport intelligence without runaway AI bills.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">
                Start on built-in local AI for daily chat, use your 1,000 included monthly managed credits for heavy OCR & summaries, or plug in your own API key (BYOK)—with human approvals on every action.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to={`${paths.contact}?intent=demo&topic=nancy-ai`}
                  onClick={() => trackEvent("ai_page_cta_click", { intent: "demo" })}
                >
                  <Button variant="on-dark" size="lg" className="font-semibold">
                    See Nancy in Live Demo <ArrowRight size={16} className="ml-2" />
                  </Button>
                </Link>
                <Link
                  to={`${paths.pricing}#ai-packs`}
                  onClick={() => trackEvent("ai_page_cta_click", { intent: "pricing" })}
                >
                  <Button variant="on-dark-outline" size="lg" className="font-semibold">
                    View AI Credit Packs (from ₹499)
                  </Button>
                </Link>
              </div>
            </div>
            <IntelligenceProductShot
              src="/images/tms/2026-agent-chat-desktop.webp"
              videoSrc="/media/agent-chat-desktop.webm"
              alt="ZAFTYS agentic chat on desktop answering what needs attention with exception shipments"
              caption="Agentic chat · desktop · live capture from app.zaftys.com/agent"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <AgentChatMediaPair
            heading="Run the TMS from chat — desk widescreen and phone vertical"
            subcopy="Same agentic workflow on both surfaces: ask in plain language, review exceptions, then confirm before anything writes. Local Ollama, managed AI, or BYOK."
          />
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              3-Mode AI Economics Built for Indian Transport Teams
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
              Choose the right cost and privacy posture per task without per-seat AI surcharges.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border border-border bg-white">
              <CardHeader>
                <Cpu className="mb-2 text-primary" size={24} />
                <Badge variant="secondary" className="mb-2 w-fit">₹0 Credit Burn</Badge>
                <CardTitle className="text-lg text-navy">1. Local Small-LLM Baseline</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                Included out of the box for everyday operational Q&A and fast lookups with zero metered token burn.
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
          <h2 className="mb-6 font-heading text-2xl font-bold text-navy">Nancy AI FAQ</h2>
          <div className="space-y-4">
            {nancyFaqs.map((faq) => (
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
