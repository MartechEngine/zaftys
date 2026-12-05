import { useState } from "react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { calculateEwayBillValidity } from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

export default function EwayBillValidityCalculator() {
  const [distanceKm, setDistanceKm] = useState(650);
  const [cargoType, setCargoType] = useState<"normal" | "odc">("normal");
  const [generatedDate, setGeneratedDate] = useState(new Date().toISOString().slice(0, 10));

  const result = calculateEwayBillValidity({
    distanceKm,
    cargoType,
    generatedDateIso: generatedDate,
  });

  return (
    <ToolPageLayout
      slug="eway-bill-validity-calculator"
      name="e-Way Bill Validity Calculator (Normal & ODC)"
      seoTitle="e-Way Bill Validity Calculator India (200 km & 20 km ODC) | ZAFTYS"
      seoDescription="Calculate exact GST e-Way Bill expiry date and days under CGST Rule 138(10): 200 km/day for normal trucks and 20 km/day for ODC or multimodal ship legs."
      h1="GST e-Way Bill Validity Calculator (Normal 200 km vs ODC 20 km)"
      subtitle="Compute exact e-Way Bill validity days and midnight IST expiry timestamp under CGST Rule 138(10) for regular road FTL cargo (200 km/day) and Over-Dimensional Cargo / multimodal ship legs (20 km/day)."
      conversionText="Prevent e-Way Bill expiry penalties with automated trip alerts and e-Way/GSP sync inside ZAFTYS TMS (₹2,999/mo)."
      conversionCtaLabel="Explore ZAFTYS TMS"
      conversionCtaTo={paths.technology.tms}
      guideSections={[
        {
          heading: "CGST Rule 138(10): 200 km/day vs. 20 km/day Explained",
          paragraphs: [
            "Under CGST Rule 138(10), a normal road-transport e-Way Bill is valid for 1 day for up to 200 km, plus 1 additional day for every further 200 km or part thereof. For Over-Dimensional Cargo (ODC as defined under CMVR Rule 93) or multimodal shipments where at least one leg involves transport by ship, validity is 1 day for up to 20 km, plus 1 additional day per further 20 km or part thereof.",
            "Each 'day' expires at 11:59 PM (midnight IST) of the relevant day counted from the midnight immediately following generation. Transporters can extend validity within 8 hours before expiry or within 8 hours after expiry if the vehicle is delayed in transit.",
          ],
        },
        {
          heading: "Worked Example: 650 km Normal vs. 410 km ODC Move",
          paragraphs: [
            "For a 650 km regular FTL dispatch, divide 650 by 200 = 3.25 → rounded up to 4 validity days. If generated on 5 Dec 2026 at 2:00 PM, Day 1 begins at midnight of 5–6 Dec and the e-Way Bill expires at 11:59 PM IST on 9 Dec 2026.",
            "For a 410 km ODC hydraulic-trailer move, divide 410 by 20 = 20.5 → rounded up to 21 validity days.",
          ],
        },
      ]}
      faqs={[
        {
          question: "When can I extend an expiring e-Way Bill?",
          answer:
            "Under CGST Rule 138(10), the transporter can extend e-Way Bill validity within 8 hours before the expiry time or within 8 hours after expiry by updating Part-B with the reason for delay.",
        },
        {
          question: "Does every large truck qualify for 20 km/day ODC validity?",
          answer:
            "No. Only indivisible cargo exceeding CMVR Rule 93 dimensional limits (true ODC) or multimodal shipments with a ship leg qualify for the 20 km/day clock.",
        },
      ]}
      relatedLinks={[
        { label: "ePOD, FASTag & e-Way Bill Compliance Guide", to: "/blog/epod-fastag-eway-bill-billing-india", kind: "Guide" },
        { label: "MoRTH ODC Guidelines & Permits Guide", to: "/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits", kind: "Guide" },
        { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator, kind: "Tool" },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-heading text-lg font-bold text-navy">1. Shipment Distance & Type</h2>
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Cargo Category (CGST Rule 138(10))</label>
              <select
                className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={cargoType}
                onChange={(e) => setCargoType(e.target.value as "normal" | "odc")}
              >
                <option value="normal">Normal Road Cargo (200 km / day)</option>
                <option value="odc">Over-Dimensional Cargo (ODC) / Multimodal Ship Leg (20 km / day)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Approximate Distance (km)</label>
              <Input type="number" min={1} className="h-11" value={distanceKm} onChange={(e) => setDistanceKm(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Generation Date</label>
              <Input type="date" className="h-11" value={generatedDate} onChange={(e) => setGeneratedDate(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-navy/15 bg-surface p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-navy">2. Legal Validity Output</h2>
            <Badge>{result.kmPerDay} km / day</Badge>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-white p-4 shadow-sm">
              <p className="text-[11px] font-medium text-muted-foreground">Total Validity</p>
              <p className="mt-1 font-heading text-2xl font-bold text-navy">{result.validityDays} Days</p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm">
              <p className="text-[11px] font-medium text-muted-foreground">Expires At (IST)</p>
              <p className="mt-1 font-heading text-base font-bold text-navy">{result.expiryFormatted}</p>
            </div>
          </div>
          <p className="rounded-lg border border-border bg-white p-3.5 text-xs leading-relaxed text-navy/80">
            <strong>Extension Window:</strong> Update Part-B within <strong>8 hours before</strong> or <strong>8 hours after</strong> expiry if transit is delayed.
          </p>
        </div>
      </div>
    </ToolPageLayout>
  );
}
