import { useState } from "react";
import { ToolPageLayout } from "@/components/resources/ToolPageLayout";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { calculateAxleGvw, morthAxleConfigs } from "@/lib/tools/calculators";
import { paths } from "@/lib/site-paths";

export default function AxleLoadGvwCalculator() {
  const [configId, setConfigId] = useState("10w-3a");
  const [pneumatic, setPneumatic] = useState(false);
  const [tareMt, setTareMt] = useState(9.5);
  const [cargoMt, setCargoMt] = useState(19.5);

  const handleConfigChange = (id: string) => {
    setConfigId(id);
    const found = morthAxleConfigs.find((c) => c.id === id);
    if (found) setTareMt(found.typicalTareMt);
  };

  const result = calculateAxleGvw({
    configId,
    pneumaticSuspension: pneumatic,
    tareMt,
    cargoMt,
  });

  const badgeVariant =
    result.status === "Legal"
      ? "default"
      : result.status.startsWith("Within")
        ? "secondary"
        : "destructive";

  return (
    <ToolPageLayout
      slug="axle-load-gvw-calculator"
      name="India Axle Load & GVW Calculator"
      seoTitle="India Truck Axle Load & GVW Calculator (MoRTH Rules 2026) | ZAFTYS"
      seoDescription="Check legal MoRTH GVW limits, net payload after tare, 5% tolerance & Section 194 overload fine risk for 6W to 18W rigid trucks and multi-axle trailers."
      h1="India Truck Axle Load & GVW Limit Calculator (MoRTH)"
      subtitle="Verify legal MoRTH Gross Vehicle Weight (GVW) caps, net payable payload after tare weight, 5% tolerance risk, and Section 194 Motor Vehicles Act overload fine exposure for 6-wheeler to 18-wheeler rigid trucks and multi-axle trailers."
      conversionText="Track RC fitness, national permits, weighbridge slips, and compliance expiry alerts automatically inside ZAFTYS TMS (₹2,999/mo)."
      conversionCtaLabel="Explore ZAFTYS TMS"
      conversionCtaTo={paths.technology.tms}
      guideSections={[
        {
          heading: "How MoRTH Axle Load & GVW Caps Work in India",
          paragraphs: [
            "Under MoRTH notification S.O. 3467(E), Indian commercial trucks are governed by both total Gross Vehicle Weight (GVW) and per-axle load limits. Common rigid-truck ceilings are 18.5 MT (6-wheeler), 28 MT (10-wheeler / 3-axle Taurus), 35 MT (12-wheeler), 42 MT (14-wheeler), 47.5 MT (16-wheeler), and 49 MT (18-wheeler / 6-axle rigid). Multi-axle tractor-trailers reach up to 55 MT GVW on 6-axle combinations.",
            "Remember that Net Legal Payload is always Legal GVW minus actual Unladen (Tare) Weight—and the RC book GVW and individual axle-group caps supersede general tables. Even if total gross weight passes the weighbridge, uneven loading (such as a single heavy steel coil placed too far forward or aft) can still violate axle-wise norms.",
          ],
        },
        {
          heading: "Section 194(1A) Overload Penalty Formula (Worked Example)",
          paragraphs: [
            "Under Section 194(1A) of the amended Motor Vehicles Act, driving an overloaded goods vehicle attracts a minimum statutory fine of ₹20,000 plus ₹2,000 for every excess tonne (or part thereof), along with mandatory offloading of excess cargo at the owner's cost.",
            "Example: A 10-wheeler Taurus (28.0 MT GVW) with 9.5 MT tare weight has 18.5 MT net legal payload. Loading 21.0 MT of cargo brings gross weight to 30.5 MT (2.5 MT excess), exposing the transporter to ₹20,000 + (3 × ₹2,000) = ₹26,000 in statutory fines plus detention and offloading risk.",
          ],
        },
      ]}
      faqs={[
        {
          question: "What is the maximum GVW for rigid trucks in India?",
          answer:
            "Under MoRTH S.O. 3467(E), the maximum GVW for a 6-axle (18-wheeler) rigid truck is 49 tonnes (and up to 55 tonnes for a 6-axle tractor-trailer combination), subject to the individual vehicle's RC book endorsement.",
        },
        {
          question: "How much can a 10-wheeler, 12-wheeler, and 14-wheeler truck legally carry?",
          answer:
            "After subtracting typical tare weight, a 10-wheeler (28T GVW) carries ~18–19 MT, a 12-wheeler (35T GVW) carries ~23–24 MT, and a 14-wheeler (42T GVW) carries ~28–29 MT.",
        },
        {
          question: "Does the 5% tolerance mean overloading by 5% is legal?",
          answer:
            "No. The 5% weighbridge tolerance is strictly for weighing-scale calibration variance—not a license to load 5% extra cargo. Enforcement squads and plant gates can still reject or penalize vehicles exceeding RC GVW.",
        },
      ]}
      relatedLinks={[
        { label: "India Axle Load Norms & GVW Deep Guide", to: "/blog/india-axle-load-gvw-limits-heavy-freight", kind: "Guide" },
        { label: "Steel Coil Flatbed Transport Guide", to: "/blog/steel-coil-transport-basics", kind: "Guide" },
        { label: "32ft Container Load & CFT Calculator", to: paths.tools.container32ftCalculator, kind: "Tool" },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-heading text-lg font-bold text-navy">1. Vehicle & Load Inputs</h2>
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-navy">Axle / Wheeler Configuration</label>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={configId}
                onChange={(e) => handleConfigChange(e.target.value)}
              >
                {morthAxleConfigs.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label} — {c.gvwMt} MT GVW
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Unladen / Tare Weight (MT)</label>
                <Input type="number" step="0.5" min={1} value={tareMt} onChange={(e) => setTareMt(Number(e.target.value))} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">Planned Cargo Weight (MT)</label>
                <Input type="number" step="0.5" min={0} value={cargoMt} onChange={(e) => setCargoMt(Number(e.target.value))} />
              </div>
            </div>
            <label className="flex items-center gap-2.5 rounded-lg border border-border bg-slate-50 p-3 text-xs font-medium text-navy">
              <input
                type="checkbox"
                checked={pneumatic}
                onChange={(e) => setPneumatic(e.target.checked)}
                className="h-4 w-4 rounded border-navy/30"
              />
              Factory-fitted Pneumatic Suspension (+1 MT allowance where endorsed on RC)
            </label>
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-navy/15 bg-slate-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-navy">2. Compliance Verdict</h2>
            <Badge variant={badgeVariant}>{result.status}</Badge>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-white p-3.5 shadow-sm">
              <p className="text-[11px] font-medium text-muted-foreground">Legal MoRTH GVW Cap</p>
              <p className="mt-1 font-heading text-xl font-bold text-navy">{result.legalGvwMt.toFixed(1)} MT</p>
              <p className="text-xs text-muted-foreground">Net legal payload: {result.netLegalPayloadMt.toFixed(1)} MT</p>
            </div>
            <div className="rounded-lg bg-white p-3.5 shadow-sm">
              <p className="text-[11px] font-medium text-muted-foreground">Gross Loaded Weight</p>
              <p className="mt-1 font-heading text-xl font-bold text-navy">{result.grossLoadedMt.toFixed(1)} MT</p>
              <p className="text-xs text-muted-foreground">
                Excess: {result.excessMt > 0 ? `${result.excessMt.toFixed(2)} MT` : "0 MT (Safe)"}
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-white p-4 shadow-sm text-sm">
            <div className="flex justify-between border-b pb-2">
              <span className="text-muted-foreground">5% Weighbridge Tolerance Cap</span>
              <strong className="text-navy">{result.toleranceCapMt.toFixed(2)} MT</strong>
            </div>
            <div className="mt-2 flex justify-between">
              <span className="text-muted-foreground">Indicative Sec 194(1A) Fine Exposure</span>
              <strong className={result.sec194FineInr > 0 ? "text-red-600" : "text-emerald-700"}>
                {result.sec194FineInr > 0 ? `₹${result.sec194FineInr.toLocaleString("en-IN")} + offloading` : "₹0 (Compliant)"}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}
