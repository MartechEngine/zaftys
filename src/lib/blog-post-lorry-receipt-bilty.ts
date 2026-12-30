/** Deep-research post sections & FAQs: Lorry Receipt (LR / Bilty) Compliance & Format Guide. */
import { lrBiltyExhibits } from "@/lib/blog-exhibits-lorry-receipt-bilty";
import type { BlogFaq, BlogSection } from "@/lib/blog-data";

export const lrBiltyFaqs: readonly BlogFaq[] = [
  {
    question: "What is the legal difference between an LR, GR, Consignment Note, and Bilty?",
    answer:
      "In Indian commercial practice, Lorry Receipt (LR), Goods Receipt (GR), Consignment Note, and Bilty refer to the same statutory transport document: Form 8 under Rule 10 of the Carriage by Road Rules, 2011 and the mandatory Consignment Note under CGST Rule 54(3).",
  },
  {
    question: "Is a Lorry Receipt mandatory for claiming GST Input Tax Credit (ITC) on freight?",
    answer:
      "Yes. Under CGST Rule 54(3), a Goods Transport Agency (GTA) must issue a consignment note containing consecutive serial number, vehicle number, gross weight, origin/destination, and the GSTIN of the person liable to pay tax. Missing fields can trigger ITC disallowance.",
  },
  {
    question: "What is the difference between Paid, To Pay, and TBB on a bilty?",
    answer:
      "Paid means the consignor pays freight at origin; To Pay means the consignee pays freight upon delivery; TBB (To Be Billed) is the standard corporate/industrial mode where freight is billed monthly against signed PODs.",
  },
  {
    question: "Why do transporters print 'Said to Contain' on a lorry receipt?",
    answer:
      "When goods arrive in sealed cartons, drums, or containers that the carrier cannot open and count piece-by-piece, 'Said to Contain' records the consignor's declared count while protecting the carrier from inside-package shortage claims when outer seals are intact.",
  },
  {
    question: "How many copies of an LR / Bilty must be issued under Indian law?",
    answer:
      "Under Rule 10 of the Carriage by Road Rules, 2011, a Goods Receipt (Form 8) must be issued in triplicate: Consignor Copy, Consignee Copy, and Driver / Carrier POD Copy.",
  },
  {
    question: "Can I generate a GST-compliant LR / Bilty PDF online without paid software?",
    answer:
      "Yes. ZAFTYS provides a free, zero-login browser-local LR / Bilty PDF Maker (/free-tools/lr-bilty-generator) that creates compliant 3-copy A4 PDFs with zero server upload.",
  },
];

export const lrBiltySections: readonly BlogSection[] = [
  {
    heading: "Why a missing field on a ₹2 paper bilty stalls ₹50,000 freight bills",
    paragraphs: [
      "Walk into any Transport Nagar booking office and you will still see pre-printed carbon books filled out in a hurry with a ballpoint pen: missing consignee GSTIN, blank gross weight, or no mention of who pays GST. When the truck reaches a highway checkpost or the corporate customer's GST audit desk 45 days later, that incomplete bilty becomes a blocked invoice.",
      "An Indian Lorry Receipt (LR / GR / Bilty) is not an informal gate slip. It sits at the intersection of two strict statutes: the **Carriage by Road Act, 2007** (governing goods custody and transit liability) and **CGST Rule 54(3)** (governing GTA invoicing and Input Tax Credit).",
      "Generate a clean, audit-ready 3-copy LR right now in our free [Online LR / Bilty PDF Maker](/free-tools/lr-bilty-generator) while you review every legal requirement below.",
    ],
  },
  {
    heading: "Mandatory fields under CGST Rule 54(3) & Carriage by Road Act, 2007",
    paragraphs: [
      "Under **Section 9 of the Carriage by Road Act, 2007** and **Rule 10 of the Carriage by Road Rules, 2011**, a common carrier must issue a consecutively numbered **Goods Receipt (Form 8)** in triplicate against the consignor's Goods Forwarding Note (**Form 7**). Simultaneously, **CGST Rule 54(3)** requires every Goods Transport Agency (GTA) consignment note to carry specific tax and logistics particulars.",
      "For dangerous or hazardous goods, Rule 10 also mandates printing *'Dangerous and Hazardous goods'* in **red ink** on the upper-left corner of the Goods Receipt - a requirement detailed further in our [Chemical & Hazchem Tanker Guide](/blog/chemical-hazchem-transportation-india-peso-trem-tanker-safety).",
    ],
    exhibits: lrBiltyExhibits["Mandatory fields under CGST Rule 54(3) & Carriage by Road Act, 2007"],
  },
  {
    heading: "LR vs Freight Bill vs Truck Hire Challan: never mix the three",
    paragraphs: [
      "New transport agencies frequently confuse an LR with a Freight Bill, or use an LR to record market-truck hire advances. Mixing these three documents breaks GST compliance and creates accounting chaos.",
      "The **LR** is the dispatch & custody receipt issued at loading. The **Freight Bill** is the tax invoice raised on the paying customer (5% RCM or 18% FCM - see our [GTA GST 2026 Guide](/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide)). The **Truck Hire Challan** is the internal vendor payable sheet tracking attached-truck advances, diesel slips, and POD balance.",
    ],
    exhibits: lrBiltyExhibits["LR vs Freight Bill vs Truck Hire Challan: never mix the three"],
  },
  {
    heading: "Owner Risk vs Carrier Risk, 'Said to Contain' & shortage liability",
    paragraphs: [
      "Sections 10 and 11 of the [Carriage by Road Act, 2007](https://www.indiacode.nic.in/) link carrier liability directly to declared value and risk terms recorded at booking. Checking **Owner Risk** vs **Carrier Risk**, recording invoice value, and printing **'Said to Contain'** on sealed cartons/drums defines whether a transit shortage triggers your customer's Marine ITC-A policy or lands as a full-value debit on the transporter.",
      "For exact Section 16 notice timelines and Rule 12 liability caps, read our [Transit Damage & Cargo Insurance Guide](/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide).",
    ],
    exhibits: lrBiltyExhibits["Owner Risk vs Carrier Risk, 'Said to Contain' & shortage liability"],
  },
  {
    heading: "Paid vs To Pay vs TBB: choosing the right bilty payment mode",
    paragraphs: [
      "Every LR must declare one of three payment terms: **Paid**, **To Pay**, or **TBB (To Be Billed)**. Choosing the wrong mode creates gate-release friction at destination when drivers are held for cash collection on a contracted TBB account.",
    ],
    exhibits: lrBiltyExhibits["Paid vs To Pay vs TBB: choosing the right bilty payment mode"],
  },
  {
    heading: "Three-copy circulation & transitioning from carbon books to A4 / thermal",
    paragraphs: [
      "Rule 10 mandates triplicate issuance so consignor, consignee, and carrier each hold a matching record. Modern transport offices are retiring messy carbon books in favor of two clean digital formats: **A4 PDF** (ideal for industrial FTL, ODC, and TBB corporate files) and **3-inch (80 mm) / 4-inch (100 mm) thermal receipts** (ideal for high-speed PTL/parcel counters).",
      "Start with zero-login browser A4 PDFs in our free [Online LR / Bilty PDF Maker](/free-tools/lr-bilty-generator). Once you dispatch 20+ LRs daily and need saved party GSTINs, auto-numbering, and 3\"/4\" thermal templates, start **ZAFTYS TMS Print Studio** ([/documents](/documents), [/zaftys-tms](/zaftys-tms)) free forever for 1 user (+ unlimited local NAN-C AI) or $79/mo for 5 seats ([/pricing](/pricing)).",
    ],
    exhibits: lrBiltyExhibits["Three-copy circulation & transitioning from carbon books to A4 / thermal"],
  },
  {
    heading: "Eight-step compliant LR / Bilty dispatch checklist",
    paragraphs: [
      "Standardize every booking counter with the 8-step SOP below. Pair your LR with valid Part-B timing via our [e-Way Bill Validity Calculator](/free-tools/eway-bill-validity-calculator), digitize handwritten LR copies offline with [NAN-C AI](/nan-c) (4-16 GB / 24-32 GB GPU, ₹0 per-token cloud API fees locally), and source KYC-verified trucks on [TranZfort](/network/tranzfort) when overflow capacity is needed.",
    ],
    exhibits: lrBiltyExhibits["Eight-step compliant LR / Bilty dispatch checklist"],
  },
];
