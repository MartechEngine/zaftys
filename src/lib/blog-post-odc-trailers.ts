/** Deep-research post sections & FAQs: Choosing the Right ODC Trailer in India. */
import { odcTrailersExhibits } from "@/lib/blog-exhibits-odc-trailers";
import type { BlogFaq, BlogSection } from "@/lib/blog-data";

export const odcTrailersFaqs: readonly BlogFaq[] = [
  {
    question: "What is the deck height difference between a flatbed, semi-low-bed, and low-bed trailer in India?",
    answer:
      "A standard 40ft flatbed sits at 1.45-1.55 m above ground, a semi-low-bed sits at 0.95-1.10 m, and a drop-deck low-bed sits at 0.45-0.65 m. Dropping the deck height buys crucial vertical clearance under 4.75 m-5.2 m Indian Rail Over Bridges (ROBs).",
  },
  {
    question: "When should I switch from a mechanical low-bed to a hydraulic modular trailer?",
    answer:
      "Switch to a hydraulic modular trailer (HT-1 to HT-13) once net cargo payload exceeds ~45-50 MT, when a route has bridge postings requiring 18 MT/axle-row distribution, or when humped crossings require +/- 300 mm hydraulic suspension lift.",
  },
  {
    question: "How many hydraulic axle lines does a 95-tonne machine need?",
    answer:
      "Adding ~28-35 MT of hydraulic axle-module tare to a 95 MT machine yields ~123-130 MT excluding the puller. At MoRTH's 18 MT/axle-row cap, that screens at 8 axle lines (HT-3, 144 MT max), or 10 axle lines (HT-4) if bridges on the route are posted at 15 MT/row.",
  },
  {
    question: "What is the biggest hidden risk of a 0.50 m mechanical low-bed trailer?",
    answer:
      "Belly grounding. A 0.50 m deck leaves only ~0.25-0.35 m of ground clearance underneath the main beams, which can scrape or hang up on humped railway level crossings, steep factory ramps, or tall highway speed breakers.",
  },
  {
    question: "Does MoRTH count the ballast puller inside HT-1 to HT-13 gross weights?",
    answer:
      "No. In the 27 October 2025 MoRTH circular, HT-1 (72 MT) through HT-13 (576 MT) gross weights are stated excluding the 3-axle ballast puller (treated as up to 25 MT with ballast). However, attachment weight (bolsters/girders) on HT-10 to HT-13 is included inside the gross weight.",
  },
  {
    question: "What is a girder bridge or schnabel trailer used for?",
    answer:
      "Girder bridges (HT-12/HT-13) and schnabel rigs suspend ultra-tall or ultra-heavy transformers and stators between two hydraulic bogie sets so the cargo sits just ~0.25-0.40 m above the road without a full deck underneath.",
  },
];

export const odcTrailersSections: readonly BlogSection[] = [
  {
    heading: "Why picking the wrong trailer stalls an ODC project before gate-out",
    paragraphs: [
      "In heavy machinery, boiler, and transformer transport, procurement teams frequently issue RFQs stating only cargo weight and origin-destination. A broker quotes a 40ft semi-low-bed because it is cheaper and faster to mobilize - and three days later the rig stops dead in front of a 5.0 m Rail Over Bridge (ROB) or fails a factory weighbridge.",
      "Selecting the right ODC trailer is an engineering match across four variables: **loaded envelope (deck + cargo + skid height)**, **axle-row mass distribution**, **belly ground clearance**, and **swept turning radius**. This guide compares India's four primary heavy-haul trailer classes so you specify the exact rig in your RFQ.",
    ],
  },
  {
    heading: "The loaded-envelope formula: cargo + deck height vs Indian ROB clearances",
    paragraphs: [
      "Total road height is never just the machine's blueprint height. It is `Trailer Deck Height + Packed Cargo Height + Skid/Dunnage Height`. Under CMVR Rule 93 ([GSR 414(E)](https://cgtransport.gov.in/GadgetPDF_File/26062020_GSR%20414%28E%29-dated-26th-June-2020-regardind-dimension-of-vehicles-new.pdf) and [GSR 435(E)](https://www.indiacode.nic.in/ViewFileUploaded?file=14th_gsr_435%28e%29_dated_18th_june_2021_indivisible_loads.pdf&path=AC_CEN_30_42_00009_198859_1517807326286%2Fnotificationindividualfile%2F)), ordinary vehicles cap at 4.0 m and indivisible loads cap at 4.75 m before MoRTH excludes overhead structures.",
      "Take a 3.9 m tall transformer on a 0.15 m wooden skid (4.05 m). Put it on a 1.50 m 40ft flatbed and total height hits **5.55 m** - failing almost every ROB and toll gantry. Put the exact same piece on a 0.55 m low-bed and total height drops to **4.60 m**, clearing standard 5.2 m highway structures without wire-lifting delays.",
      "Test your cargo dimensions immediately in our free [MoRTH ODC Permit & Trailer Matcher](/free-tools/odc-permit-trailer-matcher).",
    ],
    exhibits: odcTrailersExhibits["The loaded-envelope formula: cargo + deck height vs Indian ROB clearances"],
  },
  {
    heading: "Four-way trailer comparison: Flatbed vs Semi-Low-Bed vs Low-Bed vs Hydraulic",
    paragraphs: [
      "Each trailer class trades deck height against ground clearance, payload ceiling, and mobilization cost. Flatbeds offer fast side-loading and high ground clearance for steel, pipes, and crated lines under 3.0 m tall. Semi-low-beds drop the deck to ~1.0 m for earthmovers and mid-height CNC machines.",
      "Low-beds drop the center well to 0.45-0.65 m for tall boilers and presses up to ~45-50 MT, while hydraulic modular trailers (HT-1 to HT-13) take over whenever weight crosses ~50 MT, bridge postings demand 18 MT/axle-row distribution, or active hydraulic steering and lift are required.",
    ],
    exhibits: odcTrailersExhibits["Four-way trailer comparison: Flatbed vs Semi-Low-Bed vs Low-Bed vs Hydraulic"],
  },
  {
    heading: "Tare weight arithmetic: why a 95-tonne machine becomes a 150-tonne road move",
    paragraphs: [
      "New project buyers often divide cargo weight by 18 tonnes to estimate hydraulic axle lines. That misses two heavy realities: modular axle tare (~3.5-4.0 MT per axle line) and the 3-axle ballast puller (~22-25 MT).",
      "For a 95 MT industrial press, 8 hydraulic axle rows add ~28 MT of trailer tare (123 MT excluding puller), placing the move in **HT-3** (144 MT max excluding puller). Add the 25 MT ballast puller and gross road combination weight reaches **~148 MT**. If a weak bridge along the corridor is posted at 15 MT/row, you must step up to 10 rows (**HT-4**), pushing road gross above 152 MT.",
      "Verify standard mechanical axle limits vs hydraulic step-ups in the [India Axle Load & GVW Calculator](/free-tools/axle-load-gvw-calculator).",
    ],
    exhibits: odcTrailersExhibits["Tare weight arithmetic: why a 95-tonne machine becomes a 150-tonne road move"],
  },
  {
    heading: "Ground clearance, speed breakers, and turning-radius traps",
    paragraphs: [
      "Deck height and ground clearance move in opposite directions. Dropping a mechanical low-bed deck to 0.50 m leaves barely 0.25-0.35 m under the main beams. On ungraded industrial-estate approaches or humped railway level crossings, a mechanical low-bed can bottom out mid-track.",
      "Hydraulic modular trailers eliminate this risk with active +/- 300 mm hydraulic stroke lift and all-wheel steering, allowing a 29 m combination to clear speed breakers and tight plant gates that would trap a rigid mechanical trailer.",
    ],
    exhibits: odcTrailersExhibits["Ground clearance, speed breakers, and turning-radius traps"],
  },
  {
    heading: "Lashing, center-of-gravity (CoG) checks, and crane-at-site coordination",
    paragraphs: [
      "Trailer selection does not end at highway clearance. Asymmetric machinery with an offset Center of Gravity (CoG) can overload the front bogie or puller kingpin if loaded backward. Always confirm CoG markings, chain lashing ratings (>=1.5x cargo mass), and unloading crane boom radius at the destination pad before dispatch.",
      "For full carrier liability and transit-damage documentation rules, pair your rigging plan with our [Transit Damage & Cargo Insurance Guide](/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide).",
    ],
    exhibits: odcTrailersExhibits["Lashing, center-of-gravity (CoG) checks, and crane-at-site coordination"],
  },
  {
    heading: "Eight-step ODC trailer RFQ & dispatch checklist",
    paragraphs: [
      "Lock in the right trailer class before floating your tender. Run your dimensions through our [MoRTH ODC Permit & Trailer Matcher](/free-tools/odc-permit-trailer-matcher), verify civil and permit budgets in our [ODC Route Survey & Shutdowns Guide](/blog/odc-route-survey-civil-work-power-shutdown-state-pwd-permits-india), source verified heavy-haul fleets on [TranZfort](/network/tranzfort), or engage [ZAFTYS Dedicated Fleet](/logistics/dedicated-fleet).",
    ],
    exhibits: odcTrailersExhibits["Eight-step ODC trailer RFQ & dispatch checklist"],
  },
];
