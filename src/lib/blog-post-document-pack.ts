/** Deep-research blog post: Complete Indian transport document pack (Loading Slip, THC, Advance, Freight Bill, POD).
 * Expanded edition with hierarchical H3 subsections, field-by-field legal checks,
 * dispute case studies, TDS comparison tables, and thermal vs A4 cost math.
 */
import type { BlogFaq, BlogSection } from "@/lib/blog-data";
import { docPackExhibits } from "@/lib/blog-exhibits-document-pack";

const ex = (heading: string) => docPackExhibits[heading];

export const docPackFaqs: readonly BlogFaq[] = [
  {
    question: "What is the difference between a Lorry Receipt (LR / Bilty) and a Truck Hire Challan (THC)?",
    answer:
      "The LR / Bilty is the statutory Goods Receipt issued to the consignor or party under Section 9 of the Carriage by Road Act, 2007, establishing bailment custody and GST GTA status. The Truck Hire Challan (THC) is your private commercial contract with the truck owner recording agreed lorry hire, advance, detention, shortage deductions, and TDS declaration. Never send your THC to the corporate buyer.",
  },
  {
    question: "Is a PDF Freight Bill or digital photo POD valid in India?",
    answer:
      "Yes. Under Sections 4 and 10A of the Information Technology Act, 2000, electronic records carry legal validity when preserved and unaltered. Note that e-Invoicing (IRN + QR) applies where turnover crosses the CGST Rule 48(4) threshold, and some legacy buyers still require a physical stamped POD alongside the digital upload before clearing funds.",
  },
  {
    question: "How long must Indian transport brokers keep LRs, THCs, and freight bills?",
    answer:
      "Under Section 36 of the CGST Act, 2017, retain invoices, consignment notes, freight bills, and supporting transport accounts for 72 months from the due date of furnishing the annual return (GSTR-9) for that financial year - longer if an audit, appeal, or legal claim remains open.",
  },
  {
    question: "Why is a thermal printed LR risky on its own?",
    answer:
      "Standard thermal receipt paper fades completely within months when stored inside hot metal cabinets, sun-exposed truck dashboards, or humid godowns. Always save a PDF or high-contrast scan linked to the Master Trip ID the day you print it.",
  },
  {
    question: "Should a pure commission agent (no LR) use the GTA Freight Bill template?",
    answer:
      "No. Pure intermediaries who do not issue a consignment note should bill a regular service invoice for commission or brokerage fees (Heading 9967, 18% GST once registered). Never print the GTA 5% RCM declaration on a pure commission fee.",
  },
  {
    question: "What happens if I pay a truck owner without collecting the <=10-truck nil-TDS declaration?",
    answer:
      "Without a valid signed <=10-goods-carriages declaration and verified PAN, TDS applies under FY 2026-27 Income-tax Act, 2025 Section 393 (legacy Section 194C rates: 1% for Individual/HUF, 2% for Firm/LLP/Company, and higher statutory non-PAN rate if PAN is missing). Missing declarations routinely trigger audit disallowances and interest.",
  },
  {
    question: "Where can I generate clean Indian LR / Bilty PDFs free without logging in?",
    answer:
      "Use the free browser-local LR / Bilty PDF Maker (3-copy A4 or thermal) plus 32ft Load Calculator and Axle & GVW Calculator directly on zaftys.com with zero login required. For full 6-paper dual-ledger tracking across trips, upgrade seamlessly into ZAFTYS $0 Forever Solo TMS (app.zaftys.com).",
  },
  {
    question: "Why do corporate accounts teams reject freight bills even when the freight amount is right?",
    answer:
      "The top five rejection triggers are: missing SAC 996511, wrong Place of Supply state code, missing or mismatched LR/e-Way Bill reference, absent mandatory RCM vs Forward Charge Annexure V declaration text, and missing e-Invoice IRN/QR when the GTA's turnover crosses the Rule 48(4) threshold.",
  },
] as const;

export const docPackSections: readonly BlogSection[] = [
  {
    heading: "Why one trip needs six papers (the serial Trip ID spine)",
    paragraphs: [
      "Every Indian transport office already knows the Lorry Receipt (LR / Bilty). Where desks actually lose money each week is on the five operational papers wrapped around it: no Loading Slip sends the wrong truck body to the gate, no Truck Hire Challan (THC) sparks hire and shortage disputes ten days later, no Advance Voucher triggers arguments over Rs 5,000, wrong Freight Bill wording resets a 45-day corporate payment clock, and weak POD archiving stalls Rs 20 lakh in working capital on a 100-trip/month desk.",
      "Composite desk snapshot (details changed): a mid-sized broker in Indore paid a Rs 32,000 advance in cash plus fuel slip on a Raipur run without pinning the pump receipt to a Trip ID. At month-end, the truck owner insisted he received only Rs 27,000. Without a signed Advance Voucher referencing the THC and LR number, the broker absorbed the Rs 5,000 loss simply to keep the truck moving.",
      "The cure is one Master Trip ID spine (such as TRP-2026-12-0104) stamped on every document across both sides of your dual ledger. The Party Receivable pack (Loading Slip, LR, Freight Bill, POD photo) stays strictly separated from the Truck-Owner Payable pack (THC, Advance Voucher, Settlement Sheet) so your brokerage spread stays completely confidential.",
    ],
    exhibits: ex("Why one trip needs six papers (the serial Trip ID spine)"),
    subsections: [
      {
        heading: "How the Trip ID numbering convention works",
        paragraphs: [
          "Use a predictable format that sorts automatically by year and month inside any Windows or cloud folder: TRP-YYYY-MM-XXXX (for example TRP-2026-12-0104). Keep your statutory GST invoice series sequential as required by CGST Rule 46 (INV/26-27/0104), and simply print the Master Trip ID inside the reference box on every linked paper.",
        ],
        bullets: [
          "Never reuse a cancelled Trip ID - mark it CANCELLED inside the register to preserve audit continuity.",
          "Require drivers to write the LR number on the back of every physical weighbridge slip before taking a photo.",
          "Keep two separate WhatsApp or folder envelopes per trip: Party-Facing and Owner-Internal.",
        ],
      },
    ],
  },
  {
    heading: "What bad paperwork costs a 100-trip desk",
    paragraphs: [
      "In an illustrative 100-trip/month domestic FTL desk (Rs 50,000 average party freight = Rs 50,00,000/month billing; Rs 46,000 average truck hire), sloppy stationery and postal POD delays quietly drain cash every single month - often dwarfing software costs.",
      "Moving from legacy carbon LR books, A4 copies, and Rs 55 Speed-Post mailings (Rs 95/trip) to browser-local PDFs and same-day photo ePOD timelines (Rs 6/trip) cuts hard stationery spending by Rs 8,900/month (Rs 1.07 lakh/year). Far bigger is the working-capital gain: waiting 12 extra days for postal POD locks Rs 20.00 lakh in receivables, costing Rs 20,000/month (Rs 2.40 lakh/year) at 12% p.a. OD interest.",
    ],
    exhibits: ex("What bad paperwork costs a 100-trip desk"),
    subsections: [
      {
        heading: "Why digital ePOD beats courier even when buyers demand hard copies",
        paragraphs: [
          "Many enterprise accounts teams say 'we only release payment on hard-copy POD'. Even there, uploading a crisp same-day photo ePOD lets accounts validate the LR number, vehicle number, weighbridge slip, and GST wording on Day 1 instead of Day 15 - so any typo gets corrected while the courier bag is still in transit.",
          "Negotiate a provisional-submission rule with repeat corporate clients: start the 45-day payment clock upon clean digital ePOD + GST invoice upload, with physical stamped POD arriving within 10-12 days as a final release check.",
        ],
      },
    ],
  },
  {
    heading: "Paper #1: Loading Slip / Placement Advice (copy-ready template)",
    paragraphs: [
      "Issue and send the Loading Slip before the truck reaches the factory security gate. It locks truck body class, axle/GVW limits, reporting slot, driver licence check, and free detention hours without exposing the party freight rate to the driver.",
      "Pair this step with the free [32ft Load Calculator](/free-tools/32ft-container-load-calculator) and [Axle & GVW Calculator](/free-tools/axle-load-gvw-calculator) before stamping the payload field so an overloaded 25T consignment never hits a 21T-rated vehicle at the plant weighbridge. Also verify Part B expiry with our [e-Way Bill Validity Calculator](/free-tools/eway-bill-validity-calculator).",
    ],
    exhibits: ex("Paper #1: Loading Slip / Placement Advice (copy-ready template)"),
    subsections: [
      {
        heading: "Three mistakes that trigger plant gate rejections",
        paragraphs: [
          "Every afternoon gate rejection burns Rs 1,500-3,500 in wasted positioning fuel and pushes the loading window into the next day. Double-check these three fields before dispatching the slip:",
        ],
        bullets: [
          "Confusing SXL vs MXL on 32ft containers: always stamp axle count and rated RC payload, never just '32ft'.",
          "Missing Hazchem / double-tarpaulin requirements: steel, gypsum, and chemical plants turn away single-tarp open trucks at security.",
          "Blank reporting slot: writing 'morning' instead of '08:00-11:00 hrs' leaves zero basis for claiming detention if the truck sits outside the gate.",
        ],
      },
    ],
  },
  {
    heading: "Paper #2: Truck Hire Challan / THC (copy-ready template)",
    paragraphs: [
      "The Truck Hire Challan (also called Lorry Hire Memo) is your legally binding contract with the truck owner - completely separate from the LR issued to the consignor. Always attach a signed <=10-goods-carriages nil-TDS declaration plus verified PAN under FY 2026-27 Income-tax Act, 2025 Section 393 (see our [TDS Section 393 / 194C guide](/blog/tds-on-freight-section-393-194c-10-truck-declaration-fy-2026-27)) behind your office copy before releasing Day-0 advance.",
      "Never treat a verbal phone rate as a closed contract. When market diesel jumps or unloading stalls for 36 hours, only the written THC settles detention rate, free hours, allowed weight shortage (e.g., 0.2% moisture allowance on bulk cargo), and the exact debit rate for unexplained shortages.",
    ],
    exhibits: ex("Paper #2: Truck Hire Challan / THC (copy-ready template)"),
    subsections: [
      {
        heading: "TDS risk matrix: why the <=10-truck declaration belongs on the THC",
        paragraphs: [
          "Check your cumulative annual TDS exposure across 50 trips if owners are paid without collecting the signed declaration and verified PAN first.",
        ],
        exhibits: [
          {
            kind: "table",
            caption: "Cumulative TDS exposure on 50 trips @ Rs 46,000 hire (Rs 23.00L total)*",
            source: "*Illustrative FY 2026-27 Sec 393 check (migrating legacy Sec 194C). Confirm exact non-PAN rate clauses with your CA.",
            headers: ["Documentation status", "Rate", "Per trip", "50 trips total"],
            rows: [
              ["Signed <=10-truck decl. + PAN", "0%", "Rs 0", "Rs 0"],
              ["No decl. - Individual/HUF w/ PAN", "1%", "Rs 460", "Rs 23,000"],
              ["No decl. - Firm/LLP/Co w/ PAN", "2%", "Rs 920", "Rs 46,000"],
              ["No PAN furnished (higher rate)", "20%", "Rs 9,200", "Rs 4,60,000"],
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "Paper #3: Advance Cash / Diesel Slip Voucher (copy-ready template)",
    paragraphs: [
      "Pin every signed Advance Voucher together with the bank UTR screenshot or petrol-pump slip directly inside the Trip ID folder so zero advance-shortfall arguments survive month-end closing.",
      "Keep physical cash vouchers strictly within statutory Income-tax cash-payment disallowance caps (legacy Section 40A(3): Rs 10,000 general / Rs 35,000 for plying, hiring, or leasing goods carriages; verify the corresponding FY 2026-27 Income-tax Act, 2025 clause with your CA). Bank UTR and fuel-card transfers are cleaner and audit-proof.",
    ],
    exhibits: ex("Paper #3: Advance Cash / Diesel Slip Voucher (copy-ready template)"),
    subsections: [
      {
        heading: "Bank UTR vs fuel card vs petrol-pump slip (diesel parchi)",
        paragraphs: [
          "Whenever possible, split Day-0 advance into 60%-70% bank IMPS/NEFT straight to the verified RC owner's bank account (matching the THC) and 30%-40% fleet fuel card linked to the vehicle number. Avoid routing advances through informal third-party pump slips where hidden pump commissions erode driver loyalty and trigger invoice reconciliation gaps.",
        ],
      },
    ],
  },
  {
    heading: "Paper #4: GTA Freight Bill / Tax Invoice (FY 2026-27 template)",
    paragraphs: [
      "Built to align with CGST Rules 46 and 54(3) particulars, post-September 2025 GTA rate choices (5% RCM, 5% Forward Charge without ITC, or 18% Forward Charge with full ITC), and e-Invoicing IRN readiness under Rule 48(4). Confirm active CBIC notification wording and e-Invoicing thresholds directly on gst.gov.in.",
      "Notice the mandatory declaration block: Forward Charge invoices missing the Annexure V wording trigger immediate buyer AP holds and GSTR-2B reconciliation fights, while RCM invoices accidentally showing CGST/SGST tax force credit notes and fresh billing cycles.",
    ],
    exhibits: ex("Paper #4: GTA Freight Bill / Tax Invoice (FY 2026-27 template)"),
    subsections: [
      {
        heading: "Top 5 freight-bill traps that reset the 45-day payment clock",
        paragraphs: [
          "Accounts payable clerks at large manufacturing plants follow strict automated checklists. Catch these five errors before clicking Send:",
        ],
        bullets: [
          "Printing both RCM and Forward Charge text on the same invoice - tick and print exactly one.",
          "Using stale pre-September 2025 '12% Forward Charge' wording without confirming live CBIC notifications.",
          "Forgetting SAC 996511 (GTA) or mistakenly putting 996511 on a pure commission bill (which belongs under Heading 9967 at 18%).",
          "Mismatching gross weight or vehicle number between the Freight Bill, LR, and e-Way Bill Part B.",
          "Omitting your Udyam (MSME) registration number - printing it reminds corporate buyers of the 15/45-day MSMED Act payment protection.",
        ],
      },
    ],
  },
  {
    heading: "Paper #5: Stamped POD & Balance Settlement Advice (copy-ready template)",
    paragraphs: [
      "A crisp, same-day POD photo closes both sides of your ledger: Part A documents exact condition and weighbridge receipt at the unloading dock to trigger party billing, while internal Part B calculates final owner payoff after advances, approved shortage, TDS, and detention.",
      "Train unloading clerks never to accept vague blank stamps such as 'Received unchecked' when boxes are visibly wet or crushed. Specific qualified remarks ('3 cartons wet on corner, 12 kg short per weigh slip #441') protect both carrier and consignee under Carriage by Road claims rules.",
    ],
    exhibits: ex("Paper #5: Stamped POD & Balance Settlement Advice (copy-ready template)"),
    subsections: [
      {
        heading: "Phone photo checklist for a rejection-proof ePOD",
        paragraphs: [
          "Before the truck leaves the unloading dock, require the driver to send one clear photo meeting four tests: (1) full four corners of the LR/POD visible in bright daylight (no shadows or thumb covering the LR number), (2) consignee rubber stamp and signature legible when zoomed, (3) unloading date, time, and seal/condition remarks filled in, and (4) matching weighbridge slip placed flat beside the LR on bulk commodities.",
        ],
      },
    ],
  },
  {
    heading: "Print formats, digital archives & the 72-month retention rule",
    paragraphs: [
      "Statutory retention in India spans multiple overlapping statutes: keep invoices, consignment notes, freight bills, and accounts for 72 months from the due date of furnishing the annual return (GSTR-9) under Section 36 of the CGST Act, 2017; preserve LR and damage notices for Carriage by Road Act, 2007 Section 16 (180-day notice window); and retain signed <=10-truck TDS declarations alongside THC vouchers per your CA's income-tax retention schedule.",
      "Adopt one predictable file-naming rule inside monthly folders: 2026-12 / TRP-2026-12-0104_LR-4412_MH40CD1234_THC.pdf. Any clerk can retrieve any trip dossier in 3 seconds flat without digging through 20 WhatsApp chats. Keep one local copy and one cloud backup so a dead office hard drive never wipes out six years of GST records.",
    ],
    exhibits: ex("Print formats, digital archives & the 72-month retention rule"),
  },
  {
    heading: "8-step paper-to-pay process board & 20-point audit matrix",
    paragraphs: [
      "Run every domestic FTL trip through this standardized 8-step lifecycle and score your desk quarterly against the 20-point document pack audit matrix.",
      "Generate 3-copy A4 or thermal LRs free in the [LR / Bilty PDF Maker](/free-tools/lr-bilty-generator), verify billing close-out with the [POD & Invoice Checklist](/free-tools/pod-invoice-checklist), capture photo PODs on [TranZfort](/network/tranzfort) (0% commission), and automate all six linked papers and dual ledgers for [bilty & billing operations](/use-cases/bilty-billing-operations) and [SME transporters](/use-cases/sme-transporters) on [ZAFTYS TMS](/zaftys-tms) (compare [ZAFTYS vs Tally for Transport](/compare/zaftys-vs-tally-for-transport)) with offline [NAN-C AI](/nan-c) running locally on 4-16 GB / 24-32 GB GPU. Planning a brand-new desk? Read [How to Start a Transport Brokerage in India](/blog/how-to-start-transport-brokerage-business-india).",
    ],
    exhibits: ex("8-step paper-to-pay process board & 20-point audit matrix"),
  },
];
