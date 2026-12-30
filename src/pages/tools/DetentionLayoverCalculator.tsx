import { useMemo } from "react";
import { AlertTriangle, Clock } from "lucide-react";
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
  calculateDetentionEvent,
  type BillingRounding,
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

const ROUNDING_LABELS: Record<BillingRounding, string> = {
  exact: "Exact Minutes",
  up_15: "Round Up to 15-Min Increments",
  up_30: "Round Up to 30-Min Increments",
  up_60: "Round Up to Full Hour",
  down_60: "Full Completed Hours Only",
};

type DetentionState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  loadRef: string;
  facilityName: string;
  includePickup: boolean;
  includeDelivery: boolean;
  pickupStart: string;
  pickupEnd: string;
  deliveryStart: string;
  deliveryEnd: string;
  freeMinutes: number;
  graceMinutes: number;
  hourlyRate: number;
  rounding: BillingRounding;
  maxCap: number;
  layoverDays: number;
  layoverRate: number;
  includeTonu: boolean;
  tonuAmount: number;
  hasGateReceipt: boolean;
  hasCheckCallLog: boolean;
  hasSignedInOut: boolean;
};

const INITIAL_STATE: DetentionState = {
  unitSystem: "imperial",
  currency: "USD",
  loadRef: "LD-2026-8841",
  facilityName: "Sample Distribution Center",
  includePickup: true,
  includeDelivery: true,
  pickupStart: "2026-12-13T08:00",
  pickupEnd: "2026-12-13T11:45",
  deliveryStart: "2026-12-14T14:00",
  deliveryEnd: "2026-12-14T16:30",
  freeMinutes: 120,
  graceMinutes: 15,
  hourlyRate: 75,
  rounding: "up_30",
  maxCap: 0,
  layoverDays: 0,
  layoverRate: 250,
  includeTonu: false,
  tonuAmount: 200,
  hasGateReceipt: true,
  hasCheckCallLog: true,
  hasSignedInOut: false,
};

export default function DetentionLayoverCalculator() {
  const [state, setState, clearState] = useToolStorage<DetentionState>(
    "zaftys_global_detention_v1",
    INITIAL_STATE,
  );
  const sym = SYMBOLS[state.currency] ?? "$";

  const includePickup = state.includePickup ?? true;
  const includeDelivery = state.includeDelivery ?? true;

  const calc = useMemo(() => {
    const emptyStop = { valid: true, elapsedMinutes: 0, billableMinutes: 0, billableHours: 0, charge: 0 };
    const pickup = includePickup
      ? calculateDetentionEvent({
          startIso: state.pickupStart,
          endIso: state.pickupEnd,
          freeMinutes: state.freeMinutes,
          graceMinutes: state.graceMinutes,
          hourlyRate: state.hourlyRate,
          rounding: state.rounding,
          maxCap: state.maxCap || undefined,
        })
      : emptyStop;
    const delivery = includeDelivery
      ? calculateDetentionEvent({
          startIso: state.deliveryStart,
          endIso: state.deliveryEnd,
          freeMinutes: state.freeMinutes,
          graceMinutes: state.graceMinutes,
          hourlyRate: state.hourlyRate,
          rounding: state.rounding,
          maxCap: state.maxCap || undefined,
        })
      : emptyStop;
    const layoverTotal = Math.max(0, state.layoverDays) * Math.max(0, state.layoverRate);
    const tonuTotal = state.includeTonu ? Math.max(0, state.tonuAmount) : 0;
    const grandTotal = pickup.charge + delivery.charge + layoverTotal + tonuTotal;

    const warnings: string[] = [];
    if (includePickup && !pickup.valid) {
      warnings.push(
        !state.pickupStart || !state.pickupEnd
          ? "Pickup arrival or release timestamp is blank."
          : "Pickup release time is earlier than pickup arrival/start time.",
      );
    }
    if (includeDelivery && !delivery.valid) {
      warnings.push(
        !state.deliveryStart || !state.deliveryEnd
          ? "Delivery arrival or release timestamp is blank."
          : "Delivery release time is earlier than delivery arrival/start time.",
      );
    }
    if (state.includeTonu && (pickup.charge > 0 || delivery.charge > 0 || layoverTotal > 0)) {
      warnings.push("TONU (cancelled load) is checked alongside detention/layover, brokers rarely pay TONU and delivery detention on the same load.");
    }
    if (!state.hasSignedInOut) warnings.push("Signed BOL in/out timestamps are missing, brokers commonly deny detention without signed times.");
    if (!state.hasGateReceipt) warnings.push("Gate receipt / ELD geofence log is unchecked, attach GPS/ELD proof to prevent disputes.");
    if (!state.hasCheckCallLog) warnings.push("Proactive check-call / broker notice before free time expired is unchecked.");

    return { pickup, delivery, layoverTotal, tonuTotal, grandTotal, warnings };
  }, [state, includePickup, includeDelivery]);

  const layoverDayLabel = state.layoverDays === 1 ? "day" : "days";

  const summaryText = [
    `ZAFTYS Detention, Layover & TONU Claim Summary (${state.loadRef || "Load"})`,
    includePickup
      ? `Pickup Detention: ${calc.pickup.billableMinutes} min billable (${round2(calc.pickup.billableHours)} hrs) = ${formatSignedCurrency(calc.pickup.charge, sym)}`
      : "Pickup Detention: Excluded",
    includeDelivery
      ? `Delivery Detention: ${calc.delivery.billableMinutes} min billable (${round2(calc.delivery.billableHours)} hrs) = ${formatSignedCurrency(calc.delivery.charge, sym)}`
      : "Delivery Detention: Excluded",
    `Layover (${Math.max(0, state.layoverDays)} ${layoverDayLabel}): ${formatSignedCurrency(calc.layoverTotal, sym)} | TONU: ${formatSignedCurrency(calc.tonuTotal, sym)}`,
    `Total Potential Claim: ${formatSignedCurrency(calc.grandTotal, sym)} (${state.currency}, subject to contract terms)`,
  ].join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: `zaftys-detention-claim-${state.loadRef || "summary"}.pdf`,
      title: `Detention, Layover & TONU Claim Summary`,
      subtitle: `Load: ${state.loadRef || "-"} · Facility: ${state.facilityName || "-"} · Rate: ${formatSignedCurrency(Math.max(0, state.hourlyRate), sym)}/hr`,
      badge: "ZAFTYS Dispatch Claim Packet",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      currencyNote: true,
      sections: [
        {
          heading: "Detention Breakdown",
          rows: [
            ...(includePickup
              ? ([
                  ["Pickup Arrival -> Release", `${state.pickupStart.replace("T", " ") || "-"} -> ${state.pickupEnd.replace("T", " ") || "-"}`],
                  ["Pickup Billable Time & Charge", `${calc.pickup.billableMinutes} min (${round2(calc.pickup.billableHours)} hrs) · ${formatSignedCurrency(calc.pickup.charge, sym)}`],
                ] as [string, string][])
              : ([["Pickup Detention", "Not claimed / excluded"]] as [string, string][])),
            ...(includeDelivery
              ? ([
                  ["Delivery Arrival -> Release", `${state.deliveryStart.replace("T", " ") || "-"} -> ${state.deliveryEnd.replace("T", " ") || "-"}`],
                  ["Delivery Billable Time & Charge", `${calc.delivery.billableMinutes} min (${round2(calc.delivery.billableHours)} hrs) · ${formatSignedCurrency(calc.delivery.charge, sym)}`],
                ] as [string, string][])
              : ([["Delivery Detention", "Not claimed / excluded"]] as [string, string][])),
            ["Contract Terms", `${Math.max(0, state.freeMinutes)}m free + ${Math.max(0, state.graceMinutes)}m grace · ${ROUNDING_LABELS[state.rounding]}`],
          ],
        },
        {
          heading: "Layover, TONU & Total Claim",
          rows: [
            ["Layover", `${Math.max(0, state.layoverDays)} ${layoverDayLabel} × ${formatSignedCurrency(Math.max(0, state.layoverRate), sym)} = ${formatSignedCurrency(calc.layoverTotal, sym)}`],
            ["TONU (Truck Ordered Not Used)", state.includeTonu ? formatSignedCurrency(calc.tonuTotal, sym) : "Not claimed"],
            ["Evidence Checklist", `Signed BOL: ${state.hasSignedInOut ? "Yes" : "No"} · Gate/ELD: ${state.hasGateReceipt ? "Yes" : "No"} · Notice: ${state.hasCheckCallLog ? "Yes" : "No"}`],
            ["Total Potential Claim", formatSignedCurrency(calc.grandTotal, sym)],
          ],
        },
      ],
      notes: [
        "Indicative claim calculation subject to your signed Rate Confirmation and Broker-Carrier Agreement. If elapsed time exceeds free + grace minutes, detention bills from the end of free time.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="detention-layover-calculator"
      name="Detention, Layover & TONU"
      seoTitle="Free Detention, Layover & TONU Calculator | ZAFTYS"
      seoDescription="Calculate pickup/delivery detention with free time, grace period, rounding rules, layover days, and TONU claims with a PDF packet summary."
      h1="Detention, Layover & TONU Calculator"
      subtitle="Compute billable pickup/delivery detention, layover, and TONU accessorial claims with rounding rules and an evidence checklist. No login."
      unitSystem={state.unitSystem}
      onUnitSystemChange={(u) => setState((p) => ({ ...p, unitSystem: u }))}
      showUnitSystem={false}
      currency={state.currency}
      onCurrencyChange={(c) => setState((p) => ({ ...p, currency: c }))}
      showCurrency
      nextStepText="Verify your Rate Con, BOL, signed POD, and detention receipts before sending the invoice."
      nextStepCtaLabel="Open POD Packet Checker"
      nextStepTo={paths.globalToolsMap.podInvoiceChecklist}
      guideSections={[
        {
          heading: "Free Time, Grace Period & Rounding Rules",
          paragraphs: [
            "Most US and Canadian broker rate confirmations grant 2 hours (120 minutes) of free time from the scheduled appointment (assuming on-time arrival), then bill in 15-minute, 30-minute, or full-hour increments. When a grace period is configured, elapsed time inside free + grace bills $0; once past free + grace, billable time counts from the end of free time.",
          ],
        },
        {
          heading: "Evidence Required to Collect Detention",
          paragraphs: [
            "Elapsed time alone does not guarantee payment. Attach signed in/out timestamps on the BOL, ELD/GPS geofence logs, and timestamped email/check-call notice sent to the broker prior to free-time expiration.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Are detention, layover, and TONU billed together?",
          answer:
            "Keep detention, layover, and TONU as distinct line items on your invoice and revised rate confirmation. Many broker contracts convert detention into a flat layover once a delay exceeds 24 hours.",
        },
      ]}
      relatedLinks={[
        { label: "Load Comparison Calculator", to: paths.globalToolsMap.loadComparisonCalculator, kind: "Tool" },
        { label: "POD & Invoice Packet Checker", to: paths.globalToolsMap.podInvoiceChecklist, kind: "Tool" },
        { label: "Demurrage vs Detention Guide", to: "/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide", kind: "Guide" },
      ]}
    >
      <div className="space-y-5 text-xs text-slate-100">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-slate-300">
            Load / Ref #
            <Input
              value={state.loadRef}
              onChange={(e) => setState((p) => ({ ...p, loadRef: e.target.value }))}
              className="mt-1 h-9"
            />
          </label>
          <label className="block text-slate-300">
            Facility Name
            <Input
              value={state.facilityName}
              onChange={(e) => setState((p) => ({ ...p, facilityName: e.target.value }))}
              className="mt-1 h-9"
            />
          </label>
          <label className="block text-slate-300">
            Free Time (min)
            <ToolNumberInput
              min={0}
              integer
              value={state.freeMinutes}
              onValueChange={(freeMinutes) => setState((p) => ({ ...p, freeMinutes }))}
              className="mt-1 h-9"
            />
          </label>
          <label className="block text-slate-300">
            Hourly Rate ({sym}/hr)
            <ToolNumberInput
              min={0}
              value={state.hourlyRate}
              onValueChange={(hourlyRate) => setState((p) => ({ ...p, hourlyRate }))}
              className="mt-1 h-9"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="block text-slate-300">
            Grace Period (min)
            <ToolNumberInput
              min={0}
              integer
              value={state.graceMinutes}
              onValueChange={(graceMinutes) => setState((p) => ({ ...p, graceMinutes }))}
              className="mt-1 h-9"
            />
          </label>
          <label className="block text-slate-300">
            Billing Increment Rule
            <select
              value={state.rounding}
              onChange={(e) => setState((p) => ({ ...p, rounding: e.target.value as BillingRounding }))}
              className="mt-1 h-9 w-full rounded-md px-2 text-xs"
            >
              <option value="exact">Exact Minutes</option>
              <option value="up_15">Round Up (15 min)</option>
              <option value="up_30">Round Up (30 min)</option>
              <option value="up_60">Round Up (60 min)</option>
              <option value="down_60">Full Hours Only</option>
            </select>
          </label>
          <label className="block text-slate-300">
            Max Cap per Stop ({sym}, 0 = none)
            <ToolNumberInput
              min={0}
              value={state.maxCap}
              onValueChange={(maxCap) => setState((p) => ({ ...p, maxCap }))}
              className="mt-1 h-9"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className={`hw-module rounded-xl p-4 space-y-3 ${includePickup ? "" : "opacity-60"}`}>
            <div className="flex items-center justify-between">
              <label className="inline-flex cursor-pointer items-center gap-2 font-bold text-white">
                <input
                  type="checkbox"
                  checked={includePickup}
                  onChange={(e) => setState((p) => ({ ...p, includePickup: e.target.checked }))}
                />
                Pickup Stop
              </label>
              <span className="font-bold text-amber-300">{formatSignedCurrency(calc.pickup.charge, sym)}</span>
            </div>
            <label className="block text-slate-300">
              Arrival / Appointment Start (local facility time)
              <Input
                type="datetime-local"
                disabled={!includePickup}
                value={state.pickupStart}
                onChange={(e) => setState((p) => ({ ...p, pickupStart: e.target.value }))}
                className="mt-1 h-9"
              />
            </label>
            <label className="block text-slate-300">
              Loaded / Release Time
              <Input
                type="datetime-local"
                disabled={!includePickup}
                value={state.pickupEnd}
                onChange={(e) => setState((p) => ({ ...p, pickupEnd: e.target.value }))}
                className="mt-1 h-9"
              />
            </label>
            <p className="text-[11px] text-slate-400">
              Elapsed: {calc.pickup.elapsedMinutes} min · Billable: {calc.pickup.billableMinutes} min ({round2(calc.pickup.billableHours)} hrs)
            </p>
          </div>

          <div className={`hw-module rounded-xl p-4 space-y-3 ${includeDelivery ? "" : "opacity-60"}`}>
            <div className="flex items-center justify-between">
              <label className="inline-flex cursor-pointer items-center gap-2 font-bold text-white">
                <input
                  type="checkbox"
                  checked={includeDelivery}
                  onChange={(e) => setState((p) => ({ ...p, includeDelivery: e.target.checked }))}
                />
                Delivery Stop
              </label>
              <span className="font-bold text-amber-300">{formatSignedCurrency(calc.delivery.charge, sym)}</span>
            </div>
            <label className="block text-slate-300">
              Arrival / Appointment Start (local facility time)
              <Input
                type="datetime-local"
                disabled={!includeDelivery}
                value={state.deliveryStart}
                onChange={(e) => setState((p) => ({ ...p, deliveryStart: e.target.value }))}
                className="mt-1 h-9"
              />
            </label>
            <label className="block text-slate-300">
              Unloaded / Release Time
              <Input
                type="datetime-local"
                disabled={!includeDelivery}
                value={state.deliveryEnd}
                onChange={(e) => setState((p) => ({ ...p, deliveryEnd: e.target.value }))}
                className="mt-1 h-9"
              />
            </label>
            <p className="text-[11px] text-slate-400">
              Elapsed: {calc.delivery.elapsedMinutes} min · Billable: {calc.delivery.billableMinutes} min ({round2(calc.delivery.billableHours)} hrs)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4 items-end">
          <label className="block text-slate-300">
            Layover Days (0.5 allowed)
            <ToolNumberInput
              min={0}
              value={state.layoverDays}
              onValueChange={(layoverDays) => setState((p) => ({ ...p, layoverDays }))}
              className="mt-1 h-9"
            />
          </label>
          <label className="block text-slate-300">
            Layover Rate ({sym}/day)
            <ToolNumberInput
              min={0}
              value={state.layoverRate}
              onValueChange={(layoverRate) => setState((p) => ({ ...p, layoverRate }))}
              className="mt-1 h-9"
            />
          </label>
          <label className="inline-flex items-center gap-2 pb-2 cursor-pointer text-slate-200">
            <input
              type="checkbox"
              checked={state.includeTonu}
              onChange={(e) => setState((p) => ({ ...p, includeTonu: e.target.checked }))}
            />
            Claim TONU (Cancelled Load)
          </label>
          <label className="block text-slate-300">
            TONU Amount ({sym})
            <ToolNumberInput
              min={0}
              disabled={!state.includeTonu}
              value={state.tonuAmount}
              onValueChange={(tonuAmount) => setState((p) => ({ ...p, tonuAmount }))}
              className="mt-1 h-9"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-4 rounded-xl border border-slate-700/70 bg-slate-900/60 p-4 text-slate-200">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={state.hasSignedInOut}
              onChange={(e) => setState((p) => ({ ...p, hasSignedInOut: e.target.checked }))}
            />
            Signed In/Out BOL
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={state.hasGateReceipt}
              onChange={(e) => setState((p) => ({ ...p, hasGateReceipt: e.target.checked }))}
            />
            Gate Receipt / ELD Log
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={state.hasCheckCallLog}
              onChange={(e) => setState((p) => ({ ...p, hasCheckCallLog: e.target.checked }))}
            />
            Pre-Expiry Broker Notice
          </label>
        </div>

        <div className="hw-lcd-panel rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sky-300">
              <Clock size={18} />
              <span className="font-bold uppercase tracking-wider">Total Potential Claim ({state.currency})</span>
            </div>
            <p className="font-heading text-3xl font-bold text-white">
              {formatSignedCurrency(calc.grandTotal, sym)}
            </p>
          </div>
          {calc.warnings.length > 0 ? (
            <ul className="mt-3 space-y-1 text-amber-300">
              {calc.warnings.map((w) => (
                <li key={w} className="flex items-start gap-1.5">
                  <AlertTriangle size={14} className="mt-0.5 shrink-0" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-2 text-[11px] text-slate-400">
            Subject to contract terms. Enter both timestamps in the facility&apos;s local timezone.
          </p>
        </div>

        <ToolActionBar
          toolSlug="detention-layover-calculator"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onReset={clearState}
          pdfLabel="Download Claim PDF"
        />
      </div>
    </GlobalToolShell>
  );
}
