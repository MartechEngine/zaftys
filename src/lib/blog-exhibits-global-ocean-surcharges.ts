/** Deep-research exhibits: ocean freight surcharge glossary.
 * Spaced hyphens only. Dollar bands are illustrative carrier economics, not a global statute.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const oceanSurchargesKpis: readonly BlogKpi[] = [
  {
    value: "All-in",
    label: "The only comparable quote",
    detail:
      "Base ocean plus bunker, peak, GRI, origin and destination THC, security, and filing fees. Linehaul alone is not a decision.",
  },
  {
    value: "USD 290",
    label: "Worked quote reversal",
    detail:
      "Illustrative Shenzhen to Hamburg 40ft: a USD 2,150 base ended USD 290 above a USD 2,950 all-in once the extras were added.",
  },
  {
    value: "No statute price",
    label: "BAF, GRI, PSS, CAF",
    detail:
      "Amounts are carrier tariffs and contracts. Maersk publishes definitions. It does not publish a universal dollar.",
  },
  {
    value: "THC split",
    label: "FOB versus CIF",
    detail:
      "Origin THC follows the seller on FOB and CIF. Destination THC stays with the buyer on ordinary FOB and CIF unless the contract says landed.",
  },
  {
    value: "Gate-in or ETD",
    label: "Write the validity anchor",
    detail:
      "A GRI dated the 1st can apply or not depending on whether the quote is tied to gate-in or to on-board date. Ask in writing.",
  },
  {
    value: "Per B/L",
    label: "AMS, docs, delivery order",
    detail:
      "Filing and document fees are often once per bill of lading, not once per container. Three boxes on one bill should not triple them.",
  },
] as const;

export const oceanSurchargesTakeaways = [
  "There is no global law that sets BAF, GRI, PSS, or CAF amounts. Compare all-in totals, and keep every line either inside the all-in or listed beside it.",
  "BAF tracks bunker cost. LSS and EBS are the add-ons to watch for double counting against an already VLSFO-based BAF. PSS is seasonal capacity, not fuel.",
  "THC, ISPS, and advance manifest filing (AMS, ENS, ACI) are per-box or per-bill pass-throughs. Negotiate admin markups. Do not expect the port's crane tariff to move.",
  "Incoterms 2020 decide who is invoiced. They do not cap the charge. Ordinary CIF still leaves destination THC and the delivery order with the buyer.",
  "Ask whether validity is gate-in or on-board. A box gated in before a GRI and sailed after it can be priced either way.",
  "On CIF-duty destinations, freight and these surcharges enter the customs value. On a US transaction-value entry, international freight is generally outside ad valorem duty.",
] as const;

export const oceanSurchargesReferences = [
  "[Maersk surcharge glossary](https://www.maersk.com/support/glossaries/surcharge-definition): carrier definitions for bunker, peak season, emergency bunker, and terminal handling. Formulas and amounts stay on the tariff for that trade.",
  "[ICC Incoterms rules overview](https://library.iccwbo.org/clp/clp-incoterms.htm?AGENT=ICC_HQ): who pays main carriage and destination charges. Not a rate sheet.",
  "[ZAFTYS Incoterms 2020 comparison](/blog/incoterms-2020-fob-vs-cif-vs-dap-vs-ddp-comparison-guide): FOB, CIF, DAP, and DDP cost and risk, including why CIF still surprises on destination THC.",
  "[ZAFTYS LCL versus FCL break-even](/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide) and [demurrage guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide): all-in mode choice, then the free-time clock after the box arrives.",
  "Dollar ranges in this guide (GRI, PSS, BAF, THC, ETS) are illustrative 2024-2026 market bands for teaching an audit. Re-price the live quote. Do not treat a worked Shenzhen to Hamburg table as a tariff.",
] as const;

export const oceanSurchargesExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why a base ocean rate is not an all-in quote": [
    {
      kind: "donut",
      caption: "Illustrative Forwarder A: how much of a USD 3,690 buyer invoice was hiding behind a USD 2,150 base",
      source: "Worked Shenzhen to Hamburg 40ft in this guide. Teaching numbers, not a sailing.",
      slices: [
        { label: "Base ocean", value: 2150, color: zaftysViz.navy },
        { label: "BAF, LSS, ETS, PSS", value: 1015, color: zaftysViz.warm },
        { label: "DTHC, ISPS, filing, docs", value: 525, color: zaftysViz.teal },
      ],
    },
    {
      kind: "callout",
      caption: "Build the audit in this order",
      source: "No single statute fixes the dollars. The discipline is the line list.",
      items: [
        { title: "Base ocean", body: "The number in the subject line of the email. Necessary, not sufficient.", tone: "navy" },
        { title: "Trade surcharges", body: "BAF, LSS or EBS, PSS, GRI, CAF, and any ETS line for an EU call.", tone: "warm" },
        { title: "Terminal and paperwork", body: "Origin THC, destination THC, ISPS, AMS or ENS, VGM admin, documentation, delivery order.", tone: "teal" },
      ],
    },
  ],
  "GRI, PSS, BAF, EBS, LSS, and CAF in plain language": [
    {
      kind: "table",
      caption: "Variable trade surcharges: what moves them, and whether a contract can touch them",
      source: "Definitions aligned to carrier glossaries such as Maersk's. Ranges are illustrative per 40ft, not a filing.",
      headers: ["Code", "What it is", "Illustrative 40ft band", "Negotiation reality"],
      rows: [
        ["GRI", "A general increase in the base rate on a trade", "USD 200 to 1,000", "Often softened in a weak week. Contracts may be exempt"],
        ["PSS", "Temporary peak or disruption capacity charge", "USD 250 to 1,500", "Cap it in a service contract if you have volume"],
        ["BAF", "Bunker adjustment, usually indexed", "USD 180 to 650", "Formula-linked. Argue the formula, not a one-off waiver"],
        ["EBS", "Emergency bunker on top of the quarterly BAF", "USD 100 to 350", "The line to refuse when BAF already tracks VLSFO"],
        ["LSS", "Low-sulphur fuel compliance adder", "USD 50 to 180", "Often already inside a modern BAF. Do not pay it twice"],
        ["CAF", "Currency adjustment versus the tariff currency", "About 2 to 8 percent of base", "Quoting all-in in USD removes it"],
      ],
    },
    {
      kind: "ranges",
      caption: "Illustrative scale of the four lines that move a spot quote month to month",
      source: "Same bands as the table, per FEU, for visual comparison.",
      items: [
        { label: "BAF", detail: "Indexed bunker", low: 180, high: 650, suffix: "USD/FEU" },
        { label: "GRI", detail: "Announced base increase", low: 200, high: 1000, suffix: "USD/FEU" },
        { label: "PSS", detail: "Season or disruption", low: 250, high: 1500, suffix: "USD/FEU" },
        { label: "EBS", detail: "Only if it is truly outside BAF", low: 100, high: 350, suffix: "USD/FEU" },
      ],
    },
  ],
  "Terminal, security, and filing fees: THC, ISPS, AMS, ENS, and VGM": [
    {
      kind: "tiles",
      caption: "Pass-throughs that belong on the quote even when they are not 'ocean freight'",
      source: "Maersk glossary for THC. ISPS is the SOLAS port-security framework's commercial recovery. Filing fees follow the destination's advance-manifest regime. Amounts are illustrative.",
      items: [
        { title: "OTHC and DTHC", body: "Gantry, yard, and gate at each end. Often USD 250 to 550 per container per side. The port tariff moves slowly. The forwarder admin fee on top of it is the negotiable slice." },
        { title: "ISPS", body: "A small per-container or per-bill security recovery, often about USD 15 to 35. Treat it as a pass-through." },
        { title: "AMS, ENS, ACI", body: "US, EU, and Canada advance manifest. Typically once per bill, about USD 30 to 45, not once per box." },
        { title: "VGM admin", body: "SOLAS still requires the verified gross mass. The USD 15 to 35 admin fee some forwarders add is separate from the legal duty to declare weight." },
        { title: "PCS", body: "Port congestion, when a carrier publishes one. Temporary. Ask which port and which dates." },
        { title: "Documentation and D/O", body: "Bill of lading and delivery-order release. Per bill. A 'doc fee' with no tariff item is the first markup to challenge." },
      ],
    },
    {
      kind: "stacked",
      caption: "Illustrative local-charge stack on one 40ft, one bill of lading",
      source: "Teaching totals from the bands above: DTHC 360, ISPS 25, ENS 35, docs and D/O 105. Not a Hamburg tariff.",
      items: [
        { label: "Destination THC", value: 360, color: zaftysViz.navy },
        { label: "ISPS", value: 25, color: zaftysViz.teal },
        { label: "ENS filing", value: 35, color: zaftysViz.primaryBright },
        { label: "Docs and delivery order", value: 105, color: zaftysViz.warm },
      ],
    },
  ],
  "Worked Shenzhen to Hamburg quote: low base versus true all-in": [
    {
      kind: "table",
      variant: "compare",
      caption: "One 40ft high cube, FOB Shenzhen, buyer pays destination",
      source: "Illustrative. Forwarder A base USD 2,150 plus listed extras = USD 3,690. Forwarder B all-in USD 2,950 plus DTHC and docs = USD 3,400.",
      headers: ["Charge", "A. Low base", "B. Transparent all-in"],
      rows: [
        ["Base ocean or all-in ocean", "USD 2,150", "USD 2,950 including BAF, LSS, PSS"],
        ["BAF", "USD 420", "Included"],
        ["LSS + ETS", "USD 195", "Included"],
        ["PSS", "USD 400", "Included"],
        ["Destination THC", "USD 360", "USD 340"],
        ["ISPS, ENS, docs, D/O", "USD 165", "USD 110"],
        ["Buyer total", "USD 3,690", "USD 3,400"],
      ],
    },
    {
      kind: "bars",
      caption: "The cheaper-looking base is the more expensive invoice",
      source: "Same worked quote. Difference USD 290 in favour of the higher headline rate.",
      unit: "USD",
      items: [
        { label: "A headline base", value: 2150 },
        { label: "A true total", value: 3690 },
        { label: "B headline all-in", value: 2950 },
        { label: "B true total", value: 3400 },
      ],
    },
  ],
  "How announced GRIs, peak season, and bunker formulas move": [
    {
      kind: "timeline",
      caption: "A typical month on a spot Asia lane (pattern, not a regulation)",
      source: "Carriers often announce GRIs around the 1st and the 15th. There is no universal statute that fixes the dollar or requires every trade to file the same way.",
      items: [
        { phase: "Announcement", title: "GRI is an asking price", body: "A published increase can be mitigated or withdrawn when vessels are light. Do not accrue the full announcement until the booking confirmation shows it." },
        { phase: "1st and 15th", title: "Why quotes die in two weeks", body: "Spot validity of 14 to 30 days matches how fast capacity and announcements move. A quote with no anchor date is not a quote." },
        { phase: "Quarter", title: "BAF resets on an index", body: "Major lines tie bunker to a VLSFO basket. Your contract should name the index, the review month, and whether EBS is forbidden while that index applies." },
        { phase: "Season", title: "PSS is not fuel", body: "Retail peak, pre-lunar-new-year, or a long routing diversion shows up as PSS. Cap it separately from BAF." },
      ],
    },
    {
      kind: "callout",
      caption: "Double-dipping test",
      source: "Commercial audit. Maersk's glossary separates bunker-related labels. Your invoice should not stack synonyms.",
      items: [
        {
          title: "One fuel story per box",
          body: "If BAF is already a low-sulphur index, an extra LSS or EBS on the same sailing needs a written reason. 'Standard' is not a reason.",
          tone: "warm",
        },
      ],
    },
  ],
  "EU ETS and low-sulphur costs are pass-throughs, not a second base rate": [
    {
      kind: "ranges",
      caption: "Illustrative regulatory recoveries on Europe-related sailings",
      source: "Teaching band. EU ETS maritime scope phases by year and covers a defined share of intra-EU and extra-EU voyages. The line on your invoice is the carrier's allocation method, which you can ask to see. IMO 2020 is the sulphur context for LSS and for VLSFO-based BAF.",
      items: [
        { label: "LSS if not inside BAF", detail: "Low-sulphur compliance adder", low: 50, high: 180, suffix: "USD/FEU" },
        { label: "EU ETS recovery", detail: "Carrier carbon pass-through", low: 45, high: 140, suffix: "USD/FEU" },
      ],
    },
    {
      kind: "tiles",
      caption: "How to read an ETS line without treating it as a GRI",
      source: "Qualitative. Confirm the current phase-in percentage and the carrier circular for the voyage.",
      items: [
        { title: "Scope", body: "Maritime ETS applies to voyages that touch the EU, with a different share for intra-EU and for legs that only enter or leave." },
        { title: "Phase-in", body: "The share of emissions that must be covered rose across 2024, 2025, and 2026. A 2024 blog number is stale." },
        { title: "Your question", body: "Ask which tonnes, which EUA price, and which trade factor produced this box's charge. A round number with no worksheet is a markup." },
      ],
    },
  ],
  "Who pays which surcharge under Incoterms 2020": [
    {
      kind: "table",
      variant: "compare",
      caption: "Invoice owner for the lines that cause arrival arguments",
      source: "ICC Incoterms 2020. 'CIF landed' and 'liner out' are extra words in the sales contract, not part of the three-letter rule.",
      headers: ["Line", "FOB / FCA", "CIF / CFR", "DAP", "DDP"],
      rows: [
        ["Origin THC, export, VGM filing", "Seller", "Seller", "Seller", "Seller"],
        ["Ocean freight, BAF, PSS, GRI, ETS", "Buyer", "Seller", "Seller", "Seller"],
        ["Destination THC and delivery order", "Buyer", "Buyer", "Seller to the named place", "Seller"],
        ["Import duty and VAT", "Buyer", "Buyer", "Buyer", "Seller"],
      ],
    },
    {
      kind: "flow",
      caption: "Write the rule so the forwarder and the broker agree",
      source: "Pair with the Incoterms guide and the commercial-invoice generator, which has a field for the named place.",
      items: [
        { title: "1. Three letters plus a place", body: "FOB Ningbo, CIF Rotterdam, DAP a street address. A country name is not a named place." },
        { title: "2. Say Incoterms 2020", body: "So nobody imports a 2010 cost split by habit." },
        { title: "3. Add 'landed' only if you mean it", body: "If the seller will pay destination THC, the contract must say so. CIF alone does not." },
      ],
    },
  ],
  "Gate-in date versus on-board date: the rate-validity trap": [
    {
      kind: "timeline",
      caption: "Same box, two validity definitions, a USD 600 difference",
      source: "Illustrative GRI of USD 600 effective 1 September. This is a contract-definition example, not an FMC rule that gate-in always wins.",
      items: [
        { phase: "31 Aug", title: "Quote expires", body: "The rate sheet says valid through 31 August." },
        { phase: "29 Aug", title: "Container gates in", body: "Cargo is inside the terminal. If validity is gate-in, the August rate holds." },
        { phase: "1 Sep", title: "GRI date", body: "The carrier's increase is effective for sailings or gate-ins the circular names. Read which one." },
        { phase: "2 Sep", title: "Vessel sails", body: "If validity is on-board or ETD, the September GRI applies even though the box was gated in August." },
      ],
    },
    {
      kind: "callout",
      caption: "The sentence to put in the booking email",
      source: "Commercial practice.",
      items: [
        {
          title: "Ask for the anchor, in writing",
          body: "Validity is either container gate-in date or vessel on-board / ETD. In the last five days of a month, do not book until that sentence is answered.",
          tone: "navy",
          copyText: "Please confirm in writing whether this rate is valid by gate-in date or by on-board / ETD date.",
          copyLabel: "Copy question",
        },
      ],
    },
  ],
  "Per-container fees versus per-bill-of-lading fees": [
    {
      kind: "table",
      caption: "Three 40ft containers on one master bill: what should multiply",
      source: "Illustrative unit prices. The error is multiplying a per-bill fee by three.",
      headers: ["Fee", "Basis", "Correct on 3 boxes", "Wrong if tripled"],
      rows: [
        ["Ocean, BAF, PSS, THC", "Per container", "3 x", "3 x (this one is correct)"],
        ["AMS or ENS", "Per bill", "USD 35", "USD 105"],
        ["Documentation", "Per bill", "USD 75", "USD 225"],
        ["Delivery order", "Per bill", "USD 95", "USD 285"],
      ],
    },
    {
      kind: "bars",
      caption: "Illustrative paperwork overcharge if per-bill fees are billed per box",
      source: "USD 35 + 75 + 95 = USD 205 once. Times three = USD 615. Difference USD 410 on paperwork alone.",
      unit: "USD",
      items: [
        { label: "Once per bill", value: 205 },
        { label: "Charged three times", value: 615 },
      ],
    },
  ],
  "Do surcharges increase import duty? It depends on the valuation basis": [
    {
      kind: "stacked",
      caption: "Illustrative: which dollars enter a CIF-style duty base",
      source: "Teaching split for a USD 20,000 FOB invoice. US ad valorem duty generally uses transaction value and leaves international freight out. CIF-duty systems add freight and insurance. Confirm with the broker for the entry type.",
      items: [
        { label: "Goods", value: 20000, color: zaftysViz.navy },
        { label: "Ocean freight and surcharges", value: 3400, color: zaftysViz.warm },
        { label: "Insurance", value: 110, color: zaftysViz.teal },
      ],
    },
    {
      kind: "tiles",
      caption: "Planning rule before you celebrate a freight saving",
      source: "Directional. Preferences, assists, and royalties can change the entry.",
      items: [
        { title: "United States", body: "International freight and these surcharges usually do not increase ad valorem duty. Harbor maintenance and merchandise processing fees are separate and still apply on ocean entries." },
        { title: "CIF-duty countries", body: "EU, UK, India, and many other systems assess duty on a value that includes freight and insurance, then assess VAT or GST on value plus duty. A PSS dollar is a duty dollar." },
        { title: "Put the lines on the invoice", body: "The commercial invoice should show freight and insurance separately so the broker does not guess the CIF build." },
      ],
    },
  ],
  "Five checks before you accept a forwarder quote": [
    {
      kind: "steps",
      caption: "Normalize every bid to the same total",
      source: "Then run duty in the landed-cost calculator. Caps below are negotiation examples, not market medians.",
      items: [
        { title: "All-in ocean, itemized local", body: "Roll freight, BAF, LSS, PSS, and ETS into one comparable number. List OTHC, DTHC, and per-bill docs beside it." },
        { title: "Mark the basis", body: "Circle each line as per container or per bill before you add." },
        { title: "Cap GRI and PSS if you sign a contract", body: "Volume that supports a service contract can buy 'GRI exempt' or a PSS ceiling. Spot cargo cannot. Do not pretend otherwise." },
        { title: "Check the FX spread", body: "Destination THC billed in euros on a dollar invoice can hide a conversion markup on top of CAF." },
        { title: "Read free time in the same email", body: "A cheaper ocean rate with four days of demurrage free time can lose to a dearer rate with a combined free-time bank. See the demurrage guide." },
      ],
    },
  ],
  "Pair the rate audit with free time and landed cost": [
    {
      kind: "flow",
      caption: "From surcharge glossary to a number you can book",
      source: "Tools and sibling guides. Free-time days are contracts. The FMC's US billing rules for demurrage are covered in the demurrage guide, not restated here as a rate.",
      items: [
        { title: "1. Normalize the quote", body: "All-in ocean plus local lines, per the checklist above." },
        { title: "2. Add mode choice", body: "If the cube is in the LCL band, run the same dollars through the LCL versus 20ft break-even, because destination CFS is a different stack." },
        { title: "3. Add duty", body: "CIF-duty destinations tax the surcharge total. The landed-cost calculator is where that shows up per unit." },
        { title: "4. Add time", body: "Demurrage, detention, and per diem start when free time ends. A rate audit that ignores the clock is unfinished." },
      ],
    },
    {
      kind: "image",
      caption: "Terminal handling is the crane and the yard, not a line you can ignore because it was missing from the ocean rate",
      source: "ZAFTYS editorial photograph.",
      src: "/images/blog/ocean-freight-surcharges-gri-baf-thc.jpg",
      alt: "Containership under a port gantry crane with stacked containers on deck",
    },
  ],
};
