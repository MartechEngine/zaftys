/** Deep-research exhibits: Lorry Receipt (LR / Bilty) Compliance & Format Guide (2026).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const lrBiltyKpis: readonly BlogKpi[] = [
  {
    value: "Form 8",
    label: "Carriage by Road Rules, 2011",
    detail:
      "Rule 10 & Sec 9 of Carriage by Road Act, 2007: Goods Receipt issued in triplicate against consignor's Form 7 Forwarding Note.",
  },
  {
    value: "Rule 54(3)",
    label: "CGST Consignment Note",
    detail:
      "Mandates 10 key fields on every GTA LR/Bilty, including vehicle no., gross weight, origin/destination, and GST-liable party GSTIN.",
  },
  {
    value: "3 Copies",
    label: "Statutory LR circulation",
    detail:
      "Consignor Copy (billing/claim proof), Consignee Copy (bank/delivery), and Driver / POD Copy (gate sign-off).",
  },
  {
    value: "Paid / To Pay / TBB",
    label: "Three freight billing modes",
    detail:
      "Paid (origin), To Pay (collected at unloading), and TBB (To Be Billed on periodic corporate freight ledger).",
  },
  {
    value: "3\" & 4\"",
    label: "Thermal vs A4 print formats",
    detail:
      "Modern transport offices replace pre-printed carbon books with zero-login browser A4 PDFs and 80 mm / 100 mm thermal bilties.",
  },
  {
    value: "₹0",
    label: "Browser-local LR PDF Maker",
    detail:
      "Generate 3-copy GST Rule 54(3) LRs locally in /free-tools/lr-bilty-generator with zero login or server data upload.",
  },
] as const;

export const lrBiltyTakeaways = [
  "An Indian Lorry Receipt (LR / GR / Bilty) is simultaneously a receipt of goods (Carriage by Road Act, 2007), a contract of carriage, and a mandatory GST tax-audit document (CGST Rule 54(3)).",
  "Under Rule 10 of the Carriage by Road Rules, 2011, Goods Receipts (Form 8) must be issued in triplicate, carry consecutive serial numbers, and print 'Dangerous and Hazardous goods' in red ink on the upper left corner for hazchem loads.",
  "Missing the vehicle registration number, gross weight, or the GSTIN of the person liable to pay tax on an LR risks e-Way Bill mismatches and Input Tax Credit (ITC) disallowance.",
  "Choosing Owner Risk vs Carrier Risk and printing 'Said to Contain' with declared invoice value protects carriers from unlimited shortage liability under Sections 10-11.",
  "An LR is not a Freight Bill, and neither is a Truck Hire Challan: agencies need all three cleanly separated to prevent double billing and GST errors.",
] as const;

export const lrBiltyReferences = [
  "[Carriage by Road Act, 2007 - Sections 9, 10 and 11 (IndiaCode)](https://www.indiacode.nic.in/): statutory duty to issue a Goods Receipt, carrier liability limits, and declared-value rules.",
  "[MoRTH Carriage by Road Rules, 2011 - Rule 10, Form 7 and Form 8](https://morth.nic.in/): triplicate issuance, consecutive serial numbering, and red-ink hazardous cargo marking.",
  "[CBIC CGST Rules, 2017 - Rule 54(3) and Rule 46](https://cbic-gst.gov.in/): mandatory particulars on a Goods Transport Agency (GTA) consignment note / tax invoice.",
  "[ZAFTYS GTA GST 2026 Guide](/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide) and [ZAFTYS Transit Damage & Cargo Insurance Guide](/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide).",
] as const;

export const lrBiltyExhibits: Record<string, readonly BlogExhibit[]> = {
  "Mandatory fields under CGST Rule 54(3) & Carriage by Road Act, 2007": [
    {
      kind: "table",
      caption: "The 10 mandatory compliance fields on an Indian Lorry Receipt (LR / Bilty)",
      source: "CGST Rules, 2017 Rule 54(3) & Rule 46, combined with Carriage by Road Rules, 2011 Rule 10.",
      headers: ["Field", "Governing Law", "Why Audits Flag It When Blank"],
      rows: [
        ["Consecutive Serial Number & Date", "Rule 54(3) & Rule 10", "Duplicate or unnumbered LRs fail GST & statutory audit"],
        ["Consignor Name, Address & GSTIN", "CGST Rule 54(3)", "Breaks e-Way Bill Part-A linkage and RCM attribution"],
        ["Consignee Name, Address & GSTIN", "CGST Rule 54(3)", "Required to establish delivery destination and ITC chain"],
        ["GSTIN of Person Liable to Pay Tax", "CGST Rule 54(3)", "Clarifies whether Consignor/Consignee (5% RCM) or GTA (FCM) pays GST"],
        ["Vehicle Registration Number", "CGST Rule 54(3)", "Must match e-Way Bill Part-B and VAHAN RC"],
        ["Description & Package Count", "Rule 54(3) & Form 8", "Needed with 'Said to Contain' to bound shortage claims"],
        ["Gross Weight (MT / kg)", "CGST Rule 54(3)", "Verified against plant weighbridge slip and CMVR axle limits"],
        ["Place of Origin & Destination", "CGST Rule 54(3)", "Establishes place of supply (IGST vs CGST+SGST)"],
        ["Declared Value & Risk Basis", "Carriage by Road Sec 10", "Caps carrier liability; separates Owner Risk vs Carrier Risk"],
        ["Hazchem Red-Ink Endorsement (if applicable)", "Carriage by Road Rule 10", "Upper-left red text 'Dangerous and Hazardous goods' mandatory"],
      ],
    },
  ],
  "LR vs Freight Bill vs Truck Hire Challan: never mix the three": [
    {
      kind: "table",
      caption: "Three distinct transport documents and how they work together",
      source: "Indian GTA commercial & GST accounting practice.",
      headers: ["Document", "Issued By -> To", "Legal & Tax Role", "When Generated"],
      rows: [
        [
          "Lorry Receipt (LR / GR / Bilty)",
          "GTA / Transporter -> Consignor & Consignee",
          "Receipt of goods + Contract of carriage (Rule 54(3) note)",
          "At loading gate before truck rolls",
        ],
        [
          "Party Freight Bill (Invoice)",
          "GTA / Transporter -> Paying Party (TBB / Paid)",
          "Tax invoice for freight + detention + 5% RCM or 18% FCM GST",
          "After signed POD (TBB) or at booking (Paid)",
        ],
        [
          "Truck Hire Challan (LHC)",
          "Booking Agency -> Attached Truck Owner / Driver",
          "Payable voucher: Hire − Advance − Diesel − Sec 393 TDS = Balance",
          "At truck placement; settled after clean POD",
        ],
      ],
    },
  ],
  "Owner Risk vs Carrier Risk, 'Said to Contain' & shortage liability": [
    {
      kind: "table",
      variant: "compare",
      caption: "Owner Risk (OR) vs Carrier Risk (CR) under Carriage by Road Act, 2007",
      source: "Carriage by Road Act, 2007 Sections 10-11 and Rule 12.",
      headers: ["Clause / Feature", "Owner Risk (OR)", "Carrier Risk (CR)"],
      rows: [
        ["Primary Insurance Burden", "Consignor's Marine Cargo (ITC-A) policy", "Carrier bears higher statutory transit risk"],
        ["Freight Rate Impact", "Standard market FTL/PTL tariff", "Higher freight / surcharge for risk cover"],
        ["'Said to Contain' Effect", "Protects carrier when boxes are sealed/packed", "Carrier still accountable for intact seals & weight"],
        ["Qualified POD Impact", "Shortage/wet-damage note triggers insurance survey", "Direct recovery claim against carrier ledger"],
      ],
    },
  ],
  "Paid vs To Pay vs TBB: choosing the right bilty payment mode": [
    {
      kind: "tiles",
      caption: "Three freight payment modes on an Indian Lorry Receipt",
      source: "Standard transport office billing workflows.",
      items: [
        {
          title: "PAID (Origin Settlement)",
          body: "Consignor pays freight at booking; driver carries Paid copy so consignee releases truck without cash friction.",
        },
        {
          title: "TO PAY (Destination Collection)",
          body: "Consignee pays freight + GST before unloading. High risk of driver cash-handling delays if unverified.",
        },
        {
          title: "TBB (To Be Billed)",
          body: "Contracted B2B/industrial standard. No cash at gate; transporter raises consolidated monthly Freight Bill against POD.",
        },
      ],
    },
  ],
  "Three-copy circulation & transitioning from carbon books to A4 / thermal": [
    {
      kind: "flow",
      caption: "Triplicate LR lifecycle from loading gate to POD billing closure",
      source: "Carriage by Road Rules, 2011 Rule 10 triplicate circulation.",
      items: [
        {
          title: "Copy 1: Consignor Copy",
          body: "Handed to factory/shipper at gate-out as proof of dispatch and insurance claim baseline.",
        },
        {
          title: "Copy 2: Consignee Copy",
          body: "Sent with driver or via bank/courier for consignee verification at unloading dock.",
        },
        {
          title: "Copy 3: Driver / POD Copy",
          body: "Signed & stamped by consignee at delivery; returns to transport office to unlock Freight Bill & truck balance.",
        },
      ],
    },
    {
      kind: "table",
      variant: "compare",
      caption: "A4 3-Copy Laser/PDF vs 3-Inch / 4-Inch Thermal Bilty Printing",
      source: "ZAFTYS TMS Print Studio & Free LR/Bilty Maker deployment patterns.",
      headers: ["Workflow Factor", "A4 PDF (1-3 Copies)", "3\" (80 mm) / 4\" (100 mm) Thermal"],
      rows: [
        ["Best Use Case", "Industrial FTL, TBB corporate billing, ODC & audit files", "High-volume PTL/parcel counters & highway booking booths"],
        ["Consumable Cost", "₹1.50-₹3.00 per multi-copy set (paper + toner)", "₹0.25-₹0.60 per receipt (zero ink/toner)"],
        ["Speed per Dispatch", "15-25 seconds (print + stamp)", "2-4 seconds instant tear-off"],
        ["Free Tool Support", "Supported in /free-tools/lr-bilty-generator", "Supported in ZAFTYS TMS Print Studio"],
      ],
    },
  ],
  "Eight-step compliant LR / Bilty dispatch checklist": [
    {
      kind: "steps",
      caption: "8-step LR issuance workflow for transport offices and booking clerks",
      source: "ZAFTYS Operations & Print Studio SOP.",
      items: [
        {
          title: "Collect consignor Form 7 / invoice & e-Way Bill",
          body: "Verify consignor/consignee GSTINs and invoice value before typing the LR.",
        },
        {
          title: "Select Paid, To Pay, or TBB and GST liability party",
          body: "Print the exact GSTIN of the party liable under 5% RCM or 18% FCM.",
        },
        {
          title: "Verify vehicle RC and gross weighbridge mass",
          body: "Match LR vehicle number character-for-character with e-Way Bill Part-B.",
        },
        {
          title: "Mark 'Said to Contain' & Owner/Carrier Risk clearly",
          body: "Record package count and declared value; add red hazardous marking if applicable.",
        },
        {
          title: "Generate clean 3-copy PDF in LR/Bilty Maker",
          body: "Use /free-tools/lr-bilty-generator for zero-login browser PDFs or ZAFTYS TMS Print Studio.",
        },
        {
          title: "Hand Consignor & Driver/POD copies before gate-out",
          body: "Never dispatch a truck on a handwritten slip promising 'bilty later'.",
        },
        {
          title: "Capture stamped ePOD photo immediately at unloading",
          body: "Link signed Copy 3 to the trip record so TBB billing and hire balance do not stall.",
        },
        {
          title: "Feed LR into dual-ledger TMS billing",
          body: "Convert completed LRs into GST Freight Bills and settle Truck Hire Challans in ZAFTYS TMS.",
        },
      ],
    },
  ],
};
