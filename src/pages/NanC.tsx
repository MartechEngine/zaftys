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
import { externalLinks } from "@/lib/constants";

const nanCFaqs = [
  {
    question: "Is NAN-C really unlimited and free in single-user ZAFTYS TMS and TranZfort?",
    answer:
      "Yes. Unlimited free local running NAN-C AI is built into both single-user ZAFTYS TMS (₹0 forever) and the always-free TranZfort app. It runs on 4–12GB RAM Android phones and office hardware with Low/Medium/High compute modes and ₹0 token burn. On the ₹2,999/mo Team plan (5 seats), you also unlock built-in Gemini Cloud AI and BYOK support.",
  },
  {
    question: "Does NAN-C work offline in highway dead zones?",
    answer:
      "Yes. Indian highways have dead zones where cloud-only AI fails. NAN-C runs locally on 4GB to 12GB RAM phones and office hardware so fast lookups and operational Q&A keep running unlimited at ₹0 metered token burn.",
  },
  {
    question: "Are there any AI credit packs or token limits on ZAFTYS TMS?",
    answer:
      "No. Local NAN-C AI is unlimited and free forever, and core TMS workflows (dispatch, Print Studio, fleet maintenance, tracking, and billing) never lock. On the ₹2,999/mo Team plan, you get built-in Gemini Cloud AI plus Bring Your Own Key (BYOK) for full cost control.",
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
                NAN-C · Unlimited Free Local LLM · Included in Free 1-User TMS
              </Badge>
              <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
                NAN-C: Unlimited Free Local Running Logistics AI.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">
                Indian highways have dead zones and cloud AI tokens get expensive. NAN-C is a local small-LLM built to run directly on 4GB to 12GB RAM phones and office hardware—unlimited and free forever inside single-user ZAFTYS TMS, with Gemini Cloud AI and BYOK on the ₹2,999/mo Team plan.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild variant="on-dark" size="lg" className="font-semibold">
                  <a
                    href={externalLinks.app}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("ai_page_cta_click", { intent: "start_free" })}
                  >
                    Start Free TMS + Local NAN-C <ArrowRight size={16} className="ml-2" />
                  </a>
                </Button>
                <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
                  <Link
                    to={paths.pricing}
                    onClick={() => trackEvent("ai_page_cta_click", { intent: "pricing" })}
                  >
                    Compare Free Solo &amp; ₹2,999/mo Team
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
            subcopy="Same offline-ready NAN-C workflow on both surfaces: ask in plain language, review exceptions, then confirm before anything writes. Unlimited free local compute, built-in Gemini Cloud AI, or BYOK."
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
              Adjust NAN-C's compute mode based on your device RAM (4GB to 12GB). Run unlimited local Q&amp;A at ₹0 forever on Free Solo TMS, or combine Local LLM + Gemini Cloud AI + BYOK on the ₹2,999/mo Team plan.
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
                <Badge className="mb-2 w-fit bg-primary text-white">Included in ₹2,999/mo Team</Badge>
                <CardTitle className="text-lg text-navy">2. Built-in Gemini Cloud AI</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                Included in the 5-seat ₹2,999/mo Team plan for heavy Bilty/POD OCR, structured multi-document extraction, and deeper cloud dispatch reasoning.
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
                  <strong>Zero-Meter Guarantee:</strong> Local NAN-C AI is unlimited and free forever, and core TMS tools never lock behind token paywalls.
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
