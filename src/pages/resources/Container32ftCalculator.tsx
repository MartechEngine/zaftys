import { useState } from "react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  calculate32ftLoad,
  indianContainerTrucks,
  type UnitLength,
} from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

export default function Container32ftCalculator() {
  const [length, setLength] = useState(60);
  const [width, setWidth] = useState(40);
  const [height, setHeight] = useState(40);
  const [unit, setUnit] = useState<UnitLength>("cm");
  const [qty, setQty] = useState(450);
  const [weightKg, setWeightKg] = useState(18);
  const [efficiency, setEfficiency] = useState(85);
  const [targetTruckId, setTargetTruckId] = useState("32ft-sxl");

  const result = calculate32ftLoad({
    length,
    width,
    height,
    unit,
    qty,
    weightKgPerUnit: weightKg,
    packingEfficiencyPct: efficiency,
    targetTruckId,
  });

  return (
    <ToolPageLayout
      slug="32ft-container-load-calculator"
      name="32ft Container & Truck Load Calculator"
      seoTitle="32 Ft Container Truck Load & CFT/CBM Calculator (SXL/MXL) | ZAFTYS"
      seoDescription="Calculate 32ft SXL (7-9T) vs MXL (14-18T) container capacity in CFT, CBM & tons. Check cube-out vs weigh-out and compare 14ft to 32ft HQ trucks free."
      h1="32ft Container & Truck Load Calculator (SXL vs MXL)"
      subtitle="Enter carton or pallet dimensions, quantity, and unit weight to compute total CFT, CBM, cargo density (kg/CFT), cube-out vs. weigh-out risk, and the optimal Indian truck chassis from 14ft to 32ft High Cube."
      conversionText="Need 32ft SXL or MXL capacity on industrial corridors? Book through ZAFTYS Fleet Desk or post your load free on TranZfort (₹0)."
      conversionCtaLabel="Post Load Free on TranZfort"
      conversionCtaTo={paths.network.tranzfort}
      guideSections={[
        {
          heading: "32ft SXL vs. 32ft MXL vs. High Cube: How to Choose",
          paragraphs: [
            "Both 32ft SXL (Single Axle) and 32ft MXL (Multi-Axle) closed container trucks share roughly the same internal box size—32 × 8 × 8 ft (~2,048 gross CFT or ~58 CBM). The real difference is legal payload after tare weight: a 32ft SXL typically carries 7 to 9 metric tonnes (ideal for volumetric FMCG, appliances, packaging, and e-commerce cartons), while a 32ft MXL carries 14 to 18 metric tonnes for dense auto parts, chemicals in drums, and industrial pallets.",
            "When usable deck volume fills up before the truck reaches its legal tonnage cap, the load is 'Cube-Out' (volume-limited)—here a 32ft SXL or 32ft High Cube (9.5–10 ft height, subject to CMVR 4.52 m overall height limit) saves freight cost. When weight hits 9 MT while the box is half-empty, the load is 'Weigh-Out'—requiring an MXL or multi-axle chassis.",
          ],
        },
        {
          heading: "CFT & CBM Conversion Formula (Worked Example)",
          paragraphs: [
            "For a carton measuring 60 × 40 × 40 cm, convert each side to feet (÷ 30.48): 1.97 × 1.31 × 1.31 = 3.39 CFT per carton. Across 450 cartons, gross cargo volume is 1,526 CFT (43.2 CBM, using 1 CBM = 35.3147 CFT). At 18 kg per carton, total cargo weight is 8,100 kg (8.1 MT), giving a density of ~5.3 kg/CFT.",
            "Applying an 85% real-world packing efficiency on a 32ft SXL (~1,741 usable CFT, ~8.5 MT payload), volume fill is ~88% and weight fill is ~95%—a near-ideal fit for a 32ft SXL without paying extra for an MXL.",
          ],
        },
      ]}
      faqs={[
        {
          question: "What is the exact CFT and CBM capacity of a 32 feet container truck?",
          answer:
            "A standard 32 × 8 × 8 ft container truck offers 2,048 gross CFT (~58 CBM). After accounting for pallet gaps and door clearance (typically 80–88% packing efficiency), usable cargo volume is around 1,640 to 1,800 CFT.",
        },
        {
          question: "What is the payload difference between 32ft SXL and 32ft MXL?",
          answer:
            "A 32ft SXL (single rear axle) typically carries 7–9 MT depending on OEM GVW and body tare, whereas a 32ft MXL (multi-axle rear) carries 14–18 MT. Always confirm against the specific vehicle's RC book GVW minus actual tare weight.",
        },
        {
          question: "When should I book a 32ft High Cube (HQ) container?",
          answer:
            "Choose a 32ft High Cube (9.5–10 ft internal height) for very light, bulky cargo (<4 kg/CFT) where standard 8 ft height cubes out early—ensuring route clearances and CMVR 4.52 m closed-body height rules are met.",
        },
      ]}
      relatedLinks={[
        { label: "32ft Container SXL vs MXL Deep Guide", to: "/blog/32-feet-container-truck-dimensions-payload-sxl-mxl-guide", kind: "Guide" },
        { label: "Axle Load & MoRTH GVW Calculator", to: paths.tools.axleLoadCalculator, kind: "Tool" },
        { label: "Truck Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, kind: "Tool" },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-heading text-lg font-bold text-navy">1. Cargo Dimensions & Weight</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Dimension Unit</label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={unit}
                onChange={(e) => setUnit(e.target.value as UnitLength)}
              >
                <option value="cm">Centimetres (cm)</option>
                <option value="mm">Millimetres (mm)</option>
                <option value="in">Inches (in)</option>
                <option value="ft">Feet (ft)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Target Truck Class</label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={targetTruckId}
                onChange={(e) => setTargetTruckId(e.target.value)}
              >
                {indianContainerTrucks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label} ({t.typicalPayloadMt}T)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Box / Pallet Length ({unit})</label>
              <Input type="number" min={0} value={length} onChange={(e) => setLength(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Width ({unit})</label>
              <Input type="number" min={0} value={width} onChange={(e) => setWidth(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Height ({unit})</label>
              <Input type="number" min={0} value={height} onChange={(e) => setHeight(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Total Quantity (Boxes / Pallets)</label>
              <Input type="number" min={1} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Weight per Unit (kg)</label>
              <Input type="number" min={0} value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Packing Efficiency (%)</label>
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
              <p className="text-xs text-muted-foreground">{result.totalCbm.toFixed(1)} CBM</p>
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
                <span>Volume Fill ({result.truck.label})</span>
                <span>{result.volumeFillPct.toFixed(1)}% of {result.usableCft.toFixed(0)} usable CFT</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full ${result.volumeFillPct > 100 ? "bg-red-500" : "bg-primary"}`}
                  style={{ width: `${Math.min(100, result.volumeFillPct)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between font-semibold text-navy">
                <span>Weight Fill ({result.truck.typicalPayloadMt} MT typical)</span>
                <span>{result.weightFillPct.toFixed(1)}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full ${result.weightFillPct > 100 ? "bg-red-500" : "bg-emerald-600"}`}
                  style={{ width: `${Math.min(100, result.weightFillPct)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-primary/25 bg-primary/5 p-3.5 text-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Recommended Best-Fit Chassis</p>
            <p className="mt-1 font-heading text-base font-bold text-navy">
              {result.recommended.label} ({result.recommended.dimsFt} · ~{result.recommended.typicalPayloadMt} MT)
            </p>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
