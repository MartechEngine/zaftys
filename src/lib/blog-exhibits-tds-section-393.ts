/** Deep-research exhibits: TDS on Freight & Transporters (FY 2026-27): Sec 194C -> Sec 393.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const tdsSec393Kpis: readonly BlogKpi[] = [
  {
    value: "Sec 393",
    label: "Replaces Sec 194C (1 Apr 2026)",
    detail:
      "Income-tax Act, 2025: transport contractor TDS moved to Section 393(1), Table Sl. No. 6(i).",
  },
  {
    value: "1% / 2%",
    label: "Codes 1023 & 1024",
    detail:
      "1% for Individual/HUF (Payment Code 1023); 2% for Company, Firm, LLP, or AOP (Payment Code 1024).",
  },
  {
    value: "₹30k / ₹1L",
    label: "Deduction thresholds",
    detail:
      "TDS triggers if a single payment exceeds ₹30,000 OR aggregate FY payments exceed ₹1,00,000.",
  },
  {
    value: "Sec 393(4)",
    label: "10-truck nil-TDS exemption",
    detail:
      "Table Sl. No. 8: Nil TDS if transporter owns <=10 goods carriages and submits PAN + written declaration.",
  },
  {
    value: "20%",
    label: "No-PAN penalty (Sec 397(2))",
    detail:
      "Replaces Sec 206AA: missing or invalid PAN triggers mandatory 20% TDS deduction.",
  },
  {
    value: "Form 140",
    label: "Replaces Form 26Q",
    detail:
      "Rule 219, Income-tax Rules, 2026: quarterly non-salary TDS return due Jul 31, Oct 31, Jan 31 & May 31.",
  },
] as const;

export const tdsSec393Takeaways = [
  "Effective 1 April 2026, Section 194C is renumbered to Section 393(1) Table Sl. No. 6(i) under the Income-tax Act, 2025, and quarterly Form 26Q transitions to Form 140 (Rule 219).",
  "The <=10 goods carriages nil-TDS relief (formerly Sec 194C(6)) now sits under Section 393(4), Table Sl. No. 8 and requires both a valid PAN and a signed written declaration.",
  "Only owned goods carriages count toward the 10-truck limit; market-hired or attached trucks do not disqualify an eligible small fleet owner.",
  "When GST is stated separately on the freight invoice (5% or 18% FCM), Section 393 TDS applies strictly on base freight excluding GST.",
  "Without a valid PAN, Section 397(2) enforces a flat 20% TDS deduction even if the transporter claims to own fewer than 10 trucks.",
] as const;

export const tdsSec393References = [
  "[Income Tax Department of India - Income-tax Act, 2025 & Rules, 2026](https://incometaxindia.gov.in/): Section 393(1) Table Sl. No. 6(i), Section 393(4) Table Sl. No. 8, Section 397(2), and Rule 219 (Form 140).",
  "[TRACES - TDS Reconciliation Analysis and Correction Enabling System](https://www.tdscpc.gov.in/): Payment Codes 1023 (1% Ind/HUF) and 1024 (2% Company/Firm/LLP) and quarterly Form 140 compliance.",
  "[CBDT Circular No. 23/2017](https://incometaxindia.gov.in/): clarification that TDS is not deductible on the GST component when GST is indicated separately on the invoice.",
  "[ZAFTYS GTA GST 2026 Guide](/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide) and [ZAFTYS Lorry Receipt (LR/Bilty) Format Guide](/blog/lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3).",
] as const;

export const tdsSec393Exhibits: Record<string, readonly BlogExhibit[]> = {
  "1961 Act vs 2025 Act crosswalk: every section and form number that changed": [
    {
      kind: "table",
      variant: "compare",
      caption: "FY 2026-27 Statutory Crosswalk: Income-tax Act, 1961 vs Income-tax Act, 2025",
      source: "Income-tax Act, 2025 & Income-tax Rules, 2026 (effective 1 April 2026).",
      headers: ["Provision / Return", "Old Reference (1961 Act)", "New Reference (2025 Act, FY 2026-27)"],
      rows: [
        ["Contractor / Freight TDS", "Section 194C", "Section 393(1), Table Sl. No. 6(i)"],
        ["10-Truck Nil-TDS Exemption", "Section 194C(6)", "Section 393(4), Table Sl. No. 8"],
        ["20% No-PAN Higher TDS", "Section 206AA", "Section 397(2)"],
        ["Quarterly Resident TDS Return", "Form 26Q", "Form 140 (Rule 219)"],
        ["Payment Codes (Ind/HUF vs Co)", "194C (1% / 2%)", "Code 1023 (1%) / Code 1024 (2%)"],
      ],
    },
  ],
  "TDS rates, ₹30,000 / ₹1,00,000 thresholds, and GST exclusion math": [
    {
      kind: "bars",
      caption: "TDS deducted on a ₹1,00,000 base freight bill (+ 18% GST = ₹1,18,000) across 4 vendor profiles",
      source: "Worked arithmetic under Section 393(1), Section 393(4), Section 397(2), and CBDT Circular 23/2017 (GST excluded from TDS base).",
      unit: "₹",
      items: [
        { label: "<=10 Trucks + Valid PAN + Declaration", value: 0 },
        { label: "Individual / HUF (>10 Trucks, Code 1023 @ 1%)", value: 1000 },
        { label: "Company / Firm / LLP (>10 Trucks, Code 1024 @ 2%)", value: 2000 },
        { label: "Missing / Invalid PAN (Sec 397(2) @ 20%)", value: 20000 },
      ],
    },
  ],
  "The 10-truck nil-TDS exemption: owned vs hired/attached vehicles": [
    {
      kind: "table",
      caption: "Who qualifies for Nil-TDS under Section 393(4), Table Sl. No. 8",
      source: "Income-tax Act, 2025 Section 393(4) Table Sl. No. 8 compliance matrix.",
      headers: ["Transporter Profile", "Owned Trucks", "Hired / Attached Trucks", "TDS Applicable"],
      rows: [
        ["Small fleet owner (Ind/HUF/Firm/Co) with PAN + Declaration", "1 to 10", "0 or any number", "Nil (0%)"],
        ["Fleet owner crossing 11th owned truck mid-year", "11+", "Any", "1% (1023) or 2% (1024) from date of 11th truck"],
        ["Pure freight broker (0 owned trucks) with PAN + Declaration", "0", "Market trucks", "Nil if valid Sec 393(4) declaration; verify sub-hire TDS"],
        ["Any transporter without valid PAN or without declaration", "Any", "Any", "20% (no PAN) or 1%/2% (no declaration)"],
      ],
    },
  ],
  "Copyable FY 2026-27 Transporter Nil-TDS Declaration Format (Section 393(4))": [
    {
      kind: "callout",
      caption: "FY 2026-27 Declaration Format under Section 393(4), Table Sl. No. 8 of the Income-tax Act, 2025",
      source: "Standard industry declaration template; verify specific notarization or stamp-paper preference with your CA/auditor.",
      items: [
        {
          title: "DECLARATION FOR NON-DEDUCTION OF TDS (FY 2026-27) - SECTION 393(4)",
          body: "To: [Payer Company Name & GSTIN]\n\nSubject: Declaration under Section 393(4), Table Sl. No. 8 of the Income-tax Act, 2025 for FY 2026-27\n\nI, [Proprietor / Partner / Director Name], on behalf of [Transporter / Firm Name], PAN: [10-Digit PAN], hereby declare that we are engaged in the business of plying, hiring, or leasing goods carriages and do not own more than 10 (ten) goods carriages at any time during Financial Year 2026-27 (owned RC numbers attached: [List RC Numbers]).\n\nI undertake to notify you immediately in writing if our owned fleet exceeds 10 goods carriages at any point during FY 2026-27.\n\nAuthorized Signatory\nName & Designation:\nDate & Stamp:",
          copyLabel: "Copy FY 2026-27 Declaration Template",
          copyText: "To: [Payer Company Name & GSTIN]\n\nSubject: Declaration under Section 393(4), Table Sl. No. 8 of the Income-tax Act, 2025 for FY 2026-27\n\nI, [Proprietor / Partner / Director Name], on behalf of [Transporter / Firm Name], PAN: [10-Digit PAN], hereby declare that we are engaged in the business of plying, hiring, or leasing goods carriages and do not own more than 10 (ten) goods carriages at any time during Financial Year 2026-27 (owned RC numbers attached: [List RC Numbers]).\n\nI undertake to notify you immediately in writing if our owned fleet exceeds 10 goods carriages at any point during FY 2026-27.\n\nAuthorized Signatory\nName & Designation:\nDate & Stamp:",
          tone: "navy",
        },
      ],
    },
  ],
  "Form 140 quarterly reporting & due dates (replacing Form 26Q)": [
    {
      kind: "table",
      caption: "FY 2026-27 Form 140 quarterly filing calendar (Rule 219, Income-tax Rules, 2026)",
      source: "Income Tax Department of India Form 140 schedule.",
      headers: ["Quarter", "Period Covered", "Form 140 Filing Due Date", "Key Reconciliation Check"],
      rows: [
        ["Q1", "1 April - 30 June 2026", "31 July 2026", "Verify Code 1023 / 1024 vs Nil-TDS PAN list"],
        ["Q2", "1 July - 30 September 2026", "31 October 2026", "Check mid-year 11th truck breaches"],
        ["Q3", "1 October - 31 December 2026", "31 January 2027", "Reconcile GST exclusion on FCM bills"],
        ["Q4", "1 January - 31 March 2027", "31 May 2027", "Match total freight ledger vs Form 140 & 26AS/AIS"],
      ],
    },
  ],
  "Eight-step accounts & dispatch TDS compliance checklist": [
    {
      kind: "steps",
      caption: "8-step freight TDS workflow for shippers, 3PLs, and transport agencies",
      source: "ZAFTYS Accounts & Compliance SOP.",
      items: [
        {
          title: "Collect PAN + FY 2026-27 Sec 393(4) declaration at onboarding",
          body: "Block vendor payouts until valid PAN and signed <=10 truck declaration are uploaded.",
        },
        {
          title: "Verify PAN status before first credit",
          body: "Avoid mandatory 20% deduction under Section 397(2) on unverified market truckers.",
        },
        {
          title: "Separate base freight from 5% / 18% GST",
          body: "Calculate base freight in /free-tools/freight-rate-calculator and exclude separately stated GST from TDS.",
        },
        {
          title: "Tag vendor as Code 1023 (1%) or Code 1024 (2%)",
          body: "Check 4th character of PAN ('P'/'H' for 1% vs 'C'/'F' for 2%) inside ZAFTYS TMS.",
        },
        {
          title: "Monitor ₹30,000 single & ₹1,00,000 annual thresholds",
          body: "Remember that crossing ₹1,00,000 aggregate triggers TDS on the full annual sum if no declaration is held.",
        },
        {
          title: "Track owned vs attached vehicles on TranZfort",
          body: "Source KYC-verified direct owners on TranZfort to simplify declaration collection.",
        },
        {
          title: "Capture LR & PAN details cleanly at dispatch",
          body: "Generate compliant consignment notes in /free-tools/lr-bilty-generator or TMS Print Studio.",
        },
        {
          title: "Export quarterly summary for Form 140 filing",
          body: "Reconcile challans and nil-TDS exemptions before Jul 31, Oct 31, Jan 31, and May 31.",
        },
      ],
    },
  ],
};
