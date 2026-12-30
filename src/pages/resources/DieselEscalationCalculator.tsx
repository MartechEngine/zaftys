import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Input } from "@/components/ui/input";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import { calculateDieselEscalation } from "@/lib/tools/calculators";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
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
  "Hyderabad (IOCL Retail)",
  "Surat (IOCL Retail)",
  "Jaipur (IOCL Retail)",
  "Indore (IOCL Retail)",
  "Raipur (IOCL Retail)",
];

const quickPumpDeltas = [-5, -2, 2, 5] as const;

type DieselState = {
  method: "weightage" | "kmpl";
  rateUnit: "trip" | "km" | "mt";
  baseRate: number;
  baseDiesel: number;
  currentDiesel: number;
  fuelWeightage: number;
  distanceKm: number;
  kmpl: number;
  deadbandValue: number;
  deadbandMode: "inr" | "pct";
  deadbandRule: "full" | "excess";
  tripsPerMonth: number;
  payloadMt: number;
  ioclCity: string;
  reviewCycle: string;
  allowNegativeAdjustment: boolean;
  capPct: number;
  floorPct: number;
};

const INITIAL_DIESEL_STATE: DieselState = {
  method: "weightage",
  rateUnit: "trip",
  baseRate: 50000,
  baseDiesel: 90.0,
  currentDiesel: 95.2,
  fuelWeightage: 40,
  distanceKm: 750,
  kmpl: 3.5,
  deadbandValue: 1.0,
  deadbandMode: "inr",
  deadbandRule: "full",
  tripsPerMonth: 20,
  payloadMt: 16,
  ioclCity: ioclCities[0],
  reviewCycle: "1st and 16th of every month",
  allowNegativeAdjustment: true,
  capPct: 0,
  floorPct: 0,
};

export default function DieselEscalationCalculator() {
  const [state, setState, clearState] = useToolStorage<DieselState>(
    "zaftys_tool_diesel_v1",
    INITIAL_DIESEL_STATE,
  );
  const {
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
    payloadMt,
    ioclCity,
    reviewCycle,
    allowNegativeAdjustment = true,
    capPct = 0,
    floorPct = 0,
  } = state;
  const setMethod = (v: "weightage" | "kmpl") => setState((p) => ({ ...p, method: v }));
  const setRateUnit = (v: "trip" | "km" | "mt") => setState((p) => ({ ...p, rateUnit: v }));
  const setBaseRate = (v: number) => setState((p) => ({ ...p, baseRate: v }));
  const setBaseDiesel = (v: number) => setState((p) => ({ ...p, baseDiesel: v }));
  const setCurrentDiesel = (v: number | ((prev: number) => number)) =>
    setState((p) => ({ ...p, currentDiesel: typeof v === "function" ? v(p.currentDiesel) : v }));
  const setFuelWeightage = (v: number) => setState((p) => ({ ...p, fuelWeightage: v }));
  const setDistanceKm = (v: number) => setState((p) => ({ ...p, distanceKm: v }));
  const setKmpl = (v: number) => setState((p) => ({ ...p, kmpl: v }));
  const setDeadbandValue = (v: number) => setState((p) => ({ ...p, deadbandValue: v }));
  const setDeadbandMode = (v: "inr" | "pct") => setState((p) => ({ ...p, deadbandMode: v }));
  const setDeadbandRule = (v: "full" | "excess") => setState((p) => ({ ...p, deadbandRule: v }));
  const setTripsPerMonth = (v: number) => setState((p) => ({ ...p, tripsPerMonth: v }));
  const setPayloadMt = (v: number) => setState((p) => ({ ...p, payloadMt: v }));
  const setIoclCity = (v: string) => setState((p) => ({ ...p, ioclCity: v }));
  const setReviewCycle = (v: string) => setState((p) => ({ ...p, reviewCycle: v }));
  const setAllowNegativeAdjustment = (v: boolean) =>
    setState((p) => ({ ...p, allowNegativeAdjustment: v }));
  const setCapPct = (v: number) => setState((p) => ({ ...p, capPct: v }));
  const setFloorPct = (v: number) => setState((p) => ({ ...p, floorPct: v }));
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
        payloadMt,
        ioclCity,
        reviewCycle,
        allowNegativeAdjustment,
        capPct: capPct > 0 ? capPct : undefined,
        floorPct: floorPct > 0 ? -floorPct : undefined,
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
      payloadMt,
      ioclCity,
      reviewCycle,
      allowNegativeAdjustment,
      capPct,
      floorPct,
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
    clearState();
  };

  const unitLabel = rateUnit === "trip" ? "/trip" : rateUnit === "km" ? "/km" : "/MT";
  const fmtRate = (n: number) =>
    rateUnit === "km"
      ? n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : Math.round(n).toLocaleString("en-IN");

  const fmtSignedInr = (n: number, decimals = 0) => {
    const sign = n < -1e-9 ? "-" : n > 1e-9 ? "+" : "";
    const abs = Math.abs(n);
    const val =
      decimals > 0
        ? abs.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : Math.round(abs).toLocaleString("en-IN");
    return `${sign}₹${val}`;
  };

  const summaryText = [
    `Diesel Escalation / Negative Adjustment (ZAFTYS)`,
    `Method: ${method === "weightage" ? `${fuelWeightage}% Fuel Weightage` : `${distanceKm} km @ ${kmpl} km/L`}`,
    `Diesel: ₹${baseDiesel.toFixed(2)}/L → ₹${currentDiesel.toFixed(2)}/L (${fmtSignedInr(result.dieselDelta, 2)}/L)`,
    `Revised Rate: ₹${fmtRate(result.revisedRate)}${unitLabel} (${fmtSignedInr(result.deltaInr, rateUnit === "km" ? 2 : 0)} | ${result.deltaPct >= 0 ? "+" : ""}${result.deltaPct.toFixed(2)}%)`,
    `Status: ${result.adjustmentType}`,
    `Monthly Impact (${tripsPerMonth} trips): ${fmtSignedInr(result.monthlyDeltaInr)}/mo`,
    `Calculate free: https://zaftys.com${paths.tools.dieselEscalationCalculator}`,
  ].join("\n");

  return (
    <ToolPageLayout
      slug="diesel-escalation-calculator"
      name="Diesel Escalation & Negative Adjustment Calculator"
      seoTitle="Diesel Escalation & Freight Clause Calculator | ZAFTYS"
      seoDescription="Calculate transport diesel price escalation or negative freight adjustment in India with sensitivity ladder, monthly impact & contract clause."
      h1="Diesel Escalation & Freight Negative Adjustment Calculator"
      subtitle="Calculate exact freight rate revisions when IOCL diesel prices rise (fuel escalation) or fall (freight negative adjustment) across ₹/trip, ₹/km, or ₹/MT contracts, with monthly fleet impact, sensitivity table, and a copy-ready contract clause."
      conversionText="Automate client freight rate cards, diesel index revisions, and GST billing inside ZAFTYS TMS ($0 Solo · $79/mo Domestic Team)."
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
        { label: "ZAFTYS TMS Pricing ($0 Solo · $79/mo Team)", to: paths.pricing, kind: "Platform" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="hw-well inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5">
            <button
              type="button"
              aria-pressed={method === "weightage"}
              onClick={() => setMethod("weightage")}
              className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                method === "weightage" ? "hw-key-tone-rose text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              Fuel Weightage % Method
            </button>
            <button
              type="button"
              aria-pressed={method === "kmpl"}
              onClick={() => setMethod("kmpl")}
              className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                method === "kmpl" ? "hw-key-tone-rose text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              KMPL Mileage Method
            </button>
          </div>
          <ToolActionBar
            toolSlug="diesel-escalation-calculator"
            summaryText={summaryText}
            onDownloadPdf={() =>
              downloadToolSummaryPdf({
                filename: "ZAFTYS-Diesel-Escalation-Annexure.pdf",
                title: "Diesel Escalation & Rate Ladder Annexure",
                subtitle: `${method === "weightage" ? `${fuelWeightage}% Fuel Weightage` : `${kmpl} km/L Mileage`} · ${ioclCity}`,
                badge: result.adjustmentType,
                sections: [
                  {
                    heading: "Contract & Pump Inputs",
                    rows: [
                      ["Base Freight Rate", `₹${baseRate.toLocaleString("en-IN")} / ${rateUnit}`],
                      ["Base -> Current Diesel", `₹${baseDiesel.toFixed(2)}/L -> ₹${currentDiesel.toFixed(2)}/L (${result.dieselDelta >= 0 ? "+" : "-"}₹${Math.abs(result.dieselDelta).toFixed(2)}/L)`],
                      ["Deadband & Rule", `${deadbandValue} ${deadbandMode === "inr" ? "₹/L" : "%"} (${deadbandRule === "excess" ? "Excess only" : "Full delta"})`],
                      ["Revised Freight Rate", `₹${rateUnit === "km" ? fmtRate(result.revisedRate) : result.revisedRate.toLocaleString("en-IN", { maximumFractionDigits: 2 })} / ${rateUnit} (${result.deltaInr >= 0 ? "+" : "-"}₹${fmtRate(Math.abs(result.deltaInr))})`],
                      ["Monthly / Annual Impact", `${fmtSignedInr(result.monthlyDeltaInr)}/mo · ${fmtSignedInr(result.annualDeltaInr)}/yr`],
                    ],
                  },
                  {
                    heading: "±₹6/L Sensitivity Rate Ladder",
                    rows: result.sensitivitySteps.map((s) => [
                      `${s.step >= 0 ? "+" : ""}${s.step} ₹/L (Pump ₹${s.dieselPrice.toFixed(2)}/L)`,
                      `₹${rateUnit === "km" ? fmtRate(s.revisedRate) : s.revisedRate.toLocaleString("en-IN", { maximumFractionDigits: 2 })} / ${rateUnit} (${s.deltaInr >= 0 ? "+" : "-"}₹${fmtRate(Math.abs(s.deltaInr))})`,
                    ]),
                  },
                ],
                notes: [result.clauseText],
              })
            }
            pdfLabel="Download Annexure PDF"
            onReset={resetAll}
          />
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-bold text-slate-100">1. Contract Parameters</h2>
            <div className="hw-module grid gap-3.5 rounded-2xl p-4 sm:grid-cols-2 sm:p-5">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Base Freight Rate (₹)</span>
                <ToolNumberInput
                  min={0}
                  className="tabular-nums"
                  value={baseRate}
                  onValueChange={setBaseRate}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Rate Basis</span>
                <select
                  className="flex h-10 w-full rounded-xl px-3 py-2 text-sm"
                  value={rateUnit}
                  onChange={(e) => setRateUnit(e.target.value as "trip" | "km" | "mt")}
                >
                  <option value="trip">Per Trip (₹/trip)</option>
                  <option value="km">Per Kilometre (₹/km)</option>
                  <option value="mt">Per Metric Tonne (₹/MT)</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Base Diesel Price (₹/L)</span>
                <ToolNumberInput
                  min={0}
                  className="tabular-nums"
                  value={baseDiesel}
                  onValueChange={setBaseDiesel}
                />
                {baseDiesel <= 0 && (
                  <span className="mt-1 block text-[11px] font-semibold text-rose-300">
                    Enter a Base Diesel Price above ₹0/L to compute escalation.
                  </span>
                )}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Current Diesel Price (₹/L)
                </span>
                <ToolNumberInput
                  min={0}
                  className="tabular-nums"
                  value={currentDiesel}
                  onValueChange={setCurrentDiesel}
                />
              </label>

              {/* Quick Pump Swing Buttons */}
              <div className="hw-well sm:col-span-2 flex flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2">
                <span className="text-[11px] font-bold text-slate-200">
                  Quick Pump Test vs ₹{baseDiesel.toFixed(1)}/L:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {quickPumpDeltas.map((d) => {
                    const nextPrice = Math.max(0.01, Number((baseDiesel + d).toFixed(2)));
                    const isPositive = d > 0;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setCurrentDiesel(nextPrice)}
                        className={`hw-key min-h-[32px] rounded-xl px-2.5 py-1 text-[11px] font-bold tabular-nums ${
                          isPositive ? "text-rose-300" : "text-emerald-300"
                        }`}
                      >
                        {isPositive ? `+₹${d}` : `-₹${Math.abs(d)}`} (₹{nextPrice.toFixed(1)})
                      </button>
                    );
                  })}
                </div>
              </div>

              {method === "weightage" ? (
                <>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                      Fuel Weightage in Freight (%)
                    </span>
                    <ToolNumberInput
                      min={0}
                      max={100}
                      className="tabular-nums"
                      value={fuelWeightage}
                      onValueChange={setFuelWeightage}
                    />
                  </label>
                  {rateUnit === "km" ? (
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                        Billable Distance (km, for Monthly Impact)
                      </span>
                      <ToolNumberInput
                        min={0}
                        className="tabular-nums"
                        value={distanceKm}
                        onValueChange={setDistanceKm}
                      />
                    </label>
                  ) : null}
                </>
              ) : (
                <>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                      Billable Distance (km)
                    </span>
                    <ToolNumberInput
                      min={0}
                      className="tabular-nums"
                      value={distanceKm}
                      onValueChange={setDistanceKm}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                      Agreed Mileage (km/L)
                    </span>
                    <ToolNumberInput
                      min={0.1}
                      className="tabular-nums"
                      value={kmpl}
                      onValueChange={setKmpl}
                    />
                  </label>
                </>
              )}

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Trips / Month (Impact)</span>
                <ToolNumberInput
                  min={1}
                  integer
                  emptyFallback={1}
                  className="tabular-nums"
                  value={tripsPerMonth}
                  onValueChange={setTripsPerMonth}
                />
              </label>

              {rateUnit === "mt" && (
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                    Contract Payload (MT / Trip)
                  </span>
                  <ToolNumberInput
                    min={0.5}
                    className="tabular-nums"
                    value={payloadMt}
                    onValueChange={setPayloadMt}
                  />
                </label>
              )}

              <div>
                <label htmlFor="diesel-deadband" className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Deadband Trigger ({deadbandMode === "inr" ? "±₹/L" : "±%"})
                </label>
                <div className="flex items-center gap-2">
                  <ToolNumberInput
                    id="diesel-deadband"
                    min={0}
                    className="min-w-0 flex-1 tabular-nums"
                    value={deadbandValue}
                    onValueChange={setDeadbandValue}
                  />
                  <div className="hw-well inline-flex shrink-0 gap-1 rounded-xl p-1">
                    <button
                      type="button"
                      aria-pressed={deadbandMode === "inr"}
                      onClick={() => setDeadbandMode("inr")}
                      className={`rounded-lg px-2 py-1 text-[11px] font-bold transition-all ${
                        deadbandMode === "inr" ? "hw-key-tone-rose text-white" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      ₹/L
                    </button>
                    <button
                      type="button"
                      aria-pressed={deadbandMode === "pct"}
                      onClick={() => setDeadbandMode("pct")}
                      className={`rounded-lg px-2 py-1 text-[11px] font-bold transition-all ${
                        deadbandMode === "pct" ? "hw-key-tone-rose text-white" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      %
                    </button>
                  </div>
                </div>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Deadband Application</span>
                <select
                  className="flex h-10 w-full rounded-xl px-3 py-2 text-xs"
                  value={deadbandRule}
                  onChange={(e) => setDeadbandRule(e.target.value as "full" | "excess")}
                >
                  <option value="full">Full Delta Once Triggered</option>
                  <option value="excess">Excess Above Deadband Only</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">IOCL Benchmark City</span>
                <Input
                  list="iocl-city-presets"
                  value={ioclCity}
                  onChange={(e) => setIoclCity(e.target.value)}
                  placeholder="Type a city or choose a preset"
                  className="h-10 rounded-xl text-xs"
                />
                <datalist id="iocl-city-presets">
                  {ioclCities.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Contract Review Cycle</span>
                <select
                  className="flex h-10 w-full rounded-xl px-3 py-2 text-xs"
                  value={reviewCycle}
                  onChange={(e) => setReviewCycle(e.target.value)}
                >
                  <option>1st and 16th of every month</option>
                  <option>1st of every month</option>
                  <option>1st of every quarter</option>
                </select>
              </label>

              <div className="sm:col-span-2">
                <p className="mb-1.5 text-xs font-semibold text-slate-200">Clause Direction</p>
                <div className="hw-well grid grid-cols-2 gap-1.5 rounded-xl p-1">
                  <button
                    type="button"
                    aria-pressed={allowNegativeAdjustment}
                    onClick={() => setAllowNegativeAdjustment(true)}
                    className={`min-h-[36px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                      allowNegativeAdjustment ? "hw-key-tone-rose text-white" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Two-Way (Up &amp; Down)
                  </button>
                  <button
                    type="button"
                    aria-pressed={!allowNegativeAdjustment}
                    onClick={() => setAllowNegativeAdjustment(false)}
                    className={`min-h-[36px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                      !allowNegativeAdjustment ? "hw-key-tone-rose text-white" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Upward Only (No De-Escalation)
                  </button>
                </div>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Max Upside Cap % (0 = None)
                </span>
                <ToolNumberInput
                  min={0}
                  max={100}
                  className="tabular-nums"
                  value={capPct}
                  onValueChange={setCapPct}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Max Downside Floor % (0 = None)
                </span>
                <ToolNumberInput
                  min={0}
                  max={100}
                  disabled={!allowNegativeAdjustment}
                  className="tabular-nums"
                  value={floorPct}
                  onValueChange={setFloorPct}
                />
              </label>
            </div>
          </div>

          <div className="hw-well space-y-4 rounded-2xl p-4 sm:p-5 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-slate-100">2. Revised Freight Rate</h2>
              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  result.deltaInr < 0
                    ? "text-emerald-300"
                    : result.deltaInr > 0
                      ? "text-rose-300"
                      : "text-slate-200"
                }`}
              >
                {result.adjustmentType}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="hw-meter-indigo rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Revised Rate ({unitLabel})
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-white tabular-nums">
                  ₹{fmtRate(result.revisedRate)}
                </p>
              </div>
              <div
                className={`${
                  result.deltaInr > 0
                    ? "hw-meter-rose"
                    : result.deltaInr < 0
                      ? "hw-meter-emerald"
                      : "hw-module"
                } rounded-2xl p-4`}
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Net Adjustment</p>
                <p
                  className={`mt-1 font-heading text-2xl font-bold tabular-nums ${
                    result.deltaInr > 0
                      ? "text-rose-300"
                      : result.deltaInr < 0
                        ? "text-emerald-300"
                        : "text-white"
                  }`}
                >
                  {result.deltaInr >= 0 ? "+" : "-"}₹{fmtRate(Math.abs(result.deltaInr))}
                </p>
                <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
                  {result.deltaPct >= 0 ? "+" : ""}
                  {result.deltaPct.toFixed(2)}% (Diesel {result.dieselDelta >= 0 ? "+" : "-"}₹
                  {Math.abs(result.dieselDelta).toFixed(2)}/L)
                </p>
              </div>
            </div>

            <div className="hw-lcd-panel grid grid-cols-2 gap-3 rounded-2xl p-4 text-white text-xs">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-sky-200/90">
                  Monthly Impact ({tripsPerMonth} trips)
                </p>
                <p className="mt-1 font-heading text-base font-bold tabular-nums">
                  {fmtSignedInr(result.monthlyDeltaInr)}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                  Annualized Impact
                </p>
                <p className="mt-1 font-heading text-base font-bold tabular-nums">
                  {fmtSignedInr(result.annualDeltaInr)}
                </p>
              </div>
            </div>

            <div className="hw-module rounded-2xl p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Copyable Contract Clause
                </span>
                <button
                  type="button"
                  onClick={handleCopyClause}
                  className="hw-key inline-flex min-h-[34px] items-center rounded-xl px-3 py-1 text-xs font-semibold text-slate-100"
                >
                  {copied ? (
                    <Check size={14} className="mr-1.5 text-emerald-300" />
                  ) : (
                    <Copy size={14} className="mr-1.5 text-slate-300" />
                  )}
                  {copied ? "Copied" : "Copy Clause"}
                </button>
              </div>
              <p className="text-xs leading-relaxed text-slate-200">{result.clauseText}</p>
            </div>
          </div>
        </div>

        {/* Sensitivity Ladder Table */}
        <div className="hw-module rounded-2xl p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-100">
              Diesel Sensitivity Rate-Card Ladder (−₹6/L to +₹6/L)
            </h3>
            <span className="text-[11px] text-slate-300">
              Click any pump price row to apply it above
            </span>
          </div>
          <div className="hw-well overflow-x-auto rounded-2xl p-2">
            <table className="w-full text-left text-xs tabular-nums">
              <thead>
                <tr className="border-b border-slate-700 text-[11px] uppercase text-slate-300">
                  <th className="px-3 py-2.5">Diesel Move</th>
                  <th className="px-3 py-2.5">Pump Price (₹/L)</th>
                  <th className="px-3 py-2.5 text-right">Adjustment ({unitLabel})</th>
                  <th className="px-3 py-2.5 text-right">Revised Freight ({unitLabel})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/90">
                {result.sensitivitySteps.map((row) => (
                  <tr
                    key={row.step}
                    tabIndex={0}
                    role="button"
                    aria-label={`Apply pump price ₹${row.dieselPrice.toFixed(2)} per litre`}
                    onClick={() => setCurrentDiesel(Number(row.dieselPrice.toFixed(2)))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setCurrentDiesel(Number(row.dieselPrice.toFixed(2)));
                      }
                    }}
                    className={`cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rose-400 ${
                      row.step === 0
                        ? "bg-white/[0.08] font-semibold"
                        : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <td className="px-3 py-2 text-slate-200">
                      {row.step === 0
                        ? "Base Price"
                        : `${row.step > 0 ? "+" : ""}₹${row.step}/L`}
                    </td>
                    <td className="px-3 py-2 text-slate-200">₹{row.dieselPrice.toFixed(2)}</td>
                    <td
                      className={`px-3 py-2 text-right font-medium ${
                        row.deltaInr > 0
                          ? "text-amber-300"
                          : row.deltaInr < 0
                            ? "text-emerald-300"
                            : "text-slate-200"
                      }`}
                    >
                      {row.deltaInr >= 0 ? "+" : "-"}₹{fmtRate(Math.abs(row.deltaInr))}
                    </td>
                    <td className="px-3 py-2 text-right font-bold text-white">
                      ₹{fmtRate(row.revisedRate)}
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
