import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { TruckMasterBrowser } from "@/components/resources/TruckMasterBrowser";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import {
  calculateAxleGvw,
  morthAxleConfigs,
  type AxleCategory,
  type AxleConfigSpec,
} from "@/lib/tools/calculators";
import type { TruckMasterEntry } from "@/lib/tools/indian-trucks-master";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

function AxleSchematicSvg({
  config,
  effectiveGvwMt,
  pneumatic,
  hasRcOverride,
}: {
  config: AxleConfigSpec;
  effectiveGvwMt: number;
  pneumatic: boolean;
  hasRcOverride: boolean;
}) {
  const groups = config.axleGroups;
  const width = 360;
  const spacing = width / (groups.length + 1);
  const baseSum = groups.reduce((s, g) => s + g.capMt, 0);
  const nonPneumaticTarget =
    pneumatic && config.pneumaticBonusMt > 0 ? effectiveGvwMt - config.pneumaticBonusMt : effectiveGvwMt;
  const scale = !hasRcOverride && baseSum > 0 ? nonPneumaticTarget / baseSum : 1;

  return (
    <div className="hw-well rounded-2xl p-3.5">
      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-300">
        MoRTH Axle Group Reference ({config.shortLabel})
      </p>
      <svg
        viewBox="0 0 360 92"
        className="h-24 w-full"
        role="img"
        aria-label={`Axle schematic for ${config.label}`}
      >
        <rect x="20" y="18" width="320" height="24" rx="5" fill="#1e3a5f" stroke="#475569" strokeWidth="1" />
        <rect x="26" y="22" width="44" height="16" rx="3" fill="#94a3b8" opacity="0.28" />
        <text x="190" y="34" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700">
          {config.shortLabel} · Permitted {effectiveGvwMt.toFixed(1)} MT
        </text>

        {groups.map((grp, idx) => {
          const cx = spacing * (idx + 1);
          const adjCap =
            !hasRcOverride && pneumatic && idx === groups.length - 1 && config.pneumaticBonusMt > 0
              ? Number((grp.capMt * scale + config.pneumaticBonusMt).toFixed(1))
              : Number((grp.capMt * scale).toFixed(1));
          return (
            <g key={grp.label}>
              <line x1={cx} y1="42" x2={cx} y2="54" stroke="#64748b" strokeWidth="2.5" />
              <circle cx={cx} cy="56" r="9" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
              <circle cx={cx} cy="56" r="3.8" fill="#94a3b8" />
              <text x={cx} y="76" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontWeight="700">
                {grp.label}
              </text>
              <text x={cx} y="88" textAnchor="middle" fill="#cbd5e1" fontSize="8">
                Max {adjCap}T ({grp.wheels}W)
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

type MassUnit = "MT" | "kg";

type AxleState = {
  mode: "plan" | "weighbridge";
  configId: string;
  pneumatic: boolean;
  tareMt: number;
  cargoMt: number;
  grossSlipMt: number;
  rcGvwOverride: string;
};

export default function AxleLoadGvwCalculator() {
  const [category, setCategory] = useState<"All" | AxleCategory>("All");
  const [state, setState] = useToolStorage<AxleState>("zaftys_tool_axle_gvw_v1", {
    mode: "plan",
    configId: "10w-3a",
    pneumatic: false,
    tareMt: 9.5,
    cargoMt: 18.0,
    grossSlipMt: 27.5,
    rcGvwOverride: "",
  });
  const { mode, configId, pneumatic, tareMt, cargoMt, grossSlipMt, rcGvwOverride } = state;
  const setMode = (v: "plan" | "weighbridge") => setState((p) => ({ ...p, mode: v }));
  const setConfigId = (v: string) => setState((p) => ({ ...p, configId: v }));
  const setPneumatic = (v: boolean) => setState((p) => ({ ...p, pneumatic: v }));
  const setTareMt = (v: number) => setState((p) => ({ ...p, tareMt: v }));
  const setCargoMt = (v: number) => setState((p) => ({ ...p, cargoMt: v }));
  const setGrossSlipMt = (v: number) => setState((p) => ({ ...p, grossSlipMt: v }));
  const setRcGvwOverride = (v: string) => setState((p) => ({ ...p, rcGvwOverride: v }));
  const switchMode = (next: "plan" | "weighbridge") => {
    setState((p) => {
      if (p.mode === next) return p;
      if (next === "weighbridge") {
        return {
          ...p,
          mode: next,
          grossSlipMt: Number((Math.max(0, p.tareMt) + Math.max(0, p.cargoMt)).toFixed(2)),
        };
      }
      return {
        ...p,
        mode: next,
        cargoMt: Number(Math.max(0, p.grossSlipMt - p.tareMt).toFixed(2)),
      };
    });
  };
  const [selectedModelLabel, setSelectedModelLabel] = useState<string | null>(null);
  const [massUnit, setMassUnit] = useState<MassUnit>("MT");

  const groupedConfigs = useMemo(() => {
    const groups: { label: AxleCategory; items: AxleConfigSpec[] }[] = [
      {
        label: "LCV / ICV & Containers",
        items: morthAxleConfigs.filter((c) => c.category === "LCV / ICV & Containers"),
      },
      {
        label: "Rigid Truck",
        items: morthAxleConfigs.filter((c) => c.category === "Rigid Truck"),
      },
      {
        label: "Tractor-Trailer",
        items: morthAxleConfigs.filter((c) => c.category === "Tractor-Trailer"),
      },
    ];
    return category === "All" ? groups : groups.filter((g) => g.label === category);
  }, [category]);

  const applyConfigDefaults = (found: AxleConfigSpec, preserveCargo = false) => {
    setConfigId(found.id);
    setTareMt(found.typicalTareMt);
    const nextCargo = preserveCargo
      ? cargoMt
      : Math.max(0.5, Number((found.gvwMt - found.typicalTareMt).toFixed(1)));
    setCargoMt(nextCargo);
    setGrossSlipMt(Number((found.typicalTareMt + nextCargo).toFixed(1)));
    if (found.pneumaticBonusMt === 0) setPneumatic(false);
    setSelectedModelLabel(null);
    setRcGvwOverride("");
  };

  const handleCategoryChange = (nextCat: "All" | AxleCategory) => {
    setCategory(nextCat);
    if (nextCat !== "All") {
      const first = morthAxleConfigs.find((c) => c.category === nextCat);
      if (first) applyConfigDefaults(first, true);
    }
  };

  const handleConfigChange = (id: string) => {
    const found = morthAxleConfigs.find((c) => c.id === id);
    if (found) applyConfigDefaults(found, true);
  };

  const handleSelectMasterTruck = (entry: TruckMasterEntry) => {
    const targetConfig = morthAxleConfigs.find((c) => c.id === entry.morthConfigId);
    if (targetConfig) {
      setCategory(targetConfig.category);
      setConfigId(targetConfig.id);
    }
    const midTare = Number(((entry.tareMinMt + entry.tareMaxMt) / 2).toFixed(1));
    setTareMt(midTare);
    setRcGvwOverride(String(entry.publishedGvwMt));
    setSelectedModelLabel(`${entry.manufacturer} ${entry.modelName}`);
    const suggestedPayload = Math.max(1, Number((entry.publishedGvwMt - midTare).toFixed(1)));
    setCargoMt(suggestedPayload);
    setGrossSlipMt(Number((midTare + suggestedPayload).toFixed(1)));
  };

  const grossBelowTare = mode === "weighbridge" && grossSlipMt < tareMt;
  const effectiveCargoMt = mode === "plan" ? cargoMt : Math.max(0, grossSlipMt - tareMt);
  const parsedRcOverrideMt = Number(rcGvwOverride) > 0 ? Number(rcGvwOverride) : undefined;

  const result = useMemo(
    () =>
      calculateAxleGvw({
        configId,
        pneumaticSuspension: pneumatic,
        tareMt,
        cargoMt: effectiveCargoMt,
        rcGvwOverrideMt: parsedRcOverrideMt,
      }),
    [configId, pneumatic, tareMt, effectiveCargoMt, parsedRcOverrideMt],
  );
  const tareExceedsLegal = tareMt >= result.legalGvwMt;

  const resetAll = () => {
    setCategory("All");
    setMode("plan");
    setConfigId("10w-3a");
    setPneumatic(false);
    setTareMt(9.5);
    setCargoMt(18.0);
    setGrossSlipMt(27.5);
    setRcGvwOverride("");
    setSelectedModelLabel(null);
  };

  const utilizationPct = Math.min(125, (result.grossLoadedMt / Math.max(1, result.legalGvwMt)) * 100);
  const isOverloaded = result.status === "Overloaded (Sec 194 Fine Exposure)";
  const isTolerance = result.status.startsWith("Within");

  const summaryText = [
    `MoRTH Axle Load & GVW Check (ZAFTYS)`,
    `Vehicle: ${result.config.label} | Legal GVW: ${result.legalGvwMt.toFixed(1)} MT`,
    `Tare: ${tareMt} MT | Cargo: ${effectiveCargoMt.toFixed(2)} MT | Gross: ${result.grossLoadedMt.toFixed(2)} MT`,
    `Status: ${result.status}`,
    result.excessMt > 0.001
      ? isTolerance
        ? `Excess: ${result.excessMt.toFixed(2)} MT (within 5% calibration band; strict Sec 194(1) exposure: ₹${result.sec194FineInr.toLocaleString("en-IN")})`
        : `Excess: ${result.excessMt.toFixed(2)} MT | Sec 194(1) Fine Exposure: ₹${result.sec194FineInr.toLocaleString("en-IN")} + offloading`
      : `Legal Headroom Remaining: ${result.remainingHeadroomMt.toFixed(2)} MT`,
    result.legalUpgrade
      ? `Suggested Legal Upgrade: ${result.legalUpgrade.label} (${result.legalUpgrade.gvwMt} MT GVW)`
      : result.exceedsMaxSingleTruck
        ? `Exceeds 55T max legal single truck: split into 2 trucks or use MoRTH ODC Permit & Hydraulic Trailer`
        : "",
    `Check free: https://zaftys.com${paths.tools.axleLoadCalculator}`,
  ]
    .filter(Boolean)
    .join("\n");

  const categoryButtons: { id: "All" | AxleCategory; label: string }[] = [
    { id: "All", label: `All Vehicles (${morthAxleConfigs.length})` },
    { id: "LCV / ICV & Containers", label: "LCV / ICV & 32ft" },
    { id: "Rigid Truck", label: "Rigid (6W-18W)" },
    { id: "Tractor-Trailer", label: "Trailers (30.5T-55T)" },
  ];

  const handleDownloadPdf = () =>
    downloadToolSummaryPdf({
      filename: `ZAFTYS-Axle-GVW-Report-${result.config.id}.pdf`,
      title: "MoRTH Axle Load & RTO Fine Risk Report",
      subtitle: "MoRTH S.O. 3467(E) & Motor Vehicles Act Section 194(1)",
      badge: result.status,
      sections: [
        {
          heading: "Vehicle & Load Parameters",
          rows: [
            ["Vehicle Configuration", selectedModelLabel ? `${selectedModelLabel} (${result.config.label})` : result.config.label],
            ["Permitted Legal GVW/GCW", `${result.legalGvwMt.toFixed(1)} MT (5% calibration cap: ${result.toleranceCapMt.toFixed(2)} MT)`],
            ["Unladen / Tare Weight", `${tareMt.toFixed(1)} MT`],
            ["Net Legal Payload", `${result.netLegalPayloadMt.toFixed(1)} MT`],
            ["Actual Cargo / Gross Weight", `${effectiveCargoMt.toFixed(1)} MT cargo -> ${result.grossLoadedMt.toFixed(1)} MT gross`],
          ],
        },
        {
          heading: "Compliance & Section 194 Exposure",
          rows: [
            ["Compliance Status", result.status],
            [
              result.excessMt > 0.001 ? "Excess Over Legal GVW" : "Remaining Legal Headroom",
              `${(result.excessMt > 0.001 ? result.excessMt : result.remainingHeadroomMt).toFixed(2)} MT`,
            ],
            [
              "Estimated Sec 194(1) Fine",
              result.sec194FineInr > 0
                ? isTolerance
                  ? `₹0 (within 5% tol.) / ₹${result.sec194FineInr.toLocaleString("en-IN")} strict (₹20,000 base + ₹2,000 × ${result.excessTonnesBilled} MT)`
                  : `₹${result.sec194FineInr.toLocaleString("en-IN")} (₹20,000 base + ₹2,000 × ${result.excessTonnesBilled} MT)`
                : "₹0 (Compliant)",
            ],
            [
              "Recommended Upgrade",
              result.legalUpgrade
                ? `${result.legalUpgrade.label}`
                : result.exceedsMaxSingleTruck
                  ? "Exceeds 55T max legal standard trailer - split load or use ODC hydraulic modular trailer"
                  : "Current configuration is legal",
            ],
          ],
        },
      ],
      notes: [
        "Even when total GVW is legal, individual axle-group caps (7.0T steer per S.O. 3881(E), 11.5T single rear, 21T tandem, 27T tridem) must be respected, especially for dense steel coils.",
        "Vehicle RC book endorsed GVW/GCW always overrides generic MoRTH statutory ceilings.",
      ],
    });

  return (
    <ToolPageLayout
      slug="axle-load-gvw-calculator"
      name="India Axle Load & GVW Calculator"
      seoTitle="Truck GVW & Axle Load Calculator India (10W-22W) | ZAFTYS"
      seoDescription="Free MoRTH truck GVW & net payload calculator (6W 18.5T to 22W 55T trailer). Check legal axle weight in tonnes, 5% tolerance & Sec 194 overload fine."
      h1="India Truck Axle Load & GVW Limit Calculator (MoRTH)"
      subtitle="Verify legal MoRTH S.O. 3467(E) GVW caps, per-axle limits, weighbridge slips, 5% tolerance risk, and itemized Section 194(1) overload penalties for 6W–18W rigid trucks and multi-axle tractor-trailers."
      conversionText="Need an axle-compliant 12W-18W open truck, 32ft MXL container, or 40ft trailer across Maharashtra, South Gujarat, or Central India? Book directly with ZAFTYS Freight Desk."
      conversionCtaLabel="Book FTL Truck"
      conversionCtaTo={paths.logistics.corridors}
      guideSections={[
        {
          heading: "How MoRTH Axle Load & GVW Caps Work in India",
          paragraphs: [
            "Under MoRTH notification S.O. 3467(E) as amended by S.O. 3881(E), Indian commercial trucks are governed by both total Gross Vehicle Weight (GVW/GCW) and per-axle load limits (Single Front Steer 7.0 MT, Single Rear Drive 11.5 MT, Tandem Rear 21.0 MT, Tridem 27.0 MT). Rigid truck ceilings are 18.5 MT (6W), 28 MT (10W), 35 MT (12W), 42 MT (14W), 47.5 MT (16W), and 49 MT (18W rigid ceiling). Semi-articulated tractor-trailers reach 39.5 MT (4A), 45.5 MT (46T 5A), 49 MT (5A 6×4), and 55 MT GCW (6A 22-wheeler max).",
            "Net Legal Payload is always Legal GVW minus actual road-ready Unladen (Tare) Weight, which includes both the OEM chassis and fabricated load body or trailer. For example, a 55 MT 6-axle tractor-trailer has a combined unladen weight of ~13–15 MT (tractor ~7 MT + 40ft flatbed ~7 MT), allowing 40–42 MT of legal cargo. Always verify against the vehicle's RC book GVW and individual axle caps.",
          ],
        },
        {
          heading: "Section 194(1) Overload Penalty Formula (Worked Example)",
          paragraphs: [
            "Under Section 194(1) of the amended Motor Vehicles Act, driving an overloaded goods vehicle attracts a minimum statutory fine of ₹20,000 plus ₹2,000 for every excess tonne (or part thereof), along with mandatory offloading of excess cargo at the owner's cost. Refusal to stop for weighing attracts ₹40,000 under Section 194(2). (Section 194(1A) separately covers protruding/oversized loads.)",
            "Example: A 10-wheeler Taurus (28.0 MT GVW) with 9.5 MT tare weight has 18.5 MT net legal payload. Loading 21.0 MT of cargo brings gross weight to 30.5 MT (2.5 MT excess), exposing the transporter to ₹20,000 + (3 × ₹2,000) = ₹26,000 in statutory fines plus detention and offloading risk, whereas switching to a 12-wheeler (35 MT GVW) makes the 21.0 MT load 100% legal.",
            "Last verified: December 2026 against MoRTH S.O. 3467(E), S.O. 3881(E), and Motor Vehicles Act, 1988 (2019 amendment) Sections 194(1) & 194(2).",
          ],
        },
      ]}
      faqs={[
        {
          question: "What is the maximum GVW for rigid trucks in India?",
          answer:
            "Under MoRTH S.O. 3467(E), the maximum GVW for a 6-axle (18-wheeler) rigid truck is 49 tonnes (and up to 55 tonnes for a 6-axle tractor-trailer combination), subject to the individual vehicle's RC book endorsement.",
        },
        {
          question: "How much can a 10-wheeler, 12-wheeler, 14-wheeler, and 55T trailer legally carry?",
          answer:
            "After subtracting road-ready tare weight (chassis + body/trailer), a 10-wheeler (28T) carries ~18–19 MT, a 12-wheeler (35T) carries ~23.5–25 MT, a 14-wheeler (42T) carries ~29–30.5 MT, a 16-wheeler (47.5T) carries ~33–35 MT, and a 55T 6-axle tractor-trailer (~13–15 MT combined tare) carries 40–42 MT.",
        },
        {
          question: "Does the 5% tolerance mean overloading by 5% is legal?",
          answer:
            "No. The 5% weighbridge tolerance is strictly for weighing-scale calibration variance, not a license to load 5% extra cargo. Enforcement squads and plant gates can still reject or penalize vehicles exceeding RC GVW.",
        },
        {
          question: "What is the penalty for refusing a highway weighbridge check?",
          answer:
            "Under Section 194(2) of the Motor Vehicles Act (2019 amendment), refusing to stop and submit a vehicle for weighing carries a flat statutory fine of ₹40,000.",
        },
        {
          question: "How does pneumatic suspension affect MoRTH axle limits?",
          answer:
            "MoRTH S.O. 3467(E) grants an additional 1 MT allowance per eligible rear axle fitted with factory pneumatic suspension, provided the higher GVW is endorsed on the vehicle's Registration Certificate (RC).",
        },
      ]}
      relatedLinks={[
        { label: "India Axle Load Norms & GVW Deep Guide", to: "/blog/india-axle-load-gvw-limits-heavy-freight", kind: "Guide" },
        { label: "Steel Coil Flatbed Transport Guide", to: "/blog/steel-coil-transport-basics", kind: "Guide" },
        { label: "MoRTH ODC Permit & Trailer Matcher", to: paths.tools.odcPermitMatcher, kind: "Tool" },
        { label: "32ft Container Load & CFT Calculator", to: paths.tools.container32ftCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="hw-well flex flex-wrap gap-1.5 rounded-2xl p-1.5">
            {categoryButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                aria-pressed={category === btn.id}
                onClick={() => handleCategoryChange(btn.id)}
                className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                  category === btn.id
                    ? "hw-key-tone-amber text-white"
                    : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
          <ToolActionBar
            toolSlug="axle-load-gvw-calculator"
            summaryText={summaryText}
            onDownloadPdf={handleDownloadPdf}
            pdfLabel="Download RTO Report PDF"
            onReset={resetAll}
          />
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-bold text-slate-100">1. Vehicle &amp; Load Inputs</h2>
            <div className="hw-module space-y-4 rounded-2xl p-4 sm:p-5">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Vehicle / Axle Configuration
                </span>
                <select
                  className="flex h-10 w-full rounded-xl px-3 py-2 text-sm"
                  value={configId}
                  onChange={(e) => handleConfigChange(e.target.value)}
                >
                  {groupedConfigs.map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.items.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label} ({c.gvwMt} MT GVW)
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>

              {/* Plan vs Weighbridge Reverse-Check Toggle */}
              <div className="hw-well grid grid-cols-2 gap-1.5 rounded-2xl p-1.5">
                <button
                  type="button"
                  aria-pressed={mode === "plan"}
                  onClick={() => switchMode("plan")}
                  className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                    mode === "plan" ? "hw-key-tone-amber text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  Plan Load (Tare + Cargo)
                </button>
                <button
                  type="button"
                  aria-pressed={mode === "weighbridge"}
                  onClick={() => switchMode("weighbridge")}
                  className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                    mode === "weighbridge"
                      ? "hw-key-tone-amber text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Verify Weighbridge Slip
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-200">Weight Unit</span>
                <div className="hw-well inline-flex gap-1 rounded-xl p-1">
                  {(["MT", "kg"] as const).map((unit) => (
                    <button
                      key={unit}
                      type="button"
                      aria-pressed={massUnit === unit}
                      onClick={() => setMassUnit(unit)}
                      className={`min-h-[32px] rounded-lg px-3 py-1 text-[11px] font-bold transition-all ${
                        massUnit === unit ? "hw-key-tone-amber text-white" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {unit}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="axle-tare-input" className="mb-1.5 block text-xs font-semibold text-slate-200">
                    Unladen / Tare Weight ({massUnit})
                  </label>
                  <ToolNumberInput
                    id="axle-tare-input"
                    min={0}
                    integer={massUnit === "kg"}
                    className="tabular-nums"
                    value={massUnit === "kg" ? Math.round(tareMt * 1000) : tareMt}
                    onValueChange={(v) => setTareMt(massUnit === "kg" ? v / 1000 : v)}
                  />
                  <p className="mt-1 text-[11px] text-slate-300 tabular-nums">
                    Typical band: {result.config.tareBandLabel}
                  </p>
                </div>
                {mode === "plan" ? (
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                      Planned Cargo Weight ({massUnit})
                    </span>
                    <ToolNumberInput
                      min={0}
                      integer={massUnit === "kg"}
                      className="tabular-nums"
                      value={massUnit === "kg" ? Math.round(cargoMt * 1000) : cargoMt}
                      onValueChange={(v) => setCargoMt(massUnit === "kg" ? v / 1000 : v)}
                    />
                  </label>
                ) : (
                  <div>
                    <label htmlFor="axle-gross-input" className="mb-1.5 block text-xs font-semibold text-slate-200">
                      Weighbridge Gross Weight ({massUnit})
                    </label>
                    <ToolNumberInput
                      id="axle-gross-input"
                      min={0}
                      integer={massUnit === "kg"}
                      className="tabular-nums"
                      value={massUnit === "kg" ? Math.round(grossSlipMt * 1000) : grossSlipMt}
                      onValueChange={(v) => setGrossSlipMt(massUnit === "kg" ? v / 1000 : v)}
                    />
                    {grossBelowTare && (
                      <p className="mt-1 text-[11px] font-semibold text-rose-300">
                        Gross weighbridge weight cannot be less than Tare (
                        {massUnit === "kg" ? Math.round(tareMt * 1000).toLocaleString("en-IN") : tareMt} {massUnit}).
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className={`grid gap-3.5 ${selectedModelLabel ? "sm:grid-cols-2" : ""}`}>
                <div>
                  <label htmlFor="axle-rc-override" className="mb-1.5 block text-xs font-semibold text-slate-200">
                    Registered RC GVW Override ({massUnit}, optional)
                  </label>
                  <ToolNumberInput
                    id="axle-rc-override"
                    min={0}
                    integer={massUnit === "kg"}
                    className="tabular-nums"
                    placeholder={`Default: ${massUnit === "kg" ? Math.round(result.config.gvwMt * 1000).toLocaleString("en-IN") : result.config.gvwMt.toFixed(1)} ${massUnit}`}
                    value={
                      parsedRcOverrideMt
                        ? massUnit === "kg"
                          ? Math.round(parsedRcOverrideMt * 1000)
                          : parsedRcOverrideMt
                        : 0
                    }
                    onValueChange={(v) => {
                      if (v <= 0) {
                        setRcGvwOverride("");
                      } else {
                        const mt = massUnit === "kg" ? v / 1000 : v;
                        setRcGvwOverride(String(Number(mt.toFixed(3))));
                      }
                    }}
                  />
                  <p className="mt-1 text-[11px] text-slate-300 tabular-nums">
                    Leave 0 for default. Cap = MIN(RC GVW, MoRTH {result.morthCeilingMt.toFixed(1)} MT)
                  </p>
                  {result.rcCappedByMorth && (
                    <p className="mt-0.5 text-[11px] font-semibold text-amber-300">
                      RC entry capped at MoRTH ceiling ({result.morthCeilingMt.toFixed(1)} MT).
                    </p>
                  )}
                  {tareExceedsLegal && (
                    <p className="mt-0.5 text-[11px] font-semibold text-rose-300">
                      Tare weight ({tareMt.toFixed(1)} MT) equals or exceeds Legal GVW ({result.legalGvwMt.toFixed(1)} MT), leaving 0 MT payload.
                    </p>
                  )}
                </div>
                {selectedModelLabel && (
                  <div className="hw-meter-sky flex items-center rounded-xl px-3.5 py-2.5 text-xs text-slate-100">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-300">
                        Loaded Model Reference
                      </span>
                      <p className="font-semibold text-white">{selectedModelLabel}</p>
                    </div>
                  </div>
                )}
              </div>

              <label
                className={`hw-well flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-200 ${
                  result.config.pneumaticBonusMt === 0 ? "opacity-60" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={pneumatic}
                  disabled={result.config.pneumaticBonusMt === 0}
                  onChange={(e) => setPneumatic(e.target.checked)}
                  className="h-4 w-4 accent-slate-400"
                />
                {result.config.pneumaticBonusMt === 0
                  ? "Pneumatic bonus N/A (already at MoRTH ceiling or LCV/ICV class)"
                  : "Factory Pneumatic Suspension (+1 MT where RC-endorsed, up to 49T/55T)"}
              </label>

              <AxleSchematicSvg
                config={result.config}
                effectiveGvwMt={result.legalGvwMt}
                pneumatic={pneumatic}
                hasRcOverride={parsedRcOverrideMt !== undefined}
              />
            </div>
          </div>

          <div className="hw-well space-y-4 rounded-2xl p-4 sm:p-5 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-slate-100">2. Compliance Verdict</h2>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                  isOverloaded
                    ? "text-rose-300"
                    : isTolerance
                      ? "text-amber-300"
                      : "text-emerald-300"
                }`}
              >
                {isOverloaded || isTolerance ? (
                  <AlertTriangle size={14} />
                ) : (
                  <CheckCircle2 size={14} />
                )}
                {result.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="hw-meter-sky rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Legal MoRTH GVW Cap</p>
                <p className="mt-1 font-heading text-xl font-bold text-white tabular-nums">
                  {result.legalGvwMt.toFixed(1)} MT
                </p>
                <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
                  Net legal payload: {result.netLegalPayloadMt.toFixed(1)} MT
                </p>
              </div>
              <div className={`${isOverloaded ? "hw-meter-rose" : isTolerance ? "hw-meter-amber" : "hw-meter-emerald"} rounded-2xl p-4`}>
                <p className={`text-[11px] font-bold uppercase tracking-wider ${isOverloaded ? "text-rose-300" : isTolerance ? "text-amber-300" : "text-emerald-300"}`}>
                  Gross Loaded Weight
                </p>
                <p className="mt-1 font-heading text-xl font-bold text-white tabular-nums">
                  {result.grossLoadedMt.toFixed(1)} MT
                </p>
                <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
                  {result.excessMt > 0
                    ? `Excess: +${result.excessMt.toFixed(2)} MT`
                    : `Headroom: ${result.remainingHeadroomMt.toFixed(2)} MT left`}
                </p>
              </div>
            </div>

            {/* Visual GVW Utilization Bar */}
            <div className="hw-module rounded-2xl p-4 text-xs space-y-2">
              <div className="flex justify-between font-semibold text-slate-200 tabular-nums">
                <span>GVW Utilization vs Legal Cap</span>
                <span className={isOverloaded ? "text-rose-300" : isTolerance ? "text-amber-300" : "text-emerald-300"}>
                  {((result.grossLoadedMt / Math.max(1, result.legalGvwMt)) * 100).toFixed(1)}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="GVW utilization percentage"
                aria-valuenow={Math.round((result.grossLoadedMt / Math.max(1, result.legalGvwMt)) * 100)}
                aria-valuemin={0}
                aria-valuemax={125}
                className="hw-well h-3.5 w-full overflow-hidden rounded-full p-0.5"
              >
                <div
                  className={`h-full rounded-full transition-all ${
                    isOverloaded
                      ? "bg-rose-400/80"
                      : isTolerance
                        ? "bg-amber-400/75"
                        : "bg-emerald-400/70"
                  }`}
                  style={{ width: `${Math.min(100, utilizationPct)}%` }}
                />
              </div>
            </div>

            <div className="hw-module rounded-2xl p-4 text-xs space-y-2.5 tabular-nums">
              <div className="flex justify-between gap-2 border-b border-slate-700 pb-2">
                <span className="text-slate-200">5% Weighbridge Calibration Cap</span>
                <strong className="text-white">{result.toleranceCapMt.toFixed(2)} MT</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-200">
                  Sec 194(1) Base Statutory Fine{isTolerance ? " (if strictly enforced)" : ""}
                </span>
                <strong className="text-white">₹{result.baseFineInr.toLocaleString("en-IN")}</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-200">
                  Excess Tonnage Fine (₹2,000 × {result.excessTonnesBilled} MT){isTolerance ? " (strict)" : ""}
                </span>
                <strong className="text-white">₹{result.excessFineInr.toLocaleString("en-IN")}</strong>
              </div>
              <div className="hw-well flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm">
                <span className="font-semibold text-slate-100">Total Indicative Fine Exposure</span>
                <strong
                  className={
                    isOverloaded
                      ? "text-rose-300"
                      : isTolerance
                        ? "text-amber-300"
                        : "text-emerald-300"
                  }
                >
                  {result.status === "Legal"
                    ? "₹0 (Compliant)"
                    : isTolerance
                      ? `₹0 (within 5% tol.) / ₹${result.sec194FineInr.toLocaleString("en-IN")} strict`
                      : `₹${result.sec194FineInr.toLocaleString("en-IN")} + offloading`}
                </strong>
              </div>
            </div>

            {result.legalUpgrade && (
              <div className="hw-meter-amber rounded-2xl p-4 text-xs text-amber-100">
                <p className="font-bold uppercase tracking-wider text-amber-300">
                  Recommended Legal Truck Upgrade
                </p>
                <p className="mt-1 leading-relaxed">
                  Switch to a <strong className="text-white">{result.legalUpgrade.label}</strong> ({result.legalUpgrade.gvwMt} MT
                  GVW, ~{(result.legalUpgrade.gvwMt - result.legalUpgrade.typicalTareMt).toFixed(1)} MT net
                  payload) to carry <strong className="text-white">{effectiveCargoMt.toFixed(1)} MT</strong> legally with ₹0 overload
                  fine risk.
                </p>
              </div>
            )}

            {result.exceedsMaxSingleTruck && (
              <div className="hw-meter-rose rounded-2xl p-4 text-xs text-rose-100">
                <p className="font-bold uppercase tracking-wider text-rose-300">
                  Exceeds 55 MT Max Standard Trailer Limit
                </p>
                <p className="mt-1 leading-relaxed">
                  No standard Indian rigid truck or semi-trailer can legally carry{" "}
                  <strong className="text-white">{effectiveCargoMt.toFixed(1)} MT</strong> on a single vehicle.
                  Split divisible cargo across 2 vehicles, or if indivisible, plan a hydraulic modular trailer in the{" "}
                  <Link to={paths.tools.odcPermitMatcher} className="font-bold text-white underline">
                    MoRTH ODC Permit &amp; Trailer Matcher
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Filterable Indian Truck, Tractor & Trailer GVW Master Directory */}
        <TruckMasterBrowser
          onSelectTruck={handleSelectMasterTruck}
          actionLabel="Load in Calc"
        />
      </div>
    </ToolPageLayout>
  );
}
