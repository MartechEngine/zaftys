import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { calculateGtaGstRcm } from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

export default function GtaGstRcmCalculator() {
  const [gtaOption, setGtaOption] = useState<"rcm_5" | "fcm_5" | "fcm_18">("rcm_5");
  const [recipientRegistered, setRecipientRegistered] = useState(true);
  const [freightAmount, setFreightAmount] = useState(50000);
  const [copied, setCopied] = useState(false);

  const result = calculateGtaGstRcm({
    gtaOption,
    recipientRegistered,
    freightAmount,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.declaration);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <ToolPageLayout
      slug="gta-gst-rcm-calculator"
      name="GTA GST RCM vs Forward Charge Calculator"
      seoTitle="GTA GST Calculator India: 5% RCM vs 18% Forward Charge | ZAFTYS"
      seoDescription="Check GST applicability on Goods Transport Agency (GTA) freight in India: 5% RCM, 5% FCM without ITC, or 18% FCM with ITC, plus copyable LR declaration."
      h1="GTA GST Calculator: 5% RCM vs. 18% Forward Charge (India)"
      subtitle="Verify who pays GST on road freight (Consignor/Consignee under 5% RCM vs. GTA under 5%/18% Forward Charge), check ITC eligibility, and copy the exact HSN 996511 declaration for your LR/invoice."
      conversionText="Generate GST-ready LRs, Biltys, and party freight invoices automatically inside ZAFTYS Print Studio (₹2,999/mo)."
      conversionCtaLabel="Explore Print Studio"
      conversionCtaTo={paths.documents}
      guideSections={[
        {
          heading: "5% RCM vs. 5% FCM vs. 18% FCM for Indian GTAs",
          paragraphs: [
            "Goods Transport Agencies (HSN 996511) in India operate under three tax routes: (1) 5% Reverse Charge Mechanism (RCM) where a specified GST-registered recipient (factory, company, partnership, society, casual taxable person) pays 5% GST directly and the GTA claims no ITC; (2) 5% Forward Charge (FCM) where the GTA files Annexure V and collects 5% GST without claiming ITC; and (3) 18% Forward Charge (FCM) where the GTA collects 18% GST and claims full ITC on trucks, tyres, and maintenance.",
            "Choosing between 5% RCM and 18% FCM depends on whether your fleet has significant input GST credits (new vehicle purchases, AMC, tyres, insurance) and whether your shippers are corporate manufacturers who can smoothly absorb 18% ITC.",
          ],
        },
        {
          heading: "Worked Example on ₹50,000 Freight Bill",
          paragraphs: [
            "Under 5% RCM, the GTA raises a ₹50,000 bill with ₹0 tax added on the face and prints the RCM declaration; the factory pays ₹2,500 GST directly via RCM challan and claims ₹2,500 ITC. Under 18% Forward Charge, the GTA adds ₹9,000 GST (₹59,000 gross invoice), offsets its own input GST credits, and passes ₹9,000 ITC to the corporate shipper via GSTR-1/2B.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Is 5% RCM or 18% Forward Charge better for a transporter?",
          answer:
            "Small asset-light or broker-led transporters often prefer 5% RCM for simplicity, while asset-heavy fleet owners purchasing new trucks and maintenance services often benefit from 18% Forward Charge so they can claim full ITC.",
        },
        {
          question: "What is the HSN / SAC code for road freight GTA services?",
          answer:
            "SAC 996511 applies to road transport services of goods including letters, parcels, live animals, household & industrial cargo by a Goods Transport Agency.",
        },
      ]}
      relatedLinks={[
        { label: "GTA GST 2026 Deep Compliance Guide", to: "/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide", kind: "Guide" },
        { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator, kind: "Tool" },
        { label: "Documents & Print Studio", to: paths.documents, kind: "Platform" },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-heading text-lg font-bold text-navy">1. GTA & Shipper Tax Profile</h2>
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">GTA Tax Option</label>
              <select
                className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={gtaOption}
                onChange={(e) => setGtaOption(e.target.value as "rcm_5" | "fcm_5" | "fcm_18")}
              >
                <option value="rcm_5">5% RCM — Recipient Pays GST (No ITC to GTA)</option>
                <option value="fcm_5">5% Forward Charge — GTA Pays (No ITC)</option>
                <option value="fcm_18">18% Forward Charge — GTA Pays (Full ITC)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Base Freight Amount (₹)</label>
              <Input type="number" min={0} className="h-11" value={freightAmount} onChange={(e) => setFreightAmount(Number(e.target.value))} />
            </div>
            <label className="flex items-center gap-2.5 rounded-lg border border-border bg-surface p-3 text-xs font-medium text-navy">
              <input
                type="checkbox"
                checked={recipientRegistered}
                onChange={(e) => setRecipientRegistered(e.target.checked)}
                className="h-4 w-4"
              />
              Recipient is a GST-Registered Business / Factory / Body Corporate / Partnership
            </label>
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-navy/15 bg-surface p-5">
          <h2 className="font-heading text-lg font-bold text-navy">2. GST & ITC Breakdown</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-white p-3.5 shadow-sm">
              <p className="text-[11px] font-medium text-muted-foreground">GST ({result.ratePct}%)</p>
              <p className="mt-1 font-heading text-2xl font-bold text-navy">
                ₹{Math.round(result.gstAmount).toLocaleString("en-IN")}
              </p>
            </div>
            <div className="rounded-lg bg-white p-3.5 shadow-sm">
              <p className="text-[11px] font-medium text-muted-foreground">GTA Invoice Face Value</p>
              <p className="mt-1 font-heading text-2xl font-bold text-navy">
                ₹{Math.round(result.invoiceTotal).toLocaleString("en-IN")}
              </p>
            </div>
          </div>
          <div className="space-y-1.5 rounded-lg bg-white p-4 text-xs shadow-sm">
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Who Pays GST</span>
              <strong className="text-right text-navy">{result.taxPayer}</strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">GTA ITC</span>
              <strong className="text-navy">{result.gtaItc}</strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Shipper ITC</span>
              <strong className="text-navy">{result.shipperItc}</strong>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-white p-3.5">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase text-navy">LR / Invoice Declaration</span>
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? <Check size={13} className="mr-1 text-emerald-600" /> : <Copy size={13} className="mr-1" />}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
            <p className="text-xs leading-relaxed text-navy/80">{result.declaration}</p>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
