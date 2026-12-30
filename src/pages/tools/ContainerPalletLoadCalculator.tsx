import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

type ContainerSpec = {
  id: string;
  name: string;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  doorWidthCm: number;
  doorHeightCm: number;
  maxCbm: number;
  maxPayloadKg: number;
  floorEur: number;
  floorGma: number;
  floorIso: number;
};

type PalletSpec = {
  id: string;
  name: string;
  lengthCm: number;
  widthCm: number;
  baseHeightCm: number;
  tareKg: number;
};

const CONTAINERS: readonly ContainerSpec[] = [
  { id: "20dv", name: "20ft Standard Dry", lengthCm: 590, widthCm: 235, heightCm: 239, doorWidthCm: 234, doorHeightCm: 228, maxCbm: 33.2, maxPayloadKg: 28200, floorEur: 11, floorGma: 10, floorIso: 10 },
  { id: "40dv", name: "40ft Standard Dry", lengthCm: 1203, widthCm: 235, heightCm: 239, doorWidthCm: 234, doorHeightCm: 228, maxCbm: 67.7, maxPayloadKg: 26700, floorEur: 24, floorGma: 20, floorIso: 21 },
  { id: "40hc", name: "40ft High Cube", lengthCm: 1203, widthCm: 235, heightCm: 269, doorWidthCm: 234, doorHeightCm: 258, maxCbm: 76.3, maxPayloadKg: 26500, floorEur: 24, floorGma: 20, floorIso: 21 },
  { id: "45hc", name: "45ft High Cube", lengthCm: 1355, widthCm: 235, heightCm: 269, doorWidthCm: 234, doorHeightCm: 258, maxCbm: 86.0, maxPayloadKg: 27600, floorEur: 27, floorGma: 22, floorIso: 24 },
  { id: "53dv", name: "53ft US Dry Van", lengthCm: 1600, widthCm: 254, heightCm: 279, doorWidthCm: 249, doorHeightCm: 274, maxCbm: 113.6, maxPayloadKg: 20412, floorEur: 33, floorGma: 26, floorIso: 32 },
];

const PALLETS: readonly PalletSpec[] = [
  { id: "eur", name: "EUR / EPAL (120×80 cm)", lengthCm: 120, widthCm: 80, baseHeightCm: 14.4, tareKg: 25 },
  { id: "gma", name: "GMA US (48×40 in)", lengthCm: 121.9, widthCm: 101.6, baseHeightCm: 15.2, tareKg: 22 },
  { id: "iso", name: "ISO / Asia (120×100 cm)", lengthCm: 120, widthCm: 100, baseHeightCm: 15.0, tareKg: 25 },
  { id: "floor", name: "Floor-Loaded (No Pallet)", lengthCm: 0, widthCm: 0, baseHeightCm: 0, tareKg: 0 },
];

const CM_PER_IN = 2.54;
const KG_PER_LB = 0.45359237;
const HIGHWAY_DRAYAGE_CAP_KG = 19958; // ~44,000 lbs US 80k-GVW standard chassis limit
const round1 = (n: number) => Math.round(n * 10) / 10;
const round2 = (n: number) => Math.round(n * 100) / 100;

function cmToDisplay(cm: number, unit: GlobalUnitSystem): number {
  return unit === "metric" ? cm : cm / CM_PER_IN;
}
function displayToCm(val: number, unit: GlobalUnitSystem): number {
  return unit === "metric" ? val : val * CM_PER_IN;
}
function kgToDisplay(kg: number, unit: GlobalUnitSystem): number {
  return unit === "metric" ? kg : kg / KG_PER_LB;
}
function displayToKg(val: number, unit: GlobalUnitSystem): number {
  return unit === "metric" ? val : val * KG_PER_LB;
}

function best2DGrid(areaL: number, areaW: number, itemL: number, itemW: number, allowRotate: boolean) {
  if (itemL <= 0 || itemW <= 0) return { count: 0, cols: 0, rows: 0, rotated: false };
  const eps = 1e-4;
  const c1 = Math.floor((areaL + eps) / itemL);
  const r1 = Math.floor((areaW + eps) / itemW);
  const n1 = c1 * r1;
  if (!allowRotate) return { count: n1, cols: c1, rows: r1, rotated: false };

  const c2 = Math.floor((areaL + eps) / itemW);
  const r2 = Math.floor((areaW + eps) / itemL);
  const n2 = c2 * r2;
  return n2 > n1
    ? { count: n2, cols: c2, rows: r2, rotated: true }
    : { count: n1, cols: c1, rows: r1, rotated: false };
}

type ContainerLoadState = {
  unitSystem: GlobalUnitSystem;
  containerId: string;
  palletId: string;
  boxL: number;
  boxW: number;
  boxH: number;
  boxWt: number;
  boxQty: number;
  maxPalletHeight: number;
  allowRotate: boolean;
  doubleStack: boolean;
};

const INITIAL_CONTAINER_STATE: ContainerLoadState = {
  unitSystem: "metric",
  containerId: "40hc",
  palletId: "eur",
  boxL: 60,
  boxW: 40,
  boxH: 40,
  boxWt: 18,
  boxQty: 600,
  maxPalletHeight: 130,
  allowRotate: true,
  doubleStack: true,
};

const ContainerPalletLoadCalculator = () => {
  const [state, setState, clearState] = useToolStorage<ContainerLoadState>(
    "zaftys_global_container_load_v2",
    INITIAL_CONTAINER_STATE,
  );
  const {
    unitSystem,
    containerId,
    palletId,
    boxL,
    boxW,
    boxH,
    boxWt,
    boxQty,
    maxPalletHeight,
    allowRotate,
    doubleStack,
  } = state;

  const setContainerId = (v: string) => setState((p) => ({ ...p, containerId: v }));
  const setPalletId = (v: string) => setState((p) => ({ ...p, palletId: v }));
  const setBoxL = (v: number) => setState((p) => ({ ...p, boxL: displayToCm(v, p.unitSystem) }));
  const setBoxW = (v: number) => setState((p) => ({ ...p, boxW: displayToCm(v, p.unitSystem) }));
  const setBoxH = (v: number) => setState((p) => ({ ...p, boxH: displayToCm(v, p.unitSystem) }));
  const setBoxWt = (v: number) => setState((p) => ({ ...p, boxWt: displayToKg(v, p.unitSystem) }));
  const setBoxQty = (v: number) => setState((p) => ({ ...p, boxQty: v }));
  const setMaxPalletHeight = (v: number) =>
    setState((p) => ({ ...p, maxPalletHeight: displayToCm(v, p.unitSystem) }));
  const setAllowRotate = (v: boolean) => setState((p) => ({ ...p, allowRotate: v }));
  const setDoubleStack = (v: boolean) => setState((p) => ({ ...p, doubleStack: v }));

  // Stored dimensions & weight stay canonical in cm & kg — toggling units causes zero rounding drift!
  const handleUnitChange = (next: GlobalUnitSystem) => {
    if (next === unitSystem) return;
    setState((p) => ({ ...p, unitSystem: next }));
  };

  const container = CONTAINERS.find((c) => c.id === containerId) ?? CONTAINERS[2];
  const pallet = PALLETS.find((p) => p.id === palletId) ?? PALLETS[0];

  const calc = useMemo(() => {
    const lCm = Math.max(0.1, boxL);
    const wCm = Math.max(0.1, boxW);
    const hCm = Math.max(0.1, boxH);
    const wtKg = Math.max(0, boxWt);
    const maxPalHCm = Math.max(20, maxPalletHeight);
    const qty = Math.max(1, Math.floor(boxQty || 1));

    const isFloorLoaded = pallet.id === "floor";

    if (isFloorLoaded) {
      const floorGrid = best2DGrid(container.lengthCm, container.widthCm, lCm, wCm, allowRotate);
      const doorExceeds =
        hCm > container.doorHeightCm + 0.01 ||
        Math.min(lCm, wCm) > container.doorWidthCm + 0.01;
      const layers = doorExceeds ? 0 : Math.max(0, Math.floor(container.heightCm / hCm));
      const maxBoxes = floorGrid.count * layers;
      const loadedBoxes = Math.min(qty, maxBoxes);
      const totalBoxCbm = (lCm * wCm * hCm * loadedBoxes) / 1_000_000;
      const totalWtKg = loadedBoxes * wtKg;
      const volPct = (totalBoxCbm / container.maxCbm) * 100;
      const wtPct = (totalWtKg / container.maxPayloadKg) * 100;
      const highwayDrayageWarning =
        container.id !== "53dv" && totalWtKg > HIGHWAY_DRAYAGE_CAP_KG && totalWtKg <= container.maxPayloadKg;

      return {
        isFloorLoaded: true,
        boxesPerLayer: floorGrid.count,
        layersPerUnit: layers,
        boxesPerPallet: maxBoxes,
        floorUnits: floorGrid.count,
        gridCols: floorGrid.cols,
        gridRows: floorGrid.rows,
        stackTiers: layers,
        maxUnits: floorGrid.count,
        unitsNeeded: 0,
        maxBoxes,
        loadedBoxes,
        overflowBoxes: Math.max(0, qty - maxBoxes),
        totalBoxCbm,
        totalWtKg,
        volPct,
        wtPct,
        overweight: totalWtKg > container.maxPayloadKg,
        highwayDrayageWarning,
        doorExceeds,
        palletHeightCm: 0,
      };
    }

    // Stage 1: Boxes -> Pallet (cap usable pallet height by container door opening too)
    const palletGrid = best2DGrid(pallet.lengthCm, pallet.widthCm, lCm, wCm, allowRotate);
    const maxClearH = Math.min(maxPalHCm, container.doorHeightCm);
    const usableH = Math.max(0, maxClearH - pallet.baseHeightCm);
    const layersPerPallet = Math.max(0, Math.floor(usableH / hCm));
    const boxesPerPallet = palletGrid.count * layersPerPallet;
    const actualPalletHeightCm = pallet.baseHeightCm + layersPerPallet * hCm;

    // Stage 2: Pallets -> Container
    const cGrid = best2DGrid(container.lengthCm, container.widthCm, pallet.lengthCm, pallet.widthCm, true);
    // Use verified standard / pinwheel floor counts; avoid 0 mm clearance over-packing on 53dv.
    const standardFloorPallets =
      pallet.id === "eur"
        ? container.id === "53dv"
          ? container.floorEur
          : Math.max(cGrid.count, container.floorEur)
        : pallet.id === "gma"
          ? container.id === "53dv"
            ? container.floorGma
            : Math.max(cGrid.count, container.floorGma)
          : pallet.id === "iso"
            ? Math.max(cGrid.count, container.floorIso)
            : cGrid.count;

    const canDoubleStack =
      doubleStack &&
      actualPalletHeightCm > 0 &&
      actualPalletHeightCm * 2 + 5 <= container.heightCm &&
      actualPalletHeightCm * 2 <= container.doorHeightCm;
    const stackTiers = canDoubleStack ? 2 : 1;
    const maxPallets = standardFloorPallets * stackTiers;
    const maxBoxes = boxesPerPallet * maxPallets;
    const loadedBoxes = Math.min(qty, maxBoxes);
    const palletsUsed = boxesPerPallet > 0 ? Math.ceil(loadedBoxes / boxesPerPallet) : 0;

    const totalBoxCbm = (lCm * wCm * hCm * loadedBoxes) / 1_000_000;
    const totalWtKg = loadedBoxes * wtKg + palletsUsed * pallet.tareKg;
    const volPct = (totalBoxCbm / container.maxCbm) * 100;
    const wtPct = (totalWtKg / container.maxPayloadKg) * 100;
    const highwayDrayageWarning =
      container.id !== "53dv" && totalWtKg > HIGHWAY_DRAYAGE_CAP_KG && totalWtKg <= container.maxPayloadKg;

    return {
      isFloorLoaded: false,
      boxesPerLayer: palletGrid.count,
      layersPerUnit: layersPerPallet,
      boxesPerPallet,
      floorUnits: standardFloorPallets,
      gridCols: Math.max(2, Math.ceil(standardFloorPallets / 2)),
      gridRows: 2,
      stackTiers,
      maxUnits: maxPallets,
      unitsNeeded: palletsUsed,
      maxBoxes,
      loadedBoxes,
      overflowBoxes: Math.max(0, qty - maxBoxes),
      totalBoxCbm,
      totalWtKg,
      volPct,
      wtPct,
      overweight: totalWtKg > container.maxPayloadKg,
      highwayDrayageWarning,
      doorExceeds: false,
      palletHeightCm: actualPalletHeightCm,
    };
  }, [container, pallet, boxL, boxW, boxH, boxWt, boxQty, maxPalletHeight, allowRotate, doubleStack]);

  const handleReset = () => {
    clearState();
  };

  const summaryText = [
    `ZAFTYS Container & Pallet Load Plan, ${container.name}`,
    `Pallet Mode: ${pallet.name} | Stack Tiers: ${calc.stackTiers}`,
    `Loaded Cartons: ${calc.loadedBoxes} / ${Math.max(1, boxQty)} (Max Capacity: ${calc.maxBoxes})`,
    !calc.isFloorLoaded ? `Pallets Used: ${calc.unitsNeeded} / ${calc.maxUnits} max` : "",
    `Cargo Volume: ${round2(calc.totalBoxCbm)} CBM (${round1(calc.volPct)}% of ${container.maxCbm} CBM)`,
    `Gross Weight (incl. pallets): ${Math.round(calc.totalWtKg)} kg (${round1(calc.wtPct)}% of ${container.maxPayloadKg} kg)`,
    calc.overweight ? "WARNING: Exceeds container max payload weight." : "",
    calc.overflowBoxes > 0 ? `WARNING: ${calc.overflowBoxes} carton(s) overflow, additional container required.` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: "zaftys-container-pallet-load-plan.pdf",
      title: `Container & Pallet Load Plan (${container.name})`,
      subtitle: `${pallet.name} · ${calc.stackTiers} tier(s)`,
      badge: "ZAFTYS Global Tools",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      sections: [
        {
          heading: "Equipment & Cargo Summary",
          rows: [
            ["Container", `${container.name} (${container.lengthCm}×${container.widthCm}×${container.heightCm} cm)`],
            ["Pallet Standard", pallet.name],
            ["Carton Size", `${round2(cmToDisplay(boxL, unitSystem))}×${round2(cmToDisplay(boxW, unitSystem))}×${round2(cmToDisplay(boxH, unitSystem))} ${unitSystem === "metric" ? "cm" : "in"} (${round2(kgToDisplay(boxWt, unitSystem))} ${unitSystem === "metric" ? "kg" : "lbs"})`],
            ["Cartons Loaded", `${calc.loadedBoxes} of ${Math.max(1, boxQty)} requested (Max: ${calc.maxBoxes})`],
            ...(calc.isFloorLoaded ? [] : [["Pallets Used", `${calc.unitsNeeded} of ${calc.maxUnits} max (${calc.boxesPerPallet} cartons/pallet)`] as [string, string]]),
            ["Volume Utilization", `${round2(calc.totalBoxCbm)} CBM (${round1(calc.volPct)}%)`],
            ["Payload Utilization", `${Math.round(calc.totalWtKg)} kg (${round1(calc.wtPct)}% of ${container.maxPayloadKg} kg)`],
          ],
        },
      ],
      notes: [
        calc.overweight
          ? "WARNING: Estimated gross weight exceeds container max payload. Reduce cartons or split across containers."
          : "Gross weight is within standard container CSC / highway payload limits.",
        ...(calc.overflowBoxes > 0
          ? [`WARNING: ${calc.overflowBoxes} carton(s) do not fit in a single ${container.name}, split across multiple containers.`]
          : []),
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="container-pallet-load-calculator"
      name="Container & Pallet Load Calculator"
      seoTitle="Free 20ft, 40ft & 53ft Container Load Calculator | ZAFTYS"
      seoDescription="Calculate how many cartons fit on EUR, GMA 48x40, or ISO pallets and inside 20ft, 40ft, 40ft HC, and 53ft Dry Van containers with payload checks."
      h1="Container & Pallet Load Calculator (20ft, 40ft, 40ft HC & 53ft)"
      subtitle="Optimize carton-to-pallet stacking and container floor utilization across EUR, GMA 48×40, and ISO pallets with instant cube-out vs. weight-out alerts."
      unitSystem={unitSystem}
      onUnitSystemChange={handleUnitChange}
      guideSections={[
        {
          heading: "How 2-Stage Pallet & Container Optimization Works",
          paragraphs: [
            "Export shippers lose up to 15–22% of container space when cartons aren't matched to pallet footprints. This calculator first packs your cartons onto EUR (1200×800 mm), GMA (48×40 in), or ISO (1200×1000 mm) pallets with optional 90-degree rotation, then fits those pallets onto the container floor.",
            "If you select a 40ft High Cube (2.69m internal height) and your pallet height is 1.30m or less, double-stacking doubles your floor capacity from 20–24 pallets up to 40–48 pallets, subject to the container's ~26,500 kg payload limit.",
          ],
        },
        {
          heading: "Cube-Out vs. Weight-Out in Ocean & US Road Freight",
          paragraphs: [
            "Dense cargo (metals, liquids, tiles) hits the container's maximum payload weight before filling the cubic volume ('Weight-Out'). Notice that a 20ft container actually carries slightly more payload (~28,200 kg) than a 40ft (~26,700 kg), while a 53ft US Dry Van is capped at ~45,000 lbs (20,412 kg) by US highway axle laws.",
          ],
        },
      ]}
      faqs={[
        {
          question: "How many EUR vs GMA pallets fit in a 40ft container?",
          answer: "A 40ft ISO container fits 23–24 EUR pallets (1200×800 mm) or 20 GMA pallets (48×40 in) on a single floor tier. A 40ft High Cube allows double-stacking if total stacked height is under 2.69 m.",
        },
        {
          question: "Why does a 53ft Dry Van have a lower max payload than a 20ft container?",
          answer: "US interstate highway bridge and axle laws cap total tractor-trailer gross weight at 80,000 lbs, leaving roughly 44,000–45,000 lbs (~20,412 kg) for cargo inside a 53ft Dry Van.",
        },
      ]}
      relatedLinks={[
        { label: "LCL vs FCL Landed Cost", to: paths.globalToolsMap.landedCostLclFclCalculator, kind: "Tool" },
        { label: "Packing List Generator", to: paths.globalToolsMap.packingListGenerator, kind: "Tool" },
        { label: "CBM & DIM Weight Tool", to: paths.globalToolsMap.cbmDimWeightCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        {/* Container & Pallet Selectors */}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300">
              1. Select Container / Trailer
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {CONTAINERS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={containerId === c.id}
                  onClick={() => setContainerId(c.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                    containerId === c.id
                      ? "border-sky-400 bg-sky-500/20 text-white"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25"
                  }`}
                >
                  <div className="font-bold">{c.name}</div>
                  <div className="text-[10px] text-slate-400">{c.maxCbm} CBM</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300">
              2. Select Pallet Standard
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PALLETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={palletId === p.id}
                  onClick={() => setPalletId(p.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                    palletId === p.id
                      ? "border-sky-400 bg-sky-500/20 text-white"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25"
                  }`}
                >
                  <div className="font-bold">{p.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Carton Inputs */}
        <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:grid-cols-6">
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">
              Box L ({unitSystem === "metric" ? "cm" : "in"})
            </span>
            <ToolNumberInput min={0.1} value={round2(cmToDisplay(boxL, unitSystem))} onValueChange={setBoxL} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">
              Box W ({unitSystem === "metric" ? "cm" : "in"})
            </span>
            <ToolNumberInput min={0.1} value={round2(cmToDisplay(boxW, unitSystem))} onValueChange={setBoxW} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">
              Box H ({unitSystem === "metric" ? "cm" : "in"})
            </span>
            <ToolNumberInput min={0.1} value={round2(cmToDisplay(boxH, unitSystem))} onValueChange={setBoxH} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">
              Wt ({unitSystem === "metric" ? "kg" : "lbs"})
            </span>
            <ToolNumberInput min={0} value={round2(kgToDisplay(boxWt, unitSystem))} onValueChange={setBoxWt} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Qty (Cartons)</span>
            <ToolNumberInput min={1} integer emptyFallback={1} value={boxQty} onValueChange={setBoxQty} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">
              Max Pallet H ({unitSystem === "metric" ? "cm" : "in"})
            </span>
            <ToolNumberInput min={8} disabled={calc.isFloorLoaded} value={round1(cmToDisplay(maxPalletHeight, unitSystem))} onValueChange={setMaxPalletHeight} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white disabled:opacity-40" />
          </label>
          <div className="col-span-2 flex flex-wrap items-center gap-4 pt-1 sm:col-span-6">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
              <input type="checkbox" checked={allowRotate} onChange={(e) => setAllowRotate(e.target.checked)} className="h-3.5 w-3.5" />
              Allow 90° Carton Rotation
            </label>
            {!calc.isFloorLoaded ? (
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                <input type="checkbox" checked={doubleStack} onChange={(e) => setDoubleStack(e.target.checked)} className="h-3.5 w-3.5" />
                Double-Stack Pallets (if height fits)
              </label>
            ) : null}
          </div>
        </div>

        {/* Results + Top-Down Floor Plan */}
        <div className="rounded-xl border border-sky-400/30 bg-slate-950/75 p-4 sm:p-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Cartons Loaded</div>
              <div className="mt-1 text-xl font-bold text-white">{calc.loadedBoxes} / {boxQty}</div>
              <div className="text-xs text-slate-400">Max capacity: {calc.maxBoxes}</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">{calc.isFloorLoaded ? "Stack Layers" : "Pallets Used"}</div>
              <div className="mt-1 text-xl font-bold text-white">
                {calc.isFloorLoaded ? `${calc.stackTiers} layers` : `${calc.unitsNeeded} / ${calc.maxUnits}`}
              </div>
              <div className="text-xs text-slate-400">
                {calc.isFloorLoaded ? `${calc.boxesPerLayer}/layer` : `${calc.boxesPerPallet} boxes/pallet · ${calc.stackTiers} tier(s)`}
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Volume Fill</div>
              <div className="mt-1 text-xl font-bold text-sky-300">{round1(calc.volPct)}%</div>
              <div className="text-xs text-slate-400">{round2(calc.totalBoxCbm)} / {container.maxCbm} CBM</div>
            </div>
            <div className={`rounded-lg border p-3 ${calc.overweight ? "border-red-400/50 bg-red-500/15" : "border-white/10 bg-white/5"}`}>
              <div className="text-[11px] text-slate-300">Payload Weight</div>
              <div className="mt-1 text-xl font-bold text-white">{round1(calc.wtPct)}%</div>
              <div className="text-xs text-slate-400">{Math.round(calc.totalWtKg).toLocaleString()} / {container.maxPayloadKg.toLocaleString()} kg</div>
            </div>
          </div>
          {calc.doorExceeds ? (
            <div className="rounded-lg border border-red-400/50 bg-red-500/15 px-3.5 py-2.5 text-xs font-semibold text-red-200">
              DOOR CLEARANCE EXCEEDED: Crate dimensions exceed the {container.name} rear door aperture ({container.doorWidthCm} × {container.doorHeightCm} cm).
            </div>
          ) : null}
          {calc.highwayDrayageWarning ? (
            <div className="rounded-lg border border-amber-400/40 bg-amber-500/15 px-3.5 py-2.5 text-xs font-semibold text-amber-200">
              HIGHWAY DRAYAGE NOTE: Load ({Math.round(calc.totalWtKg).toLocaleString()} kg) is legal inside the ocean container CSC plate, but exceeds ~19,958 kg (44,000 lbs) standard 80k-GVW road axle limits - confirm tri-axle chassis / overweight drayage permit.
            </div>
          ) : null}
          {calc.overweight ? (
            <div className="rounded-lg border border-red-400/50 bg-red-500/15 px-3.5 py-2.5 text-xs font-semibold text-red-200">
              OVERWEIGHT: Gross load ({Math.round(calc.totalWtKg).toLocaleString()} kg) exceeds {container.name} max payload ({container.maxPayloadKg.toLocaleString()} kg). Reduce cartons or split across containers.
            </div>
          ) : null}
          {!calc.isFloorLoaded && calc.boxesPerPallet === 0 ? (
            <div className="rounded-lg border border-amber-400/40 bg-amber-500/15 px-3.5 py-2.5 text-xs font-semibold text-amber-200">
              Carton height exceeds usable pallet height (max pallet height minus pallet base). Increase max pallet height or check carton dimensions.
            </div>
          ) : null}

          {/* Visual Floor Plan Grid */}
          <div className="rounded-lg border border-white/10 bg-slate-900/80 p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>Top-Down Floor Layout ({container.name}, {container.lengthCm}×{container.widthCm} cm)</span>
              <span>
                {calc.floorUnits} floor positions
                {calc.floorUnits > 36 ? ` (showing 36 of ${calc.floorUnits})` : ""}
              </span>
            </div>
            <div className="grid gap-1 rounded border border-sky-400/30 bg-slate-950 p-2" style={{ gridTemplateColumns: `repeat(${Math.max(1, Math.min(16, calc.gridCols || 6))}, minmax(0, 1fr))` }}>
              {Array.from({ length: Math.min(36, Math.max(1, calc.floorUnits)) }).map((_, idx) => {
                const occupied = calc.isFloorLoaded
                  ? idx < calc.loadedBoxes
                  : idx < Math.min(calc.floorUnits, calc.unitsNeeded);
                return (
                  <div
                    key={idx}
                    className={`flex h-6 items-center justify-center rounded-sm border text-[9px] font-bold ${
                      occupied
                        ? "border-sky-400/60 bg-sky-500/30 text-sky-100"
                        : "border-white/10 bg-white/5 text-slate-500"
                    }`}
                  >
                    {calc.isFloorLoaded ? "B" : `P${idx + 1}`}
                  </div>
                );
              })}
            </div>
          </div>

          {calc.overflowBoxes > 0 ? (
            <p className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              {calc.overflowBoxes} cartons do not fit in a single {container.name}. Consider upgrading container size or floor-loading.
            </p>
          ) : null}
        </div>

        <ToolActionBar
          toolSlug="container-pallet-load-calculator"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onReset={handleReset}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
          <span>Next step: calculate chargeable weight or check US NMFC freight class.</span>
          <Link to={paths.globalToolsMap.cbmDimWeightCalculator} className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:underline">
            Open CBM & DIM Calculator <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </GlobalToolShell>
  );
};

export default ContainerPalletLoadCalculator;
