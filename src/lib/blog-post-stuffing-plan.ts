/** Deep-research blog post: 3D container loading & stuffing plan guide.
 * Expanded handbook edition with nested H3 subsections, container-type reference table,
 * composite loading-day failure walkthrough, ISPM-15 & desiccant sizing guide, and live links.
 */
import type { BlogFaq, BlogSection } from "@/lib/blog-data";
import { stuffingPlanExhibits } from "@/lib/blog-exhibits-stuffing-plan";

const ex = (heading: string) => stuffingPlanExhibits[heading];

export const stuffingPlanFaqs: readonly BlogFaq[] = [
  {
    question: "Why can't I fit 76 CBM of cartons inside a 76 CBM 40ft High Cube container?",
    answer:
      "Carton dimensions rarely divide evenly into the box's internal 12.03 x 2.35 x 2.69 m walls - plus you lose volume to wall gaps, carton bulge, headroom, pallets/dunnage, and rear-door safety clearance. Typical real-world loose loading fills 76%-84%; palletized double-stack fills ~62%-70%.",
  },
  {
    question: "How do I quickly increase carton count inside a 40HC without changing box size?",
    answer:
      "Test rotated mixed-row pinwheel modules (e.g., 3 cartons wide + 1 turned 90 degrees) instead of straight rows. On 60x40x40 cm cartons, that single geometry swap raises fit from 600 to 660 cartons (+10.0%) in the exact same container.",
  },
  {
    question: "What is a safe Center-of-Gravity (CoG) range inside a 40ft container?",
    answer:
      "Under CTU Code balance principles, keep longitudinal CoG as close as practical to mid-box - ideally within +-5% of container length (5.4 m - 6.6 m from the nose on a 12.0 m box) - and transverse CoG near the center line.",
  },
  {
    question: "What happens if an export container misses SOLAS VGM?",
    answer:
      "Under IMO SOLAS Chapter VI, Regulation 2, carriers follow a strict 'No VGM, No Load' rule - the box gets rolled off the vessel at your origin port, triggering storage, demurrage, and missed customer delivery windows.",
  },
  {
    question: "What is the ISPM 15 rule for wooden pallets and timber bracing?",
    answer:
      "Any solid wood packaging (pallets, skids, crates, timber chocking) moving in international trade must be heat-treated (or approved treatment) and carry a legible IPPC HT stamp. Untreated wood triggers port quarantine holds, fumigation bills, or forced re-export.",
  },
  {
    question: "Does container weight balance matter on Indian road trailers?",
    answer:
      "Yes. A nose-heavy ocean container transfers excess weight straight onto the tractor drive axle, risking fines and mandatory offloading under Sections 113 & 194 of the Motor Vehicles Act even if total gross weight looks legal.",
  },
  {
    question: "Where can I run free CBM, 32ft load, and axle checks before stuffing?",
    answer:
      "Use the 24 free no-login browser tools at zaftys.com (CBM / DIM Weight, Container & Pallet Load Calculator, 32ft Load Calculator, Axle & GVW Calculator, LR / Bilty PDF Maker), and manage global stuffing plans inside ZAFTYS International EXIM AI TMS.",
  },
] as const;

export const stuffingPlanSections: readonly BlogSection[] = [
  {
    heading: "Why naive CBM division fails on every real loading dock",
    paragraphs: [
      "Most stuffing mistakes happen on a pocket calculator: someone divides a 40ft High Cube's 76.0 CBM by a carton's 0.096 CBM, writes '791 cartons will fit!' on the PO - and on loading day, 191 cartons stay stranded on the warehouse floor while the export truck waits past cutoff.",
      "Composite loading-day failure (details changed): a textile exporter in Tiruppur confirmed 750 master cartons into a single 40HC based purely on supplier CBM math. When the last 135 cartons refused to clear the rear doors, the exporter had to book an emergency LCL shipment costing $1,480 extra plus a second customs clearance fee and a delayed LC presentation.",
      "Two physical losses follow bad container stuffing: shipping air instead of cargo (unrotated cartons drop a 40HC from 660 down to 540-600, wasting ~$400 per container / $24,000/yr across 5 boxes a month), and dangerous nose-heavy loading that shifts Center of Gravity off-center, fails CTU Code balance guidance, and overloads tractor drive axles on Indian highways.",
    ],
    bullets: [
      "Unusable edge gaps: 5 x 0.40 m = 2.00 m inside a 2.35 m container leaves a 35 cm dead strip along the wall.",
      "Top headroom gap: you cannot slice a 40 cm carton in half to fill the last 29 cm beneath the roof.",
      "Carton bulge: 1-2 cm per cardboard row compounds into 15 cm across 10 tightly packed rows.",
      "Door swing & lashing clearance: reserve 15-30 cm at the rear doors so cargo never presses lock bars.",
      "Dunnage, pallets & airbags: wooden pallets alone consume 14-16 cm of vertical floor height.",
    ],
  },
  {
    heading: "Where 76.0 CBM really goes inside a 40HC",
    paragraphs: [
      "In a realistic mixed 40ft High Cube stuffing profile, packed cargo occupies 80.0% (60.80 CBM). The remaining 20% disappears into uneven stack headspace (7%, 5.32 CBM), pallets/dunnage/airbags (6%, 4.56 CBM), door-end swing clearance (5%, 3.80 CBM), and wall gaps/carton bulge (2%, 1.52 CBM).",
      "Always plan around achievable cube fill percentages before quoting PO quantities: 76%-84% for loose cartons, ~62%-70% for double-stacked EUR/GMA pallets, and ~38%-45% for tall or fragile single-tier pallets. Test live dimensions in our [Container & Pallet Load Calculator](/free-tools/container-pallet-load-calculator) and [CBM & DIM Weight Calculator](/free-tools/cbm-dim-weight-calculator).",
    ],
    exhibits: ex("Where 76.0 CBM really goes inside a 40HC"),
    subsections: [
      {
        heading: "Quick reference: internal cube vs realistic planning target",
        paragraphs: [
          "Compare nominal spec-sheet volume against practical loading targets across the three most common export boxes (verify exact CSC door plates before stuffing):",
        ],
        exhibits: [
          {
            kind: "table",
            caption: "Typical nominal vs practical usable CBM by container size",
            source: "Reference planning bands. Always confirm exact internal dimensions and payload on the container door plate.",
            headers: ["Container", "Nominal CBM", "Loose carton target", "Double-stacked pallets"],
            rows: [
              ["20ft Dry (20GP)", "~33.2 CBM", "25 - 28 CBM", "20 - 23 CBM"],
              ["40ft Dry (40GP)", "~67.7 CBM", "52 - 57 CBM", "42 - 47 CBM"],
              ["40ft High Cube (40HC)", "~76.0 CBM", "58 - 64 CBM", "47 - 53 CBM"],
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "Exact 3D fit, CoG balance & SOLAS VGM math",
    paragraphs: [
      "Using the exact same 60x40x40 cm master carton inside a 12.03x2.35x2.69 m 40HC: Rotated B (0.60 m wide) fits 30 x 3 x 6 = 540 cartons (68.2% fill, $7.41/carton at $4,000 freight); Straight A (0.40 m wide) fits 20 x 5 x 6 = 600 cartons (75.8%, $6.67/carton); and a Mixed Pinwheel 1.20 m module (9 straight + 2 turned = 11/layer) fits 10 x 11 x 6 = 660 cartons (83.4%, $6.06/carton) - saving $400/box ($24,000/year across 5 containers/month).",
      "On weight balance: placing 12,000 kg heavy crates at 3.0 m (nose) plus 6,000 kg light cartons at 9.0 m (door) yields CoG = 90,000 / 18,000 = 5.0 m from nose - failing the 5.4 m to 6.6 m (+-5%) safe zone! Shift heavy crates rearward toward 5.5-6.0 m and brace both ends symmetrically.",
    ],
    exhibits: ex("Exact 3D fit, CoG balance & SOLAS VGM math"),
    subsections: [
      {
        heading: "How to verify transverse (left-to-right) balance quickly",
        paragraphs: [
          "Off-center side-to-side loading causes sudden sway on highway roundabouts and uneven twist-lock strain at gantry lifts. Keep heavy drums, steel bundles, or machinery evenly split across the container centerline - if one heavy 2,000 kg skid sits 40 cm left of center, counterweight it with balanced dunnage or place it directly centered on longitudinal timber runners.",
        ],
      },
    ],
  },
  {
    heading: "The four core stuffing patterns (when to use each)",
    paragraphs: [
      "Match your stacking pattern to carton crush rating and lane vibration rather than defaulting to brick-layering every box. Column stacking preserves 100% vertical edge compression strength for heavy ocean voyages, while brick/interlock cuts crush strength by ~15%-20% in exchange for shift stability on lighter retail cartons.",
      "For uniform 60x40 cm export cartons, mixed pinwheel modules capture the highest cube fill (82%-85%) while naturally locking lateral walls together. Review our pallet sizing companion: [EUR/EPAL vs GMA 48x40 vs ISO Pallets](/blog/eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit) and [Shipping Container Dimensions Guide](/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide).",
    ],
    exhibits: ex("The four core stuffing patterns (when to use each)"),
  },
  {
    heading: "Heavy-bottom weight distribution, floor limits & Indian highway axle checks",
    paragraphs: [
      "Even when a packed container stays under its door-plate MAX GROSS weight, concentrated or off-center loading causes two failures: container floor punching (spread heavy coils, dies, and machinery across longitudinal hardwood dunnage spanning multiple cross-members per ISO Series 1 design guidance) and Indian highway axle-load fines under Sections 113 & 194 of the Motor Vehicles Act.",
      "Before sending any skeletal trailer out of your plant or CFS gate on corridors like [JNPT / Nhava Sheva](/logistics/corridors/jnpt-nhava-sheva-container) or [Mundra Port EXIM](/logistics/corridors/mundra-port-exim), check domestic box fit and legal weights with our free [32ft Load Calculator](/free-tools/32ft-container-load-calculator) and [Axle & GVW Calculator](/free-tools/axle-load-gvw-calculator).",
    ],
  },
  {
    heading: "CTU Code blocking, bracing, dunnage & moisture control",
    paragraphs: [
      "Follow the joint IMO/ILO/UNECE CTU Code essentials before locking container doors: keep heavy low and fragile high; fill side-to-side voids >15 cm with dunnage airbags, honeycomb, or timber chocking; fit a rear-door restraint net or timber bracing bar so cargo never avalanches onto dock workers when doors swing open.",
      "Kill 'container rain' condensation on humid ocean voyages by hanging calcium-chloride desiccants clear of carton contact, running an inside-out daylight door-gasket inspection (zero pinholes of light), and confirming every piece of export solid wood carries the heat-treatment ISPM 15 HT IPPC stamp to prevent quarantine rejection.",
    ],
    subsections: [
      {
        heading: "5-point empty-container rejection checklist (before loading box 1)",
        paragraphs: [
          "Reject any damaged or contaminated container right at the warehouse ramp - once signed off, repair bills and wet-cargo claims revert straight to the shipper:",
        ],
        bullets: [
          "Daylight leak test: step inside, shut both doors, wait 20 seconds - any visible pinhole of sunlight fails waterproofing.",
          "Floor integrity: no soft rotting plywood, protruding nail heads, grease stains, or wet puddles.",
          "Odour test: reject fishy, chemical, solvent, or heavy mold smells (especially critical for food, pharma, and garments).",
          "Door lock bars & gaskets: hinges swing freely, rubber seals intact with zero torn strips.",
          "CSC door plate: legible max gross weight, tare weight, and valid inspection date matching booking specs.",
        ],
      },
    ],
  },
  {
    heading: "SOLAS VGM Method 1 vs Method 2",
    paragraphs: [
      "Under IMO SOLAS Chapter VI, Regulation 2 (mandatory since 1 July 2016), ocean carriers strictly enforce 'No VGM, No Load'. Choose Method 1 for bulk/irregular heavy cargo or Method 2 for uniform boxed exports with certified unit weights - and always read the actual Tare Weight stencilled on that specific container's right-hand door plate rather than guessing from a generic spec sheet.",
    ],
    exhibits: ex("SOLAS VGM Method 1 vs Method 2"),
  },
  {
    heading: "Printable warehouse stuffing plan sheet (copy-ready template)",
    paragraphs: [
      "Print or copy this sheet for every export container or domestic 32ft FTL dispatch. Attach the completed record plus the 4 mandatory gate photos alongside your [Packing List Generator](/free-tools/packing-list-generator) output and [LR / Bilty PDF Maker](/free-tools/lr-bilty-generator) copy for 72-month audit compliance.",
    ],
    exhibits: ex("Printable warehouse stuffing plan sheet (copy-ready template)"),
  },
  {
    heading: "8-step stuffing process board & 20-point pre-seal audit matrix",
    paragraphs: [
      "Standardize these pre-seal checks across every loading bay supervisor and score your dock quarterly. Run global bookings and DCSA 3.0 / ONE Record container tracking inside [ZAFTYS International EXIM AI TMS](/exim-tms) ($0 Solo or $179/mo Team - see [pricing](/pricing)) with offline [NAN-C AI](/nan-c) on 4-16 GB / 24-32 GB GPU, and post port-to-plant legs free on [TranZfort](/network/tranzfort).",
    ],
    exhibits: ex("8-step stuffing process board & 20-point pre-seal audit matrix"),
  },
];
