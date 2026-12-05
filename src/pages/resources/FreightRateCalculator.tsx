import { useState } from "react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { Input } from "@/components/ui/input";
import { calculateFreightRate, freightRatePresets } from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

export default function FreightRateCalculator() {
  const [presetId, setPresetId] = useState("32ft-mxl");
  const [distanceKm, setDistanceKm] = useState(750);
  const [dieselPrice, setDieselPrice] = useState(95.2);
  const [kmpl, setKmpl] = useState(3.6);
  const [payloadMt, setPayloadMt] = useState(16);
  const [tollInr, setTollInr] = useState(3375);
  const [driverAndMisc, setDriverAndMisc] = useState(3500);
  const [tripDays, setTripDays] = useState(3);
  const [fixedPerDay, setFixedPerDay] = useState(4600);
  const [emptyReturnPct, setEmptyReturnPct] = useState(15);
  const [marginPct, setMarginPct] = useState(10);

  const applyPreset = (id: string) => {
    setPresetId(id);
    const p = freightRatePresets.find((x) => x.id === id);
    if (!p) return;
    setKmpl(p.kmpl);
    setPayloadMt(p.payloadMt);
    setTollInr(Math.round(distanceKm * p.tollPerKm));
    setFixedPerDay(p.fixedPerDayInr);
  };

  const result = calculateFreightRate({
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
  });

  return (
    <ToolPageLayout
      slug="freight-rate-calculator"
      name="Truck Freight Rate & PTKM Calculator"
      seoTitle="Truck Freight Rate per km & PTKM Calculator India (2026) | ZAFTYS"
      seoDescription="Estimate Indian FTL truck transport cost per km, per ton (₹/MT) & PTKM from diesel, mileage, toll, driver batta, EMI and empty return factor."
      h1="India Truck Freight Rate per km & PTKM Calculator (2026)"
      subtitle="Build a transparent full-truckload (FTL) cost stack from diesel, mileage, FASTag toll, driver batta, standing EMI/fixed cost, and empty-return risk to benchmark ₹/km, ₹/MT, and Per-Ton-Per-Km (PTKM) rates."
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
          question: "How can transporters reduce empty return cost?",
          answer:
            "Use zero-commission load matching on TranZfort (₹0) to book direct return loads instead of paying 5–10% broker commissions or running empty back to base.",
        },
      ]}
      relatedLinks={[
        { label: "Truck Freight Rates per km Deep Benchmarking Guide", to: "/blog/truck-freight-rates-india-cost-rate-benchmarking-guide", kind: "Guide" },
        { label: "Diesel Escalation & Negative Adjustment Calculator", to: paths.tools.dieselEscalationCalculator, kind: "Tool" },
        { label: "ZAFTYS TMS Pricing (₹2,999/mo)", to: paths.pricing, kind: "Platform" },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-heading text-lg font-bold text-navy">1. Trip & Vehicle Cost Inputs</h2>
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
              <Input type="number" value={distanceKm} onChange={(e) => setDistanceKm(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Payable Payload (MT)</label>
              <Input type="number" step="0.5" value={payloadMt} onChange={(e) => setPayloadMt(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Diesel Price (₹/L)</label>
              <Input type="number" step="0.1" value={dieselPrice} onChange={(e) => setDieselPrice(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Truck Mileage (km/L)</label>
              <Input type="number" step="0.1" value={kmpl} onChange={(e) => setKmpl(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Estimated FASTag Toll (₹)</label>
              <Input type="number" value={tollInr} onChange={(e) => setTollInr(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Driver Batta & Misc (₹)</label>
              <Input type="number" value={driverAndMisc} onChange={(e) => setDriverAndMisc(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Trip Cycle Days (incl. TAT)</label>
              <Input type="number" min={1} value={tripDays} onChange={(e) => setTripDays(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Standing Fixed Cost / Day (₹)</label>
              <Input type="number" value={fixedPerDay} onChange={(e) => setFixedPerDay(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Empty Return Risk (%)</label>
              <Input type="number" min={0} max={100} value={emptyReturnPct} onChange={(e) => setEmptyReturnPct(Number(e.target.value))} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Target Margin (%)</label>
              <Input type="number" min={0} max={40} value={marginPct} onChange={(e) => setMarginPct(Number(e.target.value))} />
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
              ₹{Math.round(result.lowQuote).toLocaleString("en-IN")} – ₹{Math.round(result.highQuote).toLocaleString("en-IN")}
            </p>
            <p className="mt-1 text-xs text-white/75">
              Midpoint cost-build: ₹{Math.round(result.midQuote).toLocaleString("en-IN")}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-lg bg-white p-3 shadow-sm">
              <p className="text-[10px] font-medium uppercase text-muted-foreground">₹ / km</p>
              <p className="mt-1 font-heading text-lg font-bold text-navy">₹{result.ratePerKm.toFixed(1)}</p>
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

          <div className="space-y-1.5 rounded-lg bg-white p-4 text-xs shadow-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Diesel Fuel Cost</span>
              <strong className="text-navy">₹{Math.round(result.dieselCost).toLocaleString("en-IN")}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">FASTag Toll + Driver/Misc</span>
              <strong className="text-navy">₹{Math.round(tollInr + driverAndMisc).toLocaleString("en-IN")}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Standing Fixed Cost ({tripDays}d)</span>
              <strong className="text-navy">₹{Math.round(result.fixedCost).toLocaleString("en-IN")}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Empty Return Buffer ({emptyReturnPct}%)</span>
              <strong className="text-navy">₹{Math.round(result.emptyReturnBuffer).toLocaleString("en-IN")}</strong>
            </div>
            <div className="flex justify-between border-t pt-1.5">
              <span className="text-muted-foreground">Operator Margin ({marginPct}%)</span>
              <strong className="text-emerald-700">₹{Math.round(result.marginInr).toLocaleString("en-IN")}</strong>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
