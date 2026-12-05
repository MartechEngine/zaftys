import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { calculateDieselEscalation } from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

export default function DieselEscalationCalculator() {
  const [method, setMethod] = useState<"weightage" | "kmpl">("weightage");
  const [baseRate, setBaseRate] = useState(50000);
  const [baseDiesel, setBaseDiesel] = useState(90.0);
  const [currentDiesel, setCurrentDiesel] = useState(95.2);
  const [fuelWeightage, setFuelWeightage] = useState(40);
  const [distanceKm, setDistanceKm] = useState(750);
  const [kmpl, setKmpl] = useState(3.5);
  const [deadband, setDeadband] = useState(1.0);
  const [copied, setCopied] = useState(false);

  const result = calculateDieselEscalation({
    method,
    baseRate,
    baseDiesel,
    currentDiesel,
    fuelWeightagePct: fuelWeightage,
    distanceKm,
    kmpl,
    deadbandInr: deadband,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.clauseText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  return (
    <ToolPageLayout
      slug="diesel-escalation-calculator"
      name="Diesel Escalation & Negative Adjustment Calculator"
      seoTitle="Diesel Escalation & Freight Negative Adjustment Calculator | ZAFTYS"
      seoDescription="Calculate transport diesel price escalation or negative freight adjustment in India. Includes copyable contract fuel surcharge clause and worked examples."
      h1="Diesel Escalation & Freight Negative Adjustment Calculator"
      subtitle="Calculate exact freight rate revisions when IOCL diesel prices rise (fuel escalation) or fall (freight negative adjustment) using Weightage % or KMPL mileage formulas, plus generate a copy-ready contract clause."
      conversionText="Automate client freight rate cards, diesel index revisions, and GST billing inside ZAFTYS TMS (₹2,999/mo for 5 seats)."
      conversionCtaLabel="Explore ZAFTYS TMS"
      conversionCtaTo={paths.technology.tms}
      guideSections={[
        {
          heading: "Diesel Escalation vs. Freight Negative Adjustment Explained",
          paragraphs: [
            "In Indian FTL transport contracts, diesel typically represents 35% to 45% of total trip cost. A two-way Diesel Escalation Clause protects both the transporter and the shipper from pump price swings. When IOCL retail diesel rises above the contract's base price (beyond an agreed deadband such as ±₹1/L), the freight rate increases—called Fuel Escalation.",
            "When current diesel drops below the base contract price, the exact same mathematical formula reduces the payable freight—known as a Freight Negative Adjustment (or de-escalation). Writing both directions explicitly into the contract eliminates month-end billing disputes.",
          ],
        },
        {
          heading: "Worked Example (40% Fuel Weightage Method)",
          paragraphs: [
            "Suppose a contract base freight rate is ₹50,000/trip at a base diesel price of ₹90.00/L with 40% fuel weightage. If IOCL diesel rises to ₹95.20/L (+₹5.20/L, or +5.78%), the freight adjustment is +5.78% × 40% = +2.31%, revising the trip rate to ₹51,156 (+₹1,156).",
            "Conversely, if diesel falls from ₹90.00/L to ₹85.00/L (−5.56%), the freight negative adjustment is −5.56% × 40% = −2.22%, revising the trip rate downwards to ₹48,889 (−₹1,111).",
          ],
        },
      ]}
      faqs={[
        {
          question: "What does freight negative adjustment mean in Indian transport contracts?",
          answer:
            "Freight negative adjustment means a downward revision of the contracted freight rate when the benchmark IOCL diesel price falls below the base diesel price defined in the transport agreement.",
        },
        {
          question: "Which diesel escalation formula is better: Fuel Weightage % or KMPL?",
          answer:
            "Fuel Weightage % (typically 35–45%) is simpler for multi-lane rate cards, while the KMPL formula ((Distance ÷ KMPL) × Diesel Delta) is more transparent for dedicated heavy-haul lanes with fixed routes and known truck mileage.",
        },
        {
          question: "Which diesel price benchmark should we cite in the contract?",
          answer:
            "Always name one specific IOCL (Indian Oil Corporation) retail city price—such as the origin plant city or Mumbai/Delhi—and a fixed review date (e.g., 1st and 16th of every month).",
        },
      ]}
      relatedLinks={[
        { label: "How to Write a Diesel Surcharge Clause (Deep Guide)", to: "/blog/diesel-surcharge-freight-contract-india", kind: "Guide" },
        { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, kind: "Tool" },
        { label: "ZAFTYS TMS Pricing (₹2,999/mo)", to: paths.pricing, kind: "Platform" },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-heading text-lg font-bold text-navy">1. Contract Parameters</h2>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={method === "weightage" ? "default" : "outline"}
              onClick={() => setMethod("weightage")}
            >
              Fuel Weightage % Method
            </Button>
            <Button
              type="button"
              size="sm"
              variant={method === "kmpl" ? "default" : "outline"}
              onClick={() => setMethod("kmpl")}
            >
              KMPL Mileage Method
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Base Freight Rate (₹)</label>
              <Input type="number" value={baseRate} onChange={(e) => setBaseRate(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Deadband Trigger (±₹/L)</label>
              <Input type="number" step="0.5" min={0} value={deadband} onChange={(e) => setDeadband(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Base Diesel Price (₹/L)</label>
              <Input type="number" step="0.1" value={baseDiesel} onChange={(e) => setBaseDiesel(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Current Diesel Price (₹/L)</label>
              <Input type="number" step="0.1" value={currentDiesel} onChange={(e) => setCurrentDiesel(Number(e.target.value))} />
            </div>
            {method === "weightage" ? (
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-navy">Fuel Weightage in Freight (%)</label>
                <Input type="number" min={10} max={70} value={fuelWeightage} onChange={(e) => setFuelWeightage(Number(e.target.value))} />
              </div>
            ) : (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">One-Way / Billable Distance (km)</label>
                  <Input type="number" value={distanceKm} onChange={(e) => setDistanceKm(Number(e.target.value))} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">Agreed Mileage (km/L)</label>
                  <Input type="number" step="0.1" value={kmpl} onChange={(e) => setKmpl(Number(e.target.value))} />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-navy/15 bg-slate-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-navy">2. Revised Freight Rate</h2>
            <Badge variant={result.deltaInr < 0 ? "secondary" : "default"}>{result.adjustmentType}</Badge>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-white p-3.5 shadow-sm">
              <p className="text-[11px] font-medium text-muted-foreground">Revised Rate</p>
              <p className="mt-1 font-heading text-2xl font-bold text-navy">
                ₹{Math.round(result.revisedRate).toLocaleString("en-IN")}
              </p>
            </div>
            <div className="rounded-lg bg-white p-3.5 shadow-sm">
              <p className="text-[11px] font-medium text-muted-foreground">Net Adjustment</p>
              <p
                className={`mt-1 font-heading text-2xl font-bold ${
                  result.deltaInr > 0 ? "text-amber-700" : result.deltaInr < 0 ? "text-emerald-700" : "text-navy"
                }`}
              >
                {result.deltaInr >= 0 ? "+" : ""}₹{Math.round(result.deltaInr).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-muted-foreground">
                {result.deltaPct >= 0 ? "+" : ""}
                {result.deltaPct.toFixed(2)}% (Diesel {result.dieselDelta >= 0 ? "+" : ""}₹{result.dieselDelta.toFixed(2)}/L)
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-white p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-navy">
                Copyable Contract Clause
              </span>
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? <Check size={14} className="mr-1 text-emerald-600" /> : <Copy size={14} className="mr-1" />}
                {copied ? "Copied" : "Copy Clause"}
              </Button>
            </div>
            <p className="text-xs leading-relaxed text-navy/80">{result.clauseText}</p>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
