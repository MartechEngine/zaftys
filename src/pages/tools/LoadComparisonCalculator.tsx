import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Plus, Trash2, Trophy } from "lucide-react";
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
  rankLoadOffers,
  saveSharedDispatchLoad,
  type FeeBase,
  type LoadCostProfile,
  type LoadOfferInput,
} from "@/lib/tools/dispatch-calculators";
import { paths } from "@/lib/site-paths";

const SYMBOLS: Record<GlobalCurrency, string> = {
  USD: "$",
  CAD: "CA$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};
const round2 = (n: number) => Math.round(n * 100) / 100;
const MI_TO_KM = 1.60934;

const RANK_LABELS: Record<"netProfit" | "profitPerDay" | "allInRpm" | "profitPerMile", string> = {
  netProfit: "Highest Net Profit",
  profitPerDay: "Highest Profit / Day",
  allInRpm: "Highest All-In Rate / Distance",
  profitPerMile: "Highest Profit / Distance",
};

type StoredState = {
  unitSystem: GlobalUnitSystem;
  currency: GlobalCurrency;
  rankBy: "netProfit" | "profitPerDay" | "allInRpm" | "profitPerMile";
  profile: LoadCostProfile;
  offers: LoadOfferInput[];
};

const INITIAL_STATE: StoredState = {
  unitSystem: "imperial",
  currency: "USD",
  rankBy: "netProfit",
  profile: {
    cpm: 1.85,
    dispatchFeePct: 5,
    dispatchFeeBase: "all_revenue",
    factoringFeePct: 2.5,
    factoringFeeBase: "all_revenue",
    targetProfit: 900,
  },
  offers: [
    {
      id: "1",
      label: "Offer A",
      broker: "Sample Freight Broker",
      origin: "Dallas, TX",
      destination: "Atlanta, GA",
      linehaul: 2250,
      fuelSurcharge: 280,
      confirmedAccessorials: 0,
      loadedMiles: 785,
      deadheadMiles: 65,
      repositioningMiles: 0,
      tripDays: 2,
      extraExpenses: 45,
    },
    {
      id: "2",
      label: "Offer B",
      broker: "Sample Logistics LLC",
      origin: "Dallas, TX",
      destination: "Chicago, IL",
      linehaul: 2550,
      fuelSurcharge: 310,
      confirmedAccessorials: 75,
      loadedMiles: 925,
      deadheadMiles: 145,
      repositioningMiles: 60,
      tripDays: 2.5,
      extraExpenses: 90,
    },
  ],
};

export default function LoadComparisonCalculator() {
  const navigate = useNavigate();
  /** Distances & CPM are stored in canonical miles so toggling Metric <-> Imperial has zero rounding drift. */
  const [state, setState, clearState] = useToolStorage<StoredState>(
    "zaftys_global_load_comparison_v2",
    INITIAL_STATE,
  );
  const { unitSystem, currency, rankBy, profile, offers } = state;
  const sym = SYMBOLS[currency] ?? "$";
  const distUnit = unitSystem === "imperial" ? "mi" : "km";
  const distScale = unitSystem === "metric" ? MI_TO_KM : 1;
  const rateScale = 1 / distScale; // $/mi -> $/km

  const handleUnitChange = (next: GlobalUnitSystem) => {
    if (next === unitSystem) return;
    setState((p) => ({ ...p, unitSystem: next }));
  };

  const ranked = useMemo(() => rankLoadOffers(offers, profile, rankBy), [offers, profile, rankBy]);
  const winner = ranked[0];

  const updateOffer = (id: string, patch: Partial<LoadOfferInput>) => {
    setState((p) => ({
      ...p,
      offers: p.offers.map((o) => (o.id === id ? { ...o, ...patch } : o)),
    }));
  };

  const addOffer = () => {
    if (offers.length >= 5) return;
    const used = new Set(offers.map((o) => o.label));
    const letters = ["A", "B", "C", "D", "E", "F"];
    const nextLetter = letters.find((l) => !used.has(`Offer ${l}`)) ?? String(offers.length + 1);
    setState((p) => ({
      ...p,
      offers: [
        ...p.offers,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          label: `Offer ${nextLetter}`,
          broker: "",
          origin: "",
          destination: "",
          linehaul: 2000,
          fuelSurcharge: 200,
          confirmedAccessorials: 0,
          loadedMiles: 700,
          deadheadMiles: 80,
          repositioningMiles: 0,
          tripDays: 2,
          extraExpenses: 0,
        },
      ],
    }));
  };

  const removeOffer = (id: string) => {
    if (offers.length <= 2) return;
    setState((p) => ({ ...p, offers: p.offers.filter((o) => o.id !== id) }));
  };

  const sendWinnerToRateCon = () => {
    if (!winner) return;
    saveSharedDispatchLoad({
      brokerName: winner.offer.broker,
      pickupLocation: winner.offer.origin,
      deliveryLocation: winner.offer.destination,
      currency,
      unitSystem,
      linehaul: Math.max(0, winner.offer.linehaul),
      fuelSurcharge: Math.max(0, winner.offer.fuelSurcharge),
      accessorials: Math.max(0, winner.offer.confirmedAccessorials),
      loadedMiles: Math.round(Math.max(0, winner.offer.loadedMiles)),
      deadheadMiles: Math.round(Math.max(0, winner.offer.deadheadMiles)),
    });
    navigate(paths.globalToolsMap.rateConfirmationGenerator);
  };

  const summaryText = ranked
    .map(
      (r, idx) =>
        `#${idx + 1} ${r.offer.label} (${r.offer.origin || "Origin"} -> ${r.offer.destination || "Dest"}): Net ${formatSignedCurrency(r.netProfit, sym)} | Margin ${round2(r.marginPct)}% | Loaded ${formatSignedCurrency(r.loadedRpm * rateScale, sym)}/${distUnit} | All-In ${formatSignedCurrency(r.allInRpm * rateScale, sym)}/${distUnit} | ${formatSignedCurrency(r.profitPerDay, sym)}/day`,
    )
    .join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: "zaftys-load-comparison.pdf",
      title: `Load Comparison & Best Load Picker (${currency})`,
      subtitle: `Ranked by ${RANK_LABELS[rankBy]} · CPM ${sym}${round2(profile.cpm * rateScale)}/${distUnit} · Dispatch ${profile.dispatchFeePct}% · Factoring ${profile.factoringFeePct}%`,
      badge: "ZAFTYS Dispatch Tools",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      currencyNote: true,
      sections: ranked.map((r, idx) => ({
        heading: `#${idx + 1} ${r.offer.label} (${r.offer.broker || "Broker"}), ${r.offer.origin || "Origin"} to ${r.offer.destination || "Dest"}`,
        rows: [
          ["Total Revenue (Linehaul + FSC + Accessorials)", formatSignedCurrency(r.totalRevenue, sym)],
          [`Total Attributable Distance (${distUnit})`, `${Math.round(r.totalMiles * distScale)} ${distUnit} (${round2(r.deadheadPct)}% empty)`],
          ["Operating CPM + Extra Expenses", formatSignedCurrency(r.cpmCost + Math.max(0, r.offer.extraExpenses), sym)],
          ["Dispatch + Factoring Fees", formatSignedCurrency(r.dispatchFee + r.factoringFee, sym)],
          ["Estimated Net Profit & Margin", `${formatSignedCurrency(r.netProfit, sym)} (${round2(r.marginPct)}%)`],
          [`Loaded vs All-In Rate / ${distUnit}`, `${formatSignedCurrency(r.loadedRpm * rateScale, sym)} / ${formatSignedCurrency(r.allInRpm * rateScale, sym)}`],
          [`Profit per ${distUnit} / Profit per Day`, `${formatSignedCurrency(r.profitPerMile * rateScale, sym)}/${distUnit} · ${formatSignedCurrency(r.profitPerDay, sym)}/day`],
          [
            `Target Revenue (for ${formatSignedCurrency(profile.targetProfit, sym, { decimals: 0 })} profit)`,
            r.targetRevenue !== null ? formatSignedCurrency(r.targetRevenue, sym) : "Invalid fee >= 100%",
          ],
        ],
      })),
      notes: [
        "Indicative dispatch comparison only. Do not double-count fuel or tolls if they are already included inside your Operating CPM.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="load-comparison-calculator"
      name="Load Comparison & Best Load Picker"
      seoTitle="Free Load Comparison & Best Load Picker | ZAFTYS"
      seoDescription="Compare 2-5 trucking load offers by true net profit, deadhead, all-in rate per mile, profit/day, and dispatch/factoring fees without login."
      h1="Load Comparison & Best Load Picker"
      subtitle="Compare 2–5 broker load offers side-by-side by true net profit, deadhead + repositioning distance, all-in RPM, profit/day, and required target rate."
      unitSystem={unitSystem}
      onUnitSystemChange={handleUnitChange}
      unitLabels={{ metric: "Metric (km)", imperial: "Imperial (mi)" }}
      currency={currency}
      onCurrencyChange={(c) => setState((p) => ({ ...p, currency: c }))}
      showCurrency
      nextStepText="Picked your winning offer? Push its lane, broker, and rate straight into our zero-watermark Rate Confirmation PDF."
      nextStepCtaLabel="Open Rate Con Generator"
      nextStepTo={paths.globalToolsMap.rateConfirmationGenerator}
      guideSections={[
        {
          heading: "Why All-In RPM & Profit/Day Beat Headline Loaded Rate",
          paragraphs: [
            "A $2,550 load with 145 miles of deadhead and 60 repositioning miles into a weak market often nets less per day than a $2,250 load with 65 empty miles.",
            "Enter your true all-in operating Cost Per Mile (CPM) once, then add only incremental expenses NOT already inside CPM (like lumpers or special tolls) to avoid double-counting.",
          ],
        },
      ]}
      faqs={[
        {
          question: "How does Target Profit Revenue work?",
          answer: "It solves backwards for the exact total load revenue you need to counter-offer so you clear your Target Profit after CPM, extra expenses, and percentage dispatch/factoring fees.",
        },
        {
          question: "Are my broker offers saved on ZAFTYS servers?",
          answer: "No. Everything runs 100% locally in your browser and is masked from analytics.",
        },
      ]}
      relatedLinks={[
        { label: "Rate Confirmation Generator (PDF)", to: paths.globalToolsMap.rateConfirmationGenerator, kind: "Tool" },
        { label: "Detention, Layover & TONU Calculator", to: paths.globalToolsMap.detentionLayoverCalculator, kind: "Tool" },
        { label: "Weekly Truck Dispatch Planner", to: paths.globalToolsMap.weeklyDispatchPlanner, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-xs text-slate-100">
        {/* Shared Truck Cost Profile */}
        <div className="hw-module rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-white">Truck Cost &amp; Fee Profile</h2>
            <label className="inline-flex items-center gap-2 text-xs text-slate-300">
              <span>Rank by:</span>
              <select
                value={rankBy}
                onChange={(e) =>
                  setState((p) => ({ ...p, rankBy: e.target.value as StoredState["rankBy"] }))
                }
                className="h-8 rounded-md px-2 text-xs"
              >
                <option value="netProfit">Highest Net Profit</option>
                <option value="profitPerDay">Highest Profit / Day</option>
                <option value="allInRpm">Highest All-In Rate / {distUnit}</option>
                <option value="profitPerMile">Highest Profit / {distUnit}</option>
              </select>
            </label>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <label className="block text-slate-300">
              Operating CPM ({sym}/{distUnit})
              <ToolNumberInput
                min={0}
                value={round2(profile.cpm * rateScale)}
                onValueChange={(v) =>
                  setState((p) => ({ ...p, profile: { ...p.profile, cpm: v / rateScale } }))
                }
                className="mt-1 h-9"
              />
            </label>
            <label className="block text-slate-300">
              Dispatch Fee (%)
              <ToolNumberInput
                min={0}
                max={50}
                value={profile.dispatchFeePct}
                onValueChange={(dispatchFeePct) =>
                  setState((p) => ({ ...p, profile: { ...p.profile, dispatchFeePct } }))
                }
                className="mt-1 h-9"
              />
            </label>
            <label className="block text-slate-300">
              Dispatch Base
              <select
                value={profile.dispatchFeeBase}
                onChange={(e) =>
                  setState((p) => ({
                    ...p,
                    profile: { ...p.profile, dispatchFeeBase: e.target.value as FeeBase },
                  }))
                }
                className="mt-1 h-9 w-full rounded-md px-2 text-xs"
              >
                <option value="all_revenue">All Revenue</option>
                <option value="linehaul">Linehaul Only</option>
              </select>
            </label>
            <label className="block text-slate-300">
              Factoring Fee (%)
              <ToolNumberInput
                min={0}
                max={25}
                value={profile.factoringFeePct}
                onValueChange={(factoringFeePct) =>
                  setState((p) => ({ ...p, profile: { ...p.profile, factoringFeePct } }))
                }
                className="mt-1 h-9"
              />
            </label>
            <label className="block text-slate-300">
              Factoring Base
              <select
                value={profile.factoringFeeBase}
                onChange={(e) =>
                  setState((p) => ({
                    ...p,
                    profile: { ...p.profile, factoringFeeBase: e.target.value as FeeBase },
                  }))
                }
                className="mt-1 h-9 w-full rounded-md px-2 text-xs"
              >
                <option value="all_revenue">All Revenue</option>
                <option value="linehaul">Linehaul Only</option>
              </select>
            </label>
            <label className="block text-slate-300">
              Target Profit ({sym})
              <ToolNumberInput
                min={0}
                value={profile.targetProfit}
                onValueChange={(targetProfit) =>
                  setState((p) => ({ ...p, profile: { ...p.profile, targetProfit } }))
                }
                className="mt-1 h-9"
              />
            </label>
          </div>
        </div>

        {/* Winning Offer Banner */}
        {winner ? (
          <div className="hw-lcd-panel flex flex-wrap items-center justify-between gap-4 rounded-xl p-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-bold uppercase tracking-wide">
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <Trophy size={16} /> Best Offer ({RANK_LABELS[rankBy]}): {winner.offer.label}
                </span>
                {winner.netProfit < 0 ? (
                  <span className="rounded-md bg-rose-500/20 px-2 py-0.5 text-[10px] text-rose-300">
                    Loss-Making Load - Counter or Reject
                  </span>
                ) : winner.netProfit < profile.targetProfit ? (
                  <span className="rounded-md bg-amber-500/20 px-2 py-0.5 text-[10px] text-amber-200">
                    Below Target Profit ({formatSignedCurrency(profile.targetProfit, sym, { decimals: 0 })})
                  </span>
                ) : null}
              </div>
              <div className="text-sm text-white font-semibold">
                {winner.offer.origin || "Origin"} → {winner.offer.destination || "Destination"}{" "}
                {winner.offer.broker ? <span className="text-slate-400">({winner.offer.broker})</span> : null}
              </div>
              <div className="text-xs text-slate-300">
                Net <strong className={winner.netProfit >= 0 ? "text-emerald-300" : "text-rose-300"}>{formatSignedCurrency(winner.netProfit, sym)}</strong> ·{" "}
                Loaded {formatSignedCurrency(winner.loadedRpm * rateScale, sym)}/{distUnit} · All-In{" "}
                {formatSignedCurrency(winner.allInRpm * rateScale, sym)}/{distUnit} ·{" "}
                {formatSignedCurrency(winner.profitPerDay, sym)}/day
              </div>
            </div>
            <button
              type="button"
              onClick={sendWinnerToRateCon}
              className="hw-key hw-key-tone-emerald inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white"
            >
              Send Winner to Rate Con <ArrowRight size={14} />
            </button>
          </div>
        ) : null}

        {/* Offer Cards */}
        <div className="space-y-4">
          {offers.map((offer) => {
            const r = ranked.find((x) => x.offer.id === offer.id)!;
            const rankIdx = ranked.findIndex((x) => x.offer.id === offer.id);
            const isTop = rankIdx === 0;
            return (
              <div
                key={offer.id}
                className={`rounded-xl border p-4 space-y-3 ${
                  isTop
                    ? "border-emerald-500/50 bg-emerald-950/25"
                    : "border-slate-700/70 bg-slate-900/60"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        isTop ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      #{rankIdx + 1}
                    </span>
                    <Input
                      aria-label={`Offer #${rankIdx + 1} name`}
                      value={offer.label}
                      onChange={(e) => updateOffer(offer.id, { label: e.target.value })}
                      className="h-7 w-36 border-slate-700 bg-slate-900/80 text-xs font-bold text-white"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span>
                      Net:{" "}
                      <strong className={r.netProfit >= 0 ? "text-emerald-300" : "text-rose-300"}>
                        {formatSignedCurrency(r.netProfit, sym)}
                      </strong>{" "}
                      ({round2(r.marginPct)}%)
                    </span>
                    <span>
                      All-In: <strong className="text-white">{formatSignedCurrency(r.allInRpm * rateScale, sym)}/{distUnit}</strong>
                    </span>
                    <span>
                      Target Counter:{" "}
                      <strong className="text-sky-300">
                        {r.targetRevenue !== null ? formatSignedCurrency(r.targetRevenue, sym) : "-"}
                      </strong>
                    </span>
                    {offers.length > 2 ? (
                      <button
                        type="button"
                        onClick={() => removeOffer(offer.id)}
                        aria-label={`Remove ${offer.label}`}
                        className="text-rose-400 hover:text-rose-300 inline-flex items-center gap-1"
                      >
                        <Trash2 size={13} />
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  <label className="block text-slate-300">
                    Broker / Shipper
                    <Input
                      value={offer.broker}
                      placeholder="Broker name"
                      onChange={(e) => updateOffer(offer.id, { broker: e.target.value })}
                      className="mt-1 h-8"
                    />
                  </label>
                  <label className="block text-slate-300">
                    Origin
                    <Input
                      value={offer.origin}
                      placeholder="Origin city"
                      onChange={(e) => updateOffer(offer.id, { origin: e.target.value })}
                      className="mt-1 h-8"
                    />
                  </label>
                  <label className="block text-slate-300">
                    Destination
                    <Input
                      value={offer.destination}
                      placeholder="Destination city"
                      onChange={(e) => updateOffer(offer.id, { destination: e.target.value })}
                      className="mt-1 h-8"
                    />
                  </label>
                  <label className="block text-slate-300">
                    Trip Days
                    <ToolNumberInput
                      min={0.25}
                      emptyFallback={1}
                      value={offer.tripDays}
                      onValueChange={(tripDays) => updateOffer(offer.id, { tripDays })}
                      className="mt-1 h-8"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
                  <label className="block text-slate-300">
                    Linehaul ({sym})
                    <ToolNumberInput
                      min={0}
                      value={offer.linehaul}
                      onValueChange={(linehaul) => updateOffer(offer.id, { linehaul })}
                      className="mt-1 h-8"
                    />
                  </label>
                  <label className="block text-slate-300">
                    FSC ({sym})
                    <ToolNumberInput
                      min={0}
                      value={offer.fuelSurcharge}
                      onValueChange={(fuelSurcharge) => updateOffer(offer.id, { fuelSurcharge })}
                      className="mt-1 h-8"
                    />
                  </label>
                  <label className="block text-slate-300">
                    Accessorials ({sym})
                    <ToolNumberInput
                      min={0}
                      value={offer.confirmedAccessorials}
                      onValueChange={(confirmedAccessorials) =>
                        updateOffer(offer.id, { confirmedAccessorials })
                      }
                      className="mt-1 h-8"
                    />
                  </label>
                  <label className="block text-slate-300">
                    Loaded ({distUnit})
                    <ToolNumberInput
                      min={0}
                      value={Math.round(offer.loadedMiles * distScale)}
                      onValueChange={(v) => updateOffer(offer.id, { loadedMiles: v / distScale })}
                      className="mt-1 h-8"
                    />
                  </label>
                  <label className="block text-slate-300">
                    Deadhead ({distUnit})
                    <ToolNumberInput
                      min={0}
                      value={Math.round(offer.deadheadMiles * distScale)}
                      onValueChange={(v) => updateOffer(offer.id, { deadheadMiles: v / distScale })}
                      className="mt-1 h-8"
                    />
                  </label>
                  <label className="block text-slate-300">
                    Reposition ({distUnit})
                    <ToolNumberInput
                      min={0}
                      value={Math.round(offer.repositioningMiles * distScale)}
                      onValueChange={(v) =>
                        updateOffer(offer.id, { repositioningMiles: v / distScale })
                      }
                      className="mt-1 h-8"
                    />
                  </label>
                  <label className="block text-slate-300">
                    Extra Exp ({sym})
                    <ToolNumberInput
                      min={0}
                      value={offer.extraExpenses}
                      onValueChange={(extraExpenses) => updateOffer(offer.id, { extraExpenses })}
                      className="mt-1 h-8"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap gap-4 border-t border-slate-700/60 pt-2 text-[11px] text-slate-300">
                  <span>Empty: <strong className="text-white">{round2(r.deadheadPct)}%</strong></span>
                  <span>Loaded Rate: <strong className="text-white">{formatSignedCurrency(r.loadedRpm * rateScale, sym)}/{distUnit}</strong></span>
                  <span>Profit/Day: <strong className="text-white">{formatSignedCurrency(r.profitPerDay, sym)}</strong></span>
                  <span>Break-Even Rev: <strong className="text-white">{r.breakEvenRevenue !== null ? formatSignedCurrency(r.breakEvenRevenue, sym) : "-"}</strong></span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {offers.length < 5 ? (
            <button
              type="button"
              onClick={addOffer}
              className="hw-key inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-100"
            >
              <Plus size={14} /> Add Offer ({offers.length}/5)
            </button>
          ) : (
            <span className="text-xs text-slate-400">Maximum 5 offers reached.</span>
          )}
          <ToolActionBar
            toolSlug="load-comparison-calculator"
            summaryText={summaryText}
            onDownloadPdf={handleDownloadPdf}
            onReset={clearState}
            pdfLabel="Download Comparison PDF"
          />
        </div>
      </div>
    </GlobalToolShell>
  );
}
