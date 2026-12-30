/**
 * Pure client-side calculation helpers for ZAFTYS Free Logistics Tools (/free-tools/*).
 * Zero server persistence; statutory references cited per docs/free-tools-spec.md.
 */

import { formatIstDateTime, getIstDateIso, parseIstDateTime } from "./ist-date";

export type UnitLength = "cm" | "mm" | "in" | "ft";

export function toFeet(value: number, unit: UnitLength): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  switch (unit) {
    case "ft":
      return value;
    case "in":
      return value / 12;
    case "cm":
      return value / 30.48;
    case "mm":
      return value / 304.8;
  }
}

/* -------------------------------------------------------------------------- */
/* Tool 2: 32ft Container & Truck Load Calculator                             */
/* -------------------------------------------------------------------------- */

export type TruckDeckSpec = {
  id: string;
  label: string;
  lengthFt: number;
  widthFt: number;
  heightFt: number;
  /** Internal clear deck dimensions accounting for steel wall ribs and roof framing */
  clearLengthFt: number;
  clearWidthFt: number;
  clearHeightFt: number;
  dimsFt: string;
  grossCft: number;
  floorSqFt: number;
  typicalPayloadMt: number;
  freightPresetId: string;
};

export const indianContainerTrucks: readonly TruckDeckSpec[] = [
  { id: "14ft", label: "14 ft Eicher / Closed", lengthFt: 14, widthFt: 6.5, heightFt: 6.5, clearLengthFt: 13.6, clearWidthFt: 6.25, clearHeightFt: 6.25, dimsFt: "14 × 6.5 × 6.5 ft", grossCft: 591.5, floorSqFt: 91, typicalPayloadMt: 4, freightPresetId: "14ft" },
  { id: "17ft", label: "17 ft Closed Container", lengthFt: 17, widthFt: 7, heightFt: 7, clearLengthFt: 16.5, clearWidthFt: 6.75, clearHeightFt: 6.75, dimsFt: "17 × 7 × 7 ft", grossCft: 833, floorSqFt: 119, typicalPayloadMt: 5.5, freightPresetId: "17ft" },
  { id: "19ft", label: "19 ft Closed Container", lengthFt: 19, widthFt: 7, heightFt: 7, clearLengthFt: 18.5, clearWidthFt: 6.75, clearHeightFt: 6.75, dimsFt: "19 × 7 × 7 ft", grossCft: 931, floorSqFt: 133, typicalPayloadMt: 7, freightPresetId: "19ft" },
  { id: "20ft", label: "20 ft Container Truck", lengthFt: 20, widthFt: 7.5, heightFt: 7.5, clearLengthFt: 19.5, clearWidthFt: 7.2, clearHeightFt: 7.2, dimsFt: "20 × 7.5 × 7.5 ft", grossCft: 1125, floorSqFt: 150, typicalPayloadMt: 7.5, freightPresetId: "19ft" },
  { id: "22ft", label: "22 ft Container Truck", lengthFt: 22, widthFt: 7.5, heightFt: 7.5, clearLengthFt: 21.5, clearWidthFt: 7.2, clearHeightFt: 7.2, dimsFt: "22 × 7.5 × 7.5 ft", grossCft: 1237.5, floorSqFt: 165, typicalPayloadMt: 8, freightPresetId: "22ft" },
  { id: "24ft", label: "24 ft Container Truck", lengthFt: 24, widthFt: 8, heightFt: 8, clearLengthFt: 23.5, clearWidthFt: 7.87, clearHeightFt: 7.75, dimsFt: "24 × 8 × 8 ft", grossCft: 1536, floorSqFt: 192, typicalPayloadMt: 8.5, freightPresetId: "22ft" },
  { id: "32ft-sxl", label: "32 ft SXL (Single Axle)", lengthFt: 32, widthFt: 8, heightFt: 8, clearLengthFt: 31.5, clearWidthFt: 7.87, clearHeightFt: 7.75, dimsFt: "32 × 8 × 8 ft", grossCft: 2048, floorSqFt: 256, typicalPayloadMt: 8.5, freightPresetId: "32ft-sxl" },
  { id: "32ft-mxl", label: "32 ft MXL (Multi-Axle)", lengthFt: 32, widthFt: 8, heightFt: 8, clearLengthFt: 31.5, clearWidthFt: 7.87, clearHeightFt: 7.75, dimsFt: "32 × 8 × 8 ft", grossCft: 2048, floorSqFt: 256, typicalPayloadMt: 16, freightPresetId: "32ft-mxl" },
  { id: "32ft-hq", label: "32 ft High Cube (HQ)", lengthFt: 32, widthFt: 8, heightFt: 9.5, clearLengthFt: 31.5, clearWidthFt: 7.87, clearHeightFt: 9.2, dimsFt: "32 × 8 × 9.5 ft", grossCft: 2432, floorSqFt: 256, typicalPayloadMt: 15, freightPresetId: "32ft-mxl" },
];

export type CargoSkuItem = {
  id: string;
  name: string;
  length: number;
  width: number;
  height: number;
  unit: UnitLength;
  qty: number;
  weightKgPerUnit: number;
  stackable: boolean;
  maxLayers: number;
};

export type TruckComparisonRow = {
  truck: TruckDeckSpec;
  volumeFillPct: number;
  weightFillPct: number;
  floorFillPct: number;
  truckFloorSqFt: number;
  usedFloorStacks: number;
  maxFloorStacks: number | null;
  grossDeckSqFt: number;
  effectiveSpacePct: number;
  heightExceeds: boolean;
  lengthExceeds: boolean;
  widthExceeds: boolean;
  doorExceeds: boolean;
  doorWidthFt: number;
  doorHeightFt: number;
  trucksNeeded: number;
  verdict:
    | "Best Fit"
    | "Fits"
    | "Tight Fit"
    | "Cube-Out"
    | "Weigh-Out"
    | "Height Exceeds"
    | "Dim Exceeds"
    | "Door Exceeds"
    | "Multi-Truck";
};

/** Closed-body door opening. 24 ft+ bodies use a 7.6 × 7.5 ft door; smaller bodies sit inside the box. */
export function truckDoorClearanceFt(t: TruckDeckSpec): { doorWidthFt: number; doorHeightFt: number } {
  const wideBody = t.lengthFt >= 24 && t.widthFt >= 8;
  const doorWidthFt = wideBody
    ? Math.min(t.widthFt, 7.6)
    : Math.min(t.widthFt, Number((t.widthFt * 0.96).toFixed(2)));
  const standardDoorHeight = wideBody && t.heightFt <= 8.2;
  const doorHeightFt = standardDoorHeight
    ? Math.min(t.heightFt, 7.5)
    : Math.min(t.heightFt, Number((t.heightFt * 0.96).toFixed(2)));
  return { doorWidthFt, doorHeightFt };
}

export function calculateMultiSkuLoad(params: {
  items: readonly CargoSkuItem[];
  packingEfficiencyPct: number;
  targetTruckId: string;
}) {
  const eff = Math.min(100, Math.max(50, params.packingEfficiencyPct)) / 100;

  let totalCft = 0;
  let totalWeightKg = 0;
  let totalFloorRequiredSqFt = 0;
  let maxUnitHeightFt = 0;
  let maxPlanLengthFt = 0;
  let maxPlanWidthFt = 0;
  let totalUnits = 0;

  const parsedItems = params.items.map((item) => {
    const lFt = toFeet(item.length, item.unit);
    const wFt = toFeet(item.width, item.unit);
    const hFt = toFeet(item.height, item.unit);
    const qty = Math.max(0, item.qty);
    totalUnits += qty;
    totalCft += lFt * wFt * hFt * qty;
    totalWeightKg += Math.max(0, item.weightKgPerUnit) * qty;
    if (qty > 0 && hFt > maxUnitHeightFt) maxUnitHeightFt = hFt;
    if (qty > 0) {
      const alongFt = Math.max(lFt, wFt);
      const acrossFt = Math.min(lFt, wFt);
      if (alongFt > maxPlanLengthFt) maxPlanLengthFt = alongFt;
      if (acrossFt > maxPlanWidthFt) maxPlanWidthFt = acrossFt;
    }

    const layers = item.stackable ? Math.max(1, item.maxLayers) : 1;
    const floorUnits = Math.ceil(qty / layers);
    totalFloorRequiredSqFt += lFt * wFt * floorUnits;
    return { lFt, wFt, hFt, qty, layers };
  });

  const totalCbm = totalCft / 35.3147;
  const totalWeightMt = totalWeightKg / 1000;
  const densityKgPerCft = totalCft > 0 ? totalWeightKg / totalCft : 0;

  const hasInvalidDims = params.items.some(
    (it) => it.qty > 0 && (it.length <= 0 || it.width <= 0 || it.height <= 0),
  );
  const isSingleSku = params.items.length === 1;

  const evaluateTruck = (t: TruckDeckSpec): TruckComparisonRow => {
    const door = truckDoorClearanceFt(t);
    const usableCft = t.grossCft * eff;
    const usableFloor = t.floorSqFt * eff;
    const volumeFillPct = usableCft > 0 ? (totalCft / usableCft) * 100 : 0;

    // Height-aware 2D floor footprint: cap stack layers to what physically fits under t.heightFt
    // and account for 2D grid fit across the deck width so wide non-nestable cargo isn't over-packed.
    let totalGridFraction = 0;
    let usedFloorStacks = 0;
    let singleSkuMaxFloorStacks: number | null = null;
    let rawFloorRequiredOnTruck = 0;
    let lengthExceeds = false;
    let widthExceeds = false;
    let doorExceeds = false;
    for (const it of parsedItems) {
      if (it.qty <= 0) continue;
      const maxFitLayers = it.hFt > 0 ? Math.max(1, Math.floor(t.clearHeightFt / it.hFt)) : 1;
      const effectiveLayers = Math.min(it.layers, maxFitLayers);
      const floorUnits = Math.ceil(it.qty / effectiveLayers);
      usedFloorStacks += floorUnits;

      const alongFt = Math.max(it.lFt, it.wFt);
      const acrossFt = Math.min(it.lFt, it.wFt);
      if (alongFt > t.clearLengthFt + 0.01) lengthExceeds = true;
      if (acrossFt > t.clearWidthFt + 0.01) widthExceeds = true;
      if (acrossFt > door.doorWidthFt + 0.01 || it.hFt > door.doorHeightFt + 0.01) doorExceeds = true;

      // Best 2D grid count per truck using realistic internal clear dimensions (with 90-degree floor rotation).
      const clearWidthFt = acrossFt > 2.5 ? Math.min(t.clearWidthFt, door.doorWidthFt) : t.clearWidthFt;
      const grid1 =
        it.lFt > 0 && it.wFt > 0
          ? Math.floor((t.clearLengthFt + 0.01) / it.lFt) * Math.floor((clearWidthFt + 0.01) / it.wFt)
          : 0;
      const grid2 =
        it.lFt > 0 && it.wFt > 0
          ? Math.floor((t.clearLengthFt + 0.01) / it.wFt) * Math.floor((clearWidthFt + 0.01) / it.lFt)
          : 0;
      const maxPerDeck2D = Math.max(grid1, grid2);
      const rawAreaSqFt = it.lFt * it.wFt * floorUnits;
      rawFloorRequiredOnTruck += rawAreaSqFt;

      if (isSingleSku && maxPerDeck2D > 0) {
        singleSkuMaxFloorStacks = maxPerDeck2D;
      }

      if (maxPerDeck2D > 0) {
        totalGridFraction += floorUnits / maxPerDeck2D;
      } else if (usableFloor > 0) {
        totalGridFraction += rawAreaSqFt / usableFloor;
      }
    }

    const floorFillPct = totalGridFraction * 100;
    const truckFloorSqFt = rawFloorRequiredOnTruck;
    const effectiveSpacePct = Math.max(volumeFillPct, floorFillPct);
    const weightFillPct = t.typicalPayloadMt > 0 ? (totalWeightMt / t.typicalPayloadMt) * 100 : 0;
    const heightExceeds = maxUnitHeightFt > t.clearHeightFt + 0.01;
    const maxPct = Math.max(effectiveSpacePct, weightFillPct);
    const trucksNeeded = Math.max(1, Math.ceil(maxPct / 100));

    let verdict: TruckComparisonRow["verdict"] = "Fits";
    if (lengthExceeds || widthExceeds) {
      verdict = "Dim Exceeds";
    } else if (heightExceeds) {
      verdict = "Height Exceeds";
    } else if (doorExceeds) {
      verdict = "Door Exceeds";
    } else if (trucksNeeded > 1) {
      if (effectiveSpacePct > 100 && weightFillPct <= 100) verdict = "Cube-Out";
      else if (weightFillPct > 100 && effectiveSpacePct <= 100) verdict = "Weigh-Out";
      else verdict = "Multi-Truck";
    } else if (maxPct >= 88) {
      verdict = "Tight Fit";
    }

    return {
      truck: t,
      volumeFillPct,
      weightFillPct,
      floorFillPct,
      truckFloorSqFt,
      usedFloorStacks,
      maxFloorStacks: singleSkuMaxFloorStacks,
      grossDeckSqFt: t.floorSqFt,
      effectiveSpacePct,
      heightExceeds,
      lengthExceeds,
      widthExceeds,
      doorExceeds,
      doorWidthFt: door.doorWidthFt,
      doorHeightFt: door.doorHeightFt,
      trucksNeeded,
      verdict,
    };
  };

  const pieceBlocked = (c: TruckComparisonRow) =>
    c.heightExceeds || c.lengthExceeds || c.widthExceeds || c.doorExceeds;
  const fitRank = (c: TruckComparisonRow) =>
    (c.lengthExceeds || c.widthExceeds || c.heightExceeds ? 2 : 0) + (c.doorExceeds ? 1 : 0);

  const comparisons = indianContainerTrucks.map(evaluateTruck);
  const bestSingle = comparisons.find(
    (c) => !pieceBlocked(c) && c.effectiveSpacePct <= 100 && c.weightFillPct <= 100,
  );
  if (bestSingle) {
    bestSingle.verdict = "Best Fit";
  }

  const targetRow =
    comparisons.find((c) => c.truck.id === params.targetTruckId) ?? comparisons[6];
  const recommendedRow =
    bestSingle ??
    comparisons.reduce((best, cur) => {
      const curRank = fitRank(cur);
      const bestRank = fitRank(best);
      if (curRank !== bestRank) return curRank < bestRank ? cur : best;
      if (cur.trucksNeeded !== best.trucksNeeded) return cur.trucksNeeded < best.trucksNeeded ? cur : best;
      return cur.truck.typicalPayloadMt > best.truck.typicalPayloadMt ? cur : best;
    }, comparisons[comparisons.length - 1]);

  let limitType: "Cube-Out (Volume/Floor Limited)" | "Weigh-Out (Weight Limited)" | "Balanced Fit" =
    "Balanced Fit";
  if (targetRow.effectiveSpacePct > targetRow.weightFillPct + 8) {
    limitType = "Cube-Out (Volume/Floor Limited)";
  } else if (targetRow.weightFillPct > targetRow.effectiveSpacePct + 8) {
    limitType = "Weigh-Out (Weight Limited)";
  }

  return {
    totalUnits,
    totalCft,
    totalCbm,
    totalWeightKg,
    totalWeightMt,
    totalFloorRequiredSqFt,
    truckFloorSqFt: targetRow.truckFloorSqFt,
    grossDeckSqFt: targetRow.grossDeckSqFt,
    usedFloorStacks: targetRow.usedFloorStacks,
    maxFloorStacks: targetRow.maxFloorStacks,
    hasInvalidDims,
    maxUnitHeightFt,
    maxPlanLengthFt,
    maxPlanWidthFt,
    densityKgPerCft,
    usableCft: targetRow.truck.grossCft * eff,
    usableFloorSqFt: targetRow.truck.floorSqFt * eff,
    targetRow,
    recommendedRow,
    comparisons,
    limitType,
  };
}

/* -------------------------------------------------------------------------- */
/* Tool 3: India Axle Load & GVW Limit Calculator (MoRTH S.O. 3467(E))        */
/* -------------------------------------------------------------------------- */

export type AxleGroupCap = {
  label: string;
  wheels: number;
  capMt: number;
};

export type AxleCategory = "LCV / ICV & Containers" | "Rigid Truck" | "Tractor-Trailer";

export type AxleConfigSpec = {
  id: string;
  label: string;
  shortLabel: string;
  category: AxleCategory;
  /** Common registered RC GVW/GCW in Indian market (MT) */
  gvwMt: number;
  /** Maximum MoRTH Annexure B statutory ceiling for this axle layout (MT) */
  morthStatutoryCapMt: number;
  typicalTareMt: number;
  tareBandLabel: string;
  pneumaticBonusMt: number;
  axleGroups: readonly AxleGroupCap[];
};

export const morthAxleConfigs: readonly AxleConfigSpec[] = [
  // 1. LCV / ICV & Closed Containers
  {
    id: "scv-4w",
    label: "SCV / Pickup (4-Wheeler, 3.5T)",
    shortLabel: "4W Pickup",
    category: "LCV / ICV & Containers",
    gvwMt: 3.5,
    morthStatutoryCapMt: 3.5,
    typicalTareMt: 1.6,
    tareBandLabel: "1.4-1.7 MT (Bolero Maxx / Pickup)",
    pneumaticBonusMt: 0,
    axleGroups: [
      { label: "Front Steer", wheels: 2, capMt: 1.5 },
      { label: "Rear Single", wheels: 2, capMt: 2.0 },
    ],
  },
  {
    id: "lcv-14ft",
    label: "14ft Eicher / LCV (6-Wheeler, 11.4T)",
    shortLabel: "14ft LCV",
    category: "LCV / ICV & Containers",
    gvwMt: 11.4,
    morthStatutoryCapMt: 12.0,
    typicalTareMt: 4.0,
    tareBandLabel: "3.5-4.4 MT (14-17ft Open / Closed)",
    pneumaticBonusMt: 0,
    axleGroups: [
      { label: "Front Steer", wheels: 2, capMt: 4.2 },
      { label: "Rear Single", wheels: 4, capMt: 7.2 },
    ],
  },
  {
    id: "icv-19ft",
    label: "17ft / 19ft / 20ft ICV (6-Wheeler, 14.25T)",
    shortLabel: "19ft ICV",
    category: "LCV / ICV & Containers",
    gvwMt: 14.25,
    morthStatutoryCapMt: 16.2,
    typicalTareMt: 5.3,
    tareBandLabel: "4.8-5.8 MT (19-20ft Closed / HSD)",
    pneumaticBonusMt: 0,
    axleGroups: [
      { label: "Front Steer", wheels: 2, capMt: 5.2 },
      { label: "Rear Single", wheels: 4, capMt: 9.05 },
    ],
  },
  {
    id: "mcv-22ft",
    label: "22ft / 24ft MCV (6-Wheeler, 16.2T)",
    shortLabel: "22ft MCV",
    category: "LCV / ICV & Containers",
    gvwMt: 16.2,
    morthStatutoryCapMt: 19.0,
    typicalTareMt: 6.5,
    tareBandLabel: "6.0-7.2 MT (22-24ft HSD / Closed)",
    pneumaticBonusMt: 0,
    axleGroups: [
      { label: "Front Steer", wheels: 2, capMt: 6.0 },
      { label: "Rear Single", wheels: 4, capMt: 10.2 },
    ],
  },
  {
    id: "cont-32sxl",
    label: "32ft SXL Container (6-Wheeler, 16.4T)",
    shortLabel: "32ft SXL",
    category: "LCV / ICV & Containers",
    gvwMt: 16.4,
    morthStatutoryCapMt: 19.0,
    typicalTareMt: 8.0,
    tareBandLabel: "7.5-8.5 MT (32x8x8 ft Steel Container -> 7.5-9T Payload)",
    pneumaticBonusMt: 0,
    axleGroups: [
      { label: "Front Steer", wheels: 2, capMt: 6.0 },
      { label: "Rear Single", wheels: 4, capMt: 10.4 },
    ],
  },
  {
    id: "cont-32mxl",
    label: "32ft MXL Container (10-Wheeler, 28.0T)",
    shortLabel: "32ft MXL",
    category: "LCV / ICV & Containers",
    gvwMt: 28.0,
    morthStatutoryCapMt: 28.5,
    typicalTareMt: 11.0,
    tareBandLabel: "10.5-11.8 MT (32x8x8 ft MXL -> 16-17.5T Payload)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Front Steer", wheels: 2, capMt: 7.0 },
      { label: "Rear Tandem", wheels: 8, capMt: 21.0 },
    ],
  },

  // 2. Heavy Rigid Trucks (6W to 18W)
  {
    id: "6w-2a",
    label: "2-Axle Rigid (6-Wheeler, 18.5T)",
    shortLabel: "6-Wheeler (18.5T)",
    category: "Rigid Truck",
    gvwMt: 18.5,
    morthStatutoryCapMt: 19.0,
    typicalTareMt: 6.5,
    tareBandLabel: "6.0-7.2 MT (Open HSD / Container)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Front Steer", wheels: 2, capMt: 7.0 },
      { label: "Rear Single", wheels: 4, capMt: 11.5 },
    ],
  },
  {
    id: "6w-19t",
    label: "2-Axle Heavy Rigid (6-Wheeler, 19.0T MoRTH Cap)",
    shortLabel: "6-Wheeler (19T)",
    category: "Rigid Truck",
    gvwMt: 19.0,
    morthStatutoryCapMt: 19.0,
    typicalTareMt: 6.8,
    tareBandLabel: "6.2-7.4 MT (Rated 7.0T Front + 11.5T Rear)",
    pneumaticBonusMt: 0,
    axleGroups: [
      { label: "Front Steer", wheels: 2, capMt: 7.0 },
      { label: "Rear Single", wheels: 4, capMt: 12.0 },
    ],
  },
  {
    id: "10w-3a",
    label: "3-Axle Rigid (10-Wheeler / Taurus, 28.0T)",
    shortLabel: "10-Wheeler",
    category: "Rigid Truck",
    gvwMt: 28.0,
    morthStatutoryCapMt: 28.5,
    typicalTareMt: 9.5,
    tareBandLabel: "9.0-10.0 MT (Open HSD) | 10.0-11.0 MT (Tipper)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Front Steer", wheels: 2, capMt: 7.0 },
      { label: "Rear Tandem", wheels: 8, capMt: 21.0 },
    ],
  },
  {
    id: "12w-4a",
    label: "4-Axle Rigid (12-Wheeler, 35.0T)",
    shortLabel: "12-Wheeler",
    category: "Rigid Truck",
    gvwMt: 35.0,
    morthStatutoryCapMt: 36.0,
    typicalTareMt: 10.8,
    tareBandLabel: "10.0-11.5 MT (Full HSD Body) | 11.5-13.0 MT (Tipper)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Twin Steer", wheels: 4, capMt: 14.0 },
      { label: "Rear Tandem", wheels: 8, capMt: 21.0 },
    ],
  },
  {
    id: "14w-5a",
    label: "5-Axle Rigid (14-Wheeler, 42.0T)",
    shortLabel: "14-Wheeler",
    category: "Rigid Truck",
    gvwMt: 42.0,
    morthStatutoryCapMt: 43.5,
    typicalTareMt: 12.2,
    tareBandLabel: "11.5-12.8 MT (Full HSD Body)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Twin Steer", wheels: 4, capMt: 14.0 },
      { label: "Lift / Pusher", wheels: 2, capMt: 7.0 },
      { label: "Rear Tandem", wheels: 8, capMt: 21.0 },
    ],
  },
  {
    id: "16w-5a",
    label: "5-Axle Rigid (16-Wheeler, 47.5T / 48T)",
    shortLabel: "16-Wheeler",
    category: "Rigid Truck",
    gvwMt: 47.5,
    morthStatutoryCapMt: 47.5,
    typicalTareMt: 13.5,
    tareBandLabel: "12.5-14.5 MT (HSD Haulage | Tipper up to 15.5 MT)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Twin Steer", wheels: 4, capMt: 15.0 },
      { label: "Single 4-Tyre", wheels: 4, capMt: 11.5 },
      { label: "Rear Tandem", wheels: 8, capMt: 21.0 },
    ],
  },
  {
    id: "18w-6a",
    label: "6-Axle Rigid (18-Wheeler, 49.0T Max Rigid)",
    shortLabel: "18-Wheeler",
    category: "Rigid Truck",
    gvwMt: 49.0,
    morthStatutoryCapMt: 49.0,
    typicalTareMt: 14.5,
    tareBandLabel: "13.5-15.0 MT (Heavy Rigid Hauler - 49T Legal Cap)",
    pneumaticBonusMt: 0,
    axleGroups: [
      { label: "Twin Steer", wheels: 4, capMt: 15.0 },
      { label: "Lift / Pusher", wheels: 6, capMt: 13.0 },
      { label: "Rear Tandem", wheels: 8, capMt: 21.0 },
    ],
  },

  // 3. Semi-Articulated Tractor-Trailers (30.5T to 55T)
  {
    id: "tr-3a",
    label: "3-Axle Tractor-Trailer (30.5T: 4x2 + 1-Axle)",
    shortLabel: "30.5T Trailer (3A)",
    category: "Tractor-Trailer",
    gvwMt: 30.5,
    morthStatutoryCapMt: 30.5,
    typicalTareMt: 10.0,
    tareBandLabel: "9.5-10.5 MT (Tractor ~6T + 1-Axle Trailer ~4T)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Tractor Steer", wheels: 2, capMt: 7.0 },
      { label: "Tractor Drive", wheels: 4, capMt: 12.0 },
      { label: "Trailer Single", wheels: 4, capMt: 11.5 },
    ],
  },
  {
    id: "tr-4a",
    label: "4-Axle Tractor-Trailer (39.5T / 40T: 4x2 + 2-Axle)",
    shortLabel: "40T Trailer (4A)",
    category: "Tractor-Trailer",
    gvwMt: 39.5,
    morthStatutoryCapMt: 40.0,
    typicalTareMt: 12.0,
    tareBandLabel: "11.5-12.5 MT (Tractor ~6T + 2-Axle Trailer ~6T)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Tractor Steer", wheels: 2, capMt: 7.0 },
      { label: "Tractor Drive", wheels: 4, capMt: 11.5 },
      { label: "Trailer Tandem", wheels: 8, capMt: 21.0 },
    ],
  },
  {
    id: "tr-4a-42",
    label: "4-Axle Tractor-Trailer (42.0T: 4x2 + 2 Spaced Axles)",
    shortLabel: "42T Trailer (4A)",
    category: "Tractor-Trailer",
    gvwMt: 42.0,
    morthStatutoryCapMt: 42.0,
    typicalTareMt: 12.3,
    tareBandLabel: "11.8-12.8 MT (4x2 Tractor + Wide-Spread 2-Axle)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Tractor Steer", wheels: 2, capMt: 7.0 },
      { label: "Tractor Drive", wheels: 4, capMt: 12.0 },
      { label: "Trailer 2 Spaced", wheels: 8, capMt: 23.0 },
    ],
  },
  {
    id: "tr-5a",
    label: "5-Axle Tractor-Trailer (45.5T / 46T: 4x2 + 3-Axle)",
    shortLabel: "46T Trailer (5A)",
    category: "Tractor-Trailer",
    gvwMt: 45.5,
    morthStatutoryCapMt: 46.0,
    typicalTareMt: 13.5,
    tareBandLabel: "13.0-14.0 MT (Tractor ~6.5T + 3-Axle Flatbed ~7T)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Tractor Steer", wheels: 2, capMt: 7.0 },
      { label: "Tractor Drive", wheels: 4, capMt: 11.5 },
      { label: "Trailer Tridem", wheels: 12, capMt: 27.0 },
    ],
  },
  {
    id: "tr-5a-49",
    label: "5-Axle Tractor-Trailer (49.0T: 6x4 + 2-Axle)",
    shortLabel: "49T Trailer (5A)",
    category: "Tractor-Trailer",
    gvwMt: 49.0,
    morthStatutoryCapMt: 49.5,
    typicalTareMt: 14.0,
    tareBandLabel: "13.5-14.5 MT (6x4 Tractor ~7.5T + 2-Axle Trailer ~6.5T)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Tractor Steer", wheels: 2, capMt: 7.0 },
      { label: "Tractor Tandem", wheels: 8, capMt: 21.0 },
      { label: "Trailer Tandem", wheels: 8, capMt: 21.0 },
    ],
  },
  {
    id: "tr-5a-51",
    label: "5-Axle Tractor-Trailer (51.5T: 6x4 + 2 Spaced Axles)",
    shortLabel: "51.5T Trailer (5A)",
    category: "Tractor-Trailer",
    gvwMt: 51.5,
    morthStatutoryCapMt: 51.5,
    typicalTareMt: 14.2,
    tareBandLabel: "13.8-14.8 MT (6x4 Tractor + 2 Spaced Trailer Axles)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Tractor Steer", wheels: 2, capMt: 7.0 },
      { label: "Tractor Tandem", wheels: 8, capMt: 21.5 },
      { label: "Trailer 2 Spaced", wheels: 8, capMt: 23.0 },
    ],
  },
  {
    id: "tr-6a",
    label: "6-Axle Tractor-Trailer (55.0T Max: 6x4 + 3-Axle)",
    shortLabel: "55T Trailer (6A)",
    category: "Tractor-Trailer",
    gvwMt: 55.0,
    morthStatutoryCapMt: 55.0,
    typicalTareMt: 14.0,
    tareBandLabel: "13.0-15.0 MT (Tractor ~7T + 40ft Flatbed ~7T -> 40-42T Payload)",
    pneumaticBonusMt: 0,
    axleGroups: [
      { label: "Tractor Steer", wheels: 2, capMt: 7.0 },
      { label: "Tractor Tandem", wheels: 8, capMt: 21.0 },
      { label: "Trailer Tridem", wheels: 12, capMt: 27.0 },
    ],
  },
];

export function calculateAxleGvw(params: {
  configId: string;
  pneumaticSuspension: boolean;
  tareMt: number;
  cargoMt: number;
  rcGvwOverrideMt?: number;
}) {
  const config = morthAxleConfigs.find((c) => c.id === params.configId) ?? morthAxleConfigs[8];
  const absoluteStatutoryCap = config.category === "Tractor-Trailer" ? 55.0 : 49.0;
  const pneumaticAdd = params.pneumaticSuspension ? config.pneumaticBonusMt : 0;

  // MoRTH statutory ceiling for this axle layout (hard statutory cap; pneumatic bonus never breaches it)
  const morthCeilingMt = Math.min(absoluteStatutoryCap, config.morthStatutoryCapMt);
  // Default operating GVW when no RC override is entered
  const defaultPermittedMt = Math.min(morthCeilingMt, config.gvwMt + pneumaticAdd);

  const rcCap =
    params.rcGvwOverrideMt && params.rcGvwOverrideMt > 0 ? params.rcGvwOverrideMt : null;
  const rcCappedByMorth = rcCap !== null && rcCap > morthCeilingMt;
  const legalGvwMt = rcCap !== null ? Math.min(rcCap, morthCeilingMt) : defaultPermittedMt;

  const tare = Math.max(0, params.tareMt);
  const cargo = Math.max(0, params.cargoMt);
  const netLegalPayloadMt = Math.max(0, legalGvwMt - tare);
  const grossLoadedMt = tare + cargo;
  const excessMt = Math.max(0, grossLoadedMt - legalGvwMt);
  const remainingHeadroomMt = Math.max(0, legalGvwMt - grossLoadedMt);
  const toleranceCapMt = legalGvwMt * 1.05;

  let status: "Legal" | "Within 5% Tolerance Risk Zone" | "Overloaded (Sec 194 Fine Exposure)" = "Legal";
  if (excessMt > 0.001 && grossLoadedMt <= toleranceCapMt) {
    status = "Within 5% Tolerance Risk Zone";
  } else if (grossLoadedMt > toleranceCapMt) {
    status = "Overloaded (Sec 194 Fine Exposure)";
  }

  // Section 194(1) MV Act (2019 amendment): ₹20,000 minimum + ₹2,000 per excess tonne
  // Epsilon guard avoids IEEE-754 drift (e.g., 29.2 - 28.2 = 1.0000000000000036 charging 2 MT)
  const baseFineInr = excessMt > 0.001 ? 20000 : 0;
  const excessTonnesBilled = excessMt > 0.001 ? Math.ceil(Math.max(0, excessMt - 1e-9)) : 0;
  const excessFineInr = excessTonnesBilled * 2000;
  const sec194FineInr = baseFineInr + excessFineInr;

  // Recommend smallest legal vehicle (sorted by GVW ascending, respecting RC derates & user tare)
  const sortedCandidates = [...morthAxleConfigs]
    .filter((c) => c.gvwMt > legalGvwMt)
    .sort((a, b) => a.gvwMt - b.gvwMt);

  const sameCategoryCandidates = sortedCandidates.filter((c) => c.category === config.category);
  const legalUpgrade =
    excessMt > 0.001
      ? sameCategoryCandidates.find((c) => c.gvwMt - Math.max(tare, c.typicalTareMt) >= cargo) ??
        sortedCandidates.find((c) => c.gvwMt - Math.max(tare, c.typicalTareMt) >= cargo) ??
        null
      : null;

  const exceedsMaxSingleTruck = excessMt > 0.001 && !legalUpgrade;

  return {
    config,
    morthCeilingMt,
    legalGvwMt,
    rcCappedByMorth,
    netLegalPayloadMt,
    grossLoadedMt,
    excessMt,
    remainingHeadroomMt,
    toleranceCapMt,
    status,
    baseFineInr,
    excessTonnesBilled,
    excessFineInr,
    sec194FineInr,
    legalUpgrade,
    exceedsMaxSingleTruck,
  };
}

/* -------------------------------------------------------------------------- */
/* Tool 4: Diesel Escalation & Freight Negative Adjustment Calculator         */
/* -------------------------------------------------------------------------- */

export function calculateDieselEscalation(params: {
  method: "weightage" | "kmpl";
  rateUnit?: "trip" | "km" | "mt";
  baseRate: number;
  baseDiesel: number;
  currentDiesel: number;
  fuelWeightagePct: number;
  distanceKm: number;
  kmpl: number;
  deadbandValue: number;
  deadbandMode?: "inr" | "pct";
  deadbandRule?: "full" | "excess";
  tripsPerMonth?: number;
  payloadMt?: number;
  ioclCity?: string;
  reviewCycle?: string;
  allowNegativeAdjustment?: boolean;
  capPct?: number;
  floorPct?: number;
}) {
  const rateUnit = params.rateUnit ?? "trip";
  const deadbandMode = params.deadbandMode ?? "inr";
  const deadbandRule = params.deadbandRule ?? "full";
  const allowNegative = params.allowNegativeAdjustment ?? true;
  const tripsPerMonth = Math.max(1, params.tripsPerMonth ?? 1);
  const payloadMt = Math.max(0.5, params.payloadMt ?? 16);
  const ioclCity = params.ioclCity?.trim() || "Origin City (IOCL Retail)";
  const reviewCycle = params.reviewCycle || "1st and 16th of every month";

  const dieselDelta = params.currentDiesel - params.baseDiesel;
  const dieselPctChange = params.baseDiesel > 0 ? (dieselDelta / params.baseDiesel) * 100 : 0;

  const thresholdInr =
    deadbandMode === "pct"
      ? (params.baseDiesel * Math.max(0, params.deadbandValue)) / 100
      : Math.max(0, params.deadbandValue);

  const evalAtDiesel = (price: number) => {
    const stepDelta = price - params.baseDiesel;
    const stepTriggered =
      Math.abs(stepDelta) + 1e-9 >= thresholdInr &&
      thresholdInr >= 0 &&
      (allowNegative || stepDelta >= 0);
    const effDelta = !stepTriggered
      ? 0
      : deadbandRule === "excess"
        ? Math.sign(stepDelta) * Math.max(0, Math.abs(stepDelta) - thresholdInr)
        : stepDelta;

    let dInr = 0;
    let dPct = 0;
    if (stepTriggered && params.baseDiesel > 0) {
      if (params.method === "weightage") {
        dPct = (effDelta / params.baseDiesel) * (params.fuelWeightagePct / 100) * 100;
        dInr = params.baseRate * (dPct / 100);
      } else if (params.kmpl > 0) {
        if (rateUnit === "km") {
          dInr = effDelta / params.kmpl;
        } else if (rateUnit === "mt") {
          dInr = ((params.distanceKm / params.kmpl) * effDelta) / payloadMt;
        } else {
          dInr = (params.distanceKm / params.kmpl) * effDelta;
        }
        dPct = params.baseRate > 0 ? (dInr / params.baseRate) * 100 : 0;
      }
      if (typeof params.capPct === "number" && params.capPct > 0 && dPct > params.capPct) {
        dPct = params.capPct;
        dInr = params.baseRate * (dPct / 100);
      }
      if (typeof params.floorPct === "number" && params.floorPct < 0 && dPct < params.floorPct) {
        dPct = params.floorPct;
        dInr = params.baseRate * (dPct / 100);
      }
    }

    const rawRevised = params.baseRate + dInr;
    const revRate = Math.max(0, rawRevised);
    if (rawRevised < 0 && params.baseRate > 0) {
      dInr = revRate - params.baseRate;
      dPct = (dInr / params.baseRate) * 100;
    }
    return { triggered: stepTriggered, deltaInr: dInr, deltaPct: dPct, revisedRate: revRate };
  };

  const primary = evalAtDiesel(params.currentDiesel);
  const { triggered, deltaInr, deltaPct, revisedRate } = primary;

  const perTripDeltaInr =
    rateUnit === "km"
      ? deltaInr * params.distanceKm
      : rateUnit === "mt"
        ? deltaInr * payloadMt
        : deltaInr;
  const monthlyDeltaInr = perTripDeltaInr * tripsPerMonth;
  const annualDeltaInr = monthlyDeltaInr * 12;

  const adjustmentType:
    | "Fuel Escalation (+)"
    | "Freight Negative Adjustment (−)"
    | "No Change (Within Deadband)" =
    !triggered || Math.abs(deltaInr) < 0.01
      ? "No Change (Within Deadband)"
      : deltaInr > 0
        ? "Fuel Escalation (+)"
        : "Freight Negative Adjustment (−)";

  const safeDeadbandVal = Math.max(0, params.deadbandValue);
  const unitLabel = rateUnit === "trip" ? "/trip" : rateUnit === "km" ? "/km" : "/MT";
  const deadbandLabel =
    deadbandMode === "pct"
      ? `±${safeDeadbandVal.toFixed(1)}%`
      : `±₹${safeDeadbandVal.toFixed(2)}/L`;

  const deltaTermText =
    deadbandRule === "excess"
      ? "the diesel movement exceeding the deadband"
      : "(Current Diesel - Base Diesel)";

  const kmplFormulaText =
    rateUnit === "km"
      ? `(${deltaTermText} ÷ ${params.kmpl} km/L)`
      : rateUnit === "mt"
        ? `(((${params.distanceKm} km ÷ ${params.kmpl} km/L) × ${deltaTermText}) ÷ ${payloadMt} MT)`
        : `((${params.distanceKm} km ÷ ${params.kmpl} km/L) × ${deltaTermText})`;

  const directionText = allowNegative
    ? "upwards (escalation) or downwards (negative adjustment)"
    : "upwards only (fuel escalation; no downward reduction below base rate)";

  const capFloorParts: string[] = [];
  if (typeof params.capPct === "number" && params.capPct > 0) {
    capFloorParts.push(`capped at +${params.capPct}%`);
  }
  if (allowNegative && typeof params.floorPct === "number" && params.floorPct < 0) {
    capFloorParts.push(`floored at ${params.floorPct}%`);
  }
  const capFloorNote = capFloorParts.length > 0 ? ` Adjustments are ${capFloorParts.join(" and ")}.` : "";
  const gstNote = " All revised freight rates are exclusive of applicable GST (SAC 996511).";

  const clauseText =
    params.method === "weightage"
      ? `Diesel Escalation & Negative Adjustment Clause: Base freight rate of ₹${params.baseRate.toLocaleString("en-IN")}${unitLabel} is benchmarked to IOCL retail diesel price in ${ioclCity} at ₹${params.baseDiesel.toFixed(2)}/L, reviewed on the ${reviewCycle}. Whenever the reviewed diesel price moves by ${deadbandLabel} or more, the freight rate shall revise ${directionText} using ${params.fuelWeightagePct}% fuel weightage (${deadbandRule === "excess" ? "on the movement exceeding deadband" : "on the full diesel delta"}): Revised Rate = Base Rate × [1 + (${deltaTermText} / Base Diesel) × ${params.fuelWeightagePct}%].${capFloorNote}${gstNote}`
      : `Diesel Escalation & Negative Adjustment Clause: Base freight rate of ₹${params.baseRate.toLocaleString("en-IN")}${unitLabel}${rateUnit === "km" ? "" : ` for ${params.distanceKm} km`}${rateUnit === "mt" ? ` (${payloadMt} MT payload)` : ""} is benchmarked to IOCL retail diesel in ${ioclCity} at ₹${params.baseDiesel.toFixed(2)}/L at an agreed mileage of ${params.kmpl} km/L, reviewed on the ${reviewCycle}. For any diesel movement of ${deadbandLabel} or more (${deadbandRule === "excess" ? "excess above deadband" : "full delta once triggered"}), freight adjusts ${directionText} by ${kmplFormulaText}.${capFloorNote}${gstNote}`;

  // Sensitivity ladder (-6, -4, -2, 0, +2, +4, +6 INR/L) using the exact same evalAtDiesel engine
  const sensitivitySteps = [-6, -4, -2, 0, 2, 4, 6].map((step) => {
    const simDiesel = Math.max(0.01, params.baseDiesel + step);
    const sim = evalAtDiesel(simDiesel);
    return {
      step,
      dieselPrice: simDiesel,
      deltaInr: sim.deltaInr,
      revisedRate: sim.revisedRate,
    };
  });

  return {
    dieselDelta,
    dieselPctChange,
    triggered,
    deltaInr,
    deltaPct,
    revisedRate,
    monthlyDeltaInr,
    annualDeltaInr,
    adjustmentType,
    clauseText,
    sensitivitySteps,
  };
}

/* -------------------------------------------------------------------------- */
/* Tool 5: India Truck Freight Rate & PTKM Calculator                         */
/* -------------------------------------------------------------------------- */

export type FreightClassPreset = {
  id: string;
  label: string;
  kmpl: number;
  payloadMt: number;
  tollPerKm: number;
  fixedPerDayInr: number;
};

export const freightRatePresets: readonly FreightClassPreset[] = [
  { id: "pickup-4w", label: "4W Pickup / SCV (1.5T)", kmpl: 12.0, payloadMt: 1.5, tollPerKm: 1.4, fixedPerDayInr: 1200 },
  { id: "14ft", label: "14 ft Eicher (4–5T)", kmpl: 6.5, payloadMt: 4.5, tollPerKm: 2.2, fixedPerDayInr: 2200 },
  { id: "17ft", label: "17 ft Closed (6–7T)", kmpl: 6.0, payloadMt: 6.5, tollPerKm: 2.5, fixedPerDayInr: 2500 },
  { id: "19ft", label: "19 ft / 20 ft (7–8T)", kmpl: 5.5, payloadMt: 7.5, tollPerKm: 2.8, fixedPerDayInr: 2800 },
  { id: "22ft", label: "22 ft / 24 ft (9–10T)", kmpl: 5.0, payloadMt: 9.5, tollPerKm: 3.1, fixedPerDayInr: 3100 },
  { id: "32ft-sxl", label: "32 ft SXL (8.5T)", kmpl: 4.5, payloadMt: 8.5, tollPerKm: 3.5, fixedPerDayInr: 3500 },
  { id: "32ft-mxl", label: "32 ft MXL (16T)", kmpl: 3.6, payloadMt: 16, tollPerKm: 4.5, fixedPerDayInr: 4600 },
  { id: "10w", label: "10-Wheeler Taurus (18.5T)", kmpl: 3.5, payloadMt: 18.5, tollPerKm: 4.2, fixedPerDayInr: 4500 },
  { id: "12w", label: "12-Wheeler (24T)", kmpl: 3.2, payloadMt: 24, tollPerKm: 4.8, fixedPerDayInr: 5200 },
  { id: "14w", label: "14-Wheeler (29.5T)", kmpl: 2.9, payloadMt: 29.5, tollPerKm: 5.2, fixedPerDayInr: 5800 },
  { id: "16w", label: "16-Wheeler (34T)", kmpl: 2.7, payloadMt: 34, tollPerKm: 5.4, fixedPerDayInr: 6200 },
  { id: "40ft", label: "40 ft Flatbed / 46T Trailer (32T)", kmpl: 2.7, payloadMt: 32, tollPerKm: 5.5, fixedPerDayInr: 6500 },
  { id: "55t-trailer", label: "55T 6-Axle Heavy Trailer (41T)", kmpl: 2.4, payloadMt: 41, tollPerKm: 6.2, fixedPerDayInr: 7600 },
];

export const popularIndianCorridors = [
  { label: "Nagpur → Pune", km: 710 },
  { label: "Mumbai → Delhi", km: 1420 },
  { label: "Pune → Bengaluru", km: 840 },
  { label: "Ahmedabad → Mumbai", km: 530 },
  { label: "Chennai → Hyderabad", km: 630 },
] as const;

export function calculateFreightRate(params: {
  distanceKm: number;
  dieselPriceInr: number;
  kmpl: number;
  payloadMt: number;
  tollInr: number;
  driverAndMiscInr: number;
  tripDays: number;
  fixedPerDayInr: number;
  emptyReturnPct: number;
  marginPct: number;
  compareQuoteInr?: number;
}) {
  const distance = Math.max(1, params.distanceKm);
  const kmpl = Math.max(0.5, params.kmpl);
  const dieselCost = (distance / kmpl) * Math.max(0, params.dieselPriceInr);
  const fixedCost = Math.max(1, params.tripDays) * Math.max(0, params.fixedPerDayInr);
  const tollAndCrew = Math.max(0, params.tollInr) + Math.max(0, params.driverAndMiscInr);
  const directCost = dieselCost + tollAndCrew + fixedCost;
  const emptyReturnBuffer = directCost * (Math.min(100, Math.max(0, params.emptyReturnPct)) / 100);
  const totalBaseCost = directCost + emptyReturnBuffer;
  const marginPctClamped = Math.min(80, Math.max(0, params.marginPct));
  const midQuote = marginPctClamped > 0 ? totalBaseCost / (1 - marginPctClamped / 100) : totalBaseCost;
  const marginInr = midQuote - totalBaseCost;
  const lowQuote = Math.max(totalBaseCost, midQuote * 0.94);
  const highQuote = midQuote * 1.07;
  const ratePerKm = midQuote / distance;
  const ratePerMt = params.payloadMt > 0 ? midQuote / params.payloadMt : 0;
  const ptkm = params.payloadMt > 0 ? midQuote / (params.payloadMt * distance) : 0;

  let quoteComparison: {
    quoteInr: number;
    diffInr: number;
    diffPct: number;
    impliedMarginPct: number;
    verdict: "Below Cost" | "Thin Margin (Below Band)" | "Fair Market Band" | "Above Benchmark";
  } | null = null;

  if (params.compareQuoteInr && params.compareQuoteInr > 0) {
    const diffInr = params.compareQuoteInr - midQuote;
    const diffPct = midQuote > 0 ? (diffInr / midQuote) * 100 : 0;
    const impliedMarginPct = ((params.compareQuoteInr - totalBaseCost) / params.compareQuoteInr) * 100;
    const verdict =
      params.compareQuoteInr < totalBaseCost
        ? "Below Cost"
        : params.compareQuoteInr < lowQuote
          ? "Thin Margin (Below Band)"
          : params.compareQuoteInr <= highQuote
            ? "Fair Market Band"
            : "Above Benchmark";
    quoteComparison = { quoteInr: params.compareQuoteInr, diffInr, diffPct, impliedMarginPct, verdict };
  }

  return {
    dieselCost,
    tollAndCrew,
    fixedCost,
    emptyReturnBuffer,
    totalBaseCost,
    marginInr,
    lowQuote,
    midQuote,
    highQuote,
    ratePerKm,
    ratePerMt,
    ptkm,
    quoteComparison,
  };
}

/* -------------------------------------------------------------------------- */
/* Tool 6: e-Way Bill Validity Calculator (CGST Rule 138(10))                 */
/* -------------------------------------------------------------------------- */

export function calculateEwayBillValidity(params: {
  distanceKm: number;
  cargoType: "normal" | "odc";
  generatedDateIso: string; // YYYY-MM-DD
  generatedTime?: string; // HH:MM (24h IST)
  expectedTransitHours?: number;
  nowMs?: number;
}) {
  const rawDistance = Number.isFinite(params.distanceKm) ? params.distanceKm : 1;
  const exceedsNicDistanceCap = rawDistance > 4000;
  const distance = Math.min(4000, Math.max(1, rawDistance));
  const kmPerDay = params.cargoType === "odc" ? 20 : 200;
  const validityDays = Math.max(1, Math.ceil(distance / kmPerDay));
  const exceeds360DayCap = validityDays > 360;

  const dateStr = params.generatedDateIso || getIstDateIso();
  const timeStr = params.generatedTime || "14:00";
  const genDate = parseIstDateTime(dateStr, timeStr);

  // CGST Rule 138(10): Day 1 begins at midnight following generation; expires at 23:59 IST of day N
  const expiryBase = parseIstDateTime(dateStr, "23:59");
  const expiry = new Date(expiryBase.getTime() + validityDays * 24 * 60 * 60 * 1000);

  const extStart = new Date(expiry.getTime() - 8 * 60 * 60 * 1000);
  const extEnd = new Date(expiry.getTime() + 8 * 60 * 60 * 1000);
  const max360Date = new Date(genDate.getTime() + 360 * 24 * 60 * 60 * 1000);

  const now = params.nowMs !== undefined ? new Date(params.nowMs) : new Date();
  const msLeft = expiry.getTime() - now.getTime();
  let liveStatus:
    | "Active"
    | "Extension Window Open"
    | "Expired (8h Grace, File Part-B)"
    | "Expired" = "Active";
  if (now.getTime() > extEnd.getTime()) {
    liveStatus = "Expired";
  } else if (now.getTime() > expiry.getTime() && now.getTime() <= extEnd.getTime()) {
    liveStatus = "Expired (8h Grace, File Part-B)";
  } else if (now.getTime() >= extStart.getTime() && now.getTime() <= expiry.getTime()) {
    liveStatus = "Extension Window Open";
  }

  const totalHoursAvailable = Math.max(0, (expiry.getTime() - genDate.getTime()) / (1000 * 60 * 60));
  const delayRisk =
    typeof params.expectedTransitHours === "number" && params.expectedTransitHours > 0
      ? params.expectedTransitHours > totalHoursAvailable
      : false;
  const rawHours = Math.round(msLeft / (1000 * 60 * 60));
  const hoursRemaining = Object.is(rawHours, -0) ? (msLeft < 0 ? -1 : 0) : rawHours;

  return {
    kmPerDay,
    validityDays,
    expiryIsoDate: getIstDateIso(expiry),
    expiryDateObj: expiry,
    extStartDateObj: extStart,
    expiryFormatted: formatIstDateTime(expiry),
    extensionStartFormatted: formatIstDateTime(extStart),
    extensionEndFormatted: formatIstDateTime(extEnd),
    max360ExtensionFormatted: formatIstDateTime(max360Date),
    totalHoursAvailable: Math.round(totalHoursAvailable),
    hoursRemaining,
    liveStatus,
    delayRisk,
    exceedsNicDistanceCap,
    exceeds360DayCap,
  };
}

/* -------------------------------------------------------------------------- */
/* Tool 7 (New): MoRTH ODC Permit & Trailer Matcher (CMVR 93 / GSR 435(E))    */
/* -------------------------------------------------------------------------- */

export type OdcTrailerDeckId =
  | "rigid"
  | "flatbed"
  | "semi_lowbed"
  | "lowbed"
  | "hydraulic_modular";

export type OdcTrailerDeckSpec = {
  id: OdcTrailerDeckId;
  label: string;
  deckHeightM: number;
  maxStandardLengthM: number;
  maxCargoDeckLengthM: number;
  maxStandardWidthM: number;
  maxStandardHeightM: number;
  maxIndivisibleWidthM: number;
  maxIndivisibleHeightM: number;
  typicalTareMt: number;
  maxLegalGcwMt: number;
};

export const odcTrailerDeckSpecs: readonly OdcTrailerDeckSpec[] = [
  {
    id: "rigid",
    label: "Rigid Truck (N2/N3, Deck 1.25 m)",
    deckHeightM: 1.25,
    maxStandardLengthM: 12.0,
    maxCargoDeckLengthM: 9.75,
    maxStandardWidthM: 2.6,
    maxStandardHeightM: 4.0,
    maxIndivisibleWidthM: 3.0,
    maxIndivisibleHeightM: 4.75,
    typicalTareMt: 14.5,
    maxLegalGcwMt: 49.0,
  },
  {
    id: "flatbed",
    label: "40ft Flatbed / High-Bed (Deck 1.50 m)",
    deckHeightM: 1.5,
    maxStandardLengthM: 18.75,
    maxCargoDeckLengthM: 13.7,
    maxStandardWidthM: 2.6,
    maxStandardHeightM: 4.0,
    maxIndivisibleWidthM: 3.0,
    maxIndivisibleHeightM: 4.75,
    typicalTareMt: 14.0,
    maxLegalGcwMt: 55.0,
  },
  {
    id: "semi_lowbed",
    label: "Semi-Lowbed Trailer (Deck 0.95 m)",
    deckHeightM: 0.95,
    maxStandardLengthM: 18.75,
    maxCargoDeckLengthM: 13.7,
    maxStandardWidthM: 2.6,
    maxStandardHeightM: 4.0,
    maxIndivisibleWidthM: 3.0,
    maxIndivisibleHeightM: 4.75,
    typicalTareMt: 15.0,
    maxLegalGcwMt: 55.0,
  },
  {
    id: "lowbed",
    label: "Lowbed / Drop-Deck Trailer (Deck 0.55 m)",
    deckHeightM: 0.55,
    maxStandardLengthM: 18.75,
    maxCargoDeckLengthM: 12.5,
    maxStandardWidthM: 2.6,
    maxStandardHeightM: 4.0,
    maxIndivisibleWidthM: 3.0,
    maxIndivisibleHeightM: 4.75,
    typicalTareMt: 16.5,
    maxLegalGcwMt: 55.0,
  },
  {
    id: "hydraulic_modular",
    label: "Hydraulic Modular Trailer (Deck 1.15 m)",
    deckHeightM: 1.15,
    maxStandardLengthM: 29.0,
    maxCargoDeckLengthM: 25.0,
    maxStandardWidthM: 3.0,
    maxStandardHeightM: 4.75,
    maxIndivisibleWidthM: 3.0,
    maxIndivisibleHeightM: 4.75,
    typicalTareMt: 12.0,
    maxLegalGcwMt: 576.0,
  },
];

export type MorthHtClassSpec = {
  code: string;
  axleRows: number;
  rowLabel: string;
  maxGvwWithoutPullerMt: number;
  feePer50KmInr: number;
  roReviewRequired: boolean;
  configNote: string;
};

/**
 * MoRTH 27 October 2025 ODC/OWC Circular (18 MT max per axle row, excluding ~25 MT 3-axle puller).
 */
export const morthHtClasses: readonly MorthHtClassSpec[] = [
  { code: "HT-1", axleRows: 4, rowLabel: "4 axle rows", maxGvwWithoutPullerMt: 72, feePer50KmInr: 1200, roReviewRequired: false, configNote: "Single modular block (4 rows)" },
  { code: "HT-2", axleRows: 6, rowLabel: "6 axle rows", maxGvwWithoutPullerMt: 108, feePer50KmInr: 1200, roReviewRequired: false, configNote: "Single modular block (6 rows)" },
  { code: "HT-3", axleRows: 8, rowLabel: "8 axle rows", maxGvwWithoutPullerMt: 144, feePer50KmInr: 1200, roReviewRequired: false, configNote: "Single modular block (8 rows)" },
  { code: "HT-4", axleRows: 10, rowLabel: "10 axle rows", maxGvwWithoutPullerMt: 180, feePer50KmInr: 2400, roReviewRequired: true, configNote: "Modular train (10 rows · 7-day RO bridge check)" },
  { code: "HT-5", axleRows: 12, rowLabel: "12 axle rows", maxGvwWithoutPullerMt: 216, feePer50KmInr: 2400, roReviewRequired: true, configNote: "Modular train (12 rows · 7-day RO bridge check)" },
  { code: "HT-6", axleRows: 14, rowLabel: "14 axle rows", maxGvwWithoutPullerMt: 252, feePer50KmInr: 2400, roReviewRequired: true, configNote: "Modular train (14 rows · 7-day RO bridge check)" },
  { code: "HT-7", axleRows: 16, rowLabel: "16 axle rows", maxGvwWithoutPullerMt: 288, feePer50KmInr: 3600, roReviewRequired: true, configNote: "Modular train (16 rows · 7-day RO bridge check)" },
  { code: "HT-8", axleRows: 18, rowLabel: "18 axle rows", maxGvwWithoutPullerMt: 324, feePer50KmInr: 3600, roReviewRequired: true, configNote: "Modular train (18 rows · 7-day RO bridge check)" },
  { code: "HT-9", axleRows: 20, rowLabel: "20 axle rows", maxGvwWithoutPullerMt: 360, feePer50KmInr: 3600, roReviewRequired: true, configNote: "Modular train (20 rows · 7-day RO bridge check)" },
  { code: "HT-10", axleRows: 16, rowLabel: "8+8 bolster", maxGvwWithoutPullerMt: 288, feePer50KmInr: 4800, roReviewRequired: true, configNote: "Paired 8+8 modules with turn-table bolster" },
  { code: "HT-11", axleRows: 20, rowLabel: "10+10 bolster", maxGvwWithoutPullerMt: 360, feePer50KmInr: 4800, roReviewRequired: true, configNote: "Paired 10+10 modules with turn-table bolster" },
  { code: "HT-12", axleRows: 28, rowLabel: "14+14 girder", maxGvwWithoutPullerMt: 504, feePer50KmInr: 4800, roReviewRequired: true, configNote: "14+14 girder bridge (refused on non-simply-supported spans)" },
  { code: "HT-13", axleRows: 32, rowLabel: "16+16 girder", maxGvwWithoutPullerMt: 576, feePer50KmInr: 4800, roReviewRequired: true, configNote: "16+16 girder bridge (refused on non-simply-supported spans)" },
];

export function calculateOdcPermitAndTrailer(params: {
  cargoLengthM: number;
  cargoWidthM: number;
  cargoHeightM: number;
  cargoWeightMt: number;
  indivisible: boolean;
  deckId: OdcTrailerDeckId;
  routeDistanceKm?: number;
}) {
  const lengthM = Math.max(0, params.cargoLengthM);
  const widthM = Math.max(0, params.cargoWidthM);
  const heightM = Math.max(0, params.cargoHeightM);
  const weightMt = Math.max(0, params.cargoWeightMt);
  const distanceKm = Math.max(1, params.routeDistanceKm ?? 500);

  const deck = odcTrailerDeckSpecs.find((d) => d.id === params.deckId) ?? odcTrailerDeckSpecs[1];
  const travellingHeightM = heightM + deck.deckHeightM;

  // Standard vs indivisible envelopes (CMVR Rule 93, GSR 414(E), GSR 435(E))
  // Cargo length is checked against usable deck length (accounting for tractor cab within 18.75m combination)
  const allowedLengthM = deck.maxCargoDeckLengthM;
  const allowedWidthM = params.indivisible ? deck.maxIndivisibleWidthM : deck.maxStandardWidthM;
  const allowedHeightM = params.indivisible ? deck.maxIndivisibleHeightM : deck.maxStandardHeightM;

  const overLength = lengthM > allowedLengthM;
  const overWidthStandard = widthM > deck.maxStandardWidthM;
  const overWidth = widthM > allowedWidthM;
  const overHeightStandard = travellingHeightM > deck.maxStandardHeightM;
  const overHeight = travellingHeightM > allowedHeightM;
  const overHeight475 = travellingHeightM > 4.75;

  const isOdc = overLength || overWidth || overHeight || deck.id === "hydraulic_modular";
  const usesIndivisibleExemption =
    params.indivisible && !isOdc && (overWidthStandard || overHeightStandard);

  // Check if cargo fits on ordinary S.O. 3467(E) trailer / rigid truck (respecting deck.maxLegalGcwMt)
  const ordinaryGrossMt = weightMt + deck.typicalTareMt;
  const isOwcOrdinary = ordinaryGrossMt > deck.maxLegalGcwMt;
  const divisibleOverloadViolation = !params.indivisible && (isOdc || isOwcOrdinary);

  // Recommend best trailer type (evaluate lower-deck options independently of selected rigid deck limits)
  const canFitLowbed = heightM + 0.55 <= allowedHeightM && weightMt <= 38.5 && lengthM <= 12.5 && widthM <= allowedWidthM;
  const canFitSemiLowbed = heightM + 0.95 <= allowedHeightM && weightMt <= 40 && lengthM <= 13.7 && widthM <= allowedWidthM;
  const isDimensionalOnlyLightOdc =
    !isOwcOrdinary &&
    weightMt <= 38.5 &&
    deck.id !== "hydraulic_modular" &&
    (overWidth || overHeight || overLength);

  let recommendedTrailer = "";
  let recommendedHt: MorthHtClassSpec | null = null;
  let estimatedTrailerGrossMt = ordinaryGrossMt;
  let requiredAxleLines18T = 0;
  let requiredAxleLines15T = 0;

  if (!isOwcOrdinary && !overLength && !overWidth && !overHeight && deck.id !== "hydraulic_modular") {
    if (heightM + 1.5 <= allowedHeightM && lengthM <= 12.2 && weightMt <= 41) {
      recommendedTrailer =
        weightMt <= 18.5
          ? "3-Axle 10W / 2-Axle 40ft Flatbed (S.O. 3467(E))"
          : "40ft Flatbed / High-Side (5–6 Axle Tractor-Trailer, 46T–55T)";
    } else if (canFitSemiLowbed) {
      recommendedTrailer = "Semi-Lowbed 3-Axle Trailer (0.95 m deck, up to 55T GCW)";
    } else if (canFitLowbed) {
      recommendedTrailer = "Lowbed / Drop-Deck 3-Axle Trailer (0.55 m deck, up to 55T GCW)";
    } else {
      recommendedTrailer = "Modular Hydraulic Trailer (MoRTH ODC Permit Required)";
    }
  } else if (overHeight && canFitSemiLowbed && deck.id !== "hydraulic_modular") {
    recommendedTrailer = "Switch to Semi-Lowbed 3-Axle Trailer (0.95 m deck, avoids hydraulic ODC)";
  } else if (overHeight && canFitLowbed && deck.id !== "hydraulic_modular") {
    recommendedTrailer = "Switch to Lowbed / Drop-Deck 3-Axle Trailer (0.55 m deck, avoids hydraulic ODC)";
  } else if (isDimensionalOnlyLightOdc && lengthM <= 18.0) {
    recommendedTrailer =
      heightM + 0.55 <= 4.75
        ? "3-Axle Lowbed / Semi-Lowbed Trailer with MoRTH ODC Dimensional Permit (<=55T GCW)"
        : "3-Axle Lowbed Trailer with MoRTH ODC Dimensional Permit + Overhead Clearance Escort";
  } else {
    recommendedTrailer = "Modular Hydraulic Trailer + 3-Axle Ballast Puller";
  }

  // Match MoRTH HT-1 to HT-13 if ODC/OWC or hydraulic modular required (not when switching to lower ordinary deck avoids ODC)
  const avoidedByLowerDeck =
    overHeight && !overLength && !overWidth && !isOwcOrdinary && deck.id !== "hydraulic_modular" && (canFitSemiLowbed || canFitLowbed);
  const needsMorthPortal = !avoidedByLowerDeck && (isOdc || isOwcOrdinary || recommendedTrailer.includes("Modular"));
  if (needsMorthPortal) {
    // Estimate modular tare: ~2.1 MT per axle row; solve iteratively for rows
    const estRows = Math.max(4, Math.ceil(weightMt / 15.8));
    const estTare = estRows * 2.1 + (estRows > 20 ? 18 : 0); // girder/bolster attachment weight
    estimatedTrailerGrossMt = weightMt + estTare;
    requiredAxleLines18T = Math.max(4, Math.ceil(estimatedTrailerGrossMt / 18));
    requiredAxleLines15T = Math.max(4, Math.ceil(estimatedTrailerGrossMt / 15));

    if (lengthM > 18 && estimatedTrailerGrossMt <= 360) {
      // Long indivisible loads >18m use paired turn-table bolster classes (HT-10 / HT-11)
      recommendedHt =
        morthHtClasses.find(
          (ht) =>
            (ht.code === "HT-10" || ht.code === "HT-11") &&
            ht.axleRows >= requiredAxleLines18T &&
            ht.maxGvwWithoutPullerMt >= estimatedTrailerGrossMt,
        ) ??
        morthHtClasses.find(
          (ht) =>
            ht.axleRows >= requiredAxleLines18T && ht.maxGvwWithoutPullerMt >= estimatedTrailerGrossMt,
        ) ??
        morthHtClasses[morthHtClasses.length - 1];
    } else {
      recommendedHt =
        morthHtClasses.find(
          (ht) =>
            ht.axleRows >= requiredAxleLines18T && ht.maxGvwWithoutPullerMt >= estimatedTrailerGrossMt,
        ) ?? morthHtClasses[morthHtClasses.length - 1];
    }
  }
  const exceedsHt13 =
    needsMorthPortal && (estimatedTrailerGrossMt > 576 || requiredAxleLines18T > 32);
  const totalTrainGrossWithPullerMt = needsMorthPortal ? estimatedTrailerGrossMt + 25 : ordinaryGrossMt;

  const slabs50Km = Math.ceil(distanceKm / 50);
  const feePer50KmInr = recommendedHt ? recommendedHt.feePer50KmInr : 0;
  const totalNhPermitFeeInr = slabs50Km * feePer50KmInr;

  const odcStatus: "IN-GAUGE (No ODC Permit)" | "INDIVISIBLE EXEMPTION (Within 4.75m/3.0m)" | "ODC / OWC PERMIT REQUIRED" =
    needsMorthPortal
      ? "ODC / OWC PERMIT REQUIRED"
      : usesIndivisibleExemption
        ? "INDIVISIBLE EXEMPTION (Within 4.75m/3.0m)"
        : "IN-GAUGE (No ODC Permit)";

  const ewayDaysOdc = Math.max(1, Math.ceil(distanceKm / 20));
  const ewayDaysNormal = Math.max(1, Math.ceil(distanceKm / 200));

  return {
    deck,
    travellingHeightM,
    allowedLengthM,
    allowedWidthM,
    allowedHeightM,
    overLength,
    overWidth,
    overHeight,
    overHeight475,
    isOdc,
    isOwcOrdinary,
    divisibleOverloadViolation,
    needsMorthPortal,
    usesIndivisibleExemption,
    odcStatus,
    recommendedTrailer,
    recommendedHt,
    estimatedTrailerGrossMt,
    totalTrainGrossWithPullerMt,
    requiredAxleLines18T,
    requiredAxleLines15T,
    slabs50Km,
    feePer50KmInr,
    totalNhPermitFeeInr,
    ewayDaysOdc,
    ewayDaysNormal,
    exceedsHt13,
  };
}

/* -------------------------------------------------------------------------- */
/* Tool 8: Truck Trip Profit & Running Cost Calculator                        */
/* -------------------------------------------------------------------------- */

export function calculateTripProfit(params: {
  revenueInr: number;
  distanceKm: number;
  dieselInr: number;
  tollInr: number;
  battaInr: number;
  loadingMiscInr: number;
  commissionInr: number;
  detentionCostInr: number;
  /** Standing fixed costs + tyre/maintenance reserve (excl. loan EMI) when loanEmiInr is provided, or combined legacy emiFixedInr */
  emiFixedInr: number;
  loanEmiInr?: number;
  tripsPerMonth?: number;
  includeReturn?: boolean;
  returnRevenueInr?: number;
  returnDistanceKm?: number;
  returnCommissionInr?: number;
  returnDieselInr?: number;
  returnTollInr?: number;
  returnBattaMiscInr?: number;
}) {
  const tripsPerMonth = Math.max(1, params.tripsPerMonth ?? 6);
  const totalRevenue =
    Math.max(0, params.revenueInr) +
    (params.includeReturn ? Math.max(0, params.returnRevenueInr ?? 0) : 0);
  const totalDistanceKm =
    Math.max(0, params.distanceKm) +
    (params.includeReturn ? Math.max(0, params.returnDistanceKm ?? 0) : 0);
  const totalCommission =
    Math.max(0, params.commissionInr) +
    (params.includeReturn ? Math.max(0, params.returnCommissionInr ?? 0) : 0);

  const totalDiesel =
    Math.max(0, params.dieselInr) +
    (params.includeReturn ? Math.max(0, params.returnDieselInr ?? 0) : 0);
  const totalToll =
    Math.max(0, params.tollInr) +
    (params.includeReturn ? Math.max(0, params.returnTollInr ?? 0) : 0);
  const totalBattaMisc =
    Math.max(0, params.battaInr) +
    Math.max(0, params.loadingMiscInr) +
    (params.includeReturn ? Math.max(0, params.returnBattaMiscInr ?? 0) : 0);

  const standingMaint = Math.max(0, params.emiFixedInr);
  const loanEmi = Math.max(0, params.loanEmiInr ?? 0);

  const operatingExpense =
    totalDiesel +
    totalToll +
    totalBattaMisc +
    totalCommission +
    Math.max(0, params.detentionCostInr) +
    standingMaint;

  const totalExpense = operatingExpense + loanEmi;
  const operatingProfit = totalRevenue - operatingExpense;
  const netProfit = totalRevenue - totalExpense;
  const marginPct = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;
  const operatingMarginPct = totalRevenue > 0 ? (operatingProfit / totalRevenue) * 100 : 0;
  const breakevenPerKm = totalDistanceKm > 0 ? totalExpense / totalDistanceKm : 0;
  const revenuePerKm = totalDistanceKm > 0 ? totalRevenue / totalDistanceKm : 0;
  const profitWithoutCommission = netProfit + totalCommission;
  const commissionShareOfProfit =
    profitWithoutCommission > 0 ? (totalCommission / profitWithoutCommission) * 100 : 0;

  const monthlyNetProfit = netProfit * tripsPerMonth;
  const monthlyOperatingProfit = operatingProfit * tripsPerMonth;
  const monthlyRevenue = totalRevenue * tripsPerMonth;
  const monthlyDistanceKm = totalDistanceKm * tripsPerMonth;
  const highMonthlyKmWarning = monthlyDistanceKm > 11000;
  const annualCommissionLeakage = totalCommission * tripsPerMonth * 12;

  const healthVerdict: "Healthy Margin" | "Thin Margin" | "Critical / Near-Breakeven" | "Loss-Making Trip" =
    netProfit < 0
      ? "Loss-Making Trip"
      : marginPct >= 15
        ? "Healthy Margin"
        : marginPct >= 5
          ? "Thin Margin"
          : "Critical / Near-Breakeven";

  return {
    totalRevenue,
    totalDistanceKm,
    totalCommission,
    totalDiesel,
    totalToll,
    totalBattaMisc,
    standingMaint,
    loanEmi,
    operatingExpense,
    totalExpense,
    operatingProfit,
    operatingMarginPct,
    netProfit,
    marginPct,
    breakevenPerKm,
    revenuePerKm,
    profitWithoutCommission,
    commissionShareOfProfit,
    monthlyNetProfit,
    monthlyOperatingProfit,
    monthlyRevenue,
    monthlyDistanceKm,
    highMonthlyKmWarning,
    annualCommissionLeakage,
    healthVerdict,
  };
}
