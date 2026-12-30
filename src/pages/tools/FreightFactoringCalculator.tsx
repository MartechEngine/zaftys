import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertTriangle, Landmark } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalCurrency,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import { downloadToolSummaryPdf, formatSignedCurrency } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { calculateFactoringComparison } from "@/lib/tools/dispatch-calculators";
import { paths } from "@/lib/site-paths";

const SYMBOLS: Record<GlobalCurrency, string> = {
  USD: "$",
  CAD: "CA$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};
const round2 = (n: number) => Math.round(n * 100) / 100;

type FactoringMode = "recourse" | "non_recourse";

type FactoringState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  factoringMode: FactoringMode;
  invoiceAmount: number;
  factoringFeePct: number;
  reservePct: number;
  transferFee: number;
  quickPayFeePct: number;
  quickPayTransferFee: number;
  standardNetDays: number;
  monthlyInvoices: number;
  factoringPayoutDays: number;
  quickPayPayoutDays: number;
};

const INITIAL_STATE: FactoringState = {
  unitSystem: "imperial",
  currency: "USD",
  factoringMode: "recourse",
  invoiceAmount: 2450,
  factoringFeePct: 2.5,
  reservePct: 5.0,
  transferFee: 15,
  quickPayFeePct: 2.0,
  quickPayTransferFee: 0,
  standardNetDays: 30,
  monthlyInvoices: 16,
  factoringPayoutDays: 0,
  quickPayPayoutDays: 2,
};

export default function FreightFactoringCalculator() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, setState, clearState] = useToolStorage<FactoringState>(
    "zaftys_global_factoring_v1",
    INITIAL_STATE,
  );
  const sym = SYMBOLS[state.currency] ?? "$";

  // Hydrate invoice amount & terms from Tool 20 (POD & Invoice Packet Checker)
  useEffect(() => {
    const qInv = searchParams.get("invoice");
    const qNet = searchParams.get("netDays");
    if (!qInv && !qNet) return;
    setState((p) => ({
      ...p,
      ...(qInv && Number(qInv) > 0 ? { invoiceAmount: Number(qInv) } : {}),
      ...(qNet && Number(qNet) >= 1 ? { standardNetDays: Math.round(Number(qNet)) } : {}),
    }));
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("invoice");
    nextParams.delete("netDays");
    setSearchParams(nextParams, { replace: true });
  }, [searchParams, setSearchParams, setState]);

  const calc = useMemo(() => calculateFactoringComparison(state), [state]);
  const overHundredPct = state.factoringFeePct + state.reservePct > 100;
  const factAprText = calc.factoringEffectiveApr !== null ? `${round2(calc.factoringEffectiveApr)}%` : "N/A";
  const qpAprText = calc.quickPayEffectiveApr !== null ? `${round2(calc.quickPayEffectiveApr)}%` : "N/A";

  const handleModeChange = (mode: FactoringMode) => {
    setState((p) => ({
      ...p,
      factoringMode: mode,
      factoringFeePct: mode === "non_recourse" ? 3.5 : 2.5,
      reservePct: mode === "non_recourse" ? 0 : 5,
    }));
  };

  const summaryText = [
    `ZAFTYS Freight Factoring (${state.factoringMode === "non_recourse" ? "Non-Recourse" : "Recourse"}) vs QuickPay`,
    `Invoice: ${formatSignedCurrency(state.invoiceAmount, sym)} (Net ${state.standardNetDays} terms, ${state.monthlyInvoices} loads/mo)`,
    `Factoring (${state.factoringFeePct}% + ${formatSignedCurrency(state.transferFee, sym)}): Fee ${formatSignedCurrency(calc.factFee, sym)} | Advance Today: ${formatSignedCurrency(calc.immediateAdvance, sym)} | Reserve Held: ${formatSignedCurrency(calc.reserveHeld, sym)} | Total After Reserve: ${formatSignedCurrency(calc.totalReceivedAfterReserve, sym)} | True APR: ${factAprText}`,
    `Broker QuickPay (${state.quickPayFeePct}% + ${formatSignedCurrency(state.quickPayTransferFee, sym)}): Fee ${formatSignedCurrency(calc.qpFee, sym)} | Net Received: ${formatSignedCurrency(calc.qpNetReceived, sym)} | True APR: ${qpAprText}`,
    `Steady-State Working Capital Bridged: ${formatSignedCurrency(calc.workingCapitalBridged, sym, { decimals: 0 })}`,
    `Annual Cost: Factoring ${formatSignedCurrency(calc.annualFactoringCost, sym, { decimals: 0 })}/yr vs QuickPay ${formatSignedCurrency(calc.annualQuickPayCost, sym, { decimals: 0 })}/yr`,
  ].join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: "zaftys-factoring-vs-quickpay.pdf",
      title: `Freight Factoring (${state.factoringMode === "non_recourse" ? "Non-Recourse" : "Recourse"}) vs QuickPay`,
      subtitle: `Invoice ${formatSignedCurrency(state.invoiceAmount, sym)} · ${state.monthlyInvoices} Loads/Mo · Net ${state.standardNetDays} (${state.currency})`,
      badge: "ZAFTYS Cashflow Analysis",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      currencyNote: true,
      sections: [
        {
          heading: "Per-Invoice Breakdown",
          rows: [
            ["Factoring Type", state.factoringMode === "non_recourse" ? "Non-Recourse (credit-insolvent coverage)" : "Recourse (carrier absorbs bad debt)"],
            ["Factoring Total Fee", formatSignedCurrency(calc.factFee, sym)],
            ["Factoring Reserve Holdback", formatSignedCurrency(calc.reserveHeld, sym)],
            ["Immediate Cash Advanced Today", formatSignedCurrency(calc.immediateAdvance, sym)],
            ["Total Net After Reserve Release", formatSignedCurrency(calc.totalReceivedAfterReserve, sym)],
            ["Broker QuickPay Total Fee", formatSignedCurrency(calc.qpFee, sym)],
            ["QuickPay Net Received", formatSignedCurrency(calc.qpNetReceived, sym)],
          ],
        },
        {
          heading: "Annualized Comparison",
          rows: [
            [`Factoring Effective APR (${state.factoringPayoutDays ?? 0}d payout)`, factAprText],
            [`QuickPay Effective APR (${state.quickPayPayoutDays ?? 2}d payout)`, qpAprText],
            ["Steady-State Working Capital Bridged", formatSignedCurrency(calc.workingCapitalBridged, sym, { decimals: 0 })],
            ["Annual Factoring Cost", `${formatSignedCurrency(calc.annualFactoringCost, sym, { decimals: 0 })}/yr`],
            ["Annual QuickPay Cost", `${formatSignedCurrency(calc.annualQuickPayCost, sym, { decimals: 0 })}/yr`],
            [
              "Annual Difference (Factoring - QuickPay)",
              `${formatSignedCurrency(calc.annualSavingsQuickPayVsFactoring, sym, { decimals: 0, showPlus: true })}/yr`,
            ],
          ],
        },
      ],
      notes: [
        "Illustrative financing comparison only. Review factoring agreements for monthly minimums, tiered 30/60-day aging fees, and chargeback clauses.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="freight-factoring-calculator"
      name="Freight Factoring Calculator"
      seoTitle="Freight Factoring Cost & Cashflow Calculator | ZAFTYS"
      seoDescription="Compare recourse vs non-recourse freight factoring fees, reserve holdbacks, wire costs, and broker QuickPay vs waiting Net 30. 100% browser-local."
      h1="Freight Factoring Cost & Cashflow Calculator"
      subtitle="Compare recourse vs non-recourse factoring fees, reserve holdbacks, immediate advance, and true annualized cost against Broker QuickPay."
      unitSystem={state.unitSystem}
      onUnitSystemChange={(unitSystem) => setState((p) => ({ ...p, unitSystem }))}
      showUnitSystem={false}
      currency={state.currency}
      onCurrencyChange={(currency) => setState((p) => ({ ...p, currency }))}
      showCurrency
      nextStepText="Avoid factoring rejections by auditing your Rate Con, BOL, and signed POD before submitting."
      nextStepCtaLabel="Open POD Packet Checker"
      nextStepTo={paths.globalToolsMap.podInvoiceChecklist}
      guideSections={[
        {
          heading: "Recourse vs. Non-Recourse & Hidden Factoring Costs",
          paragraphs: [
            "Recourse factoring typically charges a lower rate (e.g., 1.5%–3%) with a reserve holdback, but charges back the invoice if the broker defaults. Non-recourse factoring usually costs more (3%–5%) and covers broker insolvency (not cargo-claim or paperwork disputes).",
            "Effective APR is calculated against the cash actually advanced today (invoice minus fee and reserve holdback), revealing the true cost of capital compared to selective Broker QuickPay or a working-capital line of credit.",
          ],
        },
      ]}
      faqs={[
        {
          question: "What is a factoring reserve holdback?",
          answer: "Some factoring contracts withhold 5%–10% of the invoice in a reserve account until the broker actually pays, reducing the immediate cash you receive on day one.",
        },
        {
          question: "Why calculate Effective APR on the immediate advance?",
          answer: "Because you do not get to use the fee or the held reserve on day one, dividing the fee by actual cash advanced reflects the true financing cost.",
        },
      ]}
      relatedLinks={[
        { label: "POD & Freight Invoice Packet Checker", to: paths.globalToolsMap.podInvoiceChecklist, kind: "Tool" },
        { label: "Load Comparison & Best Load Picker", to: paths.globalToolsMap.loadComparisonCalculator, kind: "Tool" },
        { label: "Weekly Truck Dispatch Planner", to: paths.globalToolsMap.weeklyDispatchPlanner, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Factoring Contract Type:
          </span>
          <button
            type="button"
            aria-pressed={state.factoringMode === "recourse"}
            onClick={() => handleModeChange("recourse")}
            className={`hw-key rounded-lg px-3 py-1.5 text-xs font-semibold ${
              state.factoringMode === "recourse" ? "hw-key-tone-amber text-white" : "text-slate-300"
            }`}
          >
            Recourse (Lower Fee + Reserve)
          </button>
          <button
            type="button"
            aria-pressed={state.factoringMode === "non_recourse"}
            onClick={() => handleModeChange("non_recourse")}
            className={`hw-key rounded-lg px-3 py-1.5 text-xs font-semibold ${
              state.factoringMode === "non_recourse" ? "hw-key-tone-amber text-white" : "text-slate-300"
            }`}
          >
            Non-Recourse (Higher Fee, Insolvency Cover)
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs font-semibold text-slate-200">
            Invoice Amount ({sym})
            <ToolNumberInput
              min={0}
              className="mt-1"
              value={state.invoiceAmount}
              onValueChange={(invoiceAmount) => setState((p) => ({ ...p, invoiceAmount }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Factoring Fee (%)
            <ToolNumberInput
              min={0}
              max={25}
              className="mt-1"
              value={state.factoringFeePct}
              onValueChange={(factoringFeePct) => setState((p) => ({ ...p, factoringFeePct }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Reserve Holdback (%)
            <ToolNumberInput
              min={0}
              max={50}
              className="mt-1"
              value={state.reservePct}
              onValueChange={(reservePct) => setState((p) => ({ ...p, reservePct }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Wire / ACH Fee ({sym})
            <ToolNumberInput
              min={0}
              className="mt-1"
              value={state.transferFee}
              onValueChange={(transferFee) => setState((p) => ({ ...p, transferFee }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Broker QuickPay Fee (%)
            <ToolNumberInput
              min={0}
              max={25}
              className="mt-1"
              value={state.quickPayFeePct}
              onValueChange={(quickPayFeePct) => setState((p) => ({ ...p, quickPayFeePct }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            QuickPay Transfer Fee ({sym})
            <ToolNumberInput
              min={0}
              className="mt-1"
              value={state.quickPayTransferFee}
              onValueChange={(quickPayTransferFee) => setState((p) => ({ ...p, quickPayTransferFee }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Standard Payment Terms (Days)
            <ToolNumberInput
              min={1}
              max={120}
              integer
              emptyFallback={30}
              className="mt-1"
              value={state.standardNetDays}
              onValueChange={(standardNetDays) => setState((p) => ({ ...p, standardNetDays }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Invoices Factored / Month
            <ToolNumberInput
              min={1}
              max={500}
              integer
              emptyFallback={1}
              className="mt-1"
              value={state.monthlyInvoices}
              onValueChange={(monthlyInvoices) => setState((p) => ({ ...p, monthlyInvoices }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Factoring Payout Delay (Days)
            <ToolNumberInput
              min={0}
              max={30}
              integer
              className="mt-1"
              value={state.factoringPayoutDays ?? 0}
              onValueChange={(factoringPayoutDays) => setState((p) => ({ ...p, factoringPayoutDays }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            QuickPay Payout Delay (Days)
            <ToolNumberInput
              min={0}
              max={30}
              integer
              className="mt-1"
              value={state.quickPayPayoutDays ?? 2}
              onValueChange={(quickPayPayoutDays) => setState((p) => ({ ...p, quickPayPayoutDays }))}
            />
          </label>
        </div>

        {overHundredPct || calc.factFee + calc.reserveHeld >= state.invoiceAmount || calc.qpFee >= state.invoiceAmount ? (
          <div className="flex items-center gap-2 rounded-xl border border-rose-500/45 bg-rose-950/50 px-4 py-3 text-xs text-rose-200">
            <AlertTriangle size={15} className="text-rose-400" />
            Fees and/or reserve holdback meet or exceed the invoice amount, leaving $0 immediate advance. Adjust fees or wire charges.
          </div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-3">
          <div className="hw-meter-amber rounded-xl p-4 space-y-2">
            <div className="text-xs font-bold uppercase text-amber-300">
              {state.factoringMode === "non_recourse" ? "Non-Recourse Factoring" : "Recourse Factoring"}
            </div>
            <div className="text-2xl font-black text-white">
              {formatSignedCurrency(calc.immediateAdvance, sym)}
              <span className="text-xs font-medium text-slate-400"> advanced today</span>
            </div>
            <div className="text-xs text-slate-300 space-y-1">
              <div>
                Fee: <strong className="text-white">{formatSignedCurrency(calc.factFee, sym)}</strong> · Reserve held:{" "}
                <strong className="text-white">{formatSignedCurrency(calc.reserveHeld, sym)}</strong>
              </div>
              <div>
                Total net after reserve release:{" "}
                <strong className="text-emerald-300">{formatSignedCurrency(calc.totalReceivedAfterReserve, sym)}</strong>
              </div>
              <div>
                Effective APR (simple, {state.factoringPayoutDays ?? 0}d payout):{" "}
                <strong className="text-amber-300">{factAprText}</strong>
              </div>
              <div>
                Annual factoring cost:{" "}
                <strong className="text-white">{formatSignedCurrency(calc.annualFactoringCost, sym, { decimals: 0 })}/yr</strong>
              </div>
            </div>
          </div>

          <div className="hw-meter-sky rounded-xl p-4 space-y-2">
            <div className="text-xs font-bold uppercase text-sky-300">Broker QuickPay</div>
            <div className="text-2xl font-black text-white">
              {formatSignedCurrency(calc.qpNetReceived, sym)}
              <span className="text-xs font-medium text-slate-400"> net received</span>
            </div>
            <div className="text-xs text-slate-300 space-y-1">
              <div>
                Fee: <strong className="text-white">{formatSignedCurrency(calc.qpFee, sym)}</strong> · No reserve holdback
              </div>
              <div>
                Effective APR (simple, {state.quickPayPayoutDays ?? 2}d payout):{" "}
                <strong className="text-sky-300">{qpAprText}</strong>
              </div>
              <div>
                Annual QuickPay cost:{" "}
                <strong className="text-white">{formatSignedCurrency(calc.annualQuickPayCost, sym, { decimals: 0 })}/yr</strong>
              </div>
            </div>
          </div>

          <div className="hw-meter-emerald rounded-xl p-4 space-y-2">
            <div className="text-xs font-bold uppercase text-emerald-300">
              Wait Standard Net {state.standardNetDays}
            </div>
            <div className="text-2xl font-black text-white">
              {formatSignedCurrency(state.invoiceAmount, sym)}
              <span className="text-xs font-medium text-slate-400"> full payout</span>
            </div>
            <div className="text-xs text-slate-300 space-y-1">
              <div>
                Fee: <strong className="text-emerald-300">{formatSignedCurrency(0, sym)}</strong> · No reserve holdback
              </div>
              <div>
                Effective APR: <strong className="text-emerald-300">0%</strong> ({state.standardNetDays}-day wait)
              </div>
              <div>
                Annual financing cost:{" "}
                <strong className="text-white">{formatSignedCurrency(0, sym, { decimals: 0 })}/yr</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="hw-lcd-panel flex flex-wrap items-center justify-between gap-4 rounded-xl px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <Landmark size={18} className="text-emerald-400" />
            <div>
              <div className="text-sm font-semibold">
                {calc.annualSavingsQuickPayVsFactoring >= 0
                  ? "QuickPay saves vs Factoring"
                  : "Factoring saves vs QuickPay"}
              </div>
              <div className="text-xs text-slate-300">
                Steady-State Working Capital Bridged:{" "}
                <strong className="text-white">
                  {formatSignedCurrency(calc.workingCapitalBridged, sym, { decimals: 0 })}
                </strong>{" "}
                ({state.monthlyInvoices} loads/mo × Net {state.standardNetDays}d)
              </div>
            </div>
          </div>
          <div className="text-xl font-black text-emerald-300">
            {formatSignedCurrency(Math.abs(calc.annualSavingsQuickPayVsFactoring), sym, { decimals: 0 })}/yr
          </div>
        </div>

        <p className="text-xs text-slate-400">
          Illustrative financing comparison only, check contracts for monthly volume minimums, aging tiers, and chargeback rules.
        </p>

        <ToolActionBar
          toolSlug="freight-factoring-calculator"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onReset={clearState}
          pdfLabel="Download Cashflow PDF"
        />
      </div>
    </GlobalToolShell>
  );
}
