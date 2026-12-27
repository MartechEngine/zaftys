import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Download,
  Eye,
  KeyRound,
  Lock,
  ScanText,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Undo2,
  X,
  Zap,
} from "lucide-react";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IntelligenceProductShot } from "@/components/intelligence/IntelligenceVisuals";
import { AgentChatMediaPair } from "@/components/AgentChatMediaPair";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import { breadcrumbSchema, faqSchema, nanCSoftwareSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";
import { externalLinks, WHATSAPP_NANC_AI_TMS_MESSAGE, mailtoCompany } from "@/lib/constants";

const proofMetrics = [
  { value: "46", label: "Live Operational Tools" },
  { value: "0 Credits", label: "Deterministic Fast Paths" },
  { value: "100%", label: "Schema-Valid JSON" },
  { value: "< 200ms", label: "Local Tool Invocation" },
  { value: "< 1 GB", label: "Edge RAM Footprint" },
  { value: "< 1 sec", label: "DB Kill-Switch" },
] as const;

const vsGeneralistRows = [
  {
    dimension: "Invoice & Tax Math",
    generalist: "Probabilistic guessing on GST, TDS, freight totals & weights",
    nanc: "Zero LLM Math: deterministic code validates every calculation",
  },
  {
    dimension: "API / ERP Tool Payloads",
    generalist: "Frequent malformed JSON or hallucinated parameter names",
    nanc: "Token-level grammar constraints guarantee 100% schema-valid JSON",
  },
  {
    dimension: "Blurry / Messy Scans",
    generalist: "Invents plausible-looking LR numbers or rupee/dollar amounts",
    nanc: "Strict Null Escape Hatch returns null + confidence flag",
  },
  {
    dimension: "Data Sovereignty",
    generalist: "Rate cards, BLs & contracts leave your network to third-party clouds",
    nanc: "Air-gapped local execution with zero outbound cloud API traffic",
  },
  {
    dimension: "Latency & Outages",
    generalist: "Cloud rate limits, API timeouts & weak branch Wi-Fi failures",
    nanc: "Sub-50ms tokens and sub-200ms local tool calls on standard CPUs",
  },
  {
    dimension: "Cost Predictability",
    generalist: "Unbounded per-token cloud bills that spike during peak dispatch",
    nanc: "0-credit fast paths, $0 local execution & flat annual node licenses",
  },
] as const;

const tierMatrix = [
  {
    tier: "Tier 1 · Large",
    name: "NAN-C Cloud",
    runtime: "Hosted GPU / Secure API",
    role: "Heavy multimodal reasoning, macro supply-chain anomaly analysis, degraded/handwritten document escalation, and deep exception triage.",
    pricing: "Metered pay-per-I/O & per-action API (Early Access / Custom) or BYOK",
  },
  {
    tier: "Tier 2 · Medium",
    name: "NAN-C Core (On-Prem)",
    runtime: "Office PCs, branch servers & air-gapped nodes (4 to 32 GB RAM, Zero-GPU option)",
    role: "Full local ZAFTYS TMS copilot, batch document parsing, rate-card & contract logic, 3-way freight audits, and Tally/ERP exports.",
    pricing: "Annual node/site license + onboarding + Continuous Constraint-Tuning SLA (also bundled in $0 Solo / $79 & $179 Team)",
  },
  {
    tier: "Tier 3 · Small",
    name: "NAN-C Edge (Mobile)",
    runtime: "Budget 4 GB+ Android & ultra-edge (< 1 GB RAM)",
    role: "Offline-first TranZfort mobile workflows (load posting, rate matching, bid guidance, trip updates) with sub-200ms local tool-calling.",
    pricing: "100% Free inside TranZfort (0% commission)",
  },
] as const;

const pipelineStages = [
  {
    step: "Stage A",
    icon: ScanText,
    title: "Local OCR & Layout Extraction",
    body: "Compact on-device engines extract text, tables, and bounding boxes from PDFs, scanned bills, weighbridge slips, and WhatsApp photos with zero cloud uploads required.",
  },
  {
    step: "Stage B",
    icon: Cpu,
    title: "Grammar-Constrained Structuring",
    body: "Domain-native NAN-C maps messy LRs, Biltys, e-Way Bills, GST invoices, PODs, and Bills of Lading into strict JSON schemas using token-level grammar decoding.",
  },
  {
    step: "Stage C",
    icon: ShieldCheck,
    title: "Deterministic Validators (Zero LLM Math)",
    body: "Post-extraction code verifies base freight + tax = total, GSTIN checksums, e-Way Bill validity, and ±2% weighbridge tolerance. Blurry fields return null instead of guessing.",
  },
] as const;

const validatorChecks = [
  "base_freight + GST == total_amount check",
  "15-char GSTIN & state-code checksum",
  "10-char PAN entity inference (§ 194C / 206AA)",
  "e-Way Bill validity (200 km/day vs 20 km/day ODC)",
  "±2% weighbridge slip variance detection",
  "3-way freight audit STP threshold checks",
  "Mandatory Null Escape Hatch on blurry fields",
  "SHA-256 rate snapshot comparison before posting",
] as const;

const playbooks = [
  {
    code: "Playbook 01",
    name: "Detention Charge Draft",
    trigger: "Gate / yard dwell exceeds free time",
    outcome: "Drafts itemized halting charge with timestamps for 1-click ops approval.",
  },
  {
    code: "Playbook 02",
    name: "Loss-Making Bid Flag",
    trigger: "Incoming spot quote below breakeven",
    outcome: "Flags negative margin before dispatch assigns a truck.",
  },
  {
    code: "Playbook 03",
    name: "TranZfort 0% Overflow",
    trigger: "Unassigned indent ages 4+ hours",
    outcome: "Proposes 1-push Super Load posting at 0.00% commission.",
  },
  {
    code: "Playbook 04",
    name: "Morning Compliance Brief",
    trigger: "Start of shift / daily check",
    outcome: "Summarizes expiring truck docs, DLs, e-Way cutoffs & missing PODs.",
  },
  {
    code: "Playbook 05",
    name: "3-Way Dispute Draft",
    trigger: "Carrier bill diverges from rate lock",
    outcome: "Prepares structured variance evidence for finance review.",
  },
] as const;

const toolGroups = [
  {
    title: "Shipments & Bulk Dispatch",
    tools: "Search, create & update shipments, BFS multi-hop bulk status transitions, smart vehicle/driver assignment suggestions, public tracking links, and ops notes.",
  },
  {
    title: "Print Studio & OCR",
    tools: "Generate LR/Bilty/Challan/Memo PDFs, preview across 7 paper sizes, void with reason, and extract structured slip fields via BYOK Vision OCR.",
  },
  {
    title: "Trip P&L, Khata & Billing",
    tools: "Trip P&L lookup, add expenses, list/create invoices, mark invoices paid, WhatsApp share links, and 24-hour undo_last_action rollback.",
  },
  {
    title: "TranZfort 0% Bridge",
    tools: "List network loads & pending bookings, marketplace briefings, publish Super Loads, approve/reject bookings, and cancel listings.",
  },
  {
    title: "Fleet, Vendors & Maintenance",
    tools: "Search fleet & drivers, 30-day compliance checks, search/create clients & vendors, and list/create maintenance work orders.",
  },
  {
    title: "Global EXIM AI Tools",
    tools: "Container D&D free-day checks, party sanctions screening, 6-to-10-digit HS/HTS tariff lookup, and automated EXIM watchdog runs.",
  },
] as const;

const governanceTiers = [
  {
    level: "Tier 0 · Green (Auto)",
    scope: "Read-only lookups, tracking checks, KPIs, 0-credit fast paths & 75% AMBER notices",
    control: "Runs automatically with full tenant isolation.",
  },
  {
    level: "Tier 1 · Yellow (1-Click Ops)",
    scope: "Routine operational updates, LR drafts, booking approvals & ±30m QR overrides",
    control: "Requires explicit human confirm card + 24-hour undo snapshot.",
  },
  {
    level: "Tier 2 · Finance / Admin",
    scope: "Invoice creation, disputes, expense entries & exception reviews",
    control: "Role-gated approval logged to immutable audit trail.",
  },
  {
    level: "Tier 3 · Red (Dual Control)",
    scope: "High-risk actions (> ±2% weighbridge variance, > 150% detention, cancellations)",
    control: "Dual control + policy caps + instant < 1 second DB kill-switch.",
  },
] as const;

const povSteps = [
  {
    step: "01",
    title: "Share anonymized schemas & docs",
    body: "Provide sample LR/Bilty, GST invoice, Bill of Lading layouts and your target ERP/WMS/TMS JSON schemas.",
  },
  {
    step: "02",
    title: "Run local benchmark suite",
    body: "Execute NAN-C Core inside an isolated local environment with zero outbound network traffic.",
  },
  {
    step: "03",
    title: "Verify hard numbers before signing",
    body: "Confirm 100% schema-valid JSON payloads, sub-200ms local tool invocation, and Null Escape Hatch accuracy.",
  },
] as const;

const nanCFaqs = [
  {
    question: "What is NAN-C (Neural Agentic Network for Cargo)?",
    answer:
      "NAN-C is ZAFTYS's proprietary 3-tier logistics AI engine: NAN-C Cloud, NAN-C Core (On-Prem), and NAN-C Edge (Mobile). Built exclusively for supply chain tool-calling, local document parsing, and deterministic freight ops, it executes 46 live TMS and EXIM tools with 100% schema-valid JSON payloads.",
  },
  {
    question: "How does NAN-C prevent AI math hallucinations on taxes, rates, and 3D loads?",
    answer:
      "NAN-C enforces a Deterministic Core First ('No LLM Math') architecture. It extracts fields from chat, voice, or documents and hands all math to deterministic code, verifying totals, GSTIN checksums, TDS 194C/206AA rules, e-Way Bill validity, ±2% weighbridge variance, and 3D container packing. Blurry fields return null instead of guessing.",
  },
  {
    question: "Is local NAN-C AI included in $0 Solo Domestic and International TMS?",
    answer:
      "Yes. Local NAN-C Core runs at $0 token burn on both Domestic Solo ($0/mo) and International EXIM Solo ($0/mo). Team ($79/mo Domestic · $179/mo EXIM) and Enterprise ($399/$649/mo) add monthly Managed Cloud AI credits and Bring Your Own Key (BYOK) at $0 markup.",
  },
  {
    question: "What is a Schema-Validation PoV for enterprise buyers?",
    answer:
      "Instead of a generic chatbot demo, enterprise teams run NAN-C Core locally against their own anonymized LRs, GST invoices, Bills of Lading, and ERP/WMS API schemas, proving 100% JSON schema validity, sub-200ms local tool invocation, and zero outbound network traffic before signing an annual license.",
  },
  {
    question: "Which AI providers does NAN-C support for BYOK and cloud escalation?",
    answer:
      "Teams on Team and Enterprise plans can connect Ollama (local), OpenRouter, OpenAI, Google Gemini, or Hugging Face directly via BYOK at zero markup, plus BYOK Vision OCR inside the TMS slip-review drawer.",
  },
  {
    question: "What are 0-credit fast paths inside ZAFTYS TMS?",
    answer:
      "Common operational queries such as 'kpis', 'exceptions', 'my loads', 'fleet compliance', 'drivers', or looking up a shipment ID (ZFT-YYYY-NNNN) route straight to deterministic tool execution in milliseconds with zero LLM latency and 0 credits burned.",
  },
  {
    question: "Can ops teams reverse a mistake made through NAN-C chat?",
    answer:
      "Yes. State-changing actions require a confirm card before execution, record an immutable audit trail, and support a 24-hour 'undo_last_action' rollback. Admins can also engage a database-backed kill-switch in under 1 second to halt all mutating tool calls.",
  },
  {
    question: "What does the Continuous Constraint-Tuning SLA cover?",
    answer:
      "For annual on-premise enterprise licensees, ZAFTYS keeps JSON schemas, grammar constraints, and domain adapters synchronized as carrier layouts, customs formats, and internal APIs evolve, delivered as lightweight updates with a 100% schema regression gate and instant rollback.",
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

      <PageHero
        badge="NAN-C · Neural Agentic Network for Cargo"
        title="Zero-GPU Logistics AI. 100% Valid Payloads. Zero Data Egress."
        description="A proprietary 3-tier AI engine built exclusively for supply chain tool-calling, local document parsing, and deterministic freight execution. Runs from 4 GB Android phones to air-gapped enterprise servers with zero per-token bills."
        imageSrc="/images/tms/visual-exim-visibility.webp"
        imageAlt="Global multimodal freight network powered by NAN-C logistics AI"
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="accent" size="lg" className="font-semibold">
            <Link
              to={`${paths.contact}?intent=pov`}
              onClick={() => trackEvent("ai_page_cta_click", { intent: "schema_pov" })}
            >
              Book Schema-Validation PoV <ArrowRight className="ml-2" size={16} />
            </Link>
          </Button>
          <WhatsAppButton
            label="Activate in $0 Solo TMS"
            message={WHATSAPP_NANC_AI_TMS_MESSAGE}
            placement="nanc-hero"
            intent="nanc_ai_tms"
          />
          <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
            <a
              href={externalLinks.tmsDesktopWin}
              download
              onClick={() => trackEvent("cta_desktop_download", { placement: "nanc-hero", os: "windows" })}
            >
              <Download className="mr-2" size={16} /> Desktop (Win)
            </a>
          </Button>
        </div>
      </PageHero>

      <div className="border-b border-border bg-white py-3">
        <div className="container mx-auto container-padding flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>
            Ready inside ZAFTYS TMS today. Verify via WhatsApp or{" "}
            <a
              href={mailtoCompany(
                "NAN-C Enterprise PoV / Activation",
                "Hi ZAFTYS Team,\n\nI'd like to discuss NAN-C (On-Premise Schema-Validation PoV or TMS activation).\n\nCompany:\nUse case:\n",
              )}
              className="font-semibold text-primary hover:underline"
            >
              info@zaftys.com
            </a>
            .
          </span>
          <Link to={paths.pricing} className="font-semibold text-primary hover:underline">
            Pricing &amp; On-Prem Licensing →
          </Link>
        </div>
      </div>

      {/* Section 2: Proof Metrics Strip */}
      <section className="border-b border-border bg-surface py-6">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {proofMetrics.map((m) => (
              <div key={m.label} className="text-center">
                <p className="font-heading text-xl font-bold text-navy md:text-2xl">{m.value}</p>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: GEO Direct-Answer Block */}
      <section className="bg-white pt-14 pb-6">
        <div className="container mx-auto container-padding max-w-4xl">
          <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
            What is NAN-C (Neural Agentic Network for Cargo)?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-navy/85">
            NAN-C (Neural Agentic Network for Cargo) is ZAFTYS&apos;s proprietary 3-tier logistics AI engine, comprising NAN-C Cloud, NAN-C Core (On-Prem), and NAN-C Edge (Mobile). Built on a Deterministic Core First doctrine (&ldquo;No LLM Math&rdquo;), NAN-C uses grammar-constrained JSON decoding to execute 46 operational TMS tools in under 200ms without guessing totals, leaking rate cards to external clouds, or burning unpredictable per-token bills.
          </p>
        </div>
      </section>

      {/* Section 4: Generalist LLMs vs NAN-C Comparison */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Why Purpose-Built Beats Generic Chatbots
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
              Generalist Cloud LLMs vs. NAN-C Logistics AI Engine
            </h2>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Dimension</th>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Generalist Cloud Chatbots</th>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">NAN-C (ZAFTYS)</th>
                </tr>
              </thead>
              <tbody>
                {vsGeneralistRows.map((row) => (
                  <tr key={row.dimension} className="border-t border-border bg-white odd:bg-surface/40">
                    <td className="px-4 py-3.5 font-semibold text-navy whitespace-nowrap">{row.dimension}</td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      <span className="inline-flex items-start gap-1.5">
                        <X size={15} className="mt-0.5 shrink-0 text-destructive" />
                        {row.generalist}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-navy">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                        {row.nanc}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 5: Proprietary 3-Tier Product Family */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Proprietary 3-Tier Architecture
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
              Large to Small: One Domain-Native AI Family
            </h2>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Tier</th>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Product</th>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Hardware / Runtime</th>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Primary Role</th>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Commercial Model</th>
                </tr>
              </thead>
              <tbody>
                {tierMatrix.map((row) => (
                  <tr key={row.name} className="border-t border-border bg-white odd:bg-surface/40">
                    <td className="px-4 py-4 font-semibold text-primary whitespace-nowrap">{row.tier}</td>
                    <td className="px-4 py-4 font-heading font-bold text-navy whitespace-nowrap">{row.name}</td>
                    <td className="px-4 py-4 text-navy/85">{row.runtime}</td>
                    <td className="px-4 py-4 text-navy/85">{row.role}</td>
                    <td className="px-4 py-4 text-navy/85">{row.pricing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 6: Product Showcase (moved cleanly BELOW hero) */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8 grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Live Production Capture
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
                Chat-First Dispatch, Exception Triage &amp; Slip Review
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-navy/80">
                Type or paste a natural message (&ldquo;Create LR for truck MH-27..., verify e-Way Bill&rdquo;). NAN-C parses fields, runs deterministic validators, presents a confirm card before writing, and records an immutable undo snapshot.
              </p>
            </div>
            <IntelligenceProductShot
              src="/images/tms/2026-agent-chat-desktop.webp"
              videoSrc="/media/agent-chat-desktop.webm"
              alt="NAN-C agentic chat on desktop triaging exception shipments"
              caption="NAN-C agentic chat · live capture from app.zaftys.com/agent"
            />
          </div>
          <AgentChatMediaPair
            heading="Run the entire TMS from chat on desktop control rooms or mobile field ops"
            subcopy="Same deterministic NAN-C workflow on both surfaces: ask in plain language, inspect the structured payload, approve explicitly, and roll back within 24 hours if needed."
          />
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-[#050d16] shadow-md">
            <video
              src="/media/nan-c-banner.mp4"
              poster="/images/banners/nan-c-banner-poster.webp"
              width={1280}
              height={720}
              className="block aspect-video h-auto w-full"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="NAN-C 3-Tier Air-Gapped Logistics AI walkthrough"
            />
          </div>
        </div>
      </section>

      {/* Section 7: 3-Stage No LLM Math Pipeline + Validator Checklist */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Deterministic Core First, AI Second
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
              The 3-Stage &ldquo;No LLM Math&rdquo; Document Pipeline
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              NAN-C strictly separates visual text extraction, schema structuring, and numeric validation so freight invoices, taxes, and weighbridge slips can never silently drift.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {pipelineStages.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.step} className="border border-border bg-white">
                  <CardHeader>
                    <Icon className="mb-2 text-primary" size={24} />
                    <Badge variant="secondary" className="mb-1 w-fit">{s.step}</Badge>
                    <CardTitle className="text-lg text-navy">{s.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-navy/80">
                    {s.body}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-border bg-white p-6">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy">
              8 Deterministic Post-Extraction Checks Run on Every Document
            </h3>
            <ul className="mt-4 grid gap-2.5 text-sm text-navy/85 sm:grid-cols-2 lg:grid-cols-4">
              {validatorChecks.map((check) => (
                <li key={check} className="flex items-start gap-2 rounded-lg border border-border bg-surface/50 px-3 py-2 text-xs">
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 8: 5 Built-In Copilot Playbooks + 46 Live Tools */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                46 Live Operational Tools · 0-Credit Fast Paths
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
                5 Built-In Copilot Playbooks That Protect Margin
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-xs font-semibold text-navy">
              <Zap size={14} className="text-accent" />
              Fast-path queries (&ldquo;kpis&rdquo;, &ldquo;exceptions&rdquo;, ZFT-ID) cost 0 credits
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {playbooks.map((p) => (
              <div key={p.name} className="rounded-xl border border-border bg-surface/50 p-5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary">{p.code}</p>
                <h3 className="mt-1.5 font-heading text-sm font-bold text-navy">{p.name}</h3>
                <p className="mt-2 text-[11px] font-semibold text-navy/70">Trigger: {p.trigger}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{p.outcome}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {toolGroups.map((g) => (
              <div key={g.title} className="rounded-xl border border-border bg-white p-5 shadow-sm">
                <h3 className="font-heading text-sm font-bold text-navy">{g.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-navy/75">{g.tools}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: 4-Tier Governance + Multi-Provider BYOK */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Enterprise Safety &amp; Air-Gapped Sovereignty
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
              4-Tier Fail-Safe Governance, Undo &amp; Instant Kill-Switch
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Risk Tier</th>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Covered Operations</th>
                  <th scope="col" className="px-4 py-3 font-heading text-xs uppercase tracking-wider">Enforced Control</th>
                </tr>
              </thead>
              <tbody>
                {governanceTiers.map((g) => (
                  <tr key={g.level} className="border-t border-border bg-white">
                    <td className="px-4 py-3.5 font-semibold text-navy whitespace-nowrap">{g.level}</td>
                    <td className="px-4 py-3.5 text-navy/85">{g.scope}</td>
                    <td className="px-4 py-3.5 text-navy/85">{g.control}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-4">
            {[
              { icon: Database, title: "FORCE RLS Isolation", body: "Tenant isolation enforced inside PostgreSQL with Auth to Tenant to RBAC to ABAC." },
              { icon: Undo2, title: "24-Hour Undo Log", body: "Rollback the last mutating action cleanly from chat thread memory." },
              { icon: ShieldAlert, title: "< 1s DB Kill-Switch", body: "Admins halt all mutating AI tool calls instantaneously with audit logging." },
              { icon: Eye, title: "5 Providers + Vision OCR", body: "Ollama (local), OpenRouter, OpenAI, Gemini, Hugging Face + BYOK slip OCR." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-border bg-white p-5">
                  <Icon size={20} className="mb-2 text-primary" />
                  <h3 className="font-heading text-sm font-bold text-navy">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 10: Free NAN-C Edge on TranZfort */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid items-center gap-8 rounded-2xl border border-emerald-600/25 bg-emerald-50/40 p-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
                <Smartphone size={14} /> Free Mobile AI · TranZfort Ecosystem
              </div>
              <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
                NAN-C Edge (Mobile): 100% Free Inside TranZfort
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-navy/80">
                Built for affordable 4 GB+ Android phones (<span className="font-semibold">&lt; 1 GB RAM</span>). Helps independent truckers, drivers, and suppliers handle load posting, rate matching, bid guidance, and Hindi/English voice prompts smoothly even on low-signal highway corridors, connected cleanly to ZAFTYS TMS at 0.00% commission.
              </p>
              <div className="mt-5">
                <Button asChild variant="outline-brand">
                  <Link to={paths.network.tranzfort}>
                    Explore TranZfort &amp; Free Driver Hiring <ArrowRight className="ml-2" size={16} />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-center">
              {[
                { val: "< 1 GB", label: "Target Edge RAM" },
                { val: "Sub-50ms", label: "Token Generation" },
                { val: "$0", label: "Token & App Cost" },
                { val: "EN / HI", label: "Voice Read-Aloud" },
              ].map((t) => (
                <div key={t.label} className="rounded-xl border border-emerald-600/20 bg-white p-4">
                  <p className="font-heading text-lg font-bold text-navy">{t.val}</p>
                  <p className="text-[11px] font-medium text-muted-foreground">{t.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Dual-Rail Enterprise Licensing + 3-Step Schema-Validation PoV */}
      <section className="section-padding bg-navy text-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-7">
              <Lock className="mb-3 text-accent-light" size={24} />
              <p className="text-[11px] font-bold uppercase tracking-widest text-silver">
                Rail A · On-Premise Enterprise Licensing
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold">
                Air-Gapped Node License &amp; Constraint-Tuning SLA
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                  Flat annual site/node subscription in USD (replaces volatile per-token cloud bills).
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                  One-time onboarding covering local deployment, ERP/WMS/TMS mapping &amp; IT security sign-off.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                  Continuous Constraint-Tuning SLA: hot-swappable schema updates with 100% regression gate &amp; instant rollback.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                  Zero outbound cloud API traffic: rate cards, contracts &amp; BLs stay inside your perimeter.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-accent/40 bg-white/10 p-7">
              <Sparkles className="mb-3 text-accent-light" size={24} />
              <p className="text-[11px] font-bold uppercase tracking-widest text-accent-light">
                Enterprise Sales Accelerator
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold">
                Book a Schema-Validation PoV, Not a Chatbot Demo
              </h2>
              <div className="mt-4 space-y-3">
                {povSteps.map((s) => (
                  <div key={s.step} className="flex items-start gap-3 rounded-lg bg-white/5 px-3.5 py-2.5">
                    <span className="font-heading text-xs font-bold text-accent-light">{s.step}</span>
                    <div>
                      <p className="text-sm font-semibold text-white">{s.title}</p>
                      <p className="text-xs text-slate-300">{s.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="accent" size="lg">
                  <Link to={`${paths.contact}?intent=pov`}>
                    Book Schema-Validation PoV <ArrowRight className="ml-2" size={16} />
                  </Link>
                </Button>
                <Button asChild variant="on-dark-outline" size="lg">
                  <Link to={paths.pricing}>
                    <KeyRound className="mr-2" size={16} /> See TMS + BYOK Plans
                  </Link>
                </Button>
              </div>
              <p className="mt-4 text-xs text-slate-300">
                Rail B (Metered Cloud Inference &amp; Pay-Per-Action API for developers): Early Access / Custom.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12: FAQ */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-3xl">
          <h2 className="mb-6 font-heading text-2xl font-bold text-navy">NAN-C Technical &amp; Commercial FAQ</h2>
          <div className="space-y-4">
            {nanCFaqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-border bg-surface p-5">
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
