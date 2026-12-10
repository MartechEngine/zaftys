/** Deep-research post sections & FAQs: TDS on Freight & Transporters (FY 2026-27): Sec 194C -> Sec 393. */
import { tdsSec393Exhibits } from "@/lib/blog-exhibits-tds-section-393";
import type { BlogFaq, BlogSection } from "@/lib/blog-data";

export const tdsSec393Faqs: readonly BlogFaq[] = [
  {
    question: "What replaced Section 194C for TDS on transporters from 1 April 2026?",
    answer:
      "Under the Income-tax Act, 2025 (effective 1 April 2026), Section 194C moved to Section 393(1), Table Sl. No. 6(i), with Payment Code 1023 (1% for Individual/HUF) and Payment Code 1024 (2% for Company/Firm/LLP).",
  },
  {
    question: "Which section covers the 10-truck nil-TDS exemption in FY 2026-27?",
    answer:
      "The <=10 goods carriages exemption (formerly Section 194C(6)) now sits under Section 393(4), Table Sl. No. 8 of the Income-tax Act, 2025. It requires both a valid PAN and a signed written declaration confirming <=10 owned goods carriages.",
  },
  {
    question: "Do hired or attached market trucks count toward the 10-truck limit?",
    answer:
      "No. The Section 393(4) cap counts only goods carriages owned by the transporter at any time during the financial year. Hired or attached trucks do not disqualify an eligible small fleet owner.",
  },
  {
    question: "What replaced Form 26Q for reporting transporter TDS in FY 2026-27?",
    answer:
      "Form 140 (governed by Rule 219 of the Income-tax Rules, 2026) replaced Form 26Q for quarterly reporting of non-salary resident TDS, due on July 31, October 31, January 31, and May 31.",
  },
  {
    question: "Does TDS apply on the GST amount in a freight bill?",
    answer:
      "No. When GST (such as 5% or 18% Forward Charge) is indicated separately on the GTA invoice, Section 393 TDS applies strictly on the base freight amount excluding GST.",
  },
  {
    question: "What happens if a transporter does not provide a valid PAN?",
    answer:
      "Under Section 397(2) of the Income-tax Act, 2025 (replacing Section 206AA), failure to furnish a valid PAN triggers mandatory 20% TDS deduction, voiding any 10-truck exemption claim.",
  },
];

export const tdsSec393Sections: readonly BlogSection[] = [
  {
    heading: "Why FY 2026-27 breaks old 194C & Form 26Q templates",
    paragraphs: [
      "Every April, Indian factory accounts teams and transport agencies collect thousands of '194C(6) 10-truck declarations' from fleet owners and brokers. From **1 April 2026**, those legacy templates cite repealed section numbers.",
      "Under the **Income-tax Act, 2025** and **Income-tax Rules, 2026**, Section 194C moved to **Section 393**, the 10-truck nil-TDS exemption moved to **Section 393(4) Table Sl. No. 8**, the 20% no-PAN penalty moved to **Section 397(2)**, and quarterly Form 26Q became **Form 140**.",
      "This guide gives accounts and dispatch teams the exact FY 2026-27 statutory crosswalk, GST-exclusion arithmetic, and a copy-pasteable Section 393(4) declaration template.",
    ],
  },
  {
    heading: "1961 Act vs 2025 Act crosswalk: every section and form number that changed",
    paragraphs: [
      "While the underlying tax rates (1% and 2%) and thresholds (₹30,000 single / ₹1,00,000 annual) remain familiar, ERP vouchers, vendor onboarding forms, and TRACES payment codes (`1023` and `1024`) must reflect the 2025 Act structure.",
    ],
    exhibits: tdsSec393Exhibits["1961 Act vs 2025 Act crosswalk: every section and form number that changed"],
  },
  {
    heading: "TDS rates, ₹30,000 / ₹1,00,000 thresholds, and GST exclusion math",
    paragraphs: [
      "Under Section 393(1), TDS triggers whenever a single freight payment exceeds **₹30,000** or aggregate payments to the transporter exceed **₹1,00,000** in FY 2026-27. Individual and HUF transporters attract **1% (Code 1023)**, while Companies, Partnership Firms, and LLPs attract **2% (Code 1024)**.",
      "Under CBDT Circular No. 23/2017 principles, whenever GST is shown separately on the GTA invoice (for instance, ₹1,00,000 base freight + 18% FCM GST = ₹1,18,000), TDS is calculated strictly on the **₹1,00,000 base freight** (₹2,000 at 2%), not on ₹1,18,000. For 5% RCM vs 18% FCM invoicing rules, see our [GTA GST 2026 Guide](/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide) and benchmark base freight in our [Truck Freight Rate & PTKM Calculator](/free-tools/freight-rate-calculator).",
    ],
    exhibits: tdsSec393Exhibits["TDS rates, ₹30,000 / ₹1,00,000 thresholds, and GST exclusion math"],
  },
  {
    heading: "The 10-truck nil-TDS exemption: owned vs hired/attached vehicles",
    paragraphs: [
      "Section 393(4), Table Sl. No. 8 grants full Nil-TDS relief to any transporter (individual, firm, or company) who owns **not more than 10 goods carriages** at any time during the financial year and furnishes both a valid **PAN** and a **written declaration**.",
      "Crucially, the 10-vehicle cap applies to **owned** trucks only. Attached or market-hired trucks do not count toward the limit. However, if the transporter acquires an 11th owned truck mid-year, TDS applies from that date onward. Without a valid PAN, Section 397(2) triggers a 20% deduction - one reason fleets source KYC-verified owners on [TranZfort](/network/tranzfort).",
    ],
    exhibits: tdsSec393Exhibits["The 10-truck nil-TDS exemption: owned vs hired/attached vehicles"],
  },
  {
    heading: "Copyable FY 2026-27 Transporter Nil-TDS Declaration Format (Section 393(4))",
    paragraphs: [
      "Update your vendor onboarding packet with the declaration text below. Many corporate shippers execute this on company letterhead (or notarized stamp paper per internal audit policy) alongside copies of the transporter's PAN card and owned RC list.",
    ],
    exhibits: tdsSec393Exhibits["Copyable FY 2026-27 Transporter Nil-TDS Declaration Format (Section 393(4))"],
  },
  {
    heading: "Form 140 quarterly reporting & due dates (replacing Form 26Q)",
    paragraphs: [
      "Under **Rule 219 of the Income-tax Rules, 2026**, quarterly resident non-salary TDS statements move from Form 26Q to **Form 140** on [TRACES](https://www.tdscpc.gov.in/). Keep Nil-TDS declarations indexed by PAN so your CA reconciles Code 1023/1024 deductions cleanly every quarter.",
    ],
    exhibits: tdsSec393Exhibits["Form 140 quarterly reporting & due dates (replacing Form 26Q)"],
  },
  {
    heading: "Eight-step accounts & dispatch TDS compliance checklist",
    paragraphs: [
      "Automating PAN checks, 10-truck declaration expiry, and GST-excluded TDS calculation prevents year-end disallowances. Store vendor PANs and declarations directly inside [ZAFTYS TMS](/zaftys-tms) ([/pricing](/pricing) - free for 1 user + unlimited local AI, or ₹2,999/mo Team) and capture compliant LR details at gate-out using our [Online LR / Bilty PDF Maker](/free-tools/lr-bilty-generator).",
    ],
    exhibits: tdsSec393Exhibits["Eight-step accounts & dispatch TDS compliance checklist"],
  },
];
