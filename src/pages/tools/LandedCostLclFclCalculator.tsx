import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalCurrency,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

const SYMBOLS: Record<GlobalCurrency, string> = {
  USD: "$",
  CAD: "CA$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};

const round2 = (n: number) => Math.round(n * 100) / 100;

type LandedCostState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  cbm: number;
  weightKg: number;
  unitsCount: number;
  fobValue: number;
  lclRatePerCbm: number;
  lclFixedFees: number;
  fcl20AllIn: number;
  fcl40AllIn: number;
  insurancePct: number;
  dutyBasis: "fob" | "cif";
  dutyPct: number;
  vatPct: number;
};

const INITIAL_LANDED_COST_STATE: LandedCostState = {
  unitSystem: "metric",
  currency: "USD",
  cbm: 14,
  weightKg: 4800,
  unitsCount: 2000,
  fobValue: 24000,
  lclRatePerCbm: 115,
  lclFixedFees: 650,
  fcl20AllIn: 2100,
  fcl40AllIn: 3250,
  insurancePct: 0.45,
  dutyBasis: "cif",
  dutyPct: 6.5,
  vatPct: 19,
};

const LandedCostLclFclCalculator = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, setState, clearState] = useToolStorage<LandedCostState>(
    "zaftys_global_landed_cost_v1",
    INITIAL_LANDED_COST_STATE,
  );
  const {
    unitSystem,
    currency,
    cbm,
    weightKg,
    unitsCount,
    fobValue,
    lclRatePerCbm,
    lclFixedFees,
    fcl20AllIn,
    fcl40AllIn,
    insurancePct,
    dutyBasis,
    dutyPct,
    vatPct,
  } = state;

  const setUnitSystem = (v: GlobalUnitSystem) => setState((p) => ({ ...p, unitSystem: v }));
  const setCurrency = (v: GlobalCurrency) => setState((p) => ({ ...p, currency: v }));
  const setCbm = (v: number) => setState((p) => ({ ...p, cbm: v }));
  const setWeightKg = (v: number) => setState((p) => ({ ...p, weightKg: v }));
  const setUnitsCount = (v: number) => setState((p) => ({ ...p, unitsCount: v }));
  const setFobValue = (v: number) => setState((p) => ({ ...p, fobValue: v }));
  const setLclRatePerCbm = (v: number) => setState((p) => ({ ...p, lclRatePerCbm: v }));
  const setLclFixedFees = (v: number) => setState((p) => ({ ...p, lclFixedFees: v }));
  const setFcl20AllIn = (v: number) => setState((p) => ({ ...p, fcl20AllIn: v }));
  const setFcl40AllIn = (v: number) => setState((p) => ({ ...p, fcl40AllIn: v }));
  const setInsurancePct = (v: number) => setState((p) => ({ ...p, insurancePct: v }));
  const setDutyBasis = (v: "fob" | "cif") =>
    setState((p) => ({
      ...p,
      dutyBasis: v,
      // Auto-zero default 19% EU VAT when switching to US CBP FOB (US has no federal import VAT)
      vatPct: v === "fob" && p.vatPct === 19 ? 0 : p.vatPct,
    }));
  const setDutyPct = (v: number) => setState((p) => ({ ...p, dutyPct: v }));
  const setVatPct = (v: number) => setState((p) => ({ ...p, vatPct: v }));

  // Hydrate CBM & Weight handoff from Tool 09 (CBM & DIM Weight Calculator)
  useEffect(() => {
    const qCbm = searchParams.get("cbm");
    const qWt = searchParams.get("weightKg");
    if (!qCbm && !qWt) return;
    setState((p) => ({
      ...p,
      ...(qCbm && Number(qCbm) > 0 ? { cbm: Number(qCbm) } : {}),
      ...(qWt && Number(qWt) > 0 ? { weightKg: Number(qWt) } : {}),
    }));
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("cbm");
    nextParams.delete("weightKg");
    setSearchParams(nextParams, { replace: true });
  }, [searchParams, setSearchParams, setState]);

  const sym = SYMBOLS[currency];

  const calc = useMemo(() => {
    const safeCbm = Math.max(0, Number(cbm) || 0);
    const safeWeightKg = Math.max(0, Number(weightKg) || 0);
    const safeFob = Math.max(0, Number(fobValue) || 0);
    const safeLclRate = Math.max(0, Number(lclRatePerCbm) || 0);
    const safeLclFixed = Math.max(0, Number(lclFixedFees) || 0);
    const safeFcl20 = Math.max(0, Number(fcl20AllIn) || 0);
    const safeFcl40 = Math.max(0, Number(fcl40AllIn) || 0);
    const zeroShipment = safeCbm <= 0 && safeWeightKg <= 0;

    const billableWm = Math.max(safeCbm, safeWeightKg / 1000);
    const lclFreight = zeroShipment ? 0 : billableWm * safeLclRate + safeLclFixed;
    // Break-even CBM is strictly computed against 20ft FCL all-in quote
    const breakEvenCbm =
      safeLclRate > 0 && safeFcl20 > 0 ? Math.max(0, (safeFcl20 - safeLclFixed) / safeLclRate) : 0;

    // Enforce realistic ISO container usable capacity (20ft <= 28 CBM / 28,200 kg; 40ft DV <= 58 CBM / 26,700 kg)
    const fits20ft = safeCbm <= 28 && safeWeightKg <= 28200;
    const fits40ft = safeCbm <= 58 && safeWeightKg <= 26700;
    const fcl20Containers = zeroShipment ? 0 : Math.max(1, Math.ceil(Math.max(safeCbm / 28, safeWeightKg / 28200)));
    const fcl40Containers = zeroShipment ? 0 : Math.max(1, Math.ceil(Math.max(safeCbm / 58, safeWeightKg / 26700)));
    const effective20ftCost = safeFcl20 * fcl20Containers;
    const effective40ftCost = safeFcl40 * fcl40Containers;

    // Only compare modes that have a valid > 0 quote (prevent unquoted $0 container from winning as free!)
    const candidates: { name: string; cost: number }[] = [
      { name: "Ocean LCL", cost: lclFreight },
    ];
    if (safeFcl20 > 0 && !zeroShipment) {
      candidates.push({
        name: fcl20Containers === 1 ? "20ft FCL" : `${fcl20Containers}× 20ft FCL`,
        cost: effective20ftCost,
      });
    }
    if (safeFcl40 > 0 && !zeroShipment) {
      candidates.push({
        name: fcl40Containers === 1 ? "40ft FCL" : `${fcl40Containers}× 40ft FCL`,
        cost: effective40ftCost,
      });
    }
    const bestOption = candidates.reduce((best, cur) => (cur.cost < best.cost ? cur : best), candidates[0]);

    const savingsVsLcl = lclFreight - bestOption.cost;
    const safeInsPct = Math.min(25, Math.max(0, Number(insurancePct) || 0));
    const safeDutyPct = Math.min(100, Math.max(0, Number(dutyPct) || 0));
    const safeVatPct = Math.min(100, Math.max(0, Number(vatPct) || 0));
    const safeUnits = Math.max(0, Number(unitsCount) || 0);

    // Exact circular Incoterms 2020 110% CIF marine insurance formula: CIF = (C + F) / (1 - 1.1*r)
    const r = safeInsPct / 100;
    const cfrValue = safeFob + bestOption.cost;
    const insDenom = 1 - 1.1 * r;
    const insuranceCost = insDenom > 0.05 ? (cfrValue * 1.1 * r) / insDenom : cfrValue * 1.1 * r;
    const cifValue = cfrValue + insuranceCost;
    const dutyBase = dutyBasis === "fob" ? safeFob : cifValue;
    const customsDuty = dutyBase * (safeDutyPct / 100);
    const vatAmount = (cifValue + customsDuty) * (safeVatPct / 100);
    const totalLandedCost = cifValue + customsDuty + vatAmount;
    const costPerUnit = safeUnits > 0 ? totalLandedCost / safeUnits : 0;

    return {
      zeroShipment,
      billableWm,
      lclFreight,
      breakEvenCbm,
      fits20ft,
      fits40ft,
      fcl20Containers,
      effective20ftCost,
      effective40ftCost,
      fcl40Containers,
      bestOption,
      savingsVsLcl,
      insuranceCost,
      cifValue,
      customsDuty,
      vatAmount,
      totalLandedCost,
      costPerUnit,
    };
  }, [cbm, weightKg, unitsCount, fobValue, lclRatePerCbm, lclFixedFees, fcl20AllIn, fcl40AllIn, insurancePct, dutyBasis, dutyPct, vatPct]);

  const handleReset = () => {
    clearState();
  };

  const summaryText = [
    `ZAFTYS LCL vs FCL & Landed Cost Summary (${currency})`,
    `Cargo: ${cbm} CBM | ${weightKg} kg (${round2(calc.billableWm)} W/M) | ${unitsCount} units`,
    `LCL Total: ${sym}${round2(calc.lclFreight)} | ${calc.fcl20Containers > 1 ? `${calc.fcl20Containers}× ` : ""}20ft FCL: ${sym}${round2(calc.effective20ftCost)} | ${calc.fcl40Containers > 1 ? `${calc.fcl40Containers}× ` : ""}40ft FCL: ${sym}${round2(calc.effective40ftCost)}`,
    `Break-Even Point: ${round2(calc.breakEvenCbm)} W/M | Recommended: ${calc.bestOption.name}`,
    `CIF Value: ${sym}${round2(calc.cifValue)} | Duty (${dutyBasis.toUpperCase()}): ${sym}${round2(calc.customsDuty)} | VAT/GST: ${sym}${round2(calc.vatAmount)}`,
    `Total Landed Cost: ${sym}${round2(calc.totalLandedCost)} (${sym}${round2(calc.costPerUnit)} / unit)`,
  ].join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: "zaftys-lcl-fcl-landed-cost.pdf",
      title: `LCL vs FCL & Total Landed Cost (${currency})`,
      subtitle: `${cbm} CBM · ${unitsCount} units · Duty Basis: ${dutyBasis.toUpperCase()}`,
      badge: "ZAFTYS Global Tools",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      currencyNote: true,
      sections: [
        {
          heading: "Ocean Mode Comparison",
          rows: [
            ["Ocean LCL (W/M + Fixed CFS)", `${sym}${round2(calc.lclFreight).toLocaleString()}`],
            [calc.fcl20Containers > 1 ? `20ft FCL All-In (${calc.fcl20Containers} containers)` : "20ft FCL All-In", `${sym}${round2(calc.effective20ftCost).toLocaleString()}`],
            [calc.fcl40Containers > 1 ? `40ft FCL All-In (${calc.fcl40Containers} containers)` : "40ft FCL All-In", `${sym}${round2(calc.effective40ftCost).toLocaleString()}`],
            ["Break-Even Volume", `${round2(calc.breakEvenCbm)} W/M`],
            ["Recommended Mode", calc.bestOption.name],
          ],
        },
        {
          heading: "Landed Cost Breakdown",
          rows: [
            ["Product FOB Value", `${sym}${round2(fobValue).toLocaleString()}`],
            ["Freight + Insurance", `${sym}${round2(calc.bestOption.cost + calc.insuranceCost).toLocaleString()}`],
            ["CIF Value", `${sym}${round2(calc.cifValue).toLocaleString()}`],
            [`Import Duty (${dutyPct}% on ${dutyBasis.toUpperCase()})`, `${sym}${round2(calc.customsDuty).toLocaleString()}`],
            [`VAT / GST (${vatPct}%)`, `${sym}${round2(calc.vatAmount).toLocaleString()}`],
            ["Total Landed Cost", `${sym}${round2(calc.totalLandedCost).toLocaleString()}`],
            ["Landed Cost per Unit", `${sym}${round2(calc.costPerUnit).toLocaleString()}`],
          ],
        },
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="landed-cost-lcl-fcl-calculator"
      name="LCL vs FCL Landed Cost Calculator"
      seoTitle="Free LCL vs FCL Break-Even & Landed Cost Calc | ZAFTYS"
      seoDescription="Compare Ocean LCL vs 20ft/40ft FCL freight costs, find exact CBM break-even, and calculate CIF insurance, customs duty, VAT/GST, and per-unit landed cost."
      h1="LCL vs. FCL Break-Even & Total Landed Cost Calculator"
      subtitle="Find the exact CBM break-even point between Ocean LCL and 20ft/40ft FCL, and model CIF insurance, import duties, VAT/GST, and landed cost per unit."
      unitSystem={unitSystem}
      onUnitSystemChange={setUnitSystem}
      showUnitSystem={false}
      currency={currency}
      onCurrencyChange={setCurrency}
      showCurrency
      guideSections={[
        {
          heading: "When Does 20ft FCL Become Cheaper Than LCL?",
          paragraphs: [
            "LCL (Less than Container Load) looks cheaper on per-CBM ocean rates, but destination CFS deconsolidation, delivery order, and minimum doc fees ($450–$900+) quickly erode the savings. Typically, once a shipment reaches 12 to 15 CBM, a dedicated 20ft FCL container costs less overall and avoids port delays.",
          ],
        },
        {
          heading: "FOB vs. CIF Customs Duty Valuation",
          paragraphs: [
            "US Customs (CBP) assesses import duties on the FOB transaction value (excluding ocean freight and insurance), whereas EU, UK, India, and most APAC customs authorities assess duties on the CIF value (FOB + Freight + Insurance), then apply VAT/GST on (CIF + Duty).",
          ],
        },
      ]}
      faqs={[
        {
          question: "How is LCL Break-Even CBM calculated?",
          answer: "Break-Even CBM = (20ft FCL All-In Rate − LCL Fixed Origin/Destination Fees) ÷ LCL Rate per CBM.",
        },
        {
          question: "What is included in Total Landed Cost?",
          answer: "Total Landed Cost = Product FOB Value + International Freight + Marine Cargo Insurance + Import Duty + Import VAT/GST (if non-recoverable).",
        },
      ]}
      relatedLinks={[
        { label: "CBM & DIM Weight Tool", to: paths.globalToolsMap.cbmDimWeightCalculator, kind: "Tool" },
        { label: "Container & Pallet Load Tool", to: paths.globalToolsMap.containerPalletLoadCalculator, kind: "Tool" },
        { label: "Commercial Invoice PDF", to: paths.globalToolsMap.commercialInvoiceGenerator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        <div className="grid gap-3 sm:grid-cols-4">
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Shipment CBM</span>
            <ToolNumberInput min={0} value={cbm} onValueChange={setCbm} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Gross Weight (kg)</span>
            <ToolNumberInput min={0} value={weightKg} onValueChange={setWeightKg} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Total Units (SKUs)</span>
            <ToolNumberInput min={1} integer emptyFallback={1} value={unitsCount} onValueChange={setUnitsCount} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Product FOB Value ({sym})</span>
            <ToolNumberInput min={0} value={fobValue} onValueChange={setFobValue} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
        </div>

        <div className="grid gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:grid-cols-4">
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">LCL Rate ({sym}/W/M)</span>
            <ToolNumberInput min={0} value={lclRatePerCbm} onValueChange={setLclRatePerCbm} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">LCL Fixed CFS/Doc ({sym})</span>
            <ToolNumberInput min={0} value={lclFixedFees} onValueChange={setLclFixedFees} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">20ft FCL All-In ({sym})</span>
            <ToolNumberInput min={0} value={fcl20AllIn} onValueChange={setFcl20AllIn} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">40ft FCL All-In ({sym})</span>
            <ToolNumberInput min={0} value={fcl40AllIn} onValueChange={setFcl40AllIn} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Insurance (%)</span>
            <ToolNumberInput min={0} max={25} value={insurancePct} onValueChange={setInsurancePct} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Duty Basis</span>
            <select value={dutyBasis} onChange={(e) => setDutyBasis(e.target.value as "fob" | "cif")} className="h-8 w-full rounded-md border border-white/15 bg-slate-900/70 px-2 text-xs text-white">
              <option value="cif">CIF (EU / UK / India / APAC)</option>
              <option value="fob">FOB (United States CBP)</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">Import Duty (%)</span>
            <ToolNumberInput min={0} max={100} value={dutyPct} onValueChange={setDutyPct} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] uppercase text-slate-400">VAT / GST (%)</span>
            <ToolNumberInput min={0} max={100} value={vatPct} onValueChange={setVatPct} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </label>
        </div>

        {dutyBasis === "fob" && (
          <p className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-2 text-xs text-sky-200">
            US CBP FOB Note: The United States has no federal import VAT (default set to 0%), but ocean imports typically incur Merchandise Processing Fee (MPF ~0.3464%, min $32.71 / max $634.62) and Harbor Maintenance Fee (HMF 0.125%).
          </p>
        )}

        {calc.zeroShipment && (
          <p className="rounded-lg border border-amber-400/35 bg-amber-500/15 px-3 py-2 text-xs text-amber-200">
            Enter a Shipment CBM or Gross Weight above 0 to compare Ocean LCL vs 20ft/40ft FCL costs.
          </p>
        )}

        {/* Results */}
        <div className="rounded-xl border border-sky-400/30 bg-slate-950/75 p-4 sm:p-5 space-y-4">
          {calc.savingsVsLcl > 0.01 && calc.bestOption.name !== "Ocean LCL" ? (
            <div className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-semibold text-emerald-200">
              Recommended: {calc.bestOption.name}, saves {sym}{round2(calc.savingsVsLcl).toLocaleString()} compared to Ocean LCL{calc.fits20ft ? ` (20ft Break-Even is ${round2(calc.breakEvenCbm)} W/M)` : ""}.
            </div>
          ) : (
            <div className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-3.5 py-2.5 text-xs text-sky-200">
              Recommended: {calc.bestOption.name} ({sym}{round2(calc.bestOption.cost).toLocaleString()}).{" "}
              {calc.fits20ft
                ? `Ocean LCL is cheaper below ${round2(calc.breakEvenCbm)} W/M.`
                : "Verify multi-container booking rates with your forwarder."}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Ocean LCL Total</div>
              <div className="mt-1 text-xl font-bold text-white">{sym}{round2(calc.lclFreight).toLocaleString()}</div>
              <div className="text-xs text-slate-400">{round2(calc.billableWm)} W/M billed</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">
                {calc.fcl20Containers > 1 ? `${calc.fcl20Containers}× 20ft FCL All-In` : "20ft FCL All-In"}
              </div>
              <div className="mt-1 text-xl font-bold text-white">{sym}{round2(calc.effective20ftCost).toLocaleString()}</div>
              <div className="text-xs text-slate-400">Break-even: {round2(calc.breakEvenCbm)} W/M</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">
                {calc.fcl40Containers > 1 ? `${calc.fcl40Containers}× 40ft FCL All-In` : "40ft FCL All-In"}
              </div>
              <div className="mt-1 text-xl font-bold text-white">{sym}{round2(calc.effective40ftCost).toLocaleString()}</div>
              <div className="text-xs text-slate-400">58 CBM / 26.7t usable</div>
            </div>
            <div className="rounded-lg border border-sky-400/40 bg-sky-500/15 p-3">
              <div className="text-[11px] font-semibold text-sky-200">Total Landed Cost</div>
              <div className="mt-1 text-xl font-bold text-white">{sym}{round2(calc.totalLandedCost).toLocaleString()}</div>
              <div className="text-xs text-sky-200/80">Duty {sym}{round2(calc.customsDuty)} + VAT {sym}{round2(calc.vatAmount)}</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Landed Cost / Unit</div>
              <div className="mt-1 text-xl font-bold text-emerald-300">{sym}{round2(calc.costPerUnit).toLocaleString()}</div>
              <div className="text-xs text-slate-400">CIF: {sym}{round2(calc.cifValue).toLocaleString()}</div>
            </div>
          </div>
        </div>

        <ToolActionBar
          toolSlug="landed-cost-lcl-fcl-calculator"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onReset={handleReset}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
          <span>Ready to prepare export customs paperwork for this shipment?</span>
          <Link to={paths.globalToolsMap.commercialInvoiceGenerator} className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:underline">
            Generate Commercial Invoice PDF <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </GlobalToolShell>
  );
};

export default LandedCostLclFclCalculator;
