import { useMemo } from "react";
import { Fuel } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalCurrency,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import { Input } from "@/components/ui/input";
import { downloadToolSummaryPdf, formatSignedCurrency } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import {
  calculateFuelSurcharge,
  normalizeFuelEconomyToKmPerLitre,
  type FscMethod,
  type FuelUnit,
} from "@/lib/tools/dispatch-calculators";
import { paths } from "@/lib/site-paths";

const SYMBOLS: Record<GlobalCurrency, string> = {
  USD: "$",
  CAD: "CA$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};
const round3 = (n: number) => Math.round(n * 1000) / 1000;
const round4 = (n: number) => Math.round(n * 10000) / 10000;
const KM_PER_MI = 1.609344;
const LITRES_PER_UNIT: Record<FuelUnit, number> = {
  us_mpg: 3.785411784,
  imp_mpg: 4.54609,
  km_l: 1,
  l_100km: 1,
};

function convertFscStateToFuelUnit(prev: FscState, nextFuelUnit: FuelUnit): FscState {
  if (nextFuelUnit === prev.fuelUnit) return prev;
  const prevMetric = prev.fuelUnit === "km_l" || prev.fuelUnit === "l_100km";
  const nextMetric = nextFuelUnit === "km_l" || nextFuelUnit === "l_100km";
  const distFactor = prevMetric === nextMetric ? 1 : nextMetric ? KM_PER_MI : 1 / KM_PER_MI;
  // Price per volume scales proportionally to volume size (L -> gal multiplies price by L/gal)
  const volPriceFactor = LITRES_PER_UNIT[nextFuelUnit] / LITRES_PER_UNIT[prev.fuelUnit];
  const perDistRateFactor = 1 / distFactor;

  const kmPerL = normalizeFuelEconomyToKmPerLitre(prev.fuelEconomy, prev.fuelUnit);
  let nextEcon = prev.fuelEconomy;
  if (kmPerL > 0) {
    if (nextFuelUnit === "km_l") nextEcon = kmPerL;
    else if (nextFuelUnit === "us_mpg") nextEcon = kmPerL / 0.425143707;
    else if (nextFuelUnit === "imp_mpg") nextEcon = kmPerL / 0.35400619;
    else nextEcon = 100 / kmPerL;
  }

  return {
    ...prev,
    fuelUnit: nextFuelUnit,
    unitSystem: nextMetric ? "metric" : "imperial",
    fuelEconomy: Number(nextEcon.toFixed(2)),
    baseFuelPrice: round4(prev.baseFuelPrice * volPriceFactor),
    currentFuelPrice: round4(prev.currentFuelPrice * volPriceFactor),
    bandIncrementPrice: Math.max(0.01, round4(prev.bandIncrementPrice * volPriceFactor)),
    billableDistance: Math.round(prev.billableDistance * distFactor),
    bandRatePerDistance: round4(prev.bandRatePerDistance * perDistRateFactor),
    capPerDistance: prev.capPerDistance > 0 ? round4(prev.capPerDistance * perDistRateFactor) : 0,
  };
}

const METHOD_LABELS: Record<FscMethod, string> = {
  delta_per_distance: "Price Delta / Fuel Economy",
  table_band: "Contract Table Band Step",
  percentage: "Percentage of Linehaul",
};

const FUEL_UNIT_LABELS: Record<FuelUnit, string> = {
  us_mpg: "US MPG (mi / US gal)",
  imp_mpg: "UK/CA Imperial MPG (mi / Imp gal)",
  km_l: "km/L (km / Litre)",
  l_100km: "L/100km (EU / CA Metric)",
};

type FscState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  method: FscMethod;
  fuelUnit: FuelUnit;
  benchmarkSource: string;
  benchmarkDate: string;
  baseFuelPrice: number;
  currentFuelPrice: number;
  fuelEconomy: number;
  billableDistance: number;
  eligibleLinehaul: number;
  percentageRate: number;
  bandIncrementPrice: number;
  bandRatePerDistance: number;
  allowNegative: boolean;
  capPerDistance: number;
};

const INITIAL_STATE: FscState = {
  unitSystem: "imperial",
  currency: "USD",
  method: "delta_per_distance",
  fuelUnit: "us_mpg",
  benchmarkSource: "US EIA Weekly On-Highway Diesel (Manual Entry)",
  benchmarkDate: "2026-12-09",
  baseFuelPrice: 1.25,
  currentFuelPrice: 3.65,
  fuelEconomy: 6.0,
  billableDistance: 750,
  eligibleLinehaul: 2200,
  percentageRate: 18,
  bandIncrementPrice: 0.05,
  bandRatePerDistance: 0.01,
  allowNegative: false,
  capPerDistance: 0,
};

export default function FuelSurchargeCalculator() {
  const [state, setState, clearState] = useToolStorage<FscState>(
    "zaftys_global_fsc_v1",
    INITIAL_STATE,
  );
  const sym = SYMBOLS[state.currency] ?? "$";
  const isMetricFuel = state.fuelUnit === "km_l" || state.fuelUnit === "l_100km";
  const distUnit = isMetricFuel ? "km" : "mi";
  const volUnit = isMetricFuel ? "L" : state.fuelUnit === "imp_mpg" ? "Imp gal" : "gal";

  // Convert L/100km into km/L divisor so delta / econ matches distance/volume units
  const effectiveEconomyDivisor = useMemo(() => {
    if (state.fuelUnit === "l_100km") {
      return normalizeFuelEconomyToKmPerLitre(state.fuelEconomy, "l_100km") || 0.1;
    }
    return Math.max(0.1, state.fuelEconomy);
  }, [state.fuelUnit, state.fuelEconomy]);

  const calc = useMemo(
    () =>
      calculateFuelSurcharge({
        method: state.method,
        baseFuelPrice: state.baseFuelPrice,
        currentFuelPrice: state.currentFuelPrice,
        fuelEconomy: effectiveEconomyDivisor,
        billableDistance: state.billableDistance,
        eligibleLinehaul: state.eligibleLinehaul,
        percentageRate: state.percentageRate,
        bandIncrementPrice: state.bandIncrementPrice,
        bandRatePerDistance: state.bandRatePerDistance,
        allowNegative: state.allowNegative,
        capPerDistance: state.capPerDistance || undefined,
      }),
    [state, effectiveEconomyDivisor],
  );

  const summaryText = [
    `ZAFTYS Fuel Surcharge Summary (${state.currency})`,
    `Method: ${METHOD_LABELS[state.method]} | Source: ${state.benchmarkSource} (${state.benchmarkDate})`,
    ...(state.method === "percentage"
      ? [
          `Eligible Linehaul: ${formatSignedCurrency(state.eligibleLinehaul, sym)} × ${state.percentageRate}% = ${formatSignedCurrency(calc.totalSurcharge, sym)}`,
        ]
      : [
          `Base: ${sym}${state.baseFuelPrice}/${volUnit} | Current: ${sym}${state.currentFuelPrice}/${volUnit} | Economy: ${state.fuelEconomy} (${FUEL_UNIT_LABELS[state.fuelUnit]})`,
          `FSC Rate: ${formatSignedCurrency(calc.surchargePerDistance, sym, { decimals: 3 })}/${distUnit} × ${state.billableDistance} ${distUnit} = ${formatSignedCurrency(calc.totalSurcharge, sym)}`,
        ]),
  ].join("\n");

  const handleDownloadPdf = async () => {
    const methodRows: [string, string][] =
      state.method === "percentage"
        ? [
            ["Calculation Method", METHOD_LABELS[state.method]],
            ["Eligible Linehaul", formatSignedCurrency(state.eligibleLinehaul, sym)],
            ["Contract FSC Percentage", `${state.percentageRate}%`],
            [`Billable Distance (${distUnit})`, `${state.billableDistance} ${distUnit}`],
            [`Implied FSC per ${distUnit}`, `${formatSignedCurrency(calc.surchargePerDistance, sym, { decimals: 3 })} / ${distUnit}`],
            ["Total Trip Fuel Surcharge", formatSignedCurrency(calc.totalSurcharge, sym)],
          ]
        : [
            ["Calculation Method", METHOD_LABELS[state.method]],
            [
              "Base vs Current Diesel Price",
              `${sym}${state.baseFuelPrice}/${volUnit} -> ${sym}${state.currentFuelPrice}/${volUnit} (Delta ${formatSignedCurrency(calc.deltaPrice, sym, { decimals: 3, showPlus: true })})`,
            ],
            ["Contract Fuel Economy", `${state.fuelEconomy} (${FUEL_UNIT_LABELS[state.fuelUnit]})`],
            ...(state.method === "table_band"
              ? [
                  [
                    "Table Band Step",
                    `${sym}${state.bandIncrementPrice}/${volUnit} step -> ${sym}${state.bandRatePerDistance}/${distUnit}`,
                  ] as [string, string],
                ]
              : []),
            [`FSC per ${distUnit}`, `${formatSignedCurrency(calc.surchargePerDistance, sym, { decimals: 3 })} / ${distUnit}`],
            [`Billable Distance (${distUnit})`, `${state.billableDistance} ${distUnit}`],
            ["Total Trip Fuel Surcharge", formatSignedCurrency(calc.totalSurcharge, sym)],
          ];

    await downloadToolSummaryPdf({
      filename: "zaftys-fuel-surcharge.pdf",
      title: `Fuel Surcharge (FSC) Calculation (${state.currency})`,
      subtitle: `Source: ${state.benchmarkSource} (${state.benchmarkDate})`,
      badge: "ZAFTYS Dispatch Tools",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      currencyNote: true,
      sections: [{ heading: "Contract FSC Inputs & Output", rows: methodRows }],
      notes: [
        "Contract-driven FSC calculation. Public agencies such as the US EIA publish diesel indices only and do not mandate surcharge formulas.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="fuel-surcharge-calculator"
      name="Fuel Surcharge Calculator"
      seoTitle="Free Trucking Fuel Surcharge (FSC) Calculator | ZAFTYS"
      seoDescription="Calculate contract fuel surcharges (FSC) by price delta per mile/km, table band, or percentage with dated diesel benchmark disclosure."
      h1="Contract Fuel Surcharge (FSC) Calculator"
      subtitle="Calculate trip fuel surcharges across US MPG, Imperial MPG, km/L, and L/100km using your actual contract method, 100% browser-local."
      unitSystem={state.unitSystem}
      onUnitSystemChange={(u) =>
        setState((p) => {
          if (u === p.unitSystem) return p;
          const nextFuelUnit = u === "metric" ? "km_l" : "us_mpg";
          return convertFscStateToFuelUnit(p, nextFuelUnit);
        })
      }
      unitLabels={{ metric: "Metric (km / L)", imperial: "Imperial (mi / gal)" }}
      currency={state.currency}
      onCurrencyChange={(c) => setState((p) => ({ ...p, currency: c }))}
      showCurrency
      guideSections={[
        {
          heading: "No Single Universal FSC Formula Exists",
          paragraphs: [
            "The U.S. Energy Information Administration (EIA) explicitly publishes weekly diesel price benchmarks but does NOT calculate, regulate, or mandate fuel surcharge schedules. Always enter the baseline price, mileage divisor (US MPG, UK/CA Imperial MPG, km/L, or L/100km), and rounding band specified in your shipper or broker agreement.",
          ],
        },
      ]}
      faqs={[
        {
          question: "How is per-mile fuel surcharge calculated?",
          answer:
            "Standard delta method: Surcharge per mile = (Current Benchmark Diesel Price − Contract Base Price) ÷ Agreed MPG. In L/100km mode, we convert L/100km to km/L (100 ÷ L/100km) automatically.",
        },
      ]}
      relatedLinks={[
        { label: "Load Comparison Calculator", to: paths.globalToolsMap.loadComparisonCalculator, kind: "Tool" },
        { label: "India Diesel Escalation Calculator", to: paths.tools.dieselEscalationCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-5 text-xs text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["delta_per_distance", "Delta ÷ Economy"],
                ["table_band", "Table Band Step"],
                ["percentage", "% of Linehaul"],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                aria-pressed={state.method === m}
                onClick={() => setState((p) => ({ ...p, method: m }))}
                className={`hw-key rounded-lg px-3 py-1.5 font-semibold ${
                  state.method === m ? "hw-key-tone-rose text-white" : "text-slate-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {state.method !== "percentage" ? (
            <label className="inline-flex items-center gap-2 text-slate-300">
              <span>Economy Unit:</span>
              <select
                value={state.fuelUnit}
                onChange={(e) => {
                  const fuelUnit = e.target.value as FuelUnit;
                  setState((p) => convertFscStateToFuelUnit(p, fuelUnit));
                }}
                className="h-8 rounded-md px-2 text-xs"
              >
                <option value="us_mpg">US MPG</option>
                <option value="imp_mpg">UK/CA Imp MPG</option>
                <option value="km_l">km/L</option>
                <option value="l_100km">L/100km</option>
              </select>
            </label>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block text-slate-300">
            Diesel Benchmark Source (Manual / Contract)
            <Input
              value={state.benchmarkSource}
              onChange={(e) => setState((p) => ({ ...p, benchmarkSource: e.target.value }))}
              className="mt-1 h-9"
            />
          </label>
          <label className="block text-slate-300">
            Benchmark Effective Date
            <Input
              type="date"
              value={state.benchmarkDate}
              onChange={(e) => setState((p) => ({ ...p, benchmarkDate: e.target.value }))}
              className="mt-1 h-9"
            />
          </label>
        </div>

        {state.method === "percentage" ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="block text-slate-300">
              Eligible Linehaul ({sym})
              <ToolNumberInput
                min={0}
                value={state.eligibleLinehaul}
                onValueChange={(eligibleLinehaul) => setState((p) => ({ ...p, eligibleLinehaul }))}
                className="mt-1 h-9"
              />
            </label>
            <label className="block text-slate-300">
              FSC Percentage (%)
              <ToolNumberInput
                min={0}
                max={100}
                value={state.percentageRate}
                onValueChange={(percentageRate) => setState((p) => ({ ...p, percentageRate }))}
                className="mt-1 h-9"
              />
            </label>
            <label className="block text-slate-300">
              Billable Distance ({distUnit})
              <ToolNumberInput
                min={0}
                value={state.billableDistance}
                onValueChange={(billableDistance) => setState((p) => ({ ...p, billableDistance }))}
                className="mt-1 h-9"
              />
            </label>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block text-slate-300">
                Contract Base Diesel ({sym}/{volUnit})
                <ToolNumberInput
                  min={0}
                  value={state.baseFuelPrice}
                  onValueChange={(baseFuelPrice) => setState((p) => ({ ...p, baseFuelPrice }))}
                  className="mt-1 h-9"
                />
              </label>
              <label className="block text-slate-300">
                Current Benchmark Diesel ({sym}/{volUnit})
                <ToolNumberInput
                  min={0}
                  value={state.currentFuelPrice}
                  onValueChange={(currentFuelPrice) => setState((p) => ({ ...p, currentFuelPrice }))}
                  className="mt-1 h-9"
                />
              </label>
              <label className="block text-slate-300">
                Fuel Economy ({state.fuelUnit === "l_100km" ? "L/100km" : state.fuelUnit === "km_l" ? "km/L" : "MPG"})
                {state.method === "table_band" ? " · ref only" : ""}
                <ToolNumberInput
                  min={0.1}
                  emptyFallback={6}
                  value={state.fuelEconomy}
                  onValueChange={(fuelEconomy) => setState((p) => ({ ...p, fuelEconomy }))}
                  className="mt-1 h-9"
                />
              </label>
              <label className="block text-slate-300">
                Billable Distance ({distUnit})
                <ToolNumberInput
                  min={0}
                  value={state.billableDistance}
                  onValueChange={(billableDistance) => setState((p) => ({ ...p, billableDistance }))}
                  className="mt-1 h-9"
                />
              </label>
            </div>

            {state.method === "table_band" ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block text-slate-300">
                  Price Step Increment ({sym}/{volUnit})
                  <ToolNumberInput
                    min={0.01}
                    emptyFallback={0.05}
                    value={state.bandIncrementPrice}
                    onValueChange={(bandIncrementPrice) => setState((p) => ({ ...p, bandIncrementPrice }))}
                    className="mt-1 h-9"
                  />
                </label>
                <label className="block text-slate-300">
                  FSC Increase per Step ({sym}/{distUnit})
                  <ToolNumberInput
                    min={0}
                    value={state.bandRatePerDistance}
                    onValueChange={(bandRatePerDistance) => setState((p) => ({ ...p, bandRatePerDistance }))}
                    className="mt-1 h-9"
                  />
                </label>
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 items-center">
              <label className="inline-flex items-center gap-2 text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={state.allowNegative}
                  onChange={(e) => setState((p) => ({ ...p, allowNegative: e.target.checked }))}
                />
                Allow negative surcharge when diesel drops below base
              </label>
              <label className="block text-slate-300">
                Cap per {distUnit} ({sym}, 0 = uncapped)
                <ToolNumberInput
                  min={0}
                  value={state.capPerDistance}
                  onValueChange={(capPerDistance) => setState((p) => ({ ...p, capPerDistance }))}
                  className="mt-1 h-9"
                />
              </label>
            </div>
          </>
        )}

        <div className="hw-lcd-panel rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-rose-300 font-bold uppercase tracking-wider">
              <Fuel size={16} /> Total Trip Fuel Surcharge ({state.currency})
            </div>
            <p className="text-slate-300">
              Rate: <strong className="text-white">{formatSignedCurrency(calc.surchargePerDistance, sym, { decimals: 3 })}/{distUnit}</strong>
              {state.method !== "percentage" ? (
                <>
                  {" "}· Fuel Delta:{" "}
                  <strong className="text-white">
                    {formatSignedCurrency(calc.deltaPrice, sym, { decimals: 3, showPlus: true })}/{volUnit}
                  </strong>
                  {" "}· Est. Fuel Cost: {sym}
                  {round3(calc.fuelCostPerDistance)}/{distUnit}
                </>
              ) : null}
            </p>
          </div>
          <p className="font-heading text-3xl font-bold text-white">
            {formatSignedCurrency(calc.totalSurcharge, sym)}
          </p>
        </div>

        <ToolActionBar
          toolSlug="fuel-surcharge-calculator"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onReset={clearState}
          pdfLabel="Download FSC PDF"
        />
      </div>
    </GlobalToolShell>
  );
}
