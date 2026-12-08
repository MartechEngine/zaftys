/** Deep-research exhibits: commercial invoice and packing list holds.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const commercialInvoiceHeadings = {
  why: "Why paperwork stops cargo before the duty math does",
  cfr: "What 19 CFR 141.86 requires on a US commercial invoice",
  threeDocs: "Commercial invoice, packing list, and proforma are not substitutes",
  hs: "Descriptions and HS or HTS depth by jurisdiction",
  incoterms: "Incoterms named place, freight, and insurance lines",
  weights: "Package counts, net weight, and gross weight must match",
  origin: "Origin, assists, discounts, and samples that are not zero",
  triggers: "Eight operational triggers that slow clearance",
  handoff: "Invoice to packing list handoff",
  audit: "A sixty-second pre-submission audit",
  entry: "How CBP and the broker use the file at entry",
  hold: "What to send when a hold is already open",
} as const;

export const commercialInvoiceKpis: readonly BlogKpi[] = [
  {
    value: "11 fields",
    label: "19 CFR 141.86(a) baseline",
    detail:
      "US invoices must show parties and sale (or shipment) facts, a detailed description, quantities, price or value, currency, itemized charges, rebates, origin, and assists.",
  },
  {
    value: "Per package",
    label: "141.86(e) contents rule",
    detail:
      "The invoice must state in adequate detail what merchandise is in each package. A packing list is still the document terminals and brokers sort by.",
  },
  {
    value: "6 / 10 / 8",
    label: "HS, US HTS, EU CN digits",
    detail:
      "The WCO Harmonized System shares the first 6 digits. US formal entry uses a 10-digit HTSUS code. The EU Combined Nomenclature is 8 digits, with TARIC measures beyond that.",
  },
  {
    value: "Rule + place",
    label: "Incoterms on the invoice",
    detail:
      "ICC practice is the three-letter rule, the named place or port, and the version (Incoterms 2020). 'CIF USA' is not a named place.",
  },
  {
    value: "No $0",
    label: "Samples still need a value",
    detail:
      "141.86 requires a purchase price or, if not sold, a value. A zero line does not give customs a base for duty, VAT, or statistics.",
  },
  {
    value: "English",
    label: "141.86(d) language",
    detail:
      "The invoice and attachments must be in English or carry an accurate English translation adequate for examination and duty.",
  },
] as const;

export const commercialInvoiceTakeaways = [
  "There is no sourced statistic that '70 percent of holds' come from vague descriptions. Vague descriptions, missing classification, broken Incoterms, and weight mismatches are common risk triggers, not a measured share.",
  "19 CFR 141.86 lists what a US commercial invoice must contain, including itemized freight and insurance, country of origin, assists, and the contents of each package.",
  "A proforma is a pre-shipment quote. Entry uses the commercial invoice. 19 CFR 142.3 includes a packing list where appropriate among entry documents.",
  "Put at least the 6-digit HS code on the export invoice. US formal entry needs the 10-digit HTSUS code. EU measures use the Combined Nomenclature and TARIC.",
  "Write the Incoterms 2020 rule and the named place, and split product, freight, and insurance when the rule includes them, so the broker can build the right customs value.",
  "Gross weight is never below net weight. Package count, weights, and quantities must match the invoice, the packing list, and the bill of lading or air waybill.",
] as const;

export const commercialInvoiceReferences = [
  "[19 CFR 141.86](https://www.ecfr.gov/current/title-19/chapter-I/part-141/subpart-F/section-141.86): contents of invoices, including description, charges, origin, assists, English language, and per-package contents.",
  "[19 CFR 141, Subpart F](https://www.ecfr.gov/current/title-19/chapter-I/part-141/subpart-F): invoice types, including when a commercial invoice is required.",
  "[19 CFR Part 142](https://www.ecfr.gov/current/title-19/chapter-I/part-142): entry documentation, including a packing list where appropriate.",
  "[CBP: Importing into the United States (PDF)](https://www.cbp.gov/sites/default/files/documents/Importing%20into%20the%20U.S.pdf): importer guidance on invoice content and the role of packing detail.",
  "[ICC Incoterms rules overview](https://library.iccwbo.org/clp/clp-incoterms.htm?AGENT=ICC_HQ): named-place discipline that belongs on the commercial invoice.",
  "[ZAFTYS Incoterms 2020 comparison](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide): which party pays freight, insurance, and duty under FOB, CIF, DAP, and DDP.",
  "[ZAFTYS chargeable weight formulas](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas): why the packing-list CBM and gross weight must be the figures the carrier will re-measure.",
] as const;

export const commercialInvoiceExhibits: Record<string, readonly BlogExhibit[]> = {
  [commercialInvoiceHeadings.why]: [
    {
      kind: "callout",
      caption: "Holds are a document problem first, a duty problem second",
      source: "Operational pattern. No public CBP series in this guide supports a '70 percent of holds' share. Do not cite one.",
      items: [
        {
          title: "Selectivity systems read the text you typed",
          body: "A description of 'parts' or 'samples' gives the risk engine nothing to match to a tariff line, a PGA flag, or a prior ruling.",
          tone: "navy",
        },
        {
          title: "Three documents, one set of quantities",
          body: "Invoice, packing list, and transport document are compared. A carton-count mismatch stops the file even when the duty rate is obvious.",
          tone: "warm",
        },
        {
          title: "The clock at the terminal does not pause for a rewrite",
          body: "A vague invoice that sits through a query can burn free time. See the demurrage guide before you treat a document hold as free.",
          tone: "teal",
        },
      ],
    },
    {
      kind: "tiles",
      caption: "What 'good enough for the buyer' fails at the border",
      source: "19 CFR 141.86 and broker practice.",
      items: [
        { title: "Buyer-friendly shorthand", body: "Internal SKU names without material, function, or grade." },
        { title: "A price with no charges split", body: "A single DAP total that hides freight, so the broker cannot see the customs value." },
        { title: "A proforma reused as the entry invoice", body: "Quantities and weights from the quote, not from the packed shipment." },
        { title: "A zero line for a warranty part", body: "No transaction value and no substitute value for a non-sale." },
      ],
    },
  ],
  [commercialInvoiceHeadings.cfr]: [
    {
      kind: "table",
      caption: "19 CFR 141.86(a): the minimum story the invoice must tell",
      source: "eCFR 19 CFR 141.86(a)(1) through (a)(11). Paraphrase for operators; the regulation text controls.",
      headers: ["Paragraph", "What must appear", "Operator translation"],
      rows: [
        ["(a)(1)", "Port of entry", "The US port the goods are destined to, not only the foreign load port"],
        ["(a)(2)", "Sale or shipment facts", "When, where, by whom, and to whom. If not a sale, shipper and shipment facts"],
        ["(a)(3)", "Detailed description", "Trade name, grade or quality, and the marks on the packages"],
        ["(a)(4)-(a)(7)", "Quantity, price or value, currency", "Weights and measures, purchase price, or a value if not purchased, and the kind of currency"],
        ["(a)(8)-(a)(9)", "Charges and rebates", "Freight, insurance, commission, packing, and any rebate or drawback, itemized"],
        ["(a)(10)-(a)(11)", "Origin and assists", "Country of origin, and tools, dies, molds, or engineering not already in the price"],
      ],
    },
    {
      kind: "stacked",
      caption: "Share of the 11 baseline paragraphs in 19 CFR 141.86(a)",
      source: "2, 5, 2, and 2 paragraphs, shown as percents of 11. A checklist grouping, not a hold-rate study.",
      items: [
        { label: "Who, where, when", value: 18, color: zaftysViz.navy },
        { label: "What and how much", value: 46, color: zaftysViz.primary },
        { label: "Charges and rebates", value: 18, color: zaftysViz.teal },
        { label: "Origin and assists", value: 18, color: zaftysViz.warm },
      ],
    },
    {
      kind: "callout",
      caption: "Three sentences in 141.86 that shippers skip",
      source: "19 CFR 141.86(d), (e), and (j).",
      items: [
        {
          title: "English, package contents, and a named employee",
          body: "The invoice must be in English or translated, must state what is in each package, and must name a responsible exporter employee who can explain the transaction.",
          tone: "navy",
        },
      ],
    },
  ],
  [commercialInvoiceHeadings.threeDocs]: [
    {
      kind: "table",
      variant: "compare",
      caption: "Three documents, three jobs",
      source: "19 CFR 141 Subpart F; 19 CFR 142.3; commercial practice for proforma invoices.",
      headers: ["Document", "When it exists", "What customs and the terminal use it for"],
      rows: [
        ["Proforma", "Before shipment, for quotes, deposits, or a letter of credit", "Not a substitute for the commercial invoice at formal entry"],
        ["Commercial invoice", "When the goods are sold or shipped at final quantities", "Classification, value, origin, and charges. Required for most formal entries (141.83)"],
        ["Packing list", "When the goods are packed", "Piece count, marks, net and gross weight, dimensions. 142.3 includes it where appropriate"],
      ],
    },
    {
      kind: "flow",
      caption: "The only sequence that keeps the numbers honest",
      source: "Warehouse then documents, not documents then warehouse.",
      items: [
        { title: "1. Pack", body: "Final carton count, weights, and cube are known." },
        { title: "2. Commercial invoice", body: "Quantities, value, Incoterms, and charges match what was packed." },
        { title: "3. Packing list", body: "Each package's contents, marks, net, gross, and dimensions." },
        { title: "4. Transport document", body: "Bill of lading or air waybill piece count and weight copied from the packing list, not from the proforma." },
      ],
    },
  ],
  [commercialInvoiceHeadings.hs]: [
    {
      kind: "ranges",
      caption: "How many digits the other side of the border actually files",
      source: "WCO Harmonized System (6 digits shared). US HTSUS statistical reporting is 10 digits. EU Combined Nomenclature is 8 digits; TARIC adds measure codes.",
      items: [
        { label: "Export invoice minimum that travels", detail: "Shared HS heading and subheading. Enough for a carrier security filing to start.", low: 6, high: 6, suffix: " digits" },
        { label: "EU Combined Nomenclature", detail: "The 8-digit CN code. TARIC can extend it for duty and measures.", low: 8, high: 10, suffix: " digits" },
        { label: "US formal entry", detail: "10-digit HTSUS code on the entry, even if the commercial invoice showed only 6.", low: 10, high: 10, suffix: " digits" },
      ],
    },
    {
      kind: "table",
      variant: "compare",
      caption: "Description quality: what fails screening versus what a broker can classify",
      source: "19 CFR 141.86(a)(3) detailed-description standard. Examples are illustrative wording, not rulings.",
      headers: ["Weak line", "Why it stalls", "Replacement that can be classified"],
      rows: [
        ["Parts", "No function, no material", "Hydraulic pump housing, cast iron, for excavator model X, unfinished"],
        ["Samples", "No value basis, no identity", "Woven cotton T-shirts, men's, sample, value for customs only"],
        ["Gifts / no commercial value", "Zero is not a value", "Same description plus wholesale value and a non-resale note"],
        ["Model ZX-4", "Internal SKU only", "ZX-4 lithium-ion battery pack, 48 V, 20 Ah, for e-bikes"],
      ],
    },
    {
      kind: "callout",
      caption: "EU security filings punish vague text early",
      source: "EU ICS2 operational practice: entry summary data expects an HS commodity code, commonly at least 6 digits, and a plain-language description. Confirm the filing party's data element list.",
      items: [
        {
          title: "A 6-digit code without a noun still fails a human review",
          body: "Digits and description do different jobs. The code proposes a heading. The description lets the officer test whether the heading is honest.",
          tone: "teal",
        },
      ],
    },
  ],
  [commercialInvoiceHeadings.incoterms]: [
    {
      kind: "table",
      caption: "Which money lines the invoice should split, by rule",
      source: "ICC Incoterms 2020 cost split. Valuation practice: the US usually deducts international freight from a CIF-type price; many other customs authorities add freight and insurance up to the border. Confirm with the broker.",
      headers: ["Rule on the invoice", "Product value", "International freight", "Insurance", "Named place example"],
      rows: [
        ["EXW or FOB", "Yes", "Usually excluded", "Usually excluded", "FOB Ningbo, China, Incoterms 2020"],
        ["CFR or CPT", "Yes", "Show separately", "Only if you bought it", "CFR Rotterdam, Incoterms 2020"],
        ["CIF or CIP", "Yes", "Show separately", "Show separately", "CIF Rotterdam, Incoterms 2020"],
        ["DAP or DDP", "Yes", "Show separately if known", "Show separately if known", "DAP plus a street address, Incoterms 2020"],
      ],
    },
    {
      kind: "donut",
      caption: "Illustrative CIF invoice: share of a USD 10,000 total",
      source: "Pedagogy only. Product 8,200 (82 percent), freight 1,500 (15 percent), insurance 300 (3 percent). Not a lane rate.",
      slices: [
        { label: "Product", value: 82, color: zaftysViz.navy },
        { label: "International freight", value: 15, color: zaftysViz.primaryBright },
        { label: "Insurance", value: 3, color: zaftysViz.teal },
      ],
    },
    {
      kind: "callout",
      caption: "A country is not a named place",
      source: "ICC Incoterms: the rule plus the named port or place plus the version.",
      items: [
        {
          title: "Reject 'CIF USA' and bare 'FOB'",
          body: "Name the port or the address. The commercial invoice generator has fields for the rule and the named place so the PDF matches the contract.",
          tone: "warm",
        },
      ],
    },
  ],
  [commercialInvoiceHeadings.weights]: [
    {
      kind: "table",
      variant: "scorecard",
      caption: "One shipment, three documents: the match test",
      source: "Broker and terminal comparison practice. Figures are an illustration of a consistent file.",
      headers: ["Field", "Commercial invoice", "Packing list", "Bill of lading or AWB"],
      rows: [
        ["Packages", "24 cartons", "24 cartons, marks listed", "24"],
        ["Quantity", "1,200 pieces", "1,200 pieces by carton", "As declared"],
        ["Net weight", "Optional if not statutory", "960 kg", "May be omitted"],
        ["Gross weight", "1,080 kg", "1,080 kg", "1,080 kg"],
        ["CBM", "If used for freight", "4.20 CBM outer", "If the carrier rated on measure"],
      ],
    },
    {
      kind: "bars",
      caption: "A gross-versus-net check that should never invert",
      source: "Illustration: net product 960 kg, packing 120 kg, gross 1,080 kg. If gross is below net, the file is wrong.",
      unit: "kg",
      items: [
        { label: "Net product", value: 960 },
        { label: "Packing and pallets", value: 120 },
        { label: "Gross", value: 1080 },
      ],
    },
    {
      kind: "callout",
      caption: "Chargeable weight is not gross weight",
      source: "Carrier DIM rules. See the chargeable-weight guide.",
      items: [
        {
          title: "Do not copy volumetric kilograms into the gross-weight box",
          body: "Gross is what the scale reads, including packaging. Volumetric weight is a rating construct. Mixing them creates a false discrepancy with the terminal weight.",
          tone: "navy",
        },
      ],
    },
  ],
  [commercialInvoiceHeadings.origin]: [
    {
      kind: "tiles",
      caption: "Four value facts that are not optional on a US invoice",
      source: "19 CFR 141.86(a)(10), (a)(11), (g), and (a)(6).",
      items: [
        { title: "Country of origin", body: "Of the merchandise, not only the port of export. A third-country transshipment does not rewrite origin." },
        { title: "Assists", body: "Dies, molds, tools, and engineering supplied for production and not already in the price. US-furnished goods or services are excluded from this assist disclosure." },
        { title: "Every discount", body: "141.86(g): each discount from list or base price that has been or may be allowed, by class of merchandise." },
        { title: "A value for non-sales", body: "If there is no purchase, declare the usual wholesale value. State that the figure is for customs purposes." },
      ],
    },
    {
      kind: "steps",
      caption: "How to declare a no-charge sample without a zero",
      source: "19 CFR 141.86(a)(5) and (a)(6). Wording is operational, not a ruling template.",
      items: [
        { title: "Identify the goods", body: "Material, function, and quantity. 'Samples' alone is not a description." },
        { title: "Pick a value", body: "The price the seller would receive in ordinary wholesale quantities, in the currency of that trade." },
        { title: "Say why money is not moving", body: "Warranty replacement, or sample not for resale. Keep the value on the line." },
        { title: "Match the packing list", body: "The zero-price commercial story still has weight, pieces, and marks." },
      ],
    },
  ],
  [commercialInvoiceHeadings.triggers]: [
    {
      kind: "table",
      caption: "Eight triggers that produce questions, without a fake frequency rank",
      source: "Operational list drawn from 141.86 gaps and document-match failures. Order is a review sequence, not a statistical ranking.",
      headers: ["Trigger", "What the officer or broker cannot do", "Fix before filing"],
      rows: [
        ["Vague description", "Test the tariff line", "Noun, material, function, grade"],
        ["Missing or short classification", "Pick a rate", "6 digits on the invoice; 10-digit HTSUS for US entry"],
        ["Bare Incoterm", "Know the customs value base", "Rule, named place, Incoterms 2020"],
        ["Freight buried in one total", "Deduct or add freight correctly", "Separate product, freight, insurance"],
        ["Weight mismatch", "Trust the manifest", "One gross weight across invoice, packing list, and B/L"],
        ["Gross below net", "Accept the pack", "Reweigh and correct"],
        ["Origin blank", "Apply marking or trade remedies", "Country of origin on every line that differs"],
        ["Zero value", "Assess duty or VAT", "Wholesale value plus a non-sale note"],
      ],
    },
    {
      kind: "flow",
      caption: "Review order that catches the eight before the carrier cutoff",
      source: "Desk sequence. No step is optional because an earlier step 'looked fine'.",
      items: [
        { title: "Description and classification", body: "Can a stranger name the good and a heading?" },
        { title: "Parties, origin, Incoterms", body: "Seller, buyer, origin, rule, named place." },
        { title: "Money", body: "Price, currency, discounts, assists, freight, insurance." },
        { title: "Pack", body: "Pieces, marks, net, gross, cube, against the draft transport document." },
      ],
    },
  ],
  [commercialInvoiceHeadings.handoff]: [
    {
      kind: "steps",
      caption: "Build both PDFs from one set of facts",
      source: "ZAFTYS commercial invoice generator hands exporter, consignee, invoice reference, and lines to the packing list generator in the browser. Trade data is not uploaded to a ZAFTYS account.",
      items: [
        { title: "Finish the commercial invoice", body: "Parties, Incoterms and named place, currency, line descriptions, quantities, and separated charges." },
        { title: "Generate the matching packing list", body: "The handoff copies the shared header and lines so the invoice number cannot drift." },
        { title: "Add pack facts the invoice does not own", body: "Carton marks, net and gross by package, and outer dimensions." },
        { title: "Export both PDFs", body: "Check that package totals and gross weight are identical, then send them with the booking." },
      ],
    },
    {
      kind: "callout",
      caption: "One invoice number, two files",
      source: "Tool behavior: matching packing list from the commercial invoice screen.",
      items: [
        {
          title: "Do not retype the consignee",
          body: "Retyping is how 'Ltd' becomes 'Limited' and how a carton count changes by one. Use the handoff, then only add weights and cube.",
          tone: "teal",
        },
      ],
    },
  ],
  [commercialInvoiceHeadings.audit]: [
    {
      kind: "steps",
      caption: "Sixty-second check before the broker or carrier portal locks",
      source: "Mapped to 19 CFR 141.86 and the document-match tests in this guide.",
      items: [
        { title: "Noun and material on every line", body: "No 'parts', 'goods', or 'samples' standing alone." },
        { title: "At least 6 HS digits and an origin", body: "Add the destination's full code in the broker instruction if it is not on the face." },
        { title: "Incoterms plus named place", body: "Three-letter rule, place, and 'Incoterms 2020'." },
        { title: "Charges split when the rule includes them", body: "Freight and insurance visible, not trapped inside one number." },
        { title: "Packages, quantities, gross weight", body: "Identical on invoice, packing list, and the draft bill of lading or air waybill." },
        { title: "Gross at least net, on every row", body: "And a non-zero customs value on samples and warranty parts." },
        { title: "IDs and a named contact", body: "EORI, EIN, or IEC where the lane requires them, plus the employee named under 141.86(j) for US-bound invoices." },
      ],
    },
    {
      kind: "tiles",
      caption: "IDs that belong in the header when the lane uses them",
      source: "Lane practice. The identifier does not replace the 141.86 fields.",
      items: [
        { title: "United States", body: "Importer of record number (often an EIN) and consignee, plus the foreign shipper." },
        { title: "European Union", body: "EORI of the importer. The customs representative cannot invent it on the invoice." },
        { title: "India", body: "IEC of the importer on India-bound commercial sets. GST treatment is a broker question, not a blank line." },
        { title: "Everyone", body: "A human name, not a shared inbox alone, who can explain the price." },
      ],
    },
  ],
  [commercialInvoiceHeadings.entry]: [
    {
      kind: "flow",
      caption: "From your PDF to an entry summary",
      source: "19 CFR 141.83 (invoice at entry) and 19 CFR 142.3 (entry documentation). Simplified for shippers.",
      items: [
        { title: "Carrier or broker receives the set", body: "Commercial invoice, packing list where appropriate, and the transport document." },
        { title: "Broker builds the entry", body: "10-digit HTSUS for a US formal entry, value adjustments, and origin." },
        { title: "CBP selectivity", body: "May release, examine, or request a better description or a proof of value." },
        { title: "Examination needs the pack", body: "Marks and per-package contents from 141.86(e) tell the officer which carton to open." },
      ],
    },
    {
      kind: "callout",
      caption: "141.86(e) is stricter than 'we attached a spreadsheet'",
      source: "19 CFR 141.86(e): the invoice must state in adequate detail what is in each package. 141.86(i) allows required information on an attachment.",
      items: [
        {
          title: "An attachment counts if it travels with the invoice",
          body: "A packing list that is actually filed with the invoice can carry the per-package detail. A list that stays in the shipper's inbox does not.",
          tone: "navy",
        },
      ],
    },
  ],
  [commercialInvoiceHeadings.hold]: [
    {
      kind: "timeline",
      caption: "Response order when the entry is already stopped",
      source: "Broker practice. Deadlines come from the query, not from this guide.",
      items: [
        { phase: "Hour 0", title: "Read the question literally", body: "Description, value, origin, or a mismatch. Do not send a new invoice that changes unrelated facts." },
        { phase: "Same day", title: "Send the evidence that already existed", body: "Purchase order, payment, spec sheet, and the packing photos. A rewritten description should match the goods, not improve them." },
        { phase: "If weights differ", title: "Reweigh or explain the pack", body: "State which document was wrong. Correct the packing list and, if the gross weight on the bill must change, involve the carrier." },
        { phase: "If free time is running", title: "Tell the operations desk", body: "A customs query does not, by itself, stop demurrage. Track the terminal clock in parallel." },
      ],
    },
    {
      kind: "table",
      caption: "What to attach, by question type",
      source: "Typical broker requests. Not a CBP form list.",
      headers: ["Question", "Useful attachment", "What makes it worse"],
      rows: [
        ["What is it?", "Spec sheet, photo, material declaration", "A new marketing name that conflicts with the invoice"],
        ["Why this value?", "Contract, purchase order, proof of payment", "A second invoice with a different price and no explanation"],
        ["Why this origin?", "Origin certificate or manufacturer statement you already hold", "A certificate dated after the query that contradicts the invoice"],
        ["Weights do not match", "Weighbridge ticket and revised packing list", "Silent edits to only one of the three documents"],
      ],
    },
  ],
};
