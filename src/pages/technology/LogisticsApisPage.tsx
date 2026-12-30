import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, KeyRound, Plug, ShieldCheck, Webhook } from "lucide-react";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { paths } from "@/lib/site-paths";
import { breadcrumbSchema } from "@/lib/schema";
import { externalLinks } from "@/lib/constants";
import heroTechnology from "@/assets/hero-technology.webp";

type ConnectorStatus = "Live" | "Credentials Required" | "Planned";

type ConnectorItem = {
  name: string;
  category: string;
  workflow: string;
  prerequisites: string;
  status: ConnectorStatus;
};

const connectors: readonly ConnectorItem[] = [
  {
    name: "TallyPrime XML Voucher Export",
    category: "Accounting & GST",
    workflow: "Exports balanced GTA GST, TDS 194C, and party ledger vouchers directly for TallyPrime import.",
    prerequisites: "Included in ZAFTYS TMS Domestic & EXIM plans.",
    status: "Live",
  },
  {
    name: "Generic GPS & Telematics Webhooks",
    category: "Telematics & GPS",
    workflow: "Ingests vehicle latitude/longitude pings into live dispatch maps and shipper share links.",
    prerequisites: "Standard REST webhook endpoint + HMAC secret.",
    status: "Live",
  },
  {
    name: "HMAC-Signed Outbound Webhooks",
    category: "Events & APIs",
    workflow: "Streams trip assignment, gate pass, e-POD, and invoice events to downstream WMS/ERP systems.",
    prerequisites: "Workspace admin webhook URL configuration.",
    status: "Live",
  },
  {
    name: "External ZAFTYS MCP Server & BYOK",
    category: "AI & Automation",
    workflow: "Connects external AI clients and Bring-Your-Own-Key LLM providers at $0 ZAFTYS markup.",
    prerequisites: "Your own API key (OpenAI, Gemini, OpenRouter, or Hugging Face).",
    status: "Live",
  },
  {
    name: "India ULIP (LDB / ICEGATE / VAHAN / Sarathi)",
    category: "Statutory & Port",
    workflow: "Queries container moves, vehicle RC/fitness, and driver license validity.",
    prerequisites: "Requires registered ULIP API credentials in organization settings.",
    status: "Credentials Required",
  },
  {
    name: "DCSA v3.0 Ocean & IATA ONE Record Air (BYOC)",
    category: "EXIM Carriers",
    workflow: "Direct ocean/air milestone tracking and e-AWB/DCSA sync with $0 aggregator markup.",
    prerequisites: "Bring your own carrier API keys (Maersk, Hapag-Lloyd, CMA CGM, DHL, FedEx).",
    status: "Credentials Required",
  },
  {
    name: "Zoho Books, QuickBooks & Xero Presets",
    category: "Accounting & ERP",
    workflow: "One-click cloud accounting sync beyond TallyPrime XML export.",
    prerequisites: "Roadmap preset; currently supported via Tally XML or custom webhook.",
    status: "Planned",
  },
  {
    name: "WheelsEye, LocoNav, Fleetx & Samsara Presets",
    category: "Telematics & GPS",
    workflow: "Native vendor-specific OAuth/polling adapters.",
    prerequisites: "Roadmap presets; currently supported via Generic GPS Webhook ingest.",
    status: "Planned",
  },
  {
    name: "SAP S/4HANA, Oracle & NetSuite EDI",
    category: "Enterprise ERP",
    workflow: "Pre-packaged enterprise EDI & OData connectors.",
    prerequisites: "Scoped during Enterprise onboarding & Schema-Validation PoV.",
    status: "Planned",
  },
];

function statusBadgeClass(status: ConnectorStatus) {
  if (status === "Live") return "bg-emerald-700 text-white hover:bg-emerald-700";
  if (status === "Credentials Required") return "border-sky-600/30 bg-sky-50 text-sky-900";
  return "border-amber-600/30 bg-amber-50 text-amber-900";
}

export default function LogisticsApisPage() {
  const seo = {
    title: "Logistics APIs, TallyPrime & ERP Connectors | ZAFTYS",
    description:
      "Connect ZAFTYS OS with TallyPrime XML, GPS webhooks, ULIP, DCSA v3.0, IATA ONE Record, and BYOK with transparent Live vs. Planned status.",
  };

  return (
    <div className="min-h-screen bg-white font-sans text-navy">
      <SEO
        title={seo.title}
        description={seo.description}
        canonical={paths.technology.apis}
        schema={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "ZAFTYS TMS", path: paths.technology.tms },
            { name: "Connectors & APIs", path: paths.technology.apis },
          ]),
        ]}
      />

      <PageHero
        badge="ZAFTYS OS · Connectors & APIs Hub"
        title="Connect TallyPrime, GPS hardware, and carriers without guesswork."
        description="Every integration below is labeled honestly by current readiness: Live today, Credentials Required (BYOC/ULIP), or Planned on our roadmap."
        imageSrc={heroTechnology}
        imageAlt="ZAFTYS OS Connectors, Webhooks, and ERP Integration Hub"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="accent" size="lg" className="font-semibold">
            <Link to={`${paths.contact}?intent=api`}>
              Scope Enterprise Connector <ArrowRight className="ml-2" size={16} />
            </Link>
          </Button>
          <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
            <a href={`${externalLinks.app}/request-access`} target="_blank" rel="noopener noreferrer">
              <KeyRound className="mr-2" size={16} /> Request $0 TMS Access
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="section-padding bg-surface">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Verified Connector Matrix
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-navy md:text-3xl">
                Transparent status across accounting, GPS, EXIM, and ERP
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-emerald-700 text-white hover:bg-emerald-700">Live</Badge>
              <Badge variant="outline" className="border-sky-600/30 bg-sky-50 text-sky-900">
                Credentials Required
              </Badge>
              <Badge variant="outline" className="border-amber-600/30 bg-amber-50 text-amber-900">
                Planned
              </Badge>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-5 py-3.5 text-xs uppercase tracking-wider">Connector</th>
                  <th scope="col" className="px-5 py-3.5 text-xs uppercase tracking-wider">Category</th>
                  <th scope="col" className="px-5 py-3.5 text-xs uppercase tracking-wider">Supported Workflow</th>
                  <th scope="col" className="px-5 py-3.5 text-xs uppercase tracking-wider">Prerequisites</th>
                  <th scope="col" className="px-5 py-3.5 text-xs uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {connectors.map((c) => (
                  <tr key={c.name}>
                    <td className="px-5 py-4 font-heading font-bold text-navy">{c.name}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs font-semibold text-primary">{c.category}</td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-navy/85">{c.workflow}</td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-muted-foreground">{c.prerequisites}</td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <Badge
                        variant={c.status === "Live" ? "default" : "outline"}
                        className={statusBadgeClass(c.status)}
                      >
                        {c.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Plug,
                title: "Zero Aggregator Markup (BYOC)",
                body: "Bring your own DCSA v3.0, IATA ONE Record, or LLM API keys with $0 ZAFTYS per-call markup.",
              },
              {
                icon: Webhook,
                title: "HMAC-Signed Webhooks",
                body: "Every outbound webhook payload carries cryptographic signatures and tenant-scoped RBAC permissions.",
              },
              {
                icon: ShieldCheck,
                title: "PostgreSQL FORCE RLS",
                body: "API tokens and webhook secrets are isolated strictly per organization inside PostgreSQL.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-white p-6">
                <item.icon size={20} className="mb-3 text-accent" />
                <h3 className="font-heading text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-border bg-navy p-6 text-white sm:flex-row sm:p-8">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-400" />
              <div>
                <h3 className="font-heading text-lg font-bold">Need a custom ERP or GPS integration?</h3>
                <p className="mt-1 text-xs text-slate-300">
                  Share your sample XML/JSON schema with our engineering team during onboarding.
                </p>
              </div>
            </div>
            <Button asChild variant="accent" className="shrink-0 font-semibold">
              <Link to={`${paths.contact}?intent=api`}>Request Integration Scoping</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
