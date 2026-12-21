import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle2, Mail, Scale, ShieldCheck } from "lucide-react";
import SEO from "@/components/SEO";
import NotFound from "@/pages/NotFound";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CTAGroup } from "@/components/CTAGroup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { compareByPath } from "@/lib/compare-data";
import { mailtoCompany, WHATSAPP_TMS_FREE_VERIFY_MESSAGE } from "@/lib/constants";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { paths } from "@/lib/site-paths";

const ComparePage = () => {
  const { pathname } = useLocation();
  const data = compareByPath.get(pathname);

  if (!data) return <NotFound />;

  const isHub = pathname === paths.alternatives.tmsIndia;

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title={data.seoTitle}
        description={data.seoDescription}
        canonical={data.path}
        image="/images/og/pricing.png"
        schema={[
          faqPageSchema(data.faqs),
          breadcrumbSchema(
            isHub
              ? [
                  { name: "Home", path: "/" },
                  { name: "ZAFTYS TMS", path: paths.technology.tms },
                  { name: "TMS Alternatives India", path: data.path },
                ]
              : [
                  { name: "Home", path: "/" },
                  { name: "TMS Alternatives", path: paths.alternatives.tmsIndia },
                  { name: data.h1.split(":")[0], path: data.path },
                ],
          ),
        ]}
      />

      {/* Hero */}
      <section className="bg-navy pb-14 pt-28 text-white md:pb-18 md:pt-32">
        <div className="container mx-auto container-padding max-w-5xl">
          <Badge variant="outline" className="mb-4 border-cyan/40 bg-cyan/10 text-cyan">
            {data.badge}
          </Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {data.h1}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-200 md:text-lg">
            {data.lead}
          </p>
          <div className="mt-7">
            <CTAGroup className="justify-start sm:justify-start">
              <WhatsAppButton
                label="WhatsApp for $0 Solo TMS"
                message={WHATSAPP_TMS_FREE_VERIFY_MESSAGE}
                placement={`compare_${data.slug}_wa`}
                intent="tms_free_verify"
              />
              <Button asChild size="lg" variant="accent">
                <Link to={paths.pricing}>
                  Compare USD Pricing <ArrowRight className="ml-2" size={17} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="on-dark-outline">
                <a
                  href={mailtoCompany(
                    `TMS Comparison Inquiry (${data.slug})`,
                    `Hi ZAFTYS Team,\n\nI was reviewing ${data.h1} and want to compare ZAFTYS TMS for our operations.\n\nCompany:\nFleet size / Monthly trips:\nTrack (Domestic / International EXIM):\n`,
                  )}
                >
                  <Mail className="mr-2" size={16} /> Email Desk
                </a>
              </Button>
            </CTAGroup>
          </div>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-5xl">
          <div className="mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
            <Scale size={15} /> Architecture &amp; Pricing Model Comparison
          </div>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-4 font-heading font-bold">Dimension</th>
                  <th className="p-4 font-heading font-bold text-cyan">ZAFTYS / TranZfort</th>
                  <th className="p-4 font-heading font-bold text-gray-200">{data.alternativeName}</th>
                </tr>
              </thead>
              <tbody>
                {data.rows.map((row, idx) => (
                  <tr
                    key={row.dimension}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/80"}
                  >
                    <td className="border-t border-border p-4 font-semibold text-navy">
                      {row.dimension}
                    </td>
                    <td className="border-t border-border p-4 font-medium text-navy/90">
                      {row.zaftys}
                    </td>
                    <td className="border-t border-border p-4 text-muted-foreground">
                      {row.alternative}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-primary" />
            <span>
              <strong>Editorial &amp; Comparison Note (Reviewed Dec 2026):</strong> All product names
              belong to their respective owners. Comparisons reflect publicly understood category
              architectures and ZAFTYS&apos;s published USD pricing ($0 Solo / $79 Dom / $179 EXIM
              Team). Always verify current vendor quotes directly during procurement.
            </span>
          </p>
        </div>
      </section>

      {/* When to Choose Which */}
      <section className="section-padding border-y border-border bg-slate-50">
        <div className="container mx-auto container-padding max-w-5xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="border-primary/30 bg-white">
              <CardContent className="p-6">
                <h2 className="font-heading text-xl font-bold text-navy">
                  Choose ZAFTYS when...
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-navy/85">
                  {data.bestForZaftys.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="border-border bg-white">
              <CardContent className="p-6">
                <h2 className="font-heading text-xl font-bold text-navy">
                  Choose {data.alternativeName} when...
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {data.bestForAlternative.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-slate-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            Comparison reflects general pricing and product models as of December 2026, not vendor-specific quotes. Verify current pricing, features, and contract terms directly with each provider.
          </p>
        </div>
      </section>

      {/* FAQ + Related */}
      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-4xl">
          <h2 className="mb-6 text-center font-heading text-2xl font-bold text-navy md:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {data.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-border bg-surface px-5 py-4"
              >
                <summary className="cursor-pointer list-none font-heading text-base font-bold text-navy flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-primary text-lg leading-none group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-border bg-slate-50 p-6">
            <h3 className="font-heading text-base font-bold text-navy">
              Continue comparing &amp; testing
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {data.relatedLinks.map((lnk) => (
                <Button key={lnk.to} asChild size="sm" variant="outline-brand">
                  <Link to={lnk.to}>
                    {lnk.label} <ArrowRight className="ml-1.5" size={13} />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ComparePage;
