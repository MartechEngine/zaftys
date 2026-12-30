import { Link } from "react-router-dom";
import { ArrowRight, Download, KeyRound, Plug, Webhook } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { TmsCorePlatformStage } from "@/components/tms/TmsCorePlatformStage";
import { AgenticSurfacesBand } from "@/components/AgenticSurfacesBand";
import { AgentChatMediaPair } from "@/components/AgentChatMediaPair";
import { paths } from "@/lib/site-paths";
import { externalLinks } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { pageSeo } from "@/lib/page-seo";
import { pageHeroAlts } from "@/lib/page-heroes";
import { technologyHubCopy } from "@/lib/technology-hub-copy";
import {
  breadcrumbSchema,
  faqPageSchema,
  organizationSchema,
  softwareApplicationSchema,
} from "@/lib/schema";
import heroTechnology from "@/assets/hero-technology.webp";

const c = technologyHubCopy;

const connectorHighlights = [
  {
    name: "TallyPrime XML Voucher Export",
    detail: "Balanced GTA GST, TDS 194C & party ledgers exported directly for TallyPrime.",
    status: "Live" as const,
  },
  {
    name: "GPS & HMAC Webhooks",
    detail: "Standard REST ingest for truck pings plus signed outbound trip/POD webhooks.",
    status: "Live" as const,
  },
  {
    name: "ULIP, DCSA v3.0 & ONE Record (BYOC)",
    detail: "Plug in your own statutory or ocean/air carrier API keys at $0 markup.",
    status: "Credentials Required" as const,
  },
  {
    name: "Zoho, QuickBooks, Samsara & SAP EDI",
    detail: "Pre-packaged vendor presets & enterprise EDI scoped during onboarding.",
    status: "Planned" as const,
  },
];

function badgeStyle(status: "Live" | "Credentials Required" | "Planned") {
  if (status === "Live") return "bg-emerald-700 text-white hover:bg-emerald-700";
  if (status === "Credentials Required") return "border-sky-600/30 bg-sky-50 text-sky-900";
  return "border-amber-600/30 bg-amber-50 text-amber-900";
}

const Technology = () => (
  <div className="min-h-screen bg-background font-sans">
    <SEO
      title={pageSeo.technology.title}
      description={pageSeo.technology.description}
      canonical={paths.technology.tms}
      image="/images/og/zaftys-tms.png"
      schema={[
        organizationSchema,
        softwareApplicationSchema,
        faqPageSchema([...c.faqs]),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "ZAFTYS TMS", path: paths.technology.tms },
        ]),
      ]}
    />

    {/* 1. Hero */}
    <PageHero
      badge={c.hero.badge}
      title={c.hero.h1}
      description={c.hero.lead}
      imageSrc={heroTechnology}
      imageAlt={pageHeroAlts.technology}
    >
      <CTAGroup className="justify-start sm:justify-start">
        <Button asChild size="lg" variant="accent" className="font-semibold">
          <a href={`${externalLinks.app}/request-access`} target="_blank" rel="noopener noreferrer">
            <KeyRound className="mr-2" size={18} /> Signup ($0 Solo)
          </a>
        </Button>
        <Button asChild size="lg" variant="on-dark-outline" className="font-semibold">
          <a
            href={externalLinks.tmsDesktopWin}
            download
            onClick={() => trackEvent("cta_desktop_download", { placement: "tms-hero", os: "windows" })}
          >
            <Download className="mr-2" size={18} /> Download for Windows
          </a>
        </Button>
        <Button asChild size="lg" variant="on-dark-outline" className="font-semibold">
          <Link to={paths.pricing}>See Pricing</Link>
        </Button>
        <Button asChild size="lg" variant="on-dark-outline" className="font-semibold">
          <Link to={paths.login}>Login</Link>
        </Button>
      </CTAGroup>
      <p className="mt-4 text-xs text-white/80">
        0% per-trip commission across Domestic &amp; EXIM. Compare against{" "}
        <Link to={paths.compare.vsSuperProcure} className="font-semibold text-white underline hover:text-accent-light">
          SuperProcure
        </Link>{" "}
        or explore{" "}
        <Link to={paths.nanC} className="font-semibold text-white underline hover:text-accent-light">
          NAN-C Local AI
        </Link>
        .
      </p>
    </PageHero>

    {/* 2. Scale Strip + Domestic / User Types / Country-Aware Clarity */}
    <section className="border-t border-border bg-white py-10">
      <div className="container mx-auto container-padding max-w-6xl">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {c.scaleStrip.map((item) => (
            <div key={item.label} className="rounded-xl border border-border bg-surface/60 px-3 py-3 text-center">
              <p className="font-heading text-xl font-bold text-navy md:text-2xl">{item.value}</p>
              <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-accent">Domestic Logistics</p>
            <h2 className="mt-1 font-heading text-base font-bold text-navy">
              Built for Road FTL, PTL &amp; Multi-Branch Fleets
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Purpose-built Agentic TMS for domestic dispatch, owned/attached trucks, brokered loads, and party ledgers, connected to EXIM on the same spine when needed.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-accent">User Types</p>
            <h2 className="mt-1 font-heading text-base font-bold text-navy">
              Admin &amp; Dispatcher Role Workspaces
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Admins control rate locks, GST billing, margin floors, and Kill-Switch policies. Dispatchers run indents, 5-Rule Gate checks, live tracking, and LR printing.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-accent">Country-Aware Engine</p>
            <h2 className="mt-1 font-heading text-base font-bold text-navy">
              Localized Tax, Compliance &amp; Trade Rules
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Adapts statutory rules by operating country: India GTA GST, TDS 194C, e-Way Bill, LR/Bilty, and TallyPrime XML, plus multi-currency VAT/Incoterms on EXIM.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* 3. Interactive Core Platform Stage (replaces bloated 8-block module wall) */}
    <TmsCorePlatformStage />

    {/* 4. Prominent Upsell Spotlight: Connectors & APIs Hub (/zaftys-tms/apis) */}
    <section id="connectors" className="section-padding border-t border-border bg-white">
      <div className="container mx-auto container-padding max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
              <Plug size={14} className="text-accent" />
              Team &amp; Enterprise Upsell · Connectors
            </div>
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Plug into your existing TallyPrime, GPS &amp; carrier stack.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Keep your accounting software, truck GPS hardware, and ocean/air carrier contracts. Every connector is labeled honestly as Live, Credentials Required (BYOC), or Planned.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="accent" size="lg" className="font-semibold">
                <Link to={paths.technology.apis}>
                  Open Connectors &amp; APIs Hub <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
              <Button asChild variant="outline-brand" size="lg" className="font-semibold">
                <Link to={`${paths.contact}?intent=api`}>Scope Integration</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {connectorHighlights.map((item) => (
              <div key={item.name} className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5">
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <Webhook size={16} className="shrink-0 text-accent" />
                    <Badge
                      variant={item.status === "Live" ? "default" : "outline"}
                      className={badgeStyle(item.status)}
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <h3 className="font-heading text-sm font-bold text-navy">{item.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* 5. 1-Push TranZfort Overflow & Driver Hiring Bridge */}
    <section className="border-t border-border bg-navy py-10 text-white">
      <div className="container mx-auto container-padding flex max-w-6xl flex-col items-start justify-between gap-5 md:flex-row md:items-center">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-light">
            Connected 0% Load Network &amp; Driver Hiring
          </p>
          <h2 className="mt-1 font-heading text-xl font-bold md:text-2xl">
            1-Push TranZfort Overflow &amp; Driver Hiring Desk (/network/jobs).
          </h2>
          <p className="mt-1.5 text-sm text-gray-300">
            TranZfort and ZAFTYS TMS are separate systems connected by 1-push overflow publishing at 0.00% commission. Driver Hiring is live inside TMS (/network/jobs); TranZfort mobile driver discovery rolls out in v2.2.
          </p>
        </div>
        <Button asChild variant="on-dark-outline" size="lg" className="shrink-0">
          <Link to={paths.network.tranzfort}>
            Explore TranZfort (0%) <ArrowRight className="ml-2" size={16} />
          </Link>
        </Button>
      </div>
    </section>

    {/* 6. Multi-Surface Delivery + Desktop/Mobile Chat */}
    <AgenticSurfacesBand />

    <section className="section-padding border-t border-border bg-white">
      <div className="container mx-auto container-padding max-w-6xl">
        <AgentChatMediaPair
          heading="Agentic TMS on desktop and mobile"
          subcopy="Exception-driven Agentic TMS workflows backed by deterministic checks and human Confirm Cards across wide desk monitors and vertical phones."
        />
      </div>
    </section>

    {/* 7. FAQs + Clean Final CTA */}
    <section className="section-padding border-t border-border bg-surface">
      <div className="container mx-auto container-padding max-w-3xl">
        <h2 className="mb-8 text-center font-heading text-2xl font-bold text-navy md:text-3xl">
          ZAFTYS TMS FAQs
        </h2>
        <div className="space-y-4">
          {c.faqs.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-border bg-white p-6">
              <h3 className="font-heading text-sm font-bold text-navy">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-navy py-16 text-white md:py-20">
      <div className="container mx-auto container-padding text-center">
        <h2 className="mx-auto max-w-2xl font-heading text-3xl font-bold md:text-4xl">
          {c.finalCta.h2}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-gray-300">{c.finalCta.lead}</p>
        <CTAGroup className="mt-8">
          <Button asChild size="lg" variant="accent" className="font-semibold">
            <a href={`${externalLinks.app}/request-access`} target="_blank" rel="noopener noreferrer">
              <KeyRound className="mr-2" size={18} /> Signup ($0 Solo)
            </a>
          </Button>
          <Button asChild size="lg" variant="on-dark-outline" className="font-semibold">
            <Link to={paths.login}>Login</Link>
          </Button>
          <Button asChild size="lg" variant="on-dark-outline" className="font-semibold">
            <Link to={paths.pricing}>See Pricing ($0 / $79 / $179)</Link>
          </Button>
        </CTAGroup>
      </div>
    </section>
  </div>
);

export default Technology;
