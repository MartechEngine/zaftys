/** Deep-research blog post: Excel, Tally & paper registers vs free AI TMS.
 * Expanded handbook edition with nested H3 subsections, composite desk scenarios,
 * monthly Tally export schema, clerk training script, and exact live internal links.
 */
import type { BlogFaq, BlogSection } from "@/lib/blog-data";
import { excelTmsExhibits } from "@/lib/blog-exhibits-excel-tms";

const ex = (heading: string) => excelTmsExhibits[heading];

export const excelTmsFaqs: readonly BlogFaq[] = [
  {
    question: "Should I stop using Tally if I switch to a TMS?",
    answer:
      "No. Tally Prime excels at statutory accounting, GSTR-1/2B/3B filings, TDS returns, and CA audits. Run daily trip operations (indents, LR, THC, advances, PODs, dual-ledger balances) inside your TMS, then export clean monthly summaries to Tally.",
  },
  {
    question: "At how many trips per month should a small Indian transporter leave Excel?",
    answer:
      "Generally around 30-50 trips/month (~330-550 operational rows and 180-300 loose PDFs/photos every month), or the moment two people begin editing the same spreadsheet simultaneously.",
  },
  {
    question: "Is there genuinely a free TMS software option in India without per-truck charges?",
    answer:
      "Yes. ZAFTYS $0 Forever Solo TMS includes dual-ledger trip ops, LR/Bilty printing, and unlimited offline NAN-C AI running locally on 4-16 GB / 24-32 GB GPU laptops ($0 per-token cloud API fees locally). Team upgrades stay flat ($79/mo Domestic, $179/mo International EXIM, 5 seats, 0% per-shipment fees).",
  },
  {
    question: "Do I need to import 3 years of closed Excel trips into my new TMS?",
    answer:
      "No. Import only (1) Party Master, (2) Truck-Owner Master, (3) Active in-transit trips, and (4) Unpaid open balances as of your cutoff date. Keep closed past years archived cleanly in read-only Excel + Tally to satisfy the 72-month CGST Section 36 retention rule.",
  },
  {
    question: "Can I read messy WhatsApp freight indents and Bilty photos offline without paying API bills?",
    answer:
      "Yes. NAN-C AI inside ZAFTYS TMS runs locally on standard 4-16 GB / 24-32 GB GPU hardware at $0 per-token cloud API fees locally, keeping sensitive freight rates, PANs, and bank UTRs off external cloud AI APIs.",
  },
  {
    question: "How do digital TMS records hold up legally in India?",
    answer:
      "Under Sections 4 and 10A of the Information Technology Act, 2000, properly preserved electronic records carry legal recognition. Keep dual backups (local + cloud) for 72 months from the GSTR-9 annual return due date (Section 36, CGST Act, 2017).",
  },
  {
    question: "How does a TMS prevent overwritten advances or duplicate LR numbers?",
    answer:
      "Unlike shared Excel files where anyone can overwrite a cell or copy-paste a row twice, a TMS assigns sequential Master Trip IDs and enforces separate Party Receivable and Truck-Owner Payable ledgers with immutable timestamps and UTR attachments.",
  },
  {
    question: "Will my CA accept monthly summary exports from a TMS instead of individual trip sheets?",
    answer:
      "Yes - most CAs actually prefer reconciled monthly registers showing GST mode (5% RCM vs 5% / 18% Forward Charge), HSN/SAC 996511, invoice numbers, TDS Section 393 deductions, and bank UTR settlement dates. Verify your exact import layout with your CA once before going live.",
  },
  {
    question: "What if our loading gate loses internet connectivity during dispatch?",
    answer:
      "Keep one small pre-printed carbon LR book solely as an emergency power/internet outage backup, then enter that LR into the TMS the same evening. Offline NAN-C AI continues reading Bilty photos and indents locally on your 4-16 GB / 24-32 GB GPU laptop even without internet.",
  },
] as const;

export const excelTmsSections: readonly BlogSection[] = [
  {
    heading: "What Excel, Tally, registers & AI TMS are each built for",
    paragraphs: [
      "If you run 10 to 15 truck trips a month, a neat Excel sheet, a red paper LR book, and your CA's Tally file work just fine. Paying Rs 10,000 a month for bloated enterprise software at that stage makes zero sense - and wastes precious working capital better kept for Day-0 truck advances.",
      "Composite desk snapshot (details changed for privacy): a Nagpur-based steel transporter crossed 52 trips/month with two clerks sharing Freight_FINAL_v7_NEW.xlsx over email and WhatsApp. On Friday evening, one clerk accidentally saved an older morning copy over the master sheet and wiped out a Rs 36,800 driver advance entry plus two unloading detention notes. Month-end took four exhausting days just to answer one basic question: which parties owe us >30 days, and which truck owners are still waiting on POD balances?",
      "Here is the honest truth most SaaS salespeople hide: you do NOT throw away Tally. Tally stays right where it belongs - statutory GST returns, balance sheets, and CA audits (see [ZAFTYS vs Tally for Transport](/compare/zaftys-vs-tally-for-transport)). You replace the messy operational middle (Indents, LR, THC, Advances, PODs, Dual-Ledger Balances) with a free AI TMS - without paying per-vehicle or per-trip fees.",
    ],
    exhibits: ex("What Excel, Tally, registers & AI TMS are each built for"),
    subsections: [
      {
        heading: "Why Tally alone cannot run daily dispatch",
        paragraphs: [
          "Tally Prime is India's gold standard for statutory accounting, yet it was never engineered to manage live freight movement. It cannot capture gate-in timestamps, store stamped WhatsApp POD photos beside an LR, alert you before a truck's VAHAN fitness expires, or automatically separate a single trip's Party Freight Bill from its confidential Truck Hire Challan advance ledger.",
          "When growing desks force Tally into daily dispatch, clerks end up maintaining two disconnected worlds: an informal Excel/WhatsApp tracker for day-to-day trucks, and a lagging Tally file entered two weeks late for the CA. That gap is where unbilled detention, duplicate advances, and missed <=10-truck TDS declarations hide.",
        ],
      },
      {
        heading: "Four silent failure modes of shared Excel freight registers",
        paragraphs: [
          "Spreadsheets rarely crash with a loud red siren - they fail quietly inside cells nobody checks until quarter-end:",
        ],
        bullets: [
          "Silent version forks: Freight_May.xlsx, Freight_May_Final.xlsx, and Freight_May_Final_Ramesh.xlsx diverge within 48 hours of two people editing.",
          "Broken VLOOKUP / SUMIF ranges: inserting a row below row 200 leaves formula totals pointing only to row 199 - under-reporting open payables silently.",
          "Zero photo binding: cell text says 'POD OK', yet the actual stamped image lives buried somewhere inside a departing driver's phone gallery.",
          "Mixed party and owner columns: putting party freight, lorry hire, advance, and TDS in one 28-column horizontal sheet makes checking net overdue balances error-prone.",
        ],
      },
    ],
  },
  {
    heading: "Where 100 operational minutes vanish on manual desks",
    paragraphs: [
      "Across two typical manual trips (50 minutes each), 100 desk minutes vanish into repetitive friction: 30 minutes re-typing the same LR data across WhatsApp, Excel, e-Way Bill, and Tally; 26 minutes hunting phone galleries for PODs and UTR screenshots; 22 minutes manually reconciling Party Receivable vs Owner Payable balances; 12 minutes fixing duplicate/typo LR entries; and 10 minutes explaining gaps to partners or your CA.",
      "Every FTL trip generates roughly 11 operational records (6 papers + 3 status updates + 2 payment entries) and 6 loose PDFs or photos. At 50 trips/month, that hits 550 rows/month (6,600/year) and 300 loose files every single month - the exact point where human spreadsheets quietly start dropping rows and burning founder evenings.",
    ],
    exhibits: ex("Where 100 operational minutes vanish on manual desks"),
    subsections: [
      {
        heading: "Quick 3-day test to measure your own desk drag",
        paragraphs: [
          "Track four numbers on a notepad between 9:00 AM and 6:00 PM for three consecutive working days: (1) how many times the same LR number, truck number, or weight gets typed into different apps, (2) minutes spent locating an older POD or UTR screenshot when a party calls, (3) number of 'pending advance' or 'balance mismatch' phone calls, and (4) hours spent after closing reconciling bank statements against Excel.",
        ],
      },
    ],
  },
  {
    heading: "Re-typing, error & tipping-point math",
    paragraphs: [
      "At 50 trips/month, 50 min/trip equals 2,500 minutes/month (41.7 hours/month, or 500 hours/year = 62.5 full 8-hour workdays). Moving to a single-entry Trip ID workflow plus offline [NAN-C AI](/nan-c) cuts 70% of that admin load down to 12.5 hours/month - recovering 350 hours/year (Rs 52,500/year at an illustrative Rs 150/hr clerk cost).",
      "Error math hurts even harder than payroll time. A single missed Rs 12,000 detention bill or overwritten Excel advance wipes out nearly 4 full honest trips at Rs 3,500 net contribution/trip - more than enough to justify migrating before your next peak dispatch month.",
    ],
    exhibits: ex("Re-typing, error & tipping-point math"),
    subsections: [
      {
        heading: "12-month cost comparison: manual vs legacy SaaS vs $0 Solo TMS",
        paragraphs: [
          "Manual Excel + WhatsApp burns roughly Rs 52,500/year in wasted clerk hours plus unpriced formula errors. Legacy per-vehicle/user SaaS (illustrative Rs 8,000/month) costs Rs 96,000/year plus seat lock-in and API surcharges. [ZAFTYS TMS](/zaftys-tms) $0 Forever Solo + local offline [NAN-C AI](/nan-c) costs $0 software and $0 AI tokens while keeping Tally intact for your CA (check [pricing](/pricing)).",
        ],
      },
      {
        heading: "Annual cost of spreadsheet mistakes by trip volume",
        paragraphs: [
          "Even assuming just one unbilled detention note, duplicate payment, or missing TDS deduction per 50 trips (illustrative Rs 12,000/event), the silent error tax compounds fast as your fleet scales:",
        ],
        exhibits: [
          {
            kind: "table",
            caption: "Illustrative silent spreadsheet error cost by monthly trip volume*",
            source: "*Assumes 1 missed/overwritten Rs 12,000 row per 50 trips. Replace with your own actual write-offs.",
            headers: ["Monthly trips", "Annual trips", "Est. errors / yr", "Annual cash leak*"],
            rows: [
              ["20 trips / mo", "240 / yr", "~5 events", "Rs 60,000 / yr"],
              ["50 trips / mo", "600 / yr", "~12 events", "Rs 1,44,000 / yr"],
              ["100 trips / mo", "1,200 / yr", "~24 events", "Rs 2,88,000 / yr"],
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "The exact 50-trip breakpoint: stay vs migrate",
    paragraphs: [
      "Software should follow real operational load, never hype. Use this concrete breakpoint matrix to decide whether to stay on spreadsheets, migrate to $0 Forever Solo TMS this weekend, or move straight onto a 5-seat Team workspace.",
    ],
    exhibits: ex("The exact 50-trip breakpoint: stay vs migrate"),
  },
  {
    heading: "Coexistence architecture: TranZfort + ZAFTYS TMS + Tally",
    paragraphs: [
      "The cleanest small-transporter stack separates three distinct jobs: (1) Open mobile sourcing on [TranZfort](/network/tranzfort) (0% commission, 20 free loads/day, 2-30 day validity, Hindi/English voice + photo POD timeline), (2) Daily office operations on [ZAFTYS TMS](/zaftys-tms) ($0 Forever Solo, dual-ledger Party AR + Owner AP, [LR / Bilty PDF Maker](/free-tools/lr-bilty-generator), local offline [NAN-C AI](/nan-c) on 4-16 GB / 24-32 GB GPU), and (3) Statutory books inside Tally Prime (GSTR-1/2B/3B, FY 2026-27 Section 393 TDS, ITR audit).",
      "One rule your CA will love: never type every truck advance twice during a busy afternoon. Let ZAFTYS TMS own daily operational truth, then export one clean reconciled monthly register (invoices, RCM/Forward tags, TDS credits, bank settlements) into Tally.",
    ],
    subsections: [
      {
        heading: "Monthly 4-file handoff pack for your CA",
        paragraphs: [
          "On the 3rd of every month, share four clean exports from your TMS so GSTR-1/3B and quarterly TDS returns close in one afternoon instead of four days:",
        ],
        bullets: [
          "Sales Register: GST invoices tagged 5% RCM, 5% Forward (No ITC), or 18% Forward (Full ITC), with SAC 996511, state code, and LR ref.",
          "Owner Payable & TDS Summary: total lorry hire paid per PAN, FY 2026-27 Section 393 <=10-truck declaration flags, and exact TDS deducted.",
          "Bank UTR Advance Reconciliation: Day-0 advances and POD balance UTRs matched cleanly against your current-account bank statement.",
          "Open Aging Snapshot: Party AR >30/45 days overdue and Owner AP pending stamped PODs.",
        ],
      },
    ],
  },
  {
    heading: "Copy-ready CSV / Excel migration templates (4 core sheets)",
    paragraphs: [
      "The #1 migration mistake is spending three weeks trying to import 2023-2025 closed trips. Clean only these four lightweight sheets as of your cutoff date - leaving historical years safely archived in read-only Excel and Tally for 72-month CGST Section 36 compliance.",
      "Before loading your opening Party AR and Owner AP sheets, cross-check tax status using our [Indian Transport Document Pack guide](/blog/indian-transport-document-pack-loading-slip-challan-pod) and verify active truck capacity with the [32ft Load Calculator](/free-tools/32ft-container-load-calculator) and [Trip Profit Calculator](/free-tools/trip-profit-calculator).",
    ],
    exhibits: ex("Copy-ready CSV / Excel migration templates (4 core sheets)"),
  },
  {
    heading: "The weekend 48-hour zero-downtime migration runbook",
    paragraphs: [
      "Pick one clean cutoff - Sunday midnight or the 1st of the month - and migrate cleanly over a single weekend without interrupting Monday morning dispatches.",
    ],
    bullets: [
      "Friday 6:00 PM (Freeze backup): Save Excel_BACKUP_CUTOFF.xlsx in two locations and lock daily edits from Monday onward.",
      "Saturday Morning (3 hrs - Clean masters): Deduplicate party spellings under exact 15-char GSTIN, verify 10-char PAN, Bank A/c + IFSC, and FY 2026-27 <=10-truck TDS flags.",
      "Saturday Afternoon (2 hrs - Open balances only): Load active in-transit trips plus unpaid pre-cutoff invoices/THCs. Skip closed past years.",
      "Sunday (1 hr - Test 3 live workflows): Print one 3-copy LR PDF, log one mock 80% advance UTR, and test one local NAN-C AI Bilty OCR scan offline.",
      "Monday-Sunday (+14 days - Parallel safety net): Run live trips inside ZAFTYS $0 Solo TMS only; reconcile closing Party AR and Owner AP totals against your frozen Tally snapshot at Day 14.",
    ],
    subsections: [
      {
        heading: "3-line rule to stop clerks from slipping back into Excel",
        paragraphs: [
          "During Week 1, every clerk feels tempted to 'just jot it in Excel quickly'. Eliminate that drift with three simple desk rules: (1) rename the old Excel file READ_ONLY_OLD_ARCHIVE.xlsx and remove its Desktop shortcut, (2) approve Day-0 advance UTRs ONLY when a Master Trip ID exists in the TMS, and (3) run a 10-minute Friday evening check matching open bank balances against the TMS aging screen.",
        ],
      },
    ],
  },
  {
    heading: "How offline NAN-C AI kills WhatsApp & Bilty re-typing",
    paragraphs: [
      "Traditional cloud-AI SaaS platforms charge per-page OCR fees or per-token subscriptions - and upload confidential party freight rates, PANs, and bank UTRs to external third-party servers.",
      "ZAFTYS's built-in offline [NAN-C AI](/nan-c) takes the opposite path: it runs locally on standard 4-16 GB / 24-32 GB GPU laptops with no GPU server and no cloud API key required, burns $0 per token across unlimited Bilty scans, weighbridge slips, and messy WhatsApp indent messages, and keeps sensitive margins strictly on your own machine. Upgrade to Team plans ($79/mo Dom, $179/mo EXIM) only when adding seats - with optional BYOK/BYOC freedom.",
    ],
    subsections: [
      {
        heading: "What a clerk actually stops typing with local Bilty OCR",
        paragraphs: [
          "Drop a clear WhatsApp indent text or snapped LR/weighbridge photo into NAN-C locally and verify extracted fields in seconds: vehicle registration number, origin/destination cities, net weight in MT, consignor/consignee GSTIN, e-Way Bill number, and agreed freight rate. Review once, approve, and print or archive straight into the Master Trip ID - zero per-page cloud billing and zero rate-card leakage.",
        ],
      },
    ],
  },
  {
    heading: "8-step migration process board & 20-point readiness matrix",
    paragraphs: [
      "Follow this weekend flow step by step and grade your data hygiene honestly from 1 to 5 before pressing Go-Live. Remember: dirty opening balances in Excel become dirty opening balances in a TMS - fix duplicate GSTINs and unreconciled misc-cash lines first.",
      "Ideal for [bilty & billing operations](/use-cases/bilty-billing-operations) and [SME transporters](/use-cases/sme-transporters) scaling past 50 trips/month. Also verify [e-Way Bill Validity](/free-tools/eway-bill-validity-calculator) and [POD & Invoice Checklist](/free-tools/pod-invoice-checklist) during Monday testing.",
    ],
    exhibits: ex("8-step migration process board & 20-point readiness matrix"),
  },
];
