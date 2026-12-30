import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Ruler,
  ShieldAlert,
  Truck,
} from "lucide-react";
import { ToolPageLayout, type ToolFaqItem, type ToolGuideSection } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { ToolNumberInput } from "@/components/tools/ToolNumberInput";
import {
  calculateOdcPermitAndTrailer,
  odcTrailerDeckSpecs,
  type OdcTrailerDeckId,
} from "@/lib/tools/calculators";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

type DimUnit = "m" | "ft" | "mm";

const odcPresets = [
  {
    id: "transformer",
    label: "115T Power Transformer",
    lengthM: 8.2,
    widthM: 3.4,
    heightM: 3.8,
    weightMt: 115,
    deckId: "hydraulic_modular" as OdcTrailerDeckId,
    indivisible: true,
    distanceKm: 650,
  },
  {
    id: "boiler",
    label: "34T Tall Boiler (Lowbed)",
    lengthM: 9.5,
    widthM: 2.8,
    heightM: 4.1,
    weightMt: 34,
    deckId: "lowbed" as OdcTrailerDeckId,
    indivisible: true,
    distanceKm: 480,
  },
  {
    id: "turbine",
    label: "65T Heavy Rotor",
    lengthM: 10.5,
    widthM: 3.1,
    heightM: 3.3,
    weightMt: 65,
    deckId: "hydraulic_modular" as OdcTrailerDeckId,
    indivisible: true,
    distanceKm: 820,
  },
  {
    id: "coil",
    label: "26T Standard Machinery",
    lengthM: 6.5,
    widthM: 2.4,
    heightM: 2.4,
    weightMt: 26,
    deckId: "flatbed" as OdcTrailerDeckId,
    indivisible: true,
    distanceKm: 550,
  },
] as const;

function toMeters(val: number, unit: DimUnit): number {
  if (!Number.isFinite(val) || val <= 0) return 0;
  if (unit === "m") return val;
  if (unit === "ft") return val * 0.3048;
  return val / 1000;
}

function fromMeters(valM: number, unit: DimUnit): number {
  if (!Number.isFinite(valM) || valM <= 0) return 0;
  if (unit === "m") return Number(valM.toFixed(2));
  if (unit === "ft") return Number((valM / 0.3048).toFixed(2));
  return Math.round(valM * 1000);
}

const guideSections: readonly ToolGuideSection[] = [
  {
    heading: "CMVR Rule 93, GSR 414(E) & GSR 435(E) Dimension Envelope",
    paragraphs: [
      "Under Central Motor Vehicles Rules (CMVR) Rule 93 as amended by GSR 414(E) (June 2020) and GSR 435(E) (June 2021), an ordinary rigid N2/N3 truck is capped at 12.0 m length, 2.6 m width, and 4.0 m overall height, while a tractor-trailer combination is capped at 18.75 m length, 2.6 m width, and 4.0 m height (4.52 m for closed/ISO containers).",
      "For an indivisible load, CMVR permits up to 4.75 m overall height (including trailer deck height) and up to 200 mm (0.2 m) lateral projection on each side (up to 3.0 m total width with prescribed lamps/flags). Anything beyond these limits, or exceeding 55 MT GCW on an ordinary 6-axle semi-trailer under S.O. 3467(E), requires a MoRTH ODC/OWC portal permit.",
    ],
  },
  {
    heading: "MoRTH HT-1 to HT-13 Modular Trailer Classes & Permit Fees",
    paragraphs: [
      "MoRTH's 27 October 2025 ODC/OWC circular structures hydraulic modular combinations from HT-1 (4 axle rows, 72 MT) up to HT-13 (16+16 girder, 576 MT) at a statutory maximum of 18 MT per axle row (excluding the ~25 MT 3-axle ballast puller). HT-1 to HT-3 can clear automatically on payment if the route passes the bridge screen, whereas HT-4 to HT-13 undergo a 7-day Regional Office bridge review.",
      "National Highway permission fees on www.morth-owc.nic.in are billed per 50 km slab (or part thereof): ₹1,200/50 km (HT-1 to HT-3), ₹2,400/50 km (HT-4 to HT-6), ₹3,600/50 km (HT-7 to HT-9), and ₹4,800/50 km (HT-10 to HT-13). State highways, utility wire shutdowns, railway spans, and police escorts require separate state clearances.",
      "Last verified: December 2026 against CMVR Rule 93, GSR 414(E), GSR 435(E), and the MoRTH 27 October 2025 ODC/OWC circular.",
    ],
  },
];

const faqs: readonly ToolFaqItem[] = [
  {
    question: "What is the difference between ODC and OWC in India?",
    answer:
      "Over Dimensional Cargo (ODC) exceeds CMVR Rule 93 dimensions (length, width, or 4.0m/4.75m height). Overweight Cargo (OWC) exceeds the vehicle's legal GVW/GCW cap under MoRTH S.O. 3467(E) (49T rigid / 55T tractor-trailer) or a route bridge's posted limit. Heavy transformers are often both ODC and OWC.",
  },
  {
    question: "How is Final Travelling Height calculated?",
    answer:
      "Final Travelling Height equals Cargo Height plus Trailer Deck Height. Dropping from a 1.50 m flatbed to a 0.55 m lowbed saves 0.95 m of height, often keeping a 4.0 m tall machine inside the 4.75 m indivisible envelope without overhead wire shutdowns.",
  },
  {
    question: "How many hydraulic axle lines do I need for a 100T+ load?",
    answer:
      "MoRTH's 27 October 2025 circular caps each hydraulic axle row at 18 MT. Divide (Cargo Weight + Estimated Modular Tare) by 18 MT and round up, or divide by 15 MT if any bridge on the route has a lower axle restriction.",
  },
  {
    question: "How long is an e-Way Bill valid for ODC cargo?",
    answer:
      "Under CGST Rule 138(10), ODC cargo gets 1 day per 20 km (or part thereof), compared to 200 km/day for normal cargo. A 500 km ODC movement receives 25 days of e-Way Bill validity.",
  },
];

type OdcState = {
  unit: DimUnit;
  lengthM: number;
  widthM: number;
  heightM: number;
  weightMt: number;
  indivisible: boolean;
  deckId: OdcTrailerDeckId;
  distanceKm: number;
};

const INITIAL_ODC_STATE: OdcState = {
  unit: "m",
  lengthM: 8.2,
  widthM: 3.4,
  heightM: 3.8,
  weightMt: 115,
  indivisible: true,
  deckId: "hydraulic_modular",
  distanceKm: 650,
};

export default function OdcPermitMatcher() {
  const [state, setState] = useToolStorage<OdcState>("zaftys_tool_odc_v1", INITIAL_ODC_STATE);
  const { unit, lengthM, widthM, heightM, weightMt, indivisible, deckId, distanceKm } = state;
  const setUnit = (v: DimUnit) => setState((p) => ({ ...p, unit: v }));
  const setLengthM = (v: number) => setState((p) => ({ ...p, lengthM: v }));
  const setWidthM = (v: number) => setState((p) => ({ ...p, widthM: v }));
  const setHeightM = (v: number) => setState((p) => ({ ...p, heightM: v }));
  const setWeightMt = (v: number) => setState((p) => ({ ...p, weightMt: v }));
  const setIndivisible = (v: boolean) => setState((p) => ({ ...p, indivisible: v }));
  const setDeckId = (v: OdcTrailerDeckId) => setState((p) => ({ ...p, deckId: v }));
  const setDistanceKm = (v: number) => setState((p) => ({ ...p, distanceKm: v }));

  const result = useMemo(
    () =>
      calculateOdcPermitAndTrailer({
        cargoLengthM: lengthM,
        cargoWidthM: widthM,
        cargoHeightM: heightM,
        cargoWeightMt: weightMt,
        indivisible,
        deckId,
        routeDistanceKm: distanceKm,
      }),
    [lengthM, widthM, heightM, weightMt, indivisible, deckId, distanceKm],
  );

  const applyPreset = (p: (typeof odcPresets)[number]) => {
    setLengthM(p.lengthM);
    setWidthM(p.widthM);
    setHeightM(p.heightM);
    setWeightMt(p.weightMt);
    setDeckId(p.deckId);
    setIndivisible(p.indivisible);
    setDistanceKm(p.distanceKm);
  };

  const resetAll = () => {
    applyPreset(odcPresets[0]);
    setUnit("m");
  };

  const summaryText = `MoRTH ODC Permit & Trailer Check (ZAFTYS)
Cargo: ${lengthM.toFixed(2)}m L × ${widthM.toFixed(2)}m W × ${heightM.toFixed(2)}m H · ${weightMt} MT (${indivisible ? "Indivisible" : "Divisible"})
Deck: ${result.deck.label}
Final Travelling Height: ${result.travellingHeightM.toFixed(2)} m
Status: ${result.odcStatus}
Recommended Trailer: ${result.recommendedTrailer}${result.recommendedHt ? ` (${result.recommendedHt.code} · ${result.recommendedHt.rowLabel})` : ""}
NH Permit Fee (${distanceKm} km): ₹${result.totalNhPermitFeeInr.toLocaleString("en-IN")} (${result.slabs50Km} × 50km @ ₹${result.feePer50KmInr.toLocaleString("en-IN")})
Check free: https://zaftys.com${paths.tools.odcPermitMatcher}`;

  const handleDownloadPdf = () =>
    downloadToolSummaryPdf({
      filename: `ZAFTYS-ODC-Permit-Brief-${result.recommendedHt?.code ?? "Standard"}.pdf`,
      title: "MoRTH ODC Permit & Trailer Match Brief",
      subtitle: "CMVR Rule 93 · GSR 414(E) · GSR 435(E) · MoRTH 27 Oct 2025 Circular",
      badge: result.odcStatus,
      sections: [
        {
          heading: "Cargo & Trailer Inputs",
          rows: [
            ["Cargo Dimensions (L × W × H)", `${lengthM.toFixed(2)} m × ${widthM.toFixed(2)} m × ${heightM.toFixed(2)} m`],
            ["Cargo Weight", `${weightMt.toFixed(1)} MT (${indivisible ? "Indivisible Unit" : "Divisible Load"})`],
            ["Selected Base Deck", result.deck.label],
            ["Final Travelling Height", `${result.travellingHeightM.toFixed(2)} m (Envelope max: ${result.allowedHeightM.toFixed(2)} m)`],
            ["Route Distance", `${distanceKm.toLocaleString("en-IN")} km (${result.slabs50Km} slabs of 50 km)`],
          ],
        },
        {
          heading: "Recommended Trailer & MoRTH Classification",
          rows: [
            ["ODC / OWC Status", result.odcStatus],
            ["Recommended Trailer", result.recommendedTrailer],
            [
              "MoRTH HT Class",
              result.recommendedHt
                ? `${result.recommendedHt.code} (${result.recommendedHt.rowLabel}, up to ${result.recommendedHt.maxGvwWithoutPullerMt} MT excl. puller; ~${result.totalTrainGrossWithPullerMt.toFixed(0)} MT total train incl. ~25 MT puller)`
                : "Not required (Fits S.O. 3467(E) standard envelope)",
            ],
            ...(result.divisibleOverloadViolation
              ? [["Divisible Cargo Warning", "NOT ELIGIBLE for MoRTH ODC permit - split divisible cargo across legal trucks."] as [string, string]]
              : []),
            ...(result.exceedsHt13
              ? [["HT-13 Ceiling Alert", "Exceeds 576 MT / 32-row HT-13 portal ceiling - special MoRTH HQ / IRC approval required."] as [string, string]]
              : []),
            [
              "Axle Lines (18T vs 15T Bridge)",
              result.needsMorthPortal
                ? `${result.requiredAxleLines18T} lines @ 18T/row | ${result.requiredAxleLines15T} lines @ 15T restricted bridge`
                : "Standard 2-3 axle semi-trailer / rigid",
            ],
            [
              "Estimated NH Permit Fee",
              result.needsMorthPortal
                ? `₹${result.totalNhPermitFeeInr.toLocaleString("en-IN")} (₹${result.feePer50KmInr.toLocaleString("en-IN")} per 50 km)`
                : "₹0 (No MoRTH ODC portal permit required)",
            ],
            ["ODC e-Way Bill Validity", `${result.ewayDaysOdc} days (20 km/day CGST Rule 138(10))`],
          ],
        },
      ],
      notes: [
        "HT-1 to HT-3 clear on payment when the portal bridge screen passes; HT-4 to HT-13 require up to 7 days Regional Office bridge review.",
        "NH permit fees cover National Highways only. State highways, municipal roads, DISCOM wire lifting, railway spans, and police escorts require separate state-level approvals.",
        "Loaded height above 4.75 m requires a portal route free of ROB/RUB/underpass obstructions or pre-approved diversions.",
      ],
    });

  const statusTone =
    result.odcStatus === "ODC / OWC PERMIT REQUIRED"
      ? "border-rose-500/45 bg-rose-950/35 text-rose-200"
      : result.usesIndivisibleExemption
        ? "border-amber-500/45 bg-amber-950/35 text-amber-200"
        : "border-emerald-500/45 bg-emerald-950/35 text-emerald-200";

  return (
    <ToolPageLayout
      slug="odc-permit-trailer-matcher"
      name="MoRTH ODC Permit & Trailer Matcher"
      seoTitle="MoRTH ODC Permit & Hydraulic Trailer Matcher | ZAFTYS"
      seoDescription="Check CMVR Rule 93 & GSR 435(E) ODC status, travelling height, flatbed vs lowbed vs hydraulic modular HT-1 to HT-13 class, and MoRTH NH permit fees free."
      h1="MoRTH ODC Permit & Trailer Matcher"
      subtitle="Evaluate CMVR Rule 93 & GSR 435(E) envelopes, compute final travelling height, match hydraulic HT-1 to HT-13 classes, and estimate NH permit fees."
      conversionText="Need hydraulic axles, lowbeds, or ODC route execution without broker markups? Post this ODC load on TranZfort at 0% commission or manage permits in ZAFTYS TMS."
      conversionCtaLabel="Post ODC Load on TranZfort (₹0)"
      conversionCtaTo={paths.network.tranzfort}
      guideSections={guideSections}
      faqs={faqs}
      relatedLinks={[
        { label: "ODC Guidelines, Hydraulic Trailers & Permits Guide", to: "/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits", kind: "Guide" },
        { label: "e-Way Bill Validity (20 km/day ODC)", to: paths.tools.ewayBillValidityCalculator, kind: "Tool" },
        { label: "India Axle Load & GVW Calculator", to: paths.tools.axleLoadCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {odcPresets.map((p) => {
              const isPresetActive =
                Math.abs(lengthM - p.lengthM) < 0.02 &&
                Math.abs(widthM - p.widthM) < 0.02 &&
                Math.abs(heightM - p.heightM) < 0.02 &&
                Math.abs(weightMt - p.weightMt) < 0.1;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={isPresetActive}
                  onClick={() => applyPreset(p)}
                  className={`min-h-[34px] rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    isPresetActive
                      ? "hw-key-tone-violet text-white"
                      : "hw-key text-slate-200 hover:text-white"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
          <ToolActionBar
            toolSlug="odc-permit-trailer-matcher"
            summaryText={summaryText}
            onDownloadPdf={handleDownloadPdf}
            pdfLabel="Download ODC Brief PDF"
            onReset={resetAll}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Inputs */}
          <div className="hw-chassis space-y-4 rounded-2xl p-4 sm:p-5 lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-slate-100">
                <Ruler size={15} className="text-violet-400" /> Cargo &amp; Trailer Deck
              </h2>
              <div className="hw-well flex gap-1 rounded-lg p-1">
                {(["m", "ft", "mm"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    aria-pressed={unit === u}
                    onClick={() => setUnit(u)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${
                      unit === u ? "hw-key-tone-violet text-white" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="odc-length" className="mb-1.5 block text-[11px] font-bold uppercase text-slate-300">
                  Length ({unit})
                </label>
                <ToolNumberInput
                  id="odc-length"
                  min={0}
                  integer={unit === "mm"}
                  className="h-10 tabular-nums"
                  value={fromMeters(lengthM, unit)}
                  onValueChange={(v) => setLengthM(toMeters(v, unit))}
                />
              </div>
              <div>
                <label htmlFor="odc-width" className="mb-1.5 block text-[11px] font-bold uppercase text-slate-300">
                  Width ({unit})
                </label>
                <ToolNumberInput
                  id="odc-width"
                  min={0}
                  integer={unit === "mm"}
                  className="h-10 tabular-nums"
                  value={fromMeters(widthM, unit)}
                  onValueChange={(v) => setWidthM(toMeters(v, unit))}
                />
              </div>
              <div>
                <label htmlFor="odc-height" className="mb-1.5 block text-[11px] font-bold uppercase text-slate-300">
                  Height ({unit})
                </label>
                <ToolNumberInput
                  id="odc-height"
                  min={0}
                  integer={unit === "mm"}
                  className="h-10 tabular-nums"
                  value={fromMeters(heightM, unit)}
                  onValueChange={(v) => setHeightM(toMeters(v, unit))}
                />
              </div>
            </div>

            {(lengthM <= 0 || widthM <= 0 || heightM <= 0) && (
              <p className="rounded-xl bg-amber-500/15 px-3 py-2 text-[11px] font-semibold text-amber-200">
                Enter Length, Width, and Height above 0 for an accurate CMVR Rule 93 dimensional check.
              </p>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="odc-weight" className="mb-1.5 block text-[11px] font-bold uppercase text-slate-300">
                  Cargo Weight (MT)
                </label>
                <ToolNumberInput
                  id="odc-weight"
                  min={0}
                  className="h-10 tabular-nums"
                  value={weightMt}
                  onValueChange={setWeightMt}
                />
              </div>
              <div>
                <label htmlFor="odc-distance" className="mb-1.5 block text-[11px] font-bold uppercase text-slate-300">
                  NH Route Distance (km)
                </label>
                <ToolNumberInput
                  id="odc-distance"
                  min={1}
                  integer
                  emptyFallback={1}
                  className="h-10 tabular-nums"
                  value={distanceKm}
                  onValueChange={setDistanceKm}
                />
              </div>
            </div>

            <div>
              <label htmlFor="odc-deck" className="mb-1.5 block text-[11px] font-bold uppercase text-slate-300">
                Base Trailer / Deck Height
              </label>
              <select
                id="odc-deck"
                className="hw-input h-10 w-full rounded-lg px-3 text-xs font-medium"
                value={deckId}
                onChange={(e) => setDeckId(e.target.value as OdcTrailerDeckId)}
              >
                {odcTrailerDeckSpecs.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <label className="hw-module flex cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs text-slate-200">
              <input
                type="checkbox"
                checked={indivisible}
                onChange={(e) => setIndivisible(e.target.checked)}
                className="h-4 w-4 accent-violet-500"
              />
              <span>
                <strong>Indivisible Cargo</strong> (applies GSR 435(E) 4.75m height &amp; +0.2m/side width rule)
              </span>
            </label>
          </div>

          {/* Outputs */}
          <div className="space-y-4 lg:col-span-6">
            {/* Status Banner */}
            <div className={`rounded-2xl border p-4 shadow-md ${statusTone}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider opacity-85">
                    CMVR Rule 93 &amp; MoRTH Verdict
                  </p>
                  <p className="mt-1 font-heading text-xl font-extrabold sm:text-2xl">
                    {result.odcStatus}
                  </p>
                </div>
                {result.needsMorthPortal ? (
                  <ShieldAlert size={24} className="shrink-0 text-rose-300" />
                ) : result.usesIndivisibleExemption ? (
                  <AlertTriangle size={24} className="shrink-0 text-amber-300" />
                ) : (
                  <CheckCircle2 size={24} className="shrink-0 text-emerald-300" />
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed opacity-90">
                Final Travelling Height: <strong>{result.travellingHeightM.toFixed(2)} m</strong>{" "}
                (Cargo {heightM.toFixed(2)}m + Deck {result.deck.deckHeightM.toFixed(2)}m) vs.{" "}
                {result.allowedHeightM.toFixed(2)}m limit.
              </p>
            </div>

            {result.divisibleOverloadViolation && (
              <div className="hw-meter-rose rounded-2xl p-4 text-xs text-rose-100">
                <p className="font-bold uppercase tracking-wider text-rose-300">
                  Divisible Cargo Not Eligible for MoRTH ODC Permit
                </p>
                <p className="mt-1 leading-relaxed">
                  MoRTH ODC/OWC permits apply strictly to <strong className="text-white">indivisible</strong> units.
                  Split divisible cargo across multiple legal trucks to avoid Section 194(1)/194(1A) penalties.
                </p>
              </div>
            )}

            {result.exceedsHt13 && (
              <div className="hw-meter-rose rounded-2xl p-4 text-xs text-rose-100">
                <p className="font-bold uppercase tracking-wider text-rose-300">
                  Exceeds MoRTH HT-13 Ceiling (576 MT / 32 Axle Rows)
                </p>
                <p className="mt-1 leading-relaxed">
                  Estimated modular gross ({result.estimatedTrailerGrossMt.toFixed(0)} MT / {result.requiredAxleLines18T} axle lines)
                  exceeds the standard HT-13 portal matrix. Special MoRTH HQ / IRC bridge-engineering approval or barge/coastal movement is required.
                </p>
              </div>
            )}

            {/* Recommended Trailer & HT Class */}
            <div className="hw-lcd-panel rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
                    Recommended Trailer Configuration
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-white">
                    {result.recommendedTrailer}
                  </p>
                </div>
                <Truck size={20} className="shrink-0 text-violet-400" />
              </div>

              {result.recommendedHt && (
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="hw-module rounded-xl p-3">
                    <p className="text-[10px] font-bold uppercase text-slate-400">MoRTH Portal Class</p>
                    <p className="mt-0.5 font-mono text-base font-extrabold text-violet-300">
                      {result.recommendedHt.code} · {result.recommendedHt.rowLabel}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      Est. {result.estimatedTrailerGrossMt.toFixed(0)} MT excl. puller (~{result.totalTrainGrossWithPullerMt.toFixed(0)} MT total train incl. ~25 MT puller)
                    </p>
                  </div>
                  <div className="hw-module rounded-xl p-3">
                    <p className="text-[10px] font-bold uppercase text-slate-400">NH Permit Fee ({result.slabs50Km}×50km)</p>
                    <p className="mt-0.5 font-mono text-base font-extrabold text-emerald-300">
                      ₹{result.totalNhPermitFeeInr.toLocaleString("en-IN")}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      ₹{result.feePer50KmInr.toLocaleString("en-IN")} / 50 km slab
                    </p>
                  </div>
                </div>
              )}

              {/* Dimension & Bridge Check Grid */}
              <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs">
                <div className={`rounded-lg border px-2 py-1.5 ${result.overLength ? "border-rose-500/40 bg-rose-950/30 text-rose-200" : "border-slate-700 bg-slate-900/50 text-slate-200"}`}>
                  <p className="text-[10px] uppercase text-slate-400">Length</p>
                  <p className="font-mono font-bold">{lengthM.toFixed(2)}m / {result.allowedLengthM}m</p>
                </div>
                <div className={`rounded-lg border px-2 py-1.5 ${result.overWidth ? "border-rose-500/40 bg-rose-950/30 text-rose-200" : "border-slate-700 bg-slate-900/50 text-slate-200"}`}>
                  <p className="text-[10px] uppercase text-slate-400">Width</p>
                  <p className="font-mono font-bold">{widthM.toFixed(2)}m / {result.allowedWidthM}m</p>
                </div>
                <div className={`rounded-lg border px-2 py-1.5 ${result.overHeight ? "border-rose-500/40 bg-rose-950/30 text-rose-200" : "border-slate-700 bg-slate-900/50 text-slate-200"}`}>
                  <p className="text-[10px] uppercase text-slate-400">Travel Ht</p>
                  <p className="font-mono font-bold">{result.travellingHeightM.toFixed(2)}m / {result.allowedHeightM}m</p>
                </div>
              </div>
            </div>

            {/* Bridge, Escort & e-Way Handoff */}
            <div className="hw-module rounded-2xl p-4 space-y-2.5 text-xs text-slate-200">
              <p className="font-bold uppercase tracking-wider text-slate-100">
                Route Survey, Bridge &amp; Escort Checklist
              </p>
              <ul className="space-y-1.5 text-slate-300">
                {result.needsMorthPortal ? (
                  <>
                    <li>
                      • <strong>Axle Lines:</strong> Minimum <strong>{result.requiredAxleLines18T} rows</strong> @ 18T/row (or <strong>{result.requiredAxleLines15T} rows</strong> on 15T-restricted bridges).
                    </li>
                    <li>
                      • <strong>Approval Clock:</strong>{" "}
                      {result.recommendedHt?.roReviewRequired
                        ? "HT-4 to HT-13 undergo up to 7-day Regional Office bridge review before fee payment."
                        : "HT-1 to HT-3 clear on payment when the MoRTH portal bridge screen passes."}
                    </li>
                  </>
                ) : (
                  <li>• Standard S.O. 3467(E) combination, verify RC GVW &amp; axle caps before dispatch.</li>
                )}
                {result.overHeight475 && (
                  <li className="text-amber-300">
                    • <strong>&gt; 4.75 m Height Alert:</strong> Route must avoid ROBs/RUBs/underpasses or carry utility wire-lifting &amp; DISCOM shutdown approvals.
                  </li>
                )}
                <li>
                  • <strong>State &amp; Police Escort:</strong> MoRTH letter covers National Highways only; state highways and police escort vehicles require state PWD/police orders.
                </li>
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-700/60">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <Clock size={13} className="text-teal-400" />
                  {result.needsMorthPortal ? "ODC e-Way Validity (20 km/day)" : "Standard e-Way Validity (200 km/day)"} ({distanceKm} km):{" "}
                  <strong className="text-white">
                    {result.needsMorthPortal ? result.ewayDaysOdc : result.ewayDaysNormal}{" "}
                    {(result.needsMorthPortal ? result.ewayDaysOdc : result.ewayDaysNormal) === 1 ? "day" : "days"}
                  </strong>
                </span>
                <Link
                  to={`${paths.tools.ewayBillValidityCalculator}?cargoType=${result.needsMorthPortal ? "odc" : "normal"}&distance=${distanceKm}`}
                  className="inline-flex items-center gap-1 font-semibold text-violet-300 hover:text-violet-200 hover:underline"
                >
                  Open e-Way Bill Clock <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
