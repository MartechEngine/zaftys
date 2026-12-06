import { Link } from "react-router-dom";
import { ArrowRight, Check, FileText, Printer, Receipt, Shield } from "lucide-react";
import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IntelligenceProductShot } from "@/components/intelligence/IntelligenceVisuals";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

const documentsFaqs = [
  {
    question: "Can I print my own LR number series and company logo on digital bilty software?",
    answer:
      "Yes. Print Studio inside ZAFTYS TMS lets each branch configure its own logo, header, GSTIN, and sequential LR/Bilty number series tied directly to live trips.",
  },
  {
    question: "What is the difference between Bilty, Lorry Receipt (LR), and Consignment Note?",
    answer:
      "In Indian road transport they refer to the same operational contract of carriage issued by a Goods Transport Agency (GTA) under CGST Rule 54, documenting consignor, consignee, vehicle, weight, and freight terms (Paid, To-Pay, or TBB).",
  },
  {
    question: "Can I generate an LR PDF right now without creating an account?",
    answer:
      "Yes. Use our Free Online LR / Bilty PDF Maker under /free-tools/lr-bilty-generator with zero login. Everything runs locally in your browser.",
  },
] as const;

export default function Documents() {
  return (
    <div className="min-h-screen bg-white pt-24">
      <SEO
        title={pageSeo.documents.title}
        description={pageSeo.documents.description}
        canonical={paths.documents}
        schema={[
          faqSchema(documentsFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Documents & Print Studio", path: paths.documents },
          ]),
        ]}
      />

      <section className="bg-navy py-16 text-white md:py-24">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Badge variant="outline" className="mb-4 border-silver/40 text-silver">
                Documents & Print Studio · Included in ZAFTYS TMS
              </Badge>
              <h1 className="font-heading text-3xl font-bold leading-tight md:text-5xl">
                Bilty, LR & Goods Receipt software tied directly to your trips.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">
                Eliminate missing PODs and delayed billing. Generate branded LRs, Biltys, and GRs inside ZAFTYS TMS—or create an instant printable PDF free without logging in.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to={paths.tools.lrBiltyGenerator}>
                  <Button variant="on-dark" size="lg" className="font-semibold">
                    Try Free LR / Bilty Maker (No Login) <ArrowRight size={16} className="ml-2" />
                  </Button>
                </Link>
                <Link to={paths.pricing}>
                  <Button variant="on-dark-outline" size="lg" className="font-semibold">
                    Unlock Print Studio (₹2,999/mo)
                  </Button>
                </Link>
              </div>
            </div>
            <IntelligenceProductShot
              src="/images/tms/2026-print-studio.webp"
              videoSrc="/media/tms-print-studio.webm"
              alt="ZAFTYS Print Studio live LR preview with templates and branding controls"
              caption="Print Studio · real capture from app.zaftys.com"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Printer,
                title: "A4, Thermal & 3-Copy Ready",
                body: "Generate Consignor, Consignee, Driver, and Office copies formatted cleanly for A4 laser, 2-up A5, or thermal printers.",
              },
              {
                icon: FileText,
                title: "Own Number Series",
                body: "Configure branch-wise prefixes, custom logos, and automatic sequential LR/Bilty numbering.",
              },
              {
                icon: Receipt,
                title: "Paid / To-Pay / TBB & GST",
                body: "Structured freight basis, HSN 996511, and configurable 5% RCM vs 18% Forward Charge templates.",
              },
              {
                icon: Shield,
                title: "Trip-to-Invoice Link",
                body: "Attach ePOD scans to each LR so accounts can close freight bills and party ledgers without paper chase.",
              },
            ].map((item) => (
              <Card key={item.title} className="border border-border bg-white">
                <CardHeader>
                  <item.icon className="mb-2 text-primary" size={24} />
                  <CardTitle className="text-lg text-navy">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 overflow-x-auto rounded-xl border border-border bg-white p-6">
            <h2 className="mb-4 font-heading text-xl font-bold text-navy">
              Free No-Login LR Maker vs. Print Studio inside ZAFTYS TMS
            </h2>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-navy">
                  <th className="py-3 pr-4">Capability</th>
                  <th className="py-3 pr-4">Free LR Maker (`/free-tools`)</th>
                  <th className="py-3">Print Studio (`ZAFTYS TMS ₹2,999/mo`)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {[
                  ["Login Required", "Zero login — browser local", "Role-based 5-seat workspace"],
                  ["3-Copy Printable PDF", "Included", "Included + custom company logo & branding"],
                  ["Auto Branch LR Number Series", "Manual entry", "Automated sequential series"],
                  ["Party Ledger, ePOD & GST Billing", "—", "1-click LR-to-Invoice & party ledger"],
                  ["NAN-C Bilty/POD OCR", "—", "Included (1,000 monthly credits + BYOK)"],
                ].map(([cap, freeVal, tmsVal]) => (
                  <tr key={cap}>
                    <td className="py-3 pr-4 font-medium text-navy">{cap}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{freeVal}</td>
                    <td className="py-3 font-medium text-navy">
                      <span className="inline-flex items-center gap-1.5">
                        <Check size={14} className="text-emerald-600" /> {tmsVal}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-muted-foreground">
              <strong>Scope Clarity Note:</strong> Operational document templates are configurable to your GST, RCM, and FCM rules; final statutory and tax validation remains tenant-verified.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container mx-auto container-padding max-w-3xl">
          <h2 className="mb-6 font-heading text-2xl font-bold text-navy">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {documentsFaqs.map((faq) => (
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
