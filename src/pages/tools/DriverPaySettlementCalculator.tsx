import { useMemo } from "react";
import { AlertTriangle, UserCheck } from "lucide-react";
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
  calculateDriverSettlement,
  type DriverPayModel,
} from "@/lib/tools/dispatch-calculators";
import { paths } from "@/lib/site-paths";

const SYMBOLS: Record<GlobalCurrency, string> = {
  USD: "$",
  CAD: "CA$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};
const MI_TO_KM = 1.60934;

type SettlementState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  driverName: string;
  settlementPeriod: string;
  payModel: DriverPayModel;
  loadedMiles: number;
  emptyMiles: number;
  loadedRatePerMile: number;
  emptyRatePerMile: number;
  grossLoadRevenue: number;
  driverPctOfGross: number;
  loadCount: number;
  flatPayPerLoad: number;
  detentionPay: number;
  layoverStopPay: number;
  bonusReimbursements: number;
  expenseReimbursements: number;
  fuelAdvance: number;
  escrowDeduction: number;
  insuranceLeaseDeduction: number;
  otherDeductions: number;
};

const INITIAL_STATE: SettlementState = {
  unitSystem: "imperial",
  currency: "USD",
  driverName: "Sample Driver (Unit #104)",
  settlementPeriod: "Week of 2026-12-07 to 2026-12-13",
  payModel: "per_mile",
  loadedMiles: 2350,
  emptyMiles: 210,
  loadedRatePerMile: 0.65,
  emptyRatePerMile: 0.4,
  grossLoadRevenue: 6200,
  driverPctOfGross: 27,
  loadCount: 4,
  flatPayPerLoad: 425,
  detentionPay: 75,
  layoverStopPay: 50,
  bonusReimbursements: 40,
  expenseReimbursements: 0,
  fuelAdvance: 150,
  escrowDeduction: 0,
  insuranceLeaseDeduction: 0,
  otherDeductions: 0,
};

const BLANK_STATE: SettlementState = {
  ...INITIAL_STATE,
  driverName: "",
  settlementPeriod: "",
  loadedMiles: 0,
  emptyMiles: 0,
  grossLoadRevenue: 0,
  loadCount: 0,
  detentionPay: 0,
  layoverStopPay: 0,
  bonusReimbursements: 0,
  expenseReimbursements: 0,
  fuelAdvance: 0,
  escrowDeduction: 0,
  insuranceLeaseDeduction: 0,
  otherDeductions: 0,
};

export default function DriverPaySettlementCalculator() {
  const [state, setState, clearState] = useToolStorage<SettlementState>(
    "zaftys_global_driver_settlement_v1",
    INITIAL_STATE,
  );
  const sym = SYMBOLS[state.currency] ?? "$";
  const distUnit = state.unitSystem === "metric" ? "km" : "mi";

  const handleUnitChange = (next: GlobalUnitSystem) => {
    if (next === state.unitSystem) return;
    const distFactor = next === "metric" ? MI_TO_KM : 1 / MI_TO_KM;
    const rateFactor = 1 / distFactor;
    const round4 = (n: number) => Math.round(n * 10000) / 10000;
    setState((p) => ({
      ...p,
      unitSystem: next,
      loadedMiles: Math.round(p.loadedMiles * distFactor),
      emptyMiles: Math.round(p.emptyMiles * distFactor),
      loadedRatePerMile: round4(p.loadedRatePerMile * rateFactor),
      emptyRatePerMile: round4(p.emptyRatePerMile * rateFactor),
    }));
  };

  const calc = useMemo(() => calculateDriverSettlement(state), [state]);

  const basePayDetail =
    state.payModel === "per_mile"
      ? `${state.loadedMiles} loaded ${distUnit} × ${sym}${state.loadedRatePerMile} + ${state.emptyMiles} empty ${distUnit} × ${sym}${state.emptyRatePerMile}`
      : state.payModel === "pct_gross"
        ? `${state.driverPctOfGross}% of ${formatSignedCurrency(state.grossLoadRevenue, sym)} gross`
        : `${state.loadCount} load(s) × ${formatSignedCurrency(state.flatPayPerLoad, sym)} flat`;

  const payModelLabel =
    state.payModel === "per_mile"
      ? state.unitSystem === "metric"
        ? "PER KM (LOADED + EMPTY)"
        : "PER MILE (LOADED + EMPTY)"
      : state.payModel === "pct_gross"
        ? "PERCENTAGE OF GROSS"
        : "FLAT RATE PER LOAD";

  const summaryText = [
    `ZAFTYS Weekly Driver Settlement, ${state.driverName || "Driver"} (${state.settlementPeriod || "Current Period"})`,
    `Pay Model: ${payModelLabel} (${basePayDetail}) | Base Pay: ${formatSignedCurrency(calc.basePay, sym)}`,
    `Additions (Detention/Layover/Bonus): +${formatSignedCurrency(calc.additions, sym)} | Gross Pay: ${formatSignedCurrency(calc.grossPay, sym)}`,
    `Deductions: -${formatSignedCurrency(calc.totalDeductions, sym)}`,
    `Net Settlement Payable: ${formatSignedCurrency(calc.netSettlement, sym)}`,
    ...(calc.effectivePayPerMile !== null
      ? [`Effective Gross Pay / ${distUnit}: ${formatSignedCurrency(calc.effectivePayPerMile, sym)}`]
      : []),
    `Note: Operational settlement only, excludes statutory W-2/1099 payroll tax withholdings.`,
  ].join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: `zaftys-driver-settlement-${state.driverName || "weekly"}.pdf`,
      title: `Driver Settlement Statement`,
      subtitle: `${state.driverName || "Driver"} · ${state.settlementPeriod || "Period"} (${state.currency})`,
      badge: "ZAFTYS Driver Settlement",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      currencyNote: true,
      sections: [
        {
          heading: "Earnings Breakdown",
          rows: [
            ["Pay Structure", payModelLabel],
            ["Base Calculation", basePayDetail],
            ["Base Pay", formatSignedCurrency(calc.basePay, sym)],
            ["Detention Pay", formatSignedCurrency(Math.max(0, state.detentionPay), sym)],
            ["Layover / Extra Stop Pay", formatSignedCurrency(Math.max(0, state.layoverStopPay), sym)],
            ["Taxable Bonus", formatSignedCurrency(Math.max(0, state.bonusReimbursements), sym)],
            ["Taxable Gross Pay", formatSignedCurrency(calc.taxableGrossPay, sym)],
            ["Non-Taxable Expense Reimbursements", formatSignedCurrency(Math.max(0, state.expenseReimbursements ?? 0), sym)],
            ...(calc.effectivePayPerMile !== null
              ? [[`Effective Pay / ${distUnit}`, formatSignedCurrency(calc.effectivePayPerMile, sym)] as [string, string]]
              : []),
            ["Total Gross Payout", formatSignedCurrency(calc.grossPay, sym)],
          ],
        },
        {
          heading: "Deductions & Net Payable",
          rows: [
            ["Cash / Fuel Advance", formatSignedCurrency(-Math.max(0, state.fuelAdvance), sym)],
            ["Escrow Deduction", formatSignedCurrency(-Math.max(0, state.escrowDeduction), sym)],
            ["Insurance / Lease", formatSignedCurrency(-Math.max(0, state.insuranceLeaseDeduction), sym)],
            ["Other Deductions", formatSignedCurrency(-Math.max(0, state.otherDeductions), sym)],
            ["Total Deductions", formatSignedCurrency(-calc.totalDeductions, sym)],
            ["Net Settlement Payable", formatSignedCurrency(calc.netSettlement, sym)],
          ],
        },
        {
          heading: "Acknowledgment",
          rows: [
            ["Driver Signature & Date", "____________________________________________"],
            ["Fleet / Payroll Approver", "____________________________________________"],
          ],
        },
      ],
      notes: [
        "Operational trip settlement statement only. Statutory payroll taxes (W-2 withholdings / 1099 self-employment / local deductions) must be processed through your payroll provider or accountant.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="driver-pay-settlement-calculator"
      name="Driver Pay & Settlement"
      seoTitle="Driver Pay & Weekly Settlement Calculator | ZAFTYS"
      seoDescription="Calculate truck driver pay per mile, percentage of gross, or flat rate with detention, deductions, and zero-watermark PDF settlement sheets. No login."
      h1="Driver Pay & Weekly Settlement Calculator"
      subtitle="Build transparent weekly driver settlement statements across per-mile/km, percentage of gross, or flat-per-load pay models, 100% browser-local."
      unitSystem={state.unitSystem}
      onUnitSystemChange={handleUnitChange}
      showUnitSystem={state.payModel === "per_mile"}
      unitLabels={{ metric: "Metric (km)", imperial: "Imperial (mi)" }}
      currency={state.currency}
      onCurrencyChange={(currency) => setState((p) => ({ ...p, currency }))}
      showCurrency
      nextStepText="Want to plan the full week's loads, deadhead %, and net truck profit first?"
      nextStepCtaLabel="Open Weekly Planner"
      nextStepTo={paths.globalToolsMap.weeklyDispatchPlanner}
      guideSections={[
        {
          heading: "Preventing Settlement Disputes Every Friday",
          paragraphs: [
            "Driver turnover spikes when weekly pay statements lump base pay, detention, stop pay, and deductions into one unexplained number. Breaking out loaded vs empty miles (or exact % of gross) alongside itemized additions and deductions builds trust immediately.",
            "This calculator computes operational settlement statements only, confirm payroll tax withholdings (W-2 vs 1099 / local statutory deductions) with your accountant or payroll provider.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Does this calculate W-2 payroll taxes or 1099 withholdings?",
          answer: "No. It calculates gross-to-net operational trip settlements (earnings minus advances/escrow/lease deductions). Use your payroll provider for statutory tax withholdings.",
        },
        {
          question: "Is driver pay data stored on ZAFTYS servers?",
          answer: "No. All settlement numbers stay inside your local browser storage and are masked from session analytics.",
        },
      ]}
      relatedLinks={[
        { label: "Weekly Truck Dispatch Planner", to: paths.globalToolsMap.weeklyDispatchPlanner, kind: "Tool" },
        { label: "Detention, Layover & TONU Calculator", to: paths.globalToolsMap.detentionLayoverCalculator, kind: "Tool" },
        { label: "Dispatch Fee & ROI Calculator", to: paths.globalToolsMap.dispatchFeeCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="text-xs font-semibold text-slate-200">
            Driver Name / Unit #
            <Input
              className="mt-1"
              value={state.driverName}
              onChange={(e) => setState((p) => ({ ...p, driverName: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Settlement Period
            <Input
              className="mt-1"
              value={state.settlementPeriod}
              onChange={(e) => setState((p) => ({ ...p, settlementPeriod: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Pay Model
            <select
              className="mt-1 w-full rounded-md px-3 py-2 text-sm"
              value={state.payModel}
              onChange={(e) => setState((p) => ({ ...p, payModel: e.target.value as DriverPayModel }))}
            >
              <option value="per_mile">Per Distance (Loaded + Empty)</option>
              <option value="pct_gross">Percentage of Gross Revenue</option>
              <option value="flat_load">Flat Rate per Load</option>
            </select>
          </label>
        </div>

        <div className="hw-module rounded-xl p-4 space-y-3">
          <h2 className="text-sm font-bold text-white">Base Pay Inputs</h2>
          {state.payModel === "per_mile" ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="text-xs font-semibold text-slate-300">
                Loaded ({distUnit})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.loadedMiles}
                  onValueChange={(loadedMiles) => setState((p) => ({ ...p, loadedMiles }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Loaded Rate ({sym}/{distUnit})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.loadedRatePerMile}
                  onValueChange={(loadedRatePerMile) => setState((p) => ({ ...p, loadedRatePerMile }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Empty / Deadhead ({distUnit})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.emptyMiles}
                  onValueChange={(emptyMiles) => setState((p) => ({ ...p, emptyMiles }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Empty Rate ({sym}/{distUnit})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.emptyRatePerMile}
                  onValueChange={(emptyRatePerMile) => setState((p) => ({ ...p, emptyRatePerMile }))}
                />
              </label>
            </div>
          ) : state.payModel === "pct_gross" ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-semibold text-slate-300">
                Weekly Gross Load Revenue ({sym})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.grossLoadRevenue}
                  onValueChange={(grossLoadRevenue) => setState((p) => ({ ...p, grossLoadRevenue }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Driver Share (%)
                <ToolNumberInput
                  min={0}
                  max={100}
                  className="mt-1"
                  value={state.driverPctOfGross}
                  onValueChange={(driverPctOfGross) => setState((p) => ({ ...p, driverPctOfGross }))}
                />
              </label>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-semibold text-slate-300">
                Completed Loads
                <ToolNumberInput
                  min={0}
                  integer
                  className="mt-1"
                  value={state.loadCount}
                  onValueChange={(loadCount) => setState((p) => ({ ...p, loadCount }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Flat Pay / Load ({sym})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.flatPayPerLoad}
                  onValueChange={(flatPayPerLoad) => setState((p) => ({ ...p, flatPayPerLoad }))}
                />
              </label>
            </div>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="hw-module rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-white">Additions ({sym})</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-semibold text-slate-300">
                Detention
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.detentionPay}
                  onValueChange={(detentionPay) => setState((p) => ({ ...p, detentionPay }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Layover / Stops
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.layoverStopPay}
                  onValueChange={(layoverStopPay) => setState((p) => ({ ...p, layoverStopPay }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Taxable Bonus
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.bonusReimbursements}
                  onValueChange={(bonusReimbursements) => setState((p) => ({ ...p, bonusReimbursements }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Reimbursements (Non-Taxable)
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.expenseReimbursements ?? 0}
                  onValueChange={(expenseReimbursements) => setState((p) => ({ ...p, expenseReimbursements }))}
                />
              </label>
            </div>
          </div>

          <div className="hw-module rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-white">Deductions ({sym})</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-semibold text-slate-300">
                Fuel / Cash Advance
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.fuelAdvance}
                  onValueChange={(fuelAdvance) => setState((p) => ({ ...p, fuelAdvance }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Escrow
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.escrowDeduction}
                  onValueChange={(escrowDeduction) => setState((p) => ({ ...p, escrowDeduction }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Insurance / Lease
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.insuranceLeaseDeduction}
                  onValueChange={(insuranceLeaseDeduction) =>
                    setState((p) => ({ ...p, insuranceLeaseDeduction }))
                  }
                />
              </label>
              <label className="text-xs font-semibold text-slate-300">
                Other Deductions
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.otherDeductions}
                  onValueChange={(otherDeductions) => setState((p) => ({ ...p, otherDeductions }))}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="hw-meter-sky rounded-xl p-4">
            <div className="text-xs font-semibold uppercase text-slate-400">Gross Driver Pay</div>
            <div className="mt-1 text-2xl font-black text-white">
              {formatSignedCurrency(calc.grossPay, sym)}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              {basePayDetail}
              {calc.effectivePayPerMile !== null
                ? ` · Eff. ${formatSignedCurrency(calc.effectivePayPerMile, sym)}/${distUnit}`
                : ""}
            </div>
          </div>
          <div className="hw-meter-rose rounded-xl p-4">
            <div className="text-xs font-semibold uppercase text-slate-400">Total Deductions</div>
            <div className="mt-1 text-2xl font-black text-rose-300">
              {formatSignedCurrency(-calc.totalDeductions, sym)}
            </div>
          </div>
          <div
            className={`rounded-xl border p-4 text-white ${
              calc.netSettlement < 0
                ? "border-rose-500/50 bg-rose-950/60"
                : "hw-lcd-panel"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-sky-300">
              {calc.netSettlement < 0 ? (
                <AlertTriangle size={14} className="text-rose-400" />
              ) : (
                <UserCheck size={14} className="text-emerald-400" />
              )}
              {calc.netSettlement < 0 ? "Negative Balance (Overdraft)" : "Net Settlement Check"}
            </div>
            <div className={`mt-1 text-2xl font-black ${calc.netSettlement < 0 ? "text-rose-300" : "text-emerald-300"}`}>
              {formatSignedCurrency(calc.netSettlement, sym)}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          Operational settlement statement only, excludes statutory W-2 payroll tax withholdings or 1099 self-employment taxes.
        </p>

        <ToolActionBar
          toolSlug="driver-pay-settlement-calculator"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onClearBlank={() => setState({ ...BLANK_STATE, currency: state.currency, unitSystem: state.unitSystem })}
          onReset={clearState}
          pdfLabel="Download Settlement PDF"
        />
      </div>
    </GlobalToolShell>
  );
}
