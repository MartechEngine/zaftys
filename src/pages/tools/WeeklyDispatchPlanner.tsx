import { useMemo } from "react";
import { AlertTriangle, CalendarRange, Plus, Trash2 } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalCurrency,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import { Input } from "@/components/ui/input";
import { downloadToolSummaryPdf, formatSignedCurrency } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import {
  calculateWeeklyDispatchPlan,
  type WeeklyLoadItem,
} from "@/lib/tools/dispatch-calculators";
import { paths } from "@/lib/site-paths";

const SYMBOLS: Record<GlobalCurrency, string> = {
  USD: "$",
  CAD: "CA$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};
const round2 = (n: number) => Math.round(n * 100) / 100;
const MI_TO_KM = 1.60934;

type WeeklyPlannerState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  truckUnit: string;
  weekLabel: string;
  fixedWeeklyOverhead: number;
  driverPayPct: number;
  dispatchFactoringPct: number;
  targetWeeklyNet: number;
  loads: WeeklyLoadItem[];
};

const INITIAL_STATE: WeeklyPlannerState = {
  unitSystem: "imperial",
  currency: "USD",
  truckUnit: "Unit #104, 53ft Dry Van",
  weekLabel: "Week of 2026-12-14",
  fixedWeeklyOverhead: 1150,
  driverPayPct: 27,
  dispatchFactoringPct: 3,
  targetWeeklyNet: 1500,
  loads: [
    { id: "l1", day: "Mon–Tue", lane: "Dallas, TX → Atlanta, GA", revenue: 2450, loadedMiles: 785, deadheadMiles: 45, directExpenses: 560 },
    { id: "l2", day: "Wed–Thu", lane: "Atlanta, GA → Columbus, OH", revenue: 1750, loadedMiles: 570, deadheadMiles: 35, directExpenses: 410 },
    { id: "l3", day: "Fri–Sat", lane: "Columbus, OH → Dallas, TX", revenue: 2350, loadedMiles: 1030, deadheadMiles: 60, directExpenses: 690 },
  ],
};

const BLANK_STATE: WeeklyPlannerState = {
  ...INITIAL_STATE,
  truckUnit: "",
  weekLabel: "",
  fixedWeeklyOverhead: 0,
  targetWeeklyNet: 0,
  loads: [
    { id: "l-blank-1", day: "Mon–Tue", lane: "", revenue: 0, loadedMiles: 0, deadheadMiles: 0, directExpenses: 0 },
  ],
};

export default function WeeklyDispatchPlanner() {
  const [state, setState, clearState] = useToolStorage<WeeklyPlannerState>(
    "zaftys_global_weekly_planner_v1",
    INITIAL_STATE,
  );
  const sym = SYMBOLS[state.currency] ?? "$";
  const distUnit = state.unitSystem === "metric" ? "km" : "mi";

  const handleUnitChange = (next: GlobalUnitSystem) => {
    if (next === state.unitSystem) return;
    const factor = next === "metric" ? MI_TO_KM : 1 / MI_TO_KM;
    setState((p) => ({
      ...p,
      unitSystem: next,
      loads: p.loads.map((l) => ({
        ...l,
        loadedMiles: Math.round(l.loadedMiles * factor),
        deadheadMiles: Math.round(l.deadheadMiles * factor),
      })),
    }));
  };

  const calc = useMemo(
    () =>
      calculateWeeklyDispatchPlan({
        loads: state.loads,
        fixedWeeklyOverhead: state.fixedWeeklyOverhead,
        driverPayPct: state.driverPayPct,
        dispatchFactoringPct: state.dispatchFactoringPct,
        targetWeeklyNet: state.targetWeeklyNet,
      }),
    [state],
  );

  const pctOverflow = state.driverPayPct + state.dispatchFactoringPct > 100;
  const soloHosThreshold = state.unitSystem === "metric" ? 5800 : 3600;
  const exceedsSoloHos = calc.totalMiles > soloHosThreshold;

  const updateLoad = (id: string, patch: Partial<WeeklyLoadItem>) => {
    setState((prev) => ({
      ...prev,
      loads: prev.loads.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }));
  };

  const addLoad = () => {
    const isMetric = state.unitSystem === "metric";
    setState((prev) => ({
      ...prev,
      loads: [
        ...prev.loads,
        {
          id: `l-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          day: "Extra Load",
          lane: "Origin -> Destination",
          revenue: 1200,
          loadedMiles: isMetric ? 645 : 400,
          deadheadMiles: isMetric ? 50 : 30,
          directExpenses: 280,
        },
      ],
    }));
  };

  const removeLoad = (id: string) => {
    setState((prev) => ({
      ...prev,
      loads: prev.loads.length > 1 ? prev.loads.filter((l) => l.id !== id) : prev.loads,
    }));
  };

  const summaryText = [
    `ZAFTYS Weekly Truck Dispatch Plan, ${state.truckUnit || "Truck"} (${state.weekLabel || "Current Week"})`,
    `Loads: ${calc.loadCount} | Total Gross: ${formatSignedCurrency(calc.totalRevenue, sym, { decimals: 0 })}`,
    `Distance: ${calc.totalLoadedMiles} loaded + ${calc.totalDeadheadMiles} deadhead = ${calc.totalMiles} ${distUnit} (${round2(calc.deadheadPct)}% deadhead)`,
    `All-In Rate/${distUnit}: ${formatSignedCurrency(calc.allInRpm, sym)} | Net/${distUnit}: ${formatSignedCurrency(calc.profitPerMile, sym)}`,
    `Weekly Net Profit: ${formatSignedCurrency(calc.netProfit, sym, { decimals: 0 })} (Target: ${formatSignedCurrency(state.targetWeeklyNet, sym, { decimals: 0 })})`,
  ].join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: `zaftys-weekly-dispatch-${state.weekLabel || "plan"}.pdf`,
      title: `Weekly Truck Dispatch & Revenue Plan`,
      subtitle: `${state.truckUnit || "Truck"} · ${state.weekLabel || "Current Week"} (${state.currency})`,
      badge: "ZAFTYS Weekly Dispatch Sheet",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      currencyNote: true,
      sections: [
        {
          heading: "Scheduled Loads",
          rows: state.loads.map((l) => [
            `${l.day || "Load"} · ${l.lane || "-"}`,
            `${formatSignedCurrency(Math.max(0, l.revenue), sym, { decimals: 0 })} · ${l.loadedMiles}+${l.deadheadMiles} ${distUnit} · Exp ${formatSignedCurrency(Math.max(0, l.directExpenses), sym, { decimals: 0 })}`,
          ]),
        },
        {
          heading: "Weekly P&L Summary",
          rows: [
            ["Total Gross Revenue", formatSignedCurrency(calc.totalRevenue, sym)],
            ["Total Distance & Deadhead %", `${calc.totalMiles} ${distUnit} (${round2(calc.deadheadPct)}% deadhead)`],
            [`All-In Rate / ${distUnit}`, formatSignedCurrency(calc.allInRpm, sym)],
            [`Net Profit / ${distUnit}`, formatSignedCurrency(calc.profitPerMile, sym)],
            ["Direct Trip Expenses (Fuel/Tolls)", formatSignedCurrency(-calc.totalDirectExpenses, sym)],
            [`Driver Pay (${state.driverPayPct}%)`, formatSignedCurrency(-calc.driverPay, sym)],
            [`Dispatch & Factoring (${state.dispatchFactoringPct}%)`, formatSignedCurrency(-calc.feeCost, sym)],
            ["Fixed Weekly Truck Overhead", formatSignedCurrency(-calc.fixedOverhead, sym)],
            ["Projected Weekly Net Profit", formatSignedCurrency(calc.netProfit, sym)],
            ["Weekly Net Target & Variance", `${formatSignedCurrency(state.targetWeeklyNet, sym)} (${formatSignedCurrency(calc.targetGap, sym, { showPlus: true })})`],
          ],
        },
      ],
      notes: [
        "Indicative weekly truck P&L plan. Confirm actual fuel receipts, tolls, detention, and maintenance reserves.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="weekly-dispatch-planner"
      name="Weekly Dispatch Planner"
      seoTitle="Weekly Truck Dispatch & Revenue Planner | ZAFTYS"
      seoDescription="Plan weekly truck loads, deadhead %, all-in RPM, fixed overhead, and net profit per truck in your browser. Export clean weekly dispatch PDFs, no login."
      h1="Weekly Truck Dispatch & Revenue Planner"
      subtitle="Map out a full week of loads for a truck, monitor deadhead %, fixed overhead, and driver share, and hit your weekly net profit target."
      unitSystem={state.unitSystem}
      onUnitSystemChange={handleUnitChange}
      unitLabels={{ metric: "Metric (km)", imperial: "Imperial (mi)" }}
      currency={state.currency}
      onCurrencyChange={(currency) => setState((p) => ({ ...p, currency }))}
      showCurrency
      nextStepText="Need to compare two competing offers for your next open slot?"
      nextStepCtaLabel="Open Load Comparison"
      nextStepTo={paths.globalToolsMap.loadComparisonCalculator}
      guideSections={[
        {
          heading: "Why Weekly Net Beats Single-Load RPM",
          paragraphs: [
            "A high-paying load into a dead freight zone can ruin your entire week if it forces 250 empty miles or a 24-hour layover on the backhaul.",
            "Planning all 3–5 loads of the week together exposes true weekly deadhead %, ensures fixed truck payments and insurance are covered, and shows whether the truck actually hits its weekly net target.",
          ],
        },
      ]}
      faqs={[
        {
          question: "What belongs in Fixed Weekly Overhead?",
          answer: "Include weekly truck & trailer payment/lease, commercial auto & cargo insurance, ELD/software, permits, and maintenance reserve.",
        },
        {
          question: "Can I add or remove loads for a 7-day schedule?",
          answer: "Yes. Add as many weekly legs as you run and export a clean PDF dispatch plan without signing up.",
        },
      ]}
      relatedLinks={[
        { label: "Load Comparison & Best Load Picker", to: paths.globalToolsMap.loadComparisonCalculator, kind: "Tool" },
        { label: "Driver Pay & Settlement Calculator", to: paths.globalToolsMap.driverPaySettlementCalculator, kind: "Tool" },
        { label: "Dispatch Fee & ROI Calculator", to: paths.globalToolsMap.dispatchFeeCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-xs font-semibold text-slate-200">
            Truck / Unit Name
            <Input
              className="mt-1"
              value={state.truckUnit}
              onChange={(e) => setState((p) => ({ ...p, truckUnit: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Week Label
            <Input
              className="mt-1"
              value={state.weekLabel}
              onChange={(e) => setState((p) => ({ ...p, weekLabel: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Target Weekly Net Profit ({sym})
            <ToolNumberInput
              min={0}
              className="mt-1"
              value={state.targetWeeklyNet}
              onValueChange={(targetWeeklyNet) => setState((p) => ({ ...p, targetWeeklyNet }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Fixed Weekly Overhead ({sym})
            <ToolNumberInput
              min={0}
              className="mt-1"
              value={state.fixedWeeklyOverhead}
              onValueChange={(fixedWeeklyOverhead) => setState((p) => ({ ...p, fixedWeeklyOverhead }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Driver Pay (% of Gross)
            <ToolNumberInput
              min={0}
              max={80}
              className="mt-1"
              value={state.driverPayPct}
              onValueChange={(driverPayPct) => setState((p) => ({ ...p, driverPayPct }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Dispatch + Factoring Fee (%)
            <ToolNumberInput
              min={0}
              max={30}
              className="mt-1"
              value={state.dispatchFactoringPct}
              onValueChange={(dispatchFactoringPct) => setState((p) => ({ ...p, dispatchFactoringPct }))}
            />
          </label>
        </div>

        {pctOverflow ? (
          <div className="flex items-center gap-2 rounded-xl border border-rose-500/45 bg-rose-950/50 px-4 py-3 text-xs text-rose-200">
            <AlertTriangle size={15} className="text-rose-400" />
            Driver Pay % + Dispatch/Factoring % exceeds 100% of gross revenue.
          </div>
        ) : null}

        {exceedsSoloHos ? (
          <div className="flex items-center gap-2 rounded-xl border border-amber-500/45 bg-amber-950/50 px-4 py-3 text-xs text-amber-200">
            <AlertTriangle size={15} className="text-amber-400" />
            Weekly total ({calc.totalMiles.toLocaleString()} {distUnit}) exceeds typical solo-driver Hours of Service (HOS) capacity (~{soloHosThreshold.toLocaleString()} {distUnit}/wk). Verify team-driver staffing or realistic transit times.
          </div>
        ) : null}

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <CalendarRange size={16} className="text-emerald-400" /> Scheduled Weekly Loads ({state.loads.length})
            </h2>
            <button
              type="button"
              onClick={addLoad}
              className="hw-key hw-key-tone-emerald inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
            >
              <Plus size={13} /> Add Load
            </button>
          </div>

          {state.loads.map((load, idx) => (
            <div key={load.id} className="hw-module rounded-xl p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-300">Load #{idx + 1}</span>
                {state.loads.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeLoad(load.id)}
                    aria-label={`Remove load ${idx + 1}`}
                    className="text-xs text-rose-400 hover:text-rose-300 inline-flex items-center gap-1"
                  >
                    <Trash2 size={13} /> Remove
                  </button>
                ) : null}
              </div>
              <div className="grid gap-2.5 sm:grid-cols-3 xl:grid-cols-7">
                <label className="text-xs font-semibold text-slate-300">
                  Days
                  <Input
                    className="mt-1"
                    value={load.day}
                    onChange={(e) => updateLoad(load.id, { day: e.target.value })}
                  />
                </label>
                <label className="text-xs font-semibold text-slate-300 lg:col-span-2">
                  Lane
                  <Input
                    className="mt-1"
                    value={load.lane}
                    onChange={(e) => updateLoad(load.id, { lane: e.target.value })}
                  />
                </label>
                <label className="text-xs font-semibold text-slate-300">
                  Revenue ({sym})
                  <ToolNumberInput
                    min={0}
                    className="mt-1"
                    value={load.revenue}
                    onValueChange={(revenue) => updateLoad(load.id, { revenue })}
                  />
                </label>
                <label className="text-xs font-semibold text-slate-300">
                  Loaded ({distUnit})
                  <ToolNumberInput
                    min={0}
                    className="mt-1"
                    value={load.loadedMiles}
                    onValueChange={(loadedMiles) => updateLoad(load.id, { loadedMiles })}
                  />
                </label>
                <label className="text-xs font-semibold text-slate-300">
                  Deadhead ({distUnit})
                  <ToolNumberInput
                    min={0}
                    className="mt-1"
                    value={load.deadheadMiles}
                    onValueChange={(deadheadMiles) => updateLoad(load.id, { deadheadMiles })}
                  />
                </label>
                <label className="text-xs font-semibold text-slate-300">
                  Fuel/Tolls ({sym})
                  <ToolNumberInput
                    min={0}
                    className="mt-1"
                    value={load.directExpenses}
                    onValueChange={(directExpenses) => updateLoad(load.id, { directExpenses })}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="hw-meter-sky rounded-xl p-4">
            <div className="text-xs font-semibold uppercase text-slate-400">Weekly Gross</div>
            <div className="mt-1 text-2xl font-black text-white">
              {formatSignedCurrency(calc.totalRevenue, sym, { decimals: 0 })}
            </div>
            <div className="text-xs text-slate-300">
              All-in {formatSignedCurrency(calc.allInRpm, sym)}/{distUnit} · Loaded{" "}
              {formatSignedCurrency(calc.totalLoadedMiles > 0 ? calc.totalRevenue / calc.totalLoadedMiles : 0, sym)}/{distUnit}
            </div>
          </div>
          <div className="hw-meter-indigo rounded-xl p-4">
            <div className="text-xs font-semibold uppercase text-slate-400">Total Distance</div>
            <div className="mt-1 text-2xl font-black text-white">
              {calc.totalMiles.toLocaleString()} {distUnit}
            </div>
            <div className="text-xs text-slate-300">
              Deadhead: {round2(calc.deadheadPct)}% · Margin:{" "}
              {calc.totalRevenue > 0 ? `${round2((calc.netProfit / calc.totalRevenue) * 100)}%` : "0%"}
            </div>
          </div>
          <div className="hw-meter-amber rounded-xl p-4">
            <div className="text-xs font-semibold uppercase text-slate-400">Total Weekly Costs</div>
            <div className="mt-1 text-2xl font-black text-white">
              {formatSignedCurrency(calc.totalCosts, sym, { decimals: 0 })}
            </div>
            <div className="text-[11px] leading-snug text-slate-300">
              CPM {formatSignedCurrency(calc.totalMiles > 0 ? calc.totalCosts / calc.totalMiles : 0, sym)}/{distUnit} · Fuel/Exp{" "}
              {formatSignedCurrency(calc.totalDirectExpenses, sym, { decimals: 0 })} + Driver{" "}
              {formatSignedCurrency(calc.driverPay, sym, { decimals: 0 })} + Fees{" "}
              {formatSignedCurrency(calc.feeCost, sym, { decimals: 0 })} + Fixed{" "}
              {formatSignedCurrency(calc.fixedOverhead, sym, { decimals: 0 })}
            </div>
          </div>
          <div
            className={`rounded-xl border p-4 text-white ${
              calc.netProfit < 0
                ? "border-rose-500/50 bg-rose-950/60"
                : calc.targetGap >= 0
                  ? "border-emerald-500/50 bg-emerald-950/60"
                  : "hw-lcd-panel"
            }`}
          >
            <div className="text-xs font-semibold uppercase text-slate-300">Weekly Net Profit</div>
            <div
              className={`mt-1 text-2xl font-black ${
                calc.netProfit < 0
                  ? "text-rose-300"
                  : calc.targetGap >= 0
                    ? "text-emerald-300"
                    : "text-white"
              }`}
            >
              {formatSignedCurrency(calc.netProfit, sym, { decimals: 0 })}
            </div>
            <div className="text-xs text-slate-300">
              {calc.targetGap >= 0
                ? `${formatSignedCurrency(calc.targetGap, sym, { decimals: 0, showPlus: true })} above target`
                : `${formatSignedCurrency(Math.abs(calc.targetGap), sym, { decimals: 0 })} below target`}
            </div>
          </div>
        </div>

        <ToolActionBar
          toolSlug="weekly-dispatch-planner"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onClearBlank={() => setState({ ...BLANK_STATE, currency: state.currency, unitSystem: state.unitSystem })}
          onReset={clearState}
          pdfLabel="Download Weekly Plan PDF"
        />
      </div>
    </GlobalToolShell>
  );
}
