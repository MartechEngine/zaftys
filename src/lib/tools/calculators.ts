/**
 * Pure client-side calculation helpers for ZAFTYS Free Logistics Tools (/free-tools/*).
 * Zero server persistence; statutory references cited per docs/free-tools-spec.md.
 */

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
  dimsFt: string;
  grossCft: number;
  floorSqFt: number;
  typicalPayloadMt: number;
  freightPresetId: string;
};

export const indianContainerTrucks: readonly TruckDeckSpec[] = [
  { id: "14ft", label: "14 ft Eicher / Closed", lengthFt: 14, widthFt: 6.5, heightFt: 6.5, dimsFt: "14 × 6.5 × 6.5 ft", grossCft: 591, floorSqFt: 91, typicalPayloadMt: 4, freightPresetId: "14ft" },
  { id: "17ft", label: "17 ft Closed Container", lengthFt: 17, widthFt: 7, heightFt: 7, dimsFt: "17 × 7 × 7 ft", grossCft: 833, floorSqFt: 119, typicalPayloadMt: 5.5, freightPresetId: "17ft" },
  { id: "19ft", label: "19 ft Closed Container", lengthFt: 19, widthFt: 7, heightFt: 7, dimsFt: "19 × 7 × 7 ft", grossCft: 931, floorSqFt: 133, typicalPayloadMt: 7, freightPresetId: "19ft" },
  { id: "20ft", label: "20 ft Container Truck", lengthFt: 20, widthFt: 7.5, heightFt: 7.5, dimsFt: "20 × 7.5 × 7.5 ft", grossCft: 1125, floorSqFt: 150, typicalPayloadMt: 7.5, freightPresetId: "19ft" },
  { id: "22ft", label: "22 ft Container Truck", lengthFt: 22, widthFt: 7.5, heightFt: 7.5, dimsFt: "22 × 7.5 × 7.5 ft", grossCft: 1237, floorSqFt: 165, typicalPayloadMt: 8, freightPresetId: "22ft" },
  { id: "24ft", label: "24 ft Container Truck", lengthFt: 24, widthFt: 8, heightFt: 8, dimsFt: "24 × 8 × 8 ft", grossCft: 1536, floorSqFt: 192, typicalPayloadMt: 8.5, freightPresetId: "22ft" },
  { id: "32ft-sxl", label: "32 ft SXL (Single Axle)", lengthFt: 32, widthFt: 8, heightFt: 8, dimsFt: "32 × 8 × 8 ft", grossCft: 2048, floorSqFt: 256, typicalPayloadMt: 8.5, freightPresetId: "32ft-sxl" },
  { id: "32ft-mxl", label: "32 ft MXL (Multi-Axle)", lengthFt: 32, widthFt: 8, heightFt: 8, dimsFt: "32 × 8 × 8 ft", grossCft: 2048, floorSqFt: 256, typicalPayloadMt: 16, freightPresetId: "32ft-mxl" },
  { id: "32ft-hq", label: "32 ft High Cube (HQ)", lengthFt: 32, widthFt: 8, heightFt: 9.5, dimsFt: "32 × 8 × 9.5 ft", grossCft: 2432, floorSqFt: 256, typicalPayloadMt: 15, freightPresetId: "32ft-mxl" },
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
  effectiveSpacePct: number;
  heightExceeds: boolean;
  trucksNeeded: number;
  verdict: "Best Fit" | "Fits" | "Tight Fit" | "Cube-Out" | "Weigh-Out" | "Multi-Truck";
};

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
  let totalUnits = 0;

  for (const item of params.items) {
    const lFt = toFeet(item.length, item.unit);
    const wFt = toFeet(item.width, item.unit);
    const hFt = toFeet(item.height, item.unit);
    const qty = Math.max(0, item.qty);
    totalUnits += qty;
    totalCft += lFt * wFt * hFt * qty;
    totalWeightKg += Math.max(0, item.weightKgPerUnit) * qty;
    if (hFt > maxUnitHeightFt) maxUnitHeightFt = hFt;

    const layers = item.stackable ? Math.max(1, item.maxLayers) : 1;
    const floorUnits = Math.ceil(qty / layers);
    totalFloorRequiredSqFt += lFt * wFt * floorUnits;
  }

  const totalCbm = totalCft / 35.3147;
  const totalWeightMt = totalWeightKg / 1000;
  const densityKgPerCft = totalCft > 0 ? totalWeightKg / totalCft : 0;

  const evaluateTruck = (t: TruckDeckSpec): TruckComparisonRow => {
    const usableCft = t.grossCft * eff;
    const usableFloor = t.floorSqFt * eff;
    const volumeFillPct = usableCft > 0 ? (totalCft / usableCft) * 100 : 0;
    const floorFillPct = usableFloor > 0 ? (totalFloorRequiredSqFt / usableFloor) * 100 : 0;
    const effectiveSpacePct = Math.max(volumeFillPct, floorFillPct);
    const weightFillPct = t.typicalPayloadMt > 0 ? (totalWeightMt / t.typicalPayloadMt) * 100 : 0;
    const heightExceeds = maxUnitHeightFt > t.heightFt;
    const maxPct = Math.max(effectiveSpacePct, weightFillPct);
    const trucksNeeded = Math.max(1, Math.ceil(maxPct / 100));

    let verdict: TruckComparisonRow["verdict"] = "Fits";
    if (heightExceeds || trucksNeeded > 1) {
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
      effectiveSpacePct,
      heightExceeds,
      trucksNeeded,
      verdict,
    };
  };

  const comparisons = indianContainerTrucks.map(evaluateTruck);
  const bestSingle = comparisons.find(
    (c) => !c.heightExceeds && c.effectiveSpacePct <= 100 && c.weightFillPct <= 100,
  );
  if (bestSingle) {
    bestSingle.verdict = "Best Fit";
  }

  const targetRow =
    comparisons.find((c) => c.truck.id === params.targetTruckId) ?? comparisons[6];
  const recommendedRow =
    bestSingle ??
    comparisons.reduce((best, cur) => (cur.trucksNeeded < best.trucksNeeded ? cur : best), comparisons[comparisons.length - 1]);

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
    maxUnitHeightFt,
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
    tareBandLabel: "6.2-7.4 MT (Rated 7.5T Front + 11.5T Rear)",
    pneumaticBonusMt: 1,
    axleGroups: [
      { label: "Front Steer", wheels: 2, capMt: 7.5 },
      { label: "Rear Single", wheels: 4, capMt: 11.5 },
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
      { label: "2x Lift/Dead", wheels: 4, capMt: 13.0 },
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
      { label: "Tractor Steer", wheels: 2, capMt: 7.5 },
      { label: "Tractor Drive", wheels: 4, capMt: 11.5 },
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
      { label: "Tractor Steer", wheels: 2, capMt: 7.5 },
      { label: "Tractor Drive", wheels: 4, capMt: 11.5 },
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
      { label: "Tractor Steer", wheels: 2, capMt: 7.5 },
      { label: "Tractor Tandem", wheels: 8, capMt: 21.0 },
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

  // MoRTH statutory ceiling for this axle layout (never exceeds 49T rigid / 55T trailer)
  const morthCeilingMt = Math.min(
    absoluteStatutoryCap,
    config.morthStatutoryCapMt + pneumaticAdd,
  );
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

  // Section 194(1A) MV Act (2019 amendment): ₹20,000 minimum + ₹2,000 per excess tonne
  const baseFineInr = excessMt > 0.001 ? 20000 : 0;
  const excessFineInr = excessMt > 0.001 ? Math.ceil(excessMt) * 2000 : 0;
  const sec194FineInr = baseFineInr + excessFineInr;

  // Recommend smallest legal vehicle (sorted by GVW ascending, preferring same category or stepping Rigid -> Trailer)
  const sortedCandidates = [...morthAxleConfigs]
    .filter((c) => c.id !== config.id && c.gvwMt > config.gvwMt)
    .sort((a, b) => a.gvwMt - b.gvwMt);

  const sameCategoryCandidates = sortedCandidates.filter((c) => c.category === config.category);
  const legalUpgrade =
    excessMt > 0.001
      ? sameCategoryCandidates.find((c) => c.gvwMt - c.typicalTareMt >= cargo) ??
        sortedCandidates.find((c) => c.gvwMt - c.typicalTareMt >= cargo) ??
        null
      : null;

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
    excessFineInr,
    sec194FineInr,
    legalUpgrade,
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
  ioclCity?: string;
  reviewCycle?: string;
}) {
  const rateUnit = params.rateUnit ?? "trip";
  const deadbandMode = params.deadbandMode ?? "inr";
  const deadbandRule = params.deadbandRule ?? "full";
  const tripsPerMonth = Math.max(1, params.tripsPerMonth ?? 1);
  const ioclCity = params.ioclCity?.trim() || "Origin City (IOCL Retail)";
  const reviewCycle = params.reviewCycle || "1st and 16th of every month";

  const dieselDelta = params.currentDiesel - params.baseDiesel;
  const dieselPctChange = params.baseDiesel > 0 ? (dieselDelta / params.baseDiesel) * 100 : 0;

  const thresholdInr =
    deadbandMode === "pct"
      ? (params.baseDiesel * Math.max(0, params.deadbandValue)) / 100
      : Math.max(0, params.deadbandValue);

  const triggered = Math.abs(dieselDelta) >= thresholdInr && thresholdInr >= 0;
  const effectiveDieselDelta = !triggered
    ? 0
    : deadbandRule === "excess"
      ? Math.sign(dieselDelta) * Math.max(0, Math.abs(dieselDelta) - thresholdInr)
      : dieselDelta;

  let deltaInr = 0;
  let deltaPct = 0;

  if (triggered && params.baseDiesel > 0) {
    if (params.method === "weightage") {
      deltaPct = ((effectiveDieselDelta / params.baseDiesel) * (params.fuelWeightagePct / 100)) * 100;
      deltaInr = params.baseRate * (deltaPct / 100);
    } else if (params.kmpl > 0) {
      // In KMPL mode, per-km rate adjusts by (delta / kmpl); per-trip adjusts by (distance / kmpl) * delta
      deltaInr =
        rateUnit === "km"
          ? effectiveDieselDelta / params.kmpl
          : (params.distanceKm / params.kmpl) * effectiveDieselDelta;
      deltaPct = params.baseRate > 0 ? (deltaInr / params.baseRate) * 100 : 0;
    }
  }

  const revisedRate = params.baseRate + deltaInr;
  const monthlyDeltaInr = deltaInr * tripsPerMonth;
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

  const unitLabel = rateUnit === "trip" ? "/trip" : rateUnit === "km" ? "/km" : "/MT";
  const deadbandLabel =
    deadbandMode === "pct"
      ? `±${params.deadbandValue.toFixed(1)}%`
      : `±₹${params.deadbandValue.toFixed(2)}/L`;

  const clauseText =
    params.method === "weightage"
      ? `Diesel Escalation & Negative Adjustment Clause: Base freight rate of ₹${params.baseRate.toLocaleString("en-IN")}${unitLabel} is benchmarked to IOCL retail diesel price in ${ioclCity} at ₹${params.baseDiesel.toFixed(2)}/L, reviewed on the ${reviewCycle}. Whenever the reviewed diesel price moves by ${deadbandLabel} or more, the freight rate shall revise upwards (escalation) or downwards (negative adjustment) using ${params.fuelWeightagePct}% fuel weightage (${deadbandRule === "excess" ? "on the movement exceeding deadband" : "on the full diesel delta"}): Revised Rate = Base Rate × [1 + ((Current Diesel − Base Diesel) / Base Diesel) × ${params.fuelWeightagePct}%].`
      : `Diesel Escalation & Negative Adjustment Clause: Base freight rate of ₹${params.baseRate.toLocaleString("en-IN")}${unitLabel} for ${params.distanceKm} km is benchmarked to IOCL retail diesel in ${ioclCity} at ₹${params.baseDiesel.toFixed(2)}/L at an agreed mileage of ${params.kmpl} km/L, reviewed on the ${reviewCycle}. For any diesel movement of ${deadbandLabel} or more, freight adjusts upwards or downwards by (Distance ÷ ${params.kmpl}) × (Diesel Delta).`;

  // Sensitivity ladder (-6, -4, -2, 0, +2, +4, +6 INR/L)
  const sensitivitySteps = [-6, -4, -2, 0, 2, 4, 6].map((step) => {
    const simDiesel = Math.max(40, params.baseDiesel + step);
    const simTriggered = Math.abs(step) >= thresholdInr;
    const simEff = !simTriggered
      ? 0
      : deadbandRule === "excess"
        ? Math.sign(step) * Math.max(0, Math.abs(step) - thresholdInr)
        : step;
    let simDelta = 0;
    if (simTriggered && params.baseDiesel > 0) {
      if (params.method === "weightage") {
        simDelta = params.baseRate * ((simEff / params.baseDiesel) * (params.fuelWeightagePct / 100));
      } else if (params.kmpl > 0) {
        simDelta =
          rateUnit === "km" ? simEff / params.kmpl : (params.distanceKm / params.kmpl) * simEff;
      }
    }
    return {
      step,
      dieselPrice: simDiesel,
      deltaInr: simDelta,
      revisedRate: params.baseRate + simDelta,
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
  const emptyReturnBuffer = directCost * (Math.max(0, params.emptyReturnPct) / 100);
  const totalBaseCost = directCost + emptyReturnBuffer;
  const marginInr = totalBaseCost * (Math.max(0, params.marginPct) / 100);
  const midQuote = totalBaseCost + marginInr;
  const lowQuote = midQuote * 0.94;
  const highQuote = midQuote * 1.07;
  const ratePerKm = midQuote / distance;
  const ratePerMt = params.payloadMt > 0 ? midQuote / params.payloadMt : 0;
  const ptkm = params.payloadMt > 0 ? midQuote / (params.payloadMt * distance) : 0;

  let quoteComparison: {
    diffInr: number;
    diffPct: number;
    impliedMarginPct: number;
    verdict: "Below Cost" | "Fair Market Band" | "Above Benchmark";
  } | null = null;

  if (params.compareQuoteInr && params.compareQuoteInr > 0) {
    const diffInr = params.compareQuoteInr - midQuote;
    const diffPct = midQuote > 0 ? (diffInr / midQuote) * 100 : 0;
    const impliedMarginPct = ((params.compareQuoteInr - totalBaseCost) / params.compareQuoteInr) * 100;
    const verdict =
      params.compareQuoteInr < totalBaseCost
        ? "Below Cost"
        : params.compareQuoteInr <= highQuote
          ? "Fair Market Band"
          : "Above Benchmark";
    quoteComparison = { diffInr, diffPct, impliedMarginPct, verdict };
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
}) {
  const distance = Math.max(1, params.distanceKm);
  const kmPerDay = params.cargoType === "odc" ? 20 : 200;
  const validityDays = Math.max(1, Math.ceil(distance / kmPerDay));

  const dateStr = params.generatedDateIso || new Date().toISOString().slice(0, 10);
  const timeStr = params.generatedTime || "14:00";
  const genDate = new Date(`${dateStr}T${timeStr}:00`);

  // CGST Rule 138(10): Day 1 begins at midnight following generation; expires at 23:59 of day N
  const expiry = new Date(`${dateStr}T23:59:00`);
  expiry.setDate(expiry.getDate() + validityDays);

  const extStart = new Date(expiry.getTime() - 8 * 60 * 60 * 1000);
  const extEnd = new Date(expiry.getTime() + 8 * 60 * 60 * 1000);

  const fmt = (d: Date) =>
    `${d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}, ${d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true }).toUpperCase()} IST`;

  const now = new Date();
  const msLeft = expiry.getTime() - now.getTime();
  let liveStatus: "Active" | "Extension Window Open" | "Expired" = "Active";
  if (now.getTime() > extEnd.getTime()) {
    liveStatus = "Expired";
  } else if (now.getTime() >= extStart.getTime() && now.getTime() <= extEnd.getTime()) {
    liveStatus = "Extension Window Open";
  }

  const totalHoursAvailable = Math.max(0, (expiry.getTime() - genDate.getTime()) / (1000 * 60 * 60));
  const delayRisk =
    typeof params.expectedTransitHours === "number" && params.expectedTransitHours > 0
      ? params.expectedTransitHours > totalHoursAvailable
      : false;

  return {
    kmPerDay,
    validityDays,
    expiryIsoDate: expiry.toISOString().slice(0, 10),
    expiryFormatted: fmt(expiry),
    extensionStartFormatted: fmt(extStart),
    extensionEndFormatted: fmt(extEnd),
    totalHoursAvailable: Math.round(totalHoursAvailable),
    hoursRemaining: Math.round(msLeft / (1000 * 60 * 60)),
    liveStatus,
    delayRisk,
  };
}

/* -------------------------------------------------------------------------- */
/* Tool 7: GTA GST RCM vs. Forward Charge Checker                             */
/* -------------------------------------------------------------------------- */

export function calculateGtaGstRcm(params: {
  gtaOption: "rcm_5" | "fcm_5" | "fcm_18";
  recipientRegistered: boolean;
  freightAmount: number;
  supplyType?: "intra" | "inter";
  freightPayer?: "Consignor" | "Consignee";
  exemptGoods?: boolean;
}) {
  const amount = Math.max(0, params.freightAmount);
  const supplyType = params.supplyType ?? "inter";
  const freightPayer = params.freightPayer ?? "Consignee";

  if (params.exemptGoods) {
    return {
      ratePct: 0,
      gstAmount: 0,
      cgst: 0,
      sgst: 0,
      igst: 0,
      invoiceTotal: amount,
      taxPayer: "Exempt (Specified Agricultural / Essential Goods)",
      gtaItc: "Not Applicable",
      shipperItc: "Not Applicable",
      declaration:
        "Transport of exempt goods (agricultural produce, food grains, milk, salt, pulses, organic manure, defence/relief goods) by GTA: Exempt @ 0% under Notification No. 12/2017-CT(R). SAC: 996511.",
    };
  }

  if (params.gtaOption === "rcm_5" && !params.recipientRegistered) {
    return {
      ratePct: 0,
      gstAmount: 0,
      cgst: 0,
      sgst: 0,
      igst: 0,
      invoiceTotal: amount,
      taxPayer: "Exempt (Unregistered Individual Recipient)",
      gtaItc: "Not Applicable",
      shipperItc: "Not Applicable",
      declaration:
        "Services provided by a Goods Transport Agency (SAC 996511) to an unregistered individual/non-specified recipient: Exempt under GST.",
    };
  }

  if (params.gtaOption === "rcm_5") {
    const gstAmount = amount * 0.05;
    return {
      ratePct: 5,
      gstAmount,
      cgst: supplyType === "intra" ? gstAmount / 2 : 0,
      sgst: supplyType === "intra" ? gstAmount / 2 : 0,
      igst: supplyType === "inter" ? gstAmount : 0,
      invoiceTotal: amount,
      taxPayer: `${freightPayer} under 5% RCM`,
      gtaItc: "No ITC to GTA",
      shipperItc: "Eligible (subject to Sec 16/17 CGST)",
      declaration: `GST @ 5% is payable by the ${freightPayer} (person liable to pay freight) under Reverse Charge Mechanism (RCM) pursuant to Notification No. 13/2017-CT(R). SAC: 996511. No ITC availed by GTA.`,
    };
  }

  if (params.gtaOption === "fcm_5") {
    const gstAmount = amount * 0.05;
    return {
      ratePct: 5,
      gstAmount,
      cgst: supplyType === "intra" ? gstAmount / 2 : 0,
      sgst: supplyType === "intra" ? gstAmount / 2 : 0,
      igst: supplyType === "inter" ? gstAmount : 0,
      invoiceTotal: amount + gstAmount,
      taxPayer: "GTA under 5% Forward Charge (No ITC)",
      gtaItc: "No ITC to GTA",
      shipperItc: "Eligible (if GST-registered business)",
      declaration:
        "GTA has opted to pay GST @ 5% under Forward Charge Mechanism (Annexure V filed) without availing Input Tax Credit. SAC: 996511.",
    };
  }

  const gstAmount = amount * 0.18;
  return {
    ratePct: 18,
    gstAmount,
    cgst: supplyType === "intra" ? gstAmount / 2 : 0,
    sgst: supplyType === "intra" ? gstAmount / 2 : 0,
    igst: supplyType === "inter" ? gstAmount : 0,
    invoiceTotal: amount + gstAmount,
    taxPayer: "GTA under 18% Forward Charge (With ITC)",
    gtaItc: "Full ITC Available to GTA",
    shipperItc: "Full 18% ITC Eligible (if GST-registered)",
    declaration:
      "GTA has opted to pay GST @ 18% under Forward Charge Mechanism (Annexure V filed) with full Input Tax Credit. SAC: 996511.",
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
  emiFixedInr: number;
  tripsPerMonth?: number;
  includeReturn?: boolean;
  returnRevenueInr?: number;
  returnDistanceKm?: number;
  returnCommissionInr?: number;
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

  const totalExpense =
    Math.max(0, params.dieselInr) +
    Math.max(0, params.tollInr) +
    Math.max(0, params.battaInr) +
    Math.max(0, params.loadingMiscInr) +
    totalCommission +
    Math.max(0, params.detentionCostInr) +
    Math.max(0, params.emiFixedInr);

  const netProfit = totalRevenue - totalExpense;
  const marginPct = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;
  const breakevenPerKm = totalDistanceKm > 0 ? totalExpense / totalDistanceKm : 0;
  const revenuePerKm = totalDistanceKm > 0 ? totalRevenue / totalDistanceKm : 0;
  const profitWithoutCommission = netProfit + totalCommission;
  const commissionShareOfProfit =
    profitWithoutCommission > 0 ? (totalCommission / profitWithoutCommission) * 100 : 0;

  const monthlyNetProfit = netProfit * tripsPerMonth;
  const monthlyRevenue = totalRevenue * tripsPerMonth;
  const annualCommissionLeakage = totalCommission * tripsPerMonth * 12;

  const healthVerdict: "Healthy Margin" | "Thin Margin" | "Loss-Making Trip" =
    marginPct >= 15 ? "Healthy Margin" : marginPct >= 5 ? "Thin Margin" : "Loss-Making Trip";

  return {
    totalRevenue,
    totalDistanceKm,
    totalCommission,
    totalExpense,
    netProfit,
    marginPct,
    breakevenPerKm,
    revenuePerKm,
    profitWithoutCommission,
    commissionShareOfProfit,
    monthlyNetProfit,
    monthlyRevenue,
    annualCommissionLeakage,
    healthVerdict,
  };
}
