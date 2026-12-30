/** Deep-research blog post: How to start a transport & freight brokerage business in India.
 * Expanded edition with hierarchical H3 subsections, 90-day launch playbook,
 * anchor-party pitch & credit-term negotiation scripts, Common Carrier claim examples,
 * and MSME Samadhaan escalation workflow.
 */
import type { BlogFaq, BlogSection } from "@/lib/blog-data";
import { startBrokerageExhibits } from "@/lib/blog-exhibits-start-brokerage";

const ex = (heading: string) => startBrokerageExhibits[heading];

export const startBrokerageFaqs: readonly BlogFaq[] = [
  {
    question: "Can I start a transport brokerage business in India without owning trucks?",
    answer:
      "Yes. In Commission-Only mode, you connect shippers and truck owners for a flat fee (Rs 1,000-2,500/trip illustrative) with roughly Rs 1.5 lakh working buffer. In Principal GTA mode (issuing your own LR and paying 80% advance), you need real working capital - around Rs 10.97 lakh on 15-day party credit or Rs 35.97 lakh on 45-day credit at 50 trips/month (Rs 50,000 average trip).",
  },
  {
    question: "Is a license mandatory to operate as a freight broker in India?",
    answer:
      "Whenever you collect or forward goods and issue a Goods Receipt / Lorry Receipt (LR) under your own name, Section 3 of the Carriage by Road Act, 2007 requires registration as a Common Carrier in Form 1 (Rule 4 central fee Rs 1,000; certificate valid 10 years under Section 4(5); verify state stamp/processing rules). Pure intermediaries who never issue an LR still need entity registration, a current account, Udyam (recommended), and GST where triggered.",
  },
  {
    question: "How much net profit does a new broker keep on 50 trips/month?",
    answer:
      "On illustrative Rs 50,000 FTL trips with Rs 46,000 truck hire (Rs 2,00,000 headline spread), deducting Rs 25,000 leakage (Rs 500/trip), Rs 50,000 lean desk opex, and Rs 35,967 monthly interest (12% p.a. on 45-day credit) leaves Rs 89,033/month (Rs 1,781/trip, 3.56% of Rs 25L billing) before founder salary and income tax. On 15-day credit, net surplus rises to Rs 1,14,033/month.",
  },
  {
    question: "What is the FY 2026-27 TDS rule for paying Indian truck owners?",
    answer:
      "From 1 April 2026, the Income-tax Act, 2025 moved legacy contractor/transport TDS from Section 194C to Section 393. Collect a signed <=10-goods-carriages nil-TDS declaration + PAN from eligible truck owners before releasing any trip advance, and confirm exact sub-clauses and thresholds with your CA.",
  },
  {
    question: "Should a new GTA pick 5% RCM or Forward Charge GST?",
    answer:
      "5% RCM (default) keeps cash tax paid by corporate specified recipients with zero GTA ITC - simplest if you do not own trucks. Forward Charge (5% without ITC or 18% with full ITC post-September 2025 rationalization - verify active CBIC notifications) requires filing Annexure V on gst.gov.in and printing the mandatory invoice declaration. Under Notification No. 06/2023-CT(Rate), Annexure V stands until revoked via Annexure VI (1 Jan-31 Mar).",
  },
  {
    question: "How do small brokers avoid paying a second commission just to source trucks?",
    answer:
      "Build a core phonebook of 15-20 direct attached owners on 1-2 home corridors, pay Day-0 advances cleanly via UTR, and source overflow or return loads at 0% commission on TranZfort (free, 20 loads/day, 2-30 day validity, Hindi/English voice + direct in-app chat). Run dual-ledger billing inside ZAFTYS $0 Forever Solo TMS with offline NAN-C AI on 4-16 GB / 24-32 GB GPU.",
  },
  {
    question: "What if a corporate buyer refuses to pay past 45 days?",
    answer:
      "First hold new dispatches politely on overdue balances and offer a documented settlement schedule. If registered as a Micro or Small Enterprise under Udyam, MSMED Act 2006 Sections 15-16 cap written buyer credit at 45 days with compound interest at 3x RBI Bank Rate, enforceable via MSME Samadhaan (samadhaan.msme.gov.in) - verify NIC activity eligibility with your CA.",
  },
  {
    question: "When does a new brokerage desk hit true cash break-even?",
    answer:
      "In our illustrative 45-day credit model (Rs 50,000 fixed desk opex, Rs 3,500 contribution before interest, Rs 719.33 interest/trip), break-even is 18 trips/month to pay desk bills alone - and 36 trips/month to also fund a Rs 50,000 monthly founder draw. Running a 50/50 Hybrid cuts capital float in half (Rs 17.98 lakh vs Rs 35.97 lakh).",
  },
] as const;

export const startBrokerageSections: readonly BlogSection[] = [
  {
    heading: "Four different businesses all called transport broker",
    paragraphs: [
      "Most guides on starting a transport business in India repeat three generic lines: open a firm, get GST, and call factories. They skip the three legal and financial realities that decide whether a new desk survives past Trip 50: the Common Carrier trigger when you print your own Bilty, the Rs 35.97 lakh cash-float wall behind a 45-day credit cycle, and wasteful per-vehicle SaaS bills on Day 1.",
      "Indian road logistics uses the label 'transport broker' for four completely different models with distinct balance sheets and legal exposure. Match your starting model to your actual spare working capital before signing any corporate credit agreement.",
      "Practical rule: with under Rs 5 lakh in spare cash, avoid signing 45-day Principal GTA contracts on Day 1. Launch on Commission-Only trips, To-Pay / Cash-on-Unloading loads, or a 50/50 Hybrid mix until retained surplus or a formal bank OD/CC line safely funds the advance cycle.",
    ],
    exhibits: ex("Four different businesses all called transport broker"),
  },
  {
    heading: "Statutory registration & entity checklist (India, FY 2026-27)",
    paragraphs: [
      "The decisive legal fork is simple: do you collect or forward goods and issue a Goods Receipt (LR / Bilty) under your own business name? If No, you are a pure intermediary (Heading 9967, no bailee custody). If Yes, you cross into Common Carrier territory under the Carriage by Road Act, 2007 (Act No. 41 of 2007) and Carriage by Road Rules, 2011.",
      "Form 1 registration under Rule 4 carries a Rs 1,000 central application fee for a 10-year certificate (Form 3, Sec 4(5)). Key statutory rules include Rule 12(1) limiting uninsured liability to 10x freight paid/payable, Section 12 barring 'zero liability' disclaimers against negligence, Section 16 requiring written notice within 180 days, and Section 17 establishing commercial bailee responsibility.",
    ],
    bullets: [
      "PAN & Entity Setup: Sole Prop (Rs 0-3,000) or LLP/Pvt Ltd via MCA (Rs 12,000-20,000+ incl. DSC/CA).",
      "Udyam (MSME) Registration (Rs 0): unlocks MSMED Act 2006 Sections 15-16 (15/45-day buyer payment caps and 3x RBI Bank Rate interest) plus corporate buyer Section 43B(h) discipline.",
      "Dedicated Current Bank Account: keeps party collections and UTR advances strictly separate from personal UPI.",
      "GST Registration (Rs 0 govt fee): mandatory above Rs 20L services threshold (Rs 10L special category states) or where pure brokerage triggers registration.",
      "Shop & Establishment / Trade License: often required for bank KYC and office verification.",
    ],
    exhibits: ex("Statutory registration & entity checklist (India, FY 2026-27)"),
    subsections: [
      {
        heading: "How Carriage by Road Act Sec 10 & Sec 12 hit a careless broker",
        paragraphs: [
          "Composite claim example: a new Principal broker carries Rs 18 lakh of precision machine spares on a Rs 45,000 freight trip and stamps 'Owner's Risk - Zero Carrier Liability' on the back of the LR. When the driver takes an unapproved bypass and rain ruins the cargo under a single torn tarpaulin, Section 12 renders the 'zero liability' stamp invalid for negligence, and Rule 12(1) caps default uninsured liability at 10x freight = Rs 4,50,000 (100+ trips of net profit wiped out at once). Always verify marine cargo insurance coverage before high-value dispatches.",
        ],
      },
    ],
  },
  {
    heading: "GST & TDS rules that trigger retrospective demands",
    paragraphs: [
      "Pure commission or intermediary services without an LR fall under Heading 9967 at 18% GST once registered - never the 5% RCM GTA rate. Non-GTA individual truck owners without a consignment note are exempt under Entry 18, Notification No. 12/2017-CT(Rate). Once you issue a consignment note as a GTA (Heading 9965), choose among the three active GST paths below.",
      "Remember three standing compliance traps: Notification No. 06/2023-CT(Rate) makes Annexure V a standing election until revoked via Annexure VI (1 Jan-31 Mar); the old Rs 750 / Rs 1,500 small-consignment exemption was abolished in July 2022; and effective 1 April 2026 (FY 2026-27), the Income-tax Act, 2025 migrated legacy Section 194C contractor/transport TDS to Section 393. Always collect a signed <=10-goods-carriages nil-TDS declaration + PAN before paying Day-0 advances.",
    ],
    exhibits: ex("GST & TDS rules that trigger retrospective demands"),
  },
  {
    heading: "The 6-paper transport desk pack (every paper per trip)",
    paragraphs: [
      "Assign one serial Trip ID linking all six operational papers plus the e-Way Bill Part B vehicle number: (01) Loading Slip / Placement Advice, (02) Lorry Receipt / LR / Bilty, (03) Truck Hire Challan (THC / Hire Memo), (04) Advance Cash / Diesel Voucher with UTR, (05) GTA Freight Bill / Tax Invoice, and (06) Stamped POD + Settlement Advice.",
      "Separate your two ledgers from Trip #1: every trip creates two independent open balances - Party Receivable (Rs 50,000, Day 45) and Truck-Owner Payable (Rs 46,000, 80% Day 0 + 20% Day 10). Never blend them in one generic spreadsheet (see [Dual-Ledger Transport Accounting](/blog/dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan) and [ZAFTYS vs Tally for Transport](/compare/zaftys-vs-tally-for-transport)). See our companion [Indian Transport Document Pack guide](/blog/indian-transport-document-pack-loading-slip-challan-pod) for copy-ready printable templates for all five papers alongside the LR, and print free 3-copy LRs with our [LR / Bilty PDF Maker](/free-tools/lr-bilty-generator).",
    ],
  },
  {
    heading: "Honest startup budget & lean desk overhead (zero trucks owned)",
    paragraphs: [
      "A lean solo launch from a home or shared desk costs roughly Rs 9,500-12,500 one-time (entity, Form 1, printer, backup LR pads) using an existing 4-16 GB / 24-32 GB GPU laptop. Adding a physical industrial-belt office deposit, a used laptop/printer, and LLP/Pvt Ltd incorporation brings one-time setup to roughly Rs 83,500-1,04,500 (excluding trip working-capital float).",
      "Baseline fixed monthly desk overhead used in our 50-trip workshop totals Rs 50,000/month: Rs 18,000 small office + Wi-Fi, Rs 18,000 traffic clerk, Rs 6,000 phone/travel/print, Rs 5,000 CA/GST/TDS retainer, Rs 3,000 misc bank/stationery, and Rs 0 software using [ZAFTYS TMS](/zaftys-tms) ($0 Forever Solo - see [pricing](/pricing)) + offline [NAN-C AI](/nan-c) + [TranZfort](/network/tranzfort) free load app (vs Rs 8,000-15,000/month on per-vehicle SaaS). Test your lane break-even with the [Trip Profit Calculator](/free-tools/trip-profit-calculator), [Freight Rate Calculator](/free-tools/freight-rate-calculator), [Diesel Escalation Calculator](/free-tools/diesel-escalation-calculator), and [Freight Factoring Calculator](/free-tools/freight-factoring-calculator).",
    ],
  },
  {
    heading: "First 50 trips unit economics (full worked workshop)",
    paragraphs: [
      "Using illustrative FY 2026-27 assumptions (50 FTL trips/month, Rs 50,000 party freight, Rs 46,000 truck hire, Rs 500/trip leakage, Rs 50,000 desk opex, 80% Day-0 advance + 20% Day-10 POD balance, Net 45-day party credit, 12% p.a. OD interest), a headline Rs 4,000 gross spread shrinks to Rs 1,781 net surplus per trip - only 3.56% of Rs 25.00 lakh gross billing before founder draw and income tax.",
      "True cash break-even including 12% credit interest is 18 trips/month just to pay desk bills (vs 15 if you ignore interest) and 36 trips/month to also fund a Rs 50,000 monthly founder draw. Annualized pre-tax return on the Rs 35.97 lakh float drops from 29.7% p.a. before founder draw to 13.0% p.a. after drawing Rs 50,000/month.",
    ],
    exhibits: ex("First 50 trips unit economics (full worked workshop)"),
  },
  {
    heading: "The working-capital float wall & 50/50 hybrid launch model",
    paragraphs: [
      "New brokers rarely fail from lack of freight - they stall in Month 3 because growth on 45-to-60-day credit exhausts Day-0 advance cash. Cutting party credit from 45 days down to 15 days frees Rs 25.00 lakh in locked cash and adds Rs 25,000/month (Rs 3.00 lakh/year) straight to profit without adding a single truck.",
      "If you lack Rs 36 lakh for a 50-trip Principal launch, run a 50/50 Hybrid mix (25 Principal + 25 Commission-Only trips at Rs 2,000 fee). Working capital drops strictly in half - from Rs 35.97 lakh to Rs 17.98 lakh - while keeping Rs 69,517/month surplus before founder draw.",
    ],
    bullets: [
      "Concentration cap: no single 60-day buyer holds more than 35% of open receivables.",
      "Offer 1% prompt-pay (7-day): Rs 500 on Rs 50,000 beats borrowing for 53 extra days at 18%-24% informal rates.",
      "Price credit days openly: quote separate rates for 15-day vs 45-day payment terms.",
      "Gate the 20% balance strictly on clean stamped POD photo + signed Section 393 TDS declaration.",
      "Use a formal bank OD/CC line rather than high-cost personal loan apps.",
    ],
    exhibits: ex("The working-capital float wall & 50/50 hybrid launch model"),
    subsections: [
      {
        heading: "50/50 Hybrid launch vs 100% Principal vs 100% Commission-Only",
        paragraphs: [
          "Compare monthly cash flow and required bank float side by side across 50 total trips:",
        ],
        exhibits: [
          {
            kind: "table",
            caption: "Monthly economics at 50 trips across three launch mixes (illustrative*)",
            source: "*Assumes Rs 50k desk opex, 12% p.a. OD interest, Rs 3,500 Principal contribution, Rs 2,000 Commission fee.",
            headers: ["Metric (50 trips/mo)", "100% Principal (45d)", "50/50 Hybrid (25P + 25C)", "100% Commission"],
            rows: [
              ["Contribution pre-opex/int.", "Rs 1,75,000", "Rs 1,37,500", "Rs 1,00,000"],
              ["Fixed desk opex", "-Rs 50,000", "-Rs 50,000", "-Rs 50,000"],
              ["Net working capital float", "Rs 35,96,667", "Rs 17,98,333 (-50%)", "~Rs 1,50,000"],
              ["Interest @ 12% p.a.", "-Rs 35,967", "-Rs 17,983", "Rs 0"],
              ["Net surplus (pre-draw/tax)", "Rs 89,033 / mo", "Rs 69,517 / mo", "Rs 50,000 / mo"],
            ],
          },
        ],
      },
      {
        heading: "Overdue buyer escalation path (MSME Samadhaan)",
        paragraphs: [
          "When a corporate buyer drags a 45-day invoice past Day 60 despite clean stamped POD, escalate calmly in three steps: (1) Day 46 polite reminder referencing Trip ID, LR, and ePOD; (2) Day 55 pause new credit dispatches and offer a 2-tranche settlement plan; (3) Day 65 formal demand letter citing your Udyam registration and MSMED Act 2006 Sections 15-16 before lodging an online filing on samadhaan.msme.gov.in.",
        ],
      },
    ],
  },
  {
    heading: "Winning your first 3 anchor parties & first 50 clean trips",
    paragraphs: [
      "Pick 1-2 home corridors (300-1,000 km legs) where you know 15+ direct truck owners instead of promising pan-India coverage on Day 1. Target mid-sized factories dispatching 3-15 trucks/week - they move faster than 6-month Tier-1 procurement committees and gladly test a disciplined new desk with 5 trial loads.",
      "Every Rs 2,500 paid to a second sub-broker destroys 62% of a Rs 4,000 gross spread. Build a loyal core of 15-20 direct owners (paying Day-0 UTR advances honestly), fill overflow and return legs at 0% commission on [TranZfort](/network/tranzfort) (built for [brokerage overflow networks](/use-cases/brokerage-overflow-network) - compare [TranZfort vs BlackBuck & Vahak](/compare/tranzfort-vs-blackbuck-vahak) and read [WhatsApp Load Groups vs Apps](/blog/whatsapp-truck-load-groups-vs-load-apps-india)), and run VAHAN RC + SARATHI DL + live gate photo + [e-Way Bill Validity](/free-tools/eway-bill-validity-calculator) Part B checks before every advance leaves your bank.",
    ],
    subsections: [
      {
        heading: "90-day week-by-week launch roadmap",
        paragraphs: [
          "Days 1-15: lock legal model, incorporate entity, open current account, file Form 1 / Udyam / GST, and test-print all 6 desk papers inside ZAFTYS $0 Solo TMS. Days 16-45: visit 25 mid-sized plants on 1-2 home corridors, run 10-15 trial loads strictly on short credit or commission-only, and build your first 15 direct VAHAN-verified owner contacts. Days 46-90: lock 3 anchor repeat lanes, enforce same-day photo ePODs, track weekly net Rs/trip after interest, and keep party DSO under 30 days.",
        ],
      },
      {
        heading: "Copy-ready plant pitch script (credit-term friendly)",
        paragraphs: [
          "Skip generic 'we provide all India trucks cheaper' pitches. Lead with placement reliability, VAHAN verification, and clean GST/POD paperwork:",
        ],
        exhibits: [
          {
            kind: "callout",
            caption: "First-meeting pitch script for mid-sized industrial dispatchers",
            source: "Customize with your 1-2 home corridors and trial offer.",
            items: [
              {
                title: "Trial-load pitch (5 loads next week)",
                body: "Positions your desk on compliance, photo transparency, and fast billing instead of destructive rate discounting.",
                tone: "teal",
                copyLabel: "Copy plant pitch",
                copyText: `We focus strictly on [Corridor A] and [Corridor B] with direct verified owners - zero double-brokering.
For every truck we place at your gate, you get:
1. Live VAHAN RC, SARATHI DL & driver-beside-plate photo before loading
2. Clean 3-copy GST-compliant LR/Bilty PDF + e-Way Bill Part B match
3. Same-day stamped photo ePOD on unloading (physical copy follows)
Give us 5 trial loads over the next two weeks on 15-day payment terms to prove on-time placement before we quote your monthly lane contract.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "8-step launch process board & 20-point Day-1 audit matrix",
    paragraphs: [
      "Follow this 8-step roadmap from entity setup to 50 clean trips and grade your desk honestly on all 20 controls before scaling past 30 trips/month.",
    ],
    exhibits: ex("8-step launch process board & 20-point Day-1 audit matrix"),
  },
];
