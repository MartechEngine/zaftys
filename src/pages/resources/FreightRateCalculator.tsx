import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ChevronDown, ChevronUp, Truck } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { TruckMasterBrowser } from "@/components/resources/TruckMasterBrowser";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  calculateFreightRate,
  freightRatePresets,
  popularIndianCorridors,
} from "@/lib/tools/calculators";
import type { TruckMasterEntry } from "@/lib/tools/indian-trucks-master";
import { paths } from "@/lib/site-paths";

export default function FreightRateCalculator() {
  const [searchParams] = useSearchParams();
  const [presetId, setPresetId] = useState("32ft-mxl");
  const [distanceKm, setDistanceKm] = useState(750);
  const [dieselPrice, setDieselPrice] = useState(95.2);
  const [kmpl, setKmpl] = useState(3.6);
  const [payloadMt, setPayloadMt] = useState(16);
  const [tollInr, setTollInr] = useState(3375);
  const [tollAuto, setTollAuto] = useState(true);
  const [driverAndMisc, setDriverAndMisc] = useState(3500);
  const [tripDays, setTripDays] = useState(3);
  const [daysAuto, setDaysAuto] = useState(true);
  const [fixedPerDay, setFixedPerDay] = useState(4600);
  const [emptyReturnPct, setEmptyReturnPct] = useState(15);
  const [marginPct, setMarginPct] = useState(10);
  const [compareQuote, setCompareQuote] = useState("");
  const [showTruckDirectory, setShowTruckDirectory] = useState(false);

  // Accept deep-link handoff from 32ft Load Calculator (once on URL change, never on manual distance edits)
  useEffect(() => {
    const qTruck = searchParams.get("truck");
    const qPayload = searchParams.get("payload");
    if (qTruck) {
      const p = freightRatePresets.find((x) => x.id === qTruck);
      if (p) {
        setPresetId(p.id);
        setKmpl(p.kmpl);
        setPayloadMt(qPayload && Number(qPayload) > 0 ? Number(qPayload) : p.payloadMt);
        setFixedPerDay(p.fixedPerDayInr);
        setTollInr(Math.round(750 * p.tollPerKm));
      }
    }
  }, [searchParams]);

  const currentPreset =
    freightRatePresets.find((x) => x.id === presetId) ?? freightRatePresets[5];

  const handleDistanceChange = (nextKm: number) => {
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
        compareQuoteInr: Number(compareQuote) || undefined,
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
  )}&emi=${Math.round(result.fixedCost)}`;

  const summaryText = [
    `Indian FTL Freight Benchmark (ZAFTYS)`,
    `Truck: ${currentPreset.label} | Distance: ${distanceKm} km | Payload: ${payloadMt} MT`,
    `Indicative Rate Band: ₹${Math.round(result.lowQuote).toLocaleString("en-IN")} – ₹${Math.round(result.highQuote).toLocaleString("en-IN")} (Mid: ₹${Math.round(result.midQuote).toLocaleString("en-IN")})`,
    `Metrics: ₹${result.ratePerKm.toFixed(1)}/km | ₹${Math.round(result.ratePerMt).toLocaleString("en-IN")}/MT | PTKM: ₹${result.ptkm.toFixed(2)}`,
    `Cost Stack: Diesel ₹${Math.round(result.dieselCost).toLocaleString("en-IN")} | Toll+Crew ₹${Math.round(result.tollAndCrew).toLocaleString("en-IN")} | Fixed ₹${Math.round(result.fixedCost).toLocaleString("en-IN")}`,
    `Benchmark free: https://zaftys.com${paths.tools.freightRateCalculator}`,
  ].join("\n");

  return (
    <ToolPageLayout
      slug="freight-rate-calculator"
      name="Truck Freight Rate & PTKM Calculator"
      seoTitle="Truck Freight Rate per km & PTKM Calculator India (2026) | ZAFTYS"
      seoDescription="Estimate Indian FTL truck transport cost per km, per ton (₹/MT) & PTKM from diesel, mileage, toll, driver batta, EMI and empty return factor."
      h1="India Truck Freight Rate per km & PTKM Calculator (2026)"
      subtitle="Build a transparent full-truckload (FTL) cost stack with auto-synced FASTag toll & cycle days, compare incoming broker quotes against cost-build reality, and benchmark ₹/km, ₹/MT, and PTKM."
      conversionText="Post this load free on TranZfort (₹0 commission) or automate lane rate cards and billing inside ZAFTYS TMS."
      conversionCtaLabel="Post Load Free on TranZfort"
      conversionCtaTo={paths.network.tranzfort}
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
            "Adding a 15% backhaul/empty-return buffer (₹6,076) and 10% operator margin brings the benchmark mid-quote to ~₹51,243 (~₹68.3/km, ~₹3,203/MT, or ~₹4.27 PTKM). Note: this is a cost-build benchmark, not a binding spot tariff.",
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
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-1">
              Corridors:
            </span>
            {popularIndianCorridors.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => handleDistanceChange(c.km)}
                className="rounded-full border border-border bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-navy hover:border-primary hover:bg-primary/5"
              >
                {c.label} ({c.km} km)
              </button>
            ))}
          </div>
          <ToolActionBar
            toolSlug="freight-rate-calculator"
            summaryText={summaryText}
            onReset={resetAll}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-bold text-navy">1. Trip &amp; Vehicle Cost Inputs</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-navy">Truck Class Preset</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={presetId}
                  onChange={(e) => applyPreset(e.target.value)}
                >
                  {freightRatePresets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">One-Way Distance (km)</label>
                <Input
                  type="number"
                  min={1}
                  value={distanceKm || ""}
                  onChange={(e) => handleDistanceChange(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Payable Payload (MT)</label>
                <Input
                  type="number"
                  step="0.5"
                  value={payloadMt || ""}
                  onChange={(e) => setPayloadMt(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Diesel Price (₹/L)</label>
                <Input
                  type="number"
                  step="0.1"
                  value={dieselPrice || ""}
                  onChange={(e) => setDieselPrice(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Truck Mileage (km/L)</label>
                <Input
                  type="number"
                  step="0.1"
                  value={kmpl || ""}
                  onChange={(e) => setKmpl(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 flex items-center justify-between text-xs font-semibold text-navy">
                  <span>FASTag Toll (₹)</span>
                  {!tollAuto && (
                    <button
                      type="button"
                      onClick={() => {
                        setTollAuto(true);
                        setTollInr(Math.round(distanceKm * currentPreset.tollPerKm));
                      }}
                      className="text-[10px] text-primary hover:underline"
                    >
                      Auto-sync
                    </button>
                  )}
                </label>
                <Input
                  type="number"
                  value={tollInr}
                  onChange={(e) => {
                    setTollAuto(false);
                    setTollInr(Number(e.target.value));
                  }}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Driver Batta &amp; Misc (₹)</label>
                <Input
                  type="number"
                  value={driverAndMisc}
                  onChange={(e) => setDriverAndMisc(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 flex items-center justify-between text-xs font-semibold text-navy">
                  <span>Trip Cycle Days (incl. TAT)</span>
                  {!daysAuto && (
                    <button
                      type="button"
                      onClick={() => {
                        setDaysAuto(true);
                        setTripDays(Math.max(1, Math.ceil(distanceKm / 350) + 1));
                      }}
                      className="text-[10px] text-primary hover:underline"
                    >
                      Auto-sync
                    </button>
                  )}
                </label>
                <Input
                  type="number"
                  min={1}
                  value={tripDays || ""}
                  onChange={(e) => {
                    setDaysAuto(false);
                    setTripDays(Number(e.target.value));
                  }}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Standing Fixed Cost / Day (₹)
                </label>
                <Input
                  type="number"
                  value={fixedPerDay}
                  onChange={(e) => setFixedPerDay(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Empty Return Risk (%)</label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={emptyReturnPct}
                  onChange={(e) => setEmptyReturnPct(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Target Margin (%)</label>
                <Input
                  type="number"
                  min={0}
                  max={40}
                  value={marginPct}
                  onChange={(e) => setMarginPct(Number(e.target.value))}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Compare Incoming Quote (₹, Optional Reality Check)
                </label>
                <Input
                  type="number"
                  placeholder="e.g. 54000 - check if quote is fair or below cost"
                  value={compareQuote}
                  onChange={(e) => setCompareQuote(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-navy/15 bg-slate-50 p-5">
            <h2 className="font-heading text-lg font-bold text-navy">2. Indicative Rate Benchmark</h2>

            <div className="rounded-lg bg-navy p-4 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan">
                Indicative Trip Rate Band
              </p>
              <p className="mt-1 font-heading text-2xl font-bold">
                ₹{Math.round(result.lowQuote).toLocaleString("en-IN")} – ₹
                {Math.round(result.highQuote).toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-xs text-white/75">
                Midpoint cost-build: ₹{Math.round(result.midQuote).toLocaleString("en-IN")}
              </p>
            </div>

            {result.quoteComparison && (
              <div className="rounded-lg border border-border bg-white p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold uppercase text-navy">Quote Reality Check</span>
                  <Badge
                    variant={
                      result.quoteComparison.verdict === "Below Cost"
                        ? "destructive"
                        : result.quoteComparison.verdict === "Fair Market Band"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {result.quoteComparison.verdict}
                  </Badge>
                </div>
                <p className="mt-1.5 text-navy/85">
                  Quote ₹{Number(compareQuote).toLocaleString("en-IN")} is{" "}
                  <strong>
                    {result.quoteComparison.diffInr >= 0 ? "+" : ""}₹
                    {Math.round(result.quoteComparison.diffInr).toLocaleString("en-IN")} (
                    {result.quoteComparison.diffPct >= 0 ? "+" : ""}
                    {result.quoteComparison.diffPct.toFixed(1)}%)
                  </strong>{" "}
                  vs. midpoint (implied operator margin:{" "}
                  <strong>{result.quoteComparison.impliedMarginPct.toFixed(1)}%</strong>).
                </p>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-lg bg-white p-3 shadow-sm">
                <p className="text-[10px] font-medium uppercase text-muted-foreground">₹ / km</p>
                <p className="mt-1 font-heading text-lg font-bold text-navy">
                  ₹{result.ratePerKm.toFixed(1)}
                </p>
              </div>
              <div className="rounded-lg bg-white p-3 shadow-sm">
                <p className="text-[10px] font-medium uppercase text-muted-foreground">₹ / MT</p>
                <p className="mt-1 font-heading text-lg font-bold text-navy">
                  ₹{Math.round(result.ratePerMt).toLocaleString("en-IN")}
                </p>
              </div>
              <div className="rounded-lg bg-white p-3 shadow-sm">
                <p className="text-[10px] font-medium uppercase text-muted-foreground">PTKM</p>
                <p className="mt-1 font-heading text-lg font-bold text-navy">₹{result.ptkm.toFixed(2)}</p>
              </div>
            </div>

            {/* Visual Stacked Cost-Share Bar */}
            <div className="rounded-lg bg-white p-4 shadow-sm space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-navy">
                Cost Stack Share (%)
              </p>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="bg-navy" style={{ width: `${shares.diesel}%` }} title="Diesel" />
                <div className="bg-sky-500" style={{ width: `${shares.tollCrew}%` }} title="Toll & Crew" />
                <div className="bg-slate-500" style={{ width: `${shares.fixed}%` }} title="Fixed EMI" />
                <div className="bg-amber-500" style={{ width: `${shares.empty}%` }} title="Empty Return" />
                <div className="bg-emerald-600" style={{ width: `${shares.margin}%` }} title="Margin" />
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    ● Diesel Fuel ({shares.diesel.toFixed(0)}%)
                  </span>
                  <strong className="text-navy">
                    ₹{Math.round(result.dieselCost).toLocaleString("en-IN")}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    ● FASTag Toll + Driver/Misc ({shares.tollCrew.toFixed(0)}%)
                  </span>
                  <strong className="text-navy">
                    ₹{Math.round(result.tollAndCrew).toLocaleString("en-IN")}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    ● Standing Fixed Cost ({tripDays}d · {shares.fixed.toFixed(0)}%)
                  </span>
                  <strong className="text-navy">
                    ₹{Math.round(result.fixedCost).toLocaleString("en-IN")}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    ● Empty Return Buffer ({emptyReturnPct}% · {shares.empty.toFixed(0)}%)
                  </span>
                  <strong className="text-navy">
                    ₹{Math.round(result.emptyReturnBuffer).toLocaleString("en-IN")}
                  </strong>
                </div>
                <div className="flex justify-between border-t pt-1.5">
                  <span className="text-muted-foreground">
                    ● Operator Margin ({marginPct}% · {shares.margin.toFixed(0)}%)
                  </span>
                  <strong className="text-emerald-700">
                    ₹{Math.round(result.marginInr).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>
            </div>

            <Link
              to={profitHandoffUrl}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Analyze Net Fleet Profit &amp; Broker Cut on this Trip <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* Collapsible Indian Truck GVW & Payload Model Picker */}
        <div className="pt-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="text-xs font-semibold text-navy"
            onClick={() => setShowTruckDirectory((prev) => !prev)}
          >
            <Truck size={14} className="mr-1.5 text-primary" />
            {showTruckDirectory
              ? "Hide Indian Truck GVW & Model Directory"
              : "Browse Indian Truck Models & GVW to Auto-Fill Payload"}
            {showTruckDirectory ? (
              <ChevronUp size={14} className="ml-1.5" />
            ) : (
              <ChevronDown size={14} className="ml-1.5" />
            )}
          </Button>
          {showTruckDirectory && (
            <div className="mt-3">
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
