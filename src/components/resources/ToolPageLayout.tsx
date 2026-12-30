import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Calculator, ChevronRight, Sparkles } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import {
  MobileHorizontalAdCarousel,
  SidebarAdStack,
  SmartAdSlot,
  StickyAdFirstRail,
} from "@/components/ads/SmartAdSlot";
import { breadcrumbSchema, faqSchema, webToolApplicationSchema, webToolHowToSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";
import { freeToolsCatalog } from "@/lib/free-tools-catalog";
import { defaultToolTheme, toolThemeBySlug } from "@/lib/tools/tool-themes";
import { paths } from "@/lib/site-paths";
import type { AdContext } from "@/lib/ad-slots-config";

export type ToolGuideSection = {
  heading: string;
  paragraphs: readonly string[];
};

export type ToolFaqItem = {
  question: string;
  answer: string;
};

type ToolPageLayoutProps = {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  conversionText: string;
  conversionCtaLabel: string;
  conversionCtaTo: string;
  guideSections: readonly ToolGuideSection[];
  faqs: readonly ToolFaqItem[];
  relatedLinks: readonly { label: string; to: string; kind: "Tool" | "Guide" | "Platform" }[];
  /** Optional overrides for /tools/* global hub (defaults to /free-tools). */
  hubPath?: string;
  hubLabel?: string;
  catalog?: readonly { slug: string; title: string; to: string; icon: LucideIcon }[];
  switcherLabels?: Record<string, string>;
  locale?: string;
  toolbarExtra?: ReactNode;
  children: ReactNode;
};

const shortSwitcherLabelBySlug: Record<string, string> = {
  "lr-bilty-generator": "LR / Bilty PDF",
  "32ft-container-load-calculator": "32ft Load",
  "axle-load-gvw-calculator": "Axle & GVW",
  "diesel-escalation-calculator": "Diesel Clause",
  "freight-rate-calculator": "Freight & PTKM",
  "eway-bill-validity-calculator": "e-Way Validity",
  "odc-permit-trailer-matcher": "ODC & Trailer",
  "trip-profit-calculator": "Trip Profit",
};

const kindColorClass: Record<"Tool" | "Guide" | "Platform", { bar: string; label: string }> = {
  Tool: { bar: "from-sky-500 to-indigo-600", label: "text-sky-700" },
  Guide: { bar: "from-emerald-500 to-teal-600", label: "text-emerald-700" },
  Platform: { bar: "from-orange-500 to-amber-500", label: "text-orange-600" },
};

function ChassisScrew({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute flex h-3 w-3 items-center justify-center rounded-full border border-[#0a0d13] bg-gradient-to-b from-[#475368] to-[#1d2330] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_1px_2px_rgba(0,0,0,0.75)] print:hidden ${className}`}
    >
      <span className="h-[1.5px] w-2 rotate-[-35deg] bg-[#0a0d13]" />
    </span>
  );
}

/**
 * Shared Zone B layout for all /free-tools/* individual utilities:
 * Clean light Silver & Navy editorial webpage surrounding a dark matte skeuomorphic hardware tool chassis.
 * Protects above-the-fold purity, CLS=0 ad reservations, 400-600 word AdSense guide, FAQ schema, and clean A4 printing.
 */
export function ToolPageLayout({
  slug,
  name,
  seoTitle,
  seoDescription,
  h1,
  subtitle,
  conversionText,
  conversionCtaLabel,
  conversionCtaTo,
  guideSections,
  faqs,
  relatedLinks,
  hubPath = paths.freeTools,
  hubLabel = "Free Tools",
  catalog = freeToolsCatalog,
  switcherLabels = shortSwitcherLabelBySlug,
  locale = "en_IN",
  toolbarExtra,
  children,
}: ToolPageLayoutProps) {
  const canonical = `${hubPath}/${slug}`;
  const currentTool = catalog.find((t) => t.slug === slug);
  const currentTheme = toolThemeBySlug[slug] ?? defaultToolTheme;
  const CurrentIcon = currentTool?.icon ?? Calculator;

  const howTo = webToolHowToSchema({
    slug,
    name,
    description: seoDescription,
    hubPath,
    steps: guideSections,
  });
  const isGlobal = locale === "en_US";
  const adContext: AdContext = isGlobal
    ? "global_exim"
    : /32ft-container|axle-load|freight-rate|odc-permit|diesel-escalation/.test(slug.toLowerCase())
      ? "ftl_freight"
      : /lr-bilty|gst|tds|eway|invoice|packing|challan|rcm/.test(slug.toLowerCase())
        ? "compliance_docs"
        : "default";

  return (
    <div className="min-h-screen bg-surface pt-20 md:pt-24 print:min-h-0 print:bg-white print:pt-0">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical={canonical}
        locale={locale}
        schema={[
          webToolApplicationSchema({
            slug,
            name,
            description: seoDescription,
            hubPath,
            priceCurrency: locale === "en_US" ? "USD" : "INR",
          }),
          ...(howTo ? [howTo] : []),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: paths.resources },
            { name: hubLabel, path: isGlobal ? paths.freeTools : hubPath },
            { name, path: canonical },
          ]),
        ]}
      />

      {/* Light Silver & Navy Editorial Header + Quick 8-Tool Switcher */}
      <section className="border-b border-border bg-white pb-6 pt-5 shadow-sm md:pb-8 md:pt-7 print:hidden">
        <div className="container mx-auto container-padding max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="font-medium text-navy/80 hover:text-navy hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={12} className="text-slate-400" />
              </li>
              <li>
                <Link to={paths.resources} className="font-medium text-navy/80 hover:text-navy hover:underline">
                  Resources
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={12} className="text-slate-400" />
              </li>
              <li>
                <Link to={isGlobal ? paths.freeTools : hubPath} className="font-medium text-navy/80 hover:text-navy hover:underline">
                  {hubLabel}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={12} className="text-slate-400" />
              </li>
              <li className={`font-bold ${currentTheme.lightBadgeTextClass}`}>{name}</li>
            </ol>
          </nav>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div
              className={`${currentTheme.lightIconBgClass} flex h-14 w-14 shrink-0 items-center justify-center rounded-xl`}
            >
              <CurrentIcon size={25} />
            </div>
            <div className="min-w-0">
              <p className={`mb-1.5 text-xs font-bold uppercase tracking-wider ${currentTheme.lightBadgeTextClass}`}>
                {currentTheme.category} · No Login Required · Browser-Local
              </p>

              <h1 className="max-w-4xl font-heading text-2xl font-bold leading-tight text-navy md:text-4xl [text-wrap:balance]">
                {h1}
              </h1>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-base">
                {subtitle}
              </p>
            </div>
          </div>

          {/* Light Silver & Navy Horizontal Tool Switcher */}
          <div className="mt-6">
            <nav
              aria-label="Switch between free logistics tools"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-xl border border-border bg-surface p-1.5"
            >
              {catalog.map((tool) => {
                const isActive = tool.slug === slug;
                const Icon = tool.icon;
                const toolTheme = toolThemeBySlug[tool.slug] ?? defaultToolTheme;
                return (
                  <Link
                    key={tool.slug}
                    to={tool.to}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? toolTheme.lightActiveBtnClass
                        : "border-transparent bg-white text-slate-700 hover:border-border hover:text-navy"
                    }`}
                  >
                    <Icon size={13} className={isActive ? "text-white" : toolTheme.lightBadgeTextClass} />
                    <span>{switcherLabels[tool.slug] ?? tool.title}</span>
                  </Link>
                );
              })}
            </nav>
            {toolbarExtra ? <div className="mt-3">{toolbarExtra}</div> : null}
          </div>
        </div>
      </section>

      <section className="py-7 md:py-10 print:py-0">
        <div className="container mx-auto container-padding max-w-7xl print:max-w-none print:px-0">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_17.5rem] xl:grid-cols-[minmax(0,1fr)_18.5rem] print:block">
            <div className="min-w-0">
              {/* Dark Matte Tactile Skeuomorphic Hardware Unit (Strictly Scoped to the Tool Itself) */}
              <div
                data-clarity-mask="true"
                className="hw-workbench-canvas hw-tool-housing relative overflow-x-clip rounded-2xl px-5 pb-6 pt-7 sm:px-7 sm:pb-7 sm:pt-8 lg:px-8 lg:pb-8 lg:pt-9 print:overflow-visible print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-slate-700/70 via-slate-400/60 to-slate-700/70 print:hidden"
                />
                <ChassisScrew className="left-2.5 top-3" />
                <ChassisScrew className="right-2.5 top-3" />
                <ChassisScrew className="bottom-2.5 left-2.5" />
                <ChassisScrew className="bottom-2.5 right-2.5" />
                <div
                  aria-hidden="true"
                  className="hw-speaker-grille pointer-events-none absolute right-8 top-3 hidden h-3 w-20 rounded border border-[#252e3e] sm:block print:hidden"
                />
                {children}
              </div>

              {/* Clean Zaftys Navy 4-Pillar Conversion Deck (Light Page Chrome) */}
              <div className="mt-7 rounded-2xl border border-[#1d345c] bg-gradient-to-r from-[#0d1e3a] to-[#1a335e] p-5 text-white shadow-md md:p-6 print:hidden">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/20 text-accent-light">
                      <Sparkles size={18} />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-100">{conversionText}</p>
                  </div>
                  <Button asChild variant="accent" className="w-full sm:w-auto">
                    <Link
                      to={conversionCtaTo}
                      onClick={() =>
                        trackEvent("tool_result_cta_click", {
                          tool_slug: slug,
                          cta_target: conversionCtaTo,
                        })
                      }
                      className="shrink-0"
                    >
                      {conversionCtaLabel} <ArrowRight size={15} className="ml-1.5" />
                    </Link>
                  </Button>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-3.5 text-xs text-slate-200">
                  <span className="font-bold uppercase tracking-wider text-accent-light">Explore ZAFTYS:</span>
                  <Link
                    to={paths.technology.tms}
                    className="font-semibold text-white/90 hover:text-white hover:underline"
                    onClick={() => trackEvent("tool_result_cta_click", { tool_slug: slug, cta_target: paths.technology.tms })}
                  >
                    ZAFTYS TMS ($0 Solo)
                  </Link>
                  <Link
                    to={paths.nanC}
                    className="font-semibold text-white/90 hover:text-white hover:underline"
                    onClick={() => trackEvent("tool_result_cta_click", { tool_slug: slug, cta_target: paths.nanC })}
                  >
                    NAN-C Local AI
                  </Link>
                  <Link
                    to={paths.network.tranzfort}
                    className="font-semibold text-white/90 hover:text-white hover:underline"
                    onClick={() => trackEvent("tool_result_cta_click", { tool_slug: slug, cta_target: paths.network.tranzfort })}
                  >
                    TranZfort (0% Loads &amp; Driver Hiring)
                  </Link>
                  <Link
                    to={paths.logistics.corridors}
                    className="font-semibold text-white/90 hover:text-white hover:underline"
                    onClick={() => trackEvent("tool_result_cta_click", { tool_slug: slug, cta_target: paths.logistics.corridors })}
                  >
                    40 Pan-India Corridors
                  </Link>
                </div>
              </div>

              {/* Zone B Slot 1 (Laptop & Desktop lg+): After-value leaderboard */}
              <div className="hidden lg:flex lg:justify-center print:hidden">
                <SmartAdSlot slotId="post_answer" context={adContext} />
              </div>

              {/* Formula, Statutory Basis & Worked Indian Example (Light Editorial Card) */}
              <article className="mt-8 rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6 md:p-8 print:hidden">
                <div className={`mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${currentTheme.lightBadgeTextClass}`}>
                  <Calculator size={15} />{" "}
                  {isGlobal ? "Formula, Standards & Export Guidance" : "Formula, Rules & Worked Indian Example"}
                </div>
                <div className="space-y-6">
                  {guideSections.map((sec) => (
                    <section key={sec.heading}>
                      <h2 className="font-heading text-xl font-bold text-navy">{sec.heading}</h2>
                      <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-slate-600">
                        {sec.paragraphs.map((p, pIdx) => (
                          <p key={`${sec.heading}-${pIdx}`}>{p}</p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </article>

              {/* Zone B Slot 2: Laptop/Desktop mid-card; Mobile horizontal widget */}
              <div className="hidden lg:flex lg:justify-center print:hidden">
                <SmartAdSlot slotId="mid_card" context={adContext} />
              </div>
              <div className="print:hidden">
                <MobileHorizontalAdCarousel context={adContext} />
              </div>

              {/* FAQ Section (Light Editorial Card) */}
              <section className="mt-8 rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6 md:p-8 print:hidden">
                <h2 className="mb-5 font-heading text-xl font-bold text-navy">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {faqs.map((faq) => (
                    <div key={faq.question} className="rounded-xl border border-border bg-surface/60 p-4 sm:p-5">
                      <h3 className="font-heading text-sm font-bold text-navy">{faq.question}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Related Tools & Guides (Light Silver & Navy Cards) */}
              <section className="mt-8 print:hidden">
                <h2 className="mb-4 font-heading text-lg font-bold text-navy">
                  Related Tools &amp; Operational Guides
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {relatedLinks.map((item) => {
                    const tone = kindColorClass[item.kind];
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-white p-4 pt-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tone.bar}`}
                        />
                        <div>
                          <span className={`text-[11px] font-bold uppercase tracking-wider ${tone.label}`}>
                            {item.kind}
                          </span>
                          <p className="mt-1 text-sm font-semibold text-navy group-hover:text-primary">
                            {item.label}
                          </p>
                        </div>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-accent">
                          Open <ArrowRight size={13} />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>

              <p className="mt-8 text-xs leading-relaxed text-slate-500 print:hidden">
                <strong className="text-navy">Scope &amp; Privacy Note:</strong> All calculations and templates run locally in your
                browser without login. Draft inputs are saved only in your browser&apos;s{" "}
                <code>localStorage</code> (use Reset to clear anytime) and are masked from session
                replay and analytics.{" "}
                {isGlobal
                  ? "Indicative outputs should be verified against carrier tariffs, customs regulations, and commercial contracts."
                  : "Indicative outputs should be verified against your vehicle RC, GSTIN records, and applicable MoRTH/CGST notifications."}
              </p>
            </div>

            {/* Laptop & Desktop sticky sidebar (full-height grid track so .sticky-rail stays pinned) */}
            <aside className="hidden lg:block print:hidden">
              <StickyAdFirstRail>
                <SidebarAdStack context={adContext} />
                <div className="rounded-xl border border-border bg-white px-4 py-4 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                    {isGlobal ? "Global EXIM Suite" : "Automate in TMS"}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {isGlobal
                      ? `${catalog.length} free browser-local EXIM & dispatch calculators and PDF generators.`
                      : "$0/mo Solo (Domestic & EXIM) + free local NAN-C AI. Team from $79/mo."}
                  </p>
                  <Link
                    to={isGlobal ? paths.freeTools : paths.pricing}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent hover:underline"
                  >
                    {isGlobal ? "Browse All Global Tools" : "View Pricing"} <ArrowRight size={12} />
                  </Link>
                </div>
              </StickyAdFirstRail>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
