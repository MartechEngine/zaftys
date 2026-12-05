/**
 * Pure client-side calculation helpers for ZAFTYS Free Logistics Tools (/resources/*).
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

export type TruckDeckSpec = {
  id: string;
  label: string;
  dimsFt: string;
  grossCft: number;
  typicalPayloadMt: number;
};

export const indianContainerTrucks: readonly TruckDeckSpec[] = [
  { id: "14ft", label: "14 ft Eicher / Closed", dimsFt: "14 × 6.5 × 6.5 ft", grossCft: 591, typicalPayloadMt: 4 },
  { id: "17ft", label: "17 ft Closed Container", dimsFt: "17 × 7 × 7 ft", grossCft: 833, typicalPayloadMt: 5.5 },
  { id: "19ft", label: "19 ft Closed Container", dimsFt: "19 × 7 × 7 ft", grossCft: 931, typicalPayloadMt: 7 },
  { id: "20ft", label: "20 ft Container Truck", dimsFt: "20 × 7.5 × 7.5 ft", grossCft: 1125, typicalPayloadMt: 7.5 },
  { id: "22ft", label: "22 ft Container Truck", dimsFt: "22 × 7.5 × 7.5 ft", grossCft: 1237, typicalPayloadMt: 8 },
  { id: "32ft-sxl", label: "32 ft SXL (Single Axle)", dimsFt: "32 × 8 × 8 ft", grossCft: 2048, typicalPayloadMt: 8.5 },
  { id: "32ft-mxl", label: "32 ft MXL (Multi-Axle)", dimsFt: "32 × 8 × 8 ft", grossCft: 2048, typicalPayloadMt: 16 },
  { id: "32ft-hq", label: "32 ft High Cube (HQ)", dimsFt: "32 × 8 × 9.5 ft", grossCft: 2432, typicalPayloadMt: 15 },
];

export function calculate32ftLoad(params: {
  length: number;
  width: number;
  height: number;
  unit: UnitLength;
  qty: number;
  weightKgPerUnit: number;
  packingEfficiencyPct: number;
  targetTruckId: string;
}) {
  const lFt = toFeet(params.length, params.unit);
  const wFt = toFeet(params.width, params.unit);
  const hFt = toFeet(params.height, params.unit);
  const qty = Math.max(0, params.qty);
  const unitCft = lFt * wFt * hFt;
  const totalCft = unitCft * qty;
  const totalCbm = totalCft / 35.3147;
  const totalWeightKg = Math.max(0, params.weightKgPerUnit) * qty;
  const totalWeightMt = totalWeightKg / 1000;
  const densityKgPerCft = totalCft > 0 ? totalWeightKg / totalCft : 0;

  const truck =
    indianContainerTrucks.find((t) => t.id === params.targetTruckId) ?? indianContainerTrucks[5];
  const usableCft = truck.grossCft * (Math.min(100, Math.max(50, params.packingEfficiencyPct)) / 100);
  const volumeFillPct = usableCft > 0 ? (totalCft / usableCft) * 100 : 0;
  const weightFillPct = truck.typicalPayloadMt > 0 ? (totalWeightMt / truck.typicalPayloadMt) * 100 : 0;

  let limitType: "Cube-Out (Volume Limited)" | "Weigh-Out (Weight Limited)" | "Balanced Fit" = "Balanced Fit";
  if (volumeFillPct > weightFillPct + 8) limitType = "Cube-Out (Volume Limited)";
  else if (weightFillPct > volumeFillPct + 8) limitType = "Weigh-Out (Weight Limited)";

  const recommended =
    indianContainerTrucks.find(
      (t) =>
        t.grossCft * (params.packingEfficiencyPct / 100) >= totalCft &&
        t.typicalPayloadMt >= totalWeightMt,
    ) ?? indianContainerTrucks[indianContainerTrucks.length - 1];

  return {
    unitCft,
    totalCft,
    totalCbm,
    totalWeightKg,
    totalWeightMt,
    densityKgPerCft,
    usableCft,
    volumeFillPct,
    weightFillPct,
    limitType,
    truck,
    recommended,
  };
}

export type AxleConfigSpec = {
  id: string;
  label: string;
  category: "Rigid Truck" | "Tractor-Trailer";
  gvwMt: number;
  typicalTareMt: number;
  pneumaticBonusMt: number;
};

export const morthAxleConfigs: readonly AxleConfigSpec[] = [
  { id: "6w-2a", label: "2-Axle Rigid (6-Wheeler)", category: "Rigid Truck", gvwMt: 18.5, typicalTareMt: 6.5, pneumaticBonusMt: 1 },
  { id: "10w-3a", label: "3-Axle Rigid (10-Wheeler / Taurus)", category: "Rigid Truck", gvwMt: 28.0, typicalTareMt: 9.5, pneumaticBonusMt: 1 },
  { id: "12w-4a", label: "4-Axle Rigid (12-Wheeler)", category: "Rigid Truck", gvwMt: 35.0, typicalTareMt: 11.5, pneumaticBonusMt: 1 },
  { id: "14w-5a", label: "5-Axle Rigid (14-Wheeler)", category: "Rigid Truck", gvwMt: 42.0, typicalTareMt: 13.5, pneumaticBonusMt: 1 },
  { id: "16w-5a", label: "5-Axle Rigid (16-Wheeler)", category: "Rigid Truck", gvwMt: 47.5, typicalTareMt: 15.0, pneumaticBonusMt: 1 },
  { id: "18w-6a", label: "6-Axle Rigid (18-Wheeler)", category: "Rigid Truck", gvwMt: 49.0, typicalTareMt: 16.0, pneumaticBonusMt: 1 },
  { id: "tr-4a", label: "4-Axle Tractor-Trailer", category: "Tractor-Trailer", gvwMt: 39.5, typicalTareMt: 13.0, pneumaticBonusMt: 1 },
  { id: "tr-5a", label: "5-Axle Tractor-Trailer (40ft)", category: "Tractor-Trailer", gvwMt: 45.5, typicalTareMt: 15.5, pneumaticBonusMt: 1 },
  { id: "tr-6a", label: "6-Axle Tractor-Trailer (Heavy)", category: "Tractor-Trailer", gvwMt: 55.0, typicalTareMt: 18.0, pneumaticBonusMt: 1 },
];

export function calculateAxleGvw(params: {
  configId: string;
  pneumaticSuspension: boolean;
  tareMt: number;
  cargoMt: number;
}) {
  const config = morthAxleConfigs.find((c) => c.id === params.configId) ?? morthAxleConfigs[1];
  const legalGvwMt = config.gvwMt + (params.pneumaticSuspension ? config.pneumaticBonusMt : 0);
  const netLegalPayloadMt = Math.max(0, legalGvwMt - params.tareMt);
  const grossLoadedMt = Math.max(0, params.tareMt) + Math.max(0, params.cargoMt);
  const excessMt = Math.max(0, grossLoadedMt - legalGvwMt);
  const toleranceCapMt = legalGvwMt * 1.05;

  let status: "Legal" | "Within 5% Tolerance Risk Zone" | "Overloaded — Sec 194 Fine Exposure" = "Legal";
  if (excessMt > 0 && grossLoadedMt <= toleranceCapMt) {
    status = "Within 5% Tolerance Risk Zone";
  } else if (grossLoadedMt > toleranceCapMt) {
    status = "Overloaded — Sec 194 Fine Exposure";
  }

  // Section 194(1A) MV Act (2019 amendment): ₹20,000 minimum + ₹2,000 per excess tonne
  const sec194FineInr = excessMt > 0 ? 20000 + Math.ceil(excessMt) * 2000 : 0;

  return {
    config,
    legalGvwMt,
    netLegalPayloadMt,
    grossLoadedMt,
    excessMt,
    toleranceCapMt,
    status,
    sec194FineInr,
  };
}

export function calculateDieselEscalation(params: {
  method: "weightage" | "kmpl";
  baseRate: number;
  baseDiesel: number;
  currentDiesel: number;
  fuelWeightagePct: number;
  distanceKm: number;
  kmpl: number;
  deadbandInr: number;
}) {
  const dieselDelta = params.currentDiesel - params.baseDiesel;
  const triggered = Math.abs(dieselDelta) >= Math.max(0, params.deadbandInr);

  let deltaInr = 0;
  let deltaPct = 0;

  if (triggered && params.baseDiesel > 0) {
    if (params.method === "weightage") {
      deltaPct = ((dieselDelta / params.baseDiesel) * (params.fuelWeightagePct / 100)) * 100;
      deltaInr = params.baseRate * (deltaPct / 100);
    } else if (params.kmpl > 0) {
      deltaInr = (params.distanceKm / params.kmpl) * dieselDelta;
      deltaPct = params.baseRate > 0 ? (deltaInr / params.baseRate) * 100 : 0;
    }
  }

  const revisedRate = params.baseRate + deltaInr;
  const adjustmentType: "Fuel Escalation (+)" | "Freight Negative Adjustment (−)" | "No Change (Within Deadband)" =
    !triggered || Math.abs(deltaInr) < 0.01
      ? "No Change (Within Deadband)"
      : deltaInr > 0
        ? "Fuel Escalation (+)"
        : "Freight Negative Adjustment (−)";

  const clauseText =
    params.method === "weightage"
      ? `Diesel Escalation / Negative Adjustment Clause: Base freight rate of ₹${params.baseRate.toLocaleString("en-IN")} is benchmarked to IOCL retail diesel price of ₹${params.baseDiesel.toFixed(2)}/L. Whenever the reviewed IOCL diesel price moves by ±₹${params.deadbandInr.toFixed(2)}/L or more, the freight rate shall be revised upwards (escalation) or downwards (negative adjustment) using ${params.fuelWeightagePct}% fuel weightage: Revised Rate = Base Rate × [1 + ((Current Diesel − Base Diesel) / Base Diesel) × ${params.fuelWeightagePct}%].`
      : `Diesel Escalation / Negative Adjustment Clause: Base freight rate of ₹${params.baseRate.toLocaleString("en-IN")} for ${params.distanceKm} km is benchmarked to IOCL diesel at ₹${params.baseDiesel.toFixed(2)}/L at an agreed mileage of ${params.kmpl} km/L. For any diesel price movement of ±₹${params.deadbandInr.toFixed(2)}/L or more, freight shall adjust upwards or downwards by (Distance ÷ ${params.kmpl}) × (Current Diesel − Base Diesel).`;

  return {
    dieselDelta,
    triggered,
    deltaInr,
    deltaPct,
    revisedRate,
    adjustmentType,
    clauseText,
  };
}

export type FreightClassPreset = {
  id: string;
  label: string;
  kmpl: number;
  payloadMt: number;
  tollPerKm: number;
  fixedPerDayInr: number;
};

export const freightRatePresets: readonly FreightClassPreset[] = [
  { id: "14ft", label: "14 ft Eicher (4T)", kmpl: 6.5, payloadMt: 4, tollPerKm: 2.2, fixedPerDayInr: 2200 },
  { id: "19ft", label: "19 ft / 20 ft (7T)", kmpl: 5.5, payloadMt: 7, tollPerKm: 2.8, fixedPerDayInr: 2800 },
  { id: "32ft-sxl", label: "32 ft SXL (8.5T)", kmpl: 4.5, payloadMt: 8.5, tollPerKm: 3.5, fixedPerDayInr: 3500 },
  { id: "32ft-mxl", label: "32 ft MXL (16T)", kmpl: 3.6, payloadMt: 16, tollPerKm: 4.5, fixedPerDayInr: 4600 },
  { id: "10w", label: "10-Wheeler Taurus (18T)", kmpl: 3.5, payloadMt: 18, tollPerKm: 4.2, fixedPerDayInr: 4500 },
  { id: "12w", label: "12-Wheeler (23T)", kmpl: 3.2, payloadMt: 23, tollPerKm: 4.8, fixedPerDayInr: 5200 },
  { id: "40ft", label: "40 ft Flatbed / Trailer (30T)", kmpl: 2.8, payloadMt: 30, tollPerKm: 5.5, fixedPerDayInr: 6500 },
];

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
}) {
  const distance = Math.max(1, params.distanceKm);
  const kmpl = Math.max(0.5, params.kmpl);
  const dieselCost = (distance / kmpl) * Math.max(0, params.dieselPriceInr);
  const fixedCost = Math.max(1, params.tripDays) * Math.max(0, params.fixedPerDayInr);
  const directCost = dieselCost + Math.max(0, params.tollInr) + Math.max(0, params.driverAndMiscInr) + fixedCost;
  const emptyReturnBuffer = directCost * (Math.max(0, params.emptyReturnPct) / 100);
  const totalBaseCost = directCost + emptyReturnBuffer;
  const marginInr = totalBaseCost * (Math.max(0, params.marginPct) / 100);
  const midQuote = totalBaseCost + marginInr;
  const lowQuote = midQuote * 0.94;
  const highQuote = midQuote * 1.07;
  const ratePerKm = midQuote / distance;
  const ratePerMt = params.payloadMt > 0 ? midQuote / params.payloadMt : 0;
  const ptkm = params.payloadMt > 0 ? midQuote / (params.payloadMt * distance) : 0;

  return {
    dieselCost,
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
  };
}

export function calculateEwayBillValidity(params: {
  distanceKm: number;
  cargoType: "normal" | "odc";
  generatedDateIso: string; // YYYY-MM-DD
}) {
  const distance = Math.max(1, params.distanceKm);
  const kmPerDay = params.cargoType === "odc" ? 20 : 200;
  const validityDays = Math.max(1, Math.ceil(distance / kmPerDay));

  const start = new Date(`${params.generatedDateIso || new Date().toISOString().slice(0, 10)}T00:00:00`);
  const expiry = new Date(start);
  expiry.setDate(expiry.getDate() + validityDays);
  const expiryFormatted = expiry.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return {
    kmPerDay,
    validityDays,
    expiryFormatted: `${expiryFormatted}, 11:59 PM IST`,
  };
}

export function calculateGtaGstRcm(params: {
  gtaOption: "rcm_5" | "fcm_5" | "fcm_18";
  recipientRegistered: boolean;
  freightAmount: number;
}) {
  const amount = Math.max(0, params.freightAmount);
  if (params.gtaOption === "rcm_5" && !params.recipientRegistered) {
    return {
      ratePct: 0,
      gstAmount: 0,
      invoiceTotal: amount,
      taxPayer: "Exempt (Unregistered Individual Recipient)",
      gtaItc: "Not Applicable",
      shipperItc: "Not Applicable",
      declaration:
        "Services provided by a Goods Transport Agency (HSN 996511) to an unregistered individual/non-specified recipient — Exempt under GST.",
    };
  }

  if (params.gtaOption === "rcm_5") {
    const gstAmount = amount * 0.05;
    return {
      ratePct: 5,
      gstAmount,
      invoiceTotal: amount,
      taxPayer: "Recipient (Consignor / Consignee) under 5% RCM",
      gtaItc: "No ITC to GTA",
      shipperItc: "Eligible (subject to Section 16/17 CGST)",
      declaration:
        "GST @ 5% is payable by the recipient (Consignor/Consignee) under Reverse Charge Mechanism (RCM) pursuant to Notification No. 13/2017-CT(R). HSN: 996511. No ITC availed by GTA.",
    };
  }

  if (params.gtaOption === "fcm_5") {
    const gstAmount = amount * 0.05;
    return {
      ratePct: 5,
      gstAmount,
      invoiceTotal: amount + gstAmount,
      taxPayer: "GTA under 5% Forward Charge (No ITC)",
      gtaItc: "No ITC to GTA",
      shipperItc: "Eligible (if GST-registered business)",
      declaration:
        "GTA has opted to pay GST @ 5% under Forward Charge Mechanism (Annexure V filed) without availing Input Tax Credit. HSN: 996511.",
    };
  }

  const gstAmount = amount * 0.18;
  return {
    ratePct: 18,
    gstAmount,
    invoiceTotal: amount + gstAmount,
    taxPayer: "GTA under 18% Forward Charge (With ITC)",
    gtaItc: "Full ITC Available to GTA",
    shipperItc: "Full 18% ITC Eligible (if GST-registered)",
    declaration:
      "GTA has opted to pay GST @ 18% under Forward Charge Mechanism (Annexure V filed) with full Input Tax Credit. HSN: 996511.",
  };
}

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
}) {
  const totalExpense =
    Math.max(0, params.dieselInr) +
    Math.max(0, params.tollInr) +
    Math.max(0, params.battaInr) +
    Math.max(0, params.loadingMiscInr) +
    Math.max(0, params.commissionInr) +
    Math.max(0, params.detentionCostInr) +
    Math.max(0, params.emiFixedInr);
  const netProfit = params.revenueInr - totalExpense;
  const marginPct = params.revenueInr > 0 ? (netProfit / params.revenueInr) * 100 : 0;
  const breakevenPerKm = params.distanceKm > 0 ? totalExpense / params.distanceKm : 0;
  const profitWithoutCommission = netProfit + Math.max(0, params.commissionInr);
  const commissionShareOfProfit =
    profitWithoutCommission > 0
      ? (Math.max(0, params.commissionInr) / profitWithoutCommission) * 100
      : 0;

  return {
    totalExpense,
    netProfit,
    marginPct,
    breakevenPerKm,
    profitWithoutCommission,
    commissionShareOfProfit,
  };
}
