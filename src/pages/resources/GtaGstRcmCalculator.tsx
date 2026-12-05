import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Copy } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { calculateGtaGstRcm } from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

export default function GtaGstRcmCalculator() {
  const [gtaOption, setGtaOption] = useState<"rcm_5" | "fcm_5" | "fcm_18">("rcm_5");
  const [recipientRegistered, setRecipientRegistered] = useState(true);
  const [supplyType, setSupplyType] = useState<"intra" | "inter">("inter");
  const [freightPayer, setFreightPayer] = useState<"Consignee" | "Consignor">("Consignee");
  const [exemptGoods, setExemptGoods] = useState(false);
  const [freightAmount, setFreightAmount] = useState(50000);
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () =>
      calculateGtaGstRcm({
        gtaOption,
        recipientRegistered,
        freightAmount,
        supplyType,
        freightPayer,
        exemptGoods,
      }),
    [gtaOption, recipientRegistered, freightAmount, supplyType, freightPayer, exemptGoods],
  );

  // Side-by-side comparison across all 3 regimes for the entered freight
  const comparison = useMemo(
    () =>
      (["rcm_5", "fcm_5", "fcm_18"] as const).map((opt) => ({
        opt,
        label:
          opt === "rcm_5"
            ? "5% RCM (Recipient Pays)"
            : opt === "fcm_5"
              ? "5% FCM (GTA, No ITC)"
              : "18% FCM (GTA, Full ITC)",
        data: calculateGtaGstRcm({
          gtaOption: opt,
          recipientRegistered,
          freightAmount,
          supplyType,
          freightPayer,
          exemptGoods,
        }),
      })),
    [recipientRegistered, freightAmount, supplyType, freightPayer, exemptGoods],
  );

  const handleCopyDeclaration = async () => {
    try {
      await navigator.clipboard.writeText(result.declaration);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const resetAll = () => {
    setGtaOption("rcm_5");
    setRecipientRegistered(true);
    setSupplyType("inter");
    setFreightPayer("Consignee");
    setExemptGoods(false);
    setFreightAmount(50000);
  };

  const summaryText = [
    `GTA GST RCM vs Forward Charge Check (ZAFTYS)`,
    `Base Freight: ₹${freightAmount.toLocaleString("en-IN")} | Supply: ${supplyType === "intra" ? "Intra-State (CGST+SGST)" : "Inter-State (IGST)"}`,
    `GST Rate: ${result.ratePct}% (₹${Math.round(result.gstAmount).toLocaleString("en-IN")}) | GTA Invoice Total: ₹${Math.round(result.invoiceTotal).toLocaleString("en-IN")}`,
    `Who Pays GST: ${result.taxPayer}`,
    `Declaration: ${result.declaration}`,
    `Check free: https://zaftys.com${paths.tools.gtaGstRcmCalculator}`,
  ].join("\n");

  const lrHandoffUrl = `${paths.tools.lrBiltyGenerator}?gstMode=${
    exemptGoods ? "exempt" : gtaOption
  }&freight=${Math.round(freightAmount)}`;

  return (
    <ToolPageLayout
      slug="gta-gst-rcm-calculator"
      name="GTA GST RCM vs Forward Charge Calculator"
      seoTitle="GTA GST Calculator India: 5% RCM vs 18% Forward Charge | ZAFTYS"
      seoDescription="Check GST applicability on Goods Transport Agency (GTA) freight in India: 5% RCM, 5% FCM, or 18% FCM with CGST/SGST vs IGST split & copyable LR declaration."
      h1="GTA GST Calculator: 5% RCM vs. 18% Forward Charge (India)"
      subtitle="Verify who pays GST on road freight (Consignor/Consignee under 5% RCM vs. GTA under 5%/18% Forward Charge), view exact CGST+SGST vs. IGST split, check exempt goods, and copy the exact SAC 996511 declaration."
      conversionText="Generate GST-ready LRs, Biltys, and party freight invoices automatically inside ZAFTYS Print Studio (₹2,999/mo)."
      conversionCtaLabel="Explore Print Studio"
      conversionCtaTo={paths.documents}
      guideSections={[
        {
          heading: "5% RCM vs. 5% FCM vs. 18% FCM for Indian GTAs",
          paragraphs: [
            "Goods Transport Agencies (SAC 996511) in India operate under three tax routes: (1) 5% Reverse Charge Mechanism (RCM) where a specified GST-registered recipient (the party liable to pay freight, Consignor for Paid or Consignee for To-Pay) pays 5% GST directly and the GTA claims no ITC; (2) 5% Forward Charge (FCM) where the GTA files Annexure V and collects 5% GST without claiming ITC; and (3) 18% Forward Charge (FCM) where the GTA collects 18% GST and claims full ITC on trucks, tyres, and maintenance.",
            "Additionally, under Notification No. 12/2017-CT(R), transportation of specified agricultural produce, food grains, milk, salt, pulses, organic manure, defence equipment, and relief materials by a GTA is completely exempt (0% GST) regardless of RCM or FCM.",
          ],
        },
        {
          heading: "Worked Example on ₹50,000 Freight Bill (Intra-State vs. Inter-State)",
          paragraphs: [
            "Under 5% RCM on a ₹50,000 To-Pay freight bill, the GTA prints ₹50,000 face value with ₹0 tax added and includes the RCM declaration; the GST-registered consignee pays ₹2,500 GST (₹1,250 CGST + ₹1,250 SGST for intra-state, or ₹2,500 IGST for inter-state) via RCM challan and claims full ₹2,500 ITC.",
            "Under 18% Forward Charge, the GTA adds ₹9,000 GST (₹59,000 gross invoice), offsets its own input GST credits, and passes ₹9,000 ITC to the corporate shipper via GSTR-1/2B, keeping the shipper's net freight cost after ITC at ₹50,000.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Is 5% RCM or 18% Forward Charge better for a transporter?",
          answer:
            "Small asset-light or broker-led transporters often prefer 5% RCM for simplicity, while asset-heavy fleet owners purchasing new trucks, tyres, and maintenance services often benefit from 18% Forward Charge so they can claim full ITC.",
        },
        {
          question: "Who is liable to pay 5% RCM: Consignor or Consignee?",
          answer:
            "Under Notification No. 13/2017-CT(R), the person who pays or is liable to pay the freight (Consignor in 'Paid' shipments, Consignee in 'To-Pay' shipments) is treated as the recipient liable to pay 5% GST under RCM, provided they fall under the 7 specified categories (factory, company, partnership, society, GST-registered person, etc.).",
        },
        {
          question: "What is the Annexure V deadline for GTA Forward Charge?",
          answer:
            "A GTA opting to pay GST under Forward Charge (5% or 18%) must file Annexure V on the GST portal on or before 15th March of the preceding financial year (once opted, it continues for future financial years unless Annexure VI is filed to revert to RCM).",
        },
        {
          question: "Which goods are 100% exempt from GST on GTA road freight?",
          answer:
            "Under Notification No. 12/2017-CT(R), road transport by GTA of agricultural produce, milk, salt, food grain including flour, pulses and rice, organic manure, newspapers, relief materials, and defence/military equipment is 0% exempt.",
        },
        {
          question: "What is the HSN / SAC code for road freight GTA services?",
          answer:
            "SAC 996511 applies to road transport services of goods including parcels, household, and industrial cargo by a Goods Transport Agency.",
        },
      ]}
      relatedLinks={[
        { label: "GTA GST 2026 Deep Compliance Guide", to: "/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide", kind: "Guide" },
        { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator, kind: "Tool" },
        { label: "Documents & Print Studio", to: paths.documents, kind: "Platform" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex justify-end">
          <ToolActionBar
            toolSlug="gta-gst-rcm-calculator"
            summaryText={summaryText}
            onReset={resetAll}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-bold text-navy">1. GTA &amp; Shipper Tax Profile</h2>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">GTA Tax Option</label>
                <select
                  className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={gtaOption}
                  onChange={(e) => setGtaOption(e.target.value as "rcm_5" | "fcm_5" | "fcm_18")}
                >
                  <option value="rcm_5">5% RCM - Recipient Pays GST (No ITC to GTA)</option>
                  <option value="fcm_5">5% Forward Charge - GTA Pays (No ITC)</option>
                  <option value="fcm_18">18% Forward Charge - GTA Pays (Full ITC)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Base Freight Amount (₹)</label>
                <Input
                  type="number"
                  min={0}
                  className="h-11"
                  value={freightAmount || ""}
                  onChange={(e) => setFreightAmount(Number(e.target.value))}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Supply Type</label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                    value={supplyType}
                    onChange={(e) => setSupplyType(e.target.value as "intra" | "inter")}
                  >
                    <option value="inter">Inter-State (IGST)</option>
                    <option value="intra">Intra-State (CGST + SGST)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Freight Payer (RCM Liability)
                  </label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                    value={freightPayer}
                    onChange={(e) => setFreightPayer(e.target.value as "Consignee" | "Consignor")}
                  >
                    <option value="Consignee">Consignee (To-Pay / TBB)</option>
                    <option value="Consignor">Consignor (Paid)</option>
                  </select>
                </div>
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

              <label className="flex items-center gap-2.5 rounded-lg border border-border bg-surface p-3 text-xs font-medium text-navy">
                <input
                  type="checkbox"
                  checked={exemptGoods}
                  onChange={(e) => setExemptGoods(e.target.checked)}
                  className="h-4 w-4"
                />
                Exempt Cargo (Agri Produce, Food Grains, Milk, Salt, Pulses - Notif. 12/2017)
              </label>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-navy/15 bg-surface p-5">
            <h2 className="font-heading text-lg font-bold text-navy">2. GST &amp; ITC Breakdown</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white p-3.5 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">GST ({result.ratePct}%)</p>
                <p className="mt-1 font-heading text-2xl font-bold text-navy">
                  ₹{Math.round(result.gstAmount).toLocaleString("en-IN")}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {result.ratePct === 0
                    ? "Exempt"
                    : supplyType === "intra"
                      ? `CGST ₹${Math.round(result.cgst).toLocaleString("en-IN")} + SGST ₹${Math.round(result.sgst).toLocaleString("en-IN")}`
                      : `IGST ₹${Math.round(result.igst).toLocaleString("en-IN")}`}
                </p>
              </div>
              <div className="rounded-lg bg-white p-3.5 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">GTA Invoice Face Value</p>
                <p className="mt-1 font-heading text-2xl font-bold text-navy">
                  ₹{Math.round(result.invoiceTotal).toLocaleString("en-IN")}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {gtaOption === "rcm_5" && !exemptGoods && recipientRegistered
                    ? "Tax paid directly by recipient"
                    : "Includes applicable FCM GST"}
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
                <Button variant="outline" size="sm" onClick={handleCopyDeclaration}>
                  {copied ? (
                    <Check size={13} className="mr-1 text-emerald-600" />
                  ) : (
                    <Copy size={13} className="mr-1" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </div>
              <p className="text-xs leading-relaxed text-navy/80">{result.declaration}</p>
            </div>

            <Link
              to={lrHandoffUrl}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Generate Printable LR / Bilty with this GST Option <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* 3-Regime Comparison Table */}
        <div className="rounded-xl border border-border bg-white p-4">
          <h3 className="mb-3 font-heading text-sm font-bold uppercase tracking-wider text-navy">
            Side-by-Side Comparison: 5% RCM vs. 5% FCM vs. 18% FCM
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-[11px] uppercase text-muted-foreground">
                  <th className="py-2 pr-3">GTA Tax Regime</th>
                  <th className="py-2 pr-3 text-right">GTA Invoice Face</th>
                  <th className="py-2 pr-3 text-right">GST Outflow</th>
                  <th className="py-2 pr-3">GTA ITC</th>
                  <th className="py-2">Shipper ITC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {comparison.map((row) => (
                  <tr key={row.opt} className={row.opt === gtaOption ? "bg-slate-50 font-semibold" : ""}>
                    <td className="py-2 pr-3 text-navy">{row.label}</td>
                    <td className="py-2 pr-3 text-right">
                      ₹{Math.round(row.data.invoiceTotal).toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 pr-3 text-right">
                      ₹{Math.round(row.data.gstAmount).toLocaleString("en-IN")} ({row.data.ratePct}%)
                    </td>
                    <td className="py-2 pr-3">{row.data.gtaItc}</td>
                    <td className="py-2">{row.data.shipperItc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
