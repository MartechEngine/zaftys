import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { calculateDieselEscalation } from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

const ioclCities = [
  "Mumbai (IOCL Retail)",
  "Delhi (IOCL Retail)",
  "Nagpur (IOCL Retail)",
  "Pune (IOCL Retail)",
  "Ahmedabad (IOCL Retail)",
  "Bengaluru (IOCL Retail)",
  "Chennai (IOCL Retail)",
  "Kolkata (IOCL Retail)",
];

export default function DieselEscalationCalculator() {
  const [method, setMethod] = useState<"weightage" | "kmpl">("weightage");
  const [rateUnit, setRateUnit] = useState<"trip" | "km" | "mt">("trip");
  const [baseRate, setBaseRate] = useState(50000);
  const [baseDiesel, setBaseDiesel] = useState(90.0);
  const [currentDiesel, setCurrentDiesel] = useState(95.2);
  const [fuelWeightage, setFuelWeightage] = useState(40);
  const [distanceKm, setDistanceKm] = useState(750);
  const [kmpl, setKmpl] = useState(3.5);
  const [deadbandValue, setDeadbandValue] = useState(1.0);
  const [deadbandMode, setDeadbandMode] = useState<"inr" | "pct">("inr");
  const [deadbandRule, setDeadbandRule] = useState<"full" | "excess">("full");
  const [tripsPerMonth, setTripsPerMonth] = useState(20);
  const [ioclCity, setIoclCity] = useState(ioclCities[0]);
  const [reviewCycle, setReviewCycle] = useState("1st and 16th of every month");
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () =>
      calculateDieselEscalation({
        method,
        rateUnit,
        baseRate,
        baseDiesel,
        currentDiesel,
        fuelWeightagePct: fuelWeightage,
        distanceKm,
        kmpl,
        deadbandValue,
        deadbandMode,
        deadbandRule,
        tripsPerMonth,
        ioclCity,
        reviewCycle,
      }),
    [
      method,
      rateUnit,
      baseRate,
      baseDiesel,
      currentDiesel,
      fuelWeightage,
      distanceKm,
      kmpl,
      deadbandValue,
      deadbandMode,
      deadbandRule,
      tripsPerMonth,
      ioclCity,
      reviewCycle,
    ],
  );

  const handleCopyClause = async () => {
    try {
      await navigator.clipboard.writeText(result.clauseText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const resetAll = () => {
    setMethod("weightage");
    setRateUnit("trip");
    setBaseRate(50000);
    setBaseDiesel(90.0);
    setCurrentDiesel(95.2);
    setFuelWeightage(40);
    setDistanceKm(750);
    setKmpl(3.5);
    setDeadbandValue(1.0);
    setDeadbandMode("inr");
    setDeadbandRule("full");
    setTripsPerMonth(20);
    setIoclCity(ioclCities[0]);
    setReviewCycle("1st and 16th of every month");
  };

  const unitLabel = rateUnit === "trip" ? "/trip" : rateUnit === "km" ? "/km" : "/MT";

  const summaryText = [
    `Diesel Escalation / Negative Adjustment (ZAFTYS)`,
    `Method: ${method === "weightage" ? `${fuelWeightage}% Fuel Weightage` : `${distanceKm} km @ ${kmpl} km/L`}`,
    `Diesel: ₹${baseDiesel.toFixed(2)}/L → ₹${currentDiesel.toFixed(2)}/L (${result.dieselDelta >= 0 ? "+" : ""}₹${result.dieselDelta.toFixed(2)}/L)`,
    `Revised Rate: ₹${Math.round(result.revisedRate).toLocaleString("en-IN")}${unitLabel} (${result.deltaInr >= 0 ? "+" : ""}₹${Math.round(result.deltaInr).toLocaleString("en-IN")} | ${result.deltaPct >= 0 ? "+" : ""}${result.deltaPct.toFixed(2)}%)`,
    `Status: ${result.adjustmentType}`,
    `Monthly Impact (${tripsPerMonth} trips): ${result.monthlyDeltaInr >= 0 ? "+" : ""}₹${Math.round(result.monthlyDeltaInr).toLocaleString("en-IN")}/mo`,
    `Calculate free: https://zaftys.com${paths.tools.dieselEscalationCalculator}`,
  ].join("\n");

  return (
    <ToolPageLayout
      slug="diesel-escalation-calculator"
      name="Diesel Escalation & Negative Adjustment Calculator"
      seoTitle="Diesel Escalation & Freight Negative Adjustment Calculator | ZAFTYS"
      seoDescription="Calculate transport diesel price escalation or negative freight adjustment in India. Includes sensitivity ladder, monthly impact & copyable contract clause."
      h1="Diesel Escalation & Freight Negative Adjustment Calculator"
      subtitle="Calculate exact freight rate revisions when IOCL diesel prices rise (fuel escalation) or fall (freight negative adjustment) across ₹/trip, ₹/km, or ₹/MT contracts, with monthly fleet impact, sensitivity table, and a copy-ready contract clause."
      conversionText="Automate client freight rate cards, diesel index revisions, and GST billing inside ZAFTYS TMS (₹2,999/mo for 5 seats)."
      conversionCtaLabel="Explore ZAFTYS TMS"
      conversionCtaTo={paths.technology.tms}
      guideSections={[
        {
          heading: "Diesel Escalation vs. Freight Negative Adjustment Explained",
          paragraphs: [
            "In Indian FTL transport contracts, diesel typically represents 35% to 45% of total trip cost. A two-way Diesel Escalation Clause protects both the transporter and the shipper from pump price swings. When IOCL retail diesel rises above the contract's base price (beyond an agreed deadband such as ±₹1/L or ±2%), the freight rate increases, called Fuel Escalation.",
            "When current diesel drops below the base contract price, the exact same mathematical formula reduces the payable freight, known as a Freight Negative Adjustment (or de-escalation). Clarifying whether the adjustment applies to the full delta or only the excess beyond the deadband eliminates month-end billing disputes.",
          ],
        },
        {
          heading: "Worked Example (40% Fuel Weightage Method)",
          paragraphs: [
            "Suppose a contract base freight rate is ₹50,000/trip at a base diesel price of ₹90.00/L with 40% fuel weightage. If IOCL diesel rises to ₹95.20/L (+₹5.20/L, or +5.78%), the freight adjustment is +5.78% × 40% = +2.31%, revising the trip rate to ₹51,156 (+₹1,156/trip, or +₹23,111/month across 20 trips).",
            "Conversely, if diesel falls from ₹90.00/L to ₹85.00/L (−5.56%), the freight negative adjustment is −5.56% × 40% = −2.22%, revising the trip rate downwards to ₹48,889 (−₹1,111/trip).",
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
            "Always name one specific IOCL (Indian Oil Corporation) retail city price, such as the origin plant city or Mumbai/Delhi, and a fixed review date (e.g., 1st and 16th of every month).",
        },
        {
          question: "What is a deadband trigger in a fuel surcharge clause?",
          answer:
            "A deadband (typically ±₹1/L to ±₹2/L, or ±2% to ±5%) prevents constant re-invoicing for minor daily pump fluctuations. Contracts should specify whether once triggered, the revision applies to the full diesel delta or only the portion exceeding the deadband.",
        },
        {
          question: "Does GST apply on the revised escalated freight amount?",
          answer:
            "Yes. Diesel escalation or negative adjustment forms part of the taxable value of GTA freight services (SAC 996511), so 5% RCM or 5%/18% Forward Charge GST applies on the final revised freight value.",
        },
      ]}
      relatedLinks={[
        { label: "How to Write a Diesel Surcharge Clause (Deep Guide)", to: "/blog/diesel-surcharge-freight-contract-india", kind: "Guide" },
        { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, kind: "Tool" },
        { label: "ZAFTYS TMS Pricing (₹2,999/mo)", to: paths.pricing, kind: "Platform" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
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
          <ToolActionBar
            toolSlug="diesel-escalation-calculator"
            summaryText={summaryText}
            onReset={resetAll}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-bold text-navy">1. Contract Parameters</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Base Freight Rate (₹)</label>
                <Input
                  type="number"
                  value={baseRate || ""}
                  onChange={(e) => setBaseRate(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Rate Basis</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={rateUnit}
                  onChange={(e) => setRateUnit(e.target.value as "trip" | "km" | "mt")}
                >
                  <option value="trip">Per Trip (₹/trip)</option>
                  <option value="km">Per Kilometre (₹/km)</option>
                  <option value="mt">Per Metric Tonne (₹/MT)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Base Diesel Price (₹/L)</label>
                <Input
                  type="number"
                  step="0.1"
                  value={baseDiesel || ""}
                  onChange={(e) => setBaseDiesel(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Current Diesel Price (₹/L)
                </label>
                <Input
                  type="number"
                  step="0.1"
                  value={currentDiesel || ""}
                  onChange={(e) => setCurrentDiesel(Number(e.target.value))}
                />
              </div>

              {method === "weightage" ? (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Fuel Weightage in Freight (%)
                  </label>
                  <Input
                    type="number"
                    min={10}
                    max={70}
                    value={fuelWeightage || ""}
                    onChange={(e) => setFuelWeightage(Number(e.target.value))}
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy">
                      Billable Distance (km)
                    </label>
                    <Input
                      type="number"
                      value={distanceKm || ""}
                      onChange={(e) => setDistanceKm(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy">
                      Agreed Mileage (km/L)
                    </label>
                    <Input
                      type="number"
                      step="0.1"
                      value={kmpl || ""}
                      onChange={(e) => setKmpl(Number(e.target.value))}
                    />
                  </div>
                </>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Trips / Month (Impact)</label>
                <Input
                  type="number"
                  min={1}
                  value={tripsPerMonth || ""}
                  onChange={(e) => setTripsPerMonth(Number(e.target.value))}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Deadband Trigger ({deadbandMode === "inr" ? "±₹/L" : "±%"})
                </label>
                <div className="flex gap-1.5">
                  <Input
                    type="number"
                    step="0.5"
                    min={0}
                    value={deadbandValue}
                    onChange={(e) => setDeadbandValue(Number(e.target.value))}
                  />
                  <select
                    className="h-10 rounded-md border border-input bg-background px-2 text-xs"
                    value={deadbandMode}
                    onChange={(e) => setDeadbandMode(e.target.value as "inr" | "pct")}
                  >
                    <option value="inr">₹/L</option>
                    <option value="pct">%</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Deadband Application</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  value={deadbandRule}
                  onChange={(e) => setDeadbandRule(e.target.value as "full" | "excess")}
                >
                  <option value="full">Full Delta Once Triggered</option>
                  <option value="excess">Excess Above Deadband Only</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">IOCL Benchmark City</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  value={ioclCity}
                  onChange={(e) => setIoclCity(e.target.value)}
                >
                  {ioclCities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Contract Review Cycle</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-xs"
                  value={reviewCycle}
                  onChange={(e) => setReviewCycle(e.target.value)}
                >
                  <option>1st and 16th of every month</option>
                  <option>1st of every month</option>
                  <option>1st of every quarter</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-navy/15 bg-slate-50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-navy">2. Revised Freight Rate</h2>
              <Badge variant={result.deltaInr < 0 ? "secondary" : "default"}>
                {result.adjustmentType}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white p-3.5 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">Revised Rate ({unitLabel})</p>
                <p className="mt-1 font-heading text-2xl font-bold text-navy">
                  ₹{Math.round(result.revisedRate).toLocaleString("en-IN")}
                </p>
              </div>
              <div className="rounded-lg bg-white p-3.5 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">Net Adjustment</p>
                <p
                  className={`mt-1 font-heading text-2xl font-bold ${
                    result.deltaInr > 0
                      ? "text-amber-700"
                      : result.deltaInr < 0
                        ? "text-emerald-700"
                        : "text-navy"
                  }`}
                >
                  {result.deltaInr >= 0 ? "+" : ""}₹{Math.round(result.deltaInr).toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {result.deltaPct >= 0 ? "+" : ""}
                  {result.deltaPct.toFixed(2)}% (Diesel {result.dieselDelta >= 0 ? "+" : ""}₹
                  {result.dieselDelta.toFixed(2)}/L)
                </p>
              </div>
            </div>

            {/* Monthly / Annual Volume Impact */}
            <div className="grid grid-cols-2 gap-3 rounded-lg bg-navy p-3.5 text-white text-xs">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-cyan">
                  Monthly Impact ({tripsPerMonth} trips)
                </p>
                <p className="mt-0.5 font-heading text-base font-bold">
                  {result.monthlyDeltaInr >= 0 ? "+" : ""}₹
                  {Math.round(result.monthlyDeltaInr).toLocaleString("en-IN")}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-cyan">Annualized Impact</p>
                <p className="mt-0.5 font-heading text-base font-bold">
                  {result.annualDeltaInr >= 0 ? "+" : ""}₹
                  {Math.round(result.annualDeltaInr).toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-white p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-navy">
                  Copyable Contract Clause
                </span>
                <Button variant="outline" size="sm" onClick={handleCopyClause}>
                  {copied ? (
                    <Check size={14} className="mr-1 text-emerald-600" />
                  ) : (
                    <Copy size={14} className="mr-1" />
                  )}
                  {copied ? "Copied" : "Copy Clause"}
                </Button>
              </div>
              <p className="text-xs leading-relaxed text-navy/80">{result.clauseText}</p>
            </div>
          </div>
        </div>

        {/* Sensitivity Ladder Table */}
        <div className="rounded-xl border border-border bg-white p-4">
          <h3 className="mb-3 font-heading text-sm font-bold uppercase tracking-wider text-navy">
            Diesel Sensitivity Rate-Card Ladder (−₹6/L to +₹6/L)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-[11px] uppercase text-muted-foreground">
                  <th className="py-2 pr-3">Diesel Move</th>
                  <th className="py-2 pr-3">Pump Price (₹/L)</th>
                  <th className="py-2 pr-3 text-right">Adjustment ({unitLabel})</th>
                  <th className="py-2 text-right">Revised Freight ({unitLabel})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {result.sensitivitySteps.map((row) => (
                  <tr key={row.step} className={row.step === 0 ? "bg-slate-50 font-semibold" : ""}>
                    <td className="py-1.5 pr-3">
                      {row.step === 0
                        ? "Base Price"
                        : `${row.step > 0 ? "+" : ""}₹${row.step}/L`}
                    </td>
                    <td className="py-1.5 pr-3">₹{row.dieselPrice.toFixed(2)}</td>
                    <td
                      className={`py-1.5 pr-3 text-right font-medium ${
                        row.deltaInr > 0
                          ? "text-amber-700"
                          : row.deltaInr < 0
                            ? "text-emerald-700"
                            : "text-muted-foreground"
                      }`}
                    >
                      {row.deltaInr >= 0 ? "+" : ""}₹{Math.round(row.deltaInr).toLocaleString("en-IN")}
                    </td>
                    <td className="py-1.5 text-right font-bold text-navy">
                      ₹{Math.round(row.revisedRate).toLocaleString("en-IN")}
                    </td>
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
