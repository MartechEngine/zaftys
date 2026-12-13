/** Deep-research exhibits: Dual-Ledger Transport Accounting (Party Bill vs Truck Hire Challan).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const dualLedgerKpis: readonly BlogKpi[] = [
  {
    value: "2 Ledgers",
    label: "Per trip in India",
    detail:
      "Every transport trip creates (1) Party Freight Receivable and (2) Attached Truck-Owner Hire Payable.",
  },
  {
    value: "50+ trips/mo",
    label: "Excel & Tally breaking point",
    detail:
      "Manual spreadsheets and flat accounting apps lose track of advances, diesel slips, and POD-gated balances past 50 trips/month.",
  },
  {
    value: "70%-80%",
    label: "Day-1 hire advance cash-out",
    detail:
      "Transporters pay most of the truck hire upfront while waiting 30-60 days for corporate TBB party settlement.",
  },
  {
    value: "10%-20%",
    label: "POD-gated balance hold",
    detail:
      "Locking final truck hire balance behind clean POD upload prevents shortage write-offs and missed detention recovery.",
  },
  {
    value: "$0 · $79/mo",
    label: "ZAFTYS TMS dual-ledger cost",
    detail:
      "Free $0 Solo forever or $79/mo Domestic Team (5 seats) with LR, Hire Challan, POD lock, and Tally Connector.",
  },
  {
    value: "0%",
    label: "Per-LR / per-trip fee",
    detail:
      "No transaction surcharges whether you run 50 or 2,000 trips per month.",
  },
] as const;

export const dualLedgerTakeaways = [
  "Unlike trading businesses, every Indian transport trip generates two linked accounts: Consignor/Party Receivable (LR -> Freight Bill) and Attached Truck Hire Payable (Hire Challan -> Advance -> Diesel Slip -> POD Balance).",
  "Tally and Zoho Books are built for statutory GST/ITR ledgers, not trip-linked advance tracking, petrol-pump diesel slips, or POD-gated vendor holds.",
  "Releasing the final 10%-20% truck balance before receiving a clean signed POD is the #1 cause of unrecovered shortage debits and unbilled plant detention.",
  "Separating operational trip sub-ledgers in ZAFTYS TMS while syncing clean, reconciled vouchers into Tally gives both dispatchers and CAs what they need.",
] as const;

export const dualLedgerReferences = [
  "[CBIC CGST Rules, 2017 - Rule 54(3) GTA Invoicing & RCM/FCM](https://cbic-gst.gov.in/): consignment note and freight billing compliance.",
  "[Income Tax Department of India - Section 393 TDS on Transport Hire](https://incometaxindia.gov.in/): 1%/2% TDS vs 10-truck nil-TDS declaration on attached truck payouts.",
  "[Institute of Chartered Accountants of India (ICAI)](https://www.icai.org/): revenue recognition, freight receivable, and vendor payable reconciliation standards.",
  "[ZAFTYS Industrial TMS Control Stack](/blog/industrial-tms-control-stack-india) and [ZAFTYS Lorry Receipt (LR/Bilty) Guide](/blog/lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3).",
] as const;

export const dualLedgerExhibits: Record<string, readonly BlogExhibit[]> = {
  "Anatomy of a single trip's two linked ledgers": [
    {
      kind: "table",
      variant: "compare",
      caption: "Worked dual-ledger example: one ₹65,000 trip split across Party Receivable vs Truck Hire Payable",
      source: "Illustrative transport agency trip ledger (gross margin ₹7,000 before office overhead).",
      headers: ["Line Item", "Ledger A: Party Freight Bill", "Ledger B: Truck Hire Challan"],
      rows: [
        ["Counterparty", "Manufacturing Consignor (TBB)", "Attached Truck Owner (PAN + Sec 393(4) Decl.)"],
        ["Base Freight / Hire", "₹65,000 receivable", "₹58,000 truck hire payable"],
        ["Detention / Halting", "+₹3,000 (2 days plant delay)", "+₹2,000 passed to truck owner"],
        ["Advances & Diesel Slip", "₹0 (TBB 30-day credit)", "-₹42,000 UPI advance + -₹8,000 pump slip"],
        ["Tax / TDS Line", "5% RCM (party pays GST) or 18% FCM", "Nil TDS (valid 10-truck declaration)"],
        ["Net Settlement", "₹68,000 billed on signed POD", "₹10,000 final balance locked until POD"],
      ],
    },
  ],
  "Why Excel & generic accounting apps break at 50+ trips/month": [
    {
      kind: "donut",
      caption: "Illustrative 100-trip agency leakage breakdown when tracking advances in Excel/Tally alone",
      source: "Illustrative operational model (100 hypothetical leakage incidents, summing to 100%).",
      slices: [
        { label: "Unbilled party detention / halting", value: 34, color: zaftysViz.amber },
        { label: "Balance paid before clean POD", value: 28, color: zaftysViz.navy },
        { label: "Unlinked diesel slips & cash advances", value: 24, color: zaftysViz.teal },
        { label: "Duplicate broker/driver payouts", value: 14, color: zaftysViz.slate },
      ],
    },
  ],
  "POD-gated balance settlement & petrol-pump diesel slip control": [
    {
      kind: "flow",
      caption: "Clean 4-gate trip settlement flow in ZAFTYS TMS",
      source: "ZAFTYS TMS dual-ledger workflow.",
      items: [
        {
          title: "1. Gate-Out: LR + Hire Challan linked",
          body: "LR serial number and Truck Hire Challan share one Trip ID so Ledger A and Ledger B never drift.",
        },
        {
          title: "2. In-Transit: Advances & Diesel Slips tagged",
          body: "Every driver UPI transfer and fuel-pump slip is logged directly against the Trip ID.",
        },
        {
          title: "3. Unloading: ePOD & Detention verified",
          body: "Driver uploads stamped POD; system flags any halting/detention days to add to Ledger A.",
        },
        {
          title: "4. Closure: Balance released + Tally Sync",
          body: "Final 10%-20% hire balance unlocks only after clean POD; reconciled vouchers export to Tally.",
        },
      ],
    },
  ],
  "Eight-step dual-ledger accounting SOP for transport offices": [
    {
      kind: "steps",
      caption: "8-step dual-ledger workflow from booking to Tally export",
      source: "ZAFTYS TMS Accounting SOP.",
      items: [
        {
          title: "Issue numbered LR in LR/Bilty Maker or TMS",
          body: "Lock party GSTIN, Paid/To Pay/TBB mode, and freight rate at dispatch.",
        },
        {
          title: "Create linked Truck Hire Challan on the same Trip ID",
          body: "Record agreed hire rate, owner PAN, and Section 393(4) 10-truck declaration.",
        },
        {
          title: "Verify trip margin before dispatch",
          body: "Check net spread in /free-tools/trip-profit-calculator before committing hire.",
        },
        {
          title: "Tag all UPI advances and petrol-pump slips to Trip ID",
          body: "Never book driver advances to a generic 'Cash-in-Hand' suspense account.",
        },
        {
          title: "Gate final 10%-20% hire balance behind signed POD",
          body: "Block vendor payout until consignee stamp and shortage remarks are checked.",
        },
        {
          title: "Bill detention and extra-point unloading on Ledger A",
          body: "Ensure every ₹ paid to the driver for plant delay is recovered on the party bill.",
        },
        {
          title: "Source verified attached trucks on TranZfort",
          body: "Cut middleman brokerage spreads and pull verified KYC owners into your ledger.",
        },
        {
          title: "Push clean monthly vouchers via Tally Connector",
          body: "Keep trip operations in ZAFTYS TMS and statutory GST/ITR books in Tally.",
        },
      ],
    },
  ],
};
