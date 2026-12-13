/**
 * Golden-fixture & boundary unit test suite for ZAFTYS Free Tools pure math modules.
 * Bundles TypeScript modules via Vite's bundled esbuild (zero extra npm dependencies)
 * and runs deterministic assertions across all calculators, IST dates, and LR/GST helpers.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "zaftys-tool-tests-"));

async function loadTs(relPath) {
  const outFile = path.join(tmpDir, path.basename(relPath, ".ts") + ".mjs");
  await build({
    entryPoints: [path.resolve(relPath)],
    bundle: true,
    format: "esm",
    platform: "node",
    outfile: outFile,
    logLevel: "silent",
  });
  return import(pathToFileURL(outFile).href);
}

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`PASS ${name}`);
}

try {
  const calc = await loadTs("src/lib/tools/calculators.ts");
  const lr = await loadTs("src/lib/tools/lr-helpers.ts");
  const disp = await loadTs("src/lib/tools/dispatch-calculators.ts");

  // 1. Unit conversions
  test("toFeet handles ft, in, cm, mm and guards invalid inputs", () => {
    assert.equal(calc.toFeet(10, "ft"), 10);
    assert.equal(calc.toFeet(24, "in"), 2);
    assert.ok(Math.abs(calc.toFeet(304.8, "cm") - 10) < 1e-6);
    assert.ok(Math.abs(calc.toFeet(3048, "mm") - 10) < 1e-6);
    assert.equal(calc.toFeet(0, "cm"), 0);
    assert.equal(calc.toFeet(-5, "ft"), 0);
    assert.equal(calc.toFeet(Number.NaN, "ft"), 0);
  });

  // 2. 32ft Container & Truck Load Calculator
  test("32ft Load: heightExceeds is never masked by Multi-Truck verdict", () => {
    const res = calc.calculateMultiSkuLoad({
      items: [
        {
          id: "1",
          name: "Tall Machinery",
          length: 10,
          width: 4,
          height: 9, // exceeds 8ft 32ft-sxl/mxl internal height
          unit: "ft",
          qty: 20, // forces trucksNeeded > 1
          weightKgPerUnit: 500,
          stackable: false,
          maxLayers: 1,
        },
      ],
      packingEfficiencyPct: 90,
      targetTruckId: "32ft-sxl",
    });
    assert.equal(res.targetRow.heightExceeds, true);
    assert.equal(res.targetRow.verdict, "Height Exceeds");
  });

  test("32ft Load: 2D grid floor-fill catches wide 1-wide cargo", () => {
    // 4.5 ft wide × 4 ft long cannot sit 2-wide in an 8 ft wide deck (only 1 wide × 8 long = 8 max)
    const res = calc.calculateMultiSkuLoad({
      items: [
        {
          id: "1",
          name: "Wide Skid",
          length: 4.5,
          width: 4.5,
          height: 4,
          unit: "ft",
          qty: 10,
          weightKgPerUnit: 300,
          stackable: false,
          maxLayers: 1,
        },
      ],
      packingEfficiencyPct: 100,
      targetTruckId: "32ft-sxl",
    });
    assert.ok(res.targetRow.floorFillPct > 100, `Expected floorFillPct > 100, got ${res.targetRow.floorFillPct}`);
    assert.ok(res.targetRow.trucksNeeded >= 2);
  });

  // 3. India Axle Load & GVW Calculator
  test("Axle/GVW: 10w-3a default RC 28.0T vs MoRTH ceiling 28.5T & Sec 194 fines", () => {
    const ok = calc.calculateAxleGvw({
      configId: "10w-3a",
      pneumaticSuspension: false,
      tareMt: 9.5,
      cargoMt: 18.5,
    });
    assert.equal(ok.legalGvwMt, 28.0);
    assert.equal(ok.morthCeilingMt, 28.5);
    assert.equal(ok.status, "Legal");
    assert.equal(ok.sec194FineInr, 0);

    const capped = calc.calculateAxleGvw({
      configId: "10w-3a",
      pneumaticSuspension: false,
      tareMt: 9.5,
      cargoMt: 22.0,
      rcGvwOverrideMt: 32.0,
    });
    assert.equal(capped.rcCappedByMorth, true);
    assert.equal(capped.legalGvwMt, 28.5);
    assert.equal(capped.status, "Overloaded (Sec 194 Fine Exposure)");
    // Gross = 31.5 MT, excess = 3.0 MT -> 20,000 + 3 * 2,000 = 26,000
    assert.equal(capped.sec194FineInr, 26000);
  });

  // 4. Diesel Escalation & Negative Adjustment
  test("Diesel Escalation: deadband, one-way lock, and cap/floor clamping", () => {
    const within = calc.calculateDieselEscalation({
      method: "weightage",
      baseRate: 50000,
      baseDiesel: 90,
      currentDiesel: 91.5,
      fuelWeightagePct: 35,
      distanceKm: 700,
      kmpl: 3.5,
      deadbandValue: 2,
      deadbandMode: "inr",
    });
    assert.equal(within.triggered, false);
    assert.equal(within.deltaInr, 0);

    const oneWay = calc.calculateDieselEscalation({
      method: "weightage",
      baseRate: 50000,
      baseDiesel: 90,
      currentDiesel: 82,
      fuelWeightagePct: 35,
      distanceKm: 700,
      kmpl: 3.5,
      deadbandValue: 2,
      allowNegativeAdjustment: false,
    });
    assert.equal(oneWay.triggered, false);
    assert.equal(oneWay.deltaInr, 0);

    const capped = calc.calculateDieselEscalation({
      method: "weightage",
      baseRate: 100000,
      baseDiesel: 90,
      currentDiesel: 120,
      fuelWeightagePct: 40,
      distanceKm: 700,
      kmpl: 3.5,
      deadbandValue: 2,
      capPct: 5,
    });
    assert.equal(capped.deltaPct, 5);
    assert.equal(capped.deltaInr, 5000);
  });

  // 5. Freight Rate & PTKM
  test("Freight Rate & PTKM: revenue margin and denominator check", () => {
    const res = calc.calculateFreightRate({
      distanceKm: 500,
      dieselPriceInr: 90,
      kmpl: 5,
      payloadMt: 10,
      tollInr: 1000,
      driverAndMiscInr: 2000,
      tripDays: 2,
      fixedPerDayInr: 4000,
      emptyReturnPct: 0,
      marginPct: 20,
      compareQuoteInr: 15000,
    });
    // diesel = 9000, toll+crew = 3000, fixed = 8000 -> base = 20,000; 20% margin on revenue -> 25,000
    assert.equal(res.totalBaseCost, 20000);
    assert.equal(res.midQuote, 25000);
    assert.equal(res.ptkm, 5); // 25,000 / (10 * 500)
    assert.equal(res.quoteComparison?.verdict, "Below Cost");
  });

  // 6. e-Way Bill Validity (CGST Rule 138(10))
  test("e-Way Bill Validity: 200 km normal & 20 km ODC exact boundaries + year rollover", () => {
    const n1 = calc.calculateEwayBillValidity({
      distanceKm: 200,
      cargoType: "normal",
      generatedDateIso: "2026-12-31",
      generatedTime: "10:00",
      nowMs: Date.parse("2026-12-31T12:00:00+05:30"),
    });
    assert.equal(n1.validityDays, 1);
    assert.equal(n1.expiryIsoDate, "2027-01-01");
    assert.equal(n1.liveStatus, "Active");

    const n2 = calc.calculateEwayBillValidity({
      distanceKm: 201,
      cargoType: "normal",
      generatedDateIso: "2026-12-31",
      generatedTime: "10:00",
    });
    assert.equal(n2.validityDays, 2);

    const odc = calc.calculateEwayBillValidity({
      distanceKm: 21,
      cargoType: "odc",
      generatedDateIso: "2026-12-10",
    });
    assert.equal(odc.validityDays, 2);
  });

  // 7. ODC Permit & Trailer Matcher
  test("ODC Matcher: in-gauge vs hydraulic HT-class permit fee", () => {
    const inGauge = calc.calculateOdcPermitAndTrailer({
      cargoLengthM: 10,
      cargoWidthM: 2.4,
      cargoHeightM: 2.2,
      cargoWeightMt: 20,
      indivisible: true,
      deckId: "flatbed",
      routeDistanceKm: 250,
    });
    assert.equal(inGauge.odcStatus, "IN-GAUGE (No ODC Permit)");
    assert.equal(inGauge.totalNhPermitFeeInr, 0);

    const heavy = calc.calculateOdcPermitAndTrailer({
      cargoLengthM: 14,
      cargoWidthM: 3.8,
      cargoHeightM: 3.6,
      cargoWeightMt: 110,
      indivisible: true,
      deckId: "hydraulic_modular",
      routeDistanceKm: 100,
    });
    assert.equal(heavy.odcStatus, "ODC / OWC PERMIT REQUIRED");
    assert.ok(heavy.recommendedHt && heavy.totalNhPermitFeeInr > 0);
  });

  // 8. Trip Profit
  test("Trip Profit: monthly and annual commission arithmetic", () => {
    const res = calc.calculateTripProfit({
      revenueInr: 60000,
      distanceKm: 700,
      dieselInr: 20000,
      tollInr: 3000,
      battaInr: 4000,
      loadingMiscInr: 2000,
      commissionInr: 3000,
      detentionCostInr: 0,
      emiFixedInr: 10000,
      tripsPerMonth: 5,
    });
    assert.equal(res.totalExpense, 42000);
    assert.equal(res.netProfit, 18000);
    assert.equal(res.monthlyNetProfit, 90000);
    assert.equal(res.annualCommissionLeakage, 180000);
    assert.equal(res.healthVerdict, "Healthy Margin");
  });

  // 9. LR / Bilty Helpers
  test("LR Helpers: Indian words, GSTIN/EWB validation, serial increment, GST modes", () => {
    assert.equal(lr.numberToIndianWords(0), "Rupees Zero Only");
    assert.equal(lr.numberToIndianWords(125000), "Rupees One Lakh Twenty Five Thousand Only");
    assert.equal(lr.isValidGstin("27AAACV8821K1Z2"), true);
    assert.equal(lr.isValidGstin("INVALID"), false);
    assert.equal(lr.extractGstinStateCode("27AAACV8821K1Z2"), "27");
    assert.equal(lr.isValidEwayBill("341892047712"), true);
    assert.equal(lr.isValidEwayBill("12345"), false);
    assert.equal(lr.incrementLrNumber("LR-2026-0109"), "LR-2026-0110");

    const rcm = lr.getLrGstMeta({ mode: "rcm_5", subtotal: 50000, supplyType: "inter", gstPayableBy: "Consignee" });
    assert.equal(rcm.gstAmount, 0);
    assert.equal(rcm.grandTotal, 50000);

    const fcmIntra = lr.getLrGstMeta({ mode: "fcm_18", subtotal: 10000, supplyType: "intra", gstPayableBy: "GTA" });
    assert.equal(fcmIntra.cgst, 900);
    assert.equal(fcmIntra.sgst, 900);
    assert.equal(fcmIntra.igst, 0);
    assert.equal(fcmIntra.grandTotal, 11800);
  });

  // 10. Load Comparison & Best Load Picker
  test("Load Comparison: deadhead, fee bases, and target revenue solver", () => {
    const profile = {
      cpm: 1.8,
      dispatchFeePct: 5,
      dispatchFeeBase: "all_revenue",
      factoringFeePct: 3,
      factoringFeeBase: "all_revenue",
      targetProfit: 1000,
    };
    const r = disp.evaluateLoadOffer(
      {
        id: "1",
        label: "Offer A",
        broker: "Demo",
        origin: "Dallas, TX",
        destination: "Atlanta, GA",
        linehaul: 2200,
        fuelSurcharge: 300,
        confirmedAccessorials: 0,
        loadedMiles: 800,
        deadheadMiles: 100,
        repositioningMiles: 0,
        tripDays: 2,
        extraExpenses: 50,
      },
      profile,
    );
    // totalRevenue = 2500, totalMiles = 900, cpmCost = 1620, fees = 8% of 2500 = 200, extra = 50 -> netProfit = 630
    assert.equal(r.totalRevenue, 2500);
    assert.equal(r.totalMiles, 900);
    assert.ok(Math.abs(r.netProfit - 630) < 1e-6);
    assert.equal(r.invalidFees, false);
    assert.ok(r.breakEvenRevenue && r.breakEvenRevenue < 2500);
    assert.ok(r.targetRevenue && r.targetRevenue > 2500);
  });

  // 11. Detention, Layover & TONU
  test("Detention: free time + grace + 30-min round-up + invalid timestamp guard", () => {
    const d1 = disp.calculateDetentionEvent({
      startIso: "2026-12-10T08:00:00Z",
      endIso: "2026-12-10T11:10:00Z", // 190 min; free 120, grace 15 -> 70 min over -> rounds up to 90 min (1.5h)
      freeMinutes: 120,
      graceMinutes: 15,
      hourlyRate: 75,
      rounding: "up_30",
    });
    assert.equal(d1.valid, true);
    assert.equal(d1.billableMinutes, 90);
    assert.equal(d1.charge, 112.5);

    const bad = disp.calculateDetentionEvent({
      startIso: "2026-12-10T12:00:00Z",
      endIso: "2026-12-10T10:00:00Z",
      freeMinutes: 120,
      graceMinutes: 0,
      hourlyRate: 75,
      rounding: "exact",
    });
    assert.equal(bad.valid, false);
  });

  // 12. Fuel Surcharge
  test("Fuel Surcharge: delta/mile, table band, negative floor, and cap", () => {
    const f1 = disp.calculateFuelSurcharge({
      method: "delta_per_distance",
      baseFuelPrice: 1.25,
      currentFuelPrice: 3.65,
      fuelEconomy: 6,
      billableDistance: 500,
      eligibleLinehaul: 1500,
      percentageRate: 0,
      bandIncrementPrice: 0.05,
      bandRatePerDistance: 0.01,
      allowNegative: false,
    });
    // (3.65 - 1.25) / 6 = 0.40/mi * 500 = $200
    assert.ok(Math.abs(f1.surchargePerDistance - 0.4) < 1e-6);
    assert.ok(Math.abs(f1.totalSurcharge - 200) < 1e-6);

    const negLocked = disp.calculateFuelSurcharge({
      method: "delta_per_distance",
      baseFuelPrice: 4.0,
      currentFuelPrice: 3.4,
      fuelEconomy: 6,
      billableDistance: 500,
      eligibleLinehaul: 1500,
      percentageRate: 0,
      bandIncrementPrice: 0.05,
      bandRatePerDistance: 0.01,
      allowNegative: false,
    });
    assert.equal(negLocked.totalSurcharge, 0);
  });

  // 13. POD & Invoice Packet Checker
  test("POD & Invoice Packet: variance detection and Net 30 leap-year due date", () => {
    const p1 = disp.auditInvoicePacket({
      agreedLinehaul: 2000,
      agreedFsc: 250,
      agreedAccessorials: 150,
      billedInvoiceTotal: 2500,
      hasRateCon: true,
      hasBol: true,
      hasSignedPod: false,
      hasAccessorialReceipts: false,
      hasLoadReference: true,
      deliveryDateIso: "2028-02-15",
      netPaymentDays: 30,
    });
    assert.equal(p1.agreedTotal, 2400);
    assert.equal(p1.variance, 100);
    assert.equal(p1.readyToSubmit, false);
    assert.equal(p1.dueDateIso, "2028-03-16"); // 2028 is leap year (29 days in Feb)
  });

  // 14. Dispatch Fee & ROI
  test("Dispatch Fee ROI: break-even rate uplift and cost comparison", () => {
    const r = disp.calculateDispatchFeeRoi({
      trucks: 2,
      weeklyGrossPerTruck: 5000,
      pctFeeRate: 10,
      flatWeeklyFeePerTruck: 250,
      inHouseMonthlySalary: 4000,
      expectedRateUpliftPct: 0,
      ownerHoursSavedPerWeek: 10,
      ownerHourlyValue: 50,
    });
    assert.equal(r.weeklyGross, 10000);
    assert.equal(r.pctWeeklyCost, 1000);
    assert.equal(r.flatWeeklyCost, 500);
    assert.ok(Math.abs(r.breakEvenUpliftPct - 11.111111) < 1e-3);
  });

  // 15. Driver Pay & Settlement
  test("Driver Settlement: per-mile, additions, deductions, net check", () => {
    const r = disp.calculateDriverSettlement({
      payModel: "per_mile",
      loadedMiles: 2000,
      emptyMiles: 200,
      loadedRatePerMile: 0.65,
      emptyRatePerMile: 0.5,
      grossLoadRevenue: 5500,
      driverPctOfGross: 25,
      loadCount: 3,
      flatPayPerLoad: 400,
      detentionPay: 75,
      layoverStopPay: 25,
      bonusReimbursements: 0,
      fuelAdvance: 100,
      escrowDeduction: 50,
      insuranceLeaseDeduction: 0,
      otherDeductions: 0,
    });
    assert.equal(r.basePay, 1400);
    assert.equal(r.grossPay, 1500);
    assert.equal(r.netSettlement, 1350);
  });

  // 16. Freight Factoring vs QuickPay
  test("Factoring Comparison: fee, reserve holdback, advance, and annualized APR", () => {
    const r = disp.calculateFactoringComparison({
      invoiceAmount: 2000,
      factoringFeePct: 3,
      reservePct: 5,
      transferFee: 15,
      quickPayFeePct: 2,
      quickPayTransferFee: 0,
      standardNetDays: 30,
      monthlyInvoices: 10,
    });
    assert.equal(r.factFee, 75);
    assert.equal(r.reserveHeld, 100);
    assert.equal(r.immediateAdvance, 1825);
    assert.equal(r.qpFee, 40);
    assert.equal(r.annualSavingsQuickPayVsFactoring, (75 - 40) * 120);
  });

  // 17. Weekly Dispatch Planner
  test("Weekly Dispatch Planner: totals, deadhead %, and net profit vs target", () => {
    const r = disp.calculateWeeklyDispatchPlan({
      loads: [
        { id: "1", day: "Mon", lane: "A-B", revenue: 3000, loadedMiles: 900, deadheadMiles: 100, directExpenses: 600 },
        { id: "2", day: "Thu", lane: "B-A", revenue: 2000, loadedMiles: 900, deadheadMiles: 100, directExpenses: 600 },
      ],
      fixedWeeklyOverhead: 1000,
      driverPayPct: 25,
      dispatchFactoringPct: 5,
      targetWeeklyNet: 1200,
    });
    // Revenue 5000, miles 2000 (10% DH), expenses 1200, driver 1250, fees 250, fixed 1000 -> totalCost 3700 -> net 1300
    assert.equal(r.totalRevenue, 5000);
    assert.equal(r.deadheadPct, 10);
    assert.equal(r.netProfit, 1300);
    assert.equal(r.targetGap, 100);
  });

  // 18. Phase 4 Regression Guards (IEEE-754, 32ft default fit, LR confidentiality, e-Way crash guard)
  test("Phase 4 Regressions: 32ft 450 cartons, Axle/FSC IEEE-754, LR hideAmounts, e-Way max distance", () => {
    // 32ft default 450 cartons (60x40x40 cm, 18 kg, 5 layers) must fit 1x 32ft SXL
    const load32 = calc.calculateMultiSkuLoad({
      items: [{ id: "1", name: "FMCG", length: 60, width: 40, height: 40, unit: "cm", weightKgPerUnit: 18, qty: 450, stackable: true, maxLayers: 5 }],
      packingEfficiencyPct: 85,
      targetTruckId: "32ft-sxl",
    });
    assert.equal(load32.targetRow.trucksNeeded, 1);

    // Axle IEEE-754: 9.3 + 19.9 - 28.2 = 1.0000000000000036 must charge 1 MT (22,000), not 2 MT (24,000)
    const axle = calc.calculateAxleGvw({ configId: "10w-3a", tareMt: 9.3, cargoMt: 19.9, rcGvwOverrideMt: 28.2 });
    assert.equal(axle.sec194FineInr, 22000);

    // FSC IEEE-754 table band: (1.40 - 1.25) / 0.05 = 3 bands exactly -> $0.03/mi * 100 = $3.00
    const fsc = disp.calculateFuelSurcharge({
      method: "table_band",
      baseFuelPrice: 1.25,
      currentFuelPrice: 1.4,
      fuelEconomy: 6,
      billableDistance: 100,
      eligibleLinehaul: 0,
      percentageRate: 0,
      bandIncrementPrice: 0.05,
      bandRatePerDistance: 0.01,
      allowNegative: false,
    });
    assert.ok(Math.abs(fsc.totalSurcharge - 3.0) < 1e-6);

    // LR confidentiality & double-hyphen guard
    assert.equal(lr.incrementLrNumber(""), "LR-2026-001");
    const rcmHidden = lr.getLrGstMeta({ mode: "rcm_5", subtotal: 53700, supplyType: "inter", gstPayableBy: "Consignee", hideAmounts: true });
    assert.equal(rcmHidden.declaration.includes("2,685"), false);

    // e-Way huge distance must not throw RangeError
    const ewbHuge = calc.calculateEwayBillValidity({ distanceKm: 99999999999, cargoType: "normal", generatedDateIso: "2026-12-13" });
    assert.ok(ewbHuge.validityDays > 0);

    // Invalid calendar date returns empty string
    assert.equal(disp.calculateInvoiceDueDate("2026-02-31", 30), "");
  });

  console.log(`\nALL ${passed} TOOL UNIT TESTS PASSED.`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
