import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  KeyRound,
  Lock,
  ScanText,
  ShieldAlert,
  ShieldCheck,
  Undo2,
} from "lucide-react";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpotlightDarkCard } from "@/components/ui/spotlight-card";
import { AgentChatMediaPair } from "@/components/AgentChatMediaPair";
import { NanCWalkthroughStage } from "@/components/nanc/NanCWalkthroughStage";
import { NanCLeakStage } from "@/components/nanc/NanCLeakStage";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import { breadcrumbSchema, faqSchema, nanCSoftwareSchema } from "@/lib/schema";
import { externalLinks, WHATSAPP_NANC_AI_TMS_MESSAGE } from "@/lib/constants";
import heroTechnology from "@/assets/hero-technology.webp";

const deploymentProfiles = [
  {
    profile: "NAN-C Edge",
    footprint: "4 GB+ RAM · Mobile Only",
    hardware: "4 GB+ RAM Android phones (only available inside TranZfort mobile app)",
    role: "Offline-first driver and carrier load matching, bid guidance, and bilingual EN/HI trip prompts.",
    status: "Live",
  },
  {
    profile: "NAN-C Core",
    footprint: "4-16 GB GPU · Workstation / LAN",
    hardware: "Local office PCs or branch servers with 4-16 GB GPU",
    role: "Local ZAFTYS OS copilot for data sovereignty: batch LR/slip extraction, rate-card logic, 3-way audits, and TallyPrime XML prep.",
    status: "Live",
  },
  {
    profile: "NAN-C Max",
    footprint: "24-32 GB GPU or Cloud · Enterprise",
    hardware: "Dedicated 24-32 GB GPU on-prem servers or Managed Cloud",
    role: "High-concurrency multimodal document escalation, multi-branch exception triage, and custom ERP schema tuning.",
    status: "Live",
  },
] as const;

const executionModes = [
  {
    mode: "Local NAN-C Runtime",
    cost: "$0 per-token cloud API fees",
    boundary: "Built for data sovereignty: local inference turns stay inside your PC or branch LAN with zero outbound cloud AI traffic.",
    requirements:
      "Requires local NAN-C runtime setup on supported 4-16 GB GPU (Core) or 24-32 GB GPU (Max) hardware. Solo 1-PC included ($0); SME LAN Node +$49/mo; Enterprise Node included.",
  },
  {
    mode: "Bring Your Own Key (BYOK)",
    cost: "$0 ZAFTYS markup (0 Cloud AI credits)",
    boundary: "Connect your own OpenAI, Gemini, OpenRouter, or Hugging Face key directly to your workspace.",
    requirements:
      "Free across all tiers ($0 Solo, Team, and Enterprise). Inference traffic goes only to your chosen provider under your own agreement.",
  },
  {
    mode: "Managed Cloud AI",
    cost: "Included monthly credit caps",
    boundary: "Zero local setup; hosted inference for teams needing instant browser-only cloud execution.",
    requirements:
      "Solo: 100/mo · Domestic Team: 1,500/mo · EXIM Team: 3,000/mo · Custom Enterprise pools.",
  },
] as const;

const validatorChecks = [
  "base_freight + GST == total_amount verification in code",
  "15-character GSTIN and state-code checksum validation",
  "10-character PAN entity inference for TDS Section 194C / 206AA",
  "e-Way Bill validity calculation (200 km/day vs. 20 km/day ODC)",
  "+/-2% weighbridge slip variance detection against frozen indent",
  "3-way freight audit straight-through tolerance checks",
  "Mandatory Null Escape Hatch on blurry or illegible scan fields",
  "SHA-256 rate snapshot comparison before ledger posting",
] as const;

const governanceTiers = [
  {
    level: "Tier 0 · Auto (Read-Only)",
    scope: "Read-only lookups, tracking checks, KPIs, 0-credit fast paths & AMBER notices",
    control: "Runs automatically with strict PostgreSQL FORCE RLS tenant isolation.",
  },
  {
    level: "Tier 1 · Confirm Card (Ops)",
    scope: "Routine operational updates, LR drafts, TranZfort overflow & booking approvals",
    control: "Requires explicit human Confirm Card approval + 24-hour Undo snapshot.",
  },
  {
    level: "Tier 2 · Finance / Admin Gate",
    scope: "Invoice creation, 3-way disputes, expense entries & ledger adjustments",
    control: "Role-gated approval logged to an immutable audit trail.",
  },
  {
    level: "Tier 3 · Dual Control + Kill-Switch",
    scope: "High-risk overrides (> +/-2% weight variance, > 150% detention, cancellations)",
    control: "Policy caps + dual review + instant < 1 second DB Kill-Switch.",
  },
] as const;

const povSteps = [
  {
    step: "01",
    title: "Share sample schemas and documents",
    body: "Provide anonymized LR/Bilty, GST invoice, or Bill of Lading samples plus your target ERP/WMS JSON schemas.",
  },
  {
    step: "02",
    title: "Run isolated local validation",
    body: "Deploy NAN-C Core (4-16 GB GPU) or Max (24-32 GB GPU) inside your perimeter and verify zero outbound cloud AI traffic on local inference turns.",
  },
  {
    step: "03",
    title: "Audit deterministic outputs before licensing",
    body: "Inspect NO_LLM_MATH calculations, Null Escape Hatch behavior on degraded scans, and Confirm Card audit logs.",
  },
] as const;

const nanCFaqs = [
  {
    question: "What does NAN-C stand for and what are the 4 Co-Workers?",
    answer:
      "NAN-C stands for Neural Agentic Network for Cargo. Inside ZAFTYS OS it operates as four role-based Co-Workers: @ops (dispatch & 0% overflow), @finance (3-way billing & weighbridge audits), @cx (shipper ETA & e-POD links), and @tower (e-Way & container LFD watchdogs).",
  },
  {
    question: "How does NAN-C prevent AI math hallucinations on taxes, rates, and 3D loads?",
    answer:
      "Under ZAFTYS's NO_LLM_MATH architecture, language models never calculate financial totals, GST, TDS 194C, demurrage slabs, FX deltas, or 3D container loads. All arithmetic runs in deterministic TypeScript code with a Null Escape Hatch when scanned documents are blurry.",
  },
  {
    question: "How do Local (1-PC / SME LAN Node), BYOK, and Cloud Credits map to Pricing?",
    answer:
      "$0 Solo includes 1-PC Local NAN-C, 100 Cloud AI credits/month, and Free BYOK. Team plans ($79 Domestic / $179 EXIM) include 1,500-3,000 Cloud AI credits/month, Free BYOK, and an optional +$49/mo SME LAN Node for shared office hardware. Enterprise plans include an on-prem node license.",
  },
  {
    question: "Does NAN-C Edge work in Hindi and English for drivers on TranZfort?",
    answer:
      "Yes. NAN-C Edge (4 GB+ RAM) is available only on mobile phones inside TranZfort, providing bilingual English/Hindi voice read-aloud and trip/load prompts designed for low-signal highway corridors.",
  },
  {
    question: "How long does workspace approval or an Enterprise PoV take?",
    answer:
      "Standard workspace access requests at app.zaftys.com/request-access are reviewed within 1 business day to prevent spam. Enterprise Schema-Validation PoVs are scoped directly with your IT and operations team.",
  },
] as const;

export default function NanC() {
  const schema = [
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "NAN-C", path: paths.nanC },
    ]),
    nanCSoftwareSchema,
    faqSchema(nanCFaqs),
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-navy">
      <SEO
        title={pageSeo.nanC.title}
        description={pageSeo.nanC.description}
        canonical={paths.nanC}
        schema={schema}
      />

      {/* 1. Brand Hero */}
      <PageHero
        badge="NAN-C · Edge (Mobile) · Core (4-16 GB GPU) · Max (24-32 GB GPU)"
        title="Local logistics intelligence built for data sovereignty."
        description="Keep sensitive rate cards, contracts, and Bills of Lading inside your own boundary. Run NAN-C Core (4-16 GB GPU) or Max (24-32 GB GPU) locally with $0 per-token cloud API fees, bring your own key at $0 markup, or use Managed Cloud."
        imageSrc={heroTechnology}
        imageAlt="NAN-C logistics intelligence and deterministic transport workflows"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="accent" size="lg" className="font-semibold">
            <a href={`${externalLinks.app}/request-access?plan=dom_solo`} target="_blank" rel="noopener noreferrer">
              <KeyRound className="mr-2" size={16} /> Request $0 Solo Workspace
            </a>
          </Button>
          <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
            <Link to={`${paths.contact}?intent=pov`}>
              Scope Enterprise Sovereign PoV
            </Link>
          </Button>
          <WhatsAppButton
            label="Talk on WhatsApp"
            message={WHATSAPP_NANC_AI_TMS_MESSAGE}
            placement="nanc-hero"
          />
        </div>
      </PageHero>

      {/* 2. Interactive 3-Scenario Walkthrough + Real Screen Proof */}
      <NanCWalkthroughStage />

      {/* 3. Auto-Expanding Revenue-Leak Stage */}
      <NanCLeakStage />

      {/* 4. Desktop + Mobile Chat Proof */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-6xl">
          <AgentChatMediaPair />
        </div>
      </section>

      {/* 5. Deployment Profiles & Execution Modes */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Deployment Profiles &amp; Sovereignty
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
              Three NAN-C profiles. Three execution modes.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-5 py-3.5 text-xs uppercase tracking-wider">Profile</th>
                  <th scope="col" className="px-5 py-3.5 text-xs uppercase tracking-wider">Target Footprint</th>
                  <th scope="col" className="px-5 py-3.5 text-xs uppercase tracking-wider">Supported Hardware</th>
                  <th scope="col" className="px-5 py-3.5 text-xs uppercase tracking-wider">Operational Role</th>
                  <th scope="col" className="px-5 py-3.5 text-xs uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {deploymentProfiles.map((row) => (
                  <tr key={row.profile}>
                    <td className="whitespace-nowrap px-5 py-4 font-heading font-bold text-navy">{row.profile}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-navy/80">{row.footprint}</td>
                    <td className="px-5 py-4 text-xs text-navy/80">{row.hardware}</td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-navy/80">{row.role}</td>
                    <td className="px-5 py-4">
                      <Badge className="bg-navy text-white hover:bg-navy">{row.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {executionModes.map((m) => (
              <div key={m.mode} className="rounded-xl border border-border bg-surface p-6 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Execution Mode
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold text-navy">{m.mode}</h3>
                <p className="mt-1 font-mono text-xs font-semibold text-accent">{m.cost}</p>
                <p className="mt-3 text-sm leading-relaxed text-navy/85">{m.boundary}</p>
                <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
                  {m.requirements}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Deterministic Safety & Governance */}
      <section id="governance" className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              NO_LLM_MATH &amp; Fail-Safe Controls
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
              Deterministic code checks every rupee, dollar, and tax line
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-border bg-white p-6 lg:col-span-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy">
                  <ShieldCheck size={15} className="text-accent" /> Deterministic Validators
                </span>
                <Badge className="bg-navy text-white hover:bg-navy">Live</Badge>
              </div>
              <ul className="space-y-2.5">
                {validatorChecks.map((check) => (
                  <li key={check} className="flex items-start gap-2.5 text-xs leading-relaxed text-navy/85">
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-accent" />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-x-auto rounded-xl border border-border bg-white lg:col-span-7">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead className="bg-navy text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-xs uppercase tracking-wider">Risk Tier</th>
                    <th scope="col" className="px-4 py-3 text-xs uppercase tracking-wider">Covered Operations</th>
                    <th scope="col" className="px-4 py-3 text-xs uppercase tracking-wider">Enforced Control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {governanceTiers.map((g) => (
                    <tr key={g.level}>
                      <td className="whitespace-nowrap px-4 py-3.5 text-xs font-bold text-navy">{g.level}</td>
                      <td className="px-4 py-3.5 text-xs text-navy/85">{g.scope}</td>
                      <td className="px-4 py-3.5 text-xs text-navy/85">{g.control}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Database, title: "FORCE RLS Isolation", body: "Tenant isolation enforced inside PostgreSQL across Auth, Tenant, RBAC, and ABAC.", status: "Live" },
              { icon: Undo2, title: "24-Hour Undo Log", body: "Roll back consequential AI-assisted mutations cleanly from thread memory.", status: "Live" },
              { icon: ShieldAlert, title: "< 1s DB Kill-Switch", body: "Workspace admins halt all mutating AI tool calls instantaneously with audit logging.", status: "Live" },
              { icon: Cpu, title: "Scheduled Playbooks", body: "Durable background runners for /agent/tasks and /agent/workflows.", status: "Prototype" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-border bg-white p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <Icon size={18} className="text-primary" />
                    <Badge variant={item.status === "Live" ? "default" : "outline"} className={item.status === "Live" ? "bg-navy text-white hover:bg-navy" : "border-accent/40 bg-accent/10 text-navy"}>
                      {item.status}
                    </Badge>
                  </div>
                  <h3 className="font-heading text-sm font-bold text-navy">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Honest Hardware, Cost & Network Scope + PoV */}
      <section className="section-padding bg-navy text-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <SpotlightDarkCard className="p-7">
              <div className="relative z-10">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-light">
                  <Lock size={14} /> Transparent Hardware &amp; Network Scope
                </div>
                <h2 className="font-heading text-2xl font-bold">Clear boundaries for IT &amp; finance sign-off</h2>
                <dl className="mt-5 divide-y divide-white/10 border-t border-white/10">
                  <div className="py-3.5">
                    <dt className="text-xs font-bold text-white">Local Fee Structure</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-slate-300">
                      $0 per-token cloud API fees when running NAN-C locally on supported hardware. Customers supply standard PC/server hardware, power, IT upkeep, and applicable SME (+$49/mo LAN Node) or Enterprise node licenses.
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-bold text-white">Desktop Installer vs. Local Runtime</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-slate-300">
                      The 3.63 MB Windows desktop installer stays lightweight; local workstation and office LAN execution requires local NAN-C runtime setup on supported 4-16 GB GPU (Core) or 24-32 GB GPU (Max) hardware.
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-bold text-white">Outbound Network Scope</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-slate-300">
                      Zero outbound cloud AI traffic applies strictly to local NAN-C inference turns. Optional features (GPS webhooks, carrier APIs, email delivery, and periodic SME license checks vs. offline Ed25519 Enterprise license files) only connect when enabled.
                    </dd>
                  </div>
                </dl>
              </div>
            </SpotlightDarkCard>

            <SpotlightDarkCard featured className="p-7">
              <div className="relative z-10">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-light">
                  <ScanText size={14} /> Enterprise Sovereign PoV
                </div>
                <h2 className="font-heading text-2xl font-bold">Validate schemas locally before signing</h2>
                <div className="mt-5 space-y-3">
                  {povSteps.map((s) => (
                    <div key={s.step} className="flex items-start gap-3 rounded-lg bg-white/5 px-4 py-3">
                      <span className="font-mono text-xs font-bold text-accent-light">{s.step}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">{s.title}</p>
                        <p className="mt-0.5 text-xs text-slate-300">{s.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild variant="accent" size="lg">
                    <Link to={`${paths.contact}?intent=pov`}>
                      Scope Enterprise Sovereign PoV <ArrowRight className="ml-2" size={16} />
                    </Link>
                  </Button>
                  <Button asChild variant="on-dark-outline" size="lg">
                    <Link to={paths.pricing}>See TMS &amp; BYOK Pricing</Link>
                  </Button>
                </div>
              </div>
            </SpotlightDarkCard>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-3xl">
          <h2 className="mb-6 text-center font-heading text-2xl font-bold text-navy md:text-3xl">
            NAN-C Technical &amp; Commercial FAQ
          </h2>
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
