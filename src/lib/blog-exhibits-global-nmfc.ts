/** Deep-research exhibits: NMFC Docket 2025-1 density scale and LTL reclass.
 * Spaced hyphens only. Fee dollars are illustrative carrier practice, not NMFTA prices.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const nmfcDensityKpis: readonly BlogKpi[] = [
  {
    value: "19 Jul 2025",
    label: "Docket 2025-1 effective",
    detail:
      "NMFTA Disposition Bulletin 1371: standard 13-sub density scale for commodities moved onto full-density classification.",
  },
  {
    value: "13 subs",
    label: "Class 50 through Class 400",
    detail:
      "Sub 13 is 50 PCF and above (Class 50). Sub 1 is under 1 PCF (Class 400). Breaks in between are fixed by the bulletin.",
  },
  {
    value: "PCF",
    label: "Pounds per cubic foot",
    detail:
      "Weight in pounds divided by cubic feet. Cubic feet = (L x W x H in inches) / 1,728, including pallet and wrap.",
  },
  {
    value: "12.19 to 10.45",
    label: "Worked overhang drop",
    detail:
      "Two 48 x 40 x 48 in pallets at 1,300 lb sit in Class 85. A 51 x 43 x 49 in laser scan falls to Class 92.5.",
  },
  {
    value: "96 in",
    label: "Non-stackable carrier practice",
    detail:
      "Not an NMFTA statute. Some rules tariffs rate a 'do not stack' pallet as if it occupied 96 inches of height.",
  },
  {
    value: "180 days",
    label: "Bill contest window",
    detail:
      "49 U.S.C. 13710 from receipt of the bill. 49 CFR Part 378 is the overcharge procedure. Faster files get faster credits.",
  },
] as const;

export const nmfcDensityTakeaways = [
  "Docket 2025-1, effective 19 July 2025, puts general commodities with no special handling, stowability, or liability onto a 13-sub density scale.",
  "PCF uses the outermost inches and the gross pounds of the handling unit, pallet and wrap included. Catalog net weight is the wrong numerator.",
  "Handling, stowability, and liability still override pure density. ClassIT is the official lookup. A density calculator is the pre-dispatch check.",
  "A shipment within about 0.5 PCF of a break is one inch of overhang away from the next class. The worked two-pallet example crosses 12.0 PCF.",
  "The 96-inch non-stackable treatment and the dollar size of a W&I fee are carrier tariff practice. Do not cite them as NMFTA law.",
  "Dispute with the dimensioner photo, your scale ticket, and the packing list. The federal contest window is 180 days from bill receipt.",
] as const;

export const nmfcDensityReferences = [
  "[NMFTA Disposition Bulletin 1371 (PDF)](https://nmfta.org/wp-content/media/2025/03/Disposition-Bulletin-1371-1.pdf): Docket 2025-1 disposition, including the move to the standard density scale.",
  "[NMFTA implementation note and ClassIT](https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/): effective timing and the official classification tool.",
  "[Decoding density](https://nmfta.org/news/decoding-density-the-freight-factor-you-cant-afford-to-overlook/) and the [13-sub FAQ](https://help.nmfta.org/hc/en-us/articles/38932132157979-NMFC-Changes-FAQ-Can-you-share-with-us-the-density-and-class-breaks-for-the-new-13-sub-structure): the published density breaks.",
  "[NMFC classification FAQs](https://help.nmfta.org/hc/en-us/articles/32790591446427-NMFC-Classification-FAQs): density, handling, stowability, and liability.",
  "[49 U.S.C. 13710](https://uscode.house.gov/us/usc/119-149/t49/s13710/) and [49 CFR Part 378](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-378): the 180-day contest window and overcharge procedure.",
  "[ZAFTYS LTL accessorial guide](/blog/ltl-accessorial-fees-liftgate-limited-access-tonu-detention-guide): how a reclass fee shares an invoice with liftgate, limited access, and overlength.",
] as const;

export const nmfcDensityExhibits: Record<string, readonly BlogExhibit[]> = {
  "What NMFC Docket 2025-1 changed on 19 July 2025": [
    {
      kind: "timeline",
      caption: "From commodity codes to a standard density scale",
      source: "NMFTA Disposition Bulletin 1371 and the July 2025 implementation note. Confirm any later supplement in ClassIT before you rate a live shipment.",
      items: [
        { phase: "Before", title: "Item-level descriptions", body: "Thousands of NMFC items, many on an older density grid or on packaging rules that were hard to audit at a dock." },
        { phase: "Docket 2025-1", title: "Full-density commodities move", body: "General freight without special handling, stowability, or liability hazards maps to the 13-sub scale." },
        { phase: "19 Jul 2025", title: "Effective date", body: "Carriers rating under the NMFC apply the new breaks to items the bulletin moved. Specialty items stay on their own classes." },
        { phase: "After", title: "Lasers got more expensive", body: "When class is density, a one-inch measurement error is a different sub. Terminal dimensioners invoice that difference." },
      ],
    },
    {
      kind: "tiles",
      caption: "What did not disappear",
      source: "NMFTA classification FAQs.",
      items: [
        { title: "Handling", body: "Odd shapes, extra care, or more than one person can hold a higher class than density alone." },
        { title: "Stowability", body: "Non-stackable, overhanging, or space-blocking freight is not 'just a PCF'." },
        { title: "Liability", body: "Value, theft risk, fragility, perishability, or hazard can fix a class above the density sub." },
        { title: "Your contract", body: "An FAK bracket is a pricing agreement. It does not rewrite the NMFC item. It changes what you are billed inside the bracket." },
      ],
    },
  ],
  "The 13-sub density scale from Class 50 to Class 400": [
    {
      kind: "table",
      caption: "Standard density breaks: Sub 13 (densest, cheapest class) to Sub 1",
      source: "NMFTA 13-sub structure as published with Docket 2025-1. Examples are illustrative commodities, not item classifications. Look up the item in ClassIT.",
      headers: ["Sub", "Density (PCF)", "Class", "Illustrative freight"],
      rows: [
        ["13", "50.0 and above", "50", "Steel, brick, dense hardware"],
        ["12", "35.0 to under 50.0", "55", "Cement bags, hardwood flooring"],
        ["11", "30.0 to under 35.0", "60", "Auto parts, heavy castings"],
        ["10", "22.5 to under 30.0", "65", "Books, bottled drinks, tile"],
        ["9", "15.0 to under 22.5", "70", "Canned food, motors"],
        ["8", "12.0 to under 15.0", "85", "Crated machinery"],
        ["7", "10.0 to under 12.0", "92.5", "Computers, commercial refrigeration"],
        ["6", "8.0 to under 10.0", "100", "Metal cabinets"],
        ["5", "6.0 to under 8.0", "125", "Small appliances, telecom racks"],
        ["4", "4.0 to under 6.0", "175", "Apparel, stuffed furniture"],
        ["3", "2.0 to under 4.0", "250", "Mattresses, bulky furniture"],
        ["2", "1.0 to under 2.0", "300", "Assembled light furniture, kayaks"],
        ["1", "Under 1.0", "400", "Foam and other very light bulk"],
      ],
    },
    {
      kind: "bars",
      caption: "Class number by sub (higher class number, higher rate per hundredweight)",
      source: "The class number is not a linear price. Carrier tariffs price each class on a curve. The bar shows the classification step only.",
      unit: "class",
      items: [
        { label: "Sub 13 / 50", value: 50 },
        { label: "Sub 9 / 70", value: 70 },
        { label: "Sub 8 / 85", value: 85 },
        { label: "Sub 7 / 92.5", value: 92.5 },
        { label: "Sub 6 / 100", value: 100 },
        { label: "Sub 5 / 125", value: 125 },
        { label: "Sub 4 / 175", value: 175 },
        { label: "Sub 1 / 400", value: 400 },
      ],
    },
  ],
  "Density, handling, stowability, and liability still all count": [
    {
      kind: "flow",
      caption: "Order of questions before you print a class on the BOL",
      source: "NMFTA classification FAQs. Density is the scale for full-density items, not a waiver of the other three characteristics.",
      items: [
        { title: "1. Is there an item?", body: "ClassIT still starts with the commodity. Docket 2025-1 moved many items to density. It did not delete the classification." },
        { title: "2. Any special characteristic?", body: "If handling, stowability, or liability is special, the item's own class can beat the density sub." },
        { title: "3. Measure density", body: "Only then does PCF pick the sub, from Class 50 down to Class 400." },
        { title: "4. Then the carrier tariff", body: "FAK, non-stackable height, and overlength are pricing rules in the tariff, applied after the class." },
      ],
    },
    {
      kind: "callout",
      caption: "Classes that sit off the 13-sub ladder",
      source: "NMFTA. Not every number between 50 and 500 is a density sub.",
      items: [
        {
          title: "77.5, 110, 150, 200, and 500 still exist",
          body: "They remain for commodities whose handling, liability, or stowability is the point, such as unusually fragile or high-value goods. Do not force those items onto the density table.",
          tone: "navy",
        },
      ],
    },
  ],
  "The PCF formula a weight-and-inspection desk actually uses": [
    {
      kind: "steps",
      caption: "Four steps, in the order the inspection certificate uses them",
      source: "Cubic inches to cubic feet uses 1,728 (12 x 12 x 12). Carriers do not deduct pallet tare.",
      items: [
        { title: "Outermost inches", body: "Longest length, widest width, tallest height of the unit as it will be tendered, including the pallet, caps, and wrap bulge." },
        { title: "Cubic feet", body: "One unit: (L x W x H) / 1,728. Do this per handling unit when sizes differ, then add." },
        { title: "Gross pounds", body: "Floor-scale the loaded pallet. A 45 to 55 lb pallet is part of the weight. Catalog net weight is not." },
        { title: "Divide", body: "PCF = total pounds / total cubic feet for that NMFC line. Same commodity across pallets is combined. Different commodities are separate lines." },
      ],
    },
    {
      kind: "callout",
      caption: "Copy-ready formula",
      source: "Inches and pounds. For centimetres, convert to inches before dividing by 1,728, or convert cubic centimetres to cubic feet consistently. Do not mix.",
      items: [
        {
          title: "PCF = pounds / ((L x W x H) / 1,728)",
          body: "If several identical pallets share one item, multiply both pounds and cubic feet by the count before you divide. Dividing one pallet's PCF is fine only when every pallet matches.",
          tone: "teal",
          copyText: "PCF = total lb / ((L_in x W_in x H_in) / 1728)",
          copyLabel: "Copy formula",
        },
      ],
    },
  ],
  "Worked example: two inches of overhang and a class jump": [
    {
      kind: "table",
      variant: "compare",
      caption: "Two GMA pallets, 650 lb each, nominal versus laser",
      source: "Arithmetic: 48 x 40 x 48 = 53.333 cu ft each; 1,300 / 106.667 = 12.19 PCF. Laser 51 x 43 x 49 = 62.186 cu ft each; 1,300 / 124.37 = 10.45 PCF.",
      headers: ["Measure", "Inches", "Cubic feet (two pallets)", "PCF", "Class"],
      rows: [
        ["Nominal, no overhang", "48 x 40 x 48", "106.67", "12.19", "85 (12.0 to under 15)"],
        ["Laser with bulge and cap", "51 x 43 x 49", "124.37", "10.45", "92.5 (10.0 to under 12)"],
      ],
    },
    {
      kind: "stacked",
      caption: "Illustrative invoice add-on when Class 85 becomes Class 92.5",
      source: "Teaching dollars only: USD 115 linehaul difference plus a USD 125 inspection fee. Carrier tariffs set both numbers.",
      items: [
        { label: "Rate difference", value: 115, color: zaftysViz.navy },
        { label: "W&I admin fee", value: 125, color: zaftysViz.warm },
      ],
    },
    {
      kind: "callout",
      caption: "Why 12.19 PCF was never safe",
      source: "The Class 85 floor is 12.0 PCF. This nominal result sits 0.19 PCF above it.",
      items: [
        {
          title: "Margin under half a PCF",
          body: "The freight-class calculator flags a result within 0.5 PCF of a break. Tighten wrap or drop empty headspace before tender, or book the next class on purpose and avoid the inspection fee.",
          tone: "warm",
        },
      ],
    },
  ],
  "The non-stackable 96-inch rule is carrier practice, not an NMFTA statute": [
    {
      kind: "table",
      variant: "compare",
      caption: "One 48 x 40 x 44 in pallet at 650 lb, actual height versus a 96 in tariff height",
      source: "650 / 48.889 = 13.30 PCF (Class 85). At 96 in height, cubic feet = 106.667 and PCF = 6.09 (Class 125, which starts at 6.0). Some tariffs charge a flat non-stackable fee instead of, or as well as, the height plug.",
      headers: ["Height used", "Cubic feet", "PCF", "Class"],
      rows: [
        ["Actual 44 in", "48.89", "13.30", "85"],
        ["Tariff plug 96 in", "106.67", "6.09", "125"],
      ],
    },
    {
      kind: "bars",
      caption: "PCF collapses when the carrier bills an 8-foot cube for a 44-inch pallet",
      source: "Same 650 lb pallet. The drop crosses two class breaks (15, then 12, then 10, then 8).",
      unit: "PCF",
      items: [
        { label: "Actual 44 in height", value: 13.3 },
        { label: "Billed at 96 in", value: 6.1 },
      ],
    },
  ],
  "Mixed packaging, overlength, and FAK brackets": [
    {
      kind: "tiles",
      caption: "Three pricing rules that sit beside the density table",
      source: "Mixed-article treatment is NMFC practice. Overlength dollars and FAK brackets are contracts. Illustrative fee band: USD 75 to 250 from about 8 feet.",
      items: [
        {
          title: "Mixed articles on one pallet",
          body: "If two classes share one wrapped pallet, carriers may rate the whole weight at the highest class. Split high-class and low-class goods onto separate pallets and separate BOL lines.",
        },
        {
          title: "FAK is a bracket, not a class",
          body: "Example shape: classes 55 through 100 billed as 70. A reclass to 125 can fall outside the bracket and lose the agreement. Read the exhibit.",
        },
        {
          title: "Overlength is extra",
          body: "An 8-foot piece pays a length item even when PCF is correct. Past about 12 feet the step-up is sharp. Shorter crates, or a volume quote, are the alternatives.",
        },
      ],
    },
    {
      kind: "ranges",
      caption: "Illustrative W&I and overlength dollars (carrier tariffs, not NMFTA)",
      source: "Use these only to size the dispute. The statute that matters for timing is 49 U.S.C. 13710, which does not set the fee.",
      items: [
        { label: "Inspection / reclass admin", detail: "Plus the rate difference between classes", low: 100, high: 400, suffix: "USD" },
        { label: "Overlength about 8 to 12 ft", detail: "Per handling unit, typical item", low: 75, high: 250, suffix: "USD" },
        { label: "Non-stackable flat fee", detail: "Where the tariff uses a fee instead of 96 in", low: 125, high: 225, suffix: "USD" },
      ],
    },
  ],
  "Laser dimensioners and the half-PCF boundary": [
    {
      kind: "donut",
      caption: "How close the nominal two-pallet example sits to the Class 85 floor",
      source: "12.19 PCF result. The legal break is 12.0 PCF. The 0.19 gap is the entire safety margin before Class 92.5.",
      slices: [
        { label: "Margin above 12.0 PCF", value: 19, color: zaftysViz.warm },
        { label: "Rest of the Class 85 band to 15.0", value: 281, color: zaftysViz.navy },
      ],
    },
    {
      kind: "callout",
      caption: "What the dimensioner includes that a tape on the carton misses",
      source: "Terminal inspection practice. Ask for the photo before you accept the class.",
      items: [
        { title: "Wrap tails and bulge", body: "Loose film is cube. The laser does not 'know' it is not product.", tone: "warm" },
        { title: "Pallet overhang", body: "One and a half inches per side turned 48 x 40 into 51 x 43 in the worked example.", tone: "navy" },
        { title: "Top cap", body: "An inch of cardboard on a unit already 0.19 PCF above a break is enough.", tone: "teal" },
      ],
    },
  ],
  "How to dispute a reclassification bill inside 180 days": [
    {
      kind: "steps",
      caption: "Evidence order that matches how billing desks actually credit",
      source: "49 U.S.C. 13710 (180 days from receipt) and 49 CFR Part 378 (claim handling). Fifteen to 30 days is a practical target, not the legal limit.",
      items: [
        { title: "Get the certificate and the photo", body: "Overhead image, time stamp, and the inches they used. No image, no basis for the cube they billed." },
        { title: "Send your dock proof", body: "Scale ticket with the pallet on the scale, and a tape in the same frame for length, width, and height." },
        { title: "Attach the packing list", body: "Carton count, net, gross, and outer size. The packing-list generator keeps those fields aligned with the commercial invoice." },
        { title: "Check the FAK exhibit", body: "If the inspected class is still inside the bracket, the reclass should not reprice the line." },
        { title: "Separate mixed lines", body: "If the BOL lumped two commodities, the carrier may have rated all pounds at the higher class. Show the split." },
      ],
    },
    {
      kind: "timeline",
      caption: "180 days is the statute. The photo server will not wait that long",
      source: "Plan the file in the first month. Keep the written claim inside Part 378 even if you also argue by email.",
      items: [
        { phase: "Invoice week", title: "Request the W&I pack", body: "Photo, certificate, item number, and the class math." },
        { phase: "Within 30 days", title: "File with your proof", body: "Scale photo, packing list, and the quote. This is when credits actually move." },
        { phase: "Through day 180", title: "Still contestable", body: "49 U.S.C. 13710 runs from receipt of the bill. Payment does not by itself waive a timely overcharge claim." },
      ],
    },
  ],
  "ClassIT lookup versus a density calculator": [
    {
      kind: "table",
      variant: "compare",
      caption: "Use both. They answer different questions",
      source: "NMFTA ClassIT is the classification system. The ZAFTYS calculator teaches PCF and the 13-sub break so you can see a cliff before pickup.",
      headers: ["Tool", "Answers", "Does not replace"],
      rows: [
        ["ClassIT", "The NMFC item and whether it is full-density or special", "Your tape and your scale"],
        ["Density calculator", "PCF, the sub, and a near-break warning", "The legal item classification or an FAK contract"],
        ["Packing list", "The dimensions and weights you will defend", "The carrier's laser photo"],
      ],
    },
  ],
  "Five checks before the pallet leaves the dock": [
    {
      kind: "steps",
      caption: "Pre-dispatch sequence",
      source: "Operating checklist. Pallet fit detail is in the EUR / GMA guide.",
      items: [
        { title: "Footprint with zero overhang", body: "Cartons inside 48 x 40 in on a GMA pallet, or the EUR footprint you actually used. Overhang is cube." },
        { title: "Film tight, corners strapped", body: "Tails and bulges are what the laser bills." },
        { title: "Gross weight on a scale", body: "Include the pallet. Do not add catalog net weights and hope." },
        { title: "Run PCF, including a non-stackable test", body: "If a cone or a pyramid top will make the carrier use 96 inches, price that class now." },
        { title: "If you are within 0.5 PCF, change the pallet", body: "Two or three inches of wasted height is the difference between Class 85 and Class 92.5 in the worked example." },
      ],
    },
  ],
  "What to do when density sits on a class cliff": [
    {
      kind: "flow",
      caption: "Decision when the calculator shows a near-break warning",
      source: "Commercial choice. Neither option is an NMFTA requirement.",
      items: [
        { title: "1. Recover the inches", body: "Restack, drop a loose cap, or move one carton off the bulge. Re-measure the outermost points." },
        { title: "2. Re-weigh", body: "A heavier true gross can lift PCF. Only if the scale says so. Do not invent weight." },
        { title: "3. Accept the next class", body: "Printing the honest higher class avoids the inspection admin fee, which is often larger than a small rate gap." },
        { title: "4. Change the product", body: "Volume LTL or a partial truckload if the cube is large enough that class rating is the wrong product." },
      ],
    },
    {
      kind: "image",
      caption: "Measure the wrapped unit, not the carton print on the spec sheet",
      source: "ZAFTYS editorial photograph.",
      src: "/images/blog/nmfc-freight-class-density-chart.jpg",
      alt: "Warehouse worker measuring a shrink-wrapped pallet while checking freight class density",
    },
  ],
};
