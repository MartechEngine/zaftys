/** Deep-research exhibits: Indian transport document pack (Loading Slip, THC, Advance, Bill, POD).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const docPackKpis: readonly BlogKpi[] = [
  {
    value: "6 linked papers",
    label: "Complete FTL trip folder",
    detail:
      "Loading Slip, LR / Bilty, Truck Hire Challan (THC), Advance Voucher, Freight Tax Invoice, and Stamped POD + Settlement Advice under one Trip ID.",
  },
  {
    value: "Rs 95 vs Rs 6*",
    label: "Paper vs digital PDF per trip",
    detail:
      "*Illustrative 100-trip/month desk drops from Rs 9,500/month (carbon books, prints, Speed-Post POD) to Rs 600/month (Rs 1.07 lakh/year saved).",
  },
  {
    value: "Rs 20L locked*",
    label: "12-day courier POD cash drag",
    detail:
      "*Waiting 12 extra days for postal POD on Rs 50L/month billing locks Rs 20.00L in receivables (Rs 20,000/mo or Rs 2.40L/yr at 12% p.a. OD interest).",
  },
  {
    value: "72 months",
    label: "Mandatory GST retention",
    detail:
      "CGST Act Section 36 requires keeping transport invoices, LRs, and accounts for 72 months from the annual return due date.",
  },
  {
    value: "Sec 393 TDS",
    label: "FY 2026-27 owner declaration",
    detail:
      "Income-tax Act, 2025 Section 393 (migrating legacy 194C): attach signed <=10-goods-carriages nil-TDS declaration + PAN to every THC.",
  },
  {
    value: "Rs 0 PDFs",
    label: "Browser-local no-login tools",
    detail:
      "Generate clean 3-copy A4 or thermal LR/Bilty packs directly on zaftys.com with zero login, and pin photo proofs on TranZfort.",
  },
] as const;

export const docPackTakeaways = [
  "Never run two disconnected numbering series: stamp one Master Trip ID (TRIP-YYYY-MM-XXXX) across all six trip papers so audits take 5 seconds.",
  "Couriered physical POD is the silent working-capital killer: 12 extra days on Rs 50L monthly billing locks Rs 20L in receivables (Rs 2.40L/year at 12% OD).",
  "Attach a signed <=10-goods-carriages nil-TDS declaration + verified PAN (FY 2026-27 Section 393) directly behind the Truck Hire Challan office copy.",
  "Strictly separate the Party Pack (LR + Freight Bill + POD photo) from the Owner Pack (THC + Advance Voucher + Settlement Sheet) so spreads stay private.",
  "Archive digital PDFs alongside required physical copies for 72 months past the GSTR-9 due date under Section 36 of the CGST Act, 2017.",
] as const;

export const docPackReferences = [
  "[Carriage by Road Act, 2007](https://www.indiacode.nic.in) and Carriage by Road Rules, 2011 - Sections 8, 9, 10, 12, 16; Rules 10 & 12(1).",
  "[CGST Act, 2017 & Rules](https://taxinformation.cbic.gov.in) - Section 36 (72-month retention), Rules 46, 48(4) (e-invoicing), 54(3) (GTA particulars), 138/138A (e-Way Bill).",
  "[GST Common Portal](https://www.gst.gov.in) and [NIC e-Way Bill System](https://ewaybillgst.gov.in) - Annexure V/VI filings and Part B updates.",
  "[Income Tax Department - Income-tax Act, 2025](https://incometaxindia.gov.in) - FY 2026-27 Section 393 TDS rules migrating legacy Section 194C.",
  "[Information Technology Act, 2000](https://www.indiacode.nic.in) - Sections 4 & 10A (legal validity of electronic records and contracts).",
  "[Parivahan Sewa (VAHAN / SARATHI)](https://parivahan.gov.in) - pre-gate vehicle and driver verification.",
  "Related ZAFTYS guides: [Lorry Receipt (LR / Bilty) Compliance](/blog/lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3) · [Transit Damage & Shortage Claims](/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide) · [FTL vs PTL in India](/blog/ftl-vs-ptl-freight-services-india-cost-break-even-guide).",
] as const;

export const docPackExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why one trip needs six papers (the serial Trip ID spine)": [
    {
      kind: "table",
      caption: "Six linked papers wrapped around one Master Trip ID (TRP-YYYY-MM-XXXX)",
      source: "Separate Party Receivable pack from Truck-Owner Payable pack at all times.",
      headers: ["Trip stage", "Paper #", "Document", "Sent to", "Confidential?"],
      rows: [
        ["Pre-gate", "01", "Loading Slip / Placement Advice", "Factory gate + Driver + Desk", "Show hire terms only"],
        ["Gate-out", "Ref", "LR / Bilty (Consignment Note)", "Consignor, Consignee, Driver, Office", "Party-facing (hide hire)"],
        ["Post-load", "02", "Truck Hire Challan (THC)", "Truck Owner + Office", "YES - never send to party"],
        ["Day 0", "03", "Advance Cash / Diesel Voucher", "Driver / Owner + Accounts", "YES - owner ledger only"],
        ["Post-POD", "04", "GTA Freight Bill / Tax Invoice", "Party Accounts + CA", "YES - never send to owner"],
        ["Unloading", "05", "Stamped POD + Settlement Advice", "Photo to party; sheet to owner", "Split copies"],
      ],
    },
  ],
  "What bad paperwork costs a 100-trip desk": [
    {
      kind: "donut",
      caption: "Anatomy of Rs 1,00,000 monthly paperwork friction (100 trips/mo, illustrative*)",
      source: "*Illustrative 100-trip/month workshop denominator = Rs 1,00,000. Slices sum to 100%.",
      slices: [
        { label: "Blurry/delayed POD stalling bills (Rs 44,000)", value: 44, color: "#D97706" },
        { label: "Advance / diesel slip disputes (Rs 22,000)", value: 22, color: "#0F172A" },
        { label: "GST/RCM wording rejections (Rs 16,000)", value: 16, color: "#2563EB" },
        { label: "Carbon books, print & courier (Rs 12,000)", value: 12, color: "#64748B" },
        { label: "Missing <=10-truck TDS decl. (Rs 6,000)", value: 6, color: "#0D9488" },
      ],
    },
    {
      kind: "imageGrid",
      caption: "Stationery cost savings and 12-day postal POD cash drag (illustrative*)",
      source: "*Illustrative 100-trip/month billing of Rs 50,00,000. Adjust to your stationery and OD rates.",
      columns: 2,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/doc-pack-paper-vs-pdf.png",
          alt: "Paper vs PDF stat card showing Rs 8,900 saved per month (Rs 1.07L/year) by dropping from Rs 95/trip carbon LR and Speed-Post to Rs 6/trip digital PDF and ePOD photo, with 72-month GST retention",
          caption: "Stat card: Rs 95 paper vs Rs 6 PDF per trip",
        },
        {
          src: "/images/blog/doc-pack-12day-pod-drag.png",
          alt: "Dark formula card showing Rs 50L monthly billing times 12 over 30 days equals Rs 20L locked in receivables, costing Rs 20,000/month or Rs 2.40L/year at 12% p.a. OD interest",
          caption: "Formula card: 12-day courier POD working-capital trap",
        },
      ],
    },
    {
      kind: "bars",
      caption: "Unloading-to-cash cycle on 45-day agreed terms (illustrative days*)",
      source: "*Illustrative billing timeline comparison.",
      unit: " days",
      items: [
        { label: "Postal POD + Manual Bill (D12 mail, D15 bill)", value: 60 },
        { label: "Same-Day ePOD + PDF Pack (D0 photo, D1 bill)", value: 46 },
      ],
    },
    {
      kind: "callout",
      caption: "TDS hit on a single missing <=10-truck declaration (Rs 46,000 THC)",
      source: "Verify exact FY 2026-27 Income-tax Act, 2025 Section 393 non-PAN clause with your CA.",
      items: [
        {
          title: "With signed <=10-truck decl. + PAN",
          body: "Rs 0 TDS deducted at source when valid declaration and verified PAN are pinned to the THC before Day-0 advance.",
          tone: "teal",
        },
        {
          title: "No declaration (PAN verified)",
          body: "1% Individual = Rs 460 or 2% Firm/Co = Rs 920 per trip (50 trips = Rs 23,000 to Rs 46,000 deducted).",
          tone: "navy",
        },
        {
          title: "No PAN furnished",
          body: "Higher statutory non-PAN rate (legacy 20%) = Rs 9,200 hit on a single Rs 46,000 truck hire.",
          tone: "warm",
        },
      ],
    },
  ],
  "Paper #1: Loading Slip / Placement Advice (copy-ready template)": [
    {
      kind: "callout",
      caption: "Copy-ready Loading Slip template",
      source: "Send as PDF or print before the truck reports to the factory security gate.",
      items: [
        {
          title: "Loading Slip / Placement Advice",
          body: "Links Trip ID, Slip No, plant gate reporting slot, VAHAN-verified vehicle/axle/GVW, driver licence, commodity, weight, free detention hours, and required gate documents.",
          tone: "navy",
          copyLabel: "Copy Loading Slip template",
          copyText: `LOADING SLIP / PLACEMENT ADVICE
Company / Broker Name : _________________________  Trip ID : TRP-____-__
Office Address / Ph   : _________________________  Slip No : LS-________
                                                   Date    : __/__/2026

TO (PLANT / CONSIGNOR) : _______________________________________________
LOADING ADDRESS / GATE : _______________________________________________
REPORTING DATE & SLOT  : __/__/2026 | Between __:__ hrs and __:__ hrs

VEHICLE & DRIVER DETAILS (Verified on VAHAN / SARATHI)
  Vehicle Reg. No.     : ________________   Body / Length : ____________
  Rated GVW / Payload  : _____ T / ____ T   No. of Axles  : ____
  Driver Name          : ________________   Mobile No.    : ____________
  Licence No. & Valid  : ________________   Hazchem End.? : [ ] Yes [ ] N/A

CARGO TO LOAD
  Commodity            : ________________   Packages/Qty  : ____________
  Approx. Weight (MT)  : _______ MT         Special Gear  : [ ] 2x Tarp [ ] Chains
  Destination City     : ________________   Unloading Dock: ____________

COMMERCIAL NOTE (Driver Copy - Internal Check Only)
  Agreed Detention Free Time : 24 hrs Load / 24 hrs Unload (After: Rs _____ /day)
  Docs Required at Gate      : RC, Fitness, Permit, Insurance, PUC, DL, e-Way Bill

Dispatched By: ___________________   Driver Sign: _____________________`,
        },
      ],
    },
  ],
  "Paper #2: Truck Hire Challan / THC (copy-ready template)": [
    {
      kind: "callout",
      caption: "Copy-ready Truck Hire Challan (Lorry Hire Memo)",
      source: "Confidential owner-side contract. Never include in the party billing envelope.",
      items: [
        {
          title: "THC / Lorry Hire Memo (owner copy)",
          body: "Captures LR/EWB links, owner PAN & bank details, Section 393 <=10-truck declaration checkbox, shortage terms, hire rate, Day-0 advance, TDS, and POD-gated balance.",
          tone: "warm",
          copyLabel: "Copy THC template",
          copyText: `TRUCK HIRE CHALLAN (LORRY HIRE MEMO) - CONFIDENTIAL OWNER COPY
Broker / GTA Name     : _________________________  Trip ID : TRP-____-__
Address / GSTIN / PAN : _________________________  THC No  : THC-_______
Carriage Reg. (Form 3): _________________________  Date    : __/__/2026

LINKED DOCUMENTS
  LR / Bilty No.      : _______________   e-Way Bill No.  : ____________
  Origin -> Dest.     : _______________ -> _____________________________
  Vehicle Reg. No.    : _______________   Engine/Chassis  : ____________

REGISTERED OWNER / SUPPLIER DETAILS
  Owner / Fleet Name  : ________________________________________________
  PAN (Verified)      : _______________   Mobile          : ____________
  Bank A/c + IFSC     : ________________________________________________
  <=10 Goods Carriages Nil-TDS Decl. (Sec 393, IT Act 2025): [ ] Enclosed [ ] Deduct TDS

CARGO & WEIGHT TERMS
  Commodity           : _______________   Loaded Net Wt   : ______ MT
  Allowed Shortage    : ____ % / ___ kg   Rate of Debit   : Market / Inv. Value

HIRE RATE & PAYMENT SCHEDULE (INR)
  Agreed Total Lorry Hire              : Rs. _______________
  Less: Day-0 Advance (Cash/UTR/Fuel)  : Rs. _______________ (Ref: ________)
  Less: Commission / Hamali (if agreed): Rs. _______________
  Less: TDS (if no valid declaration)  : Rs. _______________
  BALANCE PAYABLE ON CLEAN POD         : Rs. _______________
  Due Days After Stamped POD           : ____ Working Days

KEY CONDITIONS: (1) Balance strictly on clean stamped POD. (2) Detention free ___ hrs load / ___ hrs unload; Rs ____/day after. (3) Valid RC, Fitness, Permit, Insurance, PUC & DL warranted. (4) No unauthorized sub-loading/transshipment. (5) Owner liable for pilferage/wet damage/fault delay.

Authorized Desk Sign: _________________   Owner / Driver Sign: _________________`,
        },
      ],
    },
  ],
  "Paper #3: Advance Cash / Diesel Slip Voucher (copy-ready template)": [
    {
      kind: "callout",
      caption: "Copy-ready Advance / Diesel Slip Voucher",
      source: "Pin the bank UTR screenshot or petrol pump slip directly behind this voucher.",
      items: [
        {
          title: "Trip Advance / Diesel Voucher",
          body: "Separates bank transfer UTR, fuel card/pump slip litres, cash paid at loading (within cash-limit caps), and approved en-route add-ons.",
          tone: "teal",
          copyLabel: "Copy Advance Voucher",
          copyText: `TRIP ADVANCE / DIESEL SLIP VOUCHER
Desk Name             : _________________________  Trip ID : TRP-____-__
Voucher No.           : ADV-____________           Date    : __/__/2026
Linked THC No.        : THC-____________           LR No.  : ___________

PAYEE DETAILS
  Vehicle Reg. No.    : _______________   Driver / Owner  : ____________
  Recipient Mobile    : _______________   Mode: [ ] IMPS/NEFT/UPI [ ] Fuel Card [ ] Pump Slip [ ] Cash

BREAKDOWN (INR)
  1. Bank Transfer Advance             : Rs. ______________ UTR: _____________
  2. Fuel Card / Diesel Slip Issued    : Rs. ______________ Litres: _____ L
     Petrol Pump Name & City           : _____________________________________
  3. Cash Paid at Loading (if any)     : Rs. ______________ (Keep within statutory cash caps)
  4. Approved En-Route Add-on (if any) : Rs. ______________ Reason: __________
  TOTAL ADVANCE PAID (POSTED TO THC)   : Rs. ______________

Driver Thumb/Sign: ____________________   Accounts Approval: _________________`,
        },
      ],
    },
  ],
  "Paper #4: GTA Freight Bill / Tax Invoice (FY 2026-27 template)": [
    {
      kind: "callout",
      caption: "Copy-ready GTA Freight Bill / Tax Invoice (CGST Rules 46 & 54(3))",
      source: "Verify live post-September 2025 CBIC notification text and e-Invoicing IRN applicability on gst.gov.in.",
      items: [
        {
          title: "GTA Tax Invoice (5% RCM / 5% or 18% Forward Charge)",
          body: "Includes SAC 996511, Udyam MSME number, Rule 54(3) consignment note particulars, and exact mandatory RCM or Forward Charge Annexure V declaration.",
          tone: "navy",
          copyLabel: "Copy Freight Bill template",
          copyText: `TAX INVOICE / GTA FREIGHT BILL
Supplier (GTA) Name   : ________________________  Invoice No : INV-_____
Address & State Code  : ________________________  Date       : __/__/26
GSTIN                 : ______________ PAN: _____ Trip ID    : TRP-_____
Udyam Reg. No. (MSME) : ______________ SAC: 996511 e-Inv IRN*: _________

BILL TO (PARTY LIABLE TO PAY FREIGHT)
  Legal Name          : ________________________________________________
  Address & State Code: ________________________  GSTIN : ______________
  Place of Supply     : ______________ (Code: __) Due   : __ Days

CONSIGNMENT PARTICULARS (CGST Rule 54(3))
  LR / Cons. Note No. : ______________ LR Date : __/__/2026
  Consignor Name/GSTIN: ________________________________________________
  Consignee Name/GSTIN: ________________________________________________
  Origin -> Dest.     : ______________ -> ______________________________
  Vehicle Reg. No.    : ______________ e-Way Bill No.: _________________
  Goods Description   : ______________ Gross Wt: ____ MT  Pkgs: ________

CHARGES (INR)                                   Rate       Amount
  Basic Freight Charge                          ______     Rs. _________
  Loading / Unloading / Detention (if taxable)  ______     Rs. _________
  TAXABLE VALUE                                            Rs. _________
  [ ] 5% RCM (Tax paid by Recipient)                       Rs.     0.00
  [ ] 5% Forward Charge (No ITC) - CGST 2.5% + SGST 2.5% / IGST 5%
  [ ] 18% Forward Charge (Full ITC)* - CGST 9% + SGST 9% / IGST 18%
  GRAND TOTAL PAYABLE                                      Rs. _________

MANDATORY GTA DECLARATION (Tick EXACTLY ONE)
  [ ] RCM: "Tax is payable on Reverse Charge Basis by the recipient."
  [ ] FORWARD CHARGE (Annexure V filed on gst.gov.in):
      "We have taken registration under the CGST Act, 2017 and have exercised
       the option to pay tax on services of GTA under forward charge in terms
       of Notification No. 11/2017-CT(Rate) as amended, and have not violated
       the conditions laid down therein."

Bank A/c: _______________ IFSC: ____________ Branch: ___________________
Authorized Signatory (GTA): _______________________
*Post-Sept 2025 GST rationalization - verify live CBIC notification text.`,
        },
      ],
    },
  ],
  "Paper #5: Stamped POD & Balance Settlement Advice (copy-ready template)": [
    {
      kind: "callout",
      caption: "Copy-ready POD (Part A) & Internal Owner Settlement (Part B)",
      source: "Never send Part B (owner settlement / lorry hire) to the corporate buyer.",
      items: [
        {
          title: "POD & Balance Settlement Sheet",
          body: "Part A goes to the unloading dock for specific condition remarks, weighbridge check, and stamp. Part B stays internal to calculate final owner balance after advances, shortage, TDS, and approved extras.",
          tone: "teal",
          copyLabel: "Copy POD & Settlement sheet",
          copyText: `PROOF OF DELIVERY (POD) & BALANCE SETTLEMENT SHEET
[ PART A - RECEIVER / CONSIGNEE SECTION (Photo at Unloading Dock) ]
  Trip ID : TRP-____-__  LR No.: __________  Invoice No.: ______________
  Vehicle : ____________ Arrived: __/__/26 __:__ Unloaded: __/__/26 __:__
  Weight  : Dispatched Net: ____ MT | Received Net: ____ MT | Diff: ___ kg
  Condition (MUST TICK SPECIFICALLY - Avoid blank stamps):
    [ ] Received in GOOD condition, seals intact (Seal #: _____________)
    [ ] Received WITH DAMAGE / SHORTAGE (exact count & photo attached)
        Remarks: _______________________________________________________
  Receiver Name & Mobile: ___________________ Stamp + Sign: ____________

[ PART B - INTERNAL OWNER SETTLEMENT (Never Send to Party!) ]
  Gross Lorry Hire (per THC)       : Rs. _______________
  Less: Total Advances Paid        : Rs. _______________ (ADV Ref: ______)
  Less: Agreed Shortage / Damage   : Rs. _______________ (Approved: _____)
  Less: TDS (if no Sec 393 decl.)  : Rs. _______________
  Add : Approved Detention / Extra : Rs. _______________ (Proof attached)
  NET FINAL BALANCE PAID TO OWNER  : Rs. _______________ UTR: ___________
  Settled Date: __/__/2026   Checked By: ____________  Owner Ack: _______`,
        },
      ],
    },
  ],
  "Print formats, digital archives & the 72-month retention rule": [
    {
      kind: "table",
      caption: "Indian transport print format comparison",
      source: "Always back up thermal receipts as PDF/image immediately to prevent heat fade.",
      headers: ["Format choice", "Best for", "Pros", "Watch out for"],
      rows: [
        ["A4 3-copy laser/inkjet PDF", "Office desks, corporate buyers, GST audits", "Crisp GST text, easy scanning, free PDF maker", "Higher paper use than thermal"],
        ["Thermal 80mm receipt slip", "Busy plant gate windows", "Zero ink, prints in 2 seconds", "Fades in heat/sunlight - save PDF backup"],
        ["Pre-printed carbon LR books", "Power / internet outage backup", "Familiar to drivers and small hubs", "High cost, handwriting errors, zero search"],
        ["Digital timeline + dual backup", "Scaling >30 trips/month", "3-second search by Trip ID, instant ePOD", "Keep local + cloud copy for 72 months"],
      ],
    },
  ],
  "8-step paper-to-pay process board & 20-point audit matrix": [
    {
      kind: "image",
      caption: "6 linked trip papers spine card",
      source: "ZAFTYS master Trip ID documentation architecture.",
      src: "/images/blog/doc-pack-6paper-flow.png",
      alt: "Vertical 4-stage spine card for 6 linked trip papers: Pre-Gate 01 Loading Slip, Gate-Out 02 LR/Bilty plus EWB, Owner Pay 03 THC plus 04 Advance with Sec 393 TDS declaration and UTR, Close-Out 05 Bill plus 06 POD Sheet",
    },
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point document pack audit matrix (score 1-5 each)",
      source: "80-100: audit-proof desk. 55-79: tighten THC TDS & photo PODs. Below 55: high rejection/dispute risk.",
      headers: ["#", "Document / control check", "Pillar", "Score (1-5)"],
      rows: [
        ["1", "One unique Master Trip ID links all 6 documents per load", "Spine & Naming", "___ / 5"],
        ["2", "Party pack strictly separated from Owner pack", "Spine & Naming", "___ / 5"],
        ["3", "Loading Slip issued before truck reports to factory gate", "Pre-Gate & LR", "___ / 5"],
        ["4", "3-copy LR / Bilty PDF matches Rule 10 & CGST Rule 54(3)", "Pre-Gate & LR", "___ / 5"],
        ["5", "e-Way Bill Part B vehicle number verified pre-gate-out", "Pre-Gate & LR", "___ / 5"],
        ["6", "Signed THC / Lorry Hire Memo stored for every market truck", "Owner Pack", "___ / 5"],
        ["7", "Shortage %, detention rate & free hours printed on THC", "Owner Pack", "___ / 5"],
        ["8", "Signed <=10-truck nil-TDS decl. + PAN attached (Sec 393)", "Owner Pack", "___ / 5"],
        ["9", "Every Day-0 advance backed by bank UTR or fuel-card ref", "Owner Pack", "___ / 5"],
        ["10", "Cash vouchers kept strictly under statutory tax caps", "Owner Pack", "___ / 5"],
        ["11", "Freight Bill carries SAC 996511, state code, GSTIN, LR ref", "Party Billing", "___ / 5"],
        ["12", "Exact RCM vs Forward Charge wording per Annexure V status", "Party Billing", "___ / 5"],
        ["13", "e-Invoicing IRN + QR checked if over Rule 48(4) threshold", "Party Billing", "___ / 5"],
        ["14", "Same-day photo POD uploaded before courier copy is posted", "POD & Close", "___ / 5"],
        ["15", "Damaged/short deliveries carry specific qualified remarks", "POD & Close", "___ / 5"],
        ["16", "Owner 20% balance strictly POD-gated + settlement sheet", "POD & Close", "___ / 5"],
        ["17", "Thermal receipts immediately backed up as PDF / image", "Archive & Tech", "___ / 5"],
        ["18", "Consistent file naming searchable in under 10 seconds", "Archive & Tech", "___ / 5"],
        ["19", "Dual backup live for 72-month CGST Section 36 retention", "Archive & Tech", "___ / 5"],
        ["20", "Browser-local PDF tools / ZAFTYS $0 Solo TMS in daily use", "Archive & Tech", "___ / 5"],
      ],
    },
  ],
};
