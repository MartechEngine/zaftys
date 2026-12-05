import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { calculateEwayBillValidity } from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

export default function EwayBillValidityCalculator() {
  const [distanceKm, setDistanceKm] = useState(650);
  const [cargoType, setCargoType] = useState<"normal" | "odc">("normal");
  const [generatedDate, setGeneratedDate] = useState(new Date().toISOString().slice(0, 10));
  const [generatedTime, setGeneratedTime] = useState("14:00");
  const [expectedHours, setExpectedHours] = useState(60);

  const result = useMemo(
    () =>
      calculateEwayBillValidity({
        distanceKm,
        cargoType,
        generatedDateIso: generatedDate,
        generatedTime,
        expectedTransitHours: expectedHours,
      }),
    [distanceKm, cargoType, generatedDate, generatedTime, expectedHours],
  );

  const resetAll = () => {
    setDistanceKm(650);
    setCargoType("normal");
    setGeneratedDate(new Date().toISOString().slice(0, 10));
    setGeneratedTime("14:00");
    setExpectedHours(60);
  };

  const summaryText = [
    `GST e-Way Bill Validity Alert (ZAFTYS)`,
    `Type: ${cargoType === "odc" ? "ODC / Multimodal Ship (20 km/day)" : "Normal Road Cargo (200 km/day)"} | Distance: ${distanceKm} km`,
    `Generated: ${generatedDate} at ${generatedTime} IST`,
    `Legal Validity: ${result.validityDays} Days (~${result.totalHoursAvailable} hrs total)`,
    `Expires At: ${result.expiryFormatted}`,
    `8-Hr Extension Window: ${result.extensionStartFormatted} to ${result.extensionEndFormatted}`,
    `Check free: https://zaftys.com${paths.tools.ewayBillValidityCalculator}`,
  ].join("\n");

  const lrHandoffUrl = `${paths.tools.lrBiltyGenerator}?ewayExpiry=${encodeURIComponent(
    result.expiryIsoDate,
  )}`;

  return (
    <ToolPageLayout
      slug="eway-bill-validity-calculator"
      name="e-Way Bill Validity Calculator (Normal & ODC)"
      seoTitle="e-Way Bill Validity Calculator India (200 km & 20 km ODC) | ZAFTYS"
      seoDescription="Calculate exact GST e-Way Bill expiry date, 8-hour extension window & days under CGST Rule 138(10): 200 km/day normal vs 20 km/day ODC."
      h1="GST e-Way Bill Validity Calculator (Normal 200 km vs ODC 20 km)"
      subtitle="Compute exact e-Way Bill validity days, midnight IST expiry timestamp, 8-hour Part-B extension window, and transit-delay risk under CGST Rule 138(10)."
      conversionText="Prevent e-Way Bill expiry penalties with automated trip alerts and e-Way/GSP sync inside ZAFTYS TMS (₹2,999/mo)."
      conversionCtaLabel="Explore ZAFTYS TMS"
      conversionCtaTo={paths.technology.tms}
      guideSections={[
        {
          heading: "CGST Rule 138(10): 200 km/day vs. 20 km/day Explained",
          paragraphs: [
            "Under CGST Rule 138(10), a normal road-transport e-Way Bill is valid for 1 day for up to 200 km, plus 1 additional day for every further 200 km or part thereof. For Over-Dimensional Cargo (ODC as defined under CMVR Rule 93) or multimodal shipments where at least one leg involves transport by ship, validity is 1 day for up to 20 km, plus 1 additional day per further 20 km or part thereof.",
            "Each 'day' expires at 11:59 PM (midnight IST) of the relevant day counted from the midnight immediately following generation. That is why generating an e-Way Bill at 12:10 AM gives almost 24 extra hours compared to generating it at 11:50 PM the previous night. Transporters can extend validity within 8 hours before expiry or within 8 hours after expiry if the vehicle is delayed in transit.",
          ],
        },
        {
          heading: "Worked Example: 650 km Normal vs. 410 km ODC Move",
          paragraphs: [
            "For a 650 km regular FTL dispatch, divide 650 by 200 = 3.25 → rounded up to 4 validity days. If generated on 5 Dec 2026 at 2:00 PM IST, Day 1 begins at midnight of 5–6 Dec and the e-Way Bill expires at 11:59 PM IST on 9 Dec 2026. The 8-hour Part-B extension window opens at 3:59 PM IST on 9 Dec and closes at 7:59 AM IST on 10 Dec.",
            "For a 410 km ODC hydraulic-trailer move, divide 410 by 20 = 20.5 → rounded up to 21 validity days.",
          ],
        },
      ]}
      faqs={[
        {
          question: "When can I extend an expiring e-Way Bill?",
          answer:
            "Under CGST Rule 138(10), the transporter can extend e-Way Bill validity within 8 hours before the expiry time (from 3:59 PM IST on expiry day) or within 8 hours after expiry (until 7:59 AM IST next morning) by updating Part-B with the reason for delay.",
        },
        {
          question: "What is the penalty if a truck is caught with an expired e-Way Bill?",
          answer:
            "Under Section 129 of the CGST Act, moving goods with an expired e-Way Bill can lead to vehicle detention and a penalty of 200% of the tax payable on the goods (or 2% of value for exempted goods), unless cleared as a minor procedural lapse.",
        },
        {
          question: "Does every large truck qualify for 20 km/day ODC validity?",
          answer:
            "No. Only indivisible cargo exceeding CMVR Rule 93 dimensional limits (true ODC) or multimodal shipments with a ship leg qualify for the 20 km/day clock.",
        },
        {
          question: "Does updating Part-B (vehicle change) reset the e-Way Bill validity?",
          answer:
            "No. Updating Part-B for transhipment or truck breakdown only updates the vehicle number, it does not reset or extend the original expiry clock unless you explicitly file a validity extension within the 8-hour window.",
        },
        {
          question: "Why does generation time (11:50 PM vs 12:10 AM) matter so much?",
          answer:
            "Because CGST Rule 138(10) counts Day 1 from the midnight immediately following generation. Generating at 12:05 AM gives you the rest of that full day plus N full validity days, whereas generating at 11:55 PM loses nearly 24 hours.",
        },
      ]}
      relatedLinks={[
        { label: "ePOD, FASTag & e-Way Bill Compliance Guide", to: "/blog/epod-fastag-eway-bill-billing-india", kind: "Guide" },
        { label: "MoRTH ODC Guidelines & Permits Guide", to: "/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits", kind: "Guide" },
        { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator, kind: "Tool" },
      ]}
    >
      <div className="space-y-5">
        <div className="flex justify-end">
          <ToolActionBar
            toolSlug="eway-bill-validity-calculator"
            summaryText={summaryText}
            onReset={resetAll}
            whatsappLabel="Send Alert on WhatsApp"
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-bold text-navy">1. Shipment Distance &amp; Clock</h2>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Cargo Category (CGST Rule 138(10))
                </label>
                <select
                  className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={cargoType}
                  onChange={(e) => setCargoType(e.target.value as "normal" | "odc")}
                >
                  <option value="normal">Normal Road Cargo (200 km / day)</option>
                  <option value="odc">
                    Over-Dimensional Cargo (ODC) / Multimodal Ship Leg (20 km / day)
                  </option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Approximate Pin-to-Pin Distance (km)
                </label>
                <Input
                  type="number"
                  min={1}
                  className="h-11"
                  value={distanceKm || ""}
                  onChange={(e) => setDistanceKm(Number(e.target.value))}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Generation Date</label>
                  <Input
                    type="date"
                    className="h-11"
                    value={generatedDate}
                    onChange={(e) => setGeneratedDate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Generation Time (IST)
                  </label>
                  <Input
                    type="time"
                    className="h-11"
                    value={generatedTime}
                    onChange={(e) => setGeneratedTime(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Expected Transit + Plant Detention Hours (Stress-Test)
                </label>
                <Input
                  type="number"
                  min={0}
                  className="h-11"
                  value={expectedHours || ""}
                  onChange={(e) => setExpectedHours(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-navy/15 bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-navy">2. Legal Validity Output</h2>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{result.kmPerDay} km / day</Badge>
                <Badge
                  variant={
                    result.liveStatus === "Expired"
                      ? "destructive"
                      : result.liveStatus === "Extension Window Open"
                        ? "secondary"
                        : "default"
                  }
                >
                  {result.liveStatus}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white p-4 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">Total Validity</p>
                <p className="mt-1 font-heading text-2xl font-bold text-navy">
                  {result.validityDays} Days
                </p>
                <p className="text-xs text-muted-foreground">
                  ~{result.totalHoursAvailable} hrs from generation
                </p>
              </div>
              <div className="rounded-lg bg-white p-4 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">Expires At (IST)</p>
                <p className="mt-1 font-heading text-base font-bold text-navy">
                  {result.expiryFormatted}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-white p-3.5 text-xs space-y-1.5">
              <p className="font-bold uppercase tracking-wider text-navy">
                Exact 8-Hour Part-B Extension Window
              </p>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Extension Opens (−8 hrs)</span>
                <strong className="text-navy">{result.extensionStartFormatted}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Final Cutoff (+8 hrs)</span>
                <strong className="text-red-700">{result.extensionEndFormatted}</strong>
              </div>
            </div>

            {result.delayRisk && (
              <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
                <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber-700" />
                <p>
                  <strong>Expiry Risk Detected:</strong> Your expected {expectedHours}h transit/detention
                  exceeds the {result.totalHoursAvailable}h e-Way Bill window. Plan a Part-B validity
                  extension before <strong>{result.extensionEndFormatted}</strong>.
                </p>
              </div>
            )}

            <Link
              to={lrHandoffUrl}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Pre-fill this Expiry Date in LR / Bilty Generator <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
