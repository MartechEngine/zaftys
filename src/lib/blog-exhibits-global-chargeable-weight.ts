/** Deep-research exhibits: chargeable weight vs actual weight (air, courier, LCL).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const chargeableWeightHeadings = {
  why: "Why carriers bill chargeable weight instead of the scale",
  matrix: "Mode-by-mode divisor matrix for air, courier, ocean, and road",
  whyDivisors: "Why 6000, 5000, 166, and 139 are not interchangeable",
  upsRetail: "UPS Daily 139 versus UPS Retail 166, and the FedEx exception",
  multiBox: "Worked multi-box example: the same 40 cartons on four modes",
  pallet: "Pallet height, ULD limits, and the tare nobody deducted",
  rounding: "Per-piece ceiling versus aggregate volume rounding",
  pivot: "Air break-weight and the pivot-weight check",
  cuts: "Five practical ways to cut volumetric penalties",
  lcl: "Ocean LCL weight or measure when the cargo is dense",
  checklist: "Pre-dispatch measurement checklist",
  dispute: "How to audit and dispute a re-dim invoice",
} as const;

export const chargeableWeightKpis: readonly BlogKpi[] = [
  {
    value: "6,000 cm3",
    label: "IATA air: 1 kg",
    detail:
      "IATA Resolution 502 low-density basis: 6,000 cubic centimetres equal 1 kg, paired with 166 cubic inches per pound. Do not cite 366 in3/lb.",
  },
  {
    value: "5,000 cm3",
    label: "DHL and many express: 1 kg",
    detail:
      "DHL volumetric weight uses divisor 5,000 (200 kg per CBM) and imperial divisor 139. That is 20 percent higher volumetric weight than IATA air on the same cube.",
  },
  {
    value: "139 vs 166",
    label: "UPS Daily vs UPS Retail",
    detail:
      "UPS Daily Rates use divisor 139. UPS Retail Rates use divisor 166. Treating every UPS quote as 139 mis-prices counter and retail shipments.",
  },
  {
    value: "166 in3/lb",
    label: "Correct imperial pair for 6,000",
    detail:
      "6,000 cm3/kg converts to about 166.08 in3/lb (6,000 x 0.453592 / 2.54^3). The figure 366 is cubic centimetres per cubic inch, not the divisor.",
  },
  {
    value: "1 CBM = 1 t",
    label: "LCL W/M convention",
    detail:
      "Ocean less-than-container-load weight or measure (1 revenue ton = 1 CBM or 1,000 kg, whichever is greater) is carrier practice, not a statute.",
  },
  {
    value: "max(A, V)",
    label: "Chargeable weight rule",
    detail:
      "Chargeable weight is the greater of actual gross weight and volumetric weight. Pallet wood, wrap, and the outer bulge all count.",
  },
] as const;

export const chargeableWeightTakeaways = [
  "Chargeable weight is the greater of actual gross weight and volumetric weight. The scale reading is only half of the invoice.",
  "IATA air uses 6,000 cm3/kg (166 in3/lb). DHL and most express daily rates use 5,000 cm3/kg (139 in3/lb). UPS Retail Rates use 166, not 139.",
  "Do not publish 366 in3/lb as the imperial twin of divisor 6,000. The correct pairing under IATA Resolution 502 is 166 in3/lb.",
  "FedEx International Deferred Freight can rate at 166 on some products. Read the service code on the quote, not a single company-wide divisor.",
  "Ocean LCL weight or measure (1 CBM = 1,000 kg) is industry convention. EU road 333 kg per CBM and loading metres vary by network.",
  "Per-piece whole-inch ceilings on parcel networks bill more than an IATA aggregate of the same cartons. Measure the loaded bulge, then audit the invoice.",
] as const;

export const chargeableWeightReferences = [
  "[ACCC public register filing quoting IATA Resolution 502](https://www.accc.gov.au/system/files/public-registers/documents/D04%2B42224.pdf): low-density cargo basis of 6,000 cm3 = 1 kg and 166 in3 = 1 lb.",
  "[Maersk: air cargo chargeable weight](https://www.maersk.com/logistics-explained/transportation-and-freight/2025/03/10/air-cargo-chargeable-weight): forwarder explanation of chargeable weight as the greater of actual and volumetric weight.",
  "[FedEx: what is dimensional weight](https://www.fedex.com/en-us/shipping/packaging/what-is-dimensional-weight.html): FedEx dimensional-weight method for parcel services.",
  "[FedEx Service Guide 2026 (PDF)](https://www.fedex.com/content/dam/fedex/us-united-states/services/Service_Guide_2026.pdf): service-level exceptions, including International Deferred Freight ratings that can use divisor 166.",
  "[UPS: shipping dimensions and weight](https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight): Daily Rates divisor 139 versus Retail Rates divisor 166.",
  "[DHL: rate quote and volumetric weight](https://www.dhl.com/discover/en-us/ship-with-dhl/services/get-a-rate-quote-and-transit-time): express volumetric weight at divisor 5,000 / 139.",
  "[IATA Cargo Agent's Handbook extract](https://www.iata.org/contentassets/e9cb5a72b88f4f68a5cfc572a50b60c9/cah801-en-final.pdf): chargeable-weight fields used on air cargo documents.",
  "[ZAFTYS LCL vs FCL break-even guide](/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide): when a growing CBM total should leave the weight-or-measure tariff.",
] as const;

export const chargeableWeightExhibits: Record<string, readonly BlogExhibit[]> = {
  [chargeableWeightHeadings.why]: [
    {
      kind: "callout",
      caption: "Three reasons the warehouse scale is not the invoice",
      source: "IATA Resolution 502 as quoted in the ACCC filing; carrier DIM pages (DHL, FedEx, UPS).",
      items: [
        {
          title: "Cube-out beats weight-out on light freight",
          body: "A hold full of low-density cartons reaches the cubic limit while the aircraft or van is still under its structural payload. Volumetric weight prices that empty space.",
          tone: "navy",
        },
        {
          title: "The divisor is a commercial choice",
          body: "6,000 cm3/kg and 5,000 cm3/kg are rating rules, not physics constants. The same carton changes chargeable kilograms when the contract changes.",
          tone: "teal",
        },
        {
          title: "Gross weight includes the handling unit",
          body: "Pallet wood, slip sheets, wrap, and corner boards are inside both the scale weight and the outer dimensions. Carriers do not deduct them.",
          tone: "warm",
        },
      ],
    },
    {
      kind: "donut",
      caption: "Share of the 768 kg express bill on the 40-carton example",
      source: "560 kg actual is 73 percent of 768 kg. The other 27 percent is cube at divisor 5,000. This shipment only, not a market survey.",
      slices: [
        { label: "Actual gross weight", value: 73, color: zaftysViz.navy },
        { label: "Volumetric add-on at /5,000", value: 27, color: zaftysViz.warm },
      ],
    },
  ],
  [chargeableWeightHeadings.matrix]: [
    {
      kind: "table",
      variant: "compare",
      caption: "Divisor and equivalence by mode",
      source: "IATA Resolution 502; DHL, FedEx, and UPS published DIM rules; LCL and EU groupage are commercial practice, not statutes.",
      headers: ["Mode", "Metric rule", "Imperial rule", "1 CBM equals", "Rounding habit"],
      rows: [
        ["IATA air freight", "(L x W x H cm) / 6,000", "(L x W x H in) / 166", "166.67 kg", "Shipment total up to 0.5 kg or 1 kg"],
        ["Express, DHL and many daily rates", "(L x W x H cm) / 5,000", "(L x W x H in) / 139", "200 kg", "Often per piece, up to 0.5 kg or 1 lb"],
        ["UPS Retail Rates", "Same cube, lighter DIM", "(L x W x H in) / 166", "166.67 kg", "Confirm retail vs daily on the quote"],
        ["Ocean LCL (W/M)", "max(CBM, kg / 1,000)", "max(CFT / 35.315, lb / 2,204.6)", "1,000 kg", "Often 1.0 W/M minimum"],
        ["EU road groupage (common)", "max(CBM x 333, kg)", "Network specific", "333 kg", "Loading metres for non-stackable freight"],
      ],
    },
    {
      kind: "bars",
      caption: "Kilograms charged for 1 CBM of light cargo, by common rule",
      source: "Direct conversion of each divisor. EU 333 kg and LCL 1,000 kg are conventions and flip when actual weight is higher.",
      unit: "kg / CBM",
      items: [
        { label: "IATA air /6,000", value: 167 },
        { label: "Express /5,000", value: 200 },
        { label: "EU groupage x333", value: 333 },
        { label: "Ocean LCL W/M", value: 1000 },
      ],
    },
  ],
  [chargeableWeightHeadings.whyDivisors]: [
    {
      kind: "tiles",
      caption: "What each divisor is trying to price",
      source: "IATA Resolution 502; integrator sortation economics; consolidator tariffs.",
      items: [
        {
          title: "IATA 6,000",
          body: "Built around wide-body belly and main-deck freighter payload-to-volume. Airport-to-airport air cargo quotes from forwarders almost always use this factor.",
        },
        {
          title: "Express 5,000",
          body: "Hub belts, feeder aircraft, and delivery vans cube out sooner than they weight out. The tighter divisor raises volumetric weight by 20 percent versus air.",
        },
        {
          title: "Ocean 1,000 kg",
          body: "A revenue ton equates one cubic metre with one metric tonne. Dense cargo (stone, coils, machinery) flips from measure to weight.",
        },
        {
          title: "Road 333 kg",
          body: "A common European groupage factor for stackable freight. Loading-metre rules for non-stackable pallets are network tariffs, not a single law.",
        },
      ],
    },
    {
      kind: "flow",
      caption: "How a quote should name its divisor before you compare rates",
      source: "Rating practice. Dollar rates elsewhere in this guide are illustrative.",
      items: [
        { title: "1. Name the mode", body: "Airport air, express daily, express retail, LCL, or road groupage. Company name alone is not a divisor." },
        { title: "2. Write the factor", body: "6,000 or 5,000 in metric; 166 or 139 in inches. UPS needs the Daily versus Retail label." },
        { title: "3. Write the rounding", body: "Per piece or per shipment, and the step (0.5 kg, 1 kg, or 1 lb)." },
        { title: "4. Then compare the rate", body: "A cheaper per-kilogram rate on a heavier divisor can still lose. Convert both quotes to chargeable kilograms first." },
      ],
    },
  ],
  [chargeableWeightHeadings.upsRetail]: [
    {
      kind: "table",
      variant: "compare",
      caption: "Same cube, different published imperial divisors",
      source: "UPS dimensions and weight support page; FedEx Service Guide 2026; DHL volumetric weight page; IATA Resolution 502.",
      headers: ["Product family", "Published divisor", "1,920 in3 piece (16 x 12 x 10)", "What to verify"],
      rows: [
        ["IATA air", "166 in3/lb", "11.57 lb before shipment rounding", "Total shipment, not each carton, is the usual rounding base"],
        ["UPS Daily Rates", "139 in3/lb", "13.81 lb, often up to 14 lb", "Daily rate card, not the counter tariff"],
        ["UPS Retail Rates", "166 in3/lb", "11.57 lb", "Retail and counter shipments. Do not assume 139."],
        ["DHL express", "139 in3/lb (5,000 metric)", "13.81 lb", "Lane agreements can replace the published factor"],
        ["FedEx parcel DIM", "139 in3/lb on standard DIM", "13.81 lb", "Service Guide 2026: some International Deferred Freight uses 166"],
      ],
    },
    {
      kind: "ranges",
      caption: "Imperial divisors you will actually see on a rate card",
      source: "Published 139 and 166, plus negotiated factors shippers commonly write into annual agreements. Negotiated figures are commercial, not carrier defaults.",
      items: [
        { label: "UPS Retail and IATA air", detail: "Published baseline for retail UPS and air freight.", low: 166, high: 166, suffix: " in3/lb" },
        { label: "UPS Daily, DHL, many FedEx parcel", detail: "Tighter cube charge. Confirm the service, not the logo.", low: 139, high: 139, suffix: " in3/lb" },
        { label: "Negotiated B2B express", detail: "High-volume agreements sometimes move toward 166, 194, or 225. Only the addendum counts.", low: 139, high: 225, suffix: " in3/lb" },
      ],
    },
    {
      kind: "callout",
      caption: "Do not collapse UPS into a single number",
      source: "UPS support: Daily Rates 139, Retail Rates 166.",
      items: [
        {
          title: "Daily 139, Retail 166",
          body: "A retail counter shipment rated as if it were a Daily 139 account overstates dimensional weight. The reverse mistake understates a Daily pickup.",
          tone: "warm",
        },
      ],
    },
  ],
  [chargeableWeightHeadings.multiBox]: [
    {
      kind: "bars",
      caption: "Chargeable kilograms for 40 cartons (60 x 40 x 40 cm, 14 kg): 3.84 CBM and 560 kg actual",
      source: "Exact volume math. EU road uses the common 333 kg/CBM groupage factor, which is not universal.",
      unit: "kg",
      items: [
        { label: "Actual gross", value: 560 },
        { label: "IATA air /6,000", value: 640 },
        { label: "Express /5,000", value: 768 },
        { label: "EU road x333", value: 1279 },
      ],
    },
    {
      kind: "table",
      caption: "Illustrative money on that same shipment (not a live tariff)",
      source: "Pedagogical rates only: air USD 4.80/kg, courier USD 6.20/kg, LCL USD 95 per W/M plus USD 620 fixed origin and destination handling.",
      headers: ["Mode", "Billed units", "Illustrative freight", "Why it won or lost"],
      rows: [
        ["IATA air", "640 kg", "USD 3,072", "80 kg of cube above the scale. Actual-weight air would have been USD 2,688."],
        ["Express /5,000", "768 kg", "USD 4,762", "About USD 1,690 above the illustrative air linehaul before door-to-door extras."],
        ["Ocean LCL", "3.84 W/M", "USD 985", "Measure wins because 3.84 CBM is larger than 0.56 tonne. Fixed CFS fees dominate the small shipment."],
        ["EU road x333", "1,279 kg", "Rate-card specific", "Volumetric kilograms are more than double actual weight. Confirm the network factor."],
      ],
    },
    {
      kind: "callout",
      caption: "Re-run the cartons before you book",
      source: "ZAFTYS CBM and DIM weight calculator.",
      items: [
        {
          title: "Mixed SKUs need a manifest, not one average carton",
          body: "Enter each size and weight in the CBM and DIM weight calculator. It applies 6,000, 5,000, and weight-or-measure side by side.",
          tone: "teal",
        },
      ],
    },
  ],
  [chargeableWeightHeadings.pallet]: [
    {
      kind: "table",
      caption: "What one EUR-footprint wooden base adds before any cargo",
      source: "EPAL 1 footprint 800 x 1,200 x 144 mm and about 25 kg tare (EPAL datasheet). DIM math is IATA /6,000 and express /5,000.",
      headers: ["Component", "Size or weight", "Air DIM (kg)", "Express DIM (kg)"],
      rows: [
        ["EPAL 1 deck only", "120 x 80 x 14.4 cm = 0.138 CBM", "23.0", "27.6"],
        ["Wood tare on the scale", "about 25 kg", "Counts if actual weight wins", "Counts if actual weight wins"],
        ["Three bases, cube only", "0.415 CBM", "69", "83"],
        ["Three bases, scale tare", "about 75 kg", "Use the greater of tare and DIM", "Use the greater of tare and DIM"],
      ],
    },
    {
      kind: "steps",
      caption: "Height check before the freight is tendered as belly cargo",
      source: "Operational acceptance practice. Piece-height limits differ by aircraft and airline; 160 cm is a common lower-deck planning ceiling, not a universal statute.",
      items: [
        { title: "Stack the real cartons", body: "Five layers of 40 cm plus a 14.4 cm deck is 214.4 cm. That is a main-deck or freighter conversation, not a silent belly booking." },
        { title: "Split the stack", body: "Three shorter pallets (about 134 cm of deck plus cartons on the full ones) may stay inside a lower-deck limit. You pay extra tare and extra DIM bases." },
        { title: "Ask about slip sheets", body: "Loose cartons under the airline piece-weight limit, or slip sheets, remove deck height. Confirm the forwarder's build-up plan." },
        { title: "Photograph the tape", body: "A dispute over laser height is weak without a dispatch photo of the wrapped unit next to a tape." },
      ],
    },
    {
      kind: "callout",
      caption: "Passenger lower deck is a height constraint, not a discount",
      source: "Airline ULD and piece limits vary. Confirm the booked aircraft type.",
      items: [
        {
          title: "A 214 cm pallet is not a 160 cm pallet with a note",
          body: "If the build exceeds the booked lower-deck limit, the shipment is re-rated onto freighter capacity or rebuilt. Either path changes chargeable weight and the rate break.",
          tone: "warm",
        },
      ],
    },
  ],
  [chargeableWeightHeadings.rounding]: [
    {
      kind: "table",
      variant: "compare",
      caption: "20 cartons at 15.2 x 11.3 x 9.4 inches",
      source: "Exact arithmetic: 1,614.544 in3 per carton; 20 cartons = 32,290.88 in3 = 88.2 kg at divisor 6,000. Whole-inch ceiling is 16 x 12 x 10 = 1,920 in3.",
      headers: ["Method", "Steps", "Billed result"],
      rows: [
        ["Parcel whole-inch, then /139, then next pound", "1,920 / 139 = 13.81 lb, up to 14 lb, times 20", "280 lb"],
        ["Exact inches /139, per piece up to next pound", "1,614.544 / 139 = 11.62 lb, up to 12 lb, times 20", "240 lb"],
        ["IATA aggregate /166", "32,290.88 / 166 = 194.5 lb (88.2 kg)", "About 88.5 kg if the tariff rounds the shipment to 0.5 kg"],
      ],
    },
    {
      kind: "bars",
      caption: "Pounds billed for those 20 cartons",
      source: "Same cartons. The gap is rounding policy, not a different product.",
      unit: "lb",
      items: [
        { label: "IATA aggregate /166", value: 195 },
        { label: "Exact in3 /139 per piece", value: 240 },
        { label: "Whole-inch /139 per piece", value: 280 },
      ],
    },
    {
      kind: "callout",
      caption: "Measure the bulge, not the flat die-line",
      source: "Parcel dimensioners read the outermost point after tape and strapping.",
      items: [
        {
          title: "0.2 inch is enough to buy the next whole inch",
          body: "15.2 inches ceilings to 16. That single step, applied to every carton before dividing by 139, is why 280 lb appears on the invoice.",
          tone: "navy",
        },
      ],
    },
  ],
  [chargeableWeightHeadings.pivot]: [
    {
      kind: "table",
      caption: "Illustrative pivot: 275 kg chargeable weight between the +100 kg and +300 kg breaks",
      source: "Pedagogical rates only (USD 4.20/kg at +100 kg, USD 3.40/kg at +300 kg with a 300 kg minimum). Live breaks differ by airline and contract.",
      headers: ["Option", "Chargeable kg used", "Illustrative total", "Decision"],
      rows: [
        ["Pay the +100 kg rate on actual chargeable", "275", "USD 1,155", "Higher"],
        ["Step up to the +300 kg rate", "300 minimum", "USD 1,020", "Lower. The pivot weight is 300 kg."],
        ["Threshold that ties", "243 kg at USD 4.20", "USD 1,020", "Below about 243 kg, the +100 kg rate wins on this card."],
      ],
    },
    {
      kind: "steps",
      caption: "Pivot check before you accept an air quote",
      source: "Standard air-cargo weight-break logic. Rates below are the illustration in the table, not a market index.",
      items: [
        { title: "List the breaks", body: "Common published steps are +45, +100, +300, +500, and +1,000 kg. Your contract may skip some." },
        { title: "Price the true chargeable weight", body: "Use volumetric weight if it is higher. A 275 kg actual that is 310 kg volumetric is already in the next break." },
        { title: "Price the next minimum", body: "Multiply the next break's rate by that break's minimum kilograms." },
        { title: "Book the cheaper of the two", body: "Ask the forwarder to show both totals. A lower per-kilogram rate with a higher minimum can still save money." },
      ],
    },
    {
      kind: "ranges",
      caption: "Where door-to-door express usually stops beating airport air (planning band)",
      source: "Operational planning band, not a tariff. Air still carries fixed terminal, screening, and brokerage minimums that parcel all-in rates often absorb.",
      items: [
        { label: "Express often simpler", detail: "Fixed air-cargo minimums (illustrative USD 180 to 320) can exceed the linehaul gap.", low: 45, high: 70, suffix: " kg" },
        { label: "Re-check both divisors", detail: "Compare 139 or 166 express against air at 166, including terminal fees.", low: 70, high: 100, suffix: " kg" },
        { label: "Air divisor usually wins on cube", detail: "Above this band, /6,000 plus a lower kilogram rate is the default comparison winner on light freight.", low: 100, high: 300, suffix: " kg" },
      ],
    },
  ],
  [chargeableWeightHeadings.cuts]: [
    {
      kind: "steps",
      caption: "Five cuts that change chargeable weight without changing the product",
      source: "Volume math on the 60 x 40 x 40 cm example, plus mode-choice rules in this guide.",
      items: [
        { title: "Shorten the carton", body: "Dropping height from 40 cm to 35 cm on 40 cartons removes 0.48 CBM: 80 kg on IATA air and 96 kg on a 5,000 divisor." },
        { title: "Stop shipping air inside soft goods", body: "Vacuum or poly packs on apparel and foam remove void that a rigid carton preserves. Gains vary; measure a packed sample." },
        { title: "Run the pivot", body: "A shipment just under a weight break can be cheaper if you rate it at the next minimum. Show both totals." },
        { title: "Leave express when the kilograms justify air", body: "Above roughly 100 kg chargeable, compare consolidated air at /6,000 with the express all-in rate, not only the divisor." },
        { title: "Leave LCL when the CBM justifies a box", body: "A common planning switch from LCL to a 20ft container sits around 12 to 15 CBM once destination CFS minimums are included. Model it; do not treat 15 as a law." },
      ],
    },
    {
      kind: "stacked",
      caption: "Illustrative share of the express bill that is cube, on the 40-carton example",
      source: "768 kg billed at /5,000 versus 560 kg on the scale. Shares are this shipment only.",
      items: [
        { label: "Scale weight", value: 73, color: zaftysViz.navy },
        { label: "Cube above the scale", value: 27, color: zaftysViz.warm },
      ],
    },
  ],
  [chargeableWeightHeadings.lcl]: [
    {
      kind: "table",
      variant: "compare",
      caption: "Weight or measure: three densities, one rule",
      source: "Industry convention: 1 W/M = max(CBM, metric tonnes). Not a statute. Minimums of 1.0 W/M are common and contractual.",
      headers: ["Shipment", "CBM", "Tonnes", "Billed W/M", "Driver"],
      rows: [
        ["40 light cartons", "3.84", "0.56", "3.84", "Measure"],
        ["Dense crate", "1.2", "2.4", "2.4", "Weight"],
        ["Small heavy sample", "0.4", "0.7", "1.0 if a 1 W/M minimum applies", "Minimum, then weight"],
      ],
    },
    {
      kind: "bars",
      caption: "Revenue tons on those three cases (1.0 minimum applied to the sample)",
      source: "Same convention. Confirm the consolidator's rounding (0.01 or 0.1 W/M) on the quote.",
      unit: "W/M",
      items: [
        { label: "Light cartons", value: 3.84 },
        { label: "Dense crate", value: 2.4 },
        { label: "Small sample with minimum", value: 1 },
      ],
    },
    {
      kind: "callout",
      caption: "Call it practice, then model the fixed fees",
      source: "Consolidator tariffs. Destination CFS, documentation, and delivery-order minimums often exceed the ocean W/M line on small shipments.",
      items: [
        {
          title: "The per-CBM rate is not the landed cost",
          body: "Put the W/M line and the fixed destination charges into the landed-cost calculator before you reject a 20ft box on rate alone.",
          tone: "teal",
        },
      ],
    },
  ],
  [chargeableWeightHeadings.checklist]: [
    {
      kind: "steps",
      caption: "Five numbers to lock before the forwarder collects",
      source: "Dispatch practice aligned to carrier DIM rules and the packing-list fields in the ZAFTYS generator.",
      items: [
        { title: "Outer length, width, height", body: "After wrap and strapping, including runners and corner boards. Measure the bulge." },
        { title: "Net, gross, and CBM", body: "Write all three on the packing list. Gross must be at least net. CBM is the outer handling unit." },
        { title: "The divisor on the quote", body: "6,000, 5,000, 166, or 139, plus UPS Daily versus Retail and any FedEx service exception." },
        { title: "A photo at the weighbridge", body: "Tape in frame, pallet ID visible, timestamped. Laser re-dims are hard to reverse without it." },
        { title: "The chargeable weight you expect", body: "Run the manifest in the CBM calculator and staple the result to the file copy of the air waybill or house bill." },
      ],
    },
    {
      kind: "flow",
      caption: "From tape measure to a document the invoice can be checked against",
      source: "ZAFTYS packing list generator and CBM calculator. PDFs are produced in the browser.",
      items: [
        { title: "Measure", body: "Loaded unit, not the empty carton print." },
        { title: "Calculate", body: "CBM and DIM calculator for air, express, and LCL side by side." },
        { title: "Document", body: "Packing list with net, gross, and CBM. Commercial invoice quantities must match." },
        { title: "Tender", body: "Photo plus the expected chargeable weight travel with the shipment file." },
      ],
    },
  ],
  [chargeableWeightHeadings.dispute]: [
    {
      kind: "timeline",
      caption: "A practical re-dim dispute sequence",
      source: "Carrier billing practice. Windows of 7 to 15 days are contractual, not a statute. Read the tariff.",
      items: [
        { phase: "Invoice day", title: "Recompute from your dispatch sheet", body: "Compare billed kilograms with your CBM calculator output. Separate a true re-measure from a divisor or rounding change." },
        { phase: "Same week", title: "Ask for the dimensioner record", body: "Request the laser L, W, H, the scale weight, the date, and the divisor applied. A surcharge without dimensions is not yet evidence." },
        { phase: "Inside the tariff window", title: "File with photos", body: "Attach dispatch photos, the packing list, and your arithmetic. Pay any undisputed portion if the carrier's release rule requires it." },
        { phase: "If the cube was real", title: "Fix the pack, not only the invoice", body: "A lost dispute is still a packing brief for the next shipment: shorter cartons, fewer decks, or a different mode." },
      ],
    },
    {
      kind: "tiles",
      caption: "What usually explains a surprise chargeable weight",
      source: "Audit patterns on air and parcel invoices. Not a frequency statistic.",
      items: [
        { title: "Divisor swap", body: "Quote said 166, invoice used 139. Common when a UPS Retail assumption meets a Daily rating, or a FedEx service code changes." },
        { title: "Piece rounding", body: "You rated an aggregate. The carrier ceiled every carton to the next inch and the next pound." },
        { title: "Pallet added late", body: "Loose-carton CBM was booked. The warehouse palletized before flight and re-measured the deck." },
        { title: "Minimum W/M", body: "A small LCL shipment was billed at 1.0 revenue ton plus fixed CFS, which looks like a weight error and is not one." },
      ],
    },
  ],
};
