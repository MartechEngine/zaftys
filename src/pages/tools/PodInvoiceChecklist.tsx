import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, CheckCircle2, Download, ReceiptText } from "lucide-react";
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
  auditInvoicePacket,
  readSharedDispatchLoad,
} from "@/lib/tools/dispatch-calculators";
import { paths } from "@/lib/site-paths";

const SYMBOLS: Record<GlobalCurrency, string> = {
  USD: "$",
  CAD: "CA$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};

type PodPacketState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  loadId: string;
  invoiceNumber: string;
  brokerName: string;
  carrierName: string;
  deliveryDateIso: string;
  netPaymentDays: number;
  agreedLinehaul: number;
  agreedFsc: number;
  agreedAccessorials: number;
  billedInvoiceTotal: number;
  hasLoadReference: boolean;
  hasRateCon: boolean;
  hasBol: boolean;
  hasSignedPod: boolean;
  hasCleanPod: boolean;
  hasAccessorialReceipts: boolean;
};

const INITIAL_STATE: PodPacketState = {
  unitSystem: "imperial",
  currency: "USD",
  loadId: "RC-2026-4410",
  invoiceNumber: "INV-2026-9910",
  brokerName: "Sample Freight Brokerage LLC",
  carrierName: "Sample Linehaul Transport Inc.",
  deliveryDateIso: "2026-12-15",
  netPaymentDays: 30,
  agreedLinehaul: 2200,
  agreedFsc: 250,
  agreedAccessorials: 75,
  billedInvoiceTotal: 2525,
  hasLoadReference: true,
  hasRateCon: true,
  hasBol: true,
  hasSignedPod: true,
  hasCleanPod: true,
  hasAccessorialReceipts: false,
};

const BLANK_STATE: PodPacketState = {
  ...INITIAL_STATE,
  loadId: "",
  invoiceNumber: "",
  brokerName: "",
  carrierName: "",
  deliveryDateIso: "",
  agreedLinehaul: 0,
  agreedFsc: 0,
  agreedAccessorials: 0,
  billedInvoiceTotal: 0,
  hasLoadReference: false,
  hasRateCon: false,
  hasBol: false,
  hasSignedPod: false,
  hasCleanPod: false,
  hasAccessorialReceipts: false,
};

export default function PodInvoiceChecklist() {
  const [state, setState, clearState] = useToolStorage<PodPacketState>(
    "zaftys_global_pod_packet_v1",
    INITIAL_STATE,
  );
  const [importNotice, setImportNotice] = useState<string>("");
  const sym = SYMBOLS[state.currency] ?? "$";

  const hasCleanPod = state.hasCleanPod ?? true;
  const audit = useMemo(() => {
    const base = auditInvoicePacket({
      agreedLinehaul: state.agreedLinehaul,
      agreedFsc: state.agreedFsc,
      agreedAccessorials: state.agreedAccessorials,
      billedInvoiceTotal: state.billedInvoiceTotal,
      hasRateCon: state.hasRateCon,
      hasBol: state.hasBol,
      hasSignedPod: state.hasSignedPod,
      hasAccessorialReceipts: state.hasAccessorialReceipts,
      hasLoadReference: state.hasLoadReference,
      deliveryDateIso: state.deliveryDateIso,
      netPaymentDays: state.netPaymentDays,
      currencySymbol: sym,
    });
    const warnings = [...base.warnings];
    if (!hasCleanPod) {
      warnings.push("POD has OS&D (Overage, Shortage, or Damage) exceptions, resolve claim documentation before factoring or invoicing.");
    }
    return {
      ...base,
      warnings,
      readyToSubmit: warnings.length === 0,
    };
  }, [state, sym, hasCleanPod]);

  const handleImportShared = () => {
    const shared = readSharedDispatchLoad();
    if (!shared) {
      setImportNotice("No saved load draft found in this browser. Save from Rate Confirmation or Load Comparison first.");
      return;
    }
    const linehaul = typeof shared.linehaul === "number" ? shared.linehaul : state.agreedLinehaul;
    const fsc = typeof shared.fuelSurcharge === "number" ? shared.fuelSurcharge : state.agreedFsc;
    const acc = typeof shared.accessorials === "number" ? shared.accessorials : state.agreedAccessorials;
    setState((prev) => ({
      ...prev,
      currency: shared.currency ?? prev.currency,
      loadId: shared.loadId ?? prev.loadId,
      brokerName: shared.brokerName ?? prev.brokerName,
      carrierName: shared.carrierName ?? prev.carrierName,
      agreedLinehaul: linehaul,
      agreedFsc: fsc,
      agreedAccessorials: acc,
    }));
    setImportNotice("Imported load ID, parties, currency, and agreed rates (your billed invoice total was preserved for comparison).");
  };

  const summaryText = [
    `ZAFTYS POD & Freight Invoice Packet Audit, ${state.invoiceNumber || "Draft"} (Load: ${state.loadId || "-"})`,
    `Status: ${audit.readyToSubmit ? "READY TO SUBMIT" : "HOLD, MISSING ITEMS / VARIANCE"}`,
    `Agreed Total: ${formatSignedCurrency(audit.agreedTotal, sym)} | Billed Total: ${formatSignedCurrency(audit.billed, sym)} | Variance: ${formatSignedCurrency(audit.variance, sym, { showPlus: true })}`,
    `Delivery Date: ${state.deliveryDateIso || "-"} | Net ${state.netPaymentDays} Due Date: ${audit.dueDateIso || "-"}`,
    `Issues: ${audit.warnings.length ? audit.warnings.join(" ; ") : "None, packet complete"}`,
  ].join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: `zaftys-invoice-packet-${state.invoiceNumber || "cover"}.pdf`,
      title: `Freight Invoice Packet Cover Sheet, ${state.invoiceNumber || "Draft"}`,
      subtitle: `Load: ${state.loadId || "-"} · Status: ${audit.readyToSubmit ? "Ready to Submit" : "Attention Needed"}`,
      badge: "ZAFTYS Billing Packet Cover",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      currencyNote: true,
      sections: [
        {
          heading: "Billing Summary",
          rows: [
            ["Invoice #", state.invoiceNumber || "-"],
            ["Load / PO Reference", state.loadId || "-"],
            ["Broker / Bill-To", state.brokerName || "-"],
            ["Carrier / Payee", state.carrierName || "-"],
            ["Delivery Date", state.deliveryDateIso || "-"],
            ["Payment Terms & Due Date", `Net ${state.netPaymentDays} days · Due ${audit.dueDateIso || "-"}`],
          ],
        },
        {
          heading: `Rate Reconciliation (${state.currency})`,
          rows: [
            ["Agreed Linehaul", formatSignedCurrency(Math.max(0, state.agreedLinehaul), sym)],
            ["Agreed Fuel Surcharge", formatSignedCurrency(Math.max(0, state.agreedFsc), sym)],
            ["Agreed Accessorials", formatSignedCurrency(Math.max(0, state.agreedAccessorials), sym)],
            ["Agreed Total", formatSignedCurrency(audit.agreedTotal, sym)],
            ["Billed Invoice Total", formatSignedCurrency(audit.billed, sym)],
            ["Variance", formatSignedCurrency(audit.variance, sym, { showPlus: true })],
          ],
        },
        {
          heading: "Enclosed Document Checklist",
          rows: [
            ["Load / PO Reference Present", state.hasLoadReference ? "Included" : "MISSING"],
            ["Signed Rate Confirmation", state.hasRateCon ? "Included" : "MISSING"],
            ["Bill of Lading (BOL)", state.hasBol ? "Included" : "MISSING"],
            ["Signed Proof of Delivery (POD)", state.hasSignedPod ? "Included" : "MISSING"],
            ["Clean POD (No OS&D Exceptions)", hasCleanPod ? "Confirmed Clean" : "OS&D EXCEPTION"],
            [
              "Accessorial Receipts",
              state.hasAccessorialReceipts
                ? "Included"
                : state.agreedAccessorials > 0
                  ? "MISSING"
                  : "Not Required",
            ],
          ],
        },
      ],
      notes: [
        "Attach this cover sheet with your invoice, signed Rate Confirmation, BOL, and receiver-signed POD.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="pod-invoice-checklist"
      name="POD & Invoice Packet Checker"
      seoTitle="POD & Freight Invoice Packet Checker | ZAFTYS"
      seoDescription="Audit Rate Con, BOL, signed POD, accessorial receipts, invoice variance, and net due date before billing. Browser-local PDF cover sheet, no login."
      h1="POD & Freight Invoice Packet Checker"
      subtitle="Catch missing POD signatures, unreceipted accessorials, and rate variances before submitting to a broker or factoring company."
      unitSystem={state.unitSystem}
      onUnitSystemChange={(unitSystem) => setState((p) => ({ ...p, unitSystem }))}
      showUnitSystem={false}
      currency={state.currency}
      onCurrencyChange={(currency) => setState((p) => ({ ...p, currency }))}
      showCurrency
      nextStepText="Need to bill detention, layover, or TONU before closing this packet?"
      nextStepCtaLabel="Open Detention Calculator"
      nextStepTo={paths.globalToolsMap.detentionLayoverCalculator}
      guideSections={[
        {
          heading: "Stop Factoring Rejections & 30-Day Billing Resets",
          paragraphs: [
            "A single missing receiver signature, unmatched accessorial receipt, or $10 rate variance can kick a freight invoice out of a broker's AP queue and reset the Net 30 clock.",
            "Run every completed load through this browser-local packet audit, verify the exact Net due date, and attach the generated cover sheet PDF to your billing email.",
          ],
        },
      ]}
      faqs={[
        {
          question: "How is the payment due date calculated?",
          answer: "It adds your Net payment terms (e.g., 15, 30, or 45 calendar days) to the delivery / clean POD submission date in ISO format.",
        },
        {
          question: "Does this upload my invoice or POD documents?",
          answer: "No. This is a 100% browser-local reconciliation checklist and cover-sheet generator, no files or rates leave your device.",
        },
      ]}
      relatedLinks={[
        { label: "Rate Confirmation Generator (PDF)", to: paths.globalToolsMap.rateConfirmationGenerator, kind: "Tool" },
        { label: "Detention, Layover & TONU Calculator", to: paths.globalToolsMap.detentionLayoverCalculator, kind: "Tool" },
        { label: "Load Comparison & Best Load Picker", to: paths.globalToolsMap.loadComparisonCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-3 text-xs">
          <div className="text-slate-300">
            <span className="font-semibold text-white">Import Draft:</span> Pull load reference, broker, and agreed rates from your browser draft.
          </div>
          <button
            type="button"
            onClick={handleImportShared}
            className="hw-key inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold text-slate-100"
          >
            <Download size={13} /> Import Saved Load
          </button>
        </div>

        {importNotice ? (
          <div className="rounded-lg border border-sky-500/40 bg-sky-950/60 px-3.5 py-2 text-xs font-medium text-sky-200">
            {importNotice}
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs font-semibold text-slate-200">
            Load / PO Ref
            <Input
              className="mt-1"
              value={state.loadId}
              onChange={(e) => setState((p) => ({ ...p, loadId: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Invoice #
            <Input
              className="mt-1"
              value={state.invoiceNumber}
              onChange={(e) => setState((p) => ({ ...p, invoiceNumber: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Delivery / POD Date
            <Input
              type="date"
              className="mt-1"
              value={state.deliveryDateIso}
              onChange={(e) => setState((p) => ({ ...p, deliveryDateIso: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Net Payment Terms (Days)
            <ToolNumberInput
              min={0}
              max={180}
              integer
              className="mt-1"
              value={state.netPaymentDays}
              onValueChange={(netPaymentDays) => setState((p) => ({ ...p, netPaymentDays }))}
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-semibold text-slate-200">
            Broker / Bill-To Party
            <Input
              className="mt-1"
              placeholder="Broker or shipper legal name"
              value={state.brokerName}
              onChange={(e) => setState((p) => ({ ...p, brokerName: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Carrier / Payee
            <Input
              className="mt-1"
              placeholder="Carrier or factoring payee name"
              value={state.carrierName}
              onChange={(e) => setState((p) => ({ ...p, carrierName: e.target.value }))}
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="hw-module rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-white">Rate Reconciliation ({sym})</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-slate-300">
                Agreed Linehaul ({sym})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.agreedLinehaul}
                  onValueChange={(agreedLinehaul) => setState((p) => ({ ...p, agreedLinehaul }))}
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                Agreed FSC ({sym})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.agreedFsc}
                  onValueChange={(agreedFsc) => setState((p) => ({ ...p, agreedFsc }))}
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                Agreed Accessorials ({sym})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.agreedAccessorials}
                  onValueChange={(agreedAccessorials) =>
                    setState((p) => ({ ...p, agreedAccessorials }))
                  }
                />
              </label>
              <div className="block text-xs font-semibold text-slate-300">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="pod-billed-total">Billed Invoice Total ({sym})</label>
                  <button
                    type="button"
                    onClick={() => setState((p) => ({ ...p, billedInvoiceTotal: audit.agreedTotal }))}
                    className="text-[11px] font-bold text-sky-300 hover:underline"
                  >
                    Match Agreed
                  </button>
                </div>
                <ToolNumberInput
                  id="pod-billed-total"
                  min={0}
                  className="mt-1"
                  value={state.billedInvoiceTotal}
                  onValueChange={(billedInvoiceTotal) =>
                    setState((p) => ({ ...p, billedInvoiceTotal }))
                  }
                />
              </div>
            </div>
          </div>

          <div className="hw-module rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-white">Required Packet Documents</h2>
            <div className="space-y-2 text-sm text-slate-200">
              {[
                ["hasLoadReference", "Load / PO reference matches Rate Confirmation"],
                ["hasRateCon", "Signed Rate Confirmation attached"],
                ["hasBol", "Legible Bill of Lading (BOL / Consignment Note)"],
                ["hasSignedPod", "Receiver-signed Proof of Delivery (POD) with date/time"],
                ["hasCleanPod", "Clean POD - no OS&D (shortage/damage) exceptions noted"],
                ["hasAccessorialReceipts", "Supporting lumper / detention / scale receipts attached"],
              ].map(([key, label]) => (
                <label key={key} className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-slate-500"
                    checked={key === "hasCleanPod" ? hasCleanPod : Boolean(state[key as keyof PodPacketState])}
                    onChange={(e) => setState((p) => ({ ...p, [key]: e.target.checked }))}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="hw-meter-teal rounded-xl p-4">
            <div className="text-xs font-semibold uppercase text-slate-400">Agreed Total</div>
            <div className="mt-1 text-2xl font-black text-white">
              {formatSignedCurrency(audit.agreedTotal, sym)}
            </div>
          </div>
          <div className="hw-meter-amber rounded-xl p-4">
            <div className="text-xs font-semibold uppercase text-slate-400">Invoice Variance</div>
            <div
              className={`mt-1 text-2xl font-black ${
                Math.abs(audit.variance) > 0.01 ? "text-rose-400" : "text-emerald-400"
              }`}
            >
              {formatSignedCurrency(audit.variance, sym, { showPlus: true })}
            </div>
          </div>
          <div className="hw-meter-sky rounded-xl p-4">
            <div className="text-xs font-semibold uppercase text-slate-400">
              Estimated Due Date (Net {state.netPaymentDays})
            </div>
            <div className="mt-1 text-2xl font-black text-white">
              {audit.dueDateIso || "-"}
            </div>
          </div>
        </div>

        {audit.readyToSubmit ? (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/45 bg-emerald-950/45 px-4 py-3 text-sm font-semibold text-emerald-200">
            <CheckCircle2 size={17} className="text-emerald-400" />
            Ready to Submit, all required documents are ticked and invoice total matches agreed rate.
          </div>
        ) : (
          <div className="rounded-xl border border-amber-500/45 bg-amber-950/45 p-4 text-xs text-amber-200 space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
              <AlertTriangle size={16} /> Hold Billing, Fix Before Submitting
            </div>
            <ul className="list-disc pl-5 space-y-1">
              {audit.warnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center gap-2 text-xs text-slate-300">
          <ReceiptText size={14} className="text-slate-400" />
          Export the cover sheet PDF to attach alongside your invoice, Rate Con, BOL, and signed POD.
        </div>

        <ToolActionBar
          toolSlug="pod-invoice-checklist"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onClearBlank={() => setState({ ...BLANK_STATE, currency: state.currency })}
          onReset={clearState}
          pdfLabel="Download Packet Cover PDF"
          extraActions={
            <Link
              to={`${paths.globalToolsMap.freightFactoringCalculator}?invoice=${Math.round(audit.billed || audit.agreedTotal)}&netDays=${state.netPaymentDays}`}
              className="hw-key hw-key-tone-amber inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-white"
            >
              Compare Factoring vs QuickPay <ArrowRight size={13} />
            </Link>
          }
        />
      </div>
    </GlobalToolShell>
  );
}
