import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calculator,
  Check,
  Download,
  FileText,
  Monitor,
  Printer,
  Receipt,
  ScanText,
  Shield,
  Sparkles,
} from "lucide-react";
import SEO from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IntelligenceProductShot } from "@/components/intelligence/IntelligenceVisuals";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { externalLinks, WHATSAPP_TMS_FREE_VERIFY_MESSAGE } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { pageSeo } from "@/lib/page-seo";
import { paths } from "@/lib/site-paths";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import heroResources from "@/assets/hero-resources.webp";

const documentLifecycle = [
  {
    step: "01",
    title: "Auto-Issue 3-Copy LR",
    body: "Create a trip in ZAFTYS TMS and print Consignor, Consignee, Driver/POD, and Office copies on A4, 2-up A5, or Thermal printers with branch-wise sequential numbering.",
  },
  {
    step: "02",
    title: "Built-In GST & e-Way",
    body: "Enforce CGST Rule 54, SAC 996511, Paid / To-Pay / TBB freight terms, and 5% RCM vs 18% Forward Charge declarations so shipper AP never rejects your bill.",
  },
  {
    step: "03",
    title: "NAN-C ePOD Extraction",
    body: "Capture signed POD photos from drivers and let NAN-C OCR extract LR numbers, unloading remarks, and shortage notes with explicit human approval.",
  },
  {
    step: "04",
    title: "1-Click Freight Invoice",
    body: "Convert approved LRs directly into consolidated GST freight bills, party ledgers, TDS 194C records, and Tally-ready exports, zero double data entry.",
  },
] as const;

const capabilities = [
  {
    icon: Printer,
    title: "A4, 2-Up A5 & Thermal Ready",
    body: "Print crisp 3-copy sets on standard A4 laser printers, half-A4 cut sheets, or fast counter thermal printers without misaligned pre-printed forms.",
  },
  {
    icon: FileText,
    title: "Branch-Wise Series & Branding",
    body: "Configure separate prefixes (e.g., BWD-26, PUNE-26), company logos, GSTIN, PAN, and custom terms per branch under centralized HQ control.",
  },
  {
    icon: Receipt,
    title: "GST 5% RCM / 18% FCM & TDS",
    body: "Structured freight basis (Paid, To-Pay, TBB), HSN/SAC 996511, inter-state IGST vs intra-state CGST+SGST splits, and TDS 194C support.",
  },
  {
    icon: ScanText,
    title: "NAN-C Bilty & POD OCR",
    body: "Extract consignor, weight, freight, BL, and POD remarks from phone photos using local NAN-C (4-16 GB / 24-32 GB GPU) for data sovereignty, plus Managed Cloud AI & BYOK on Team ($79/$179/mo).",
  },
  {
    icon: Monitor,
    title: "Offline Counter Printing",
    body: "Transport Nagar Wi-Fi dropped during evening dispatch? Our Windows Desktop App keeps LR printing live locally and syncs cleanly once back online.",
  },
  {
    icon: Shield,
    title: "Trip-to-Invoice Audit Trail",
    body: "Every LR, void/reprint log, ePOD image, and GST invoice stays locked to one Trip ID so accounts closes freight bills in days instead of 45 days.",
  },
] as const;

const relatedDocumentTools = [
  {
    label: "Free Online LR / Bilty PDF & PNG Maker",
    to: paths.tools.lrBiltyGenerator,
    tag: "Zero Login · Instant PDF",
    blurb: "Generate branded 3-copy A4 or 2-up Half-A4 Lorry Receipts right in your browser.",
  },
  {
    label: "GTA GST 5% RCM vs 18% FCM Guide",
    to: "/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide",
    tag: "Tax & ITC",
    blurb: "Verify CGST+SGST vs IGST splits and compare all 3 Indian GTA tax regimes.",
  },
  {
    label: "e-Way Bill Validity Calculator",
    to: paths.tools.ewayBillValidityCalculator,
    tag: "Compliance",
    blurb: "Check exact legal validity (200 km/day normal, 20 km/day ODC) and 8-hr extension windows.",
  },
] as const;

const documentsFaqs = [
  {
    question: "Can I print my own LR number series and company logo on digital bilty software?",
    answer:
      "Yes. Print Studio inside ZAFTYS TMS lets each branch configure its own logo, header, GSTIN, PAN, and automatic sequential LR/Bilty number series tied directly to live trips.",
  },
  {
    question: "Does Print Studio work with Thermal printers and during Transport Nagar Wi-Fi drops?",
    answer:
      "Yes. Print Studio supports A4 3-copy, 2-up Half-A4, and thermal printer formats, plus EXIM Commercial Invoices and Packing Lists. Using the downloadable ZAFTYS TMS Desktop App (included free on $0 Solo, and on Team from $79/mo), your counter keeps printing even offline.",
  },
  {
    question: "What is the difference between Bilty, Lorry Receipt (LR), and Consignment Note?",
    answer:
      "In Indian road transport they refer to the same operational contract of carriage issued by a Goods Transport Agency (GTA) under CGST Rule 54, documenting consignor, consignee, vehicle, weight, and freight terms (Paid, To-Pay, or TBB).",
  },
  {
    question: "Can I generate an LR PDF right now without creating an account?",
    answer:
      "Yes. Use our Free Online LR / Bilty PDF Maker under /free-tools/lr-bilty-generator with zero login. Everything runs locally in your browser with direct PDF and PNG export.",
  },
  {
    question: "How much does Print Studio cost?",
    answer:
      "Print Studio is included free forever in $0 Solo Domestic & International EXIM TMS (with unlimited local NAN-C AI), and scales to 5 seats with Managed Cloud AI + BYOK on Team ($79/mo Domestic · $179/mo International).",
  },
] as const;

export default function Documents() {
  return (
    <div className="min-h-screen bg-white">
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

      <PageHero
        badge="Documents & Trade Print Studio · Included in $0 Solo"
        title="A4, Thermal & 3-Copy Bilty / LR software tied directly to your trips."
        description="Stop losing 30 to 45 days chasing paper PODs or re-typing handwritten biltys into GST invoices. Issue branded branch-wise LRs inside ZAFTYS TMS with NAN-C POD OCR, or create an instant printable PDF free without logging in."
        imageSrc={heroResources}
        imageAlt="ZAFTYS Documents and LR/Bilty Print Studio logistics operations"
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="accent" size="lg" className="font-semibold">
            <Link to={paths.tools.lrBiltyGenerator}>
              Try Free LR / Bilty Maker <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
          <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
            <a href={`${externalLinks.app}/request-access`} target="_blank" rel="noopener noreferrer">
              Signup ($0 Solo) <ArrowRight size={16} className="ml-2" />
            </a>
          </Button>
          <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
            <a
              href={externalLinks.tmsDesktopWin}
              download
              onClick={() => trackEvent("cta_desktop_download", { placement: "documents-hero", os: "windows" })}
            >
              <Download size={16} className="mr-2" /> Desktop (Win)
            </a>
          </Button>
        </div>
      </PageHero>

      <div className="border-b border-border bg-white py-3.5">
        <div className="container mx-auto container-padding flex max-w-6xl flex-wrap gap-2">
          {["A4 · 2-Up A5 · Thermal", "Branch LR Series", "CGST Rule 54 · 5% RCM / 18% FCM", "NAN-C POD OCR"].map(
            (chip) => (
              <span
                key={chip}
                className="rounded-md border border-border bg-slate-50 px-2.5 py-1 text-xs font-semibold text-navy"
              >
                {chip}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Live Print Studio Walkthrough */}
      <section className="section-padding border-b border-border bg-slate-50">
        <div className="container mx-auto container-padding max-w-5xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Inside ZAFTYS TMS
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
              Live Print Studio Preview: Templates, Branding &amp; 3-Copy LRs
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Preview branded Consignor, Consignee, Driver/POD, and Office copies across A4, 2-up A5, thermal 80mm, and dot-matrix formats before printing.
            </p>
          </div>
          <IntelligenceProductShot
            src="/images/tms/2026-print-studio.webp"
            videoSrc="/media/tms-print-studio.webm"
            alt="ZAFTYS Print Studio live LR preview with templates and branding controls"
            caption="Print Studio · live A4/Thermal LR & Bilty preview in ZAFTYS TMS"
          />
        </div>
      </section>

      {/* 4-Stage Document Lifecycle */}
      <section className="section-padding border-b border-border bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Zero Double Data Entry
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
              From booking counter to paid GST invoice on one record
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {documentLifecycle.map((item) => (
              <article
                key={item.step}
                className="flex flex-col rounded-xl border border-border bg-slate-50 p-5"
              >
                <span className="font-heading text-xs font-bold tracking-[0.2em] text-accent">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Core Capabilities + Comparison Table */}
      <section className="section-padding bg-slate-50">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Built for Indian GTA Desks
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
              Everything your dispatch &amp; accounts desk needs in Print Studio
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => (
              <Card key={item.title} className="border border-border bg-white shadow-sm">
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

          <div className="mt-10 rounded-2xl border border-border bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Verified Print Engine Specification
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold text-navy">
              5 Domestic Document Kinds × 7 Paper Sizes (+ Offline Doc-Series Leasing)
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
              What formats and compliance rules does ZAFTYS Print Studio support? Generate 5 domestic kinds (LR, Bilty, Broker Slip, Memo, Challan) plus EXIM Commercial Invoices and Packing Lists across 7 paper sizes in 1 to 4 labeled copies, with 3 zero-AGPL templates (Classic, Modern, Compact), 4 color accents, and offline branch doc-series leasing.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface/60 p-4">
                <h3 className="font-heading text-sm font-bold text-navy">Document Kinds</h3>
                <ul className="mt-2 flex flex-wrap gap-2 text-xs font-medium text-navy/85">
                  {["Lorry Receipt (LR)", "Bilty", "Broker Slip", "Memo", "Challan", "Commercial Invoice", "Packing List"].map((d) => (
                    <li key={d} className="rounded-md border border-border bg-white px-2.5 py-1">{d}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border bg-surface/60 p-4">
                <h3 className="font-heading text-sm font-bold text-navy">Supported Paper Sizes (7)</h3>
                <ul className="mt-2 flex flex-wrap gap-2 text-xs font-medium text-navy/85">
                  {["A5 Landscape", "A5 Portrait", "A4 Portrait", "A4 2-Up (Cut Line)", "US Letter", "80mm Thermal", "Dot-Matrix A5"].map((s) => (
                    <li key={s} className="rounded-md border border-border bg-white px-2.5 py-1">{s}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Tax &amp; OCR rigor: Integer-paise GTA GST (SAC 996511, RCM 5% / FCM 5·12·18%, GSTR-1 Table 4/8 CSV), TDS § 194C / 194C(6) / 206AA, and 3-stage &ldquo;No LLM Math&rdquo; NAN-C OCR with Null Escape Hatch on blurry scans. Windows Desktop App (Tauri v2) keeps printing live offline.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="overflow-x-auto p-6">
              <h2 className="mb-4 font-heading text-xl font-bold text-navy">
                Free No-Login LR Maker vs. Print Studio inside ZAFTYS TMS
              </h2>
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-navy">
                    <th className="py-3 pr-4">Capability</th>
                    <th className="py-3 pr-4">Free LR Maker (/free-tools)</th>
                    <th className="py-3">Print Studio ($0 Solo TMS / $79-$179 Team)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {[
                    ["Login Required", "Zero login: browser local", "Role-based 5-seat workspace (Cloud + Desktop)"],
                    ["Print Formats", "3-Copy A4, 2-Up Half-A4 PDF & PNG", "A4, 2-Up A5 & Thermal + custom company templates"],
                    ["Branch LR Number Series", "Local browser +1 increment", "Automated branch-wise sequential series & audit log"],
                    ["Offline Counter Printing", "Browser-local", "Offline-resilient Windows Desktop App"],
                    ["Party Ledger, ePOD & GST Billing", ", ", "1-click LR-to-Invoice, 5% RCM / 18% FCM & Tally export"],
                    ["NAN-C Bilty / BL / POD OCR", ", ", "Unlimited free local NAN-C ($0 Solo) + Managed Cloud AI & BYOK on Team"],
                  ].map(([cap, freeVal, tmsVal]) => (
                    <tr key={cap}>
                      <td className="py-3 pr-4 font-medium text-navy">{cap}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{freeVal}</td>
                      <td className="py-3 font-medium text-navy">
                        <span className="inline-flex items-center gap-1.5">
                          <Check size={14} className="shrink-0 text-emerald-600" /> {tmsVal}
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

            {/* Dual Conversion Strip directly below table */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-border bg-navy px-6 py-5 text-white md:flex-row md:items-center">
              <div className="flex items-start gap-2.5">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-accent" />
                <p className="text-sm text-gray-200">
                  Test our formatting free right now, start Print Studio + unlimited local NAN-C <strong>$0/mo Solo</strong>, or scale to 5 seats from <strong>$79/mo</strong> (Domestic) / <strong>$179/mo</strong> (EXIM).
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Button asChild variant="on-dark-outline" size="sm" className="font-semibold">
                  <Link to={paths.tools.lrBiltyGenerator}>
                    Generate Free LR PDF
                  </Link>
                </Button>
                <Button asChild variant="accent" size="sm" className="font-semibold">
                  <Link to={paths.pricing}>
                    See $0 Solo &amp; Team Pricing <ArrowRight size={14} className="ml-1.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Free Document & GST Tools */}
      <section className="section-padding border-t border-border bg-white">
        <div className="container mx-auto container-padding max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Free Logistics Utilities · No Login
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-navy">
                Try our free LR, GST &amp; e-Way Bill tools
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <a
                href="/downloads/zaftys-sample-gst-lr-bilty.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy hover:text-primary hover:underline"
              >
                Sample GST LR PDF ↓
              </a>
              <a
                href="/downloads/zaftys-sample-commercial-invoice-packing-list.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy hover:text-primary hover:underline"
              >
                Sample EXIM Invoice PDF ↓
              </a>
              <Link to={paths.freeTools} className="text-primary hover:underline">
                View all 24 free tools →
              </Link>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {relatedDocumentTools.map((tool) => (
              <Link
                key={tool.to}
                to={tool.to}
                className="group flex flex-col justify-between rounded-xl border border-border bg-slate-50 p-5 transition-all hover:border-primary/40 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="mb-2.5 flex items-center justify-between">
                    <Calculator size={18} className="text-accent" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      {tool.tag}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-navy group-hover:text-primary">
                    {tool.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{tool.blurb}</p>
                </div>
                <span className="mt-4 inline-flex items-center text-xs font-semibold text-primary">
                  Open Free Tool <ArrowRight size={13} className="ml-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding border-t border-border bg-slate-50">
        <div className="container mx-auto container-padding max-w-3xl">
          <h2 className="mb-6 font-heading text-2xl font-bold text-navy">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {documentsFaqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-border bg-white p-5">
                <h3 className="font-heading text-sm font-bold text-navy">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/80">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Conversion Band */}
      <section className="bg-navy py-14 text-white md:py-16">
        <div className="container mx-auto container-padding max-w-4xl text-center">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Ready to retire handwritten bilty books?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-300 md:text-base">
            Book a 15-minute live Print Studio demo with our pan-India dispatch desk, or print your first digital LR free right now.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild variant="accent" size="lg" className="font-semibold">
              <a href={`${externalLinks.app}/request-access`} target="_blank" rel="noopener noreferrer">
                Signup ($0 Solo) <ArrowRight size={16} className="ml-2" />
              </a>
            </Button>
            <Button asChild variant="on-dark-outline" size="lg" className="font-semibold">
              <Link to={paths.tools.lrBiltyGenerator}>
                Try Free LR Maker
              </Link>
            </Button>
            <WhatsAppButton label="WhatsApp Desk" placement="documents-footer" />
          </div>
        </div>
      </section>
    </div>
  );
}
