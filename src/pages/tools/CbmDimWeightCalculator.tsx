import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Input } from "@/components/ui/input";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

type FreightMode = "air" | "courier" | "ocean_lcl" | "eu_road";

/** Length, width, and height are centimetres. Weight is kilograms. The unit toggle does not rewrite them. */
type CargoRow = {
  id: string;
  label: string;
  qty: number;
  length: number;
  width: number;
  height: number;
  weightPerUnit: number;
};

const MODE_OPTIONS: {
  id: FreightMode;
  label: string;
  rule: string;
}[] = [
  { id: "air", label: "Air Freight", rule: "÷ 6,000 cm³ / ÷ 166 in³" },
  { id: "courier", label: "Express Courier", rule: "÷ 5,000 cm³ / ÷ 139 in³" },
  { id: "ocean_lcl", label: "Ocean LCL (W/M)", rule: "1 CBM = 1,000 kg" },
  { id: "eu_road", label: "EU Road LTL", rule: "1 CBM = 333 kg" },
];

const CONTAINER_CAPS = [
  { name: "20ft Dry", cbm: 33.2 },
  { name: "40ft Dry", cbm: 67.7 },
  { name: "40ft High Cube", cbm: 76.3 },
] as const;

const CM_PER_IN = 2.54;
const KG_PER_LB = 0.45359237;
const CFT_PER_CBM = 35.3146667;
const AIR_CM3_PER_KG = 6000;
const COURIER_CM3_PER_KG = 5000;
const AIR_IN3_PER_LB = 166;
const COURIER_IN3_PER_LB = 139;
/** Mode-accurate non-stackable slot heights: 160 cm for Air passenger belly, 240 cm for Ocean LCL & EU Road LTL. */
const NON_STACK_HEIGHT_BY_MODE: Record<FreightMode, number | null> = {
  air: 160,
  courier: null,
  ocean_lcl: 240,
  eu_road: 240,
};

const INITIAL_ROWS_METRIC: CargoRow[] = [
  { id: "1", label: "Master Carton", qty: 40, length: 60, width: 40, height: 40, weightPerUnit: 16 },
  { id: "2", label: "EUR Pallet", qty: 2, length: 120, width: 80, height: 110, weightPerUnit: 420 },
];

type CbmStoredState = {
  unitSystem: GlobalUnitSystem;
  mode: FreightMode;
  stackable: boolean;
  rows: CargoRow[];
};

const INITIAL_CBM_STATE: CbmStoredState = {
  unitSystem: "metric",
  mode: "air",
  stackable: true,
  rows: INITIAL_ROWS_METRIC,
};

const round2 = (n: number) => Math.round(n * 100) / 100;
const round3 = (n: number) => Math.round(n * 1000) / 1000;

function cmToDisplay(cm: number, unit: GlobalUnitSystem): number {
  return unit === "metric" ? cm : cm / CM_PER_IN;
}

function displayToCm(value: number, unit: GlobalUnitSystem): number {
  return unit === "metric" ? value : value * CM_PER_IN;
}

function kgToDisplay(kg: number, unit: GlobalUnitSystem): number {
  return unit === "metric" ? kg : kg / KG_PER_LB;
}

function displayToKg(value: number, unit: GlobalUnitSystem): number {
  return unit === "metric" ? value : value * KG_PER_LB;
}

const CbmDimWeightCalculator = () => {
  const [stored, setStored, clearStored] = useToolStorage<CbmStoredState>(
    "zaftys_tool_global_cbm_v2",
    INITIAL_CBM_STATE,
  );

  const { unitSystem, mode, stackable, rows } = stored;
  const setMode = (next: FreightMode) => setStored((s) => ({ ...s, mode: next }));
  const setStackable = (next: boolean) => setStored((s) => ({ ...s, stackable: next }));

  const handleUnitChange = (next: GlobalUnitSystem) => {
    if (next === unitSystem) return;
    setStored((s) => ({ ...s, unitSystem: next }));
  };

  const addRow = () => {
    const id = String(Date.now());
    setStored((s) => ({
      ...s,
      rows: [
        ...s.rows,
        s.unitSystem === "metric"
          ? { id, label: `Item ${s.rows.length + 1}`, qty: 10, length: 50, width: 40, height: 35, weightPerUnit: 12 }
          : {
              id,
              label: `Item ${s.rows.length + 1}`,
              qty: 10,
              length: 20 * CM_PER_IN,
              width: 16 * CM_PER_IN,
              height: 14 * CM_PER_IN,
              weightPerUnit: 26 * KG_PER_LB,
            },
      ],
    }));
  };

  const updateRow = (id: string, patch: Partial<CargoRow>) => {
    setStored((s) => ({
      ...s,
      rows: s.rows.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
  };

  const removeRow = (id: string) => {
    setStored((s) => ({
      ...s,
      rows: s.rows.length > 1 ? s.rows.filter((r) => r.id !== id) : s.rows,
    }));
  };

  const handleReset = () => {
    clearStored();
  };

  const calc = useMemo(() => {
    let totalPieces = 0;
    let physicalCm3 = 0;
    let chargeCm3 = 0;
    let cubicIn = 0;
    let totalActualKg = 0;
    let slotHeightApplied = false;

    const modeSlotHeightCm = NON_STACK_HEIGHT_BY_MODE[mode];

    for (const r of rows) {
      const qty = Math.max(0, Number(r.qty) || 0);
      const lCm = Math.max(0, Number(r.length) || 0);
      const wCm = Math.max(0, Number(r.width) || 0);
      const hCm = Math.max(0, Number(r.height) || 0);
      const wtKg = Math.max(0, Number(r.weightPerUnit) || 0);
      const applyNonStackHeight = !stackable && hCm > 0 && modeSlotHeightCm !== null;
      const hChargeCm = applyNonStackHeight ? Math.max(hCm, modeSlotHeightCm) : hCm;
      if (hChargeCm !== hCm) slotHeightApplied = true;

      physicalCm3 += lCm * wCm * hCm * qty;
      chargeCm3 += lCm * wCm * hChargeCm * qty;
      cubicIn += (lCm / CM_PER_IN) * (wCm / CM_PER_IN) * (hChargeCm / CM_PER_IN) * qty;
      totalPieces += qty;
      totalActualKg += wtKg * qty;
    }

    const physicalCbm = physicalCm3 / 1_000_000;
    const totalCbm = chargeCm3 / 1_000_000;
    const totalCft = totalCbm * CFT_PER_CBM;
    const totalActualLbs = totalActualKg / KG_PER_LB;
    const imperialDim = unitSystem === "imperial" && (mode === "air" || mode === "courier");

    let volumetricKg: number;
    let volumetricLbs: number;
    if (imperialDim) {
      const divisor = mode === "air" ? AIR_IN3_PER_LB : COURIER_IN3_PER_LB;
      volumetricLbs = cubicIn / divisor;
      volumetricKg = volumetricLbs * KG_PER_LB;
    } else if (mode === "air") {
      volumetricKg = chargeCm3 / AIR_CM3_PER_KG;
      volumetricLbs = volumetricKg / KG_PER_LB;
    } else if (mode === "courier") {
      volumetricKg = chargeCm3 / COURIER_CM3_PER_KG;
      volumetricLbs = volumetricKg / KG_PER_LB;
    } else if (mode === "ocean_lcl") {
      volumetricKg = totalCbm * 1000;
      volumetricLbs = volumetricKg / KG_PER_LB;
    } else {
      volumetricKg = totalCbm * 333;
      volumetricLbs = volumetricKg / KG_PER_LB;
    }

    const billedOnVolume = imperialDim ? volumetricLbs > totalActualLbs : volumetricKg > totalActualKg;
    const chargeableKg = billedOnVolume ? volumetricKg : totalActualKg;
    const chargeableLbs = billedOnVolume ? volumetricLbs : totalActualLbs;
    const billedBy = billedOnVolume ? "Volumetric / DIM Weight" : "Actual Gross Weight";
    const diffKg = Math.abs(volumetricKg - totalActualKg);
    const lclRevenueTons = Math.max(totalCbm, totalActualKg / 1000);

    return {
      totalPieces,
      totalCbm,
      physicalCbm,
      slotHeightApplied,
      modeSlotHeightCm,
      totalCft,
      totalActualKg,
      totalActualLbs,
      volumetricKg,
      volumetricLbs,
      chargeableKg,
      chargeableLbs,
      billedBy,
      billedOnVolume,
      diffKg,
      lclRevenueTons,
    };
  }, [rows, unitSystem, mode, stackable]);

  const activeModeMeta = MODE_OPTIONS.find((m) => m.id === mode) ?? MODE_OPTIONS[0];
  const lenUnit = unitSystem === "metric" ? "cm" : "in";
  const wtUnit = unitSystem === "metric" ? "kg" : "lbs";

  const summaryText = [
    `ZAFTYS CBM & Chargeable Weight Summary (${activeModeMeta.label})`,
    `Packages: ${calc.totalPieces} | Stackable: ${stackable ? "Yes" : "No"}`,
    `Volume: ${round3(calc.totalCbm)} CBM (${round2(calc.totalCft)} cu ft)`,
    calc.slotHeightApplied && calc.modeSlotHeightCm
      ? `Physical Volume: ${round3(calc.physicalCbm)} CBM (${calc.modeSlotHeightCm} cm non-stackable slot height applied)`
      : "",
    `Actual Weight: ${round2(calc.totalActualKg)} kg (${round2(calc.totalActualLbs)} lbs)`,
    `Volumetric Weight: ${round2(calc.volumetricKg)} kg (${round2(calc.volumetricLbs)} lbs)`,
    `Chargeable Weight: ${round2(calc.chargeableKg)} kg (${round2(calc.chargeableLbs)} lbs)`,
    `Ocean LCL W/M: ${round3(calc.lclRevenueTons)} Revenue Tons`,
    `Billed By: ${calc.billedBy}`,
  ]
    .filter(Boolean)
    .join("\n");

  const handleDownloadPdf = async () => {
    const shipmentRows: [string, string][] = [
      ["Total Packages", String(calc.totalPieces)],
      ["Total Volume", `${round3(calc.totalCbm)} CBM / ${round2(calc.totalCft)} cu ft`],
    ];
    if (calc.slotHeightApplied) {
      shipmentRows.push(["Physical Volume", `${round3(calc.physicalCbm)} CBM`]);
    }
    shipmentRows.push(
      ["Actual Gross Weight", `${round2(calc.totalActualKg)} kg / ${round2(calc.totalActualLbs)} lbs`],
      ["Volumetric / DIM Weight", `${round2(calc.volumetricKg)} kg / ${round2(calc.volumetricLbs)} lbs`],
      ["Chargeable Weight", `${round2(calc.chargeableKg)} kg / ${round2(calc.chargeableLbs)} lbs`],
      ["Ocean LCL Revenue Tons (W/M)", `${round3(calc.lclRevenueTons)} W/M`],
      ["Billing Basis", calc.billedBy],
      [
        "Stackable Cargo",
        stackable
          ? "Yes"
          : calc.slotHeightApplied && calc.modeSlotHeightCm
            ? `No - ${calc.modeSlotHeightCm} cm slot height applied`
            : "No (no height inflation applied for this mode/height)",
      ],
    );

    await downloadToolSummaryPdf({
      filename: "zaftys-cbm-dim-weight-summary.pdf",
      title: "Universal CBM & Chargeable Weight Calculation",
      subtitle: `${activeModeMeta.label} (${activeModeMeta.rule}) · ${stackable ? "Stackable" : "Non-Stackable"}`,
      badge: "ZAFTYS Global Tools",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      sections: [
        {
          heading: "Shipment Totals",
          rows: shipmentRows,
        },
        {
          heading: "Cargo Line Items",
          rows: rows.map((r) => [
            `${r.label} (×${r.qty})`,
            `${round2(cmToDisplay(r.length, unitSystem))}×${round2(cmToDisplay(r.width, unitSystem))}×${round2(cmToDisplay(r.height, unitSystem))} ${lenUnit} · ${round2(kgToDisplay(r.weightPerUnit, unitSystem))} ${wtUnit}/unit`,
          ]),
        },
      ],
      notes: [
        "Air Freight uses cm3 / 6,000 in metric and cubic inches / 166 in imperial. Express Courier uses cm3 / 5,000 and cubic inches / 139. Ocean LCL W/M uses 1 CBM = 1,000 kg.",
        "Always confirm carrier-specific rounding rules (next 0.5 kg / 1 lb) before booking.",
        ...(calc.slotHeightApplied && calc.modeSlotHeightCm
          ? [`Non-stackable volume uses a ${calc.modeSlotHeightCm} cm chargeable slot height for ${activeModeMeta.label} when pieces are shorter.`]
          : []),
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="cbm-dim-weight-calculator"
      name="CBM & DIM Weight Calculator"
      seoTitle="Free CBM, Chargeable & DIM Weight Calculator | ZAFTYS"
      seoDescription="Calculate cubic meters (CBM), cubic feet (CFT), Air & Courier dimensional weight, Ocean LCL W/M revenue tons, and 20ft/40ft container fill %."
      h1="Universal CBM, Chargeable & DIM Weight Calculator"
      subtitle="Calculate exact shipment volume (CBM & CFT), Air/Courier dimensional weight, and Ocean LCL W/M revenue tons across mixed carton and pallet sizes."
      unitSystem={unitSystem}
      onUnitSystemChange={handleUnitChange}
      guideSections={[
        {
          heading: "How CBM and Chargeable Weight Are Calculated",
          paragraphs: [
            "Cubic Meters (CBM) measures shipment volume by multiplying Length × Width × Height in centimeters and dividing by 1,000,000 (or dividing cubic inches by 1,728 for cubic feet and dividing by 35.3147 for CBM).",
            "Carriers charge by whichever is higher between Actual Gross Weight and Volumetric (DIM) Weight. Standard IATA Air Freight divides cm³ by 6,000 (166 in³), Express Couriers like DHL/FedEx/UPS divide by 5,000 (139 in³), and Ocean LCL bills 1 CBM = 1,000 kg (1 Revenue Ton).",
          ],
        },
        {
          heading: "How to Reduce Dimensional Weight Surcharges",
          paragraphs: [
            "If your shipment is billed on Volumetric Weight, reducing empty carton headspace by even 3 - 5 cm per box can drop chargeable weight dramatically across 50+ cartons.",
            "For shipments exceeding 12 - 15 CBM, compare Ocean LCL against a full 20ft container (33.2 CBM) - FCL frequently becomes cheaper than LCL once destination CFS fees are included.",
          ],
        },
      ]}
      faqs={[
        {
          question: "What is the difference between Air ÷6000 and Courier ÷5000?",
          answer:
            "Standard airline air cargo (MAWB/HAWB) uses a 1:6000 volumetric ratio (1 CBM = 166.67 kg). Express integrators like DHL, FedEx, and UPS use a denser 1:5000 ratio (1 CBM = 200 kg), resulting in higher chargeable weight for bulky parcels.",
        },
        {
          question: "How does Ocean LCL W/M (Weight or Measure) work?",
          answer:
            "Ocean LCL consolidators compare total CBM against total metric tons (weight in kg ÷ 1,000) and bill on whichever number is higher, known as Revenue Tons (W/M).",
        },
        {
          question: "Does non-stackable cargo change CBM?",
          answer:
            "Measured piece size stays on the line. With Stackable Cargo off, a piece taller than zero and shorter than 240 cm is billed at a 240 cm slot height, because nothing can sit on top. Pieces already at or above 240 cm keep their measured height, and a blank or zero height is left at zero.",
        },
      ]}
      relatedLinks={[
        { label: "Container & Pallet Load Tool", to: paths.globalToolsMap.containerPalletLoadCalculator, kind: "Tool" },
        { label: "LCL vs FCL Landed Cost", to: paths.globalToolsMap.landedCostLclFclCalculator, kind: "Tool" },
        { label: "Packing List Generator", to: paths.globalToolsMap.packingListGenerator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        {/* Mode Selector */}
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {MODE_OPTIONS.map((opt) => {
            const active = mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(opt.id)}
                className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  active
                    ? "border-sky-400 bg-sky-500/20 text-white shadow-sm"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10"
                }`}
              >
                <div className="text-xs font-bold">{opt.label}</div>
                <div className="mt-0.5 text-[11px] text-slate-300/80">{opt.rule}</div>
              </button>
            );
          })}
        </div>

        {/* Cargo Line Items */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Cargo Dimensions ({unitSystem === "metric" ? "cm & kg" : "in & lbs"})
            </h2>
            <div className="flex items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={stackable}
                  onChange={(e) => setStackable(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-white/30 bg-white/10"
                />
                Stackable Cargo
              </label>
              <button
                type="button"
                onClick={addRow}
                className="inline-flex items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-500/20 px-2.5 py-1 text-xs font-semibold text-sky-200 hover:bg-sky-500/30"
              >
                <Plus size={13} /> Add Row
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {rows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-white/5 p-3 sm:grid-cols-12"
              >
                <label className="block col-span-2 sm:col-span-3">
                  <span className="mb-1 block text-[10px] uppercase tracking-wider text-slate-400">
                    Label
                  </span>
                  <Input
                    value={row.label}
                    onChange={(e) => updateRow(row.id, { label: e.target.value })}
                    className="h-8 border-white/15 bg-slate-900/70 text-xs text-white"
                  />
                </label>
                <label className="block sm:col-span-1">
                  <span className="mb-1 block text-[10px] uppercase tracking-wider text-slate-400">
                    Qty
                  </span>
                  <ToolNumberInput
                    min={1}
                    integer
                    emptyFallback={1}
                    value={row.qty}
                    onValueChange={(v) => updateRow(row.id, { qty: v })}
                    className="h-8 border-white/15 bg-slate-900/70 text-xs text-white"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-[10px] uppercase tracking-wider text-slate-400">
                    L ({lenUnit})
                  </span>
                  <ToolNumberInput
                    min={0}
                    value={round2(cmToDisplay(row.length, unitSystem))}
                    onValueChange={(v) => updateRow(row.id, { length: displayToCm(v, unitSystem) })}
                    className="h-8 border-white/15 bg-slate-900/70 text-xs text-white"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-[10px] uppercase tracking-wider text-slate-400">
                    W ({lenUnit})
                  </span>
                  <ToolNumberInput
                    min={0}
                    value={round2(cmToDisplay(row.width, unitSystem))}
                    onValueChange={(v) => updateRow(row.id, { width: displayToCm(v, unitSystem) })}
                    className="h-8 border-white/15 bg-slate-900/70 text-xs text-white"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-[10px] uppercase tracking-wider text-slate-400">
                    H ({lenUnit})
                  </span>
                  <ToolNumberInput
                    min={0}
                    value={round2(cmToDisplay(row.height, unitSystem))}
                    onValueChange={(v) => updateRow(row.id, { height: displayToCm(v, unitSystem) })}
                    className="h-8 border-white/15 bg-slate-900/70 text-xs text-white"
                  />
                </label>
                <div className="flex items-end gap-1.5 sm:col-span-2">
                  <label className="block flex-1">
                    <span className="mb-1 block text-[10px] uppercase tracking-wider text-slate-400">
                      Wt ({wtUnit})
                    </span>
                    <ToolNumberInput
                      min={0}
                      value={round2(kgToDisplay(row.weightPerUnit, unitSystem))}
                      onValueChange={(v) =>
                        updateRow(row.id, { weightPerUnit: displayToKg(v, unitSystem) })
                      }
                      className="h-8 border-white/15 bg-slate-900/70 text-xs text-white"
                    />
                  </label>
                  <button
                    type="button"
                    aria-label="Remove row"
                    disabled={rows.length <= 1}
                    onClick={() => removeRow(row.id)}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-400 hover:border-red-400/40 hover:text-red-300 disabled:opacity-40"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Results Panel */}
        <div className="rounded-xl border border-sky-400/30 bg-slate-950/75 p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Calculated Results · {activeModeMeta.label}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                calc.billedOnVolume
                  ? "bg-amber-500/20 text-amber-200"
                  : "bg-emerald-500/20 text-emerald-200"
              }`}
            >
              Billed by {calc.billedBy} (+{round2(calc.diffKg)} kg)
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Total Volume</div>
              <div className="mt-1 text-xl font-bold text-white">{round3(calc.totalCbm)} CBM</div>
              <div className="text-xs text-slate-400">{round2(calc.totalCft)} cu ft</div>
              {calc.slotHeightApplied ? (
                <div className="text-[10px] text-amber-200/90">Physical {round3(calc.physicalCbm)} CBM</div>
              ) : null}
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Actual Gross Weight</div>
              <div className="mt-1 text-xl font-bold text-white">{round2(calc.totalActualKg)} kg</div>
              <div className="text-xs text-slate-400">{round2(calc.totalActualLbs)} lbs</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Volumetric / DIM Weight</div>
              <div className="mt-1 text-xl font-bold text-white">{round2(calc.volumetricKg)} kg</div>
              <div className="text-xs text-slate-400">{round2(calc.volumetricLbs)} lbs</div>
            </div>
            <div className="rounded-lg border border-sky-400/40 bg-sky-500/15 p-3">
              <div className="text-[11px] font-semibold text-sky-200">
                {mode === "ocean_lcl" ? "Ocean LCL Revenue Tons" : "Chargeable Weight"}
              </div>
              <div className="mt-1 text-xl font-bold text-white">
                {mode === "ocean_lcl"
                  ? `${round3(calc.lclRevenueTons)} W/M`
                  : `${round2(calc.chargeableKg)} kg`}
              </div>
              <div className="text-xs text-sky-200/80">
                {mode === "ocean_lcl"
                  ? `${round2(calc.chargeableKg)} kg equiv.`
                  : `${round2(calc.chargeableLbs)} lbs`}
              </div>
            </div>
          </div>

          {calc.slotHeightApplied && calc.modeSlotHeightCm ? (
            <p className="mt-3 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              Non-stackable ({activeModeMeta.label}): pieces shorter than {calc.modeSlotHeightCm} cm ({round2(calc.modeSlotHeightCm / CM_PER_IN)} in) are billed at that full slot height. A blank or zero height is not inflated.
            </p>
          ) : null}

          {/* Container Fill Preview */}
          <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Ocean Container Volume Fill Preview
            </div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {CONTAINER_CAPS.map((c) => {
                const fillPct = (calc.totalCbm / c.cbm) * 100;
                const overfill = fillPct > 100;
                return (
                  <div
                    key={c.name}
                    className={`rounded-lg border p-2.5 ${
                      overfill ? "border-amber-400/50 bg-amber-500/10" : "border-white/10 bg-white/5"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-200">{c.name}</span>
                      <span className={overfill ? "font-semibold text-amber-200" : "text-sky-300"}>
                        {round2(fillPct)}%{overfill ? " overflow" : ""}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={`${c.name} container volume fill`}
                      aria-valuenow={Math.round(Math.min(100, Math.max(0, fillPct)))}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                    >
                      <div
                        className={`h-full rounded-full transition-all ${overfill ? "bg-amber-400" : "bg-sky-400"}`}
                        style={{ width: `${overfill ? 100 : Math.max(0, fillPct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <ToolActionBar
          toolSlug="cbm-dim-weight-calculator"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onReset={handleReset}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
          <span>Shipping more than 12 CBM? Compare LCL vs 20ft FCL landed cost.</span>
          <Link
            to={`${paths.globalToolsMap.landedCostLclFclCalculator}?cbm=${round3(calc.totalCbm)}&weightKg=${Math.round(calc.totalActualKg)}`}
            className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:underline"
          >
            Compare LCL vs 20ft FCL <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </GlobalToolShell>
  );
};

export default CbmDimWeightCalculator;
