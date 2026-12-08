/** Deep-research exhibits: Incoterms 2020 FOB, CIF, DAP, and DDP.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const incoterms2020Headings = {
  split: "Cost and risk do not transfer at the same moment",
  fob: "FOB: on board the vessel at the named port of shipment",
  cif: "CIF: seller pays freight and minimum insurance, risk stays at origin",
  insurance: "Why CIF insurance stops at Institute Cargo Clauses (C)",
  dap: "DAP: ready for unloading, buyer clears the import",
  ddp: "DDP: seller pays duty, and the importer-of-record problem",
  matrix: "Side-by-side cost, risk, and insurance matrix",
  fca: "Containerized cargo: why ICC points buyers to FCA",
  value: "How US and EU customs value the same shipment",
  named: "The named-place string that belongs on the invoice",
  worked: "An illustrative landed-cost comparison",
  choose: "Choosing the rule before the forwarder is booked",
} as const;

export const incoterms2020Kpis: readonly BlogKpi[] = [
  {
    value: "On board",
    label: "FOB and CIF risk point",
    detail:
      "Under Incoterms 2020, FOB and CIF transfer risk when the goods are on board the vessel at the named port of shipment. Freight payment under CIF does not move that point.",
  },
  {
    value: "Clause (C)",
    label: "CIF minimum insurance",
    detail:
      "CIF requires the seller to obtain cargo insurance at least on Institute Cargo Clauses (C), or similar. CIP was raised to Clauses (A) in Incoterms 2020. CIF was not.",
  },
  {
    value: "Buyer clears",
    label: "DAP import",
    detail:
      "DAP means the seller delivers, ready for unloading, at the named place. The buyer carries import clearance, duty, and VAT.",
  },
  {
    value: "Seller pays duty",
    label: "DDP",
    detail:
      "DDP means the seller clears the import and pays duties. It is the hardest rule to perform without a local importer setup.",
  },
  {
    value: "FCA",
    label: "ICC preference on containers",
    detail:
      "For containerized freight handed to the carrier at a terminal, ICC guidance points to FCA, CPT, or CIP rather than FOB or CIF, because the on-board risk point is late.",
  },
  {
    value: "3 parts",
    label: "A complete Incoterms phrase",
    detail:
      "Rule, named place or port, and the version: FOB Ningbo, Incoterms 2020. A bare FOB, or CIF plus a country, is incomplete.",
  },
] as const;

export const incoterms2020Takeaways = [
  "FOB risk transfers on board at the named port of shipment. The seller exports and loads. The buyer owns ocean freight, insurance, and destination charges.",
  "CIF still transfers risk on board at origin. The seller pays freight and minimum Clause (C) insurance only. Destination THC, customs, and delivery remain the buyer's.",
  "Incoterms 2020 raised CIP insurance to Institute Cargo Clauses (A). CIF stayed at Clauses (C), which is a named-peril cover, not all-risks.",
  "DAP: buyer is importer and pays duty and VAT. DDP: seller pays duty and VAT. VAT recovery is often why buyers refuse DDP.",
  "On container shipments, FCA matches the moment you hand the box to the carrier. FOB waits for 'on board', which is after the terminal has already had the cargo.",
  "Write the rule, the named place, and 'Incoterms 2020' on the contract and on the commercial invoice. Worked dollar tables in this guide are examples.",
] as const;

export const incoterms2020References = [
  "[ICC Incoterms rules](https://library.iccwbo.org/clp/clp-incoterms.htm?AGENT=ICC_HQ): FOB, CIF, DAP, and DDP definitions, including where risk transfers.",
  "[ICC Incoterms 2020 checklist (PDF)](https://library.iccwbo.org/content/clp/Others/incoterms_2020_checklist_2024-update.pdf): flow of costs, risks, and the container guidance toward FCA, CPT, and CIP.",
  "[ICC: Incoterms 2020 versus 2010](https://library.iccwbo.org/clp/clp-incoterms-2020vs2010.htm): CIF remains Clause (C) insurance; CIP moves to Clause (A).",
  "[ICC Guide to Incoterms 2020](https://2go.iccwbo.org/explore-our-products/ebooks/incoterms/icc-guide-to-incoterms-2020.html): the ICC's own commentary on using the rules.",
  "[19 CFR 141.86](https://www.ecfr.gov/current/title-19/chapter-I/part-141/subpart-F/section-141.86): US commercial invoices must itemize freight, insurance, and other charges that affect value.",
  "[CBP: Importing into the United States (PDF)](https://www.cbp.gov/sites/default/files/documents/Importing%20into%20the%20U.S.pdf): how invoice charges feed US customs value.",
  "[ZAFTYS commercial invoice and packing list guide](/blog/commercial-invoice-packing-list-customs-hold-mistakes-guide): how to print the named-place string so the broker can value the entry.",
  "[ZAFTYS demurrage and free-time guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide): destination dwell still sits with the buyer under CIF.",
] as const;

export const incoterms2020Exhibits: Record<string, readonly BlogExhibit[]> = {
  [incoterms2020Headings.split]: [
    {
      kind: "callout",
      caption: "Two transfers, often at two different places",
      source: "ICC Incoterms 2020. Cost allocation and risk transfer are separate columns in every rule.",
      items: [
        {
          title: "Paying for freight is not the same as carrying the loss",
          body: "Under CIF the seller pays the ocean freight. Risk still passes when the goods are on board at the port of shipment.",
          tone: "warm",
        },
        {
          title: "The named place is part of the rule",
          body: "FOB without a port, or DAP without an address, does not tell either party where the columns flip.",
          tone: "navy",
        },
        {
          title: "Insurance is a third column",
          body: "Only CIF and CIP make the seller buy cargo insurance, and they do not buy the same cover.",
          tone: "teal",
        },
      ],
    },
    {
      kind: "flow",
      caption: "Read any rule in this order",
      source: "ICC checklist structure, simplified.",
      items: [
        { title: "1. Mode", body: "FOB and CIF are sea and inland waterway rules. DAP and DDP are any-mode rules." },
        { title: "2. Risk point", body: "Where does loss or damage become the buyer's problem?" },
        { title: "3. Cost point", body: "Which charges has the seller agreed to pay past that risk point?" },
        { title: "4. Customs", body: "Who exports, who imports, and who pays duty?" },
      ],
    },
  ],
  [incoterms2020Headings.fob]: [
    {
      kind: "steps",
      caption: "FOB Ningbo, Incoterms 2020: what each side is doing",
      source: "ICC FOB: delivery and risk when the goods are on board the vessel at the named port of shipment. Seller clears export.",
      items: [
        { title: "Seller exports", body: "Export clearance, origin haulage to the named port, and loading on board." },
        { title: "Risk flips on board", body: "Not at the factory gate, and not when the container entered the terminal, if you actually used FOB." },
        { title: "Buyer books the ship", body: "Ocean freight, insurance if the buyer wants it, destination terminal charges, import clearance, duty, and on-carriage." },
        { title: "Buyer controls the contract of carriage", body: "That is the commercial reason experienced importers ask for FOB or, on containers, FCA." },
      ],
    },
    {
      kind: "table",
      caption: "FOB cost column, in plain charges",
      source: "ICC FOB allocation. Charge names are the ones that show up on ocean invoices.",
      headers: ["Charge", "Typical payer under FOB", "Note"],
      rows: [
        ["Export customs", "Seller", "Seller is the exporter"],
        ["Origin THC and loading on board", "Seller", "Through the on-board point"],
        ["Ocean freight", "Buyer", "Buyer chooses the line"],
        ["Cargo insurance", "Buyer, if purchased", "FOB does not oblige either party to insure"],
        ["Destination THC, D/O, duty, delivery", "Buyer", "Free time is the buyer's negotiation"],
      ],
    },
  ],
  [incoterms2020Headings.cif]: [
    {
      kind: "table",
      variant: "compare",
      caption: "CIF versus the sentence people hear",
      source: "ICC CIF definition and the 2020 checklist. Destination charges are not part of 'freight paid'.",
      headers: ["Belief", "What Incoterms 2020 actually says"],
      rows: [
        ["Seller is responsible until the destination port", "Risk transfers on board at origin"],
        ["Insurance is comprehensive", "Minimum is Institute Cargo Clauses (C), unless the contract upgrades it"],
        ["Destination THC is in the freight", "Buyer pays destination terminal charges unless the contract says otherwise"],
        ["Duty is handled", "Buyer clears import and pays duty"],
        ["Any port in the country is fine", "The named port of destination is required"],
      ],
    },
    {
      kind: "donut",
      caption: "Illustrative CIF price: share of 9,880 (goods 8,200, freight 1,500, Clause (C) premium 180)",
      source: "Pedagogy only. Goods 83 percent, freight 15 percent, premium 2 percent. Risk at sea is still the buyer's.",
      slices: [
        { label: "Goods", value: 83, color: zaftysViz.navy },
        { label: "Freight the seller pays", value: 15, color: zaftysViz.primaryBright },
        { label: "Clause (C) premium", value: 2, color: zaftysViz.warm },
      ],
    },
    {
      kind: "callout",
      caption: "The CIF trap in one sentence",
      source: "ICC: seller pays cost, insurance, and freight; risk transfers when the goods are on board at the named port of shipment.",
      items: [
        {
          title: "You can owe the goods, and a weak policy, before the ship sails past the breakwater",
          body: "Upgrade the cover in the sales contract if you need Institute Cargo Clauses (A), or buy CIP, or buy your own policy under FOB or FCA.",
          tone: "warm",
        },
      ],
    },
  ],
  [incoterms2020Headings.insurance]: [
    {
      kind: "table",
      variant: "compare",
      caption: "Clause (C) versus Clause (A), and which rule requires which",
      source: "ICC note on Incoterms 2020 versus 2010: CIF minimum remains Clauses (C); CIP moves to Clauses (A).",
      headers: ["Cover", "CIF seller's minimum", "CIP seller's 2020 minimum", "Practical gap"],
      rows: [
        ["Institute Cargo Clauses (C)", "Required at least", "Below the CIP minimum", "Named major perils. Not theft, not ordinary water damage, not rough handling as an all-risks cover"],
        ["Institute Cargo Clauses (A)", "Only if the contract upgrades CIF", "Required unless the parties agree otherwise", "All-risks form, still with standard exclusions"],
        ["Who is the insured", "Buyer should be able to claim", "Buyer should be able to claim", "A policy in the seller's name only is a weak CIF performance"],
      ],
    },
    {
      kind: "callout",
      caption: "Do not describe Clause (C) as all-risks",
      source: "Institute cargo clauses are a market form. Incoterms points at them; it does not reprint every exclusion.",
      items: [
        {
          title: "If the damage you fear is wet cartons or pilferage, Clause (C) is the wrong comfort",
          body: "Write 'Institute Cargo Clauses (A), 110 percent of invoice value' into the sales contract when that is what you need. CIF alone does not say that.",
          tone: "navy",
        },
      ],
    },
    {
      kind: "steps",
      caption: "What to demand with the CIF documents",
      source: "ICC CIF insurance duty, turned into a file checklist.",
      items: [
        { title: "The clause", body: "The certificate should say (C) or better. If your contract required (A), (C) is a discrepancy." },
        { title: "The value", body: "Incoterms CIF insurance is at least 110 percent of the contract price, in the contract currency." },
        { title: "The assured", body: "The buyer, or a blank order wording the buyer can claim on." },
        { title: "The voyage", body: "From the named shipment port to the named destination port." },
      ],
    },
  ],
  [incoterms2020Headings.dap]: [
    {
      kind: "flow",
      caption: "DAP warehouse, named street, Incoterms 2020",
      source: "ICC DAP: seller delivers when goods are placed at the buyer's disposal, ready for unloading, at the named place. Buyer clears import.",
      items: [
        { title: "Seller carries the main carriage", body: "And the risk, until the goods are ready for unloading at the named place." },
        { title: "Seller does not unload", body: "Unloading is the buyer's cost and risk unless you agree otherwise." },
        { title: "Buyer imports", body: "Clearance, duty, VAT or GST, and any brokerage the buyer does not ask the seller to arrange as a pure agent." },
        { title: "Name a place a truck can find", body: "A city name is a weak DAP place. Use the street address." },
      ],
    },
    {
      kind: "tiles",
      caption: "When DAP matches the operation",
      source: "Commercial fit, not an ICC ranking.",
      items: [
        { title: "Seller has the freight rate", body: "Cross-border truck or a forwarder the seller already uses, while you still want the import entry in your name." },
        { title: "You reclaim VAT", body: "The import VAT invoice should be in the buyer's name. DAP keeps that path cleaner than DDP." },
        { title: "You do not want the seller's destination agent", body: "If the seller's 'delivered' price hides a destination agent you cannot audit, FOB or FCA is the control rule instead." },
      ],
    },
  ],
  [incoterms2020Headings.ddp]: [
    {
      kind: "table",
      caption: "DDP adds one hard job to DAP",
      source: "ICC DDP: seller clears import and pays duties and taxes. Unloading remains the buyer's unless agreed.",
      headers: ["Job", "DAP", "DDP"],
      rows: [
        ["Main carriage and risk to the named place", "Seller", "Seller"],
        ["Ready for unloading, not unloaded", "Seller delivers that way", "Seller delivers that way"],
        ["Import clearance", "Buyer", "Seller"],
        ["Duty and import VAT or GST", "Buyer", "Seller"],
        ["Who can be importer of record", "Buyer, by design", "Seller, who often cannot be, without a local entity or a formal importer setup"],
      ],
    },
    {
      kind: "callout",
      caption: "DDP is a tax registration problem wearing a freight rule",
      source: "Customs practice in the US, EU, UK, and similar systems: the importer of record is a legal role. Incoterms allocate cost; they do not grant a tax ID.",
      items: [
        {
          title: "If the seller cannot be the importer, do not write DDP",
          body: "Use DAP and a buyer-appointed broker. A seller who 'includes duty' in the price but cannot file the entry has not performed DDP.",
          tone: "warm",
        },
      ],
    },
    {
      kind: "steps",
      caption: "Where DDP can still be the right product",
      source: "Commercial practice for small parcels and for sellers with a real local establishment. Not a recommendation to use DDP on a first FCL.",
      items: [
        { title: "Express parcels with a broker program", body: "The integrator's DDP or duties-paid service is a designed importer chain. Read who the importer of record is." },
        { title: "Seller has a local company", body: "That company holds the EORI, EIN, or equivalent and can recover VAT if the law allows." },
        { title: "Everywhere else", body: "DAP or FCA. Pay duty yourself so the customs value and the VAT invoice stay in your file." },
      ],
    },
  ],
  [incoterms2020Headings.matrix]: [
    {
      kind: "table",
      variant: "compare",
      caption: "FOB, CIF, DAP, DDP on one grid",
      source: "ICC Incoterms 2020. 'Seller pays freight' under CIF does not move the risk column.",
      headers: ["Question", "FOB", "CIF", "DAP", "DDP"],
      rows: [
        ["Mode the rule is written for", "Sea and inland waterway", "Sea and inland waterway", "Any mode", "Any mode"],
        ["Risk transfers", "On board at shipment port", "On board at shipment port", "Named place, ready for unloading", "Named place, ready for unloading"],
        ["Ocean or main freight", "Buyer", "Seller", "Seller", "Seller"],
        ["Cargo insurance duty", "Neither party", "Seller, Clause (C) minimum", "Neither party", "Neither party"],
        ["Export clearance", "Seller", "Seller", "Seller", "Seller"],
        ["Import clearance and duty", "Buyer", "Buyer", "Buyer", "Seller"],
        ["Destination terminal and delivery", "Buyer", "Buyer, beyond the named destination port", "Seller to the named place", "Seller to the named place"],
      ],
    },
    {
      kind: "bars",
      caption: "Buyer-side jobs among four: main freight, insurance obligation, destination charges, import duty",
      source: "Count from the matrix. Export clearance is the seller's on all four rules, so it is not in the count. FOB insurance is not an obligation, but the buyer is the party who buys a policy. DAP and DDP do not oblige insurance.",
      unit: "of 4",
      items: [
        { label: "FOB", value: 4 },
        { label: "CIF", value: 2 },
        { label: "DAP", value: 1 },
        { label: "DDP", value: 0 },
      ],
    },
    {
      kind: "callout",
      caption: "CIF has fewer buyer invoices and the same ocean risk as FOB",
      source: "Risk row of the matrix.",
      items: [
        {
          title: "Do not choose CIF because the risk column looks shorter",
          body: "It is not shorter. You have only outsourced the freight booking and a minimum policy.",
          tone: "teal",
        },
      ],
    },
  ],
  [incoterms2020Headings.fca]: [
    {
      kind: "timeline",
      caption: "Where a container actually changes hands, versus where FOB talks",
      source: "ICC 2020 checklist: containerized cargo is better contracted on FCA, CPT, or CIP. FOB and CIF remain on-board rules.",
      items: [
        { phase: "Factory or CY", title: "You hand the box to the carrier", body: "This is the FCA delivery point if you named that place. Risk can transfer here." },
        { phase: "Terminal dwell", title: "The box is already out of your reach", body: "Under a literal FOB rule, risk is still yours until on board, even though you cannot see the container." },
        { phase: "On board", title: "FOB and CIF delivery", body: "The point those two rules were written for, when cargo is loaded over the ship's rail or on board as the rule states." },
        { phase: "Contract choice", title: "Name FCA at the terminal", body: "You still control the freight booking. You stop carrying a risk you cannot manage inside the terminal." },
      ],
    },
    {
      kind: "table",
      variant: "compare",
      caption: "FOB habit versus FCA on a full container",
      source: "ICC guidance. Many purchase orders still say FOB as commercial shorthand. That shorthand is not the ICC recommendation for containers.",
      headers: ["Topic", "FOB on a container PO", "FCA terminal, Incoterms 2020"],
      rows: [
        ["Risk while the box sits in the CY", "Seller, until on board", "Buyer, after handover to the carrier"],
        ["Who books the ocean freight", "Buyer", "Buyer, if FCA is the only prepaid leg"],
        ["Bill of lading", "On-board B/L matches the rule", "2020 FCA allows the buyer to instruct the carrier to issue an on-board B/L to the seller when a letter of credit needs one"],
        ["What to write", "FOB plus the port, if you truly mean on board", "FCA plus the terminal or the CY address"],
      ],
    },
  ],
  [incoterms2020Headings.value]: [
    {
      kind: "table",
      variant: "compare",
      caption: "Same CIF invoice, two customs-value habits",
      source: "Usual valuation practice: US customs value is a transaction value that deducts international freight and insurance when they were included in the price (see CBP importing guidance and 19 CFR 141.86 charge disclosure). EU customs value generally includes transport and insurance to the EU place of introduction. Confirm the entry with the broker. Figures are illustrative.",
      headers: ["Component on the invoice", "Illustrative USD", "Usual US treatment", "Usual EU treatment"],
      rows: [
        ["Product", "8,200", "In the value", "In the value"],
        ["Ocean freight", "1,500", "Typically deducted if identified", "Typically included to the EU border"],
        ["Insurance", "300", "Typically deducted if identified", "Typically included"],
        ["Duty base illustrated", "8,200 vs 10,000", "About 8,200", "About 10,000"],
      ],
    },
    {
      kind: "bars",
      caption: "Illustrative duty if the rate is 5 percent ad valorem",
      source: "5 percent of the two bases above. Pedagogy, not an HTS rate.",
      unit: "USD duty",
      items: [
        { label: "US-style base 8,200", value: 410 },
        { label: "EU-style base 10,000", value: 500 },
      ],
    },
    {
      kind: "callout",
      caption: "The invoice has to show the split or the broker has to guess",
      source: "19 CFR 141.86(a)(8) requires charges such as freight and insurance to be itemized.",
      items: [
        {
          title: "A single 'CIF total' hides the deduction",
          body: "Print product, freight, and insurance on separate lines. The commercial invoice generator has those subtotals.",
          tone: "navy",
        },
      ],
    },
  ],
  [incoterms2020Headings.named]: [
    {
      kind: "table",
      variant: "scorecard",
      caption: "Complete phrases and incomplete ones",
      source: "ICC: the rule, the named place or port, and the Incoterms version.",
      headers: ["Phrase", "Verdict", "What is missing or right"],
      rows: [
        ["FOB Ningbo, China, Incoterms 2020", "Use", "Rule, port, version"],
        ["CIF Rotterdam, Incoterms 2020", "Use", "Named destination port"],
        ["DAP 1800 Example Road, Long Beach, CA, Incoterms 2020", "Use", "A place a truck can unload"],
        ["FOB", "Do not use", "No port"],
        ["CIF USA", "Do not use", "A country is not a port"],
        ["DDP", "Do not use", "No address, and no check that the seller can import"],
        ["FOB Shanghai Incoterms 2010", "Only if both parties mean 2010", "2020 is the current set. Say which one."],
      ],
    },
    {
      kind: "steps",
      caption: "Put the same string in three places",
      source: "Contract, commercial invoice, and the forwarder instruction.",
      items: [
        { title: "Sales contract", body: "The version you intend. Do not leave the year blank." },
        { title: "Commercial invoice", body: "Same words, plus separated freight and insurance when the rule includes them." },
        { title: "Booking", body: "Freight prepaid or collect must match the rule. A CIF sale booked freight collect is already a dispute." },
      ],
    },
  ],
  [incoterms2020Headings.worked]: [
    {
      kind: "table",
      caption: "Illustrative Rotterdam import of the same goods (example only)",
      source: "Pedagogy. Every dollar is an example so the columns can be compared. It is not a 2026 market rate. Product USD 8,200. Ocean USD 1,500. Insurance USD 300 on Clause (A) or USD 180 on a cheaper Clause (C) policy. Destination terminal and delivery USD 900. Duty at an illustrative 5 percent.",
      headers: ["Cost the buyer actually funds", "FOB example", "CIF example", "DAP example", "DDP example"],
      rows: [
        ["Product", "8,200", "8,200", "Inside seller price", "Inside seller price"],
        ["Ocean freight", "1,500", "In seller price", "In seller price", "In seller price"],
        ["Insurance the buyer relies on", "300 if the buyer buys (A)", "180 of (C) is all the rule requires", "None required", "None required"],
        ["Destination terminal and delivery", "900", "900", "In seller price until the named place", "In seller price"],
        ["Illustrative duty base", "8,200 US-style or 10,000 EU-style", "Same, if freight is identified", "Often the amount the seller invoiced", "Seller pays"],
        ["Who owns damage at sea", "Buyer", "Buyer", "Seller, until the named place", "Seller, until the named place"],
      ],
    },
    {
      kind: "bars",
      caption: "Illustrative cash the buyer still wires under FOB versus CIF, EU-style 5 percent duty",
      source: "FOB: 8,200 + 1,500 + 300 + 900 + 500 duty = 11,400. CIF:  seller's CIF price treated as 8,200 + 1,500 + 180, buyer still pays 900 + 500 duty = 1,400, but has already paid the CIF price inside the supplier invoice. The bar shows buyer-paid destination and duty only for CIF, and the full stack for FOB, so you can see what 'CIF looks cheaper' hides. Both bars are examples.",
      unit: "USD example",
      items: [
        { label: "FOB full buyer stack", value: 11400 },
        { label: "CIF buyer destination + duty", value: 1400 },
      ],
    },
    {
      kind: "callout",
      caption: "The CIF bar is smaller because the freight is hiding in the supplier invoice",
      source: "Same illustrative figures. Compare total cost, not the destination invoice alone.",
      items: [
        {
          title: "Add the supplier invoice back before you celebrate",
          body: "CIF buyer cash in this example is the supplier CIF price (9,880) plus 1,400, which is 11,280, against the FOB stack of 11,400. The gap is the cheaper Clause (C) premium, not a gift. And the sea risk is still the buyer's.",
          tone: "warm",
        },
      ],
    },
  ],
  [incoterms2020Headings.choose]: [
    {
      kind: "tiles",
      caption: "A selection rule you can explain to purchasing",
      source: "ICC mode limits, plus the control points in this guide. EXW is included only as a warning.",
      items: [
        { title: "Container or air, you want control", body: "FCA at the origin terminal or airport. You book the freight. Risk flips when the carrier takes the goods." },
        { title: "Bulk or break-bulk over the ship's side", body: "FOB or CIF can match the operation, because delivery really is on board. Prefer FOB if you want the insurance and the line." },
        { title: "Seller delivers, you import", body: "DAP plus a street address. You pay duty and keep the VAT invoice." },
        { title: "Seller delivers and can legally import", body: "DDP only with a real importer setup. Otherwise it is a stuck entry." },
        { title: "EXW for a foreign buyer", body: "Weak when the buyer cannot clear export. FCA is the safer origin rule in China, India, and similar licensing regimes." },
      ],
    },
    {
      kind: "steps",
      caption: "Before the forwarder is booked",
      source: "Landed-cost calculator for the money, commercial invoice generator for the string.",
      items: [
        { title: "Write the draft phrase", body: "Rule, place, Incoterms 2020." },
        { title: "List who pays each invoice", body: "Origin, freight, insurance, destination, duty. The matrix in this guide is the template." },
        { title: "Model the landed cost", body: "Use your freight, not the illustrative Rotterdam table." },
        { title: "Match prepaid or collect", body: "Then print the phrase on the commercial invoice with freight and insurance split out." },
      ],
    },
  ],
};
