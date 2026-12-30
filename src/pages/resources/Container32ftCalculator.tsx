import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Input } from "@/components/ui/input";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import {
  calculateMultiSkuLoad,
  indianContainerTrucks,
  type CargoSkuItem,
  type UnitLength,
} from "@/lib/tools/calculators";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

const cargoPresets: {
  label: string;
  item: Omit<CargoSkuItem, "id">;
}[] = [
  {
    label: "FMCG Carton (60×40×40 cm)",
    item: {
      name: "FMCG Carton",
      length: 60,
      width: 40,
      height: 40,
      unit: "cm",
      qty: 450,
      weightKgPerUnit: 18,
      stackable: true,
      maxLayers: 5,
    },
  },
  {
    label: "Standard Pallet (1200×1000×1200 mm)",
    item: {
      name: "Indian Standard Pallet",
      length: 1200,
      width: 1000,
      height: 1200,
      unit: "mm",
      qty: 16,
      weightKgPerUnit: 650,
      stackable: false,
      maxLayers: 1,
    },
  },
  {
    label: "Euro Pallet (1200×800×1100 mm)",
    item: {
      name: "Euro Pallet",
      length: 1200,
      width: 800,
      height: 1100,
      unit: "mm",
      qty: 20,
      weightKgPerUnit: 550,
      stackable: true,
      maxLayers: 2,
    },
  },
  {
    label: "200L Steel Drum (58×58×90 cm)",
    item: {
      name: "200L Steel Drum",
      length: 58,
      width: 58,
      height: 90,
      unit: "cm",
      qty: 60,
      weightKgPerUnit: 215,
      stackable: true,
      maxLayers: 2,
    },
  },
  {
    label: "IBC Tank (120×100×116 cm)",
    item: {
      name: "1000L IBC Tank",
      length: 120,
      width: 100,
      height: 116,
      unit: "cm",
      qty: 14,
      weightKgPerUnit: 1050,
      stackable: false,
      maxLayers: 1,
    },
  },
];

const defaultItems: CargoSkuItem[] = [
  { id: "sku-1", ...cargoPresets[0].item },
];

type Container32State = {
  items: CargoSkuItem[];
  efficiency: number;
  targetTruckId: string;
};

export default function Container32ftCalculator() {
  const [state, setState] = useToolStorage<Container32State>(
    "zaftys_tool_container32_v1",
    { items: defaultItems, efficiency: 85, targetTruckId: "32ft-sxl" },
  );
  const { items, efficiency, targetTruckId } = state;
  const setItems = (v: CargoSkuItem[] | ((prev: CargoSkuItem[]) => CargoSkuItem[])) =>
    setState((p) => ({ ...p, items: typeof v === "function" ? v(p.items) : v }));
  const setEfficiency = (v: number) => setState((p) => ({ ...p, efficiency: v }));
  const setTargetTruckId = (v: string) => setState((p) => ({ ...p, targetTruckId: v }));
  const activePresetIdx = useMemo(() => {
    if (items.length !== 1) return null;
    const it = items[0];
    const idx = cargoPresets.findIndex(
      (p) =>
        p.item.name === it.name &&
        p.item.length === it.length &&
        p.item.width === it.width &&
        p.item.height === it.height &&
        p.item.unit === it.unit &&
        p.item.qty === it.qty &&
        p.item.weightKgPerUnit === it.weightKgPerUnit &&
        p.item.stackable === it.stackable &&
        p.item.maxLayers === it.maxLayers,
    );
    return idx >= 0 ? idx : null;
  }, [items]);

  const result = useMemo(
    () =>
      calculateMultiSkuLoad({
        items,
        packingEfficiencyPct: efficiency,
        targetTruckId,
      }),
    [items, efficiency, targetTruckId],
  );

  const updateItem = <K extends keyof CargoSkuItem>(
    id: string,
    key: K,
    value: CargoSkuItem[K],
  ) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, [key]: value } : it)));
  };

  const addItem = () => {
    if (items.length >= 6) return;
    setItems((prev) => [
      ...prev,
      {
        id: `sku-${Date.now()}`,
        name: `Cargo SKU ${prev.length + 1}`,
        length: 50,
        width: 40,
        height: 35,
        unit: "cm",
        qty: 50,
        weightKgPerUnit: 15,
        stackable: true,
        maxLayers: 4,
      },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const applyPreset = (presetIndex: number) => {
    const p = cargoPresets[presetIndex];
    if (!p) return;
    setItems([{ id: `sku-${Date.now()}`, ...p.item }]);
  };

  const resetAll = () => {
    setItems(defaultItems);
    setEfficiency(85);
    setTargetTruckId("32ft-sxl");
  };

  const floorSummaryDetail =
    result.maxFloorStacks !== null
      ? `${result.usedFloorStacks} of ${result.maxFloorStacks} floor stacks · ${result.truckFloorSqFt.toFixed(0)} / ${result.grossDeckSqFt.toFixed(0)} sq ft deck`
      : `${result.truckFloorSqFt.toFixed(0)} / ${result.grossDeckSqFt.toFixed(0)} sq ft gross deck`;

  const summaryText = [
    `32ft Container & Truck Load Estimate (ZAFTYS)`,
    `Total Cargo: ${result.totalUnits} units | ${result.totalCft.toFixed(0)} CFT (${result.totalCbm.toFixed(1)} CBM) | ${result.totalWeightMt.toFixed(2)} MT`,
    `Density: ${result.densityKgPerCft.toFixed(1)} kg/CFT | Floor (${result.targetRow.floorFillPct.toFixed(1)}%): ${floorSummaryDetail}`,
    `Target (${result.targetRow.truck.label}): Volume ${result.targetRow.volumeFillPct.toFixed(0)}% | Weight ${result.targetRow.weightFillPct.toFixed(0)}% (${result.limitType})`,
    `Recommended: ${result.recommendedRow.trucksNeeded > 1 ? `${result.recommendedRow.trucksNeeded} × ` : ""}${result.recommendedRow.truck.label}`,
    `Calculate free: https://zaftys.com${paths.tools.container32ftCalculator}`,
  ].join("\n");

  const freightHandoffUrl = `${paths.tools.freightRateCalculator}?truck=${encodeURIComponent(
    result.recommendedRow.truck.freightPresetId,
  )}&payload=${encodeURIComponent(Math.max(1, Number(result.totalWeightMt.toFixed(1))))}`;

  const handleDownloadPdf = () =>
    downloadToolSummaryPdf({
      filename: `ZAFTYS-Load-Plan-${result.recommendedRow.truck.id}.pdf`,
      title: "32ft Container & Truck Load Plan",
      subtitle: `${result.totalUnits} units · ${result.totalCft.toFixed(0)} CFT (${result.totalCbm.toFixed(1)} CBM) · ${result.totalWeightMt.toFixed(2)} MT`,
      badge: result.limitType,
      sections: [
        {
          heading: "Cargo Summary",
          rows: [
            ["Total Units", `${result.totalUnits} units across ${items.length} SKU(s)`],
            ["Total Volume", `${result.totalCft.toFixed(0)} CFT (${result.totalCbm.toFixed(2)} CBM)`],
            ["Total Weight", `${result.totalWeightMt.toFixed(2)} MT (${result.totalWeightKg.toLocaleString("en-IN")} kg)`],
            ["Cargo Density", `${result.densityKgPerCft.toFixed(2)} kg / CFT`],
            [
              "Deck Floor Fill (2D Grid)",
              `${result.targetRow.floorFillPct.toFixed(1)}% (${floorSummaryDetail})`,
            ],
            ["Packing Efficiency", `${Math.min(100, Math.max(50, efficiency))}%`],
          ],
        },
        {
          heading: "Cargo SKU Breakdown",
          rows: items.map((it, idx) => [
            `${idx + 1}. ${it.name || `SKU ${idx + 1}`} (×${it.qty})`,
            `${it.length}×${it.width}×${it.height} ${it.unit} · ${it.weightKgPerUnit} kg/unit · ${it.stackable ? `Stack max ${it.maxLayers}` : "Non-stackable"}`,
          ]),
        },
        {
          heading: "Target & Recommended Chassis",
          rows: [
            ["Target Truck", result.targetRow.truck.label],
            [
              "Target Utilization",
              `Volume ${result.targetRow.volumeFillPct.toFixed(0)}% · Floor ${result.targetRow.floorFillPct.toFixed(0)}% · Weight ${result.targetRow.weightFillPct.toFixed(0)}% (${result.targetRow.verdict})`,
            ],
            [
              "Recommended Truck",
              `${result.recommendedRow.trucksNeeded > 1 ? `${result.recommendedRow.trucksNeeded} × ` : ""}${result.recommendedRow.truck.label}`,
            ],
          ],
        },
      ],
      notes: [
        "32ft container nominal external size is 32 × 8 × 8 ft (2,048 CFT); internal clear width is typically ~7.6 ft (~2.32 m) and door height ~7.5 ft. Check 2-wide 1200 mm pallet orientation before dispatch.",
        "Always verify RC book GVW minus tare weight before loading dense 32ft MXL cargo.",
      ],
    });

  return (
    <ToolPageLayout
      slug="32ft-container-load-calculator"
      name="32ft Container & Truck Load Calculator"
      seoTitle="32 Feet Container Load Calculator (SXL, MXL, CBM) | ZAFTYS"
      seoDescription="Free 32ft container CFT, CBM & tonnage calculator: compare SXL (7-9T), MXL (14-18T) & 32ft High Cube pallet fit before booking your FTL truck."
      h1="32ft Container & Truck Load Calculator (SXL vs MXL)"
      subtitle="Add one or multiple carton/pallet SKUs, set stackability limits, and instantly check CFT, CBM, floor footprint, cube-out vs. weigh-out risk, and the best-fit Indian truck from 14ft to 32ft High Cube."
      conversionText="Need 32ft SXL or MXL capacity on industrial corridors? Book through ZAFTYS Fleet Desk or post your load free on TranZfort (₹0)."
      conversionCtaLabel="Post Load Free on TranZfort"
      conversionCtaTo={paths.network.tranzfort}
      guideSections={[
        {
          heading: "32ft SXL vs. 32ft MXL vs. High Cube: How to Choose",
          paragraphs: [
            "Both 32ft SXL (Single Axle) and 32ft MXL (Multi-Axle) closed container trucks share roughly the same internal box size, 32 × 8 × 8 ft (~2,048 gross CFT or ~58 CBM, 256 sq ft floor area). The real difference is legal payload after tare weight: a 32ft SXL typically carries 7 to 9 metric tonnes (ideal for volumetric FMCG, appliances, packaging, and e-commerce cartons), while a 32ft MXL carries 14 to 18 metric tonnes for dense auto parts, drums, and industrial pallets.",
            "Non-stackable pallets or IBC tanks often hit the 256 sq ft floor limit long before the 2,048 CFT air volume fills up. Toggling 'Non-Stackable' in this calculator switches the space check to deck floor area so you never under-book trucks for palletized dispatches.",
          ],
        },
        {
          heading: "CFT & CBM Conversion Formula (Worked Example)",
          paragraphs: [
            "For a carton measuring 60 × 40 × 40 cm, convert each side to feet (÷ 30.48): 1.97 × 1.31 × 1.31 = 3.39 CFT per carton. Across 450 cartons, gross cargo volume is 1,526 CFT (43.2 CBM, using 1 CBM = 35.3147 CFT). At 18 kg per carton, total cargo weight is 8,100 kg (8.1 MT), giving a density of ~5.3 kg/CFT.",
            "Applying an 85% real-world packing efficiency on a 32ft SXL (~1,741 usable CFT, ~8.5 MT payload), volume fill is ~88% and weight fill is ~95%, a near-ideal fit for a 32ft SXL without paying extra for an MXL.",
          ],
        },
      ]}
      faqs={[
        {
          question: "What is the exact CFT and CBM capacity of a 32 feet container truck?",
          answer:
            "A standard 32 × 8 × 8 ft container truck offers 2,048 gross CFT (~58 CBM) and 256 sq ft floor area. After accounting for pallet gaps and door clearance (typically 80–88% packing efficiency), usable cargo volume is around 1,640 to 1,800 CFT.",
        },
        {
          question: "How many Indian standard pallets (1200×1000 mm) fit in a 32ft container?",
          answer:
            "On a 32 × 8 ft deck (approx. 9.75 × 2.44 m), you can typically load 16 to 18 non-stackable 1200×1000 mm pallets on the floor (2 wide × 8–9 deep), or up to 32–36 pallets if cargo weight and height allow double-stacking.",
        },
        {
          question: "What is the payload difference between 32ft SXL and 32ft MXL?",
          answer:
            "A 32ft SXL (single rear axle) typically carries 7–9 MT depending on OEM GVW and body tare, whereas a 32ft MXL (multi-axle rear) carries 14–18 MT. Always confirm against the specific vehicle's RC book GVW minus actual tare weight.",
        },
        {
          question: "When should I book a 32ft High Cube (HQ) container?",
          answer:
            "Choose a 32ft High Cube (9.5–10 ft internal height, ~2,432 gross CFT) for very light, bulky cargo (<4 kg/CFT) where standard 8 ft height cubes out early, ensuring route clearances and CMVR 4.52 m closed-body height rules are met.",
        },
        {
          question: "What happens if my shipment exceeds one 32ft MXL?",
          answer:
            "The calculator automatically flags Multi-Truck overflow and shows the exact number of trucks required for each chassis class so you can compare splitting across two smaller trucks vs. booking a 32ft MXL + 19ft combination.",
        },
      ]}
      relatedLinks={[
        { label: "32ft Container SXL vs MXL Deep Guide", to: "/blog/32-feet-container-truck-dimensions-payload-sxl-mxl-guide", kind: "Guide" },
        { label: "Axle Load & MoRTH GVW Calculator", to: paths.tools.axleLoadCalculator, kind: "Tool" },
        { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6">
        {/* Quick Presets + Action Bar */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="hw-well flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5">
            <span className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-300">
              Presets:
            </span>
            {cargoPresets.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                aria-pressed={activePresetIdx === idx}
                onClick={() => applyPreset(idx)}
                className={`min-h-[34px] rounded-xl px-2.5 py-1 text-[11px] font-semibold transition-all ${
                  activePresetIdx === idx
                    ? "hw-key-tone-sky text-white"
                    : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <ToolActionBar
            toolSlug="32ft-container-load-calculator"
            summaryText={summaryText}
            onDownloadPdf={handleDownloadPdf}
            pdfLabel="Download Load Plan PDF"
            onReset={resetAll}
          />
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          {/* Left: Multi-SKU Inputs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-slate-100 tabular-nums">
                1. Cargo SKUs ({items.length}/6)
              </h2>
              <button
                type="button"
                disabled={items.length >= 6}
                onClick={addItem}
                className="hw-key-tone-sky inline-flex min-h-[36px] items-center rounded-xl px-3.5 py-1.5 text-xs font-bold text-white disabled:opacity-50"
              >
                <Plus size={13} className="mr-1.5" /> Add Cargo SKU
              </button>
            </div>

            <div className="space-y-3.5">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  className="hw-module rounded-2xl p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Input
                      className="h-9 max-w-[230px] text-xs font-semibold"
                      value={item.name}
                      onChange={(e) => updateItem(item.id, "name", e.target.value)}
                      aria-label={`SKU ${index + 1} Name`}
                    />
                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`SKU ${index + 1} dimension unit`}
                        className="h-9 rounded-lg px-2.5 text-xs font-semibold"
                        value={item.unit}
                        onChange={(e) => updateItem(item.id, "unit", e.target.value as UnitLength)}
                      >
                        <option value="cm">cm</option>
                        <option value="mm">mm</option>
                        <option value="in">in</option>
                        <option value="ft">ft</option>
                      </select>
                      {items.length > 1 && (
                        <button
                          type="button"
                          aria-label={`Remove SKU ${index + 1}`}
                          className="hw-key flex h-9 w-9 items-center justify-center rounded-xl text-rose-400"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    <label className="block">
                      <span className="text-[11px] font-semibold text-slate-200">
                        Length ({item.unit})
                      </span>
                      <ToolNumberInput
                        min={0}
                        className="mt-1 h-9 text-xs tabular-nums"
                        value={item.length}
                        onValueChange={(v) => updateItem(item.id, "length", v)}
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-semibold text-slate-200">
                        Width ({item.unit})
                      </span>
                      <ToolNumberInput
                        min={0}
                        className="mt-1 h-9 text-xs tabular-nums"
                        value={item.width}
                        onValueChange={(v) => updateItem(item.id, "width", v)}
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-semibold text-slate-200">
                        Height ({item.unit})
                      </span>
                      <ToolNumberInput
                        min={0}
                        className="mt-1 h-9 text-xs tabular-nums"
                        value={item.height}
                        onValueChange={(v) => updateItem(item.id, "height", v)}
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-semibold text-slate-200">Wt/Unit (kg)</span>
                      <ToolNumberInput
                        min={0}
                        className="mt-1 h-9 text-xs tabular-nums"
                        value={item.weightKgPerUnit}
                        onValueChange={(v) => updateItem(item.id, "weightKgPerUnit", v)}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <label className="block">
                      <span className="text-[11px] font-semibold text-slate-200">Quantity</span>
                      <ToolNumberInput
                        min={1}
                        integer
                        emptyFallback={1}
                        className="mt-1 h-9 text-xs tabular-nums"
                        value={item.qty}
                        onValueChange={(v) => updateItem(item.id, "qty", v)}
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-semibold text-slate-200">Stackable?</span>
                      <select
                        className="mt-1 flex h-9 w-full rounded-xl px-2 text-xs font-medium"
                        value={item.stackable ? "yes" : "no"}
                        onChange={(e) => updateItem(item.id, "stackable", e.target.value === "yes")}
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No (Floor)</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-semibold text-slate-200">Max Layers</span>
                      <ToolNumberInput
                        min={1}
                        max={12}
                        integer
                        emptyFallback={1}
                        disabled={!item.stackable}
                        className="mt-1 h-9 text-xs tabular-nums disabled:opacity-50"
                        value={item.stackable ? item.maxLayers : 1}
                        onValueChange={(v) => updateItem(item.id, "maxLayers", v)}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>

            <div className="hw-module grid gap-3.5 rounded-2xl p-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Target Truck Class</span>
                <select
                  className="flex h-10 w-full rounded-xl px-3 py-2 text-sm"
                  value={targetTruckId}
                  onChange={(e) => setTargetTruckId(e.target.value)}
                >
                  {indianContainerTrucks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label} ({t.typicalPayloadMt}T · {t.grossCft} CFT)
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Packing Efficiency (%)
                </span>
                <ToolNumberInput
                  min={50}
                  max={100}
                  integer
                  emptyFallback={85}
                  className="tabular-nums"
                  value={efficiency}
                  onValueChange={setEfficiency}
                />
              </label>
            </div>
          </div>

          {/* Right: Sticky Live Output */}
          <div className="hw-well space-y-4 rounded-2xl p-4 sm:p-5 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-slate-100">2. Live Capacity Output</h2>
              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  result.limitType.startsWith("Weigh") ? "text-rose-300" : "text-slate-200"
                }`}
              >
                {result.limitType}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="hw-meter-sky rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Total Volume</p>
                <p className="mt-1 font-heading text-xl font-bold text-white tabular-nums">
                  {result.totalCft.toFixed(0)} CFT
                </p>
                <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
                  {result.totalCbm.toFixed(1)} CBM · {result.totalUnits} units
                </p>
              </div>
              <div className="hw-meter-indigo rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Total Cargo Weight</p>
                <p className="mt-1 font-heading text-xl font-bold text-white tabular-nums">
                  {result.totalWeightMt.toFixed(2)} MT
                </p>
                <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
                  {result.totalWeightKg.toLocaleString("en-IN")} kg · {result.densityKgPerCft.toFixed(1)} kg/CFT
                </p>
              </div>
            </div>

            <div className="hw-module space-y-3.5 rounded-2xl p-4 text-xs">
              <div>
                <div className="mb-1.5 flex justify-between gap-2 font-semibold text-slate-200 tabular-nums">
                  <span>Volume Fill ({result.targetRow.truck.label})</span>
                  <span className={result.targetRow.volumeFillPct > 100 ? "text-rose-300" : "text-slate-200"}>
                    {result.targetRow.volumeFillPct.toFixed(1)}% of {result.usableCft.toFixed(0)} CFT
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Volume fill percentage"
                  aria-valuenow={Math.round(result.targetRow.volumeFillPct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="hw-well h-3.5 w-full overflow-hidden rounded-full p-0.5"
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      result.targetRow.volumeFillPct > 100
                        ? "bg-rose-400/80"
                        : "bg-sky-400/70"
                    }`}
                    style={{ width: `${Math.min(100, result.targetRow.volumeFillPct)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between gap-2 font-semibold text-slate-200 tabular-nums">
                  <span>Deck Floor Fill (2D Stack-Aware)</span>
                  <span className={result.targetRow.floorFillPct > 100 ? "text-rose-300" : "text-slate-200"}>
                    {result.targetRow.floorFillPct.toFixed(1)}% ({floorSummaryDetail})
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Deck floor fill percentage"
                  aria-valuenow={Math.round(result.targetRow.floorFillPct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="hw-well h-3.5 w-full overflow-hidden rounded-full p-0.5"
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      result.targetRow.floorFillPct > 100
                        ? "bg-rose-400/80"
                        : "bg-slate-400"
                    }`}
                    style={{ width: `${Math.min(100, result.targetRow.floorFillPct)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between gap-2 font-semibold text-slate-200 tabular-nums">
                  <span>Weight Fill ({result.targetRow.truck.typicalPayloadMt} MT typical)</span>
                  <span className={result.targetRow.weightFillPct > 100 ? "text-rose-300" : "text-slate-200"}>
                    {result.targetRow.weightFillPct.toFixed(1)}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Weight fill percentage"
                  aria-valuenow={Math.round(result.targetRow.weightFillPct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="hw-well h-3.5 w-full overflow-hidden rounded-full p-0.5"
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      result.targetRow.weightFillPct > 100
                        ? "bg-rose-400/80"
                        : "bg-slate-200/85"
                    }`}
                    style={{ width: `${Math.min(100, result.targetRow.weightFillPct)}%` }}
                  />
                </div>
              </div>

              {result.hasInvalidDims && (
                <p className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-3 py-2 font-semibold text-rose-200">
                  Missing Dimensions: One or more SKUs have Length, Width, or Height set to 0. Enter positive L × W × H values for accurate volume and deck fit.
                </p>
              )}

              {result.targetRow.heightExceeds && (
                <p className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-3 py-2 font-semibold text-rose-200">
                  Height Warning: Tallest unit ({result.maxUnitHeightFt.toFixed(1)} ft) exceeds{" "}
                  {result.targetRow.truck.label} internal height ({result.targetRow.truck.heightFt} ft).
                </p>
              )}
              {result.targetRow.lengthExceeds && (
                <p className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-3 py-2 font-semibold text-rose-200">
                  Length Warning: Longest side ({result.maxPlanLengthFt.toFixed(1)} ft) exceeds{" "}
                  {result.targetRow.truck.label} deck length ({result.targetRow.truck.lengthFt} ft), even turned 90°.
                </p>
              )}
              {result.targetRow.widthExceeds && (
                <p className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-3 py-2 font-semibold text-rose-200">
                  Width Warning: Narrowest side ({result.maxPlanWidthFt.toFixed(1)} ft) exceeds{" "}
                  {result.targetRow.truck.label} internal width ({result.targetRow.truck.widthFt} ft) and the{" "}
                  {result.targetRow.doorWidthFt.toFixed(1)} ft door, even turned 90°.
                </p>
              )}
              {result.targetRow.doorExceeds && !result.targetRow.widthExceeds && !result.targetRow.heightExceeds && (
                <p className="rounded-xl border border-amber-500/40 bg-amber-950/50 px-3 py-2 font-semibold text-amber-100">
                  Door Clearance: A unit clears the {result.targetRow.truck.widthFt} × {result.targetRow.truck.heightFt} ft box but not the{" "}
                  {result.targetRow.doorWidthFt.toFixed(1)} × {result.targetRow.doorHeightFt.toFixed(1)} ft door.
                </p>
              )}
            </div>

            <div className="hw-lcd-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 text-sm text-white">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200/90">
                  Recommended Best-Fit Chassis
                </p>
                <p className="mt-0.5 font-heading text-base font-bold tabular-nums">
                  {result.recommendedRow.trucksNeeded > 1
                    ? `${result.recommendedRow.trucksNeeded} × `
                    : ""}
                  {result.recommendedRow.truck.label} ({result.recommendedRow.truck.dimsFt} · ~
                  {result.recommendedRow.truck.typicalPayloadMt} MT)
                </p>
              </div>
              <Link
                to={freightHandoffUrl}
                className="hw-key inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-slate-100 hover:text-white"
              >
                Benchmark Rate <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* All-Chassis Interactive Comparison Table */}
        <div className="hw-module rounded-2xl p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-100">
              All Indian Container Chassis Comparison (14ft to 32ft HQ)
            </h3>
            <span className="text-[11px] font-medium text-slate-300">
              Click any truck row to inspect fill metrics
            </span>
          </div>

          <div className="hw-well overflow-x-auto rounded-2xl p-2">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-700 text-[11px] uppercase text-slate-300">
                  <th className="px-3 py-2.5">Truck Class</th>
                  <th className="px-3 py-2.5">Internal Size</th>
                  <th className="px-3 py-2.5 text-right">Space Fill</th>
                  <th className="px-3 py-2.5 text-right">Weight Fill</th>
                  <th className="px-3 py-2.5 text-right">Trucks</th>
                  <th className="px-3 py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/90">
                {result.comparisons.map((row) => {
                  const isTarget = row.truck.id === targetTruckId;
                  return (
                    <tr
                      key={row.truck.id}
                      tabIndex={0}
                      aria-selected={isTarget}
                      onClick={() => setTargetTruckId(row.truck.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setTargetTruckId(row.truck.id);
                        }
                      }}
                      className={`cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isTarget
                          ? "bg-white/[0.08] font-semibold"
                          : row.verdict === "Best Fit"
                            ? "bg-white/[0.05] font-semibold hover:bg-white/[0.08]"
                            : "hover:bg-white/[0.04]"
                      }`}
                    >
                      <td className="px-3 py-2.5 text-slate-100">{row.truck.label}</td>
                      <td className="px-3 py-2.5 text-slate-300 tabular-nums">{row.truck.dimsFt}</td>
                      <td className="px-3 py-2.5 text-right text-slate-200 tabular-nums">
                        {row.effectiveSpacePct.toFixed(0)}%
                      </td>
                      <td className="px-3 py-2.5 text-right text-slate-200 tabular-nums">
                        {row.weightFillPct.toFixed(0)}%
                      </td>
                      <td className="px-3 py-2.5 text-right text-slate-200 tabular-nums">{row.trucksNeeded}</td>
                      <td className="px-3 py-2.5 text-right">
                        <span
                          className={`text-[11px] font-bold ${
                            row.verdict === "Best Fit"
                              ? "text-emerald-300"
                              : row.verdict === "Fits" || row.verdict === "Tight Fit"
                                ? "text-slate-200"
                                : row.verdict === "Door Exceeds"
                                  ? "text-amber-300"
                                  : "text-rose-300"
                          }`}
                        >
                          {row.verdict}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
