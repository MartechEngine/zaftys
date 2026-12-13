import { Link } from "react-router-dom";
import { CheckCircle2, Cpu, KeyRound, Lock, ShieldCheck, Sparkles } from "lucide-react";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IntelligenceProductShot } from "@/components/intelligence/IntelligenceVisuals";
import { AgentChatMediaPair } from "@/components/AgentChatMediaPair";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import { PRODUCT_COPY } from "@/lib/product-marketing";
import { breadcrumbSchema, faqSchema, nanCSoftwareSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";
import { WHATSAPP_NANC_AI_TMS_MESSAGE, mailtoCompany } from "@/lib/constants";

const nanCFaqs = [
  {
    question: "Is local NAN-C AI really unlimited and free in $0 Solo Domestic & International TMS?",
    answer:
      "Yes. Unlimited free local running NAN-C AI is built into both Domestic Solo ($0/mo) and International EXIM Solo ($0/mo), as well as the always-free TranZfort app. It runs on 4–32 GB RAM (target range) phones and office PCs with $0 token burn. Solo includes local NAN-C only (no BYOK or cloud credits). Team ($79/mo Domestic · $179/mo EXIM) and Enterprise ($399/$649/mo) unlock monthly Managed Cloud AI credits and BYOK.",
  },
  {
    question: "How does NAN-C prevent AI math hallucinations on taxes, rates, and 3D loads?",
    answer:
      "NAN-C uses an MCP Tool-First architecture (No LLM Math). It extracts structured parameters from chat, voice, or PDFs and calls deterministic solvers, rate-card engines, GST/VAT/Incoterms calculators, 3D container loaders, and OR-Tools/Valhalla routing.",
  },
  {
    question: "What are the 3 tiers of NAN-C Hybrid Inference & Execution Guardrails?",
    answer:
      "Tier 0 (Ultra-Edge 4–6 GB RAM) handles offline commands & LR drafting; Tier 1 (Office Desktop 8–12 GB RAM) runs multi-turn dispatch & local ledger loops; Tier 2 (Cloud / BYOK on Team & Enterprise) powers heavy multimodal BL/Bilty OCR and multi-leg re-planning. Every action is backend-enforced via Green (auto read), Yellow (1-click confirm card), and Red (policy-gated dual sign-off + audit log) guardrails.",
  },
  {
    question: "Can we buy extra Cloud AI credits or use our own API key (BYOK)?",
    answer:
      "On Team ($79/$179/mo) and Enterprise ($399/$649/mo), you get 1,000–10,000 monthly managed Cloud AI credits, Bring Your Own Key (BYOK) at $0 markup, and optional Cloud AI Packs (+3,000 credits for $25/mo). Core TMS and local NAN-C AI stay 100% operational at $0 token burn.",
  },
] as const;

export default function NanC() {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={pageSeo.nanC.title}
        description={pageSeo.nanC.description}
        canonical={paths.nanC}
        image="/images/og/nan-c.png"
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
                NAN-C · Chat-First Supply Chain Agent OS &amp; Free Local LLM
              </Badge>
              <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
                NAN-C: Unlimited Free Local AI for Domestic &amp; Global Supply Chains.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">
                Run your entire Domestic Road and International EXIM TMS from chat, voice, or PDF drops. NAN-C runs locally on 4–32 GB RAM (target range) devices at $0 token burn inside $0 Solo TMS, and scales to Managed Cloud AI Credits + BYOK on Team ($79/$179/mo) and Enterprise.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <WhatsAppButton
                  label="WhatsApp to Activate AI TMS"
                  message={WHATSAPP_NANC_AI_TMS_MESSAGE}
                  placement="nanc-hero"
                  intent="nanc_ai_tms"
                />
                <Button asChild variant="accent" size="lg" className="font-semibold">
                  <a
                    href={mailtoCompany(
                      "Verify & Activate ZAFTYS AI TMS + NAN-C",
                      "Hi ZAFTYS Team,\n\nPlease verify and activate my ZAFTYS AI TMS account with NAN-C.\n\nTrack (Domestic / International EXIM):\nPlan (Solo $0 / Team $79 or $179 / Enterprise):\nCompany:\n",
                    )}
                  >
                    Email to Activate
                  </a>
                </Button>
                <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
                  <Link
                    to={paths.pricing}
                    onClick={() => trackEvent("ai_page_cta_click", { intent: "pricing" })}
                  >
                    Compare $0 Solo &amp; Team Plans
                  </Link>
                </Button>
              </div>
              <p className="mt-4 text-xs text-slate-300">
                Ready today. Signup available: verify via Email or WhatsApp to activate your account (or verify as a TranZfort Supplier for app.zaftys.com access).
              </p>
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
            heading="Run the TMS from chat, 4–32 GB RAM (target range) phones and office desktops"
            subcopy="Same NAN-C workflow (local execution where your hardware supports it) on both surfaces: ask in plain language, review exceptions, then confirm before anything writes. Unlimited free local compute, built-in Gemini Cloud AI, or BYOK."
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
              3-Tier Hybrid Inference Router: run unlimited local NAN-C at $0 forever on $0 Solo TMS (no BYOK), or unlock Managed Cloud AI Credits + BYOK on Team ($79/$179/mo) and Enterprise.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border border-border bg-white">
              <CardHeader>
                <Cpu className="mb-2 text-primary" size={24} />
                <Badge variant="secondary" className="mb-2 w-fit">$0 Token Burn · Included on $0 Solo</Badge>
                <CardTitle className="text-lg text-navy">1. Local NAN-C LLM (4–32 GB RAM (target range))</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                Tier 0 Ultra-Edge (4–6 GB RAM) &amp; Tier 1 Office Desktop (8–12 GB RAM) run offline dispatch, LR/EXIM doc drafting, and passive email parsing at $0 metered token burn.
              </CardContent>
            </Card>

            <Card className="border-2 border-primary bg-white shadow-sm">
              <CardHeader>
                <Sparkles className="mb-2 text-primary" size={24} />
                <Badge className="mb-2 w-fit bg-primary text-white">Team ($79/$179) &amp; Enterprise</Badge>
                <CardTitle className="text-lg text-navy">2. Managed Cloud AI Credits</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                1,000–10,000 monthly managed cloud credits included for heavy multimodal BL/Bilty OCR and multi-leg EXIM re-planning. Optional Cloud AI Pack: +3,000 credits for $25/mo.
              </CardContent>
            </Card>

            <Card className="border border-border bg-white">
              <CardHeader>
                <KeyRound className="mb-2 text-primary" size={24} />
                <Badge variant="secondary" className="mb-2 w-fit">Team &amp; Enterprise · $0 Markup</Badge>
                <CardTitle className="text-lg text-navy">3. Bring Your Own Key (BYOK)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">
                Available on Team &amp; Enterprise: connect your own cloud model API key directly for unlimited cloud volume and full vendor control with zero ZAFTYS markup.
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
                <CardTitle className="text-lg text-navy">Production-Ready Continuity &amp; Verified Access</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-navy/80">
                <p>
                  <strong>Local execution:</strong> Local NAN-C runs on your own hardware without per-token charges from ZAFTYS. Performance depends on your device and the model variant; the 4–32 GB RAM range is a target, not a guarantee.
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <strong>Verified Access Only:</strong> Approve your Free 1-User or Team AI TMS workspace via WhatsApp, or verify as a Supplier on the TranZfort app (Google Play) and sign in to app.zaftys.com with the exact same credentials.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50" aria-labelledby="nanc-open-model">
        <div className="container mx-auto container-padding max-w-3xl">
          <h2 id="nanc-open-model" className="font-heading text-2xl font-bold text-navy">
            Open logistics model: Coming Soon
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-navy/80">
            {PRODUCT_COPY.nanC.openModel} {PRODUCT_COPY.nanC.hardware} NAN-C is the public name of this
            initiative; "Nancy" refers to the former name of the conversational assistant and
            /nancy-ai redirects here.
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-navy/80 sm:grid-cols-2">
            {[
              "Model card",
              "Published licence",
              "Hardware requirements",
              "Quantized model variants",
              "Benchmarks",
              "Download link",
              "Local installation instructions",
            ].map((item) => (
              <li key={item} className="rounded-lg border border-dashed border-border bg-white px-3 py-2">
                {item} <span className="text-xs text-muted-foreground">(planned, not yet published)</span>
              </li>
            ))}
          </ul>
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
