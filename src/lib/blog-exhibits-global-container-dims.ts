/** Deep-research exhibits: 20ft, 40ft, 40ft HC, and 53ft dry van dimensions.
 * Spaced hyphens only. Internal sizes are typical carrier nominals. Read the CSC plate.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const containerDimsKpis: readonly BlogKpi[] = [
  {
    value: "ISO 668",
    label: "External series, not your load plan",
    detail:
      "ISO 668:2020 classifies Series 1 containers by external dimensions and ratings. Usable internals come from the carrier spec and the box in front of you.",
  },
  {
    value: "11 cm",
    label: "Typical door-header drop",
    detail:
      "A standard 40ft often measures about 2.39 m inside and about 2.28 m at the door. Cargo built to the ceiling does not enter.",
  },
  {
    value: "30,480 kg",
    label: "Typical max gross",
    detail:
      "Many 20ft and 40ft dry boxes share that CSC rating. The lighter 20ft tare is why its payload is higher. Confirm the plate.",
  },
  {
    value: "80,000 lb",
    label: "US interstate gross cap",
    detail:
      "Federal gross vehicle weight for a standard combination, subject to the Bridge Formula and state rules. CSC payload is not a road permit.",
  },
  {
    value: "53 ft",
    label: "Domestic, not an ocean ISO box",
    detail:
      "A North American dry van. It does not sail as a 40ft. It is the equipment a transload uses after the port.",
  },
  {
    value: "Two methods",
    label: "SOLAS verified gross mass",
    detail:
      "MSC.1/Circ.1475: weigh the packed container, or weigh all contents and add the tare marked on the box.",
  },
] as const;

export const containerDimsTakeaways = [
  "Plan from internal length, width, height, and the rear door opening. The nominal '20ft' or '40ft' is an external name.",
  "Figures in this guide are typical carrier nominals, including Hapag-Lloyd's published spec. Manufacturers vary. The CSC plate on the left-hand door wins.",
  "Door height is lower than internal height. A standard box near 2.28 m at the door will not take a crate built to a 2.39 m ceiling.",
  "Pallet counts are pattern counts: about 10 GMA or 11 EUR on a 20ft floor, about 20 GMA or 23 to 25 EUR on a 40ft floor. Pinwheel and overhang change them.",
  "A 20ft often has about 1,500 kg more CSC payload than a 40ft because the empty box is lighter. US road law still caps the combination near 80,000 lb gross.",
  "The 53ft dry van is domestic equipment. Three high cubes of usable cube can consolidate toward two 53ft vans. VGM still applies to the ocean box before that.",
] as const;

export const containerDimsReferences = [
  "[ISO 668:2020](https://www.iso.org/standard/76912.html): Series 1 freight containers, classification, dimensions, and ratings. External standard. Not a promise of internal millimetres.",
  "[Hapag-Lloyd container specification (PDF)](https://www.hapag-lloyd.com/content/dam/website/downloads/press_and_media/publications/15211_Container_Specification_engl_Gesamt_web.pdf): carrier nominal internals, door openings, and payloads. Other lines differ by a centimetre or two and by tare.",
  "[IMO MSC.1/Circ.1475](https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/MSC.1%20Circ.1475.pdf) and the [IMO VGM page](https://www.imo.org/en/ourwork/safety/pages/verification-of-the-gross-mass.aspx): SOLAS verified gross mass, Method 1 and Method 2.",
  "[FHWA Bridge Formula Weights](https://ops.fhwa.dot.gov/freight/publications/brdg_frm_wghts/index.htm): why a legal ocean payload can be an overweight US highway move. State permits sit on top of the federal gross limit.",
  "[ZAFTYS pallet-fit guide](/blog/eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit) and [LCL versus FCL guide](/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide): floor patterns, and when usable CBM changes the booking.",
] as const;

export const containerDimsExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why the nominal 20ft and 40ft names fail at the dock": [
    {
      kind: "callout",
      caption: "Three measurements, and only one of them is the name on the booking",
      source: "ISO 668 covers the external series. Load planners need the carrier internal and the door opening.",
      items: [
        {
          title: "External nominal",
          body: "20ft or 40ft is how the slot is sold. Corner castings and the steel envelope are what ISO classifies.",
          tone: "navy",
        },
        {
          title: "Internal nominal",
          body: "Typical dry internals are about 5.90 m or 12.03 m long, 2.35 m wide, and 2.39 m high (2.69 m on a high cube). Your box can differ.",
          tone: "teal",
        },
        {
          title: "Door opening",
          body: "The header and the locking gear steal height and a little width. If the crate does not pass the door, the internal ceiling is irrelevant.",
          tone: "warm",
        },
      ],
    },
    {
      kind: "tiles",
      caption: "What eats the inches between the name and the freight",
      source: "Physical construction. Not a defect.",
      items: [
        { title: "Sidewalls", body: "Corrugated steel. Internal width near 2.35 m is already net of that corrugation on a typical spec." },
        { title: "Floor", body: "Plywood or plank over the cross members. Pallet height starts above it, and the door still has to clear the load." },
        { title: "Header and gear", body: "The rear frame drops the usable entry height below the ceiling." },
        { title: "Corner castings", body: "They are outside the internal box, but they are why you do not plan a crate to the external width." },
      ],
    },
  ],
  "Typical internal dimensions: ISO 668 ratings versus carrier nominals": [
    {
      kind: "table",
      caption: "Planning nominals. Verify the CSC plate and, if you can, the millimetres on the unit",
      source: "Internal and door figures follow typical carrier publications such as Hapag-Lloyd's container specification. ISO 668 is the external classification. Tare and payload vary by about 150 kg and by manufacturer.",
      headers: ["Equipment", "Internal L x W x H", "Door W x H", "Geometric CBM", "Typical tare", "Typical CSC payload"],
      rows: [
        ["20ft dry", "5.90 x 2.35 x 2.39 m", "2.34 x 2.28 m", "33.2", "2,280 kg", "28,200 kg"],
        ["40ft dry", "12.03 x 2.35 x 2.39 m", "2.34 x 2.28 m", "67.7", "3,750 kg", "26,700 kg"],
        ["40ft high cube", "12.03 x 2.35 x 2.69 m", "2.34 x 2.58 m", "76.3", "3,940 kg", "26,500 kg"],
        ["45ft high cube", "13.55 x 2.35 x 2.69 m", "2.34 x 2.58 m", "86.0", "4,800 kg", "27,600 kg"],
        ["53ft US dry van", "16.00 x 2.54 x 2.79 m", "2.50 x 2.74 m", "113.6", "About 6,800 kg", "Road limit, not CSC"],
      ],
    },
    {
      kind: "bars",
      caption: "Geometric internal volume, typical nominals",
      source: "Usable cube is lower. See the pallet and carton chapters. 53ft is domestic road equipment.",
      unit: "CBM",
      items: [
        { label: "20ft", value: 33.2 },
        { label: "40ft", value: 67.7 },
        { label: "40ft HC", value: 76.3 },
        { label: "45ft HC", value: 86 },
        { label: "53ft van", value: 113.6 },
      ],
    },
  ],
  "The rear door opening is lower than the internal ceiling": [
    {
      kind: "table",
      variant: "compare",
      caption: "Ceiling versus door, and a safe loaded height that still clears the header",
      source: "Typical nominals. Leave a few centimetres for forklift tilt. Do not design to the last millimetre of the brochure.",
      headers: ["Box", "Internal height", "Door height", "Practical loaded height"],
      rows: [
        ["20ft and 40ft standard", "2.39 m (about 94 in)", "2.28 m (about 90 in)", "About 2.22 m (87.5 in)"],
        ["40ft and 45ft high cube", "2.69 m (about 106 in)", "2.58 m (about 101.5 in)", "About 2.52 m (99 in)"],
        ["53ft dry van", "About 2.79 m (110 in)", "About 2.74 m (108 in)", "Still confirm the trailer, not this row"],
      ],
    },
    {
      kind: "ranges",
      caption: "Width is tight as well: internal wall versus door versus a single crate",
      source: "Typical 20ft and 40ft dry. A crate at internal width will jam on the door or on the corrugation.",
      items: [
        { label: "Internal width", detail: "Wall to wall, typical", low: 234, high: 236, suffix: "cm" },
        { label: "Door width", detail: "Slightly under the internal width", low: 233, high: 234, suffix: "cm" },
        { label: "Single-crate plan width", detail: "Leave maneuvering room", low: 220, high: 228, suffix: "cm" },
      ],
    },
    {
      kind: "callout",
      caption: "The failure mode",
      source: "Repeated at export docks. The fix is to design to the door, not the ceiling.",
      items: [
        {
          title: "Built to 2.34 m, stopped at 2.28 m",
          body: "A crate that fits under a 2.39 m ceiling still will not pass a 2.28 m standard door. High cube exists so the door, not just the roof, clears a taller load.",
          tone: "warm",
        },
      ],
    },
  ],
  "Pallet floor counts: EUR, GMA, and pinwheel patterns": [
    {
      kind: "table",
      caption: "Single-tier floor counts. Double-stack only if the door and the product allow it",
      source: "Straight-in patterns. Pinwheel can add a pallet on a 40ft and several on a 53ft. Confirm with the container and pallet calculator. See the EUR versus GMA guide for footprints.",
      headers: ["Equipment", "EUR 1200 x 800 floor", "GMA 48 x 40 in floor", "Notes"],
      rows: [
        ["20ft", "11", "10", "Single tier. Do not assume a second layer"],
        ["40ft standard", "23 to 25", "20, sometimes 21 pinwheel", "Door height blocks most double stacks"],
        ["40ft high cube", "23 to 25", "20, sometimes 21 pinwheel", "Double-stack if each pallet is about 127 cm or under, including the deck"],
        ["53ft dry van", "33 to 34", "26 straight, about 30 pinwheel", "Wider (about 2.54 m), so two 48 in pallets sit side by side"],
      ],
    },
    {
      kind: "bars",
      caption: "Typical straight GMA floor count",
      source: "Pattern counts, not a guarantee. Overhang, dunnage, and bracing reduce them.",
      unit: "pallets",
      items: [
        { label: "20ft", value: 10 },
        { label: "40ft / 40HC", value: 20 },
        { label: "53ft straight", value: 26 },
        { label: "53ft pinwheel", value: 30 },
      ],
    },
    {
      kind: "donut",
      caption: "Why a 53ft holds more GMA pallets than a 40ft: extra positions, not magic",
      source: "Illustrative straight-load comparison, 26 versus 20. Pinwheel widens the gap further.",
      slices: [
        { label: "GMA positions also in a 40ft", value: 20, color: zaftysViz.navy },
        { label: "Extra positions on a 53ft straight load", value: 6, color: zaftysViz.teal },
      ],
    },
  ],
  "CSC plate payload versus the weight the road will actually allow": [
    {
      kind: "table",
      variant: "compare",
      caption: "Sea rating versus a planning road limit",
      source: "CSC figures are typical plates. US road cargo is what remains under the federal gross cap and the Bridge Formula after tractor and chassis. EU figures assume a heavy combination and are country-specific. Not a permit.",
      headers: ["Equipment", "Typical CSC payload", "US road cargo, planning", "EU road cargo, planning"],
      rows: [
        ["20ft dry", "About 28,200 kg", "Often 17 to 20 t without a special chassis", "Often about 24 to 26 t on a 44 t combination"],
        ["40ft / 40HC", "About 26,500 kg", "Often about 19.7 to 20.0 t (near 44,000 lb)", "Often about 24 to 26 t"],
        ["53ft dry van", "Not an ocean CSC box", "About 20.4 t (45,000 lb) of cargo inside an 80,000 lb combination", "Not used as EU ocean equipment"],
      ],
    },
    {
      kind: "stacked",
      caption: "Illustrative US 80,000 lb combination: where the gross goes on a loaded 40ft move",
      source: "Teaching split so the CSC payload does not get mistaken for highway payload. Tractor, chassis, and container tare vary. The federal cap is the gross, under the Bridge Formula.",
      items: [
        { label: "Cargo, about 44,000 lb", value: 44000, color: zaftysViz.navy },
        { label: "Container tare, about 8,300 lb", value: 8300, color: zaftysViz.primaryBright },
        { label: "Tractor, chassis, fuel", value: 27700, color: zaftysViz.slate },
      ],
    },
  ],
  "Why a 20ft often carries more cargo weight than a 40ft": [
    {
      kind: "flow",
      caption: "The arithmetic on a shared 30,480 kg maximum gross",
      source: "Typical rating. Some boxes are plated higher or lower. Read MAX GROSS and TARE on the CSC plate, then subtract.",
      items: [
        { title: "1. Same max gross", body: "A common dry rating is 30,480 kg (67,200 lb) for both 20ft and 40ft." },
        { title: "2. Different tare", body: "A 20ft often tares near 2,280 kg. A 40ft often tares near 3,750 kg. The high cube is a little heavier still." },
        { title: "3. Payload is the difference", body: "About 28,200 kg versus about 26,700 kg. Roughly 1,500 kg more cargo in the smaller box, on the ship." },
        { title: "4. The road may ignore both", body: "Destination axle and gross limits can cap either box far below the plate. Dense tile at 25 t in a 40ft can be legal at sea and illegal on a US interstate." },
      ],
    },
    {
      kind: "bars",
      caption: "Typical CSC payload: 20ft versus 40ft versus 40ft high cube",
      source: "Kilograms, typical plates. Not your box until you read it.",
      unit: "kg",
      items: [
        { label: "20ft", value: 28200 },
        { label: "40ft", value: 26700 },
        { label: "40ft HC", value: 26500 },
      ],
    },
  ],
  "Worked plan: 600 cartons in a 40ft standard versus a 40ft high cube": [
    {
      kind: "table",
      variant: "compare",
      caption: "600 cartons, 60 x 40 x 40 cm, 18 kg, on EUR pallets (120 x 80 x 14.4 cm, 25 kg)",
      source: "Carton cube 0.096 CBM; 600 cartons = 57.6 CBM and 10,800 kg. Four cartons per EUR layer. Door limits: standard about 228 cm, high cube about 258 cm.",
      headers: ["Plan", "40ft standard", "40ft high cube"],
      rows: [
        ["Layers that pass the door", "5 (214.4 cm with the pallet)", "6 (254.4 cm with the pallet)"],
        ["Cartons per pallet", "20", "24"],
        ["Pallets on the floor", "24", "25, or 24 plus loose cartons"],
        ["Cartons loaded", "480", "600"],
        ["Left behind", "120", "0"],
        ["Cargo plus pallets", "Not the full shipment", "11,425 kg, about 43 percent of a 26,500 kg payload"],
      ],
    },
    {
      kind: "callout",
      caption: "Why double-stack fails this particular pallet",
      source: "Three layers plus pallet = 134.4 cm. Two such pallets = 268.8 cm, which is over the 258 cm high-cube door.",
      items: [
        {
          title: "One tall stack beats two short stacks here",
          body: "High cube wins by allowing a sixth layer on one tier, not by double-stacking a 134 cm pallet. Product that cannot be stacked six high needs a different pattern. Model it in the pallet calculator before you book the cheaper standard box.",
          tone: "teal",
        },
      ],
    },
    {
      kind: "bars",
      caption: "Cartons that actually pass the door",
      source: "Same 600-carton order. The standard box is not 'almost enough'.",
      unit: "cartons",
      items: [
        { label: "Order", value: 600 },
        { label: "40ft standard", value: 480 },
        { label: "40ft high cube", value: 600 },
      ],
    },
  ],
  "The 45ft high cube, and when a carrier will not offer it": [
    {
      kind: "tiles",
      caption: "A 45ft is real equipment and a lane-specific offer",
      source: "Typical internal about 13.55 x 2.35 x 2.69 m and about 86 CBM. Availability is commercial.",
      items: [
        { title: "More floor", body: "About 27 EUR pallets is a planning count, versus 23 to 25 in a 40ft. Width does not change." },
        { title: "Same door family as a 40HC", body: "About 2.58 m door height. The extra is length, not a taller door than a 40ft high cube." },
        { title: "Not on every string", body: "Some terminals, rail ramps, and inland chassis pools do not take 45ft. A booking confirmation that says 40HC is not a 45ft." },
        { title: "Payload is not automatically higher", body: "Typical payload can sit near 27.6 t on the plate and still be road-limited. Read the plate." },
      ],
    },
  ],
  "The 53ft dry van is North American domestic equipment, not an ISO box": [
    {
      kind: "table",
      variant: "compare",
      caption: "Do not book a 53ft on an ocean bill, and do not plan a 40ft as if it were 53ft wide",
      source: "Typical internals. The width gap is why two 48-inch GMA pallets fit side by side in the van and not in the ISO box (96 in versus about 92.5 in internal).",
      headers: ["", "40ft high cube", "53ft dry van"],
      rows: [
        ["Role", "ISO ocean container", "US and Canada domestic trailer"],
        ["Internal length", "12.03 m (about 39 ft 6 in)", "About 16.00 m (about 52 ft 6 in)"],
        ["Internal width", "2.35 m (about 92.5 in)", "2.54 m (about 100 in)"],
        ["Internal height", "2.69 m", "About 2.79 m"],
        ["GMA floor", "About 20", "26 straight, about 30 pinwheel"],
        ["Weight regime", "CSC plate, then destination road law", "US gross and bridge formula, about 45,000 lb cargo as a planning cargo cap"],
      ],
    },
    {
      kind: "callout",
      caption: "The width is the quiet advantage",
      source: "48 in + 48 in = 96 in. A 100 in van accepts that pair. A 92.5 in container does not, so GMA loads turn or pinwheel and lose positions.",
      items: [
        {
          title: "Two GMA pallets abreast",
          body: "That single geometric fact, plus about 13 ft of extra length, is why a 53ft is the domestic cube king and a useless thing to type into an ocean booking.",
          tone: "navy",
        },
      ],
    },
  ],
  "Port transload into 53ft vans versus an intact ocean box inland": [
    {
      kind: "stacked",
      caption: "Illustrative cube: three 40ft high cubes of usable freight versus two 53ft vans",
      source: "Teaching usable cube of about 68 CBM per high cube and about 100 CBM per 53ft. 3 x 68 = 204. 2 x 100 = 200. Your cartons, not these round numbers, decide the fit.",
      items: [
        { label: "Three 40HC usable", value: 204, color: zaftysViz.navy },
        { label: "Two 53ft usable", value: 200, color: zaftysViz.teal },
      ],
    },
    {
      kind: "tiles",
      caption: "When intact inland point intermodal still wins",
      source: "Operating choice. Detention and per diem rules are in the demurrage guide.",
      items: [
        { title: "One or two heavy boxes", body: "Transload labour can cost more than the inland move of the ocean box, especially when the cargo is dense and already legal on the road." },
        { title: "Many light boxes", body: "Three high cubes toward two 53ft vans drops an inland leg and returns the ocean equipment at the port, which stops the per-diem clock." },
        { title: "Overweight at the US gate", body: "A 40ft at 25,000 kg can be legal on the ship and about 11,000 lb over a standard US combination. Transload, a tri-axle, or a state permit are the three exits. Price them before the vessel sails." },
      ],
    },
  ],
  "SOLAS verified gross mass: Method 1 and Method 2": [
    {
      kind: "flow",
      caption: "Two legal methods, one cutoff",
      source: "IMO MSC.1/Circ.1475 and the IMO verified gross mass page. No packed export container is loaded without a VGM.",
      items: [
        { title: "Method 1", body: "Weigh the packed container on a certified scale, usually on the chassis, and subtract the tractor and chassis tare." },
        { title: "Method 2", body: "Weigh every package, pallet, and piece of dunnage, add them, and add the tare printed on the CSC plate." },
        { title: "The document", body: "A packing list with net, gross, and cube is the Method 2 worksheet. The packing-list generator totals those fields." },
        { title: "The cutoff", body: "The carrier's VGM cutoff is before loading. A correct weight after the cutoff is still a rolled booking." },
      ],
    },
    {
      kind: "callout",
      caption: "Balance is not optional just because the total is legal",
      source: "Ship and road practice. A concentrated load fails axles and can be unstable under a crane.",
      items: [
        {
          title: "Do not put most of the mass in one half",
          body: "Heavy machinery should be centred and blocked, not parked against the doors or the nose. The CSC payload and the VGM can both be 'correct' on a box that is still unsafe to lift or illegal on axles.",
          tone: "warm",
        },
      ],
    },
    {
      kind: "steps",
      caption: "Method 2 arithmetic for the 600-carton high-cube plan",
      source: "Worked masses from this guide. Add the actual CSC tare of the box you were allotted, not the brochure 3,940 kg, if they differ.",
      items: [
        { title: "Cargo", body: "600 x 18 kg = 10,800 kg." },
        { title: "Pallets", body: "25 x 25 kg = 625 kg." },
        { title: "Dunnage and wrap", body: "Weigh it. Do not leave it off because it feels light." },
        { title: "Tare", body: "Add the CSC tare. VGM is cargo plus packaging plus tare, not cargo alone." },
      ],
    },
  ],
  "Load-planning checklist before the crane cutoff": [
    {
      kind: "steps",
      caption: "Sequence that prevents a door failure and an overweight truck",
      source: "Use the container and pallet calculator for the pattern and the CBM calculator if any of the freight may move LCL instead.",
      items: [
        { title: "Read the plate", body: "Max gross, tare, and payload on the actual box. Brochure figures are the plan. The plate is the limit." },
        { title: "Design to the door", body: "Height and width must clear the opening, with a margin for tilt. High cube is a door decision as much as a cube decision." },
        { title: "Count pallets for the pattern", body: "Straight, turned, or pinwheel. EUR and GMA are not interchangeable footprints." },
        { title: "Test weight twice", body: "Against CSC payload, then against the destination road gross and the bridge formula. A legal ship can still be an illegal highway." },
        { title: "File VGM from the packing list", body: "Method 2 needs the same gross the packing list shows, plus tare. Method 1 needs a scale ticket." },
        { title: "Only then compare 20, 40, and 40HC rates", body: "A cheaper standard 40ft that leaves 120 cartons behind is not cheaper. Run the leftover as a second box or as LCL and add those dollars." },
      ],
    },
    {
      kind: "image",
      caption: "Four different envelopes: 20ft, 40ft, 40ft high cube, and a 53ft domestic van",
      source: "ZAFTYS editorial photograph. Dimensions in the tables are typical nominals, not a measurement of this yard.",
      src: "/images/blog/shipping-container-dimensions-20-40-hc-53.jpg",
      alt: "20ft, 40ft, and 40ft high-cube containers beside a 53ft dry van trailer in a depot yard",
    },
  ],
};
