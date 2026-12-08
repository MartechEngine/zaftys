/** Deep-research exhibits: LCL vs FCL CBM break-even and destination fees.
 * Spaced hyphens only. Dollar bands are illustrative market ranges, not tariffs.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const lclFclKpis: readonly BlogKpi[] = [
  {
    value: "12 to 15 CBM",
    label: "Typical 20ft switch band",
    detail:
      "A planning band, not a law. The tipping point moves with the LCL rate per W/M and the fixed origin plus destination CFS stack.",
  },
  {
    value: "12.61 CBM",
    label: "Worked Ningbo-Rotterdam example",
    detail:
      "Illustrative math: (USD 2,100 all-in 20ft minus USD 650 LCL fixed fees) divided by USD 115 per W/M.",
  },
  {
    value: "1 CBM = 1 MT",
    label: "LCL weight-or-measure rule",
    detail:
      "Consolidators bill the greater of cubic metres and metric tonnes. Dense cargo can flip to FCL well below the cubic band.",
  },
  {
    value: "USD 650",
    label: "Fixed fees in the worked case",
    detail:
      "Illustrative origin and destination CFS, THC, and delivery-order minimums that a per-CBM headline quote leaves out.",
  },
  {
    value: "FOB vs CIF",
    label: "Who sees the destination bill",
    detail:
      "Under ICC Incoterms 2020, destination THC and CFS usually stay with the buyer on FOB and on ordinary CIF, unless the contract says landed.",
  },
  {
    value: "~28 CBM",
    label: "Practical 20ft load, not 33.2",
    detail:
      "Geometric internal volume is about 33.2 CBM. Pallet voids and door clearance usually leave about 25 to 28 CBM usable.",
  },
] as const;

export const lclFclTakeaways = [
  "Compare all-in port-to-door or door-to-door totals. A low per-CBM ocean linehaul is not the LCL versus FCL decision.",
  "Break-even CBM = (20ft all-in total minus LCL fixed origin and destination fees) divided by the LCL variable rate per W/M. Recompute it on every quote.",
  "LCL bills weight or measure: 1 CBM equals 1 metric tonne. An 8 CBM shipment that weighs 14 tonnes is billed as 14 W/M.",
  "Illustrative destination stacks (CFS stripping, delivery order, and supplier-routed CIF recovery fees) often erase a cheap origin LCL rate. Label every dollar band as a market range.",
  "Near the tipping point, a sealed 20ft still wins on exam risk, handling touches, and release time even when LCL is slightly cheaper on paper.",
  "Duty math depends on the destination. US transaction value generally excludes international freight. CIF-duty countries tax the freight you just saved.",
] as const;

export const lclFclReferences = [
  "[Maersk surcharge glossary](https://www.maersk.com/support/glossaries/surcharge-definition): carrier definitions of terminal handling and related surcharges that show up beside LCL destination CFS and delivery-order lines.",
  "[ICC Incoterms rules overview](https://library.iccwbo.org/clp/clp-incoterms.htm?AGENT=ICC_HQ): which party pays main carriage and destination costs under FOB, CIF, DAP, and DDP. Incoterms do not set the dollar amount of any fee.",
  "[ZAFTYS chargeable weight guide](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas): the same W/M rule (1 CBM = 1,000 kg) used for ocean LCL revenue tons.",
  "[ZAFTYS ocean surcharge glossary](/blog/ocean-freight-surcharges-decoded-gri-baf-caf-pss-thc-guide) and [container dimensions guide](/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide): all-in quote lines, and usable CBM versus CSC payload.",
  "[ZAFTYS demurrage, detention, and per diem guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide): free-time clocks after the box is released. CFS storage free time is a warehouse contract, not an FMC statute.",
  "Worked Ningbo to Rotterdam dollars, duty at 6.5 percent, and VAT at 19 percent in this guide are illustrative lane math, not a carrier tariff or a universal EU rate. Re-price the live quote in the landed-cost calculator.",
] as const;

export const lclFclExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why a cheap per-CBM LCL quote fails the landed-cost test": [
    {
      kind: "callout",
      caption: "Three ways a low LCL headline rate still loses to a 20ft",
      source: "Planning pattern. Fee dollars below are illustrative 2024-2026 market ranges, not a published tariff.",
      items: [
        {
          title: "1. Linehaul-only comparison",
          body: "USD 95 per CBM looks cheaper than USD 2,100 for a 20ft until origin CFS, destination stripping, and the delivery order are added on both sides.",
          tone: "navy",
        },
        {
          title: "2. Supplier-routed CIF recovery",
          body: "A near-zero CIF LCL rate from an origin agent is often rebuilt at destination as a recovery or CISF-style charge plus a high CFS minimum. FOB with your own forwarder puts those lines on the quote.",
          tone: "warm",
        },
        {
          title: "3. Pallet CBM measured after booking",
          body: "Carton CBM understates the pallet footprint. A 1.5 CBM surprise can push a shipment across the 20ft break-even after the consolidator cutoff has passed.",
          tone: "teal",
        },
      ],
    },
    {
      kind: "donut",
      caption: "Illustrative 14 W/M LCL freight: variable ocean versus fixed origin and destination fees",
      source: "Worked example in this guide: USD 115 x 14 W/M = USD 1,610 variable, plus USD 650 fixed. Not a live quote.",
      slices: [
        { label: "Variable ocean (USD 1,610)", value: 1610, color: zaftysViz.navy },
        { label: "Fixed CFS, THC, D/O (USD 650)", value: 650, color: zaftysViz.warm },
      ],
    },
  ],
  "The exact LCL versus 20ft FCL break-even formula": [
    {
      kind: "flow",
      caption: "Four steps from two quotes to a break-even cubic metre",
      source: "Algebra of all-in totals. Recompute when either quote changes. W/M uses the greater of CBM and metric tonnes.",
      items: [
        {
          title: "1. Billable W/M",
          body: "Billable units = max(measured CBM, gross kg / 1,000). A 1.0 W/M minimum per shipment is common consolidator practice.",
        },
        {
          title: "2. LCL all-in",
          body: "LCL total = (billable W/M x variable rate per W/M) + fixed origin and destination fees you will actually pay.",
        },
        {
          title: "3. 20ft all-in",
          body: "FCL total = ocean rate for the box + origin and destination THC, documentation, and any bunker or peak lines not already inside 'all-in'.",
        },
        {
          title: "4. Break-even volume",
          body: "Break-even W/M = (FCL all-in minus LCL fixed fees) / LCL variable rate. If your billable W/M is above that number, the 20ft is cheaper on freight.",
        },
      ],
    },
    {
      kind: "callout",
      caption: "Worked identity for the Ningbo to Rotterdam numbers",
      source: "Illustrative quotes used throughout this guide.",
      items: [
        {
          title: "(2,100 - 650) / 115 = 12.61 W/M",
          body: "Below 12.61 billable W/M, this LCL quote wins on freight. Above it, the flat 20ft wins, until the cargo no longer fits the usable cube or the payload of that box.",
          tone: "navy",
          copyText: "(FCL all-in - LCL fixed fees) / LCL rate per W/M",
          copyLabel: "Copy formula",
        },
      ],
    },
  ],
  "W/M revenue tons: when weight, not cubic metres, flips the booking": [
    {
      kind: "table",
      variant: "compare",
      caption: "Same 8 CBM shipment, two densities, two billable results",
      source: "Consolidator W/M practice: 1 CBM = 1,000 kg. Rates are the illustrative USD 115 per W/M + USD 650 fixed versus USD 2,100 20ft.",
      headers: ["Shipment", "Cube", "Gross weight", "Billable W/M", "LCL freight", "Versus 20ft"],
      rows: [
        ["Light general cargo", "8 CBM", "1,800 kg (1.8 MT)", "8.0", "USD 1,570", "LCL cheaper by USD 530"],
        ["Dense machinery or tile", "8 CBM", "14,000 kg (14 MT)", "14.0", "USD 2,260", "20ft cheaper by USD 160"],
      ],
    },
    {
      kind: "bars",
      caption: "Billable W/M when weight exceeds cube (illustrative dense loads)",
      source: "W/M = max(CBM, metric tonnes). These four loads all measure 8 CBM.",
      unit: "W/M",
      items: [
        { label: "8 CBM at 2 MT", value: 8 },
        { label: "8 CBM at 8 MT", value: 8 },
        { label: "8 CBM at 11 MT", value: 11 },
        { label: "8 CBM at 14 MT", value: 14 },
      ],
    },
  ],
  "Worked Ningbo to Rotterdam landed cost at 14 CBM": [
    {
      kind: "table",
      variant: "compare",
      caption: "14 CBM / 4,800 kg / USD 24,000 FOB, 2,000 units: freight through per-unit landed cost",
      source:
        "Illustrative lane. Insurance at 0.45 percent of 110 percent of CIF. Import duty 6.5 percent and VAT 19 percent are example rates for a CIF-duty destination, not a universal EU tariff.",
      headers: ["Cost line", "Ocean LCL (14 W/M)", "20ft FCL", "40ft FCL"],
      rows: [
        ["Ocean freight", "USD 1,610", "USD 2,100 all-in", "USD 3,250 all-in"],
        ["Fixed CFS, THC, and D/O", "USD 650", "Inside all-in", "Inside all-in"],
        ["International freight total", "USD 2,260", "USD 2,100", "USD 3,250"],
        ["Marine insurance (0.45% of 110% CIF)", "USD 130", "USD 129", "USD 135"],
        ["CIF value used for duty", "USD 26,390", "USD 26,229", "USD 27,385"],
        ["Import duty at 6.5%", "USD 1,715", "USD 1,705", "USD 1,780"],
        ["VAT at 19% of (CIF + duty)", "USD 5,340", "USD 5,307", "USD 5,541"],
        ["Total landed cost", "USD 33,445", "USD 33,241", "USD 34,706"],
        ["Per unit (2,000 pcs)", "USD 16.72", "USD 16.62", "USD 17.35"],
      ],
    },
    {
      kind: "stacked",
      caption: "Where the 20ft's USD 204 landed-cost advantage sits in this example",
      source: "Difference versus LCL on the same 2,000 units. Freight delta USD 160; duty and VAT on the lower CIF make up the rest.",
      items: [
        { label: "Freight saved vs LCL", value: 160, color: zaftysViz.navy },
        { label: "Insurance difference", value: 1, color: zaftysViz.teal },
        { label: "Duty plus VAT on the lower CIF", value: 43, color: zaftysViz.warm },
      ],
    },
  ],
  "How destination CFS, CISF, and delivery-order fees move the tipping point": [
    {
      kind: "ranges",
      caption: "Illustrative LCL destination lines that a per-CBM quote often omits",
      source: "Market ranges seen on NVOCC arrival notices, 2024-2026. Your terminal tariff and co-loader agreement control the actual number.",
      items: [
        { label: "CFS deconsolidation / stripping", detail: "Per W/M, with a shipment minimum", low: 45, high: 95, suffix: "USD/W/M" },
        { label: "CFS minimum (small shipments)", detail: "Often the binding charge under about 4 W/M", low: 180, high: 350, suffix: "USD min" },
        { label: "Delivery order / doc turnover", detail: "Flat per house bill, not per CBM", low: 85, high: 175, suffix: "USD/HBL" },
        { label: "Supplier-routed CIF recovery", detail: "Sometimes called CISF. Not a government tax", low: 50, high: 120, suffix: "USD/W/M" },
        { label: "Prorated chassis or congestion", detail: "Terminal-to-CFS dray share", low: 35, high: 85, suffix: "USD/W/M" },
      ],
    },
    {
      kind: "bars",
      caption: "How a higher fixed-fee stack pushes break-even CBM down (rate held at USD 115/W/M, 20ft at USD 2,100)",
      source: "Break-even = (2,100 - fixed fees) / 115. If fixed fees exceed the 20ft rate, LCL only wins when the variable rate itself is lower.",
      unit: "CBM",
      items: [
        { label: "USD 400 fixed", value: 14.8 },
        { label: "USD 650 fixed", value: 12.6 },
        { label: "USD 900 fixed", value: 10.4 },
        { label: "USD 1,200 fixed", value: 7.8 },
      ],
    },
  ],
  "Sensitivity: the same cargo at 8, 12, 16, and 28 CBM": [
    {
      kind: "table",
      caption: "Freight only, light cargo (weight under 1,000 kg per CBM), illustrative rates",
      source: "LCL = CBM x USD 115 + USD 650. 20ft = USD 2,100. 40ft = USD 3,250. Usable 20ft cube is about 25 to 28 CBM, not 33.2.",
      headers: ["Billable CBM", "LCL freight", "20ft freight", "40ft freight", "Cheapest box on freight"],
      rows: [
        ["8", "USD 1,570", "USD 2,100", "USD 3,250", "LCL"],
        ["12", "USD 2,030", "USD 2,100", "USD 3,250", "LCL, by USD 70"],
        ["14", "USD 2,260", "USD 2,100", "USD 3,250", "20ft"],
        ["16", "USD 2,490", "USD 2,100", "USD 3,250", "20ft"],
        ["20", "USD 2,950", "USD 2,100", "USD 3,250", "20ft"],
        ["28", "USD 3,870", "USD 2,100 if it fits", "USD 3,250", "20ft if usable cube allows, else 40ft"],
      ],
    },
    {
      kind: "bars",
      caption: "Illustrative LCL freight as cube grows, against a flat USD 2,100 20ft",
      source: "Same rate card as the table. The 20ft does not get more expensive as you add cube, until payload or usable volume runs out.",
      unit: "USD",
      items: [
        { label: "LCL at 8 CBM", value: 1570 },
        { label: "LCL at 12 CBM", value: 2030 },
        { label: "LCL at 16 CBM", value: 2490 },
        { label: "LCL at 28 CBM", value: 3870 },
        { label: "20ft flat", value: 2100 },
      ],
    },
  ],
  "Operational risk: damage, exams, and extra days near break-even": [
    {
      kind: "tiles",
      caption: "Four reasons a slightly dearer 20ft is still the operating choice near 11 to 13 CBM",
      source: "Qualitative consolidation practice. Day counts are typical, not a service guarantee.",
      items: [
        {
          title: "Release time",
          body: "LCL adds an origin consolidation cutoff and a destination strip-and-sort. Plan on several extra days versus a box that leaves the terminal on the house bill.",
        },
        {
          title: "Co-load exams",
          body: "If another shipper's cargo in the same master container is examined, your freight waits with it. Exam fees are often shared across the house bills in that box.",
        },
        {
          title: "Handling touches",
          body: "CFS forklifts touch the freight at origin build-up and again at destination strip. A factory bolt seal on an FCL stays intact until your dock.",
        },
        {
          title: "Cube you already paid for",
          body: "Once the 20ft is booked, extra promotional stock up to the usable cube does not add ocean W/M. LCL charges every extra half cubic metre.",
        },
      ],
    },
    {
      kind: "timeline",
      caption: "Illustrative milestone gap: shared LCL box versus a dedicated 20ft",
      source: "Sequence only. Actual cutoffs and free time are carrier and terminal contracts. See the demurrage guide for FCL clocks.",
      items: [
        { phase: "Origin", title: "LCL waits for the master", body: "Your pallets sit for the consolidator cutoff. The 20ft can gate in on your loading day." },
        { phase: "Ocean", title: "Same vessel, different paperwork", body: "Both can sail on the same string. LCL moves on a house bill under a master; FCL moves on the ocean bill for that box." },
        { phase: "Discharge", title: "Terminal versus off-dock CFS", body: "FCL free time starts against the terminal. LCL usually moves to a bonded warehouse before you can collect." },
        { phase: "Available", title: "Strip, sort, then a shorter warehouse clock", body: "CFS free storage is often only a couple of business days after availability, then a daily minimum." },
      ],
    },
  ],
  "Who pays destination charges under Incoterms 2020": [
    {
      kind: "table",
      variant: "compare",
      caption: "Who is invoiced for destination THC, CFS, and the delivery order",
      source: "ICC Incoterms 2020 cost split, applied to containerized freight. 'CIF landed' or 'liner out' is a contract extra, not a default Incoterm.",
      headers: ["Rule", "Origin THC / export", "Ocean freight and bunker lines", "Destination THC, D/O, CFS"],
      rows: [
        ["FOB / FCA", "Seller", "Buyer", "Buyer"],
        ["CFR / CIF", "Seller", "Seller (CIF also buys minimum cover)", "Buyer, unless the contract says landed"],
        ["DAP", "Seller", "Seller", "Seller pays carriage to the named place; buyer usually clears import duty"],
        ["DDP", "Seller", "Seller", "Seller, including import duty and VAT if the rule is used as written"],
      ],
    },
    {
      kind: "callout",
      caption: "CIF does not mean the destination bill is prepaid",
      source: "ICC Incoterms 2020. CIF is also a poor fit for containers; FCA is the container equivalent of the cost split people mean by FOB.",
      items: [
        {
          title: "Read the named place, then the arrival invoice",
          body: "Ordinary CIF stops at the destination port for cost. Destination terminal handling, the delivery order, and LCL stripping remain the buyer's invoice unless the sales contract says otherwise.",
          tone: "warm",
        },
      ],
    },
  ],
  "Customs valuation: US transaction value versus CIF-duty countries": [
    {
      kind: "stacked",
      caption: "Illustrative duty base on a USD 24,000 FOB shipment with USD 2,260 international freight",
      source: "Simplified teaching split. US merchandise processing and harbor maintenance fees still apply on ocean entries and are separate from ad valorem duty. Confirm the live entry with your broker.",
      items: [
        { label: "Goods (both bases)", value: 24000, color: zaftysViz.navy },
        { label: "Freight in a CIF duty base", value: 2260, color: zaftysViz.warm },
        { label: "Insurance in a CIF duty base", value: 130, color: zaftysViz.teal },
      ],
    },
    {
      kind: "tiles",
      caption: "What a USD 500 freight saving does to duty",
      source: "Directional only. Commodity rates, preferences, and assists can change the entry.",
      items: [
        {
          title: "United States",
          body: "Customs duty is generally on the transaction value of the goods. International freight is outside that base. You still plan for the merchandise processing fee (with a minimum and a maximum) and the 0.125 percent harbor maintenance fee on ocean entries.",
        },
        {
          title: "EU, UK, India, and most CIF-duty systems",
          body: "Duty is assessed on a CIF-style value, then VAT or IGST is assessed on value plus duty. Saving USD 500 of freight also saves duty and tax on that USD 500.",
        },
        {
          title: "Insurance at 110 percent",
          body: "Trade practice, including the cover Incoterms 2020 expects on CIP and the minimum buyers add beside CIF, is 110 percent of CIF. Premiums in this guide use 0.30 to 0.65 percent as an illustrative band.",
        },
      ],
    },
  ],
  "When a 40ft or 40ft High Cube beats both LCL and a 20ft": [
    {
      kind: "bars",
      caption: "Typical usable cube versus geometric internal volume",
      source: "Geometric figures are typical carrier nominals (about 33.2 / 67.7 / 76.3 CBM). Usable figures deduct pallets, voids, and door clearance. Read the CSC plate and the loading plan.",
      unit: "CBM",
      items: [
        { label: "20ft usable", value: 27 },
        { label: "20ft geometric", value: 33 },
        { label: "40ft usable", value: 56 },
        { label: "40ft geometric", value: 68 },
        { label: "40ft HC usable", value: 66 },
        { label: "40ft HC geometric", value: 76 },
      ],
    },
    {
      kind: "table",
      variant: "compare",
      caption: "Payload planning point that cube-only break-even misses",
      source: "Typical ISO max gross around 30,480 kg. Tare and road limits vary. A 20ft's higher payload is a CSC arithmetic result, not permission to exceed the destination highway limit.",
      headers: ["Box", "Typical payload on the CSC plate", "Why it matters"],
      rows: [
        ["20ft dry", "About 28,200 kg", "Wins for steel, tile, resin, and machinery that weight-out before they cube-out"],
        ["40ft dry", "About 26,700 kg", "More cube, less payload, because the empty box is heavier"],
        ["40ft high cube", "About 26,500 kg", "About 12.7 percent more cube than a standard 40ft; ocean premium is often small versus that cube"],
      ],
    },
  ],
  "Five booking rules that keep the LCL to FCL switch honest": [
    {
      kind: "steps",
      caption: "Five rules before you accept either quote",
      source: "Operating checklist. Dollar caps and cube checks are commercial, not statutory.",
      items: [
        {
          title: "Demand an itemized all-in",
          body: "Reject 'destination charges as per actuals' with no ceiling. Put a dollar cap on CFS, delivery order, and THC.",
        },
        {
          title: "Measure the pallet, not the carton",
          body: "Outer length, width, and height including the pallet and wrap. A late cube correction moves the break-even after cutoff.",
        },
        {
          title: "Price 20ft, 40ft, and 40ft high cube together",
          body: "On many Asia lanes the high cube is only a small premium over a standard 40ft for substantially more internal height.",
        },
        {
          title: "Check payload before you chase cube",
          body: "Dense cargo belongs in the 20ft even when the CBM looks like an LCL shipment, because W/M will bill the tonnes.",
        },
        {
          title: "Buy FOB or FCA once the shipment is regular",
          body: "Above a few cubic metres, controlling the forwarder is what stops a supplier's CIF rebate from reappearing as a destination invoice.",
        },
      ],
    },
  ],
  "Pre-booking checklist: measure, demand all-in, then book": [
    {
      kind: "tiles",
      caption: "Desk checklist for the next purchase order",
      source: "Use the landed-cost and CBM tools for the arithmetic. Confirm the live quote in writing.",
      items: [
        { title: "Cube and weight", body: "Pallet count, outer centimetres, gross kilograms, and whether any piece is non-stackable." },
        { title: "Billable W/M", body: "Greater of CBM and metric tonnes, then the consolidator minimum if the shipment is under 1 W/M." },
        { title: "Both all-ins", body: "LCL variable rate, LCL fixed fees, and 20ft / 40ft totals with bunker, peak, THC, and docs either inside or listed." },
        { title: "Incoterm named place", body: "FOB, FCA, CIF, or DAP written with the port or address and 'Incoterms 2020', so destination THC has an owner." },
        { title: "Risk, not just dollars", body: "Fragile, high-value, or exam-sensitive cargo can justify a 20ft below the pure freight break-even." },
        { title: "Free time after release", body: "Terminal free time on FCL, or CFS storage days on LCL, written next to the rate before you book." },
      ],
    },
    {
      kind: "image",
      caption: "Consolidation floor versus a sealed full container: the physical difference behind the break-even",
      source: "ZAFTYS editorial photograph. Numbers in this guide are worked examples, not a reading off this picture.",
      src: "/images/blog/lcl-vs-fcl-cbm-break-even.jpg",
      alt: "Warehouse workers consolidating palletized cartons into an open container beside a sealed full container",
    },
  ],
};
