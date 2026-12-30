import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Download, FileCheck2, Send } from "lucide-react";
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
  readSharedDispatchLoad,
  saveSharedDispatchLoad,
} from "@/lib/tools/dispatch-calculators";
import { paths } from "@/lib/site-paths";

const SYMBOLS: Record<GlobalCurrency, string> = {
  USD: "$",
  CAD: "CA$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};

type RateConState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  loadId: string;
  poNumber: string;
  brokerName: string;
  brokerMcDot: string;
  brokerContact: string;
  carrierName: string;
  carrierMcDot: string;
  dispatcherContact: string;
  equipment: string;
  commodity: string;
  weightText: string;
  billableMiles: string;
  reeferTempMode: string;
  driverNamePhone: string;
  tractorTrailerNo: string;
  pickupLocation: string;
  pickupWindow: string;
  deliveryLocation: string;
  deliveryWindow: string;
  linehaul: number;
  fuelSurcharge: number;
  accessorials: number;
  accessorialNotes: string;
  paymentTerms: string;
  detentionTerms: string;
  layoverTerms: string;
  tonuTerms: string;
  specialInstructions: string;
};

const INITIAL_STATE: RateConState = {
  unitSystem: "imperial",
  currency: "USD",
  loadId: "RC-2026-4410",
  poNumber: "PO-90821",
  brokerName: "Sample Freight Brokerage LLC",
  brokerMcDot: "MC-849201 / USDOT 2918402",
  brokerContact: "dispatch@example-broker.com · (555) 201-4400",
  carrierName: "Sample Linehaul Transport Inc.",
  carrierMcDot: "MC-612094 / USDOT 3401928",
  dispatcherContact: "ops@example-carrier.com · (555) 390-1122",
  equipment: "53ft Dry Van (Air Ride)",
  commodity: "Palletized Industrial Packaging",
  weightText: "38,500 lbs (24 GMA Pallets)",
  billableMiles: "785 mi",
  reeferTempMode: "",
  driverNamePhone: "",
  tractorTrailerNo: "",
  pickupLocation: "Dallas, TX 75247 (Dock 14)",
  pickupWindow: "2026-12-14T08:00",
  deliveryLocation: "Atlanta, GA 30336 (Receiving Gate B)",
  deliveryWindow: "2026-12-15T15:00",
  linehaul: 2200,
  fuelSurcharge: 250,
  accessorials: 0,
  accessorialNotes: "Lumper reimbursed with original receipt + broker approval",
  paymentTerms: "Net 30 from clean POD & Invoice receipt",
  detentionTerms: "2 hrs free, then 75/hr (signed in/out BOL required)",
  layoverTerms: "250 per 24-hr involuntary layover with written approval",
  tonuTerms: "200 TONU if cancelled after carrier dispatched to shipper",
  specialInstructions:
    "Driver must verify seal number on BOL. Notify broker 30 minutes before free time expires.",
};

const BLANK_STATE: RateConState = {
  ...INITIAL_STATE,
  loadId: "",
  poNumber: "",
  brokerName: "",
  brokerMcDot: "",
  brokerContact: "",
  carrierName: "",
  carrierMcDot: "",
  dispatcherContact: "",
  equipment: "",
  commodity: "",
  weightText: "",
  billableMiles: "",
  reeferTempMode: "",
  driverNamePhone: "",
  tractorTrailerNo: "",
  pickupLocation: "",
  pickupWindow: "",
  deliveryLocation: "",
  deliveryWindow: "",
  linehaul: 0,
  fuelSurcharge: 0,
  accessorials: 0,
  accessorialNotes: "",
  specialInstructions: "",
};

const fmtDt = (iso: string) => (iso ? iso.replace("T", " ") : "-");

export default function RateConfirmationGenerator() {
  const [state, setState, clearState] = useToolStorage<RateConState>(
    "zaftys_global_rate_con_v1",
    INITIAL_STATE,
  );
  const [handoffNotice, setHandoffNotice] = useState<string>("");
  const sym = SYMBOLS[state.currency] ?? "$";

  const calc = useMemo(() => {
    const linehaul = Math.max(0, state.linehaul);
    const fsc = Math.max(0, state.fuelSurcharge);
    const acc = Math.max(0, state.accessorials);
    const totalRate = linehaul + fsc + acc;

    const warnings: string[] = [];
    if (!state.loadId.trim()) warnings.push("Load / Rate Confirmation ID is blank.");
    if (!state.brokerName.trim() || !state.carrierName.trim()) {
      warnings.push("Both Broker/Shipper and Carrier legal names should be filled before dispatch.");
    }
    if (!state.brokerMcDot.trim() || !state.carrierMcDot.trim()) {
      warnings.push("MC / USDOT / Operator license numbers are incomplete.");
    }
    if (!state.pickupLocation.trim() || !state.deliveryLocation.trim()) {
      warnings.push("Pickup and delivery locations are required.");
    }
    const pMs = Date.parse(state.pickupWindow);
    const dMs = Date.parse(state.deliveryWindow);
    if (!state.pickupWindow.trim() || !state.deliveryWindow.trim()) {
      warnings.push("Pickup and delivery appointment dates/times are required.");
    } else if (!Number.isNaN(pMs) && !Number.isNaN(dMs) && dMs < pMs) {
      warnings.push("Delivery appointment is earlier than pickup appointment.");
    }
    if (totalRate <= 0) {
      warnings.push("Total agreed rate is zero, enter linehaul or all-in rate.");
    }
    if (!state.detentionTerms.trim() || !state.tonuTerms.trim()) {
      warnings.push("Detention or TONU terms are blank, leaving them blank causes billing disputes.");
    }

    return { linehaul, fsc, acc, totalRate, warnings };
  }, [state]);

  const handleImportShared = () => {
    const shared = readSharedDispatchLoad();
    if (!shared) {
      setHandoffNotice("No saved load draft found in this browser yet. Run Load Comparison first or edit directly.");
      return;
    }
    setState((prev) => ({
      ...prev,
      currency: shared.currency ?? prev.currency,
      loadId: shared.loadId ?? prev.loadId,
      brokerName: shared.brokerName ?? prev.brokerName,
      carrierName: shared.carrierName ?? prev.carrierName,
      pickupLocation: shared.pickupLocation ?? prev.pickupLocation,
      deliveryLocation: shared.deliveryLocation ?? prev.deliveryLocation,
      equipment: shared.equipment ?? prev.equipment,
      billableMiles:
        typeof shared.loadedMiles === "number" && shared.loadedMiles > 0
          ? shared.unitSystem === "metric"
            ? `${Math.round(shared.loadedMiles * 1.60934)} km`
            : `${Math.round(shared.loadedMiles)} mi`
          : prev.billableMiles,
      linehaul: typeof shared.linehaul === "number" ? shared.linehaul : prev.linehaul,
      fuelSurcharge:
        typeof shared.fuelSurcharge === "number" ? shared.fuelSurcharge : prev.fuelSurcharge,
      accessorials:
        typeof shared.accessorials === "number" ? shared.accessorials : prev.accessorials,
    }));
    setHandoffNotice("Imported saved load details (including currency) from browser draft.");
  };

  const handleSendToPodChecker = () => {
    saveSharedDispatchLoad({
      loadId: state.loadId,
      brokerName: state.brokerName,
      carrierName: state.carrierName,
      pickupLocation: state.pickupLocation,
      deliveryLocation: state.deliveryLocation,
      equipment: state.equipment,
      currency: state.currency,
      linehaul: calc.linehaul,
      fuelSurcharge: calc.fsc,
      accessorials: calc.acc,
    });
    setHandoffNotice("Saved to browser draft, open POD & Invoice Packet Checker below to import.");
  };

  const summaryText = [
    `RATE CONFIRMATION SUMMARY, ${state.loadId || "Draft"} (PO: ${state.poNumber || "N/A"})`,
    `Broker/Shipper: ${state.brokerName || "-"} (${state.brokerMcDot || "-"})`,
    `Carrier: ${state.carrierName || "-"} (${state.carrierMcDot || "-"})`,
    `Equipment & Cargo: ${state.equipment || "-"} | ${state.commodity || "-"} (${state.weightText || "-"})`,
    `Pickup: ${state.pickupLocation || "-"} @ ${fmtDt(state.pickupWindow)}`,
    `Delivery: ${state.deliveryLocation || "-"} @ ${fmtDt(state.deliveryWindow)}`,
    `Agreed Rate (${state.currency}): Linehaul ${formatSignedCurrency(calc.linehaul, sym)} + FSC ${formatSignedCurrency(calc.fsc, sym)} + Accessorials ${formatSignedCurrency(calc.acc, sym)} = ${formatSignedCurrency(calc.totalRate, sym)}`,
    `Terms: ${state.paymentTerms || "-"} | Detention: ${state.detentionTerms || "-"} | TONU: ${state.tonuTerms || "-"}`,
    `Disclaimer: Operational template only, not legal advice. Verify contract terms before dispatch.`,
  ].join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: `zaftys-rate-confirmation-${state.loadId || "draft"}.pdf`,
      title: `Freight Rate Confirmation, ${state.loadId || "Draft"}`,
      subtitle: `PO: ${state.poNumber || "-"} · Equipment: ${state.equipment || "-"} · Total: ${formatSignedCurrency(calc.totalRate, sym)} (${state.currency})`,
      badge: "ZAFTYS Rate Confirmation Template",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      currencyNote: true,
      sections: [
        {
          heading: "Parties & Authority",
          rows: [
            ["Broker / Shipper", `${state.brokerName || "-"} (${state.brokerMcDot || "-"})`],
            ["Broker Contact", state.brokerContact || "-"],
            ["Carrier", `${state.carrierName || "-"} (${state.carrierMcDot || "-"})`],
            ["Carrier Dispatch", state.dispatcherContact || "-"],
          ],
        },
        {
          heading: "Stops & Freight Details",
          rows: [
            ["Pickup Location & Window", `${state.pickupLocation || "-"} · ${fmtDt(state.pickupWindow)}`],
            ["Delivery Location & Window", `${state.deliveryLocation || "-"} · ${fmtDt(state.deliveryWindow)}`],
            ["Equipment", state.equipment || "-"],
            ["Commodity & Weight", `${state.commodity || "-"} (${state.weightText || "-"})`],
            ...(state.billableMiles?.trim() ? [["Billable Distance", state.billableMiles.trim()] as [string, string]] : []),
            ...(state.reeferTempMode?.trim() ? [["Reefer Temp / Mode", state.reeferTempMode.trim()] as [string, string]] : []),
          ],
        },
        {
          heading: `Agreed Compensation (${state.currency})`,
          rows: [
            ["Linehaul Rate", formatSignedCurrency(calc.linehaul, sym)],
            ["Fuel Surcharge (FSC)", formatSignedCurrency(calc.fsc, sym)],
            ["Confirmed Accessorials", formatSignedCurrency(calc.acc, sym)],
            ["Total Agreed Rate", formatSignedCurrency(calc.totalRate, sym)],
            ["Payment Terms", state.paymentTerms || "-"],
          ],
        },
        {
          heading: "Accessorial Policy & Instructions",
          rows: [
            ["Detention Policy", state.detentionTerms || "-"],
            ["Layover Policy", state.layoverTerms || "-"],
            ["TONU Policy", state.tonuTerms || "-"],
            ["Accessorial Notes", state.accessorialNotes || "-"],
            ["Special Instructions", state.specialInstructions || "-"],
          ],
        },
        {
          heading: "Driver Assignment & Signatures",
          rows: [
            ["Driver Name & Mobile", state.driverNamePhone?.trim() || "____________________________________________"],
            ["Tractor / Trailer #", state.tractorTrailerNo?.trim() || "____________________________________________"],
            ["Broker Authorized Signature & Date", "____________________________________________"],
            ["Carrier Authorized Signature & Date", "____________________________________________"],
          ],
        },
      ],
      notes: [
        "No Double-Brokering: Carrier may not re-broker, co-broker, or assign this load to another carrier without Broker's prior written consent. Subject to the parties' executed Master Broker-Carrier Agreement (BCA).",
        "Operational template only, not legal advice. Both parties should verify alignment with their Broker-Carrier Agreement before signing.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="rate-confirmation-generator"
      name="Rate Confirmation Generator"
      seoTitle="Free Rate Confirmation Generator (PDF) | ZAFTYS"
      seoDescription="Build clean broker-carrier Rate Confirmations with stops, linehaul, FSC, detention terms, and zero-watermark PDF export. No login, browser-local."
      h1="Free Rate Confirmation Generator (PDF)"
      subtitle="Draft structured, zero-watermark broker-carrier Rate Confirmations with clear detention, layover, TONU, and signature blocks. 100% browser-local."
      unitSystem={state.unitSystem}
      onUnitSystemChange={(unitSystem) => setState((prev) => ({ ...prev, unitSystem }))}
      showUnitSystem={false}
      currency={state.currency}
      onCurrencyChange={(currency) => setState((prev) => ({ ...prev, currency }))}
      showCurrency
      nextStepText="Ready to verify documents before invoicing? Push this Rate Confirmation into the POD & Invoice Packet Checker."
      nextStepCtaLabel="Open POD Checker"
      nextStepTo={paths.globalToolsMap.podInvoiceChecklist}
      guideSections={[
        {
          heading: "Why Clear Rate Confirmations Prevent Payment Disputes",
          paragraphs: [
            "Most freight billing delays happen because accessorial rules (detention free time, hourly rate, layover, TONU, and lumper receipt requirements) were left vague or omitted from the Rate Confirmation.",
            "This browser-local generator checks for missing MC/USDOT identifiers, reversed pickup/delivery windows, zero totals, and blank detention/TONU clauses before you export a clean PDF with signature blocks.",
          ],
        },
        {
          heading: "Operational Template Disclaimer",
          paragraphs: [
            "This PDF is an operational dispatch template and does not constitute legal advice. Always align your Rate Confirmation with your underlying Broker-Carrier Agreement (BCA) or shipper contract.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Does ZAFTYS store my broker rates or carrier details?",
          answer: "No. Everything is saved strictly in your browser localStorage so you can refresh without losing work. Nothing is uploaded to ZAFTYS servers.",
        },
        {
          question: "Can I import a load directly from the Load Comparison Calculator?",
          answer: "Yes. Click 'Import Saved Load' to pull the winning offer's broker, lane, currency, linehaul, and FSC from your browser draft.",
        },
        {
          question: "Does the PDF include a ZAFTYS watermark?",
          answer: "No. All ZAFTYS free shipping and dispatch templates export clean PDFs without login or watermarks.",
        },
      ]}
      relatedLinks={[
        { label: "Load Comparison & Best Load Picker", to: paths.globalToolsMap.loadComparisonCalculator, kind: "Tool" },
        { label: "POD & Freight Invoice Packet Checker", to: paths.globalToolsMap.podInvoiceChecklist, kind: "Tool" },
        { label: "Detention, Layover & TONU Calculator", to: paths.globalToolsMap.detentionLayoverCalculator, kind: "Tool" },
        { label: "Broker & Carrier Verification Checklist", to: paths.globalToolsMap.brokerCarrierVerification, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-3 text-xs">
          <div className="text-slate-300">
            <span className="font-semibold text-white">Cross-Tool Handoff:</span> Pull a winning offer from Load Comparison or save this Rate Con for the POD &amp; Invoice Checker.
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleImportShared}
              className="hw-key inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold text-slate-100"
            >
              <Download size={13} /> Import Saved Load
            </button>
            <button
              type="button"
              onClick={handleSendToPodChecker}
              className="hw-key hw-key-tone-sky inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold text-white"
            >
              <Send size={13} /> Save for POD Checker
            </button>
          </div>
        </div>

        {handoffNotice ? (
          <div className="rounded-lg border border-sky-500/40 bg-sky-950/60 px-3.5 py-2 text-xs font-medium text-sky-200">
            {handoffNotice}
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-xs font-semibold text-slate-200">
            Load / Rate Con ID
            <Input
              className="mt-1"
              value={state.loadId}
              onChange={(e) => setState((p) => ({ ...p, loadId: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            PO / Reference #
            <Input
              className="mt-1"
              value={state.poNumber}
              onChange={(e) => setState((p) => ({ ...p, poNumber: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Equipment Type
            <Input
              className="mt-1"
              value={state.equipment}
              onChange={(e) => setState((p) => ({ ...p, equipment: e.target.value }))}
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="hw-module rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-white">Broker / Shipper</h2>
            <label className="block text-xs font-semibold text-slate-300">
              Legal Name
              <Input
                className="mt-1"
                value={state.brokerName}
                onChange={(e) => setState((p) => ({ ...p, brokerName: e.target.value }))}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              MC / USDOT / Registration #
              <Input
                className="mt-1"
                value={state.brokerMcDot}
                onChange={(e) => setState((p) => ({ ...p, brokerMcDot: e.target.value }))}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              Contact Email &amp; Phone
              <Input
                className="mt-1"
                value={state.brokerContact}
                onChange={(e) => setState((p) => ({ ...p, brokerContact: e.target.value }))}
              />
            </label>
          </div>

          <div className="hw-module rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-white">Carrier / Fleet</h2>
            <label className="block text-xs font-semibold text-slate-300">
              Legal Name
              <Input
                className="mt-1"
                value={state.carrierName}
                onChange={(e) => setState((p) => ({ ...p, carrierName: e.target.value }))}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              MC / USDOT / Operator License #
              <Input
                className="mt-1"
                value={state.carrierMcDot}
                onChange={(e) => setState((p) => ({ ...p, carrierMcDot: e.target.value }))}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              Dispatcher Contact
              <Input
                className="mt-1"
                value={state.dispatcherContact}
                onChange={(e) => setState((p) => ({ ...p, dispatcherContact: e.target.value }))}
              />
            </label>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="hw-module rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-white">Pickup &amp; Delivery Stops</h2>
            <label className="block text-xs font-semibold text-slate-300">
              Pickup Address / Dock
              <Input
                className="mt-1"
                value={state.pickupLocation}
                onChange={(e) => setState((p) => ({ ...p, pickupLocation: e.target.value }))}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              Pickup Appointment
              <Input
                type="datetime-local"
                className="mt-1"
                value={state.pickupWindow}
                onChange={(e) => setState((p) => ({ ...p, pickupWindow: e.target.value }))}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              Delivery Address / Gate
              <Input
                className="mt-1"
                value={state.deliveryLocation}
                onChange={(e) => setState((p) => ({ ...p, deliveryLocation: e.target.value }))}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              Delivery Appointment
              <Input
                type="datetime-local"
                className="mt-1"
                value={state.deliveryWindow}
                onChange={(e) => setState((p) => ({ ...p, deliveryWindow: e.target.value }))}
              />
            </label>
          </div>

          <div className="hw-module rounded-xl p-4 space-y-3">
            <h2 className="text-sm font-bold text-white">Commodity &amp; Agreed Rate ({sym})</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-slate-300">
                Commodity
                <Input
                  className="mt-1"
                  value={state.commodity}
                  onChange={(e) => setState((p) => ({ ...p, commodity: e.target.value }))}
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                Weight &amp; Pieces
                <Input
                  className="mt-1"
                  value={state.weightText}
                  onChange={(e) => setState((p) => ({ ...p, weightText: e.target.value }))}
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                Billable Distance (Optional)
                <Input
                  className="mt-1"
                  placeholder="e.g., 785 mi"
                  value={state.billableMiles ?? ""}
                  onChange={(e) => setState((p) => ({ ...p, billableMiles: e.target.value }))}
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                Reefer Temp / Mode (Optional)
                <Input
                  className="mt-1"
                  placeholder="e.g., 34F Continuous"
                  value={state.reeferTempMode ?? ""}
                  onChange={(e) => setState((p) => ({ ...p, reeferTempMode: e.target.value }))}
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                Driver Name &amp; Phone (Optional)
                <Input
                  className="mt-1"
                  placeholder="Leave blank for signature line"
                  value={state.driverNamePhone ?? ""}
                  onChange={(e) => setState((p) => ({ ...p, driverNamePhone: e.target.value }))}
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                Tractor / Trailer # (Optional)
                <Input
                  className="mt-1"
                  placeholder="e.g., TRK-402 / TRL-881"
                  value={state.tractorTrailerNo ?? ""}
                  onChange={(e) => setState((p) => ({ ...p, tractorTrailerNo: e.target.value }))}
                />
              </label>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="block text-xs font-semibold text-slate-300">
                Linehaul ({sym})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.linehaul}
                  onValueChange={(linehaul) => setState((p) => ({ ...p, linehaul }))}
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                FSC ({sym})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.fuelSurcharge}
                  onValueChange={(fuelSurcharge) => setState((p) => ({ ...p, fuelSurcharge }))}
                />
              </label>
              <label className="block text-xs font-semibold text-slate-300">
                Accessorials ({sym})
                <ToolNumberInput
                  min={0}
                  className="mt-1"
                  value={state.accessorials}
                  onValueChange={(accessorials) => setState((p) => ({ ...p, accessorials }))}
                />
              </label>
            </div>
            <div className="hw-lcd-panel rounded-lg px-4 py-3 text-white flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-sky-300">
                Total Agreed Rate ({state.currency})
              </span>
              <span className="text-xl font-black text-white">
                {formatSignedCurrency(calc.totalRate, sym)}
              </span>
            </div>
          </div>
        </div>

        <div className="hw-module rounded-xl p-4 space-y-3">
          <h2 className="text-sm font-bold text-white">Payment, Detention, Layover &amp; TONU Terms</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <label className="block text-xs font-semibold text-slate-300">
              Payment Terms
              <Input
                className="mt-1"
                value={state.paymentTerms}
                onChange={(e) => setState((p) => ({ ...p, paymentTerms: e.target.value }))}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              Detention Policy
              <Input
                className="mt-1"
                value={state.detentionTerms}
                onChange={(e) => setState((p) => ({ ...p, detentionTerms: e.target.value }))}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              Layover Policy
              <Input
                className="mt-1"
                value={state.layoverTerms}
                onChange={(e) => setState((p) => ({ ...p, layoverTerms: e.target.value }))}
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              TONU Policy
              <Input
                className="mt-1"
                value={state.tonuTerms}
                onChange={(e) => setState((p) => ({ ...p, tonuTerms: e.target.value }))}
              />
            </label>
          </div>
          <label className="block text-xs font-semibold text-slate-300">
            Accessorial / Lumper Notes
            <Input
              className="mt-1"
              value={state.accessorialNotes}
              onChange={(e) => setState((p) => ({ ...p, accessorialNotes: e.target.value }))}
            />
          </label>
          <label className="block text-xs font-semibold text-slate-300">
            Special Dispatch &amp; Seal Instructions
            <Input
              className="mt-1"
              value={state.specialInstructions}
              onChange={(e) => setState((p) => ({ ...p, specialInstructions: e.target.value }))}
            />
          </label>
        </div>

        {calc.warnings.length > 0 ? (
          <div className="rounded-xl border border-amber-500/40 bg-amber-950/40 p-4 text-xs text-amber-200 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-amber-300">
              <AlertTriangle size={15} /> Pre-Dispatch Completeness Checks
            </div>
            <ul className="list-disc pl-5 space-y-1">
              {calc.warnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-xs font-semibold text-emerald-200">
            <CheckCircle2 size={16} className="text-emerald-400" />
            All core Rate Confirmation fields, schedule order, and accessorial clauses are filled.
          </div>
        )}

        <div className="flex items-center gap-2 text-xs text-slate-300">
          <FileCheck2 size={14} className="text-slate-400" />
          Template only, not legal advice. Confirm alignment with your Broker-Carrier Agreement before signing.
        </div>

        <ToolActionBar
          toolSlug="rate-confirmation-generator"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onClearBlank={() => setState({ ...BLANK_STATE, currency: state.currency })}
          onReset={clearState}
          pdfLabel="Download Rate Con PDF"
        />
      </div>
    </GlobalToolShell>
  );
}
