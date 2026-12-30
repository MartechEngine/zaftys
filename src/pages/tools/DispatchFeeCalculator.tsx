import { useMemo } from "react";
import { Calculator, TrendingUp } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalCurrency,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import { downloadToolSummaryPdf, formatSignedCurrency } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { calculateDispatchFeeRoi } from "@/lib/tools/dispatch-calculators";
import { paths } from "@/lib/site-paths";

const SYMBOLS: Record<GlobalCurrency, string> = {
  USD: "$",
  CAD: "CA$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};
const round2 = (n: number) => Math.round(n * 100) / 100;

type DispatchFeeState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  trucks: number;
  weeklyGrossPerTruck: number;
  pctFeeRate: number;
  flatWeeklyFeePerTruck: number;
  inHouseMonthlySalary: number;
  payrollBurdenPct: number;
  expectedRateUpliftPct: number;
  ownerHoursSavedPerWeek: number;
  ownerHourlyValue: number;
};

const INITIAL_STATE: DispatchFeeState = {
  unitSystem: "imperial",
  currency: "USD",
  trucks: 2,
  weeklyGrossPerTruck: 5500,
  pctFeeRate: 7,
  flatWeeklyFeePerTruck: 275,
  inHouseMonthlySalary: 4200,
  payrollBurdenPct: 18,
  expectedRateUpliftPct: 5,
  ownerHoursSavedPerWeek: 12,
  ownerHourlyValue: 40,
};

export default function DispatchFeeCalculator() {
  const [state, setState, clearState] = useToolStorage<DispatchFeeState>(
    "zaftys_global_dispatch_fee_v1",
    INITIAL_STATE,
  );
  const sym = SYMBOLS[state.currency] ?? "$";

  const calc = useMemo(() => calculateDispatchFeeRoi(state), [state]);
  const safeTrucks = Math.max(1, Math.floor(state.trucks));

  const bestRoiOption = useMemo(() => {
    const opts = [
      { name: "Percentage Dispatch", cost: calc.pctMonthlyCost, netWeekly: calc.pctNetImpactWeekly },
      { name: "Flat Weekly Dispatch", cost: calc.flatMonthlyCost, netWeekly: calc.flatNetImpactWeekly },
      { name: "In-House Dispatcher", cost: calc.inHouseMonthlyCost, netWeekly: calc.inHouseNetImpactWeekly },
    ].sort((a, b) => b.netWeekly - a.netWeekly);
    return opts[0];
  }, [calc]);

  const summaryText = [
    `ZAFTYS Dispatch Fee & ROI Comparison (${safeTrucks} truck${safeTrucks > 1 ? "s" : ""})`,
    `Baseline Weekly Gross: ${formatSignedCurrency(calc.weeklyGross, sym, { decimals: 0 })} | Expected Uplift (${state.expectedRateUpliftPct}%): +${formatSignedCurrency(calc.upliftGrossWeekly, sym, { decimals: 0 })}/wk`,
    `Percentage (${state.pctFeeRate}%): ${formatSignedCurrency(calc.pctMonthlyCost, sym, { decimals: 0 })}/mo | Net Weekly ROI: ${formatSignedCurrency(calc.pctNetImpactWeekly, sym, { decimals: 0, showPlus: true })} | Break-even uplift: ${calc.breakEvenUpliftPct !== null ? `${round2(calc.breakEvenUpliftPct)}%` : "N/A"}`,
    `Flat Weekly (${formatSignedCurrency(state.flatWeeklyFeePerTruck, sym, { decimals: 0 })}/truck): ${formatSignedCurrency(calc.flatMonthlyCost, sym, { decimals: 0 })}/mo | Net Weekly ROI: ${formatSignedCurrency(calc.flatNetImpactWeekly, sym, { decimals: 0, showPlus: true })}`,
    `In-House Dispatcher: ${formatSignedCurrency(calc.inHouseMonthlyCost, sym, { decimals: 0 })}/mo | Net Weekly ROI: ${formatSignedCurrency(calc.inHouseNetImpactWeekly, sym, { decimals: 0, showPlus: true })}`,
    `Best Net ROI Option: ${bestRoiOption.name} (${formatSignedCurrency(bestRoiOption.cost, sym, { decimals: 0 })}/mo)`,
  ].join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: "zaftys-dispatch-fee-roi.pdf",
      title: "Dispatch Fee & ROI Comparison",
      subtitle: `${safeTrucks} Truck(s) · Baseline ${formatSignedCurrency(calc.weeklyGross, sym, { decimals: 0 })}/wk (${state.currency})`,
      badge: "ZAFTYS Fleet Economics",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      currencyNote: true,
      sections: [
        {
          heading: "Monthly Direct Cost Comparison",
          rows: [
            [`Percentage Dispatch (${state.pctFeeRate}%)`, `${formatSignedCurrency(calc.pctMonthlyCost, sym, { decimals: 0 })}/mo`],
            [`Flat Weekly (${formatSignedCurrency(state.flatWeeklyFeePerTruck, sym, { decimals: 0 })}/truck/wk)`, `${formatSignedCurrency(calc.flatMonthlyCost, sym, { decimals: 0 })}/mo`],
            [
              `In-House (${calc.dispatchersNeeded} dispatcher${calc.dispatchersNeeded > 1 ? "s" : ""} + ${calc.payrollBurdenPct}% payroll burden)`,
              `${formatSignedCurrency(calc.inHouseMonthlyCost, sym, { decimals: 0 })}/mo`,
            ],
            ["Best Net ROI Option", `${bestRoiOption.name} (${formatSignedCurrency(bestRoiOption.cost, sym, { decimals: 0 })}/mo)`],
          ],
        },
        {
          heading: "Weekly ROI & Break-Even Analysis",
          rows: [
            ["Freight Rate Break-Even Uplift (excl. owner time)", calc.breakEvenUpliftPct !== null ? `${round2(calc.breakEvenUpliftPct)}%` : "Invalid fee >= 100%"],
            ["Weekly Value of Owner Time Saved", `${formatSignedCurrency(calc.timeValueWeekly, sym, { decimals: 0 })}/wk`],
            ["Net Weekly Impact (% Dispatch)", `${formatSignedCurrency(calc.pctNetImpactWeekly, sym, { decimals: 0, showPlus: true })}/wk`],
            ["Net Weekly Impact (Flat Weekly)", `${formatSignedCurrency(calc.flatNetImpactWeekly, sym, { decimals: 0, showPlus: true })}/wk`],
            ["Net Weekly Impact (In-House)", `${formatSignedCurrency(calc.inHouseNetImpactWeekly, sym, { decimals: 0, showPlus: true })}/wk`],
          ],
        },
      ],
      notes: [
        "Assumes equal rate uplift and owner hours saved across options. Add ~15-25% employer payroll taxes/benefits when budgeting an in-house W-2 dispatcher.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="dispatch-fee-calculator"
      name="Dispatch Fee & ROI Calculator"
      seoTitle="Dispatch Fee & ROI Calculator | ZAFTYS"
      seoDescription="Compare percentage dispatch fees, flat weekly rates, and in-house dispatch costs. Calculate break-even rate uplift and monthly net profit. No login."
      h1="Dispatch Fee & ROI Calculator"
      subtitle="Compare percentage dispatch services, flat weekly fees, and hiring an in-house dispatcher based on fleet size, rate uplift, and owner hours saved."
      unitSystem={state.unitSystem}
      onUnitSystemChange={(unitSystem) => setState((p) => ({ ...p, unitSystem }))}
      showUnitSystem={false}
      currency={state.currency}
      onCurrencyChange={(currency) => setState((p) => ({ ...p, currency }))}
      showCurrency
      nextStepText="Compare individual load offers after dispatch & factoring fees in the Load Comparison Calculator."
      nextStepCtaLabel="Open Load Comparison"
      nextStepTo={paths.globalToolsMap.loadComparisonCalculator}
      guideSections={[
        {
          heading: "When Percentage Dispatch Stops Making Sense",
          paragraphs: [
            "A 7%–10% dispatch fee feels small on a single truck, but scales directly with gross revenue, not profit. Once a fleet reaches 2–4 active trucks, a flat weekly fee or an in-house dispatcher using a flat-fee TMS often costs thousands less per year.",
            "The break-even rate uplift formula (fee % / (1 − fee %)) shows the exact percentage increase in freight rates a percentage dispatcher must negotiate just for you to break even on their fee.",
          ],
        },
      ]}
      faqs={[
        {
          question: "How is break-even rate uplift calculated?",
          answer: "If a dispatcher charges 8% of gross, you need an 8.70% increase in gross rates (0.08 / 0.92) just to end up with the same net revenue before accounting for time saved.",
        },
        {
          question: "Does ZAFTYS charge a percentage of load revenue?",
          answer: "No. ZAFTYS TMS is $0 for solo operators and a flat $79/mo per team (not per-load commission), so your dispatch software cost never grows when your rates rise.",
        },
      ]}
      relatedLinks={[
        { label: "Load Comparison & Best Load Picker", to: paths.globalToolsMap.loadComparisonCalculator, kind: "Tool" },
        { label: "Weekly Truck Dispatch Planner", to: paths.globalToolsMap.weeklyDispatchPlanner, kind: "Tool" },
        { label: "Driver Pay & Settlement Calculator", to: paths.globalToolsMap.driverPaySettlementCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs font-semibold text-slate-200">
            Active Trucks
            <ToolNumberInput
              min={1}
              max={500}
              integer
              emptyFallback={1}
              className="mt-1"
              value={state.trucks}
              onValueChange={(trucks) => setState((p) => ({ ...p, trucks }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Weekly Gross / Truck ({sym})
            <ToolNumberInput
              min={0}
              className="mt-1"
              value={state.weeklyGrossPerTruck}
              onValueChange={(weeklyGrossPerTruck) => setState((p) => ({ ...p, weeklyGrossPerTruck }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            % Dispatch Fee Rate (%)
            <ToolNumberInput
              min={0}
              max={50}
              className="mt-1"
              value={state.pctFeeRate}
              onValueChange={(pctFeeRate) => setState((p) => ({ ...p, pctFeeRate }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Flat Weekly Fee / Truck ({sym})
            <ToolNumberInput
              min={0}
              className="mt-1"
              value={state.flatWeeklyFeePerTruck}
              onValueChange={(flatWeeklyFeePerTruck) => setState((p) => ({ ...p, flatWeeklyFeePerTruck }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            In-House Salary / Dispatcher ({sym}/mo)
            <ToolNumberInput
              min={0}
              className="mt-1"
              value={state.inHouseMonthlySalary}
              onValueChange={(inHouseMonthlySalary) => setState((p) => ({ ...p, inHouseMonthlySalary }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Employer Payroll Burden (%)
            <ToolNumberInput
              min={0}
              max={60}
              className="mt-1"
              value={state.payrollBurdenPct ?? 18}
              onValueChange={(payrollBurdenPct) => setState((p) => ({ ...p, payrollBurdenPct }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Expected Rate Uplift (%)
            <ToolNumberInput
              min={0}
              max={50}
              className="mt-1"
              value={state.expectedRateUpliftPct}
              onValueChange={(expectedRateUpliftPct) => setState((p) => ({ ...p, expectedRateUpliftPct }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Owner Hours Saved / Wk
            <ToolNumberInput
              min={0}
              max={80}
              className="mt-1"
              value={state.ownerHoursSavedPerWeek}
              onValueChange={(ownerHoursSavedPerWeek) => setState((p) => ({ ...p, ownerHoursSavedPerWeek }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Owner Hourly Value ({sym}/hr)
            <ToolNumberInput
              min={0}
              className="mt-1"
              value={state.ownerHourlyValue}
              onValueChange={(ownerHourlyValue) => setState((p) => ({ ...p, ownerHourlyValue }))}
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="hw-meter-indigo rounded-xl p-4 space-y-1.5">
            <div className="text-xs font-semibold uppercase text-slate-400">
              % Dispatch ({state.pctFeeRate}%)
            </div>
            <div className="text-2xl font-black text-white">
              {formatSignedCurrency(calc.pctMonthlyCost, sym, { decimals: 0 })}
              <span className="text-xs font-medium text-slate-400"> /mo</span>
            </div>
            <p className="text-xs text-slate-300">
              Weekly Net ROI:{" "}
              <strong className={calc.pctNetImpactWeekly >= 0 ? "text-emerald-300" : "text-rose-300"}>
                {formatSignedCurrency(calc.pctNetImpactWeekly, sym, { decimals: 0, showPlus: true })}
              </strong>
            </p>
            <p className="text-[11px] text-slate-400">
              Freight rate break-even (excl. owner time):{" "}
              <strong className="text-slate-200">
                {calc.breakEvenUpliftPct !== null ? `${round2(calc.breakEvenUpliftPct)}%` : "N/A"}
              </strong>
            </p>
          </div>
          <div className="hw-meter-emerald rounded-xl p-4 space-y-1.5">
            <div className="text-xs font-semibold uppercase text-slate-400">Flat Weekly Fee</div>
            <div className="text-2xl font-black text-white">
              {formatSignedCurrency(calc.flatMonthlyCost, sym, { decimals: 0 })}
              <span className="text-xs font-medium text-slate-400"> /mo</span>
            </div>
            <p className="text-xs text-slate-300">
              Weekly Net ROI:{" "}
              <strong className={calc.flatNetImpactWeekly >= 0 ? "text-emerald-300" : "text-rose-300"}>
                {formatSignedCurrency(calc.flatNetImpactWeekly, sym, { decimals: 0, showPlus: true })}
              </strong>
            </p>
            <p className="text-[11px] text-slate-400">
              {formatSignedCurrency(state.flatWeeklyFeePerTruck, sym, { decimals: 0 })} × {safeTrucks} truck{safeTrucks > 1 ? "s" : ""}/wk
            </p>
          </div>
          <div className="hw-meter-sky rounded-xl p-4 space-y-1.5">
            <div className="text-xs font-semibold uppercase text-slate-400">In-House Dispatcher</div>
            <div className="text-2xl font-black text-white">
              {formatSignedCurrency(calc.inHouseMonthlyCost, sym, { decimals: 0 })}
              <span className="text-xs font-medium text-slate-400"> /mo</span>
            </div>
            <p className="text-xs text-slate-300">
              Weekly Net ROI:{" "}
              <strong className={calc.inHouseNetImpactWeekly >= 0 ? "text-emerald-300" : "text-rose-300"}>
                {formatSignedCurrency(calc.inHouseNetImpactWeekly, sym, { decimals: 0, showPlus: true })}
              </strong>
            </p>
            <p className="text-[11px] text-slate-400">
              {calc.dispatchersNeeded} dispatcher{calc.dispatchersNeeded > 1 ? "s" : ""} (1 per 7 trucks) incl. {calc.payrollBurdenPct}% payroll taxes &amp; benefits.
            </p>
          </div>
        </div>

        <div className="hw-lcd-panel flex flex-wrap items-center justify-between gap-3 rounded-xl px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <TrendingUp size={18} className="text-emerald-400" />
            <div>
              <div className="text-xs uppercase tracking-wide text-slate-400">Highest Net ROI Option</div>
              <div className="text-base font-bold text-white">{bestRoiOption.name}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-black text-emerald-300">
              {formatSignedCurrency(bestRoiOption.cost, sym, { decimals: 0 })}/mo
            </div>
            <div className="text-xs text-slate-300">
              <Calculator size={12} className="inline mr-1" />
              Annualized: {formatSignedCurrency(bestRoiOption.cost * 12, sym, { decimals: 0 })}/yr
            </div>
          </div>
        </div>

        <ToolActionBar
          toolSlug="dispatch-fee-calculator"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onReset={clearState}
          pdfLabel="Download ROI PDF"
        />
      </div>
    </GlobalToolShell>
  );
}
