import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertTriangle, CheckCircle2, TrendingUp } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import { calculateTripProfit } from "@/lib/tools/calculators";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

type TripProfitState = {
  revenue: number;
  distanceKm: number;
  dieselMode: "direct" | "kmpl";
  diesel: number;
  dieselPrice: number;
  kmpl: number;
  toll: number;
  batta: number;
  loadingMisc: number;
  commMode: "inr" | "pct";
  commissionVal: number;
  detentionCost: number;
  emiFixed: number;
  loanEmi: number;
  tripsPerMonth: number;
  includeReturn: boolean;
  returnRevenue: number;
  returnDistanceKm: number;
  returnCommission: number;
  returnDiesel: number;
  returnToll: number;
  returnBattaMisc: number;
};

const INITIAL_TRIP_PROFIT_STATE: TripProfitState = {
  revenue: 58000,
  distanceKm: 750,
  dieselMode: "direct",
  diesel: 21500,
  dieselPrice: 95.2,
  kmpl: 3.5,
  toll: 3400,
  batta: 3000,
  loadingMisc: 1800,
  commMode: "inr",
  commissionVal: 3500,
  detentionCost: 1500,
  emiFixed: 5500,
  loanEmi: 7000,
  tripsPerMonth: 6,
  includeReturn: false,
  returnRevenue: 42000,
  returnDistanceKm: 750,
  returnCommission: 2500,
  returnDiesel: 20500,
  returnToll: 3400,
  returnBattaMisc: 3800,
};

export default function TripProfitCalculator() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, setState] = useToolStorage<TripProfitState>(
    "zaftys_tool_trip_profit_v2",
    INITIAL_TRIP_PROFIT_STATE,
  );
  const {
    revenue,
    distanceKm,
    dieselMode,
    diesel,
    dieselPrice,
    kmpl,
    toll,
    batta,
    loadingMisc,
    commMode,
    commissionVal,
    detentionCost,
    emiFixed,
    loanEmi,
    tripsPerMonth,
    includeReturn,
    returnRevenue,
    returnDistanceKm,
    returnCommission,
    returnDiesel,
    returnToll,
    returnBattaMisc,
  } = state;
  const setRevenue = (v: number) => setState((p) => ({ ...p, revenue: v }));
  const setDistanceKm = (v: number) => setState((p) => ({ ...p, distanceKm: v }));
  const setDieselMode = (v: "direct" | "kmpl") => setState((p) => ({ ...p, dieselMode: v }));
  const setDiesel = (v: number) => setState((p) => ({ ...p, diesel: v }));
  const setDieselPrice = (v: number) => setState((p) => ({ ...p, dieselPrice: v }));
  const setKmpl = (v: number) => setState((p) => ({ ...p, kmpl: v }));
  const setToll = (v: number) => setState((p) => ({ ...p, toll: v }));
  const setBatta = (v: number) => setState((p) => ({ ...p, batta: v }));
  const setLoadingMisc = (v: number) => setState((p) => ({ ...p, loadingMisc: v }));
  const setCommMode = (v: "inr" | "pct") => setState((p) => ({ ...p, commMode: v }));
  const setCommissionVal = (v: number) => setState((p) => ({ ...p, commissionVal: v }));
  const setDetentionCost = (v: number) => setState((p) => ({ ...p, detentionCost: v }));
  const setEmiFixed = (v: number) => setState((p) => ({ ...p, emiFixed: v }));
  const setLoanEmi = (v: number) => setState((p) => ({ ...p, loanEmi: v }));
  const setTripsPerMonth = (v: number) => setState((p) => ({ ...p, tripsPerMonth: v }));
  const setIncludeReturn = (v: boolean) => setState((p) => ({ ...p, includeReturn: v }));
  const setReturnRevenue = (v: number) => setState((p) => ({ ...p, returnRevenue: v }));
  const setReturnDistanceKm = (v: number) => setState((p) => ({ ...p, returnDistanceKm: v }));
  const setReturnCommission = (v: number) => setState((p) => ({ ...p, returnCommission: v }));
  const setReturnDiesel = (v: number) => setState((p) => ({ ...p, returnDiesel: v }));
  const setReturnToll = (v: number) => setState((p) => ({ ...p, returnToll: v }));
  const setReturnBattaMisc = (v: number) => setState((p) => ({ ...p, returnBattaMisc: v }));

  // Accept deep-link handoff from Freight Rate Calculator and consume once
  useEffect(() => {
    const qRev = searchParams.get("revenue");
    const qDist = searchParams.get("distance");
    const qDiesel = searchParams.get("diesel");
    const qToll = searchParams.get("toll");
    const qEmi = searchParams.get("emi");
    const qBatta = searchParams.get("batta") ?? searchParams.get("driverAndMisc");
    const qOther = searchParams.get("other");
    if (!qRev && !qDist && !qDiesel && !qToll && !qEmi && !qBatta && !qOther) return;

    setState((prev) => {
      const next = { ...prev, includeReturn: false };
      if (qRev !== null && !Number.isNaN(Number(qRev))) {
        next.revenue = Math.max(0, Number(qRev));
        // Zero stale sample brokerage/detention when hydrating a clean Tool 05 benchmark
        next.commissionVal = 0;
        next.detentionCost = 0;
        next.loadingMisc = 0;
        next.loanEmi = 0;
      }
      if (qDist !== null && !Number.isNaN(Number(qDist))) {
        next.distanceKm = Math.max(1, Number(qDist));
      }
      if (qDiesel !== null && !Number.isNaN(Number(qDiesel))) {
        next.dieselMode = "direct";
        next.diesel = Math.max(0, Number(qDiesel));
      }
      if (qToll !== null && !Number.isNaN(Number(qToll))) {
        next.toll = Math.max(0, Number(qToll));
      }
      if (qEmi !== null && !Number.isNaN(Number(qEmi))) {
        next.emiFixed = Math.max(0, Number(qEmi));
      }
      if (qBatta !== null && qBatta !== "" && !Number.isNaN(Number(qBatta))) {
        next.batta = Math.max(0, Number(qBatta));
      }
      if (qOther !== null && qOther !== "" && !Number.isNaN(Number(qOther))) {
        next.loadingMisc = Math.max(0, Number(qOther));
      }
      return next;
    });
    setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams, setState]);

  const headhaulDiesel =
    dieselMode === "kmpl" && kmpl > 0 ? (Math.max(0, distanceKm) / kmpl) * dieselPrice : diesel;
  const effectiveReturnDiesel =
    dieselMode === "kmpl" && kmpl > 0
      ? (Math.max(0, returnDistanceKm) / kmpl) * dieselPrice
      : returnDiesel;
  const effectiveHeadhaulCommission =
    commMode === "pct" ? (Math.max(0, revenue) * Math.max(0, commissionVal)) / 100 : Math.max(0, commissionVal);
  const effectiveReturnCommission =
    commMode === "pct" ? (Math.max(0, returnRevenue) * Math.max(0, returnCommission)) / 100 : Math.max(0, returnCommission);

  const result = useMemo(
    () =>
      calculateTripProfit({
        revenueInr: revenue,
        distanceKm,
        dieselInr: headhaulDiesel,
        tollInr: toll,
        battaInr: batta,
        loadingMiscInr: loadingMisc,
        commissionInr: effectiveHeadhaulCommission,
        detentionCostInr: detentionCost,
        emiFixedInr: emiFixed,
        loanEmiInr: loanEmi,
        tripsPerMonth,
        includeReturn,
        returnRevenueInr: returnRevenue,
        returnDistanceKm,
        returnCommissionInr: effectiveReturnCommission,
        returnDieselInr: effectiveReturnDiesel,
        returnTollInr: returnToll,
        returnBattaMiscInr: returnBattaMisc,
      }),
    [
      revenue,
      distanceKm,
      headhaulDiesel,
      toll,
      batta,
      loadingMisc,
      effectiveHeadhaulCommission,
      detentionCost,
      emiFixed,
      loanEmi,
      tripsPerMonth,
      includeReturn,
      returnRevenue,
      returnDistanceKm,
      effectiveReturnCommission,
      effectiveReturnDiesel,
      returnToll,
      returnBattaMisc,
    ],
  );

  const resetAll = () => {
    setState(INITIAL_TRIP_PROFIT_STATE);
  };

  const applyEmptyDeadheadReturn = () => {
    setState((p) => ({
      ...p,
      includeReturn: true,
      returnRevenue: 0,
      returnCommission: 0,
      returnDistanceKm: p.distanceKm,
      returnDiesel: Math.round(headhaulDiesel * 0.75),
      returnToll: p.toll,
      returnBattaMisc: Math.round(p.batta * 0.8),
    }));
  };

  const revBase = result.totalRevenue > 0 ? result.totalRevenue : 0;
  const costBars = [
    { label: "Diesel", val: Math.max(0, result.totalDiesel), color: "bg-slate-200", dot: "bg-slate-200" },
    { label: "Standing + Loan EMI", val: Math.max(0, result.standingMaint + result.loanEmi), color: "bg-slate-400", dot: "bg-slate-400" },
    { label: "Toll + Crew + Misc", val: Math.max(0, result.totalToll + result.totalBattaMisc), color: "bg-sky-400/70", dot: "bg-sky-400/70" },
    { label: "Broker Comm.", val: Math.max(0, result.totalCommission), color: "bg-amber-400/70", dot: "bg-amber-400/70" },
    { label: "Detention", val: Math.max(0, detentionCost), color: "bg-rose-400/75", dot: "bg-rose-400/75" },
  ];

  const healthTone =
    result.healthVerdict === "Healthy Margin"
      ? { color: "text-emerald-300", icon: CheckCircle2 }
      : result.healthVerdict === "Thin Margin"
        ? { color: "text-amber-300", icon: TrendingUp }
        : { color: "text-rose-300", icon: AlertTriangle };
  const HealthIcon = healthTone.icon;

  const summaryText = [
    `Truck Trip Profit & Monthly P&L (ZAFTYS)`,
    `Mode: ${includeReturn ? "Round-Trip (Headhaul + Return)" : "One-Way Trip"} | Distance: ${result.totalDistanceKm} km`,
    `Gross Revenue: ₹${Math.round(result.totalRevenue).toLocaleString("en-IN")} | Total Expense: ₹${Math.round(result.totalExpense).toLocaleString("en-IN")}`,
    `Net Profit: ${result.netProfit < 0 ? "-" : ""}₹${Math.abs(Math.round(result.netProfit)).toLocaleString("en-IN")} (${result.marginPct.toFixed(1)}% margin · ${result.healthVerdict})`,
    `Breakeven Rate: ₹${result.breakevenPerKm.toFixed(1)}/km vs Earned ₹${result.revenuePerKm.toFixed(1)}/km`,
    `Monthly Profit (${tripsPerMonth} trips/mo): ${result.monthlyNetProfit < 0 ? "-" : ""}₹${Math.abs(Math.round(result.monthlyNetProfit)).toLocaleString("en-IN")}/mo`,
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
      seoTitle="Free Truck Trip Profit & P&L Calculator | ZAFTYS"
      seoDescription="Calculate net truck profit per trip, monthly truck P&L, margin %, and breakeven ₹/km after diesel, FASTag toll, driver batta, broker commission & EMI."
      h1="Truck Trip Profit & Monthly Running Cost Calculator (Fleet Owners)"
      subtitle="Compute your real net profit per trip, monthly truck P&L, round-trip breakeven ₹/km, and exact annual profit lost to broker commissions and plant detention."
      conversionText="Keep your full trip margin with 0% commission. Find direct return loads on TranZfort ($0 forever) or track per-truck P&L in ZAFTYS TMS."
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
        { label: "Guide: How to Calculate Truck Breakeven ₹/km and Cut Brokerage Losses", to: "/blog/truck-trip-profit-breakeven-emi-empty-return-broker-commission-india", kind: "Guide" },
        { label: "Free Truck Load Apps & Marketplaces Guide", to: "/blog/online-truck-load-marketplaces-india-freight-apps-guide", kind: "Guide" },
        { label: "How to Reduce Empty Return Trips", to: "/blog/reduce-empty-return-trips", kind: "Guide" },
        { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="hw-well inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5">
            <button
              type="button"
              aria-pressed={!includeReturn}
              onClick={() => setIncludeReturn(false)}
              className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                !includeReturn
                  ? "hw-key-tone-emerald text-white"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              One-Way Trip
            </button>
            <button
              type="button"
              aria-pressed={includeReturn}
              onClick={() => setIncludeReturn(true)}
              className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                includeReturn
                  ? "hw-key-tone-emerald text-white"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Round-Trip (Headhaul + Return)
            </button>
          </div>
          <ToolActionBar
            toolSlug="trip-profit-calculator"
            summaryText={summaryText}
            onDownloadPdf={() =>
              downloadToolSummaryPdf({
                filename: "ZAFTYS-Trip-Profit-PnL.pdf",
                title: "Truck Trip Profit & Running Cost P&L",
                subtitle: `${includeReturn ? "Round-Trip" : "One-Way"} · ${result.totalDistanceKm} km · ${tripsPerMonth} ${includeReturn ? "round-trips" : "trips"}/month`,
                badge: `${result.healthVerdict} (${result.marginPct.toFixed(1)}%)`,
                sections: [
                  {
                    heading: "Trip Revenue & Itemized Expenses",
                    rows: [
                      ["Total Freight Revenue", `₹${Math.round(result.totalRevenue).toLocaleString("en-IN")}`],
                      ["Diesel Expense (Total)", `₹${Math.round(result.totalDiesel).toLocaleString("en-IN")}`],
                      ["Toll + Driver Batta + Loading/Misc", `₹${Math.round(result.totalToll + result.totalBattaMisc).toLocaleString("en-IN")}`],
                      ["Standing Fixed + Tyre/Maint Reserve", `₹${Math.round(result.standingMaint).toLocaleString("en-IN")}`],
                      ["Broker Commission (Total)", `₹${Math.round(result.totalCommission).toLocaleString("en-IN")}`],
                      ["Detention / Delay Cost", `₹${Math.round(Math.max(0, detentionCost)).toLocaleString("en-IN")}`],
                      [
                        "Operating Profit (Before Loan EMI)",
                        `${result.operatingProfit < 0 ? "-" : ""}₹${Math.round(Math.abs(result.operatingProfit)).toLocaleString("en-IN")} (${result.operatingMarginPct.toFixed(1)}%)`,
                      ],
                      ["Prorated Truck Loan EMI", `₹${Math.round(result.loanEmi).toLocaleString("en-IN")}`],
                      [
                        "Net Cash Surplus After EMI",
                        `${result.netProfit < 0 ? "-" : ""}₹${Math.round(Math.abs(result.netProfit)).toLocaleString("en-IN")} (${result.marginPct.toFixed(1)}%)`,
                      ],
                      ["Breakeven vs Earned ₹/km", `₹${result.breakevenPerKm.toFixed(2)}/km vs ₹${result.revenuePerKm.toFixed(2)}/km`],
                    ],
                  },
                  {
                    heading: "Monthly & Annual Projection",
                    rows: [
                      [
                        `Monthly Cash Profit (${tripsPerMonth} ${includeReturn ? "round-trips" : "trips"}/mo)`,
                        `${result.monthlyNetProfit < 0 ? "-" : ""}₹${Math.round(Math.abs(result.monthlyNetProfit)).toLocaleString("en-IN")}`,
                      ],
                      ["Annual Broker Leakage", `₹${Math.round(result.annualCommissionLeakage).toLocaleString("en-IN")}/yr`],
                    ],
                  },
                ],
                notes: [
                  "Indicative operational P&L only, excludes GST, TDS, income tax, and depreciation adjustments. Verify against actual trip vouchers.",
                ],
              })
            }
            pdfLabel="Download P&L PDF"
            onReset={resetAll}
          />
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-bold text-slate-100">1. Trip Revenue &amp; Expenses</h2>
            <div className="hw-module grid gap-3.5 rounded-2xl p-4 sm:grid-cols-2 sm:p-5">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Headhaul Revenue (₹)
                </span>
                <ToolNumberInput
                  min={0}
                  className="h-10 tabular-nums"
                  value={revenue}
                  onValueChange={setRevenue}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Headhaul Distance (km)
                </span>
                <ToolNumberInput
                  min={0}
                  className="h-10 tabular-nums"
                  value={distanceKm}
                  onValueChange={setDistanceKm}
                />
              </label>

              {includeReturn && (
                <div className="hw-well sm:col-span-2 rounded-2xl p-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                      Return Leg Revenue &amp; Explicit Costs
                    </span>
                    <button
                      type="button"
                      onClick={applyEmptyDeadheadReturn}
                      className="hw-key rounded-lg px-2.5 py-1 text-[11px] font-semibold text-slate-100 hover:text-white"
                    >
                      Empty Deadhead Preset (~75% fuel)
                    </button>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold text-slate-200">
                        Return Load Revenue (₹)
                      </span>
                      <ToolNumberInput
                        min={0}
                        className="h-9 text-xs tabular-nums"
                        value={returnRevenue}
                        onValueChange={setReturnRevenue}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold text-slate-200">
                        Return Distance (km)
                      </span>
                      <ToolNumberInput
                        min={0}
                        className="h-9 text-xs tabular-nums"
                        value={returnDistanceKm}
                        onValueChange={setReturnDistanceKm}
                      />
                    </label>
                    {dieselMode === "direct" && (
                      <label className="block">
                        <span className="mb-1 block text-[11px] font-semibold text-slate-200">
                          Return Diesel Spend (₹)
                        </span>
                        <ToolNumberInput
                          min={0}
                          className="h-9 text-xs tabular-nums"
                          value={returnDiesel}
                          onValueChange={setReturnDiesel}
                        />
                      </label>
                    )}
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold text-slate-200">
                        Return FASTag Toll (₹)
                      </span>
                      <ToolNumberInput
                        min={0}
                        className="h-9 text-xs tabular-nums"
                        value={returnToll}
                        onValueChange={setReturnToll}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold text-slate-200">
                        Return Batta + Loading/Misc (₹)
                      </span>
                      <ToolNumberInput
                        min={0}
                        className="h-9 text-xs tabular-nums"
                        value={returnBattaMisc}
                        onValueChange={setReturnBattaMisc}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold text-slate-200">
                        Return Broker Comm. ({commMode === "inr" ? "₹" : "%"})
                      </span>
                      <ToolNumberInput
                        min={0}
                        max={commMode === "pct" ? 100 : undefined}
                        className="h-9 text-xs tabular-nums"
                        value={returnCommission}
                        onValueChange={setReturnCommission}
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Diesel Direct vs KMPL toggle */}
              <div className="hw-well sm:col-span-2 rounded-2xl p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-100">
                    {includeReturn ? "Headhaul Diesel Spend" : "Diesel Spend Input"}
                  </span>
                  <div className="hw-module inline-flex gap-1 rounded-xl p-1">
                    <button
                      type="button"
                      aria-pressed={dieselMode === "direct"}
                      onClick={() => setDieselMode("direct")}
                      className={`min-h-[30px] rounded-lg px-2.5 py-0.5 text-[11px] font-bold transition-all ${
                        dieselMode === "direct"
                          ? "hw-key-tone-emerald text-white"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      Direct ₹
                    </button>
                    <button
                      type="button"
                      aria-pressed={dieselMode === "kmpl"}
                      onClick={() => setDieselMode("kmpl")}
                      className={`min-h-[30px] rounded-lg px-2.5 py-0.5 text-[11px] font-bold transition-all ${
                        dieselMode === "kmpl"
                          ? "hw-key-tone-emerald text-white"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      Calc from KMPL
                    </button>
                  </div>
                </div>
                {dieselMode === "direct" ? (
                  <ToolNumberInput
                    aria-label="Direct diesel spend in rupees"
                    min={0}
                    className="tabular-nums"
                    value={diesel}
                    onValueChange={setDiesel}
                  />
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="block">
                      <span className="text-[11px] font-semibold text-slate-300">Diesel ₹/L</span>
                      <ToolNumberInput
                        min={0}
                        className="mt-1 h-9 text-xs tabular-nums"
                        value={dieselPrice}
                        onValueChange={setDieselPrice}
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-semibold text-slate-300">Mileage (km/L)</span>
                      <ToolNumberInput
                        min={0.1}
                        className="mt-1 h-9 text-xs tabular-nums"
                        value={kmpl}
                        onValueChange={setKmpl}
                      />
                    </label>
                  </div>
                )}
              </div>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">FASTag Toll (₹)</span>
                <ToolNumberInput min={0} className="tabular-nums" value={toll} onValueChange={setToll} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Driver Batta &amp; Food (₹)
                </span>
                <ToolNumberInput min={0} className="tabular-nums" value={batta} onValueChange={setBatta} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Loading / RTO / Misc (₹)
                </span>
                <ToolNumberInput
                  min={0}
                  className="tabular-nums"
                  value={loadingMisc}
                  onValueChange={setLoadingMisc}
                />
              </label>
              <div>
                <label htmlFor="tp-broker-comm" className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Broker Commission ({commMode === "inr" ? "₹" : "%"})
                </label>
                <div className="flex items-center gap-2">
                  <ToolNumberInput
                    id="tp-broker-comm"
                    min={0}
                    max={commMode === "pct" ? 100 : undefined}
                    className="min-w-0 flex-1 tabular-nums"
                    value={commissionVal}
                    onValueChange={setCommissionVal}
                  />
                  <div className="hw-well inline-flex shrink-0 gap-1 rounded-xl p-1">
                    <button
                      type="button"
                      aria-pressed={commMode === "inr"}
                      onClick={() => {
                        if (commMode !== "inr") {
                          setCommMode("inr");
                          setCommissionVal(Math.round((revenue * Math.max(0, commissionVal)) / 100));
                          setReturnCommission(Math.round((returnRevenue * Math.max(0, returnCommission)) / 100));
                        }
                      }}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                        commMode === "inr" ? "hw-key-tone-emerald text-white" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      ₹
                    </button>
                    <button
                      type="button"
                      aria-pressed={commMode === "pct"}
                      onClick={() => {
                        if (commMode !== "pct") {
                          setCommMode("pct");
                          setCommissionVal(
                            revenue > 0 ? Math.min(100, Number(((commissionVal / revenue) * 100).toFixed(1))) : 6,
                          );
                          setReturnCommission(
                            returnRevenue > 0
                              ? Math.min(100, Number(((returnCommission / returnRevenue) * 100).toFixed(1)))
                              : 6,
                          );
                        }
                      }}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                        commMode === "pct" ? "hw-key-tone-emerald text-white" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      %
                    </button>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-2 grid gap-3.5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                    Detention / Delay Cost (₹)
                  </span>
                  <ToolNumberInput
                    min={0}
                    className="tabular-nums"
                    value={detentionCost}
                    onValueChange={setDetentionCost}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                    Standing + Tyre/Maint Reserve (₹)
                  </span>
                  <ToolNumberInput
                    min={0}
                    className="tabular-nums"
                    value={emiFixed}
                    onValueChange={setEmiFixed}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                    Prorated Loan EMI (₹, 0 if Paid-Off)
                  </span>
                  <ToolNumberInput
                    min={0}
                    className="tabular-nums"
                    value={loanEmi}
                    onValueChange={setLoanEmi}
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                    {includeReturn ? "Round-Trips / Month (P&L)" : "One-Way Trips / Month (P&L)"}
                  </span>
                  <ToolNumberInput
                    min={1}
                    max={30}
                    integer
                    emptyFallback={1}
                    className="tabular-nums"
                    value={tripsPerMonth}
                    onValueChange={setTripsPerMonth}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="hw-well space-y-4 rounded-2xl p-4 sm:p-5 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-slate-100">2. Net Profit &amp; Monthly P&amp;L</h2>
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${healthTone.color}`}>
                <HealthIcon size={14} />
                {result.healthVerdict}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="hw-lcd-panel rounded-2xl p-4 text-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200/90">
                  Net Cash Surplus (After EMI)
                </p>
                <p className="mt-1 font-heading text-2xl font-bold tabular-nums">
                  {result.netProfit < 0 ? "-" : ""}₹{Math.abs(Math.round(result.netProfit)).toLocaleString("en-IN")}
                </p>
                <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
                  Operating Profit (pre-EMI): {result.operatingProfit < 0 ? "-" : ""}₹
                  {Math.abs(Math.round(result.operatingProfit)).toLocaleString("en-IN")} ({result.marginPct.toFixed(1)}% net)
                </p>
              </div>
              <div
                className={`${
                  result.revenuePerKm >= result.breakevenPerKm ? "hw-meter-sky" : "hw-meter-rose"
                } rounded-2xl p-4`}
              >
                <p
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    result.revenuePerKm >= result.breakevenPerKm ? "text-slate-300" : "text-rose-300"
                  }`}
                >
                  Breakeven vs Earned
                </p>
                <p className="mt-1 font-heading text-xl font-bold text-white tabular-nums">
                  ₹{result.breakevenPerKm.toFixed(1)} / km
                </p>
                <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
                  Earned: ₹{result.revenuePerKm.toFixed(1)}/km
                </p>
              </div>
            </div>

            {result.highMonthlyKmWarning && (
              <div className="hw-meter-amber flex items-start gap-2 rounded-2xl p-3 text-xs text-amber-100">
                <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber-300" />
                <span>
                  Monthly run rate is <strong>{result.monthlyDistanceKm.toLocaleString("en-IN")} km/mo</strong> ({tripsPerMonth}{" "}
                  {includeReturn ? "round-trips" : "trips"}). Verify realistic single-driver turnaround days before projecting monthly P&amp;L.
                </span>
              </div>
            )}

            {/* Monthly & Annual P&L */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div
                className={`${
                  result.monthlyNetProfit >= 0 ? "hw-meter-emerald" : "hw-meter-rose"
                } rounded-2xl p-4`}
              >
                <p
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    result.monthlyNetProfit >= 0 ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  Monthly Profit ({tripsPerMonth} trips)
                </p>
                <p
                  className={`mt-1 font-heading text-lg font-bold tabular-nums ${
                    result.monthlyNetProfit >= 0 ? "text-emerald-200" : "text-rose-200"
                  }`}
                >
                  {result.monthlyNetProfit < 0 ? "-" : ""}₹{Math.abs(Math.round(result.monthlyNetProfit)).toLocaleString("en-IN")}/mo
                </p>
              </div>
              <div className="hw-meter-amber rounded-2xl p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Annual Broker Leakage
                </p>
                <p className="mt-1 font-heading text-lg font-bold text-amber-200 tabular-nums">
                  ₹{Math.round(result.annualCommissionLeakage).toLocaleString("en-IN")}/yr
                </p>
              </div>
            </div>

            {/* Expense Share Breakdown */}
            <div className="hw-module rounded-2xl p-4 space-y-2.5 text-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Expense Share of Revenue
              </p>
              <div className="hw-well flex h-3.5 w-full overflow-hidden rounded-full p-0.5">
                {costBars.map((b) => {
                  const barDenom = Math.max(revBase, result.totalExpense);
                  return (
                    <div
                      key={b.label}
                      className={b.color}
                      style={{ width: `${Math.min(100, (b.val / barDenom) * 100)}%` }}
                      title={`${b.label}: ₹${Math.round(b.val).toLocaleString("en-IN")}`}
                    />
                  );
                })}
              </div>
              <div className="grid grid-cols-1 gap-x-4 gap-y-2 pt-1 tabular-nums sm:grid-cols-2">
                {costBars.map((b) => (
                  <div key={b.label} className="flex justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-slate-200">
                      <span className={`h-2 w-2 shrink-0 rounded-full ${b.dot}`} />
                      {b.label}
                    </span>
                    <strong className="text-white">
                      {revBase > 0 ? `${((b.val / revBase) * 100).toFixed(0)}%` : "0%"}
                    </strong>
                  </div>
                ))}
              </div>
            </div>

            {result.totalCommission > 0 && (
              <div className="hw-meter-amber rounded-2xl p-4 text-xs leading-relaxed text-amber-100 tabular-nums">
                <strong className="text-white">Broker Commission Impact:</strong>{" "}
                {result.profitWithoutCommission > 0 ? (
                  <>
                    Paying ₹{Math.round(result.totalCommission).toLocaleString("en-IN")} in broker commission consumed{" "}
                    <strong className="text-white">{result.commissionShareOfProfit.toFixed(1)}%</strong> of your potential trip profit (₹
                    {Math.round(result.profitWithoutCommission).toLocaleString("en-IN")} without commission), or{" "}
                  </>
                ) : (
                  <>
                    Paying ₹{Math.round(result.totalCommission).toLocaleString("en-IN")} in broker commission deepened your trip loss (
                    {result.profitWithoutCommission < 0 ? "-" : ""}₹{Math.abs(Math.round(result.profitWithoutCommission)).toLocaleString("en-IN")} before commission), or{" "}
                  </>
                )}
                <strong className="text-white">₹{Math.round(result.annualCommissionLeakage).toLocaleString("en-IN")}/year</strong>{" "}
                per truck at {tripsPerMonth} trips/month.
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
