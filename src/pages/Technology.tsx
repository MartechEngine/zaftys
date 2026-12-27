import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { CTAGroup } from "@/components/CTAGroup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TranZfortAppCta } from "@/components/TranZfortAppCta";
import {
  IntelligenceProductShot,
  IntelligenceStatusLabel,
} from "@/components/intelligence/IntelligenceVisuals";
import { AgenticSurfacesBand } from "@/components/AgenticSurfacesBand";
import { AgentChatMediaPair } from "@/components/AgentChatMediaPair";
import { paths } from "@/lib/site-paths";
import { externalLinks, WHATSAPP_TMS_FREE_VERIFY_MESSAGE, mailtoCompany } from "@/lib/constants";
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

    <PageHero
      badge={c.hero.badge}
      title={c.hero.h1}
      description={c.hero.lead}
      imageSrc={heroTechnology}
      imageAlt={pageHeroAlts.technology}
    >
      <CTAGroup className="justify-start sm:justify-start">
        <WhatsAppButton
          label="WhatsApp to Verify $0 AI TMS"
          message={WHATSAPP_TMS_FREE_VERIFY_MESSAGE}
          placement="tms-hero"
          intent="tms_free_verify"
        />
        <Button asChild size="lg" variant="accent" className="font-semibold">
          <a
            href={mailtoCompany(
              "Verify & Activate ZAFTYS AI TMS ($0 Solo / Team)",
              "Hi ZAFTYS Team,\n\nPlease verify and activate my ZAFTYS AI TMS account.\n\nTrack (Domestic TMS / International EXIM TMS):\nPlan (Solo $0 / Team $79 or $179 / Enterprise):\nCompany:\n",
            )}
          >
            Email to Activate <ArrowRight className="ml-2" size={18} />
          </a>
        </Button>
        <Button asChild size="lg" variant="on-dark-outline">
          <a
            href={externalLinks.tmsDesktopWin}
            download
            onClick={() => trackEvent("cta_desktop_download", { placement: "tms-hero", os: "windows" })}
          >
            <Download className="mr-2" size={18} /> Download for Windows
          </a>
        </Button>
        <Button asChild size="lg" variant="on-dark-outline">
          <Link to={paths.pricing}>
            See Pricing
          </Link>
        </Button>
      </CTAGroup>
      <p className="mt-4 text-xs text-white/80">
        Signup available: contact ZAFTYS via Email or WhatsApp to verify and activate your account (verified TranZfort Suppliers sign in directly to{" "}
        <Link to={paths.login} className="font-semibold text-white underline hover:text-accent-light">
          app.zaftys.com →
        </Link>
        ). Compare against{" "}
        <Link to={paths.compare.superprocure} className="font-semibold text-white underline hover:text-accent-light">
          SuperProcure
        </Link>{" "}
        or meet{" "}
        <Link to={paths.about} className="font-semibold text-white underline hover:text-accent-light">
          ZAFTYS
        </Link>
        .
      </p>
    </PageHero>

    <section className="border-t border-border bg-white py-6">
      <div className="mx-auto w-full max-w-[90rem] px-5 md:px-10 lg:px-14">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {c.scaleStrip.map((item) => (
            <div key={item.label} className="rounded-lg border border-border bg-surface/60 px-3 py-3 text-center">
              <p className="font-heading text-xl font-bold text-navy md:text-2xl">{item.value}</p>
              <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {item.label}
              </p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-6 max-w-5xl overflow-hidden rounded-2xl border border-border bg-[#060d18] shadow-md">
          <video
            src="/media/zaftys-tms-ad-banner.mp4"
            poster="/images/banners/zaftys-tms-ad-banner-poster.webp"
            width={1280}
            height={720}
            className="block aspect-video h-auto w-full"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="ZAFTYS TMS 2026 product tour: Command Center, Dispatch Board, Print Studio, and NAN-C approvals"
          />
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-navy py-8 text-white">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-start justify-between gap-4 px-5 md:flex-row md:items-center md:px-10 lg:px-14">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            Live Bridge · Loads + Driver Hiring · Zero Double Entry
          </p>
          <h2 className="mt-1 font-heading text-xl font-bold md:text-2xl">
            1-Push TranZfort Overflow &amp; Driver Hiring Desk (/network/jobs).
          </h2>
          <p className="mt-1.5 text-sm text-gray-300">
            Push open indents straight to 0.00%-commission TranZfort Super Loads, and post driver vacancies with private DL review and 1-click &ldquo;+ Add to TMS Fleet&rdquo; onboarding.
          </p>
        </div>
        <Button asChild variant="on-dark-outline" size="lg">
          <Link to={paths.network.tranzfort} className="shrink-0">
            Explore TranZfort &amp; Hiring <ArrowRight className="ml-2" size={16} />
          </Link>
        </Button>
      </div>
    </section>

    <section className="border-t border-border bg-surface py-12 md:py-16">
      <div className="mx-auto w-full max-w-[90rem] px-5 md:px-10 lg:px-14">
        <div className="max-w-4xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            {c.truthSpine.eyebrow}
          </p>
          <h2 className="font-heading text-2xl font-bold text-navy md:text-4xl">
            {c.truthSpine.h2}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/85">{c.truthSpine.answer}</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {c.truthSpine.pillars.map((p) => (
            <article key={p.title} className="rounded-xl border border-border bg-white p-6">
              <h3 className="font-heading text-lg font-bold text-navy">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-white">
      <div className="mx-auto w-full max-w-[90rem] px-5 py-12 md:px-10 md:py-16 lg:px-14">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            {c.intro.eyebrow}
          </p>
          <h2 className="font-heading text-3xl font-bold text-navy md:text-4xl md:leading-tight">
            {c.intro.h2}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            {c.intro.lead}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.intro.pillars.map((pillar, i) => (
            <article
              key={pillar.title}
              className="flex flex-col border border-border bg-surface p-6 md:min-h-[200px]"
            >
              <p className="mb-4 font-heading text-xs font-bold tracking-[0.2em] text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-heading text-lg font-bold text-navy">{pillar.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-surface px-5 py-12 md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            {c.workflow.eyebrow}
          </p>
          <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
            {c.workflow.h2}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">{c.workflow.lead}</p>
        </div>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {c.workflow.steps.map((step, i) => (
            <li
              key={step}
              className="flex items-start gap-3 border border-border bg-white p-4"
            >
              <span className="font-heading text-xs font-bold tracking-[0.16em] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-semibold text-navy">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="border-t border-border bg-white">
      <div className="mx-auto w-full max-w-[90rem] px-5 py-12 md:px-10 md:py-16 lg:px-14">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            What ZAFTYS TMS includes
          </p>
          <h2 className="font-heading text-3xl font-bold text-navy md:text-4xl">
            Dispatch, visibility, fleet, and APIs on one spine
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Real screens from ZAFTYS TMS. Unified Domestic Road &amp; International EXIM dispatch, Print Studio, 3D container loading, live GPS &amp; BYOC visibility, and unlimited local NAN-C AI, $0/mo Solo forever, or Team from $79/mo (Domestic) and $179/mo (International).
          </p>
        </div>

        <div className="space-y-20 md:space-y-28">
          {c.modules.map((module, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={module.id}
                id={module.id}
                className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-14"
              >
                <div className={reversed ? "lg:order-2" : undefined}>
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <IntelligenceStatusLabel status={module.status} />
                    <span className="font-heading text-xs font-bold tracking-[0.2em] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-navy md:text-3xl">
                    {module.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                    {module.lead}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {module.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-muted-foreground md:text-[15px]"
                      >
                        <CheckCircle2 className="mt-0.5 shrink-0 text-accent" size={18} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild variant="outline-brand">
                      <Link to={module.cta.path}>
                        {module.cta.label} <ArrowRight className="ml-2" size={16} />
                      </Link>
                    </Button>
                    {"secondaryCta" in module && module.secondaryCta ? (
                      <Button asChild variant="ghost" className="text-navy">
                        <Link to={module.secondaryCta.path}>
                          {module.secondaryCta.label}
                        </Link>
                      </Button>
                    ) : null}
                  </div>
                </div>
                <div className={reversed ? "lg:order-1" : undefined}>
                  <IntelligenceProductShot
                    src={module.image}
                    alt={module.imageAlt}
                    caption={module.caption}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-white px-5 py-12 md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            Zero App Install Required
          </p>
          <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
            7 Zero-Login Public Token Portals
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Share scoped, expiring links directly with shippers, drivers, gate guards, and carriers, no login or app download needed.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {c.publicPortals.map((portal) => (
            <div key={portal.path} className="rounded-xl border border-border bg-surface/60 p-4">
              <p className="font-heading text-xs font-bold text-navy">{portal.name}</p>
              <p className="mt-1 font-mono text-[10px] text-primary">{portal.path}</p>
              <p className="mt-1.5 text-xs leading-snug text-muted-foreground">{portal.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-surface px-5 py-12 md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            {c.buyers.eyebrow}
          </p>
          <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
            {c.buyers.h2}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {c.buyers.items.map((item, i) => (
            <article key={item.title} className="border border-border bg-white p-6">
              <p className="mb-3 font-heading text-xs font-bold tracking-[0.18em] text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-heading text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-navy px-5 py-12 text-white md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
              {c.live.eyebrow}
            </p>
            <h2 className="max-w-xl font-heading text-3xl font-bold">{c.live.h2}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-300">{c.live.lead}</p>
            <ul className="mt-6 space-y-3">
              {c.live.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-accent" size={18} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="accent">
                <Link to={c.live.primary.path}>{c.live.primary.label}</Link>
              </Button>
              <Button asChild variant="on-dark-outline">
                <Link to={c.live.secondary.path}>{c.live.secondary.label}</Link>
              </Button>
            </div>
          </div>
          <IntelligenceProductShot
            src="/images/tms/2026-shipments-lifecycle.webp"
            alt="ZAFTYS TMS Shipments screen with live load status"
            caption="Shipments · trip lifecycle in production"
            className="border-white/15"
          />
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-white px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Product Walkthroughs
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
            Dispatch, Print Studio &amp; NAN-C in Action
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
            Live walkthroughs from ZAFTYS TMS: dispatch board with live One-Push TranZfort overflow, A4/Thermal Print Studio LR/Bilty, and the NAN-C AI copilot.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <IntelligenceProductShot
            src="/images/tms/2026-dispatch-board.webp"
            videoSrc="/media/tms-dispatch.webm"
            alt="ZAFTYS TMS dispatch board with pending own-fleet trips and Post to TranZfort actions"
            caption="Live dispatch board · ZAFTYS TMS"
          />
          <IntelligenceProductShot
            src="/images/tms/2026-print-studio.webp"
            videoSrc="/media/tms-print-studio.webm"
            alt="ZAFTYS Print Studio with live LR preview and document templates"
            caption="Print Studio LR / Bilty · ZAFTYS TMS"
          />
          <IntelligenceProductShot
            src="/images/tms/2026-agent-chat-desktop.webp"
            videoSrc="/media/agent-chat-desktop.webm"
            alt="ZAFTYS TMS agentic chat listing exception shipments that need attention"
            caption="NAN-C Copilot · ZAFTYS TMS"
          />
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-white px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-6xl">
        <AgentChatMediaPair />
      </div>
    </section>

    <AgenticSurfacesBand />

    <section className="border-t border-border bg-white px-5 py-12 md:px-8 md:py-14">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-center font-heading text-2xl font-bold text-navy md:text-3xl">
          TMS FAQs
        </h2>
        <div className="space-y-4">
          {c.faqs.map((faq) => (
            <div key={faq.question} className="border border-border bg-surface p-6">
              <h3 className="font-heading font-bold text-navy">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-border bg-surface px-5 py-12 md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
            {c.related.eyebrow}
          </p>
          <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
            {c.related.h2}
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.related.links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="group border border-border bg-white p-5 transition hover:border-primary/40"
            >
              <h3 className="font-heading text-base font-bold text-navy group-hover:text-primary">
                {link.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{link.blurb}</p>
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary">
                Open <ArrowRight className="ml-1" size={14} />
              </span>
            </Link>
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
          <WhatsAppButton
            label="WhatsApp to Verify Free AI TMS"
            message={WHATSAPP_TMS_FREE_VERIFY_MESSAGE}
            placement="tms-final-cta"
            intent="tms_free_verify"
          />
          <TranZfortAppCta
            label="Verify via TranZfort (Play Store)"
            placement="tms-final-cta"
            variant="on-dark-outline"
          />
          <Button asChild variant="on-dark-outline">
            <Link to={paths.login}>{c.finalCta.secondaryLabel}</Link>
          </Button>
        </CTAGroup>
      </div>
    </section>
  </div>
);

export default Technology;
