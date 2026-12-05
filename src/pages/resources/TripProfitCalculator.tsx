import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { calculateTripProfit } from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

export default function TripProfitCalculator() {
  const [searchParams] = useSearchParams();
  const [revenue, setRevenue] = useState(58000);
  const [distanceKm, setDistanceKm] = useState(750);
  const [dieselMode, setDieselMode] = useState<"direct" | "kmpl">("direct");
  const [diesel, setDiesel] = useState(21500);
  const [dieselPrice, setDieselPrice] = useState(95.2);
  const [kmpl, setKmpl] = useState(3.5);
  const [toll, setToll] = useState(3400);
  const [batta, setBatta] = useState(3000);
  const [loadingMisc, setLoadingMisc] = useState(1800);
  const [commMode, setCommMode] = useState<"inr" | "pct">("inr");
  const [commissionVal, setCommissionVal] = useState(3500);
  const [detentionCost, setDetentionCost] = useState(1500);
  const [emiFixed, setEmiFixed] = useState(12500);
  const [tripsPerMonth, setTripsPerMonth] = useState(6);
  const [includeReturn, setIncludeReturn] = useState(false);
  const [returnRevenue, setReturnRevenue] = useState(42000);
  const [returnDistanceKm, setReturnDistanceKm] = useState(750);
  const [returnCommission, setReturnCommission] = useState(2500);

  // Accept deep-link handoff from Freight Rate Calculator
  useEffect(() => {
    const qRev = searchParams.get("revenue");
    const qDist = searchParams.get("distance");
    const qDiesel = searchParams.get("diesel");
    const qToll = searchParams.get("toll");
    const qEmi = searchParams.get("emi");
    if (qRev) setRevenue(Number(qRev) || 58000);
    if (qDist) setDistanceKm(Number(qDist) || 750);
    if (qDiesel) {
      setDieselMode("direct");
      setDiesel(Number(qDiesel) || 21500);
    }
    if (qToll) setToll(Number(qToll) || 3400);
    if (qEmi) setEmiFixed(Number(qEmi) || 12500);
  }, [searchParams]);

  const totalDistForFuel = distanceKm + (includeReturn ? returnDistanceKm : 0);
  const effectiveDiesel =
    dieselMode === "kmpl" && kmpl > 0 ? (totalDistForFuel / kmpl) * dieselPrice : diesel;
  const effectiveHeadhaulCommission =
    commMode === "pct" ? (revenue * Math.max(0, commissionVal)) / 100 : commissionVal;

  const result = useMemo(
    () =>
      calculateTripProfit({
        revenueInr: revenue,
        distanceKm,
        dieselInr: effectiveDiesel,
        tollInr: toll,
        battaInr: batta,
        loadingMiscInr: loadingMisc,
        commissionInr: effectiveHeadhaulCommission,
        detentionCostInr: detentionCost,
        emiFixedInr: emiFixed,
        tripsPerMonth,
        includeReturn,
        returnRevenueInr: returnRevenue,
        returnDistanceKm,
        returnCommissionInr: returnCommission,
      }),
    [
      revenue,
      distanceKm,
      effectiveDiesel,
      toll,
      batta,
      loadingMisc,
      effectiveHeadhaulCommission,
      detentionCost,
      emiFixed,
      tripsPerMonth,
      includeReturn,
      returnRevenue,
      returnDistanceKm,
      returnCommission,
    ],
  );

  const resetAll = () => {
    setRevenue(58000);
    setDistanceKm(750);
    setDieselMode("direct");
    setDiesel(21500);
    setDieselPrice(95.2);
    setKmpl(3.5);
    setToll(3400);
    setBatta(3000);
    setLoadingMisc(1800);
    setCommMode("inr");
    setCommissionVal(3500);
    setDetentionCost(1500);
    setEmiFixed(12500);
    setTripsPerMonth(6);
    setIncludeReturn(false);
    setReturnRevenue(42000);
    setReturnDistanceKm(750);
    setReturnCommission(2500);
  };

  const revBase = Math.max(1, result.totalRevenue);
  const costBars = [
    { label: "Diesel", val: effectiveDiesel, color: "bg-navy" },
    { label: "EMI / Fixed", val: emiFixed, color: "bg-slate-500" },
    { label: "Toll + Crew + Misc", val: toll + batta + loadingMisc, color: "bg-sky-500" },
    { label: "Broker Comm.", val: result.totalCommission, color: "bg-amber-500" },
    { label: "Detention", val: detentionCost, color: "bg-red-500" },
  ];

  const summaryText = [
    `Truck Trip Profit & Monthly P&L (ZAFTYS)`,
    `Mode: ${includeReturn ? "Round-Trip (Headhaul + Return)" : "One-Way Trip"} | Distance: ${result.totalDistanceKm} km`,
    `Gross Revenue: ₹${Math.round(result.totalRevenue).toLocaleString("en-IN")} | Total Expense: ₹${Math.round(result.totalExpense).toLocaleString("en-IN")}`,
    `Net Profit: ₹${Math.round(result.netProfit).toLocaleString("en-IN")} (${result.marginPct.toFixed(1)}% margin · ${result.healthVerdict})`,
    `Breakeven Rate: ₹${result.breakevenPerKm.toFixed(1)}/km vs Earned ₹${result.revenuePerKm.toFixed(1)}/km`,
    `Monthly Profit (${tripsPerMonth} trips/mo): ₹${Math.round(result.monthlyNetProfit).toLocaleString("en-IN")}/mo`,
    result.totalCommission > 0
      ? `Broker Commission Leakage: ₹${Math.round(result.annualCommissionLeakage).toLocaleString("en-IN")}/year`
      : "",
    `Calculate free: https://zaftys.com${paths.tools.tripProfitCalculator}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <ToolPageLayout
      slug="trip-profit-calculator"
      name="Truck Trip Profit & Running Cost Calculator"
      seoTitle="Truck Trip Profit & Monthly Running Cost Calculator India | ZAFTYS"
      seoDescription="Calculate net truck profit per trip, monthly truck P&L, margin %, and breakeven ₹/km after diesel, FASTag toll, driver batta, broker commission & EMI."
      h1="Truck Trip Profit & Monthly Running Cost Calculator (Fleet Owners)"
      subtitle="Compute your real net profit per trip, monthly truck P&L, round-trip breakeven ₹/km, and exact annual profit lost to broker commissions and plant detention."
      conversionText="Stop losing 15–30% of your net trip profit to broker cuts. Find direct return loads on TranZfort (₹0 forever) or track per-truck P&L in ZAFTYS TMS."
      conversionCtaLabel="Find Free Return Loads on TranZfort"
      conversionCtaTo={paths.network.tranzfort}
      guideSections={[
        {
          heading: "Why Gross Bhada Hides Real Fleet Owner Profit",
          paragraphs: [
            "Many Indian truck owners judge a lane by gross freight (e.g., ₹58,000 for 750 km) minus diesel and driver batta, forgetting prorated monthly EMI, tyre wear, insurance, FASTag tolls, yard detention, and 5–8% broker commissions. Once fixed standing costs are included, a seemingly strong trip often leaves only 10–18% net margin.",
            "That means even a ₹3,500 broker cut per trip (₹2.52 lakh/year at 6 trips/month per truck) can wipe out 20% to 35% of your actual net take-home profit.",
          ],
        },
        {
          heading: "How to Protect Your Per-Truck Monthly Margin",
          paragraphs: [
            "First, track exact round-trip breakeven ₹/km per vehicle class so dispatchers never accept below-cost return loads. Second, replace informal broker commissions with zero-commission direct load discovery on TranZfort (₹0). Third, digitize trip expenses, FASTag sync, and ePOD billing inside ZAFTYS TMS so cash flow returns in days instead of 45–60 days.",
          ],
        },
      ]}
      faqs={[
        {
          question: "What is a healthy net profit margin per truck trip in India?",
          answer:
            "After accounting for diesel, toll, crew, maintenance, insurance, and prorated EMI, well-managed Indian FTL fleets typically target 12%–20% net trip margin on round-trip utilization.",
        },
        {
          question: "How do I calculate breakeven ₹/km for my truck?",
          answer:
            "Divide total trip expense (variable diesel + toll + batta + commission + prorated fixed EMI/maintenance) by billable kilometres. Any load below this ₹/km loses money unless it repositions you to a high-paying headhaul hub.",
        },
        {
          question: "How much EMI and fixed cost should I allocate per trip?",
          answer:
            "Sum your monthly truck EMI, driver salary, insurance, national permit, and tyre/maintenance reserve, divide by 26–30 operating days to get daily standing cost, and multiply by the trip's total cycle days (including loading/unloading).",
        },
        {
          question: "Why should fleet owners calculate round-trip profit instead of one-way?",
          answer:
            "Headhaul rates often look profitable while return loads trade at 25–35% lower freight. Evaluating the combined headhaul + return trip reveals your true blended ₹/km margin.",
        },
        {
          question: "How much can a single truck save annually by avoiding broker commissions?",
          answer:
            "Paying ₹3,500 per trip in broker cuts across 6 trips per month equals ₹2,52,000 per truck per year, nearly 2 to 3 months of truck EMI saved by booking direct loads on TranZfort (₹0 commission).",
        },
      ]}
      relatedLinks={[
        { label: "Free Truck Load Apps & Marketplaces Guide", to: "/blog/online-truck-load-marketplaces-india-freight-apps-guide", kind: "Guide" },
        { label: "How to Reduce Empty Return Trips", to: "/blog/reduce-empty-return-trips", kind: "Guide" },
        { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={!includeReturn ? "default" : "outline"}
              onClick={() => {
                if (includeReturn) {
                  setIncludeReturn(false);
                  if (dieselMode === "direct") setDiesel((d) => Math.round(d / 2));
                  setToll((t) => Math.round(t / 2));
                  setBatta((b) => Math.round(b / 2));
                  setEmiFixed((e) => Math.round(e / 2));
                }
              }}
            >
              One-Way Trip
            </Button>
            <Button
              type="button"
              size="sm"
              variant={includeReturn ? "default" : "outline"}
              onClick={() => {
                if (!includeReturn) {
                  setIncludeReturn(true);
                  if (dieselMode === "direct") setDiesel((d) => d * 2);
                  setToll((t) => t * 2);
                  setBatta((b) => b * 2);
                  setEmiFixed((e) => e * 2);
                }
              }}
            >
              Round-Trip (Headhaul + Return)
            </Button>
          </div>
          <ToolActionBar
            toolSlug="trip-profit-calculator"
            summaryText={summaryText}
            onReset={resetAll}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-bold text-navy">1. Trip Revenue &amp; Expenses</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Headhaul Revenue (₹)
                </label>
                <Input
                  type="number"
                  className="h-10"
                  value={revenue || ""}
                  onChange={(e) => setRevenue(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Headhaul Distance (km)
                </label>
                <Input
                  type="number"
                  className="h-10"
                  value={distanceKm || ""}
                  onChange={(e) => setDistanceKm(Number(e.target.value))}
                />
              </div>

              {includeReturn && (
                <>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-emerald-800">
                      Return Load Revenue (₹)
                    </label>
                    <Input
                      type="number"
                      className="h-10 border-emerald-300"
                      value={returnRevenue || ""}
                      onChange={(e) => setReturnRevenue(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-emerald-800">
                      Return Distance (km)
                    </label>
                    <Input
                      type="number"
                      className="h-10 border-emerald-300"
                      value={returnDistanceKm || ""}
                      onChange={(e) => setReturnDistanceKm(Number(e.target.value))}
                    />
                  </div>
                </>
              )}

              {/* Diesel Direct vs KMPL toggle */}
              <div className="sm:col-span-2 rounded-lg border border-border bg-slate-50 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-navy">Diesel Spend Input</span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => setDieselMode("direct")}
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                        dieselMode === "direct" ? "bg-navy text-white" : "bg-white text-navy"
                      }`}
                    >
                      Direct ₹
                    </button>
                    <button
                      type="button"
                      onClick={() => setDieselMode("kmpl")}
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                        dieselMode === "kmpl" ? "bg-navy text-white" : "bg-white text-navy"
                      }`}
                    >
                      Calc from KMPL
                    </button>
                  </div>
                </div>
                {dieselMode === "direct" ? (
                  <Input
                    type="number"
                    className="bg-white"
                    value={diesel || ""}
                    onChange={(e) => setDiesel(Number(e.target.value))}
                  />
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-semibold text-muted-foreground">
                        Diesel ₹/L
                      </label>
                      <Input
                        type="number"
                        step="0.1"
                        className="h-9 bg-white text-xs"
                        value={dieselPrice || ""}
                        onChange={(e) => setDieselPrice(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-muted-foreground">
                        Mileage (km/L)
                      </label>
                      <Input
                        type="number"
                        step="0.1"
                        className="h-9 bg-white text-xs"
                        value={kmpl || ""}
                        onChange={(e) => setKmpl(Number(e.target.value))}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">FASTag Toll (₹)</label>
                <Input type="number" value={toll} onChange={(e) => setToll(Number(e.target.value))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Driver Batta &amp; Food (₹)
                </label>
                <Input type="number" value={batta} onChange={(e) => setBatta(Number(e.target.value))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Loading / RTO / Misc (₹)
                </label>
                <Input
                  type="number"
                  value={loadingMisc}
                  onChange={(e) => setLoadingMisc(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Broker Commission ({commMode === "inr" ? "₹" : "%"})
                </label>
                <div className="flex gap-1.5">
                  <Input
                    type="number"
                    value={commissionVal}
                    onChange={(e) => setCommissionVal(Number(e.target.value))}
                  />
                  <select
                    className="h-10 rounded-md border border-input bg-background px-2 text-xs"
                    value={commMode}
                    onChange={(e) => {
                      const next = e.target.value as "inr" | "pct";
                      setCommMode(next);
                      setCommissionVal(next === "pct" ? 6 : 3500);
                    }}
                  >
                    <option value="inr">₹</option>
                    <option value="pct">%</option>
                  </select>
                </div>
              </div>

              {includeReturn && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Return Broker Comm. (₹)
                  </label>
                  <Input
                    type="number"
                    value={returnCommission}
                    onChange={(e) => setReturnCommission(Number(e.target.value))}
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Detention / Delay Cost (₹)
                </label>
                <Input
                  type="number"
                  value={detentionCost}
                  onChange={(e) => setDetentionCost(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Prorated EMI + Ins + Maint (₹)
                </label>
                <Input
                  type="number"
                  value={emiFixed}
                  onChange={(e) => setEmiFixed(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Trips / Month (Monthly P&amp;L)
                </label>
                <Input
                  type="number"
                  min={1}
                  max={30}
                  value={tripsPerMonth || ""}
                  onChange={(e) => setTripsPerMonth(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-navy/15 bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-navy">2. Net Profit &amp; Monthly P&amp;L</h2>
              <Badge
                variant={
                  result.healthVerdict === "Healthy Margin"
                    ? "default"
                    : result.healthVerdict === "Thin Margin"
                      ? "secondary"
                      : "destructive"
                }
              >
                {result.healthVerdict}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-navy p-4 text-white">
                <p className="text-[11px] font-medium uppercase text-silver">Net Trip Profit</p>
                <p className="mt-1 font-heading text-2xl font-bold">
                  ₹{Math.round(result.netProfit).toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-silver">Margin: {result.marginPct.toFixed(1)}%</p>
              </div>
              <div className="rounded-lg bg-white p-4 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">Breakeven vs Earned</p>
                <p className="mt-1 font-heading text-xl font-bold text-navy">
                  ₹{result.breakevenPerKm.toFixed(1)} / km
                </p>
                <p className="text-xs text-muted-foreground">
                  Earned: ₹{result.revenuePerKm.toFixed(1)}/km
                </p>
              </div>
            </div>

            {/* Monthly & Annual P&L */}
            <div className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-white p-3.5 text-xs">
              <div>
                <p className="text-[10px] font-bold uppercase text-muted-foreground">
                  Monthly Net Profit ({tripsPerMonth} trips)
                </p>
                <p
                  className={`mt-0.5 font-heading text-lg font-bold ${
                    result.monthlyNetProfit >= 0 ? "text-emerald-700" : "text-red-600"
                  }`}
                >
                  ₹{Math.round(result.monthlyNetProfit).toLocaleString("en-IN")}/mo
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-muted-foreground">
                  Annual Broker Cut Leakage
                </p>
                <p className="mt-0.5 font-heading text-lg font-bold text-amber-700">
                  ₹{Math.round(result.annualCommissionLeakage).toLocaleString("en-IN")}/yr
                </p>
              </div>
            </div>

            {/* Expense Share Breakdown */}
            <div className="rounded-lg bg-white p-4 shadow-sm space-y-2 text-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-navy">
                Expense Share of Revenue
              </p>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200">
                {costBars.map((b) => (
                  <div
                    key={b.label}
                    className={b.color}
                    style={{ width: `${Math.min(100, (b.val / revBase) * 100)}%` }}
                    title={`${b.label}: ₹${Math.round(b.val).toLocaleString("en-IN")}`}
                  />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-1">
                {costBars.map((b) => (
                  <div key={b.label} className="flex justify-between">
                    <span className="text-muted-foreground">{b.label}</span>
                    <strong className="text-navy">
                      {((b.val / revBase) * 100).toFixed(0)}%
                    </strong>
                  </div>
                ))}
              </div>
            </div>

            {result.totalCommission > 0 && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                <strong>Broker Commission Impact:</strong> Paying ₹
                {Math.round(result.totalCommission).toLocaleString("en-IN")} in broker commission consumed{" "}
                <strong>{result.commissionShareOfProfit.toFixed(1)}%</strong> of your potential trip profit (₹
                {Math.round(result.profitWithoutCommission).toLocaleString("en-IN")} without commission), or{" "}
                <strong>₹{Math.round(result.annualCommissionLeakage).toLocaleString("en-IN")}/year</strong>{" "}
                per truck at {tripsPerMonth} trips/month.
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
