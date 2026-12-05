import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  calculateMultiSkuLoad,
  indianContainerTrucks,
  type CargoSkuItem,
  type UnitLength,
} from "@/lib/tools/calculators";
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

export default function Container32ftCalculator() {
  const [items, setItems] = useState<CargoSkuItem[]>(defaultItems);
  const [efficiency, setEfficiency] = useState(85);
  const [targetTruckId, setTargetTruckId] = useState("32ft-sxl");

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

  const summaryText = [
    `32ft Container & Truck Load Estimate (ZAFTYS)`,
    `Total Cargo: ${result.totalUnits} units | ${result.totalCft.toFixed(0)} CFT (${result.totalCbm.toFixed(1)} CBM) | ${result.totalWeightMt.toFixed(2)} MT`,
    `Density: ${result.densityKgPerCft.toFixed(1)} kg/CFT | Floor Needed: ${result.totalFloorRequiredSqFt.toFixed(0)} sq ft`,
    `Target (${result.targetRow.truck.label}): Volume ${result.targetRow.volumeFillPct.toFixed(0)}% | Weight ${result.targetRow.weightFillPct.toFixed(0)}% (${result.limitType})`,
    `Recommended: ${result.recommendedRow.trucksNeeded > 1 ? `${result.recommendedRow.trucksNeeded} × ` : ""}${result.recommendedRow.truck.label}`,
    `Calculate free: https://zaftys.com${paths.tools.container32ftCalculator}`,
  ].join("\n");

  const freightHandoffUrl = `${paths.tools.freightRateCalculator}?truck=${encodeURIComponent(
    result.recommendedRow.truck.freightPresetId,
  )}&payload=${encodeURIComponent(Math.max(1, Number(result.totalWeightMt.toFixed(1))))}`;

  return (
    <ToolPageLayout
      slug="32ft-container-load-calculator"
      name="32ft Container & Truck Load Calculator"
      seoTitle="32 Ft Container Truck Load & CFT/CBM Calculator (SXL/MXL) | ZAFTYS"
      seoDescription="Calculate 32ft SXL (7-9T) vs MXL (14-18T) container capacity in CFT, CBM & tons. Multi-SKU, pallet presets, stackability & 14ft to 32ft HQ comparison."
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-1">
              Quick Presets:
            </span>
            {cargoPresets.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(idx)}
                className="rounded-full border border-border bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-navy transition-colors hover:border-primary hover:bg-primary/5"
              >
                {p.label}
              </button>
            ))}
          </div>
          <ToolActionBar
            toolSlug="32ft-container-load-calculator"
            summaryText={summaryText}
            onReset={resetAll}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: Multi-SKU Inputs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-navy">
                1. Cargo SKUs ({items.length}/6)
              </h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 text-xs"
                disabled={items.length >= 6}
                onClick={addItem}
              >
                <Plus size={13} className="mr-1" /> Add Cargo SKU
              </Button>
            </div>

            <div className="space-y-3">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-border bg-slate-50/70 p-3.5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Input
                      className="h-8 max-w-[210px] bg-white text-xs font-semibold"
                      value={item.name}
                      onChange={(e) => updateItem(item.id, "name", e.target.value)}
                      aria-label={`SKU ${index + 1} Name`}
                    />
                    <div className="flex items-center gap-2">
                      <select
                        className="h-8 rounded-md border border-input bg-white px-2 text-xs"
                        value={item.unit}
                        onChange={(e) => updateItem(item.id, "unit", e.target.value as UnitLength)}
                      >
                        <option value="cm">cm</option>
                        <option value="mm">mm</option>
                        <option value="in">in</option>
                        <option value="ft">ft</option>
                      </select>
                      {items.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-red-600"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 size={13} />
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="text-[10px] font-semibold text-muted-foreground">
                        Length ({item.unit})
                      </label>
                      <Input
                        type="number"
                        min={0}
                        className="h-9 bg-white text-xs"
                        value={item.length || ""}
                        onChange={(e) => updateItem(item.id, "length", Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-muted-foreground">
                        Width ({item.unit})
                      </label>
                      <Input
                        type="number"
                        min={0}
                        className="h-9 bg-white text-xs"
                        value={item.width || ""}
                        onChange={(e) => updateItem(item.id, "width", Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-muted-foreground">
                        Height ({item.unit})
                      </label>
                      <Input
                        type="number"
                        min={0}
                        className="h-9 bg-white text-xs"
                        value={item.height || ""}
                        onChange={(e) => updateItem(item.id, "height", Number(e.target.value))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <div>
                      <label className="text-[10px] font-semibold text-muted-foreground">Quantity</label>
                      <Input
                        type="number"
                        min={1}
                        className="h-9 bg-white text-xs"
                        value={item.qty || ""}
                        onChange={(e) => updateItem(item.id, "qty", Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-muted-foreground">Wt/Unit (kg)</label>
                      <Input
                        type="number"
                        min={0}
                        className="h-9 bg-white text-xs"
                        value={item.weightKgPerUnit || ""}
                        onChange={(e) =>
                          updateItem(item.id, "weightKgPerUnit", Number(e.target.value))
                        }
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-muted-foreground">Stackable?</label>
                      <select
                        className="flex h-9 w-full rounded-md border border-input bg-white px-2 text-xs"
                        value={item.stackable ? "yes" : "no"}
                        onChange={(e) => updateItem(item.id, "stackable", e.target.value === "yes")}
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No (Floor only)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-muted-foreground">Max Layers</label>
                      <Input
                        type="number"
                        min={1}
                        max={12}
                        disabled={!item.stackable}
                        className="h-9 bg-white text-xs disabled:opacity-50"
                        value={item.stackable ? item.maxLayers : 1}
                        onChange={(e) =>
                          updateItem(item.id, "maxLayers", Math.max(1, Number(e.target.value)))
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Target Truck Class</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={targetTruckId}
                  onChange={(e) => setTargetTruckId(e.target.value)}
                >
                  {indianContainerTrucks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label} ({t.typicalPayloadMt}T · {t.grossCft} CFT)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Packing Efficiency (%)
                </label>
                <Input
                  type="number"
                  min={50}
                  max={100}
                  value={efficiency}
                  onChange={(e) => setEfficiency(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          {/* Right: Live Output */}
          <div className="space-y-4 rounded-xl border border-navy/15 bg-slate-50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-navy">2. Live Capacity Output</h2>
              <Badge variant={result.limitType.startsWith("Weigh") ? "destructive" : "default"}>
                {result.limitType}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white p-3.5 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">Total Volume</p>
                <p className="mt-1 font-heading text-xl font-bold text-navy">
                  {result.totalCft.toFixed(0)} CFT
                </p>
                <p className="text-xs text-muted-foreground">
                  {result.totalCbm.toFixed(1)} CBM · {result.totalUnits} units
                </p>
              </div>
              <div className="rounded-lg bg-white p-3.5 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">Total Cargo Weight</p>
                <p className="mt-1 font-heading text-xl font-bold text-navy">
                  {result.totalWeightMt.toFixed(2)} MT
                </p>
                <p className="text-xs text-muted-foreground">
                  {result.totalWeightKg.toLocaleString("en-IN")} kg · {result.densityKgPerCft.toFixed(1)} kg/CFT
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-lg bg-white p-4 shadow-sm text-xs">
              <div>
                <div className="mb-1 flex justify-between font-semibold text-navy">
                  <span>Volume Fill ({result.targetRow.truck.label})</span>
                  <span>
                    {result.targetRow.volumeFillPct.toFixed(1)}% of {result.usableCft.toFixed(0)} usable CFT
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full ${result.targetRow.volumeFillPct > 100 ? "bg-red-500" : "bg-primary"}`}
                    style={{ width: `${Math.min(100, result.targetRow.volumeFillPct)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between font-semibold text-navy">
                  <span>Deck Floor Fill (Stack-Aware)</span>
                  <span>
                    {result.targetRow.floorFillPct.toFixed(1)}% ({result.totalFloorRequiredSqFt.toFixed(0)} /{" "}
                    {result.usableFloorSqFt.toFixed(0)} sq ft)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full ${result.targetRow.floorFillPct > 100 ? "bg-red-500" : "bg-amber-500"}`}
                    style={{ width: `${Math.min(100, result.targetRow.floorFillPct)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between font-semibold text-navy">
                  <span>Weight Fill ({result.targetRow.truck.typicalPayloadMt} MT typical)</span>
                  <span>{result.targetRow.weightFillPct.toFixed(1)}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full ${result.targetRow.weightFillPct > 100 ? "bg-red-500" : "bg-emerald-600"}`}
                    style={{ width: `${Math.min(100, result.targetRow.weightFillPct)}%` }}
                  />
                </div>
              </div>

              {result.targetRow.heightExceeds && (
                <p className="rounded bg-red-50 px-2.5 py-1.5 font-semibold text-red-700">
                  Height Warning: Tallest unit ({result.maxUnitHeightFt.toFixed(1)} ft) exceeds{" "}
                  {result.targetRow.truck.label} internal height ({result.targetRow.truck.heightFt} ft).
                </p>
              )}
            </div>

            <div className="rounded-lg border border-primary/25 bg-primary/5 p-3.5 text-sm space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Recommended Best-Fit Chassis
              </p>
              <p className="font-heading text-base font-bold text-navy">
                {result.recommendedRow.trucksNeeded > 1
                  ? `${result.recommendedRow.trucksNeeded} × `
                  : ""}
                {result.recommendedRow.truck.label} ({result.recommendedRow.truck.dimsFt} · ~
                {result.recommendedRow.truck.typicalPayloadMt} MT)
              </p>
              <Link
                to={freightHandoffUrl}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Benchmark Freight Rate for this Truck <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* All-Chassis Comparison Table */}
        <div className="rounded-xl border border-border bg-white p-4">
          <h3 className="mb-3 font-heading text-sm font-bold uppercase tracking-wider text-navy">
            All Indian Container Chassis Comparison (14ft to 32ft HQ)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-[11px] uppercase text-muted-foreground">
                  <th className="py-2 pr-3">Truck Class</th>
                  <th className="py-2 pr-3">Internal Size</th>
                  <th className="py-2 pr-3 text-right">Space Fill</th>
                  <th className="py-2 pr-3 text-right">Weight Fill</th>
                  <th className="py-2 pr-3 text-right">Trucks</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {result.comparisons.map((row) => (
                  <tr
                    key={row.truck.id}
                    className={
                      row.verdict === "Best Fit"
                        ? "bg-emerald-50/70 font-semibold"
                        : row.truck.id === targetTruckId
                          ? "bg-slate-50"
                          : ""
                    }
                  >
                    <td className="py-2 pr-3 text-navy">{row.truck.label}</td>
                    <td className="py-2 pr-3 text-muted-foreground">{row.truck.dimsFt}</td>
                    <td className="py-2 pr-3 text-right">{row.effectiveSpacePct.toFixed(0)}%</td>
                    <td className="py-2 pr-3 text-right">{row.weightFillPct.toFixed(0)}%</td>
                    <td className="py-2 pr-3 text-right">{row.trucksNeeded}</td>
                    <td className="py-2 text-right">
                      <Badge
                        variant={
                          row.verdict === "Best Fit"
                            ? "default"
                            : row.verdict === "Fits" || row.verdict === "Tight Fit"
                              ? "secondary"
                              : "destructive"
                        }
                        className="text-[10px]"
                      >
                        {row.verdict}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
