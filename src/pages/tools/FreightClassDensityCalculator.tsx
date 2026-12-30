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

/** Length, width, and height are inches. Weight is pounds. The unit toggle does not rewrite them. */
type HandlingUnit = {
  id: string;
  label: string;
  qty: number;
  length: number;
  width: number;
  height: number;
  weightPerUnit: number;
};

type UnitLine = {
  id: string;
  label: string;
  qty: number;
  lIn: number;
  wIn: number;
  hIn: number;
  effectiveHIn: number;
  wtLbsPer: number;
  cft: number;
  lbs: number;
  pcf: number | null;
  freightClass: string | null;
};

type NmfcTier = {
  sub: string;
  minPcf: number;
  maxPcf: number | null;
  rangeLabel: string;
  freightClass: string;
  examples: string;
};

/** Official NMFC Docket 2025-1 Standard 13-Tier Density Scale (active 2026). */
const NMFC_TIERS: readonly NmfcTier[] = [
  { sub: "Sub 13", minPcf: 50, maxPcf: null, rangeLabel: "50+ PCF", freightClass: "50", examples: "Steel, nuts/bolts on pallets, bricks" },
  { sub: "Sub 12", minPcf: 35, maxPcf: 50, rangeLabel: "35 to < 50 PCF", freightClass: "55", examples: "Hardwood flooring, cement, rolled textiles" },
  { sub: "Sub 11", minPcf: 30, maxPcf: 35, rangeLabel: "30 to < 35 PCF", freightClass: "60", examples: "Auto accessories, heavy machine parts" },
  { sub: "Sub 10", minPcf: 22.5, maxPcf: 30, rangeLabel: "22.5 to < 30 PCF", freightClass: "65", examples: "Boxed books, bottled beverages, finished tile" },
  { sub: "Sub 9", minPcf: 15, maxPcf: 22.5, rangeLabel: "15 to < 22.5 PCF", freightClass: "70", examples: "Canned goods, packaged food, car parts" },
  { sub: "Sub 8", minPcf: 12, maxPcf: 15, rangeLabel: "12 to < 15 PCF", freightClass: "85", examples: "Crated machinery, cast-iron stoves" },
  { sub: "Sub 7", minPcf: 10, maxPcf: 12, rangeLabel: "10 to < 12 PCF", freightClass: "92.5", examples: "Computers, monitors, appliances" },
  { sub: "Sub 6", minPcf: 8, maxPcf: 10, rangeLabel: "8 to < 10 PCF", freightClass: "100", examples: "Wine cases, metal cabinets, covers" },
  { sub: "Sub 5", minPcf: 6, maxPcf: 8, rangeLabel: "6 to < 8 PCF", freightClass: "125", examples: "Small appliances, telecom gear" },
  { sub: "Sub 4", minPcf: 4, maxPcf: 6, rangeLabel: "4 to < 6 PCF", freightClass: "175", examples: "Apparel, upholstered chairs" },
  { sub: "Sub 3", minPcf: 2, maxPcf: 4, rangeLabel: "2 to < 4 PCF", freightClass: "250", examples: "Mattresses, TVs, bamboo furniture" },
  { sub: "Sub 2", minPcf: 1, maxPcf: 2, rangeLabel: "1 to < 2 PCF", freightClass: "300", examples: "Assembled wood furniture, kayaks" },
  { sub: "Sub 1", minPcf: 0, maxPcf: 1, rangeLabel: "< 1 PCF", freightClass: "400", examples: "Low-density foam, light fixtures" },
];

const CM_PER_IN = 2.54;
const KG_PER_LB = 0.45359237;
const round2 = (n: number) => Math.round(n * 100) / 100;

const INITIAL_UNITS_IMPERIAL: HandlingUnit[] = [
  { id: "1", label: "GMA Pallet #1", qty: 2, length: 48, width: 40, height: 48, weightPerUnit: 720 },
];

type FreightClassState = {
  unitSystem: GlobalUnitSystem;
  nonStackable: boolean;
  commodityException: boolean;
  units: HandlingUnit[];
};

const INITIAL_FREIGHT_CLASS_STATE: FreightClassState = {
  unitSystem: "imperial",
  nonStackable: false,
  commodityException: false,
  units: INITIAL_UNITS_IMPERIAL,
};

function inToDisplay(inches: number, unit: GlobalUnitSystem): number {
  return unit === "imperial" ? inches : inches * CM_PER_IN;
}

function displayToIn(value: number, unit: GlobalUnitSystem): number {
  return unit === "imperial" ? value : value / CM_PER_IN;
}

function lbToDisplay(lbs: number, unit: GlobalUnitSystem): number {
  return unit === "imperial" ? lbs : lbs * KG_PER_LB;
}

function displayToLb(value: number, unit: GlobalUnitSystem): number {
  return unit === "imperial" ? value : value / KG_PER_LB;
}

const EPS = 1e-9;

function matchTier(pcf: number): NmfcTier | null {
  return (
    NMFC_TIERS.find(
      (t) => pcf + EPS >= t.minPcf && (t.maxPcf === null || pcf + EPS < t.maxPcf),
    ) ?? null
  );
}

function classifyDensityFromCubicIn(
  cubicIn: number,
  lbs: number,
): { pcf: number | null; tier: NmfcTier | null } {
  if (!(cubicIn > 0 && lbs > 0)) return { pcf: null, tier: null };
  // Compute (lbs * 1728) / cubicIn directly to avoid IEEE-754 boundary loss (e.g., 48*40*48 @ 640 lbs = exact 12.00 PCF)
  const pcf = (lbs * 1728) / cubicIn;
  return { pcf, tier: matchTier(pcf) };
}

const FreightClassDensityCalculator = () => {
  const [state, setState, clearState] = useToolStorage<FreightClassState>(
    "zaftys_global_freight_class_v2",
    INITIAL_FREIGHT_CLASS_STATE,
  );
  const { unitSystem, nonStackable, commodityException = false, units } = state;

  const setNonStackable = (v: boolean) => setState((p) => ({ ...p, nonStackable: v }));
  const setCommodityException = (v: boolean) => setState((p) => ({ ...p, commodityException: v }));

  const handleUnitChange = (next: GlobalUnitSystem) => {
    if (next === unitSystem) return;
    setState((prev) => ({ ...prev, unitSystem: next }));
  };

  const addUnit = () => {
    setState((prev) => ({
      ...prev,
      units: [
        ...prev.units,
        prev.unitSystem === "imperial"
          ? { id: String(Date.now()), label: `Pallet #${prev.units.length + 1}`, qty: 1, length: 48, width: 40, height: 42, weightPerUnit: 550 }
          : {
              id: String(Date.now()),
              label: `Pallet #${prev.units.length + 1}`,
              qty: 1,
              length: 122 / CM_PER_IN,
              width: 102 / CM_PER_IN,
              height: 107 / CM_PER_IN,
              weightPerUnit: 250 / KG_PER_LB,
            },
      ],
    }));
  };

  const updateUnit = (id: string, patch: Partial<HandlingUnit>) => {
    setState((prev) => ({
      ...prev,
      units: prev.units.map((u) => (u.id === id ? { ...u, ...patch } : u)),
    }));
  };

  const removeUnit = (id: string) => {
    setState((prev) => ({
      ...prev,
      units: prev.units.length > 1 ? prev.units.filter((u) => u.id !== id) : prev.units,
    }));
  };

  const handleReset = () => {
    clearState();
  };

  const calc = useMemo(() => {
    let totalCubicIn = 0;
    let totalLbs = 0;
    let overlength = false;
    let overheight = false;
    const lines: UnitLine[] = [];

    for (const u of units) {
      const qty = Math.max(0, Number(u.qty) || 0);
      const lIn = Math.max(0, Number(u.length) || 0);
      const wIn = Math.max(0, Number(u.width) || 0);
      const hIn = Math.max(0, Number(u.height) || 0);
      const wtLbsPer = Math.max(0, Number(u.weightPerUnit) || 0);
      const effectiveHIn = nonStackable && hIn > 0 && hIn < 96 ? 96 : hIn;
      const cubicIn = lIn * wIn * effectiveHIn * qty;
      const cft = cubicIn / 1728;
      const lbs = wtLbsPer * qty;
      const rowClass = classifyDensityFromCubicIn(cubicIn, lbs);

      if (Math.max(lIn, wIn) >= 96) overlength = true;
      if (hIn > 96) overheight = true;

      totalCubicIn += cubicIn;
      totalLbs += lbs;
      lines.push({
        id: u.id,
        label: u.label,
        qty,
        lIn,
        wIn,
        hIn,
        effectiveHIn,
        wtLbsPer,
        cft,
        lbs,
        pcf: rowClass.pcf,
        freightClass: rowClass.tier?.freightClass ?? null,
      });
    }

    const totalCft = totalCubicIn / 1728;
    const shipment = classifyDensityFromCubicIn(totalCubicIn, totalLbs);
    const pcf = shipment.pcf ?? 0;
    const kgPerCbm = pcf * 16.018463;
    const matchedTier = shipment.tier;
    const canClassify = matchedTier !== null;
    const nearBoundary =
      canClassify &&
      NMFC_TIERS.some((t) => t.minPcf > 0 && Math.abs(pcf - t.minPcf) <= 0.5);
    const distinctRowClasses = Array.from(
      new Set(lines.map((l) => l.freightClass).filter((c): c is string => Boolean(c))),
    );
    const mixedClasses = distinctRowClasses.length > 1;

    return {
      totalCft,
      totalLbs,
      pcf,
      kgPerCbm,
      matchedTier,
      canClassify,
      nearBoundary,
      overlength,
      overheight,
      mixedClasses,
      distinctRowClasses,
      lines,
    };
  }, [units, nonStackable]);

  const dimUnit = unitSystem === "imperial" ? "in" : "cm";
  const wtUnit = unitSystem === "imperial" ? "lbs" : "kg";

  const summaryText = [
    "ZAFTYS US NMFC Freight Class & Density Summary",
    `Total Weight: ${round2(calc.totalLbs)} lbs | Total Volume: ${round2(calc.totalCft)} cu ft`,
    calc.canClassify ? `Density: ${round2(calc.pcf)} PCF` : "Density: n/a",
    calc.matchedTier
      ? `Estimated NMFC Class: Class ${calc.matchedTier.freightClass} (${calc.matchedTier.sub})`
      : "Estimated NMFC Class: n/a - enter volume and weight",
    calc.overlength ? "Overlength: length or width is 96 in or more." : "",
    calc.overheight ? "Overheight: height is over 96 in." : "",
    calc.nearBoundary ? "Risk Note: Near tier boundary (±0.5 PCF) - verify scale weight to avoid reclass fee." : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleDownloadPdf = async () => {
    const unitRows: [string, string][] = calc.lines.map((line) => {
      const l = round2(inToDisplay(line.lIn, unitSystem));
      const w = round2(inToDisplay(line.wIn, unitSystem));
      const h = round2(inToDisplay(line.hIn, unitSystem));
      const wt = round2(lbToDisplay(line.wtLbsPer, unitSystem));
      const billed = line.effectiveHIn !== line.hIn ? ` | billed H ${round2(line.effectiveHIn)} in` : "";
      const density =
        line.pcf !== null && line.freightClass
          ? `${round2(line.pcf)} PCF | Class ${line.freightClass}`
          : "PCF n/a | Class n/a";
      return [
        `${line.label} (×${line.qty})`,
        `${l}×${w}×${h} ${dimUnit}${billed} | ${wt} ${wtUnit}/unit | ${density}`,
      ];
    });

    await downloadToolSummaryPdf({
      filename: "zaftys-nmfc-freight-class-summary.pdf",
      title: "US NMFC Freight Class & Density Report",
      subtitle: `Docket 2025-1 (13-Tier Scale) · ${nonStackable ? "Non-Stackable (96 in rule)" : "Standard Stackable"}`,
      badge: "ZAFTYS Global Tools",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      sections: [
        {
          heading: "Classification Result",
          rows: [
            ["Total Weight", `${round2(calc.totalLbs)} lbs`],
            ["Total Volume", `${round2(calc.totalCft)} cu ft`],
            ["Calculated Density", calc.canClassify ? `${round2(calc.pcf)} PCF` : "n/a"],
            [
              "NMFC Freight Class",
              calc.matchedTier
                ? `Class ${calc.matchedTier.freightClass} (${calc.matchedTier.sub} · ${calc.matchedTier.rangeLabel})`
                : "n/a - enter volume and weight",
            ],
            ["Reclass Risk", !calc.canClassify ? "n/a" : calc.nearBoundary ? "HIGH - within ±0.5 PCF of boundary" : "Normal"],
            ["Overlength (L or W >= 96 in)", calc.overlength ? "Yes" : "No"],
            ["Overheight (H > 96 in)", calc.overheight ? "Yes" : "No"],
          ],
        },
        {
          heading: "Handling Units",
          rows: unitRows,
        },
      ],
      notes: [
        "Shipment class uses combined pounds and cubic feet. Each handling-unit row is classified on its own cube and weight.",
        "The 96 in non-stackable height is applied only when measured height is above zero and under 96 in.",
        "Verify whether your commodity has a standalone NMFC item number governed by handling, stowability, or liability.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="freight-class-density-calculator"
      name="NMFC Freight Class Calculator"
      seoTitle="Free US NMFC Freight Class & Density Calculator | ZAFTYS"
      seoDescription="Calculate LTL shipment density in PCF (lbs/cu ft) and map to the official NMFC Docket 2025-1 13-tier freight class chart (50 to 400) with reclass alerts."
      h1="US NMFC Freight Class & Density (PCF) Calculator"
      subtitle="Compute exact LTL shipment density (lbs/ft³) and map to the updated 13-tier NMFC freight class scale (Classes 50 - 400) with reclassification risk alerts."
      unitSystem={unitSystem}
      onUnitSystemChange={handleUnitChange}
      guideSections={[
        {
          heading: "NMFC Docket 2025-1 Density Scale Explained",
          paragraphs: [
            "Under the updated NMFC density scale, general LTL commodities map to 13 density tiers ranging from Class 50 (50+ PCF, cheapest per cwt) up to Class 400 (<1 PCF, most expensive). Density is calculated as Total Weight (lbs) ÷ ((L × W × H in inches) ÷ 1,728).",
            "Always measure the outermost dimensions including the pallet, shrink-wrap overhang, and crating. Carriers use laser dimensioners at cross-docks, and a 2-inch overhang can drop density enough to trigger a costly LTL reclassification invoice.",
          ],
        },
      ]}
      faqs={[
        {
          question: "How does non-stackable freight affect LTL density?",
          answer: "Many US LTL carriers reserve the right to calculate cubic feet using a full 96-inch trailer height for non-stackable pallets, which lowers your PCF and pushes your shipment into a higher, costlier freight class.",
        },
        {
          question: "What triggers an LTL overlength fee?",
          answer: "Pallets or crates measuring 96 inches (8 feet) or longer typically incur an LTL overlength accessorial fee ($75 - $250+) on top of linehaul freight.",
        },
      ]}
      relatedLinks={[
        { label: "Container & Pallet Load Tool", to: paths.globalToolsMap.containerPalletLoadCalculator, kind: "Tool" },
        { label: "CBM & DIM Weight Tool", to: paths.globalToolsMap.cbmDimWeightCalculator, kind: "Tool" },
        { label: "All Global Tools", to: paths.freeTools, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
            Handling Units ({unitSystem === "imperial" ? "in & lbs" : "cm & kg"})
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
              <input type="checkbox" checked={nonStackable} onChange={(e) => setNonStackable(e.target.checked)} className="h-3.5 w-3.5" />
              Non-Stackable (Apply 96&quot; height rule)
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-amber-200">
              <input type="checkbox" checked={commodityException} onChange={(e) => setCommodityException(e.target.checked)} className="h-3.5 w-3.5" />
              Hazmat / Fragile / High-Value / Perishable
            </label>
            <button type="button" onClick={addUnit} className="inline-flex items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-500/20 px-2.5 py-1 text-xs font-semibold text-sky-200 hover:bg-sky-500/30">
              <Plus size={13} /> Add Unit
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {units.map((u, idx) => {
            const line = calc.lines[idx];
            return (
              <div key={u.id} className="space-y-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-12">
                  <label className="block col-span-2 sm:col-span-3">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">Label</span>
                    <Input value={u.label} onChange={(e) => updateUnit(u.id, { label: e.target.value })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <label className="block sm:col-span-1">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">Qty</span>
                    <ToolNumberInput min={1} integer emptyFallback={1} value={u.qty} onValueChange={(v) => updateUnit(u.id, { qty: v })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">L ({dimUnit})</span>
                    <ToolNumberInput min={0} value={round2(inToDisplay(u.length, unitSystem))} onValueChange={(v) => updateUnit(u.id, { length: displayToIn(v, unitSystem) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">W ({dimUnit})</span>
                    <ToolNumberInput min={0} value={round2(inToDisplay(u.width, unitSystem))} onValueChange={(v) => updateUnit(u.id, { width: displayToIn(v, unitSystem) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-[10px] uppercase text-slate-400">H ({dimUnit})</span>
                    <ToolNumberInput min={0} value={round2(inToDisplay(u.height, unitSystem))} onValueChange={(v) => updateUnit(u.id, { height: displayToIn(v, unitSystem) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                  </label>
                  <div className="flex items-end gap-1.5 sm:col-span-2">
                    <label className="block flex-1">
                      <span className="mb-1 block text-[10px] uppercase text-slate-400">Wt ({wtUnit})</span>
                      <ToolNumberInput min={0} value={round2(lbToDisplay(u.weightPerUnit, unitSystem))} onValueChange={(v) => updateUnit(u.id, { weightPerUnit: displayToLb(v, unitSystem) })} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
                    </label>
                    <button type="button" aria-label="Remove unit" disabled={units.length <= 1} onClick={() => removeUnit(u.id)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-400 hover:border-red-400/40 hover:text-red-300 disabled:opacity-40">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                {line && line.pcf !== null && line.freightClass && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-1.5 text-[11px] text-slate-300">
                    <span>
                      Row Density: <strong className="text-white">{round2(line.pcf)} PCF</strong> ({round2(line.cft)} cu ft · {round2(line.lbs)} lbs)
                    </span>
                    <span className="rounded-md bg-sky-500/20 px-2 py-0.5 font-semibold text-sky-200">
                      Row Class {line.freightClass}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Result Box */}
        <div className="rounded-xl border border-sky-400/30 bg-slate-950/75 p-4 sm:p-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-sky-400/40 bg-sky-500/15 p-3">
              <div className="text-[11px] font-semibold text-sky-200">Estimated NMFC Class</div>
              <div className="mt-1 text-2xl font-bold text-white">
                {calc.matchedTier ? `Class ${calc.matchedTier.freightClass}` : "n/a"}
              </div>
              <div className="text-xs text-sky-200/80">
                {calc.matchedTier ? calc.matchedTier.sub : "Enter cube and weight"}
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Density (PCF)</div>
              <div className="mt-1 text-xl font-bold text-white">
                {calc.canClassify ? `${round2(calc.pcf)} PCF` : "n/a"}
              </div>
              <div className="text-xs text-slate-400">
                {calc.canClassify && unitSystem === "metric"
                  ? `${round2(calc.kgPerCbm)} kg/CBM · ${calc.matchedTier?.rangeLabel ?? ""}`
                  : calc.matchedTier
                    ? calc.matchedTier.rangeLabel
                    : "Need cu ft and lbs"}
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Total Volume</div>
              <div className="mt-1 text-xl font-bold text-white">{round2(calc.totalCft)} cu ft</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Total Weight</div>
              <div className="mt-1 text-xl font-bold text-white">{round2(calc.totalLbs)} lbs</div>
            </div>
          </div>

          {commodityException ? (
            <p className="rounded-lg border border-rose-400/40 bg-rose-500/15 px-3 py-2 text-xs text-rose-200">
              Commodity Exception Alert: Hazardous materials (49 CFR), fragile glass/electronics, high-value liability items, and perishables are governed by specific NMFC item numbers (handling, stowability, liability - e.g. Class 77.5, 110, 150, 200, or 500) rather than the 13-tier density scale alone. Confirm your exact NMFC item code before tendering.
            </p>
          ) : null}
          {calc.mixedClasses ? (
            <p className="rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-2 text-xs text-sky-200">
              Mixed-Class Shipment Notice (NMFC Item 640): Your handling units span multiple classes ({calc.distinctRowClasses.map((c) => `Class ${c}`).join(", ")}). List each commodity line with its own weight and class on the BOL; otherwise carriers rate the entire shipment at the highest class present.
            </p>
          ) : null}
          {calc.nearBoundary ? (
            <p className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              Reclassification Risk: Your density ({round2(calc.pcf)} PCF) is within ±0.5 PCF of an NMFC tier boundary. Weigh &amp; measure shrink-wrapped pallets accurately to avoid carrier reclass fees.
            </p>
          ) : null}
          {calc.overlength ? (
            <p className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              Overlength Alert: Length or width is 96 in (8 ft) or more. Most LTL carriers apply an overlength surcharge.
            </p>
          ) : null}
          {calc.overheight ? (
            <p className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              Overheight Alert: Height is over 96 in. Confirm trailer clearance and any overheight accessorial before pickup.
            </p>
          ) : null}

          {/* Interactive 13-Tier Reference Table */}
          <div className="overflow-x-auto rounded-lg border border-white/10">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-[10px] uppercase text-slate-400">
                <tr>
                  <th className="px-3 py-2">Tier</th>
                  <th className="px-3 py-2">Density (PCF)</th>
                  <th className="px-3 py-2">Class</th>
                  <th className="px-3 py-2 hidden sm:table-cell">Examples</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {NMFC_TIERS.map((t) => {
                  const active = calc.matchedTier?.freightClass === t.freightClass;
                  return (
                    <tr key={t.sub} className={active ? "bg-sky-500/20 font-semibold text-white" : "text-slate-300"}>
                      <td className="px-3 py-1.5">{t.sub}</td>
                      <td className="px-3 py-1.5">{t.rangeLabel}</td>
                      <td className="px-3 py-1.5">{t.freightClass}</td>
                      <td className="px-3 py-1.5 hidden sm:table-cell text-slate-400">{t.examples}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <ToolActionBar
          toolSlug="freight-class-density-calculator"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onReset={handleReset}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
          <span>Need to plan pallet fit inside a 53ft Dry Van or ocean container?</span>
          <Link to={paths.globalToolsMap.containerPalletLoadCalculator} className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:underline">
            Open Container & Pallet Calculator <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </GlobalToolShell>
  );
};

export default FreightClassDensityCalculator;
