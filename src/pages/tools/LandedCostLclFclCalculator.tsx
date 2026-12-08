import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalCurrency,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Input } from "@/components/ui/input";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

const SYMBOLS: Record<GlobalCurrency, string> = {
  USD: "$",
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
  const setDutyBasis = (v: "fob" | "cif") => setState((p) => ({ ...p, dutyBasis: v }));
  const setDutyPct = (v: number) => setState((p) => ({ ...p, dutyPct: v }));
  const setVatPct = (v: number) => setState((p) => ({ ...p, vatPct: v }));

  const sym = SYMBOLS[currency];

  const calc = useMemo(() => {
    const safeCbm = Math.max(0, Number(cbm) || 0);
    const safeWeightKg = Math.max(0, Number(weightKg) || 0);
    const safeFob = Math.max(0, Number(fobValue) || 0);
    const safeLclRate = Math.max(0, Number(lclRatePerCbm) || 0);
    const safeLclFixed = Math.max(0, Number(lclFixedFees) || 0);
    const safeFcl20 = Math.max(0, Number(fcl20AllIn) || 0);
    const safeFcl40 = Math.max(0, Number(fcl40AllIn) || 0);

    const billableWm = Math.max(safeCbm, safeWeightKg / 1000);
    const lclFreight = billableWm * safeLclRate + safeLclFixed;
    const breakEvenCbm = safeLclRate > 0 ? Math.max(0, (safeFcl20 - safeLclFixed) / safeLclRate) : 0;

    // Enforce realistic ISO container capacity (20ft <= 28 CBM / 28,200 kg; 40ft <= 65 CBM / 26,700 kg)
    const fits20ft = safeCbm <= 28 && safeWeightKg <= 28200;
    const fits40ft = safeCbm <= 65 && safeWeightKg <= 26700;
    const fcl40Containers = Math.max(1, Math.ceil(Math.max(safeCbm / 65, safeWeightKg / 26700)));
    const effective40ftCost = fits40ft ? safeFcl40 : safeFcl40 * fcl40Containers;

    let bestOption: { name: string; cost: number };
    if (fits20ft) {
      bestOption =
        lclFreight <= safeFcl20
          ? { name: "Ocean LCL", cost: lclFreight }
          : safeFcl20 <= effective40ftCost
            ? { name: "20ft FCL", cost: safeFcl20 }
            : { name: "40ft FCL", cost: effective40ftCost };
    } else if (fits40ft) {
      bestOption =
        lclFreight <= effective40ftCost
          ? { name: "Ocean LCL", cost: lclFreight }
          : { name: "40ft FCL", cost: effective40ftCost };
    } else {
      bestOption = { name: `${fcl40Containers}× 40ft FCL`, cost: effective40ftCost };
    }

    const savingsVsLcl = fits20ft ? lclFreight - safeFcl20 : lclFreight - effective40ftCost;
    const insuranceCost = 1.1 * (safeFob + bestOption.cost) * (Math.max(0, insurancePct) / 100);
    const cifValue = safeFob + bestOption.cost + insuranceCost;
    const dutyBase = dutyBasis === "fob" ? safeFob : cifValue;
    const customsDuty = dutyBase * (Math.max(0, dutyPct) / 100);
    const vatAmount = (cifValue + customsDuty) * (Math.max(0, vatPct) / 100);
    const totalLandedCost = cifValue + customsDuty + vatAmount;
    const costPerUnit = unitsCount > 0 ? totalLandedCost / unitsCount : 0;

    return {
      billableWm,
      lclFreight,
      breakEvenCbm,
      fits20ft,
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
    `LCL Total: ${sym}${round2(calc.lclFreight)} | 20ft FCL: ${sym}${round2(fcl20AllIn)} | 40ft FCL: ${sym}${round2(fcl40AllIn)}`,
    `Break-Even Point: ${round2(calc.breakEvenCbm)} CBM | Recommended: ${calc.bestOption.name}`,
    `CIF Value: ${sym}${round2(calc.cifValue)} | Duty (${dutyBasis.toUpperCase()}): ${sym}${round2(calc.customsDuty)} | VAT/GST: ${sym}${round2(calc.vatAmount)}`,
    `Total Landed Cost: ${sym}${round2(calc.totalLandedCost)} (${sym}${round2(calc.costPerUnit)} / unit)`,
  ].join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: "zaftys-lcl-fcl-landed-cost.pdf",
      title: `LCL vs FCL & Total Landed Cost (${currency})`,
      subtitle: `${cbm} CBM · ${unitsCount} units · Duty Basis: ${dutyBasis.toUpperCase()}`,
      badge: "ZAFTYS Global Tools",
      sections: [
        {
          heading: "Ocean Mode Comparison",
          rows: [
            ["Ocean LCL (W/M + Fixed CFS)", `${sym}${round2(calc.lclFreight).toLocaleString()}`],
            ["20ft FCL All-In", `${sym}${round2(fcl20AllIn).toLocaleString()}`],
            ["40ft FCL All-In", `${sym}${round2(fcl40AllIn).toLocaleString()}`],
            ["Break-Even Volume", `${round2(calc.breakEvenCbm)} CBM`],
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
      seoTitle="Free LCL vs. FCL Break-Even & Total Landed Cost Calculator"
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
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Shipment CBM</label>
            <Input type="number" min={0} step="0.1" value={cbm} onChange={(e) => setCbm(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Gross Weight (kg)</label>
            <Input type="number" min={0} value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Total Units (SKUs)</label>
            <Input type="number" min={1} value={unitsCount} onChange={(e) => setUnitsCount(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Product FOB Value ({sym})</label>
            <Input type="number" min={0} value={fobValue} onChange={(e) => setFobValue(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
        </div>

        <div className="grid gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:grid-cols-4">
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">LCL Rate ({sym}/CBM)</label>
            <Input type="number" min={0} value={lclRatePerCbm} onChange={(e) => setLclRatePerCbm(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">LCL Fixed CFS/Doc ({sym})</label>
            <Input type="number" min={0} value={lclFixedFees} onChange={(e) => setLclFixedFees(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">20ft FCL All-In ({sym})</label>
            <Input type="number" min={0} value={fcl20AllIn} onChange={(e) => setFcl20AllIn(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">40ft FCL All-In ({sym})</label>
            <Input type="number" min={0} value={fcl40AllIn} onChange={(e) => setFcl40AllIn(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Insurance (%)</label>
            <Input type="number" min={0} step="0.05" value={insurancePct} onChange={(e) => setInsurancePct(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Duty Basis</label>
            <select value={dutyBasis} onChange={(e) => setDutyBasis(e.target.value as "fob" | "cif")} className="h-8 w-full rounded-md border border-white/15 bg-slate-900/70 px-2 text-xs text-white">
              <option value="cif">CIF (EU / UK / India / APAC)</option>
              <option value="fob">FOB (United States CBP)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">Import Duty (%)</label>
            <Input type="number" min={0} step="0.1" value={dutyPct} onChange={(e) => setDutyPct(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
          <div>
            <label className="mb-1 block text-[10px] uppercase text-slate-400">VAT / GST (%)</label>
            <Input type="number" min={0} step="0.1" value={vatPct} onChange={(e) => setVatPct(Number(e.target.value))} className="h-8 border-white/15 bg-slate-900/70 text-xs text-white" />
          </div>
        </div>

        {/* Results */}
        <div className="rounded-xl border border-sky-400/30 bg-slate-950/75 p-4 sm:p-5 space-y-4">
          {calc.savingsVsLcl > 0 ? (
            <div className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-semibold text-emerald-200">
              Switch to {calc.fits20ft ? "20ft FCL" : `${calc.fcl40Containers}× 40ft FCL`}: You save {sym}{round2(calc.savingsVsLcl).toLocaleString()} compared to LCL{calc.fits20ft ? ` (Break-Even is ${round2(calc.breakEvenCbm)} CBM)` : ""}.
            </div>
          ) : (
            <div className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-3.5 py-2.5 text-xs text-sky-200">
              {calc.fits20ft
                ? `Ocean LCL is cheaper below ${round2(calc.breakEvenCbm)} CBM. Above ${round2(calc.breakEvenCbm)} CBM, 20ft FCL wins.`
                : `Shipment exceeds 20ft FCL limits (28 CBM / 28.2t). Recommended: ${calc.bestOption.name}.`}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">Ocean LCL Total</div>
              <div className="mt-1 text-xl font-bold text-white">{sym}{round2(calc.lclFreight).toLocaleString()}</div>
              <div className="text-xs text-slate-400">{round2(calc.billableWm)} W/M billed</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-[11px] text-slate-400">20ft FCL All-In</div>
              <div className="mt-1 text-xl font-bold text-white">{sym}{round2(fcl20AllIn).toLocaleString()}</div>
              <div className="text-xs text-slate-400">Break-even: {round2(calc.breakEvenCbm)} CBM</div>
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
