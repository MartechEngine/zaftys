import { useState } from "react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { Input } from "@/components/ui/input";
import { calculateTripProfit } from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

export default function TripProfitCalculator() {
  const [revenue, setRevenue] = useState(58000);
  const [distanceKm, setDistanceKm] = useState(750);
  const [diesel, setDiesel] = useState(21500);
  const [toll, setToll] = useState(3400);
  const [batta, setBatta] = useState(3000);
  const [loadingMisc, setLoadingMisc] = useState(1800);
  const [commission, setCommission] = useState(3500);
  const [detentionCost, setDetentionCost] = useState(1500);
  const [emiFixed, setEmiFixed] = useState(12500);

  const result = calculateTripProfit({
    revenueInr: revenue,
    distanceKm,
    dieselInr: diesel,
    tollInr: toll,
    battaInr: batta,
    loadingMiscInr: loadingMisc,
    commissionInr: commission,
    detentionCostInr: detentionCost,
    emiFixedInr: emiFixed,
  });

  return (
    <ToolPageLayout
      slug="trip-profit-calculator"
      name="Truck Trip Profit & Running Cost Calculator"
      seoTitle="Truck Trip Profit & Monthly Running Cost Calculator India | ZAFTYS"
      seoDescription="Calculate net truck profit per trip, margin %, and breakeven ₹/km after diesel, FASTag toll, driver batta, broker commission, detention & EMI."
      h1="Truck Trip Profit & Running Cost Calculator (Fleet Owners)"
      subtitle="See your real net profit per trip, margin %, breakeven ₹/km, and exactly how much of your net profit is eaten by broker commissions and plant detention."
      conversionText="Stop losing 15–30% of your net trip profit to broker cuts. Find direct return loads on TranZfort (₹0 forever) or track per-truck P&L in ZAFTYS TMS."
      conversionCtaLabel="Find Free Return Loads on TranZfort"
      conversionCtaTo={paths.network.tranzfort}
      guideSections={[
        {
          heading: "Why Gross Bhada Hides Real Fleet Owner Profit",
          paragraphs: [
            "Many Indian truck owners judge a lane by gross freight (e.g., ₹58,000 for 750 km) minus diesel and driver batta—forgetting prorated monthly EMI, tyre wear, insurance, FASTag tolls, yard detention, and 5–8% broker commissions. Once fixed standing costs are included, a seemingly strong trip often leaves only 10–18% net margin.",
            "That means even a ₹3,500 broker cut on a return load can wipe out 20% to 35% of your actual net take-home profit on the trip.",
          ],
        },
        {
          heading: "How to Protect Your Per-Truck Monthly Margin",
          paragraphs: [
            "First, track exact breakeven ₹/km per vehicle class so dispatchers never accept below-cost return loads. Second, replace informal broker commissions with zero-commission direct load discovery on TranZfort (₹0). Third, digitize trip expenses, FASTag sync, and ePOD billing inside ZAFTYS TMS so cash flow returns in days instead of 45–60 days.",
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
      ]}
      relatedLinks={[
        { label: "Free Truck Load Apps & Marketplaces Guide", to: "/blog/online-truck-load-marketplaces-india-freight-apps-guide", kind: "Guide" },
        { label: "How to Reduce Empty Return Trips", to: "/blog/reduce-empty-return-trips", kind: "Guide" },
        { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, kind: "Tool" },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-heading text-lg font-bold text-navy">1. Trip Revenue & Expenses</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Trip Freight Revenue (₹)</label>
              <Input type="number" className="h-11" value={revenue} onChange={(e) => setRevenue(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Distance (km)</label>
              <Input type="number" className="h-11" value={distanceKm} onChange={(e) => setDistanceKm(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Diesel Spend (₹)</label>
              <Input type="number" value={diesel} onChange={(e) => setDiesel(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">FASTag Toll (₹)</label>
              <Input type="number" value={toll} onChange={(e) => setToll(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Driver Batta & Food (₹)</label>
              <Input type="number" value={batta} onChange={(e) => setBatta(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Loading / RTO / Misc (₹)</label>
              <Input type="number" value={loadingMisc} onChange={(e) => setLoadingMisc(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Broker Commission (₹)</label>
              <Input type="number" value={commission} onChange={(e) => setCommission(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Detention / Delay Cost (₹)</label>
              <Input type="number" value={detentionCost} onChange={(e) => setDetentionCost(Number(e.target.value))} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-navy">Prorated EMI + Insurance + Tyre/Maint (₹)</label>
              <Input type="number" value={emiFixed} onChange={(e) => setEmiFixed(Number(e.target.value))} />
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-navy/15 bg-surface p-5">
          <h2 className="font-heading text-lg font-bold text-navy">2. Net Profit & Margin</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-navy p-4 text-white">
              <p className="text-[11px] font-medium uppercase text-silver">Net Trip Profit</p>
              <p className="mt-1 font-heading text-2xl font-bold">
                ₹{Math.round(result.netProfit).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-silver">Margin: {result.marginPct.toFixed(1)}%</p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm">
              <p className="text-[11px] font-medium text-muted-foreground">Breakeven Rate</p>
              <p className="mt-1 font-heading text-2xl font-bold text-navy">
                ₹{result.breakevenPerKm.toFixed(1)} / km
              </p>
              <p className="text-xs text-muted-foreground">
                Total Expense: ₹{Math.round(result.totalExpense).toLocaleString("en-IN")}
              </p>
            </div>
          </div>
          {commission > 0 && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
              <strong>Broker Commission Impact:</strong> Paying ₹{commission.toLocaleString("en-IN")} in broker commission consumed{" "}
              <strong>{result.commissionShareOfProfit.toFixed(1)}%</strong> of your potential trip profit (₹
              {Math.round(result.profitWithoutCommission).toLocaleString("en-IN")} without commission).
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
}
