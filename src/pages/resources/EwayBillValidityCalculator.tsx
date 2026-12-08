import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertTriangle, ArrowRight, CalendarPlus, CheckCircle2, Clock } from "lucide-react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Input } from "@/components/ui/input";
import { calculateEwayBillValidity } from "@/lib/tools/calculators";
import { getIstDateIso, getIstTimeHm } from "@/lib/tools/ist-date";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

const distancePresets = [150, 350, 650, 1200, 1800] as const;

type EwayState = {
  distanceKm: number;
  cargoType: "normal" | "odc";
  generatedDate: string;
  generatedTime: string;
  expectedHours: number;
};

export default function EwayBillValidityCalculator() {
  const [searchParams] = useSearchParams();
  const [state, setState, clearState] = useToolStorage<EwayState>(
    "zaftys_tool_eway_v1",
    {
      distanceKm: 650,
      cargoType: "normal",
      generatedDate: getIstDateIso(),
      generatedTime: "14:00",
      expectedHours: 60,
    },
  );
  const { distanceKm, cargoType, generatedDate, generatedTime, expectedHours } = state;
  const setDistanceKm = (v: number) => setState((p) => ({ ...p, distanceKm: v }));
  const setCargoType = (v: "normal" | "odc") => setState((p) => ({ ...p, cargoType: v }));
  const setGeneratedDate = (v: string) => setState((p) => ({ ...p, generatedDate: v }));
  const setGeneratedTime = (v: string) => setState((p) => ({ ...p, generatedTime: v }));
  const setExpectedHours = (v: number) => setState((p) => ({ ...p, expectedHours: v }));
  const [nowTick, setNowTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setNowTick((n) => n + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const qType = searchParams.get("cargoType");
    const qDist = searchParams.get("distance");
    if (qType === "odc" || qType === "normal") {
      setState((p) => ({ ...p, cargoType: qType }));
    }
    if (qDist && Number(qDist) > 0) {
      setState((p) => ({ ...p, distanceKm: Number(qDist) }));
    }
  }, [searchParams, setState]);

  const result = useMemo(
    () =>
      calculateEwayBillValidity({
        distanceKm,
        cargoType,
        generatedDateIso: generatedDate,
        generatedTime,
        expectedTransitHours: expectedHours,
      }),
    [distanceKm, cargoType, generatedDate, generatedTime, expectedHours, nowTick],
  );

  const setNowIst = () => {
    const now = new Date();
    setGeneratedDate(getIstDateIso(now));
    setGeneratedTime(getIstTimeHm(now));
  };

  const resetAll = () => {
    clearState();
  };

  const downloadIcsReminder = () => {
    const toIcsUtc = (d: Date) =>
      d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const start = result.extStartDateObj;
    const end = new Date(start.getTime() + 30 * 60 * 1000);
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ZAFTYS//e-Way Bill Alert//EN",
      "BEGIN:VEVENT",
      `UID:zaftys-ewb-${Date.now()}@zaftys.com`,
      `DTSTAMP:${toIcsUtc(new Date())}`,
      `DTSTART:${toIcsUtc(start)}`,
      `DTEND:${toIcsUtc(end)}`,
      `SUMMARY:e-Way Bill Extension Window Open (${distanceKm} km ${cargoType.toUpperCase()})`,
      `DESCRIPTION:8-hour Part-B extension window opened. Final expiry: ${result.expiryFormatted}. Extension cutoff: ${result.extensionEndFormatted}.`,
      "BEGIN:VALARM",
      "TRIGGER:-PT15M",
      "ACTION:DISPLAY",
      "DESCRIPTION:Extend e-Way Bill on NIC portal",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ZAFTYS-eWay-Reminder-${result.expiryIsoDate}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const googleCalUrl = useMemo(() => {
    const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const start = result.extStartDateObj;
    const end = new Date(start.getTime() + 30 * 60 * 1000);
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `e-Way Bill Extension Window Open (${distanceKm} km ${cargoType.toUpperCase()})`,
      dates: `${stamp(start)}/${stamp(end)}`,
      details: `8-hour Part-B extension window opened. Final expiry: ${result.expiryFormatted}. Extension cutoff: ${result.extensionEndFormatted}.`,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }, [result, distanceKm, cargoType]);

  const summaryText = [
    `GST e-Way Bill Validity Alert (ZAFTYS)`,
    `Type: ${cargoType === "odc" ? "ODC / Multimodal Ship (20 km/day)" : "Normal Road Cargo (200 km/day)"} | Distance: ${distanceKm} km`,
    `Generated: ${generatedDate} at ${generatedTime} IST`,
    `Legal Validity: ${result.validityDays} Days (~${result.totalHoursAvailable} hrs total)`,
    `Expires At: ${result.expiryFormatted}`,
    `8-Hr Extension Window: ${result.extensionStartFormatted} to ${result.extensionEndFormatted}`,
    `Check free: https://zaftys.com${paths.tools.ewayBillValidityCalculator}`,
  ].join("\n");

  const lrHandoffUrl = `${paths.tools.lrBiltyGenerator}?ewayExpiry=${encodeURIComponent(
    result.expiryIsoDate,
  )}`;

  const transitPct = Math.min(
    120,
    (Math.max(0, expectedHours) / Math.max(1, result.totalHoursAvailable)) * 100,
  );
  const extOpenPct = Math.min(
    100,
    Math.max(0, ((result.totalHoursAvailable - 8) / Math.max(1, result.totalHoursAvailable)) * 100),
  );

  const statusTone =
    result.liveStatus === "Expired"
      ? { color: "text-rose-300", icon: AlertTriangle }
      : result.liveStatus === "Extension Window Open"
        ? { color: "text-amber-300", icon: Clock }
        : { color: "text-emerald-300", icon: CheckCircle2 };
  const StatusIcon = statusTone.icon;

  return (
    <ToolPageLayout
      slug="eway-bill-validity-calculator"
      name="e-Way Bill Validity Calculator (Normal & ODC)"
      seoTitle="e-Way Bill Validity Calculator India (200 km & 20 km ODC) | ZAFTYS"
      seoDescription="Calculate exact GST e-Way Bill expiry date, 8-hour extension window & days under CGST Rule 138(10): 200 km/day normal vs 20 km/day ODC."
      h1="GST e-Way Bill Validity Calculator (Normal 200 km vs ODC 20 km)"
      subtitle="Compute exact e-Way Bill validity days, midnight IST expiry timestamp, 8-hour Part-B extension window, and transit-delay risk under CGST Rule 138(10)."
      conversionText="Prevent e-Way Bill expiry penalties with automated trip alerts and e-Way/GSP sync inside ZAFTYS TMS (₹2,999/mo)."
      conversionCtaLabel="Explore ZAFTYS TMS"
      conversionCtaTo={paths.technology.tms}
      guideSections={[
        {
          heading: "CGST Rule 138(10): 200 km/day vs. 20 km/day Explained",
          paragraphs: [
            "Under CGST Rule 138(10), a normal road-transport e-Way Bill is valid for 1 day for up to 200 km, plus 1 additional day for every further 200 km or part thereof. For Over-Dimensional Cargo (ODC as defined under CMVR Rule 93) or multimodal shipments where at least one leg involves transport by ship, validity is 1 day for up to 20 km, plus 1 additional day per further 20 km or part thereof.",
            "Each 'day' expires at 11:59 PM (midnight IST) of the relevant day counted from the midnight immediately following generation. That is why generating an e-Way Bill at 12:10 AM gives almost 24 extra hours compared to generating it at 11:50 PM the previous night. Transporters can extend validity within 8 hours before expiry or within 8 hours after expiry if the vehicle is delayed in transit.",
          ],
        },
        {
          heading: "Worked Example: 650 km Normal vs. 410 km ODC Move",
          paragraphs: [
            "For a 650 km regular FTL dispatch, divide 650 by 200 = 3.25 → rounded up to 4 validity days. If generated on 5 Dec 2026 at 2:00 PM IST, Day 1 begins at midnight of 5–6 Dec and the e-Way Bill expires at 11:59 PM IST on 9 Dec 2026. The 8-hour Part-B extension window opens at 3:59 PM IST on 9 Dec and closes at 7:59 AM IST on 10 Dec.",
            "For a 410 km ODC hydraulic-trailer move, divide 410 by 20 = 20.5 → rounded up to 21 validity days.",
          ],
        },
      ]}
      faqs={[
        {
          question: "When can I extend an expiring e-Way Bill?",
          answer:
            "Under CGST Rule 138(10), the transporter can extend e-Way Bill validity within 8 hours before the expiry time (from 3:59 PM IST on expiry day) or within 8 hours after expiry (until 7:59 AM IST next morning) by updating Part-B with the reason for delay.",
        },
        {
          question: "What is the penalty if a truck is caught with an expired e-Way Bill?",
          answer:
            "Under Section 129 of the CGST Act, moving goods with an expired e-Way Bill can lead to vehicle detention and a penalty of 200% of the tax payable on the goods (or 2% of value for exempted goods), unless cleared as a minor procedural lapse.",
        },
        {
          question: "Does every large truck qualify for 20 km/day ODC validity?",
          answer:
            "No. Only indivisible cargo exceeding CMVR Rule 93 dimensional limits (true ODC) or multimodal shipments with a ship leg qualify for the 20 km/day clock.",
        },
        {
          question: "Does updating Part-B (vehicle change) reset the e-Way Bill validity?",
          answer:
            "No. Updating Part-B for transhipment or truck breakdown only updates the vehicle number, it does not reset or extend the original expiry clock unless you explicitly file a validity extension within the 8-hour window.",
        },
        {
          question: "Why does generation time (11:50 PM vs 12:10 AM) matter so much?",
          answer:
            "Because CGST Rule 138(10) counts Day 1 from the midnight immediately following generation. Generating at 12:05 AM gives you the rest of that full day plus N full validity days, whereas generating at 11:55 PM loses nearly 24 hours.",
        },
      ]}
      relatedLinks={[
        { label: "Guide: Managing the 20 km/Day ODC Rule & 8-Hour Extension Window", to: "/blog/eway-bill-validity-extension-odc-20km-180-day-rule-india", kind: "Guide" },
        { label: "ePOD, FASTag & e-Way Bill Compliance Guide", to: "/blog/epod-fastag-eway-bill-billing-india", kind: "Guide" },
        { label: "MoRTH ODC Guidelines & Permits Guide", to: "/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits", kind: "Guide" },
        { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="hw-well flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5">
            <span className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-300">
              Distance:
            </span>
            {distancePresets.map((km) => (
              <button
                key={km}
                type="button"
                onClick={() => setDistanceKm(km)}
                className={`min-h-[34px] rounded-xl px-2.5 py-1 text-[11px] font-semibold transition-all tabular-nums ${
                  distanceKm === km
                    ? "hw-key-tone-teal text-white"
                    : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {km.toLocaleString("en-IN")} km
              </button>
            ))}
          </div>
          <ToolActionBar
            toolSlug="eway-bill-validity-calculator"
            summaryText={summaryText}
            onDownloadPdf={() =>
              downloadToolSummaryPdf({
                filename: `ZAFTYS-eWay-Validity-${result.expiryIsoDate}.pdf`,
                title: "GST e-Way Bill Validity & Extension Brief",
                subtitle: `CGST Rule 138(10) · ${cargoType === "odc" ? "ODC / Multimodal (20 km/day)" : "Normal Cargo (200 km/day)"}`,
                badge: result.liveStatus,
                sections: [
                  {
                    heading: "Validity & Extension Window",
                    rows: [
                      ["Distance & Pace", `${distanceKm} km @ ${result.kmPerDay} km/day`],
                      ["Generated (IST)", `${generatedDate} ${generatedTime} IST`],
                      ["Legal Validity", `${result.validityDays} Day(s) (~${result.totalHoursAvailable} hours)`],
                      ["Exact Expiry", result.expiryFormatted],
                      ["8-Hr Extension Opens", result.extensionStartFormatted],
                      ["Final Extension Cutoff", result.extensionEndFormatted],
                    ],
                  },
                ],
                notes: [
                  "Extension is permitted only within 8 hours before or 8 hours after expiry on the NIC e-Way Bill portal.",
                  "Moving goods with an expired e-Way Bill attracts Section 129 CGST detention & 200% tax penalty.",
                ],
              })
            }
            pdfLabel="Download Brief PDF"
            onReset={resetAll}
            whatsappLabel="Send Alert on WhatsApp"
          />
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-bold text-slate-100">1. Shipment Distance &amp; Clock</h2>
            <div className="hw-module space-y-4 rounded-2xl p-4 sm:p-5">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Cargo Category (CGST Rule 138(10))
                </label>
                <div className="hw-well grid grid-cols-1 gap-1.5 rounded-2xl p-1.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setCargoType("normal")}
                    className={`min-h-[40px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                      cargoType === "normal"
                        ? "hw-key-tone-teal text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Normal Cargo (200 km/day)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCargoType("odc")}
                    className={`min-h-[40px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                      cargoType === "odc"
                        ? "hw-key-tone-teal text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    ODC / Ship Leg (20 km/day)
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Approximate Pin-to-Pin Distance (km)
                </label>
                <Input
                  type="number"
                  min={1}
                  className="h-11 tabular-nums"
                  value={distanceKm || ""}
                  onChange={(e) => setDistanceKm(Number(e.target.value))}
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-200">Generation Date</label>
                  <Input
                    type="date"
                    className="h-11"
                    value={generatedDate}
                    onChange={(e) => setGeneratedDate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-200">
                    Generation Time (IST)
                  </label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="time"
                      className="h-11"
                      value={generatedTime}
                      onChange={(e) => setGeneratedTime(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={setNowIst}
                      className="hw-key shrink-0 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-bold text-slate-100 hover:text-white"
                    >
                      Now
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-200">
                  Expected Transit + Plant Detention Hours (Stress-Test)
                </label>
                <Input
                  type="number"
                  min={0}
                  className="h-11 tabular-nums"
                  value={expectedHours || ""}
                  onChange={(e) => setExpectedHours(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="hw-well space-y-4 rounded-2xl p-4 sm:p-5 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-slate-100">2. Legal Validity Output</h2>
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${statusTone.color}`}>
                <StatusIcon size={14} />
                {result.kmPerDay} km/day · {result.liveStatus}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="hw-meter-teal rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Total Validity
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-white tabular-nums">
                  {result.validityDays} Days
                </p>
                <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
                  ~{result.totalHoursAvailable} hrs from generation
                </p>
              </div>
              <div className="hw-meter-indigo rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Expires At (IST)
                </p>
                <p className="mt-1 font-heading text-base font-bold text-white tabular-nums">
                  {result.expiryFormatted}
                </p>
                <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
                  {result.hoursRemaining >= 0
                    ? `${result.hoursRemaining.toLocaleString("en-IN")}h remaining`
                    : `${Math.abs(result.hoursRemaining).toLocaleString("en-IN")}h past expiry`}
                </p>
              </div>
            </div>

            {/* Visual Validity Timeline vs Expected Transit */}
            <div className="hw-module rounded-2xl p-4 text-xs space-y-2.5">
              <div className="flex justify-between font-semibold text-slate-200 tabular-nums">
                <span>Transit Stress Test vs Legal Clock</span>
                <span className={result.delayRisk ? "text-rose-300" : "text-emerald-300"}>
                  {expectedHours}h / {result.totalHoursAvailable}h
                </span>
              </div>
              <div className="relative">
                <div className="hw-well h-3.5 w-full overflow-hidden rounded-full p-0.5">
                  <div
                    className={`h-full rounded-full transition-all ${
                      result.delayRisk
                        ? "bg-rose-400/80"
                        : "bg-slate-300/85"
                    }`}
                    style={{ width: `${Math.min(100, transitPct)}%` }}
                  />
                </div>
                <span
                  className="pointer-events-none absolute top-0 h-3.5 w-0.5 -translate-x-1/2 bg-amber-300"
                  style={{ left: `${extOpenPct}%` }}
                  aria-hidden
                />
              </div>
              <div className="relative h-8 text-[11px] text-slate-300 tabular-nums">
                <span className="absolute left-0 top-0 max-w-[34%]">Generated ({generatedTime} IST)</span>
                <span
                  className="absolute top-0 whitespace-nowrap text-amber-200"
                  style={{
                    left: `${extOpenPct}%`,
                    transform: extOpenPct > 72 ? "translateX(-100%)" : "translateX(-50%)",
                  }}
                >
                  −8h Ext. Opens
                </span>
                <span className="absolute right-0 top-0">11:59 PM Expiry</span>
              </div>
            </div>

            <div className="hw-module rounded-2xl p-4 text-xs space-y-2.5 tabular-nums">
              <p className="font-bold uppercase tracking-wider text-slate-300">
                Exact 8-Hour Part-B Extension Window
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="hw-well rounded-xl px-3 py-2">
                  <span className="block text-[11px] text-slate-300">Extension Opens (−8 hrs)</span>
                  <strong className="mt-0.5 block text-slate-100">{result.extensionStartFormatted}</strong>
                </div>
                <div className="hw-well rounded-xl px-3 py-2">
                  <span className="block text-[11px] text-slate-300">Final Cutoff (+8 hrs)</span>
                  <strong className="mt-0.5 block text-slate-100">{result.extensionEndFormatted}</strong>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={googleCalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hw-key inline-flex min-h-[36px] items-center rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-100 hover:text-white"
                >
                  <CalendarPlus size={13} className="mr-1.5 text-teal-300" />
                  Google Calendar
                </a>
                <button
                  type="button"
                  onClick={downloadIcsReminder}
                  className="hw-key inline-flex min-h-[36px] items-center rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-100 hover:text-white"
                >
                  Download .ics
                </button>
              </div>
            </div>

            {result.delayRisk && (
              <div className="hw-meter-amber flex items-start gap-2.5 rounded-2xl p-4 text-xs text-amber-100">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amber-300" />
                <p className="leading-relaxed">
                  <strong className="text-white">Expiry Risk Detected:</strong> Your expected {expectedHours}h transit/detention
                  exceeds the {result.totalHoursAvailable}h e-Way Bill window. Plan a Part-B validity
                  extension before <strong className="text-white">{result.extensionEndFormatted}</strong>.
                </p>
              </div>
            )}

            <Link
              to={lrHandoffUrl}
              className="hw-key flex min-h-[42px] items-center justify-between rounded-xl px-4 py-2 text-xs font-bold text-slate-100 hover:text-white"
            >
              <span>Pre-fill this Expiry Date in LR / Bilty Generator</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
