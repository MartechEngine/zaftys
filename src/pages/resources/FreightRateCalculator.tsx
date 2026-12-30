import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Truck,
} from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { TruckMasterBrowser } from "@/components/resources/TruckMasterBrowser";
import { Input } from "@/components/ui/input";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import {
  calculateFreightRate,
  freightRatePresets,
  popularIndianCorridors,
} from "@/lib/tools/calculators";
import type { TruckMasterEntry } from "@/lib/tools/indian-trucks-master";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

type FreightRateState = {
  presetId: string;
  distanceKm: number;
  dieselPrice: number;
  kmpl: number;
  payloadMt: number;
  tollInr: number;
  tollAuto: boolean;
  driverAndMisc: number;
  tripDays: number;
  daysAuto: boolean;
  fixedPerDay: number;
  emptyReturnPct: number;
  marginPct: number;
  compareQuote: string;
  laneName: string;
};

const INITIAL_FREIGHT_RATE_STATE: FreightRateState = {
  presetId: "32ft-mxl",
  distanceKm: 750,
  dieselPrice: 95.2,
  kmpl: 3.6,
  payloadMt: 16,
  tollInr: 3375,
  tollAuto: true,
  driverAndMisc: 3500,
  tripDays: 3,
  daysAuto: true,
  fixedPerDay: 4600,
  emptyReturnPct: 15,
  marginPct: 10,
  compareQuote: "",
  laneName: "",
};

export default function FreightRateCalculator() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, setState] = useToolStorage<FreightRateState>(
    "zaftys_tool_freight_rate_v1",
    INITIAL_FREIGHT_RATE_STATE,
  );
  const {
    presetId,
    distanceKm,
    dieselPrice,
    kmpl,
    payloadMt,
    tollInr,
    tollAuto,
    driverAndMisc,
    tripDays,
    daysAuto,
    fixedPerDay,
    emptyReturnPct,
    marginPct,
    compareQuote,
    laneName,
  } = state;
  const setPresetId = (v: string) => setState((p) => ({ ...p, presetId: v }));
  const setDistanceKm = (v: number) => setState((p) => ({ ...p, distanceKm: v }));
  const setDieselPrice = (v: number) => setState((p) => ({ ...p, dieselPrice: v }));
  const setKmpl = (v: number) => setState((p) => ({ ...p, kmpl: v }));
  const setPayloadMt = (v: number) => setState((p) => ({ ...p, payloadMt: v }));
  const setTollInr = (v: number) => setState((p) => ({ ...p, tollInr: v }));
  const setTollAuto = (v: boolean) => setState((p) => ({ ...p, tollAuto: v }));
  const setDriverAndMisc = (v: number) => setState((p) => ({ ...p, driverAndMisc: v }));
  const setTripDays = (v: number) => setState((p) => ({ ...p, tripDays: v }));
  const setDaysAuto = (v: boolean) => setState((p) => ({ ...p, daysAuto: v }));
  const setFixedPerDay = (v: number) => setState((p) => ({ ...p, fixedPerDay: v }));
  const setEmptyReturnPct = (v: number) => setState((p) => ({ ...p, emptyReturnPct: v }));
  const setMarginPct = (v: number) => setState((p) => ({ ...p, marginPct: v }));
  const setCompareQuote = (v: string) => setState((p) => ({ ...p, compareQuote: v }));
  const setLaneName = (v: string) => setState((p) => ({ ...p, laneName: v }));
  const [showTruckDirectory, setShowTruckDirectory] = useState(false);

  // Accept deep-link handoff from 32ft Load Calculator
  useEffect(() => {
    const qTruck = searchParams.get("truck");
    const qPayload = searchParams.get("payload");
    const qDist = searchParams.get("distance");
    if (!qTruck && !qPayload && !qDist) return;

    const nextDist = qDist && Number(qDist) > 0 ? Number(qDist) : distanceKm;
    if (qDist && Number(qDist) > 0) {
      setDistanceKm(nextDist);
      setLaneName("");
      setTripDays(Math.max(1, Math.ceil(nextDist / 350) + 1));
      setDaysAuto(true);
    }
    if (qTruck) {
      const p = freightRatePresets.find((x) => x.id === qTruck);
      if (p) {
        setPresetId(p.id);
        setKmpl(p.kmpl);
        setPayloadMt(qPayload && Number(qPayload) > 0 ? Number(qPayload) : p.payloadMt);
        setFixedPerDay(p.fixedPerDayInr);
        setTollInr(Math.round(nextDist * p.tollPerKm));
        setTollAuto(true);
      }
    } else if (qPayload && Number(qPayload) > 0) {
      setPayloadMt(Number(qPayload));
    }

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("truck");
    nextParams.delete("payload");
    nextParams.delete("distance");
    setSearchParams(nextParams, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const currentPreset =
    freightRatePresets.find((x) => x.id === presetId) ?? freightRatePresets[5];

  const handleDistanceChange = (nextKm: number, laneLabel = "") => {
    setLaneName(laneLabel);
    setDistanceKm(nextKm);
    if (tollAuto) setTollInr(Math.round(Math.max(0, nextKm) * currentPreset.tollPerKm));
    if (daysAuto) setTripDays(Math.max(1, Math.ceil(Math.max(1, nextKm) / 350) + 1));
  };

  const applyPreset = (id: string) => {
    setPresetId(id);
    const p = freightRatePresets.find((x) => x.id === id);
    if (!p) return;
    setKmpl(p.kmpl);
    setPayloadMt(p.payloadMt);
    setFixedPerDay(p.fixedPerDayInr);
    setTollInr(Math.round(distanceKm * p.tollPerKm));
    setTollAuto(true);
  };

  const handleSelectMasterTruck = (entry: TruckMasterEntry) => {
    applyPreset(entry.freightPresetId);
    const midTare = (entry.tareMinMt + entry.tareMaxMt) / 2;
    const estPayload = Math.max(1, Number((entry.publishedGvwMt - midTare).toFixed(1)));
    setPayloadMt(estPayload);
    setShowTruckDirectory(false);
  };

  const resetAll = () => {
    setPresetId("32ft-mxl");
    setDistanceKm(750);
    setDieselPrice(95.2);
    setKmpl(3.6);
    setPayloadMt(16);
    setTollInr(3375);
    setTollAuto(true);
    setDriverAndMisc(3500);
    setTripDays(3);
    setDaysAuto(true);
    setFixedPerDay(4600);
    setEmptyReturnPct(15);
    setMarginPct(10);
    setCompareQuote("");
    setLaneName("");
  };

  const result = useMemo(
    () =>
      calculateFreightRate({
        distanceKm,
        dieselPriceInr: dieselPrice,
        kmpl,
        payloadMt,
        tollInr,
        driverAndMiscInr: driverAndMisc,
        tripDays,
        fixedPerDayInr: fixedPerDay,
        emptyReturnPct,
        marginPct,
        compareQuoteInr: (() => {
          const parsed = Number(compareQuote.replace(/[₹,\s]/g, ""));
          return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
        })(),
      }),
    [
      distanceKm,
      dieselPrice,
      kmpl,
      payloadMt,
      tollInr,
      driverAndMisc,
      tripDays,
      fixedPerDay,
      emptyReturnPct,
      marginPct,
      compareQuote,
    ],
  );

  const shares = useMemo(() => {
    const tot = Math.max(1, result.midQuote);
    return {
      diesel: (result.dieselCost / tot) * 100,
      tollCrew: (result.tollAndCrew / tot) * 100,
      fixed: (result.fixedCost / tot) * 100,
      empty: (result.emptyReturnBuffer / tot) * 100,
      margin: (result.marginInr / tot) * 100,
    };
  }, [result]);

  const profitHandoffUrl = `${paths.tools.tripProfitCalculator}?revenue=${Math.round(
    result.midQuote,
  )}&distance=${distanceKm}&diesel=${Math.round(result.dieselCost)}&toll=${Math.round(
    tollInr,
  )}&emi=${Math.round(result.fixedCost)}&batta=${Math.round(driverAndMisc)}&other=${Math.round(
    result.emptyReturnBuffer,
  )}`;

  const payloadExceedsPreset = payloadMt > currentPreset.payloadMt * 1.15;

  const summaryText = [
    `Indian FTL Freight Benchmark (ZAFTYS)`,
    `Truck: ${currentPreset.label}${laneName ? ` | Lane: ${laneName}` : ""} | Distance: ${distanceKm} km | Payload: ${payloadMt} MT`,
    `Indicative Rate Band (Ex-GST): ₹${Math.round(result.lowQuote).toLocaleString("en-IN")} – ₹${Math.round(result.highQuote).toLocaleString("en-IN")} (Mid: ₹${Math.round(result.midQuote).toLocaleString("en-IN")})`,
    `Metrics: ₹${result.ratePerKm.toFixed(1)}/km | ₹${Math.round(result.ratePerMt).toLocaleString("en-IN")}/MT | PTKM: ₹${result.ptkm.toFixed(2)}`,
    `Cost Stack: Diesel ₹${Math.round(result.dieselCost).toLocaleString("en-IN")} | Toll+Crew ₹${Math.round(result.tollAndCrew).toLocaleString("en-IN")} | Fixed ₹${Math.round(result.fixedCost).toLocaleString("en-IN")}`,
    result.quoteComparison
      ? `Quote Verdict: ${result.quoteComparison.verdict} (₹${Math.round(result.quoteComparison.quoteInr).toLocaleString("en-IN")})`
      : "",
    `Benchmark free: https://zaftys.com${paths.tools.freightRateCalculator}`,
  ]
    .filter(Boolean)
    .join("\n");

  const verdictStyle =
    result.quoteComparison?.verdict === "Below Cost"
      ? { tile: "hw-meter-rose", text: "text-rose-300", icon: AlertTriangle }
      : result.quoteComparison?.verdict === "Fair Market Band"
        ? { tile: "hw-meter-emerald", text: "text-emerald-300", icon: CheckCircle2 }
        : { tile: "hw-meter-amber", text: "text-amber-300", icon: Info };

  return (
    <ToolPageLayout
      slug="freight-rate-calculator"
      name="Truck Freight Rate & PTKM Calculator"
      seoTitle="FTL Truck Freight Rate Per Km & Ton Calculator | ZAFTYS"
      seoDescription="Free FTL truck bhada calculator: estimate rate per km, per ton & PTKM from diesel, mileage, FASTag toll, driver batta, EMI & empty return legs."
      h1="India Truck Freight Rate per km & PTKM Calculator (2026)"
      subtitle="Build a transparent full-truckload (FTL) cost stack with auto-synced FASTag toll & cycle days, compare incoming broker quotes against cost-build reality, and benchmark ₹/km, ₹/MT, and PTKM."
      conversionText="Book owned-fleet & verified FTL trucks across Mumbai, JNPT, Wada, Pune, Aurangabad, Jalna, Nagpur, Chandrapur, Hazira & Raipur, or post loads free at 0% commission on TranZfort."
      conversionCtaLabel="Get FTL Lane Quote"
      conversionCtaTo={paths.logistics.corridors}
      guideSections={[
        {
          heading: "How Indian Truck Freight Rates (₹/km, ₹/MT & PTKM) Are Calculated",
          paragraphs: [
            "A realistic FTL truck bhada in India is never just distance multiplied by a flat rupee figure. Every operator prices four layers: (1) direct variable fuel cost (Distance ÷ KMPL × Diesel Price), (2) highway FASTag toll and driver batta/loading expenses, (3) standing fixed cost (EMI, insurance, tyres, permit, driver salary prorated across trip + loading/unloading days), and (4) lane backhaul risk (empty return kilometres or waiting days at destination).",
            "Procurement teams compare bids cleanly using PTKM (Per Ton Per Kilometre): Total Trip Freight ÷ (Payable Tonnes × One-Way Distance). Normalizing quotes to PTKM exposes hidden under-payload or detention traps across different truck sizes.",
          ],
        },
        {
          heading: "Worked Example: 750 km Lane on a 32ft MXL (16 MT)",
          paragraphs: [
            "For a 750 km trip on a 32ft MXL (3.6 km/L mileage, ₹95.20/L diesel), direct diesel spend is ~₹19,833. Adding ~₹3,375 FASTag toll, ₹3,500 driver batta/misc, and 3 days of fixed standing cost (₹13,800) yields ₹40,508 direct trip cost.",
            "Adding a 15% backhaul/empty-return buffer (₹6,076) yields ₹46,585 total cost; applying a 10% gross operator margin (Cost ÷ 0.90) brings the benchmark mid-quote to ~₹51,761 (~₹69.0/km, ~₹3,235/MT, or ~₹4.31 PTKM). Note: this is a cost-build benchmark, not a binding spot tariff.",
          ],
        },
      ]}
      faqs={[
        {
          question: "What is PTKM in Indian road freight?",
          answer:
            "PTKM stands for Per Ton Per Kilometre (₹ / MT / km). It is calculated by dividing total freight cost by (payable tonnage × one-way kilometres), allowing apples-to-apples benchmarking across corridors and truck sizes.",
        },
        {
          question: "Why do spot truck rates vary from cost-build estimates?",
          answer:
            "Spot rates move with seasonal agri/festival demand, return-load availability at the destination hub, and plant detention history. High-backhaul lanes trade near cost, while dead-end lanes price in empty return kilometres.",
        },
        {
          question: "How does FASTag toll auto-estimation work in this calculator?",
          answer:
            "Each vehicle class uses an indicative NHAI toll-per-km band (e.g., ₹3.5/km for 32ft SXL, ₹4.5/km for 32ft MXL, ₹5.5/km for 40ft trailers). You can overwrite the toll field anytime with your exact route FASTag spend.",
        },
        {
          question: "How can I check if a transporter's quote is fair?",
          answer:
            "Enter the received quote in the 'Compare Incoming Quote (₹)' field. The tool immediately shows whether the quote is below cost (high risk of last-minute cancellation), within fair market band, or carrying a high margin.",
        },
        {
          question: "How can transporters reduce empty return cost?",
          answer:
            "Use zero-commission load matching on TranZfort (₹0) to book direct return loads instead of paying 5–10% broker commissions or running empty back to base.",
        },
      ]}
      relatedLinks={[
        { label: "Truck Freight Rates per km Deep Benchmarking Guide", to: "/blog/truck-freight-rates-india-cost-rate-benchmarking-guide", kind: "Guide" },
        { label: "Diesel Escalation & Negative Adjustment Calculator", to: paths.tools.dieselEscalationCalculator, kind: "Tool" },
        { label: "Truck Trip Profit & Margin Calculator", to: paths.tools.tripProfitCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="hw-well flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5">
            <span className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-300">
              Corridors:
            </span>
            {popularIndianCorridors.map((c) => {
              const active = laneName === c.label;
              return (
                <button
                  key={c.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleDistanceChange(c.km, c.label)}
                  className={`min-h-[34px] rounded-xl px-2.5 py-1 text-[11px] font-semibold transition-all tabular-nums ${
                    active
                      ? "hw-key-tone-indigo text-white"
                      : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {c.label} ({c.km} km)
                </button>
              );
            })}
          </div>
          <ToolActionBar
            toolSlug="freight-rate-calculator"
            summaryText={summaryText}
            onDownloadPdf={() =>
              downloadToolSummaryPdf({
                filename: `ZAFTYS-Freight-Quote-Benchmark-${currentPreset.id}.pdf`,
                title: "FTL Freight Rate & PTKM Quote Benchmark",
                subtitle: `${laneName ? `${laneName} · ` : ""}${currentPreset.label} · ${distanceKm} km · ${payloadMt} MT`,
                badge: `Mid Quote ₹${Math.round(result.midQuote).toLocaleString("en-IN")}`,
                sections: [
                  {
                    heading: "Benchmark Rate & Unit Economics",
                    rows: [
                      ["Market Rate Band", `₹${Math.round(result.lowQuote).toLocaleString("en-IN")} – ₹${Math.round(result.highQuote).toLocaleString("en-IN")}`],
                      ["Recommended Mid Quote", `₹${Math.round(result.midQuote).toLocaleString("en-IN")}`],
                      ["Rate per km", `₹${result.ratePerKm.toFixed(2)} / km`],
                      ["Rate per MT", `₹${Math.round(result.ratePerMt).toLocaleString("en-IN")} / MT`],
                      ["PTKM (Per Tonne-Km)", `₹${result.ptkm.toFixed(2)} / tonne-km`],
                      ...(result.quoteComparison
                        ? [
                            [
                              "Incoming Quote Verdict",
                              `${result.quoteComparison.verdict} - ₹${Math.round(result.quoteComparison.quoteInr).toLocaleString("en-IN")} (${result.quoteComparison.diffInr >= 0 ? "+" : ""}₹${Math.round(result.quoteComparison.diffInr).toLocaleString("en-IN")}, ${result.quoteComparison.diffPct >= 0 ? "+" : ""}${result.quoteComparison.diffPct.toFixed(1)}%)`,
                            ] as [string, string],
                          ]
                        : []),
                    ],
                  },
                  {
                    heading: "Cost Stack Breakdown",
                    rows: [
                      ["Diesel Cost", `₹${Math.round(result.dieselCost).toLocaleString("en-IN")} (${((result.dieselCost / Math.max(1, result.midQuote)) * 100).toFixed(0)}%)`],
                      ["FASTag Toll & Crew", `₹${Math.round(result.tollAndCrew).toLocaleString("en-IN")} (${((result.tollAndCrew / Math.max(1, result.midQuote)) * 100).toFixed(0)}%)`],
                      ["Standing EMI & Fixed", `₹${Math.round(result.fixedCost).toLocaleString("en-IN")} (${((result.fixedCost / Math.max(1, result.midQuote)) * 100).toFixed(0)}%)`],
                      ["Empty Return Buffer", `₹${Math.round(result.emptyReturnBuffer).toLocaleString("en-IN")} (${((result.emptyReturnBuffer / Math.max(1, result.midQuote)) * 100).toFixed(0)}%)`],
                      ["Operator Margin", `₹${Math.round(result.marginInr).toLocaleString("en-IN")} (${marginPct}%)`],
                    ],
                  },
                ],
                notes: [
                  "Indicative freight benchmark excludes GST (5% RCM or 5%/18% FCM under SAC 996511) and detention/loading delays.",
                ],
              })
            }
            pdfLabel="Download Benchmark PDF"
            onReset={resetAll}
          />
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[1.06fr_0.94fr]">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-bold text-slate-100">1. Trip &amp; Vehicle Cost Inputs</h2>
            <div className="hw-module grid gap-3.5 rounded-2xl p-4 sm:grid-cols-2 sm:p-5">
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Truck Class Preset</span>
                <select
                  className="flex h-10 w-full rounded-xl px-3 py-2 text-sm"
                  value={presetId}
                  onChange={(e) => applyPreset(e.target.value)}
                >
                  {freightRatePresets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">One-Way Distance (km)</span>
                <ToolNumberInput
                  min={1}
                  emptyFallback={1}
                  className="tabular-nums"
                  value={distanceKm}
                  onValueChange={handleDistanceChange}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Payable Payload (MT)</span>
                <ToolNumberInput
                  min={0.1}
                  className="tabular-nums"
                  value={payloadMt}
                  onValueChange={setPayloadMt}
                />
                {payloadExceedsPreset && (
                  <span className="mt-1 block text-[11px] font-semibold text-amber-300">
                    Exceeds typical {currentPreset.payloadMt} MT legal payload for this class. Verify MoRTH GVW.
                  </span>
                )}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Diesel Price (₹/L)</span>
                <ToolNumberInput
                  min={0}
                  className="tabular-nums"
                  value={dieselPrice}
                  onValueChange={setDieselPrice}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Truck Mileage (km/L)</span>
                <ToolNumberInput
                  min={0.5}
                  className="tabular-nums"
                  value={kmpl}
                  onValueChange={setKmpl}
                />
              </label>
              <div>
                <label htmlFor="fr-fastag-toll" className="mb-1.5 block text-xs font-semibold text-slate-200">
                  FASTag Toll (₹)
                </label>
                <div className="flex items-center gap-2">
                  <ToolNumberInput
                    id="fr-fastag-toll"
                    min={0}
                    className="min-w-0 flex-1 tabular-nums"
                    value={tollInr}
                    onValueChange={(v) => {
                      setTollAuto(false);
                      setTollInr(v);
                    }}
                  />
                  {!tollAuto && (
                    <button
                      type="button"
                      onClick={() => {
                        setTollAuto(true);
                        setTollInr(Math.round(distanceKm * currentPreset.tollPerKm));
                      }}
                      className="hw-key hw-key-tone-indigo shrink-0 rounded-xl px-2.5 py-2 text-[11px] font-bold text-white"
                    >
                      Auto-sync
                    </button>
                  )}
                </div>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Driver Batta &amp; Misc (₹)</span>
                <ToolNumberInput
                  min={0}
                  className="tabular-nums"
                  value={driverAndMisc}
                  onValueChange={setDriverAndMisc}
                />
              </label>
              <div>
                <label htmlFor="fr-trip-days" className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Trip Cycle Days (incl. TAT)
                </label>
                <div className="flex items-center gap-2">
                  <ToolNumberInput
                    id="fr-trip-days"
                    min={1}
                    integer
                    emptyFallback={1}
                    className="min-w-0 flex-1 tabular-nums"
                    value={tripDays}
                    onValueChange={(v) => {
                      setDaysAuto(false);
                      setTripDays(v);
                    }}
                  />
                  {!daysAuto && (
                    <button
                      type="button"
                      onClick={() => {
                        setDaysAuto(true);
                        setTripDays(Math.max(1, Math.ceil(distanceKm / 350) + 1));
                      }}
                      className="hw-key hw-key-tone-indigo shrink-0 rounded-xl px-2.5 py-2 text-[11px] font-bold text-white"
                    >
                      Auto-sync
                    </button>
                  )}
                </div>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Standing Fixed Cost / Day (₹)
                </span>
                <ToolNumberInput
                  min={0}
                  className="tabular-nums"
                  value={fixedPerDay}
                  onValueChange={setFixedPerDay}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Empty Return Risk (%)</span>
                <ToolNumberInput
                  min={0}
                  max={100}
                  className="tabular-nums"
                  value={emptyReturnPct}
                  onValueChange={setEmptyReturnPct}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">Target Margin (%)</span>
                <ToolNumberInput
                  min={0}
                  max={80}
                  className="tabular-nums"
                  value={marginPct}
                  onValueChange={setMarginPct}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Compare Incoming Quote (₹, Optional Reality Check)
                </span>
                <Input
                  type="text"
                  inputMode="decimal"
                  className="tabular-nums"
                  placeholder="e.g. 54000 - check if quote is fair or below cost"
                  value={compareQuote}
                  onChange={(e) => setCompareQuote(e.target.value)}
                />
              </label>
            </div>
          </div>

          <div className="hw-well space-y-4 rounded-2xl p-4 sm:p-5 lg:sticky lg:top-24">
            <h2 className="font-heading text-lg font-bold text-slate-100">2. Indicative Rate Benchmark</h2>

            <div className="hw-lcd-panel rounded-2xl p-4 text-white">
              <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200/90">
                Indicative Trip Rate Band (Ex-GST · SAC 996511)
              </p>
              <p className="mt-1 font-heading text-2xl font-bold tabular-nums">
                ₹{Math.round(result.lowQuote).toLocaleString("en-IN")} – ₹
                {Math.round(result.highQuote).toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-xs text-slate-300 tabular-nums">
                Midpoint cost-build: ₹{Math.round(result.midQuote).toLocaleString("en-IN")}
              </p>
            </div>

            {result.quoteComparison && (() => {
              const VerdictIcon = verdictStyle.icon;
              return (
                <div className={`${verdictStyle.tile} rounded-2xl p-4 text-xs`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold uppercase tracking-wider text-slate-100">
                      Quote Reality Check
                    </span>
                    <span className={`inline-flex items-center gap-1 font-bold ${verdictStyle.text}`}>
                      <VerdictIcon size={14} />
                      {result.quoteComparison.verdict}
                    </span>
                  </div>
                  <p className="mt-1.5 leading-relaxed text-slate-200 tabular-nums">
                    Quote ₹{Math.round(result.quoteComparison.quoteInr).toLocaleString("en-IN")} is{" "}
                    <strong className="text-white">
                      {result.quoteComparison.diffInr >= 0 ? "+" : ""}₹
                      {Math.round(result.quoteComparison.diffInr).toLocaleString("en-IN")} (
                      {result.quoteComparison.diffPct >= 0 ? "+" : ""}
                      {result.quoteComparison.diffPct.toFixed(1)}%)
                    </strong>{" "}
                    vs. midpoint (implied operator margin:{" "}
                    <strong className="text-white">{result.quoteComparison.impliedMarginPct.toFixed(1)}%</strong>).
                  </p>
                </div>
              );
            })()}

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="hw-meter-indigo rounded-2xl p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">₹ / km</p>
                <p className="mt-1 font-heading text-lg font-bold text-white tabular-nums">
                  ₹{result.ratePerKm.toFixed(1)}
                </p>
              </div>
              <div className="hw-meter-sky rounded-2xl p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">₹ / MT</p>
                <p className="mt-1 font-heading text-lg font-bold text-white tabular-nums">
                  ₹{Math.round(result.ratePerMt).toLocaleString("en-IN")}
                </p>
              </div>
              <div className="hw-meter-emerald rounded-2xl p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">PTKM</p>
                <p className="mt-1 font-heading text-lg font-bold text-white tabular-nums">
                  ₹{result.ptkm.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Visual Stacked Cost-Share Bar */}
            <div className="hw-module space-y-3 rounded-2xl p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Cost Stack Share (%)
              </p>
              <div className="hw-well flex h-3.5 w-full overflow-hidden rounded-full p-0.5">
                <div className="bg-slate-200 rounded-l-full" style={{ width: `${shares.diesel}%` }} title="Diesel" />
                <div className="bg-sky-400/70" style={{ width: `${shares.tollCrew}%` }} title="Toll & Crew" />
                <div className="bg-slate-500" style={{ width: `${shares.fixed}%` }} title="Fixed EMI" />
                <div className="bg-slate-600" style={{ width: `${shares.empty}%` }} title="Empty Return" />
                <div className="bg-emerald-400/70 rounded-r-full" style={{ width: `${shares.margin}%` }} title="Margin" />
              </div>

              <div className="grid grid-cols-1 gap-x-5 gap-y-2 text-xs tabular-nums sm:grid-cols-2">
                <div className="flex justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-slate-200">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-slate-200" />
                    Diesel Fuel ({shares.diesel.toFixed(0)}%)
                  </span>
                  <strong className="text-white">
                    ₹{Math.round(result.dieselCost).toLocaleString("en-IN")}
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-slate-200">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-sky-400/70" />
                    Toll + Crew ({shares.tollCrew.toFixed(0)}%)
                  </span>
                  <strong className="text-white">
                    ₹{Math.round(result.tollAndCrew).toLocaleString("en-IN")}
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-slate-200">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-slate-500" />
                    Fixed ({tripDays}d · {shares.fixed.toFixed(0)}%)
                  </span>
                  <strong className="text-white">
                    ₹{Math.round(result.fixedCost).toLocaleString("en-IN")}
                  </strong>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-slate-200">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-slate-600" />
                    Empty Buffer ({shares.empty.toFixed(0)}%)
                  </span>
                  <strong className="text-white">
                    ₹{Math.round(result.emptyReturnBuffer).toLocaleString("en-IN")}
                  </strong>
                </div>
                <div className="flex justify-between gap-2 border-t border-slate-700 pt-2 sm:col-span-2">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-100">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400/70" />
                    Operator Margin ({marginPct}% · {shares.margin.toFixed(0)}%)
                  </span>
                  <strong className="text-emerald-300">
                    ₹{Math.round(result.marginInr).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>
            </div>

            <Link
              to={profitHandoffUrl}
              className="hw-key flex min-h-[42px] items-center justify-between rounded-xl px-4 py-2 text-xs font-bold text-slate-100 hover:text-white"
            >
              <span>Analyze Net Fleet Profit &amp; Broker Cut on this Trip</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Collapsible Indian Truck GVW & Payload Model Picker */}
        <div className="pt-1">
          <button
            type="button"
            aria-expanded={showTruckDirectory}
            className="hw-key inline-flex min-h-[40px] items-center rounded-xl px-4 py-2 text-xs font-bold text-slate-100"
            onClick={() => setShowTruckDirectory((prev) => !prev)}
          >
            <Truck size={14} className="mr-2 text-slate-300" />
            {showTruckDirectory
              ? "Hide Indian Truck GVW & Model Directory"
              : "Browse Indian Truck Models & GVW to Auto-Fill Payload"}
            {showTruckDirectory ? (
              <ChevronUp size={14} className="ml-2" />
            ) : (
              <ChevronDown size={14} className="ml-2" />
            )}
          </button>
          {showTruckDirectory && (
            <div className="mt-4">
              <TruckMasterBrowser
                title="Select an Indian Truck Model to Auto-Fill Class & Payload"
                onSelectTruck={handleSelectMasterTruck}
                actionLabel="Use Payload"
                showTrailerCatalogue={false}
              />
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
}
