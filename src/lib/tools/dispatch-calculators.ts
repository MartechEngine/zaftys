/**
 * Pure client-side dispatch calculation & validation helpers for ZAFTYS Global/US Free Tools.
 * Zero login, zero server persistence. Shared browser-local DispatchLoad draft enables
 * seamless cross-tool handoff without sending entered data to analytics or servers.
 */

export const SHARED_DISPATCH_LOAD_KEY = "zaftys_shared_dispatch_load_v1";

export type SharedDispatchLoad = {
  loadId: string;
  brokerName: string;
  carrierName: string;
  pickupLocation: string;
  deliveryLocation: string;
  equipment: string;
  currency: "USD" | "CAD" | "EUR" | "GBP" | "INR";
  unitSystem?: "metric" | "imperial";
  linehaul: number;
  fuelSurcharge: number;
  accessorials: number;
  loadedMiles: number;
  deadheadMiles: number;
  updatedAtIso: string;
};

export function saveSharedDispatchLoad(draft: Partial<SharedDispatchLoad>): void {
  if (typeof window === "undefined") return;
  try {
    const prevRaw = window.localStorage.getItem(SHARED_DISPATCH_LOAD_KEY);
    const prev = prevRaw ? (JSON.parse(prevRaw) as Partial<SharedDispatchLoad>) : {};
    window.localStorage.setItem(
      SHARED_DISPATCH_LOAD_KEY,
      JSON.stringify({ ...prev, ...draft, updatedAtIso: new Date().toISOString() }),
    );
  } catch {
    // Ignore storage quota / private mode
  }
}

export function readSharedDispatchLoad(): Partial<SharedDispatchLoad> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SHARED_DISPATCH_LOAD_KEY);
    return raw ? (JSON.parse(raw) as Partial<SharedDispatchLoad>) : null;
  } catch {
    return null;
  }
}

/* -------------------------------------------------------------------------- */
/* 1. Load Comparison & Best Load Picker                                      */
/* -------------------------------------------------------------------------- */

export type FeeBase = "linehaul" | "all_revenue";

export type LoadOfferInput = {
  id: string;
  label: string;
  broker: string;
  origin: string;
  destination: string;
  linehaul: number;
  fuelSurcharge: number;
  confirmedAccessorials: number;
  loadedMiles: number;
  deadheadMiles: number;
  repositioningMiles: number;
  tripDays: number;
  extraExpenses: number; // tolls, lumper, permits NOT already in CPM
};

export type LoadCostProfile = {
  cpm: number;
  dispatchFeePct: number;
  dispatchFeeBase: FeeBase;
  factoringFeePct: number;
  factoringFeeBase: FeeBase;
  targetProfit: number;
};

export type LoadOfferResult = {
  offer: LoadOfferInput;
  totalRevenue: number;
  totalMiles: number;
  deadheadPct: number;
  cpmCost: number;
  dispatchFee: number;
  factoringFee: number;
  totalCost: number;
  netProfit: number;
  marginPct: number;
  loadedRpm: number;
  allInRpm: number;
  profitPerMile: number;
  profitPerDay: number;
  breakEvenRevenue: number | null;
  targetRevenue: number | null;
  invalidFees: boolean;
};

export function evaluateLoadOffer(
  offer: LoadOfferInput,
  profile: LoadCostProfile,
): LoadOfferResult {
  const linehaul = Math.max(0, offer.linehaul);
  const fsc = Math.max(0, offer.fuelSurcharge);
  const acc = Math.max(0, offer.confirmedAccessorials);
  const totalRevenue = linehaul + fsc + acc;

  const loaded = Math.max(0, offer.loadedMiles);
  const deadhead = Math.max(0, offer.deadheadMiles);
  const repo = Math.max(0, offer.repositioningMiles);
  const totalMiles = loaded + deadhead + repo;
  const deadheadPct = totalMiles > 0 ? ((deadhead + repo) / totalMiles) * 100 : 0;

  const cpm = Math.max(0, profile.cpm);
  const cpmCost = totalMiles * cpm;
  const extra = Math.max(0, offer.extraExpenses);

  const dPct = Math.max(0, profile.dispatchFeePct) / 100;
  const fPct = Math.max(0, profile.factoringFeePct) / 100;
  const dBase = profile.dispatchFeeBase === "linehaul" ? linehaul : totalRevenue;
  const fBase = profile.factoringFeeBase === "linehaul" ? linehaul : totalRevenue;
  const dispatchFee = dBase * dPct;
  const factoringFee = fBase * fPct;

  const totalCost = cpmCost + extra + dispatchFee + factoringFee;
  const netProfit = totalRevenue - totalCost;
  const marginPct = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;
  const loadedRpm = loaded > 0 ? totalRevenue / loaded : 0;
  const allInRpm = totalMiles > 0 ? totalRevenue / totalMiles : 0;
  const profitPerMile = totalMiles > 0 ? netProfit / totalMiles : 0;
  const days = Math.max(0.25, offer.tripDays);
  const profitPerDay = netProfit / days;

  // Solve required total revenue when percentage fees apply to revenue
  const combinedAllRevFee =
    (profile.dispatchFeeBase === "all_revenue" ? dPct : 0) +
    (profile.factoringFeeBase === "all_revenue" ? fPct : 0);
  const combinedLinehaulFee =
    (profile.dispatchFeeBase === "linehaul" ? dPct : 0) +
    (profile.factoringFeeBase === "linehaul" ? fPct : 0);
  const invalidFees = combinedAllRevFee + combinedLinehaulFee >= 1;

  let breakEvenRevenue: number | null = null;
  let targetRevenue: number | null = null;
  if (!invalidFees) {
    const denom = 1 - (combinedAllRevFee + combinedLinehaulFee);
    const nonLinehaul = fsc + acc;
    // Exact linear solution when increasing linehaul to hit target profit P:
    // (L + nonLinehaul) - cpmCost - extra - combinedAllRevFee*(L + nonLinehaul) - combinedLinehaulFee*L = P
    const neededLinehaulFor = (targetP: number) =>
      Math.max(0, (targetP + cpmCost + extra - nonLinehaul * (1 - combinedAllRevFee)) / denom);
    breakEvenRevenue = neededLinehaulFor(0) + nonLinehaul;
    targetRevenue = neededLinehaulFor(Math.max(0, profile.targetProfit)) + nonLinehaul;
  }

  return {
    offer,
    totalRevenue,
    totalMiles,
    deadheadPct,
    cpmCost,
    dispatchFee,
    factoringFee,
    totalCost,
    netProfit,
    marginPct,
    loadedRpm,
    allInRpm,
    profitPerMile,
    profitPerDay,
    breakEvenRevenue,
    targetRevenue,
    invalidFees,
  };
}

export function rankLoadOffers(
  offers: readonly LoadOfferInput[],
  profile: LoadCostProfile,
  rankBy: "netProfit" | "profitPerDay" | "allInRpm" | "profitPerMile" = "netProfit",
): LoadOfferResult[] {
  return offers
    .map((o) => evaluateLoadOffer(o, profile))
    .sort((a, b) => {
      const diff = b[rankBy] - a[rankBy];
      if (Math.abs(diff) > 1e-6) return diff;
      return b.netProfit - a.netProfit;
    });
}

/* -------------------------------------------------------------------------- */
/* 2. Detention, Layover & TONU Calculator                                    */
/* -------------------------------------------------------------------------- */

export type BillingRounding = "exact" | "up_15" | "up_30" | "up_60" | "down_60";

export function calculateDetentionEvent(params: {
  startIso: string;
  endIso: string;
  freeMinutes: number;
  graceMinutes: number;
  hourlyRate: number;
  rounding: BillingRounding;
  maxCap?: number;
}) {
  const parseWallClockMs = (iso: string): number => {
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(iso.trim());
    if (m) {
      return Date.UTC(
        Number(m[1]),
        Number(m[2]) - 1,
        Number(m[3]),
        Number(m[4]),
        Number(m[5]),
        Number(m[6] ?? 0),
      );
    }
    return Date.parse(iso);
  };
  const startMs = parseWallClockMs(params.startIso);
  const endMs = parseWallClockMs(params.endIso);
  if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs < startMs) {
    return {
      valid: false,
      elapsedMinutes: 0,
      billableMinutes: 0,
      billableHours: 0,
      charge: 0,
    };
  }
  const elapsedMinutes = Math.round((endMs - startMs) / 60000);
  const free = Math.max(0, params.freeMinutes);
  const grace = Math.max(0, params.graceMinutes);
  const rawOver = elapsedMinutes > free + grace ? elapsedMinutes - free : 0;

  let billableMinutes = rawOver;
  if (rawOver > 0) {
    switch (params.rounding) {
      case "up_15":
        billableMinutes = Math.ceil(rawOver / 15) * 15;
        break;
      case "up_30":
        billableMinutes = Math.ceil(rawOver / 30) * 30;
        break;
      case "up_60":
        billableMinutes = Math.ceil(rawOver / 60) * 60;
        break;
      case "down_60":
        billableMinutes = Math.floor(rawOver / 60) * 60;
        break;
      case "exact":
      default:
        billableMinutes = rawOver;
        break;
    }
  }

  const billableHours = billableMinutes / 60;
  let charge = billableHours * Math.max(0, params.hourlyRate);
  if (typeof params.maxCap === "number" && params.maxCap > 0) {
    charge = Math.min(charge, params.maxCap);
  }

  return {
    valid: true,
    elapsedMinutes,
    billableMinutes,
    billableHours,
    charge,
  };
}

/* -------------------------------------------------------------------------- */
/* 3. Fuel Surcharge Calculator (Contract-Driven)                             */
/* -------------------------------------------------------------------------- */

export type FuelUnit = "us_mpg" | "imp_mpg" | "km_l" | "l_100km";
export type FscMethod = "delta_per_distance" | "percentage" | "table_band";

export function normalizeFuelEconomyToKmPerLitre(value: number, unit: FuelUnit): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  switch (unit) {
    case "us_mpg":
      return value * 0.425143707;
    case "imp_mpg":
      return value * 0.35400619;
    case "km_l":
      return value;
    case "l_100km":
      return 100 / value;
  }
}

export function calculateFuelSurcharge(params: {
  method: FscMethod;
  baseFuelPrice: number;
  currentFuelPrice: number;
  fuelEconomy: number; // in matching distance/volume unit (e.g. MPG when distance is miles & price is $/gal)
  billableDistance: number;
  eligibleLinehaul: number;
  percentageRate: number;
  bandIncrementPrice: number; // e.g. $0.05 per gallon step
  bandRatePerDistance: number; // e.g. $0.01 per mile per step
  allowNegative: boolean;
  capPerDistance?: number;
}) {
  const deltaPrice = params.currentFuelPrice - params.baseFuelPrice;
  const effectiveDelta = params.allowNegative ? deltaPrice : Math.max(0, deltaPrice);
  const dist = Math.max(0, params.billableDistance);
  const econ = Math.max(0.1, params.fuelEconomy);

  let surchargePerDistance = 0;
  let totalSurcharge = 0;

  if (params.method === "delta_per_distance") {
    surchargePerDistance = effectiveDelta / econ;
    if (typeof params.capPerDistance === "number" && params.capPerDistance > 0) {
      surchargePerDistance = params.allowNegative
        ? Math.max(-params.capPerDistance, Math.min(surchargePerDistance, params.capPerDistance))
        : Math.min(surchargePerDistance, params.capPerDistance);
    }
    totalSurcharge = surchargePerDistance * dist;
  } else if (params.method === "table_band") {
    const step = Math.max(0.01, params.bandIncrementPrice);
    const eps = 1e-9;
    const bands =
      effectiveDelta >= 0
        ? Math.floor((effectiveDelta + eps) / step)
        : Math.ceil((effectiveDelta - eps) / step);
    surchargePerDistance = bands * Math.max(0, params.bandRatePerDistance);
    if (typeof params.capPerDistance === "number" && params.capPerDistance > 0) {
      surchargePerDistance = params.allowNegative
        ? Math.max(-params.capPerDistance, Math.min(surchargePerDistance, params.capPerDistance))
        : Math.min(surchargePerDistance, params.capPerDistance);
    }
    totalSurcharge = surchargePerDistance * dist;
  } else {
    const pct = Math.max(0, params.percentageRate) / 100;
    totalSurcharge = Math.max(0, params.eligibleLinehaul) * pct;
    surchargePerDistance = dist > 0 ? totalSurcharge / dist : 0;
  }

  const fuelCostPerDistance = Math.max(0, params.currentFuelPrice) / econ;

  return {
    deltaPrice,
    effectiveDelta,
    surchargePerDistance,
    totalSurcharge,
    fuelCostPerDistance,
  };
}

/* -------------------------------------------------------------------------- */
/* 4. POD & Freight Invoice Packet Checker                                    */
/* -------------------------------------------------------------------------- */

export function calculateInvoiceDueDate(deliveryDateIso: string, netDays: number): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDateIso)) return "";
  const [y, m, d] = deliveryDateIso.split("-").map(Number);
  const check = new Date(Date.UTC(y, m - 1, d));
  if (
    check.getUTCFullYear() !== y ||
    check.getUTCMonth() !== m - 1 ||
    check.getUTCDate() !== d
  ) {
    return "";
  }
  const dt = new Date(Date.UTC(y, m - 1, d + Math.max(0, Math.floor(netDays))));
  return dt.toISOString().slice(0, 10);
}

export function auditInvoicePacket(params: {
  agreedLinehaul: number;
  agreedFsc: number;
  agreedAccessorials: number;
  billedInvoiceTotal: number;
  hasRateCon: boolean;
  hasBol: boolean;
  hasSignedPod: boolean;
  hasAccessorialReceipts: boolean;
  hasLoadReference: boolean;
  deliveryDateIso: string;
  netPaymentDays: number;
  currencySymbol?: string;
}) {
  const sym = params.currencySymbol ?? "$";
  const agreedTotal =
    Math.max(0, params.agreedLinehaul) +
    Math.max(0, params.agreedFsc) +
    Math.max(0, params.agreedAccessorials);
  const billed = Math.max(0, params.billedInvoiceTotal);
  const variance = billed - agreedTotal;

  const warnings: string[] = [];
  if (agreedTotal <= 0 && billed <= 0) {
    warnings.push("Agreed rate and billed invoice total are both zero, enter invoice amounts.");
  }
  if (!params.hasLoadReference) warnings.push("Missing load / PO reference number on packet.");
  if (!params.hasRateCon) warnings.push("Signed Rate Confirmation is missing.");
  if (!params.hasBol) warnings.push("Bill of Lading (BOL / Consignment Note) is missing.");
  if (!params.hasSignedPod) warnings.push("Signed Proof of Delivery (POD) is missing or unsigned.");
  if (params.agreedAccessorials > 0 && !params.hasAccessorialReceipts) {
    warnings.push("Accessorials billed without supporting lumper / detention / scale receipts.");
  }
  if (Math.round(billed * 100) !== Math.round(agreedTotal * 100)) {
    const sign = variance > 0 ? "+" : "-";
    warnings.push(
      `Invoice total differs from agreed rate by ${sign}${sym}${Math.abs(variance).toFixed(2)}.`,
    );
  }

  const dueDateIso = calculateInvoiceDueDate(params.deliveryDateIso, params.netPaymentDays);
  if (!params.deliveryDateIso) {
    warnings.push("Delivery / POD date is blank, payment due date cannot be computed.");
  } else if (!dueDateIso) {
    warnings.push("Delivery / POD date is invalid.");
  }
  const readyToSubmit = warnings.length === 0;

  return {
    agreedTotal,
    billed,
    variance,
    warnings,
    readyToSubmit,
    dueDateIso,
  };
}


/* -------------------------------------------------------------------------- */
/* 5. Dispatch Fee & ROI Calculator (Phase 3C)                                */
/* -------------------------------------------------------------------------- */

export function calculateDispatchFeeRoi(params: {
  trucks: number;
  weeklyGrossPerTruck: number;
  pctFeeRate: number;
  flatWeeklyFeePerTruck: number;
  inHouseMonthlySalary: number;
  payrollBurdenPct?: number;
  expectedRateUpliftPct: number;
  ownerHoursSavedPerWeek: number;
  ownerHourlyValue: number;
}) {
  const WEEKS_PER_MONTH = 52 / 12;
  const trucks = Math.max(1, Math.floor(params.trucks));
  const dispatchersNeeded = Math.max(1, Math.ceil(trucks / 7));
  const payrollBurdenPct = Math.min(60, Math.max(0, params.payrollBurdenPct ?? 18));
  const weeklyGross = Math.max(0, params.weeklyGrossPerTruck) * trucks;
  const monthlyGross = weeklyGross * WEEKS_PER_MONTH;

  const pctRate = Math.max(0, params.pctFeeRate) / 100;
  const upliftRate = Math.max(0, params.expectedRateUpliftPct) / 100;
  const upliftGrossWeekly = weeklyGross * upliftRate;
  const liftedWeeklyGross = weeklyGross + upliftGrossWeekly;

  const pctWeeklyCost = liftedWeeklyGross * pctRate;
  const flatWeeklyCost = Math.max(0, params.flatWeeklyFeePerTruck) * trucks;
  const inHouseMonthlyCost =
    Math.max(0, params.inHouseMonthlySalary) * dispatchersNeeded * (1 + payrollBurdenPct / 100);
  const inHouseWeeklyCost = inHouseMonthlyCost / WEEKS_PER_MONTH;

  const timeValueWeekly =
    Math.max(0, params.ownerHoursSavedPerWeek) * Math.max(0, params.ownerHourlyValue);

  // Break-even uplift % needed so liftedGross * (1 - pctRate) >= baseGross
  const breakEvenUpliftPct = pctRate >= 1 ? null : (pctRate / (1 - pctRate)) * 100;

  const pctNetImpactWeekly = upliftGrossWeekly - pctWeeklyCost + timeValueWeekly;
  const flatNetImpactWeekly = upliftGrossWeekly - flatWeeklyCost + timeValueWeekly;
  const inHouseNetImpactWeekly = upliftGrossWeekly - inHouseWeeklyCost + timeValueWeekly;

  return {
    dispatchersNeeded,
    payrollBurdenPct,
    weeklyGross,
    monthlyGross,
    upliftGrossWeekly,
    pctWeeklyCost,
    pctMonthlyCost: pctWeeklyCost * WEEKS_PER_MONTH,
    flatWeeklyCost,
    flatMonthlyCost: flatWeeklyCost * WEEKS_PER_MONTH,
    inHouseWeeklyCost,
    inHouseMonthlyCost,
    timeValueWeekly,
    breakEvenUpliftPct,
    pctNetImpactWeekly,
    flatNetImpactWeekly,
    inHouseNetImpactWeekly,
  };
}

/* -------------------------------------------------------------------------- */
/* 6. Driver Pay & Weekly Settlement Calculator (Phase 3C)                    */
/* -------------------------------------------------------------------------- */

export type DriverPayModel = "per_mile" | "pct_gross" | "flat_load";

export function calculateDriverSettlement(params: {
  payModel: DriverPayModel;
  loadedMiles: number;
  emptyMiles: number;
  loadedRatePerMile: number;
  emptyRatePerMile: number;
  grossLoadRevenue: number;
  driverPctOfGross: number;
  loadCount: number;
  flatPayPerLoad: number;
  detentionPay: number;
  layoverStopPay: number;
  bonusReimbursements: number;
  expenseReimbursements?: number;
  fuelAdvance: number;
  escrowDeduction: number;
  insuranceLeaseDeduction: number;
  otherDeductions: number;
}) {
  let basePay = 0;
  if (params.payModel === "per_mile") {
    basePay =
      Math.max(0, params.loadedMiles) * Math.max(0, params.loadedRatePerMile) +
      Math.max(0, params.emptyMiles) * Math.max(0, params.emptyRatePerMile);
  } else if (params.payModel === "pct_gross") {
    basePay =
      Math.max(0, params.grossLoadRevenue) * (Math.max(0, params.driverPctOfGross) / 100);
  } else {
    basePay = Math.max(0, params.loadCount) * Math.max(0, params.flatPayPerLoad);
  }

  const taxableAdditions =
    Math.max(0, params.detentionPay) +
    Math.max(0, params.layoverStopPay) +
    Math.max(0, params.bonusReimbursements);
  const nonTaxableReimbursements = Math.max(0, params.expenseReimbursements ?? 0);
  const additions = taxableAdditions + nonTaxableReimbursements;
  const taxableGrossPay = basePay + taxableAdditions;
  const grossPay = taxableGrossPay + nonTaxableReimbursements;

  const totalDeductions =
    Math.max(0, params.fuelAdvance) +
    Math.max(0, params.escrowDeduction) +
    Math.max(0, params.insuranceLeaseDeduction) +
    Math.max(0, params.otherDeductions);

  const netSettlement = grossPay - totalDeductions;
  const totalMiles = Math.max(0, params.loadedMiles) + Math.max(0, params.emptyMiles);
  const effectivePayPerMile =
    params.payModel === "per_mile" && totalMiles > 0 ? taxableGrossPay / totalMiles : null;
  const carrierRetainedAfterGrossPay =
    params.payModel === "pct_gross" ? Math.max(0, params.grossLoadRevenue) - grossPay : null;

  return {
    basePay,
    taxableAdditions,
    nonTaxableReimbursements,
    additions,
    taxableGrossPay,
    grossPay,
    totalDeductions,
    netSettlement,
    effectivePayPerMile,
    carrierRetainedAfterGrossPay,
  };
}

/* -------------------------------------------------------------------------- */
/* 7. Freight Factoring Cost & Cashflow Calculator (Phase 3C)                 */
/* -------------------------------------------------------------------------- */

export function calculateFactoringComparison(params: {
  invoiceAmount: number;
  factoringFeePct: number;
  reservePct: number;
  transferFee: number;
  quickPayFeePct: number;
  quickPayTransferFee: number;
  standardNetDays: number;
  monthlyInvoices: number;
  factoringPayoutDays?: number;
  quickPayPayoutDays?: number;
}) {
  const inv = Math.max(0, params.invoiceAmount);
  const factFee = inv * (Math.max(0, params.factoringFeePct) / 100) + Math.max(0, params.transferFee);
  const reserveHeld = inv * (Math.max(0, params.reservePct) / 100);
  const immediateAdvance = Math.max(0, inv - factFee - reserveHeld);
  const totalReceivedAfterReserve = Math.max(0, inv - factFee);

  const qpFee = inv * (Math.max(0, params.quickPayFeePct) / 100) + Math.max(0, params.quickPayTransferFee);
  const qpNetReceived = Math.max(0, inv - qpFee);

  const days = Math.max(1, params.standardNetDays);
  const factPayout = Math.max(0, Math.floor(params.factoringPayoutDays ?? 0));
  const qpPayout = Math.max(0, Math.floor(params.quickPayPayoutDays ?? 2));
  const factDaysAccelerated = days - factPayout;
  const qpDaysAccelerated = days - qpPayout;

  const factoringEffectiveApr: number | null =
    immediateAdvance > 0 && factDaysAccelerated > 0
      ? (factFee / immediateAdvance) * (365 / factDaysAccelerated) * 100
      : null;
  const quickPayEffectiveApr: number | null =
    qpNetReceived > 0 && qpDaysAccelerated > 0
      ? (qpFee / qpNetReceived) * (365 / qpDaysAccelerated) * 100
      : null;

  const monthlyCount = Math.max(1, Math.floor(params.monthlyInvoices));
  const annualFactoringCost = factFee * monthlyCount * 12;
  const annualQuickPayCost = qpFee * monthlyCount * 12;
  const workingCapitalBridged = inv * monthlyCount * (days / 30);

  return {
    factFee,
    reserveHeld,
    immediateAdvance,
    totalReceivedAfterReserve,
    qpFee,
    qpNetReceived,
    factoringEffectiveApr,
    quickPayEffectiveApr,
    annualFactoringCost,
    annualQuickPayCost,
    annualSavingsQuickPayVsFactoring: annualFactoringCost - annualQuickPayCost,
    workingCapitalBridged,
  };
}

/* -------------------------------------------------------------------------- */
/* 8. Weekly Truck Dispatch & Revenue Planner (Phase 3C)                      */
/* -------------------------------------------------------------------------- */

export type WeeklyLoadItem = {
  id: string;
  day: string;
  lane: string;
  revenue: number;
  loadedMiles: number;
  deadheadMiles: number;
  directExpenses: number; // fuel + tolls + lumper
};

export function calculateWeeklyDispatchPlan(params: {
  loads: readonly WeeklyLoadItem[];
  fixedWeeklyOverhead: number;
  driverPayPct: number;
  dispatchFactoringPct: number;
  targetWeeklyNet: number;
}) {
  const totalRevenue = params.loads.reduce((s, l) => s + Math.max(0, l.revenue), 0);
  const totalLoadedMiles = params.loads.reduce((s, l) => s + Math.max(0, l.loadedMiles), 0);
  const totalDeadheadMiles = params.loads.reduce((s, l) => s + Math.max(0, l.deadheadMiles), 0);
  const totalMiles = totalLoadedMiles + totalDeadheadMiles;
  const deadheadPct = totalMiles > 0 ? (totalDeadheadMiles / totalMiles) * 100 : 0;

  const totalDirectExpenses = params.loads.reduce((s, l) => s + Math.max(0, l.directExpenses), 0);
  const driverPay = totalRevenue * (Math.max(0, params.driverPayPct) / 100);
  const feeCost = totalRevenue * (Math.max(0, params.dispatchFactoringPct) / 100);
  const fixedOverhead = Math.max(0, params.fixedWeeklyOverhead);

  const totalCosts = totalDirectExpenses + driverPay + feeCost + fixedOverhead;
  const netProfit = totalRevenue - totalCosts;
  const allInRpm = totalMiles > 0 ? totalRevenue / totalMiles : 0;
  const profitPerMile = totalMiles > 0 ? netProfit / totalMiles : 0;
  const targetGap = netProfit - Math.max(0, params.targetWeeklyNet);

  return {
    loadCount: params.loads.length,
    totalRevenue,
    totalLoadedMiles,
    totalDeadheadMiles,
    totalMiles,
    deadheadPct,
    totalDirectExpenses,
    driverPay,
    feeCost,
    fixedOverhead,
    totalCosts,
    netProfit,
    allInRpm,
    profitPerMile,
    targetGap,
  };
}
