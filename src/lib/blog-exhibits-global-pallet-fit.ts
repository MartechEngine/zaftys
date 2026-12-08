/** Deep-research exhibits: EUR/EPAL, GMA 48x40, and ISO pallet fit.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const palletFitHeadings = {
  footprints: "Three footprints that do not share a rack or a container plan",
  epal: "EPAL 1: 800 by 1200 mm, tare, and safe working load",
  gma: "GMA 48 by 40 inches and the ANSI MH1 grocery size",
  regional: "Regional sizes: 1200 by 1000 mm and 1100 by 1100 mm",
  counts: "How many pallets fit a 20ft, 40ft, and 40ft high cube",
  pattern: "Straight stow versus pinwheel, and why the count is a range",
  height: "Double-stack height versus the door opening",
  ispm: "ISPM 15 marks and US wood packaging checks",
  pool: "EUR pool marks versus the EPAL stamp",
  tare: "Pallet tare, plastic export pallets, and chargeable weight",
  floor: "Floor-load versus palletized FCL",
  plan: "A container plan to run before the booking",
} as const;

export const palletFitKpis: readonly BlogKpi[] = [
  {
    value: "800 x 1200 x 144",
    label: "EPAL 1, millimetres",
    detail:
      "EPAL labels the Euro pallet as 800 mm x 1,200 mm x 144 mm. Trade shorthand 1,200 x 800 mm is the same deck. Tare is about 25 kg.",
  },
  {
    value: "1,500 kg",
    label: "EPAL 1 safe working load",
    detail:
      "Dynamic safe working load 1,500 kg. On a solid, even surface the bottom pallet in a static stack is rated up to 5,500 kg laden. Racking is a different case.",
  },
  {
    value: "48 x 40 in",
    label: "GMA grocery footprint",
    detail:
      "48 x 40 inches (about 1,219 x 1,016 mm) is the dominant North American grocery size in the ANSI MH1 family. It is not a legal monopoly on every US shipment.",
  },
  {
    value: "ISPM 15",
    label: "Wood in international trade",
    detail:
      "ISPM 15 requires approved treatment and a permanent mark. New EPAL pallets have been heat treated since 1 January 2010. Methyl bromide is not used on EPAL.",
  },
  {
    value: "Ranges",
    label: "Container counts, not a single integer",
    detail:
      "20ft, 40ft, and 40ft high-cube fits depend on straight versus pinwheel stow, overhang, and door clearance. Publish a range and verify the equipment sheet.",
  },
  {
    value: "HT mark",
    label: "What CBP looks for on wood",
    detail:
      "US Customs and Border Protection wood-packaging rules follow ISPM 15. An unmarked wooden pallet is an agriculture hold, not a paperwork typo.",
  },
] as const;

export const palletFitTakeaways = [
  "EPAL 1 is 800 x 1,200 x 144 mm (about 25 kg, 1,500 kg safe working load). Saying 1,200 x 800 mm is the same footprint with the dimensions swapped.",
  "The US grocery pallet is 48 x 40 inches, a leading ANSI MH1 size. European racks and many US retail doors will not accept the other footprint without a re-pallet.",
  "1200 x 1000 mm and 1100 x 1100 mm are common regional sizes in the ISO 6780 family. They are not 'the ISO pallet' as a single object.",
  "Quote container fits as ranges. A 40ft dry box is often planned at about 20 to 21 GMA pallets or about 23 to 25 EUR pallets on one floor, then verified against the stow pattern.",
  "Double-stack against the door opening, not the internal ceiling. Typical door openings are shorter than the internal height, and they vary by box.",
  "International wood needs an ISPM 15 mark. EPAL heat treatment since 2010 does not extend to a repaired, unmarked, or one-way pallet from another pool.",
] as const;

export const palletFitReferences = [
  "[EPAL Euro pallet](https://www.epal-pallets.org/eu-en/load-carriers/epal-euro-pallet): footprint, load, and pool rules for EPAL 1.",
  "[EPAL product datasheet (PDF)](https://www.epal-pallets.org/fileadmin/user_upload/ntg_package/images/Produktdownloads/Produktdatenbla__tter/GB/230309_EPAL_Produktdatenblatt_GB.pdf): 800 x 1,200 x 144 mm, tare, 1,500 kg working load, and stacked laden limit.",
  "[IPPC ISPM 15 (2018) PDF](https://www.ippc.int/static/media/files/publication/en/2019/02/ISPM_15_2018_En_WoodPackaging_Post-CPM13_Rev_Annex1and2_Fixed_2019-02-01.pdf): treatment and the permanent mark for wood packaging in international trade.",
  "[CBP wood packaging material](https://www.cbp.gov/border-security/protecting-agriculture/wpm): US import enforcement of ISPM 15.",
  "[ANSI MH1-2016 preview](https://webstore.ansi.org/preview-pages/MHIA/preview_ANSI+MH1-2016.pdf): pallet size family that includes the 48 x 40 inch grocery footprint.",
  "[ZAFTYS container dimensions guide](/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide): internal and door dimensions to check before you trust a pallet count.",
  "[ZAFTYS chargeable weight formulas](/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas): why pallet tare and deck height change air and courier bills.",
] as const;

export const palletFitExhibits: Record<string, readonly BlogExhibit[]> = {
  [palletFitHeadings.footprints]: [
    {
      kind: "table",
      variant: "compare",
      caption: "Three decks that do not interchange",
      source: "EPAL datasheet; ANSI MH1 grocery size; regional sizes treated as common ISO 6780-family footprints, not a single certified object.",
      headers: ["Name", "Deck", "Typical tare", "Where it is the default"],
      rows: [
        ["EPAL 1 / EUR", "800 x 1,200 mm (144 mm high)", "about 25 kg", "European pool and EUR racking"],
        ["GMA 48 x 40", "1,219 x 1,016 mm", "about 18 to 25 kg", "US grocery and many big-box doors"],
        ["1200 x 1000 mm", "1,200 x 1,000 mm", "Varies by build", "Common Asia-Europe industrial export size"],
        ["1100 x 1100 mm", "1,100 x 1,100 mm", "Varies by build", "Common in Japan and Korea"],
      ],
    },
    {
      kind: "bars",
      caption: "Deck area in square metres (planning geometry)",
      source: "Footprint multiplication only. Overhang of the cartons can be larger than the deck.",
      unit: "m2",
      items: [
        { label: "EPAL 0.96 m2", value: 0.96 },
        { label: "GMA 1.24 m2", value: 1.24 },
        { label: "1200 x 1000", value: 1.2 },
        { label: "1100 x 1100", value: 1.21 },
      ],
    },
    {
      kind: "callout",
      caption: "A pallet plan is a destination constraint, not a factory habit",
      source: "Retailer receiving rules and racking geometry.",
      items: [
        {
          title: "The wrong deck is a cross-dock, not a small gap",
          body: "A EUR pallet into a US grocery door, or a GMA pallet into a EUR rack, is refused or rebuilt. Price the rebuild before you sail.",
          tone: "warm",
        },
      ],
    },
  ],
  [palletFitHeadings.epal]: [
    {
      kind: "tiles",
      caption: "EPAL 1 figures to put on the spec sheet",
      source: "EPAL Euro pallet page and product datasheet. Height is the deck, not the laden cargo.",
      items: [
        { title: "Size", body: "800 mm x 1,200 mm x 144 mm. Trade language 1,200 x 800 mm is the same rectangle." },
        { title: "Tare", body: "About 25 kg for a dry pallet. Wet timber can sit higher. Weigh the actual deck for VGM and air freight." },
        { title: "Working load", body: "1,500 kg safe working load in the EPAL specification, when the pallet is used as specified." },
        { title: "Stack on a solid floor", body: "Datasheet stacked laden limit of 5,500 kg on the bottom pallet, on a solid even surface. Open-beam racking is not that surface." },
      ],
    },
    {
      kind: "callout",
      caption: "Heat treatment is part of the EPAL product, not a sticker you add later",
      source: "EPAL: new pallets heat treated to ISPM 15 since 1 January 2010. Methyl bromide is prohibited for EPAL.",
      items: [
        {
          title: "Look for the HT mark in the ISPM 15 stamp",
          body: "An EPAL logo without a legible ISPM 15 mark, or a pallet repaired outside the pool rules, is not an export document.",
          tone: "navy",
        },
      ],
    },
    {
      kind: "ranges",
      caption: "What 'about 25 kg' should mean on a packing list",
      source: "EPAL typical tare, with a moisture band used for planning. Weigh the shipment for the legal gross.",
      items: [
        { label: "Dry EPAL 1 planning tare", detail: "Datasheet order of magnitude. Confirm on the scale.", low: 23, high: 27, suffix: " kg" },
        { label: "If the timber is wet", detail: "Moisture can push a wooden deck toward 30 kg. Do not copy 25 kg into a VGM from memory.", low: 25, high: 30, suffix: " kg" },
      ],
    },
  ],
  [palletFitHeadings.gma]: [
    {
      kind: "table",
      caption: "48 x 40 inches in metric, and what it is not",
      source: "ANSI MH1-2016 preview identifies the grocery footprint among standard sizes. Tare is a market range for a wooden stringer pallet, not an ANSI mass.",
      headers: ["Fact", "Figure", "Limit of the claim"],
      rows: [
        ["Deck", "48 x 40 in, about 1,219 x 1,016 mm", "Carton overhang is extra"],
        ["Typical wooden tare", "about 18 to 25 kg (about 40 to 55 lb)", "Block pallets and wet wood differ"],
        ["Entry style", "4-way entry is what most grocery doors expect", "A 2-way stringer pallet can be legal and still be refused"],
        ["Standard status", "A dominant ANSI MH1 size", "Not the only size in MH1, and not a customs classification"],
      ],
    },
    {
      kind: "callout",
      caption: "US retail doors are written in inches",
      source: "Receiving rules at major US grocery and marketplace warehouses. Fees below are illustrative of cross-dock rebuilds, not a tariff.",
      items: [
        {
          title: "EUR into a 48 x 40 door is a re-pallet",
          body: "Amazon US FBA and many grocery DCs specify 48 x 40 inch wooden pallets. Budget a per-pallet rebuild and the detention that rebuild causes. Illustrative cross-dock talk tracks of about USD 30 to 50 per pallet are a planning prompt, not a quote.",
          tone: "warm",
        },
      ],
    },
  ],
  [palletFitHeadings.regional]: [
    {
      kind: "table",
      variant: "compare",
      caption: "Regional decks beside EUR and GMA",
      source: "Common export sizes. ISO 6780 is the international size-family standard; cite a specific size, not 'ISO pallet' alone.",
      headers: ["Deck", "Approx. inches", "Floor logic in a 40ft", "Watch-out"],
      rows: [
        ["800 x 1,200 EUR", "31.5 x 47.2", "Often the highest single-floor count of the four", "US grocery doors may reject it"],
        ["1,000 x 1,200", "39.4 x 47.2", "Fewer than EUR, sometimes a better cube for the product", "Confirm pinwheel against door width"],
        ["1,100 x 1,100", "43.3 x 43.3", "Square plan, common in JP/KR domestic trade", "Wastes a strip in a EUR rack"],
        ["1,016 x 1,219 GMA", "40 x 48", "The US default", "Awkward in a European 800 mm rack"],
      ],
    },
    {
      kind: "donut",
      caption: "EPAL deck area as a share of a 1.20 m2 (1200 x 1000 mm) deck",
      source: "Geometry only. 0.96 / 1.20 is 80 percent. The other 20 percent is area the larger deck adds. Not a container count.",
      slices: [
        { label: "EPAL area inside that deck", value: 80, color: zaftysViz.navy },
        { label: "Extra area on 1200 x 1000", value: 20, color: zaftysViz.teal },
      ],
    },
  ],
  [palletFitHeadings.counts]: [
    {
      kind: "table",
      caption: "Single-floor planning ranges (no carton overhang)",
      source: "Stow geometry against typical internal widths near 2,350 mm and internal lengths near 5.9 m (20ft) or 12.0 m (40ft). Verify the CSC plate and the carrier sheet. High cube does not add floor slots; it adds height.",
      headers: ["Equipment", "EPAL 800 x 1200", "GMA 48 x 40", "1200 x 1000"],
      rows: [
        ["20ft dry", "9 to 11", "8 to 10", "8 to 10"],
        ["40ft dry", "23 to 25", "20 to 21", "20 to 22"],
        ["40ft high cube, one floor", "23 to 25", "20 to 21", "20 to 22"],
        ["53ft US dry van", "Often not the inbound plan", "26 to 30", "Check axle and door"],
      ],
    },
    {
      kind: "bars",
      caption: "Planning midpoint of the single-floor range",
      source: "Midpoints of the table ranges for a visual only. Book the range, not the midpoint, until the load plan is drawn.",
      unit: "pallets",
      items: [
        { label: "20ft EPAL mid", value: 10 },
        { label: "20ft GMA mid", value: 9 },
        { label: "40ft EPAL mid", value: 24 },
        { label: "40ft GMA mid", value: 20 },
      ],
    },
    {
      kind: "callout",
      caption: "High cube is a height tool",
      source: "ISO dry-container practice. Internal height rises; floor length and width do not.",
      items: [
        {
          title: "Do not add pallet slots because the box says HC",
          body: "A 40ft high cube holds the same single-floor count as a 40ft standard unless you double-stack. Payload and axle limits still cap the stack.",
          tone: "teal",
        },
      ],
    },
  ],
  [palletFitHeadings.pattern]: [
    {
      kind: "tiles",
      caption: "Why two honest planners disagree by one or two pallets",
      source: "Stow geometry. Ranges in the previous section exist because of these choices.",
      items: [
        { title: "Straight", body: "Decks aligned with the container axis. Simple to count, often leaves a longitudinal gap." },
        { title: "Pinwheel", body: "Alternate the long side. Can pick up a slot on GMA or EUR plans and can also block the door if the last row overhangs." },
        { title: "Overhang", body: "Cartons past the deck edge destroy the theoretical count and can breach the internal width." },
        { title: "Door and forklift", body: "The last row needs a gap for forks and for the door bars. A drawing that touches the door header is not a load plan." },
      ],
    },
    {
      kind: "flow",
      caption: "From footprint to a number you can book",
      source: "Use the container and pallet calculator, then confirm equipment.",
      items: [
        { title: "Pick the real deck", body: "EPAL, GMA, or the regional size, including overhang." },
        { title: "Pick the pattern", body: "Straight or pinwheel. The calculator is the first pass." },
        { title: "Check payload", body: "A full floor of dense goods can hit the container payload before the floor plan is full." },
        { title: "Write a range on the booking", body: "Quote 20 to 21, not 21, until the warehouse confirms the pattern." },
      ],
    },
  ],
  [palletFitHeadings.height]: [
    {
      kind: "table",
      caption: "Door opening, not the ceiling, limits a double stack",
      source: "Typical ISO dry-box bands. Actual door openings vary by manufacturer. Confirm against the container guide and the equipment sheet before you publish a millimetre.",
      headers: ["Box", "Internal height, typical", "Door opening, typical", "Planning cap per pallet if two high"],
      rows: [
        ["40ft standard", "about 2,390 mm", "about 2,280 mm", "About 1,120 mm each, including the deck, with a small fork gap"],
        ["40ft high cube", "about 2,690 mm", "about 2,580 mm", "About 1,270 mm each, including the deck, if the cargo can bear the stack"],
        ["20ft standard", "Similar height to 40ft standard", "Similar door", "Same height cap, fewer floor slots"],
      ],
    },
    {
      kind: "ranges",
      caption: "Laden pallet height that can be planned as two-high",
      source: "Derived from the typical door bands above, including a wooden deck of about 144 to 150 mm inside the laden height. Verify the box.",
      items: [
        { label: "Standard dry door", detail: "Two pallets plus a fork clearance under a door near 2,280 mm.", low: 1050, high: 1120, suffix: " mm" },
        { label: "High-cube door", detail: "Two pallets under a door near 2,580 mm. Cargo must be strong enough. Payload still applies.", low: 1200, high: 1270, suffix: " mm" },
      ],
    },
    {
      kind: "callout",
      caption: "40 GMA or 48 EUR in one high cube is a height story",
      source: "Double the single-floor range only when each laden pallet clears the door and the payload.",
      items: [
        {
          title: "Lightweight and stackable, or it is still one floor",
          body: "A 50 inch (about 1,270 mm) cap is the high-cube planning band, not permission to stack liquids, drums, or crushable cartons.",
          tone: "warm",
        },
      ],
    },
  ],
  [palletFitHeadings.ispm]: [
    {
      kind: "steps",
      caption: "What an international wood pallet must show",
      source: "ISPM 15 (2018) and CBP wood packaging material guidance. Plastic, metal, and manufactured wood panels that the standard exempts are out of scope.",
      items: [
        { title: "Approved treatment", body: "Heat treatment (HT) or, where still permitted by the standard and the destination, another approved method. EPAL uses HT and does not use methyl bromide." },
        { title: "Permanent mark", body: "The ISPM 15 mark: IPPC grain, country code, producer code, and treatment code. Ink that rubs off is a weak mark." },
        { title: "On the wood that ships", body: "Dunnage and crates need the mark too, not only the pallet deck." },
        { title: "Debarked wood", body: "The standard limits residual bark. A marked pallet with large bark patches can still be refused." },
      ],
    },
    {
      kind: "callout",
      caption: "US agriculture enforcement is physical",
      source: "CBP wood packaging material page.",
      items: [
        {
          title: "No mark, no debate about the invoice",
          body: "CBP can order treatment, export, or destruction of noncompliant wood. The commercial invoice cannot replace the stamp.",
          tone: "warm",
        },
      ],
    },
    {
      kind: "timeline",
      caption: "EPAL and ISPM 15, the date that matters",
      source: "EPAL product notes.",
      items: [
        { phase: "Before 2010", title: "Older pool history", body: "Do not assume a legacy pallet in the yard meets today's mark." },
        { phase: "1 Jan 2010", title: "HT on new EPAL", body: "New EPAL pallets are heat treated. Methyl bromide is not an EPAL treatment." },
        { phase: "Export day", title: "Read the stamp anyway", body: "Repairs, mixed blocks, and substitute pallets from outside the pool are a different object." },
      ],
    },
  ],
  [palletFitHeadings.pool]: [
    {
      kind: "table",
      variant: "compare",
      caption: "EUR mark and EPAL mark",
      source: "EPAL describes the licensed Euro pallet and the exchange pool. Dimensions match; the quality system is the difference.",
      headers: ["Mark", "Deck and load", "What the mark adds"],
      rows: [
        ["EPAL on the blocks", "800 x 1,200 x 144 mm, 1,500 kg working load", "Licensed production and inspection under EPAL"],
        ["EUR / UIC-style mark", "Same nominal deck", "A pool mark from the railway-linked system. Exchange depends on the pool rules you are in"],
        ["Unmarked 'euro size'", "May measure 1,200 x 800 mm", "A size, not a pool pallet. No exchange promise and no automatic ISPM 15 compliance"],
      ],
    },
    {
      kind: "callout",
      caption: "Same rectangle, different promise",
      source: "EPAL pool rules. Exchange is a contract with the pool, not a property of the millimetres.",
      items: [
        {
          title: "Interchangeable in many European exchanges when both are genuine pool pallets",
          body: "A one-way export pallet built to the size, without the mark and the treatment, is not returned into the EPAL pool.",
          tone: "teal",
        },
      ],
    },
  ],
  [palletFitHeadings.tare]: [
    {
      kind: "bars",
      caption: "Planning tare per deck (kilograms)",
      source: "EPAL about 25 kg. GMA wooden stringer about 18 to 25 kg (chart uses 22 as a midpoint). Nestable plastic export decks are often about 6 to 10 kg (chart uses 8). Weigh the real pallet.",
      unit: "kg",
      items: [
        { label: "EPAL wood", value: 25 },
        { label: "GMA wood midpoint", value: 22 },
        { label: "Nestable plastic", value: 8 },
      ],
    },
    {
      kind: "table",
      caption: "Twenty decks: the tare you add to gross weight",
      source: "Multiplication of the planning tares. Air DIM also charges the deck volume. See the chargeable-weight guide.",
      headers: ["Build", "Tare for 20 pallets", "When it is the right tool"],
      rows: [
        ["EPAL wood", "about 500 kg", "European pool, racking, heavy dynamic loads"],
        ["GMA wood", "about 360 to 500 kg", "US grocery doors and block or stringer specs they name"],
        ["Nestable plastic", "about 120 to 200 kg", "One-way air or light LCL, where ISPM 15 would otherwise apply to wood"],
      ],
    },
    {
      kind: "callout",
      caption: "Plastic avoids the stamp and still has a load rating",
      source: "ISPM 15 applies to regulated wood packaging. Plastic is outside that rule and still has to carry the freight.",
      items: [
        {
          title: "Under about 1,200 kg dynamic, ask the question. Above it, read the pallet spec.",
          body: "A 6 to 9 kg nestable pallet can save more than 15 kg of scale weight versus an EPAL deck and will not draw a wood-packaging hold. It is the wrong deck for a heavy load on an open rack.",
          tone: "navy",
        },
      ],
    },
  ],
  [palletFitHeadings.floor]: [
    {
      kind: "stacked",
      caption: "Share of mass if cargo is 10,000 kg and 24 wooden decks are 600 kg",
      source: "Pedagogy: 24 x 25 kg = 600 kg of decks, about 6 percent of 10,600 kg. Your cargo mass will differ.",
      items: [
        { label: "Cargo", value: 94, color: zaftysViz.navy },
        { label: "24 wooden decks", value: 6, color: zaftysViz.warm },
      ],
    },
    {
      kind: "table",
      variant: "compare",
      caption: "Palletized versus floor-loaded cartons",
      source: "Operational tradeoff. Lumper fees of a few hundred dollars are an illustration of destination labor, not a port tariff.",
      headers: ["Choice", "What you gain", "What you pay at destination"],
      rows: [
        ["Palletized", "Fork off-load in minutes, cleaner piece count", "Tare, lost cube, and a footprint the receiver must accept"],
        ["Floor loaded", "The deck weight and several cubic metres back", "Manual unload measured in hours, plus lumper or waiting time on the chassis"],
        ["Slip sheet", "Less height than a deck, still a unit", "The receiver needs a push-pull attachment"],
      ],
    },
    {
      kind: "ranges",
      caption: "Cube you are arguing about (planning band, not a survey)",
      source: "A wooden deck is about 0.14 CBM of timber plus the lost stow around it. Floor-load recovery of roughly 15 to 20 percent of usable cube is a planning band for cartons that can be stacked to the door.",
      items: [
        { label: "Usable-cube recovery if the cartons can be stacked tight", detail: "Only when the receiver will floor-unload. Otherwise you pay twice.", low: 15, high: 20, suffix: " %" },
      ],
    },
  ],
  [palletFitHeadings.plan]: [
    {
      kind: "steps",
      caption: "Run this before the booking number exists",
      source: "Container and pallet calculator, then the carrier equipment sheet and ISPM 15 check.",
      items: [
        { title: "Name the destination deck", body: "EPAL, GMA 48 x 40, or a stated regional size. Include overhang." },
        { title: "Name the box", body: "20ft, 40ft, 40ft high cube, or 53ft. High cube is a height choice." },
        { title: "Draw straight and pinwheel", body: "Keep the range. Do not book the optimistic integer." },
        { title: "Check door height and payload", body: "Double-stack only inside the door band and under the payload." },
        { title: "Check the wood mark", body: "ISPM 15 on every wooden item that will cross a border, including dunnage." },
        { title: "Write tare into the packing list", body: "Gross weight and, for ocean, the VGM, include the decks you actually used." },
      ],
    },
    {
      kind: "flow",
      caption: "Tools in the order a planner uses them",
      source: "ZAFTYS container and pallet calculator, then the packing list generator if the piece list is ready.",
      items: [
        { title: "Fit", body: "Container and pallet calculator for the range." },
        { title: "Weight and cube", body: "CBM calculator if any of the freight will move by air, courier, or LCL measure." },
        { title: "Document", body: "Packing list with marks, net, gross, and dimensions." },
        { title: "Book", body: "The confirmation should name the pallet type, not only the container size." },
      ],
    },
  ],
};
