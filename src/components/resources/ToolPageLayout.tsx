import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, Sparkles } from "lucide-react";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MobileHorizontalAdCarousel,
  SidebarAdStack,
  SmartAdSlot,
  StickyAdFirstRail,
} from "@/components/ads/SmartAdSlot";
import { breadcrumbSchema, faqSchema, webToolApplicationSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";
import { paths } from "@/lib/site-paths";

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
  children: ReactNode;
};

/**
 * Shared Zone B layout for all /free-tools/* no-login tools.
 * Protects above-the-fold purity, CLS=0 ad reservations, 400-600 word AdSense guide, and FAQ schema.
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
  children,
}: ToolPageLayoutProps) {
  const canonical = `${paths.freeTools}/${slug}`;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 print:min-h-0 print:bg-white print:pt-0">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical={canonical}
        schema={[
          webToolApplicationSchema({ slug, name, description: seoDescription }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: paths.resources },
            { name: "Free Tools", path: paths.freeTools },
            { name, path: canonical },
          ]),
        ]}
      />

      <section className="border-b border-border bg-white pb-10 pt-6 md:pt-8 print:hidden">
        <div className="container mx-auto container-padding max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-primary">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={paths.resources} className="hover:text-primary">Resources</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={paths.freeTools} className="hover:text-primary">Free Tools</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-navy">{name}</li>
            </ol>
          </nav>

          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              Free Tool · No Login Required
            </Badge>
            <Badge variant="outline" className="text-navy">
              Runs Locally in Browser
            </Badge>
          </div>

          <h1 className="max-w-4xl font-heading text-2xl font-bold leading-tight text-navy md:text-4xl">
            {h1}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-navy/75 md:text-base">
            {subtitle}
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12 print:py-0">
        <div className="container mx-auto container-padding max-w-7xl print:max-w-none print:px-0">
          <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_18rem] print:block">
            <div className="min-w-0">
              {/* Primary Interactive Tool Widget - Above the Fold, Zero Ads */}
              <div className="rounded-2xl border border-border bg-white p-5 shadow-sm md:p-7 print:rounded-none print:border-0 print:p-0 print:shadow-none">
                {children}
              </div>

              {/* Contextual Conversion Strip Directly Below Tool Output */}
              <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-[image:var(--gradient-navy-orange)] p-5 text-white shadow-md md:flex-row md:items-center md:p-6 print:hidden">
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 shrink-0 text-cyan" size={20} />
                  <p className="text-sm leading-relaxed text-white/90">{conversionText}</p>
                </div>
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
                  <Button variant="accent" size="sm" className="font-semibold">
                    {conversionCtaLabel} <ArrowRight size={15} className="ml-1.5" />
                  </Button>
                </Link>
              </div>

              {/* Zone B Slot 1 (Desktop only): After-value leaderboard */}
              <div className="hidden xl:flex xl:justify-center print:hidden">
                <SmartAdSlot slotId="post_answer" />
              </div>

              {/* Formula, Statutory Basis & Worked Indian Example (400-600 words) */}
              <article className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8 print:hidden">
                <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <Calculator size={15} /> Formula, Rules & Worked Indian Example
                </div>
                <div className="space-y-6">
                  {guideSections.map((sec) => (
                    <section key={sec.heading}>
                      <h2 className="font-heading text-xl font-bold text-navy">{sec.heading}</h2>
                      <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-navy/85">
                        {sec.paragraphs.map((p) => (
                          <p key={p.slice(0, 40)}>{p}</p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </article>

              {/* Zone B Slot 2: Desktop mid-card; Mobile single 3-slide horizontal auto-scrolling widget */}
              <div className="hidden xl:flex xl:justify-center print:hidden">
                <SmartAdSlot slotId="mid_card" />
              </div>
              <div className="print:hidden">
                <MobileHorizontalAdCarousel />
              </div>

              {/* FAQ Section */}
              <section className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8 print:hidden">
                <h2 className="mb-5 font-heading text-xl font-bold text-navy">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {faqs.map((faq) => (
                    <div key={faq.question} className="rounded-xl border border-border/80 bg-slate-50 p-4">
                      <h3 className="font-heading text-sm font-bold text-navy">{faq.question}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy/80">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Related Tools & Guides */}
              <section className="mt-8 print:hidden">
                <h2 className="mb-4 font-heading text-lg font-bold text-navy">
                  Related Tools & Operational Guides
                </h2>
                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                  {relatedLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="rounded-xl border border-border bg-white p-4 transition-colors hover:border-primary/40"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        {item.kind}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-navy">{item.label}</p>
                    </Link>
                  ))}
                </div>
              </section>

              <p className="mt-8 text-xs leading-relaxed text-muted-foreground print:hidden">
                <strong>Scope Note:</strong> All calculations and operational templates run locally in your browser without login. Indicative outputs should be verified against your vehicle RC, GSTIN records, and applicable MoRTH/CGST notifications.
              </p>
            </div>

            {/* Desktop sticky sidebar (full-height grid track so .sticky-rail stays pinned for entire page) */}
            <aside className="hidden xl:block print:hidden">
              <StickyAdFirstRail>
                <SidebarAdStack />
                <div className="rounded-md border border-border bg-white px-3 py-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Automate in TMS
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-navy/75">
                    Print Studio, fleet & billing from ₹2,999/mo (5 seats).
                  </p>
                  <Link
                    to={paths.pricing}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    View Pricing <ArrowRight size={12} />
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
