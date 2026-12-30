import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ExternalLink, Send, ShieldAlert, ShieldCheck } from "lucide-react";
import {
  GlobalToolShell,
  type GlobalUnitSystem,
} from "@/components/tools/GlobalToolShell";
import { ToolActionBar } from "@/components/resources/ToolActionBar";
import { Input } from "@/components/ui/input";
import { downloadToolSummaryPdf } from "@/lib/tools/tool-pdf";
import { saveSharedDispatchLoad } from "@/lib/tools/dispatch-calculators";
import { useToolStorage } from "@/lib/tools/useToolStorage";
import { paths } from "@/lib/site-paths";

type VerificationRegion = "US" | "Canada" | "UK" | "EU" | "India";

type VerificationState = {
  unitSystem: GlobalUnitSystem;
  region: VerificationRegion;
  counterpartyRole: "Carrier" | "Broker";
  legalName: string;
  authorityNumber: string;
  contactEmail: string;
  contactPhone: string;
  remittanceChangedRecently: boolean;
  checkedOfficialAuthority: boolean;
  checkedInsuranceFiling: boolean;
  checkedCallbackOnOfficialNumber: boolean;
  checkedDomainMatchesCompany: boolean;
  checkedRemittanceSafety: boolean;
  reviewerNotes: string;
};

const OFFICIAL_REGISTRIES: Record<
  VerificationRegion,
  {
    name: string;
    url: string;
    secondaryName?: string;
    secondaryUrl?: string;
    guidance: string;
    carrierInsuranceLabel: string;
    brokerInsuranceLabel: string;
  }
> = {
  US: {
    name: "FMCSA SAFER Company Snapshot (Official US DOT)",
    url: "https://safer.fmcsa.dot.gov/CompanySnapshot.aspx",
    secondaryName: "FMCSA Licensing & Insurance (L&I)",
    secondaryUrl: "https://li-public.fmcsa.dot.gov/LIVIEW/pkg_html.prc_limain",
    guidance:
      "Check Operating Status = AUTHORIZED FOR PROPERTY & Out-of-Service = None on SAFER, then verify active BIPD/BMC-91/91X insurance or $75k BMC-84/85 broker bond on FMCSA Licensing & Insurance (linked alongside). Call the phone listed directly on SAFER, not only an email signature.",
    carrierInsuranceLabel: "Active BIPD liability (BMC-91/91X) + Cargo COI verified directly with insurance producer",
    brokerInsuranceLabel: "Active $75,000 BMC-84 surety bond or BMC-85 trust fund + BOC-3 verified on FMCSA L&I",
  },
  Canada: {
    name: "Transport Canada / Provincial Carrier Safety Portal",
    url: "https://tc.canada.ca/en/road-transportation",
    guidance:
      "Verify National Safety Code (NSC) / CVOR / NIR status with the carrier's home province and confirm valid cargo & liability certificates directly with the issuing broker/insurer.",
    carrierInsuranceLabel: "Valid commercial liability & cargo insurance certificate verified with producer",
    brokerInsuranceLabel: "Valid provincial brokerage bond / trust account & credit standing verified",
  },
  UK: {
    name: "GOV.UK Vehicle Operator Licensing Search",
    url: "https://www.vehicle-operator-licensing.service.gov.uk/search/find-lorry-bus-operators/",
    guidance:
      "Verify the Standard International or Standard National Goods Vehicle Operator Licence is Active, check authorized vehicle count, and confirm CMR / Goods-in-Transit insurance.",
    carrierInsuranceLabel: "Valid Goods-in-Transit / CMR & public liability cover verified with insurer",
    brokerInsuranceLabel: "Verified UK company registration (Companies House) & freight forwarder liability cover",
  },
  EU: {
    name: "EU National Haulage Registers & VIES VAT Check",
    url: "https://ec.europa.eu/taxation_customs/vies/",
    guidance:
      "ERRU is an enforcement-only backend network (not publicly searchable). Verify the EU Community Licence with the member state's national road haulage register, validate VAT ID on EU VIES (linked above), and confirm CMR liability cover.",
    carrierInsuranceLabel: "Valid CMR liability & cargo insurance verified (plus VAT ID on EU VIES)",
    brokerInsuranceLabel: "Active EU VAT ID verified on VIES & forwarding liability insurance confirmed",
  },
  India: {
    name: "GST Portal Taxpayer Search (India)",
    url: "https://services.gst.gov.in/services/searchtp",
    secondaryName: "Parivahan Vahan Vehicle Lookup",
    secondaryUrl: "https://vahan.parivahan.gov.in/nrservices/",
    guidance:
      "Verify active 15-digit GSTIN (SAC 996511 GTA status), check vehicle RC, Fitness, National Permit, and Insurance validity on Parivahan Vahan, and verify the driver's Commercial Driving Licence on Sarathi before releasing loading advance.",
    carrierInsuranceLabel: "Active GSTIN + Vehicle RC, National Permit, Fitness & Insurance verified on Parivahan",
    brokerInsuranceLabel: "Active GSTIN (filing regularity), PAN & trade references verified before payment",
  },
};

const INITIAL_STATE: VerificationState = {
  unitSystem: "imperial",
  region: "US",
  counterpartyRole: "Carrier",
  legalName: "",
  authorityNumber: "",
  contactEmail: "",
  contactPhone: "",
  remittanceChangedRecently: false,
  checkedOfficialAuthority: false,
  checkedInsuranceFiling: false,
  checkedCallbackOnOfficialNumber: false,
  checkedDomainMatchesCompany: false,
  checkedRemittanceSafety: false,
  reviewerNotes: "",
};

const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "yahoo.com",
  "ymail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "zoho.com",
  "gmx.com",
  "mail.com",
]);

export default function BrokerCarrierVerification() {
  const [state, setState, clearState] = useToolStorage<VerificationState>(
    "zaftys_global_carrier_verify_v1",
    INITIAL_STATE,
  );
  const [savedNotice, setSavedNotice] = useState("");

  const registry = OFFICIAL_REGISTRIES[state.region] ?? OFFICIAL_REGISTRIES.US;
  const activeInsuranceLabel =
    state.counterpartyRole === "Broker"
      ? registry.brokerInsuranceLabel
      : registry.carrierInsuranceLabel;

  const handleSaveVerifiedParty = () => {
    if (!state.legalName.trim()) {
      setSavedNotice("Enter a Legal Company Name before saving to draft.");
      return;
    }
    saveSharedDispatchLoad(
      state.counterpartyRole === "Broker"
        ? { brokerName: state.legalName.trim() }
        : { carrierName: state.legalName.trim() },
    );
    setSavedNotice(`Saved ${state.counterpartyRole} "${state.legalName.trim()}" to browser draft for Rate Confirmation.`);
  };

  const audit = useMemo(() => {
    const emailDomain = state.contactEmail.includes("@")
      ? state.contactEmail.split("@")[1]?.trim().toLowerCase() ?? ""
      : "";
    const usesFreeWebmail = Boolean(emailDomain && FREE_EMAIL_DOMAINS.has(emailDomain));

    const redFlags: string[] = [];
    if (state.remittanceChangedRecently) {
      redFlags.push("Recent bank / factoring / remittance change flagged, verify by independent callback before releasing payment or load.");
    }
    if (usesFreeWebmail && !state.checkedCallbackOnOfficialNumber) {
      redFlags.push(`Contact uses free webmail (${emailDomain}), double-check identity via the official registry phone number.`);
    }

    const pendingChecks: string[] = [];
    if (!state.legalName.trim() || !state.authorityNumber.trim()) {
      pendingChecks.push("Enter both Legal Company Name and USDOT / MC / GSTIN / Operator Licence #.");
    }
    if (!state.contactEmail.trim() && !state.contactPhone.trim()) {
      pendingChecks.push("Enter at least one contact email or phone number for the audit trail.");
    }
    if (!state.checkedOfficialAuthority) pendingChecks.push("Official registry authority / operating status not yet confirmed.");
    if (!state.checkedInsuranceFiling) pendingChecks.push("Active insurance certificate / bond not yet verified with producer.");
    if (!state.checkedCallbackOnOfficialNumber) pendingChecks.push("Independent callback to official registry phone not completed.");
    if (!state.checkedDomainMatchesCompany) pendingChecks.push("Email domain & physical address consistency not confirmed.");
    if (!state.checkedRemittanceSafety) pendingChecks.push("Remittance / factoring NOA match not confirmed.");

    const status =
      redFlags.length > 0
        ? "Red Flag, Hold Dispatch & Verify"
        : pendingChecks.length === 0
          ? "Manual Review Checklist Complete"
          : "Verification In Progress";

    return { usesFreeWebmail, redFlags, pendingChecks, status };
  }, [state]);

  const summaryText = [
    `ZAFTYS Broker & Carrier Verification Log`,
    `Status: ${audit.status}`,
    `Region: ${state.region} | Role: ${state.counterpartyRole}`,
    `Entity: ${state.legalName || "-"} | Authority/ID: ${state.authorityNumber || "-"}`,
    `Contact: ${state.contactEmail || "-"} | ${state.contactPhone || "-"}`,
    `Official Registry Checked: ${registry.name}`,
    `Red Flags: ${audit.redFlags.length ? audit.redFlags.join(" ; ") : "None flagged"}`,
    `Pending Checks: ${audit.pendingChecks.length ? audit.pendingChecks.join(" ; ") : "All required fields & 5 checks complete"}`,
    `Note: Manual compliance checklist only, ZAFTYS does not issue live authority or credit ratings.`,
  ].join("\n");

  const handleDownloadPdf = async () => {
    await downloadToolSummaryPdf({
      filename: `zaftys-verification-log-${state.authorityNumber || state.legalName || "check"}.pdf`,
      title: "Broker & Carrier Verification Audit Log",
      subtitle: `${state.region} · ${state.counterpartyRole} · Status: ${audit.status}`,
      badge: "ZAFTYS Compliance Checklist",
      timezone: "UTC",
      footerUrl: "zaftys.com/free-tools",
      sections: [
        {
          heading: "Counterparty Details",
          rows: [
            ["Region", state.region],
            ["Role", state.counterpartyRole],
            ["Legal Name", state.legalName || "-"],
            ["USDOT / MC / Operator ID", state.authorityNumber || "-"],
            ["Contact Email", state.contactEmail || "-"],
            ["Contact Phone", state.contactPhone || "-"],
          ],
        },
        {
          heading: "Verification Checklist",
          rows: [
            ["Official Registry", registry.name],
            ["Authority Active Checked", state.checkedOfficialAuthority ? "Yes" : "No"],
            ["Insurance / Bond Verified", state.checkedInsuranceFiling ? "Yes" : "No"],
            ["Callback on Official Phone", state.checkedCallbackOnOfficialNumber ? "Yes" : "No"],
            ["Domain & Address Matched", state.checkedDomainMatchesCompany ? "Yes" : "No"],
            ["Remittance / NOA Verified", state.checkedRemittanceSafety ? "Yes" : "No"],
            ["Recent Remittance Change?", state.remittanceChangedRecently ? "YES (RED FLAG)" : "No"],
            ["Free Webmail Domain?", audit.usesFreeWebmail ? "YES (VERIFY CALLBACK)" : "No"],
          ],
        },
        {
          heading: "Outcome & Reviewer Notes",
          rows: [
            ["Audit Status", audit.status],
            ["Active Red Flags", audit.redFlags.length ? audit.redFlags.join(" | ") : "None"],
            ["Notes", state.reviewerNotes || "-"],
            ["Audit Timestamp (UTC)", new Date().toISOString()],
          ],
        },
      ],
      notes: [
        "Self-directed verification log using official public registries; not a credit rating, insurance binder, or guarantee.",
      ],
    });
  };

  return (
    <GlobalToolShell
      slug="broker-carrier-verification"
      name="Broker & Carrier Verification"
      seoTitle="Broker & Carrier Verification Checklist | ZAFTYS"
      seoDescription="Verify US FMCSA, Canada, UK, and EU carrier authority, insurance, and remittance safety with official registry links and a printable audit log."
      h1="Broker & Carrier Verification Checklist"
      subtitle="Prevent double-brokering and freight fraud with direct links to official US, Canada, UK, and EU registries plus a printable audit log."
      unitSystem={state.unitSystem}
      onUnitSystemChange={(unitSystem) => setState((p) => ({ ...p, unitSystem }))}
      showUnitSystem={false}
      nextStepText="Once the counterparty clears your verification checklist, issue a clean Rate Confirmation PDF."
      nextStepCtaLabel="Open Rate Con Generator"
      nextStepTo={paths.globalToolsMap.rateConfirmationGenerator}
      guideSections={[
        {
          heading: "Why Official Registry Callbacks Beat Automated Trust Scores",
          paragraphs: [
            "Freight identity theft and double-brokering typically spoof an active carrier's MC/USDOT number using a lookalike email domain or burner phone.",
            "This tool does not fabricate a synthetic trust score. Instead, it links you directly to the official government registry for your region and records a timestamped PDF audit trail of the 5 checks dispatchers actually need before releasing a load.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Does this tool pull live FMCSA API data?",
          answer: "No. Rather than showing cached or stale third-party data, it links you directly to official government portals (FMCSA SAFER, Transport Canada, GOV.UK, EU registers) so you inspect the authoritative live record yourself.",
        },
        {
          question: "Why does it flag free webmail domains like Gmail?",
          answer: "Many legitimate small owner-operators use Gmail, so it is not an automatic disqualification, but it means you should always verify identity by calling the phone number listed on the official government registry.",
        },
      ]}
      relatedLinks={[
        { label: "Rate Confirmation Generator (PDF)", to: paths.globalToolsMap.rateConfirmationGenerator, kind: "Tool" },
        { label: "POD & Freight Invoice Packet Checker", to: paths.globalToolsMap.podInvoiceChecklist, kind: "Tool" },
        { label: "Load Comparison & Best Load Picker", to: paths.globalToolsMap.loadComparisonCalculator, kind: "Tool" },
      ]}
    >
      <div className="space-y-6 text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-500/40 bg-sky-950/40 p-4">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wide text-sky-300">
              Official Registry Lookup ({state.region})
            </div>
            <div className="text-sm font-bold text-white">{registry.name}</div>
            <p className="text-xs text-slate-300 max-w-2xl">{registry.guidance}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={registry.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hw-key hw-key-tone-sky inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white"
            >
              Open Official Portal <ExternalLink size={13} />
            </a>
            {registry.secondaryUrl && registry.secondaryName && (
              <a
                href={registry.secondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hw-key inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-100"
              >
                {registry.secondaryName} <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs font-semibold text-slate-200">
            Region
            <select
              className="mt-1 w-full rounded-md px-3 py-2 text-sm"
              value={state.region}
              onChange={(e) => setState((p) => ({ ...p, region: e.target.value as VerificationRegion }))}
            >
              <option value="US">United States (FMCSA)</option>
              <option value="Canada">Canada (NSC / CVOR)</option>
              <option value="UK">United Kingdom (GOV.UK)</option>
              <option value="EU">European Union (VIES &amp; National Registers)</option>
              <option value="India">India (GST Portal &amp; Parivahan Vahan)</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Counterparty Role
            <select
              className="mt-1 w-full rounded-md px-3 py-2 text-sm"
              value={state.counterpartyRole}
              onChange={(e) =>
                setState((p) => ({ ...p, counterpartyRole: e.target.value as "Carrier" | "Broker" }))
              }
            >
              <option value="Carrier">Motor Carrier / Haulier</option>
              <option value="Broker">Freight Broker / 3PL</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Legal Company Name
            <Input
              className="mt-1"
              placeholder="e.g., Horizon Freight LLC"
              value={state.legalName}
              onChange={(e) => setState((p) => ({ ...p, legalName: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            USDOT / MC / Licence #
            <Input
              className="mt-1"
              placeholder="e.g., USDOT 3401928"
              value={state.authorityNumber}
              onChange={(e) => setState((p) => ({ ...p, authorityNumber: e.target.value }))}
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-semibold text-slate-200">
            Contact Email
            <Input
              type="email"
              className="mt-1"
              placeholder="dispatch@company.com"
              value={state.contactEmail}
              onChange={(e) => setState((p) => ({ ...p, contactEmail: e.target.value }))}
            />
          </label>
          <label className="text-xs font-semibold text-slate-200">
            Contact Phone
            <Input
              type="tel"
              className="mt-1"
              placeholder="+1 (555) 010-2000"
              value={state.contactPhone}
              onChange={(e) => setState((p) => ({ ...p, contactPhone: e.target.value }))}
            />
          </label>
        </div>

        <div className="hw-module rounded-xl p-4 space-y-3">
          <h2 className="text-sm font-bold text-white">5-Point Anti-Fraud Verification Checklist</h2>
          <div className="space-y-2.5 text-sm text-slate-200">
            {[
              ["checkedOfficialAuthority", "Active operating authority / licence confirmed directly on official registry"],
              ["checkedInsuranceFiling", activeInsuranceLabel],
              ["checkedCallbackOnOfficialNumber", "Confirmed load/identity by calling the phone number on the official registry"],
              ["checkedDomainMatchesCompany", "Email domain & physical address match established company records"],
              ["checkedRemittanceSafety", "Bank details / factoring Notice of Assignment (NOA) verified with no unverified changes"],
            ].map(([key, label]) => (
              <label key={key} className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-slate-500"
                  checked={Boolean(state[key as keyof VerificationState])}
                  onChange={(e) => setState((p) => ({ ...p, [key]: e.target.checked }))}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-700/70">
            <label className="flex items-start gap-2.5 cursor-pointer text-sm font-semibold text-rose-300">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-rose-400"
                checked={state.remittanceChangedRecently}
                onChange={(e) =>
                  setState((p) => ({ ...p, remittanceChangedRecently: e.target.checked }))
                }
              />
              <span>Flag: Counterparty requested a recent bank account, ACH, or factoring change</span>
            </label>
          </div>
        </div>

        <label className="block text-xs font-semibold text-slate-200">
          Reviewer Audit Notes (saved in PDF log)
          <Input
            className="mt-1"
            placeholder="e.g., Spoke with Jane Doe at SAFER phone; COI received from ABC Insurance"
            value={state.reviewerNotes}
            onChange={(e) => setState((p) => ({ ...p, reviewerNotes: e.target.value }))}
          />
        </label>

        <div
          className={`rounded-xl border p-4 space-y-2 ${
            audit.redFlags.length > 0
              ? "border-rose-500/45 bg-rose-950/45 text-rose-200"
              : audit.pendingChecks.length === 0
                ? "border-emerald-500/45 bg-emerald-950/45 text-emerald-200"
                : "border-amber-500/45 bg-amber-950/45 text-amber-200"
          }`}
        >
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            {audit.redFlags.length > 0 ? (
              <ShieldAlert size={17} className="text-rose-400" />
            ) : audit.pendingChecks.length === 0 ? (
              <ShieldCheck size={17} className="text-emerald-400" />
            ) : (
              <AlertTriangle size={17} className="text-amber-400" />
            )}
            {audit.status}
          </div>
          {audit.redFlags.length > 0 ? (
            <ul className="list-disc pl-5 text-xs space-y-1">
              {audit.redFlags.map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
          ) : null}
          {audit.pendingChecks.length > 0 ? (
            <ul className="list-disc pl-5 text-xs space-y-1">
              {audit.pendingChecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : audit.redFlags.length === 0 ? (
            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-200">
              <CheckCircle2 size={14} className="text-emerald-400" />
              All 5 manual checks ticked with no red flags. Export the PDF log for your dispatch file.
            </div>
          ) : null}
        </div>

        {savedNotice ? (
          <div className="rounded-lg border border-sky-500/40 bg-sky-950/60 px-3.5 py-2 text-xs font-medium text-sky-200">
            {savedNotice}
          </div>
        ) : null}

        <ToolActionBar
          toolSlug="broker-carrier-verification"
          summaryText={summaryText}
          onDownloadPdf={handleDownloadPdf}
          onReset={clearState}
          pdfLabel="Download Verification Log PDF"
          extraActions={
            <button
              type="button"
              onClick={handleSaveVerifiedParty}
              className="hw-key hw-key-tone-emerald inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-white"
            >
              <Send size={13} /> Save Verified Party
            </button>
          }
        />
      </div>
    </GlobalToolShell>
  );
}
