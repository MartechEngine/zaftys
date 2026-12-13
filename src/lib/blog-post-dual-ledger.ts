/** Deep-research post sections & FAQs: Dual-Ledger Transport Accounting. */
import { dualLedgerExhibits } from "@/lib/blog-exhibits-dual-ledger";
import type { BlogFaq, BlogSection } from "@/lib/blog-data";

export const dualLedgerFaqs: readonly BlogFaq[] = [
  {
    question: "What is dual-ledger accounting in an Indian transport agency?",
    answer:
      "Every single trip creates two linked financial accounts: Ledger A (Party Freight Receivable: LR, freight bill, detention, GST) and Ledger B (Attached Truck-Owner Payable: hire challan, driver advance, diesel slips, Sec 393 TDS, and POD-gated balance).",
  },
  {
    question: "Why do Tally and Zoho Books struggle for transport agencies above 50 trips/month?",
    answer:
      "Generic accounting apps excel at statutory GST/ITR filing but have no native Trip ID linking an LR receivable to a truck hire payable, petrol-pump diesel slips, and POD-gated vendor balance holds.",
  },
  {
    question: "Should a transport agency replace Tally with TMS?",
    answer:
      "No. The cleanest architecture uses ZAFTYS TMS as the operational trip sub-ledger (LR, Hire Challan, advances, diesel slips, ePOD, LR-wise P&L) and exports clean, reconciled vouchers to Tally for CA audits.",
  },
  {
    question: "How do you stop paying truck hire balances before POD arrives?",
    answer:
      "By enforcing a POD-gated settlement rule in your TMS where the final 10%-20% hire balance stays locked until a clear, stamped POD photo or physical copy is verified against the Trip ID.",
  },
];

export const dualLedgerSections: readonly BlogSection[] = [
  {
    heading: "Why transport accounting is fundamentally different from trading or manufacturing",
    paragraphs: [
      "In a normal trading company, a purchase bill and a sales invoice are separate events. In an Indian transport agency, booking office, or 3PL, **one single truck movement creates two linked ledgers simultaneously**: what the corporate consignor owes you (Party Freight Receivable) and what you owe the attached truck owner or driver (Truck Hire Payable).",
      "When those two ledgers live in separate Excel tabs, WhatsApp chats, and paper voucher books, profitability disappears into silent leaks: unrecovered petrol-pump diesel slips, double-paid driver advances, unbilled plant detention, and final hire balances released before a clean POD ever arrives.",
    ],
  },
  {
    heading: "Anatomy of a single trip's two linked ledgers",
    paragraphs: [
      "Take a routine ₹65,000 FTL trip on TBB terms using an attached market truck hired at ₹58,000. On paper, gross agency margin is ₹7,000. In practice, Day-1 cash outflow includes a ₹42,000 UPI advance and an ₹8,000 diesel slip, while 2 days of unloading delay add ₹3,000 party detention and ₹2,000 driver halting.",
      "Start Ledger A cleanly using our free [Online LR / Bilty PDF Maker](/free-tools/lr-bilty-generator) and verify Ledger B spread in our [Truck Trip Profit Calculator](/free-tools/trip-profit-calculator).",
    ],
    exhibits: dualLedgerExhibits["Anatomy of a single trip's two linked ledgers"],
  },
  {
    heading: "Why Excel & generic accounting apps break at 50+ trips/month",
    paragraphs: [
      "Up to 30-40 trips a month, a sharp munshi can reconcile advances in Excel. Past **50+ trips/month**, with 70%-80% of truck hire paid upfront and corporate TBB bills settled 30-60 days later, flat accounting software like Tally or Zoho cannot answer the simplest daily question: *Which LRs made money after diesel slips, halting, and shortage debits?*",
      "Unlike generic ERPs, [ZAFTYS TMS](/zaftys-tms) tracks operational trip ledgers natively and syncs clean final vouchers into Tally - giving CAs statutory accuracy without forcing dispatchers into manual journal entries.",
    ],
    exhibits: dualLedgerExhibits["Why Excel & generic accounting apps break at 50+ trips/month"],
  },
  {
    heading: "POD-gated balance settlement & petrol-pump diesel slip control",
    paragraphs: [
      "The fastest margin fix in any transport office is locking the final 10%-20% truck hire balance behind verified POD upload. If a consignee marks a shortage or wet-damage remark on Copy 3 of the LR, that debit is caught *before* the truck owner is settled.",
      "For manufacturing shippers looking at the plant-side gate and weighbridge flow, see our companion [Industrial TMS Control Stack](/blog/industrial-tms-control-stack-india) guide.",
    ],
    exhibits: dualLedgerExhibits["POD-gated balance settlement & petrol-pump diesel slip control"],
  },
  {
    heading: "Eight-step dual-ledger accounting SOP for transport offices",
    paragraphs: [
      "Standardize your office workflow with the 8 steps below. Start [ZAFTYS TMS](/zaftys-tms) **free forever for 1 user (+ unlimited local NAN-C AI)** or **$79/mo Domestic Team ($179/mo EXIM) for 5 seats + Cloud AI + BYOK** ([/pricing](/pricing)) with 0% per-LR fees, extract handwritten lorry receipts and truck hire challans locally with [NAN-C AI](/nan-c), and source direct, KYC-verified attached trucks on always-free [TranZfort](/network/tranzfort).",
    ],
    exhibits: dualLedgerExhibits["Eight-step dual-ledger accounting SOP for transport offices"],
  },
];
