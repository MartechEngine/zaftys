/** Deep-research exhibits: Choosing the Right ODC Trailer (Flatbed vs Semi-Low-Bed vs Low-Bed vs Hydraulic).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const odcTrailersKpis: readonly BlogKpi[] = [
  {
    value: "1.45-1.55 m",
    label: "40ft Flatbed deck height",
    detail:
      "Highest ground clearance (~0.45+ m) and fastest loading; caps cargo height at ~2.45-3.0 m under 4.0-4.52 m Rule 93 envelopes.",
  },
  {
    value: "0.95-1.10 m",
    label: "Semi-Low-Bed deck height",
    detail:
      "Balances tall machinery clearance (~3.5-3.7 m cargo) with highway speed and standard ramp access.",
  },
  {
    value: "0.45-0.65 m",
    label: "Low-Bed (Drop-Deck) height",
    detail:
      "Essential for 3.8-4.5 m tall boilers and transformers under 5.2 m ROBs, but drops belly clearance to ~0.25-0.35 m.",
  },
  {
    value: "18 MT/row",
    label: "Hydraulic modular cap",
    detail:
      "MoRTH Circular 27 Oct 2025: HT-1 (72T / 4 rows) up to HT-13 (576T / 16+16 rows), stated without puller.",
  },
  {
    value: "4.75 m",
    label: "Indivisible height cap",
    detail:
      "CMVR Rule 93 (GSR 414(E) & GSR 435(E)): max 4.75 m loaded height before overhead ROB/wire exclusions apply.",
  },
  {
    value: "~150 MT",
    label: "95T machine road gross",
    detail:
      "Workshop example: 95T cargo + ~35T hydraulic modules + ~20-25T ballast puller = ~150T total road weight.",
  },
] as const;

export const odcTrailersTakeaways = [
  "Always compute Loaded Envelope = Trailer Deck Height + Cargo Height + Skid/Packing Height before selecting a trailer; a 4.2 m machine on a 1.2 m semi-low-bed hits 5.4 m and fails standard ROB clearances.",
  "Lowering the deck to 0.50 m on a mechanical low-bed drops belly ground clearance to ~0.25-0.35 m, creating grounding risk at humped railway crossings and steep factory ramps.",
  "A 95-tonne machine is not a 95-tonne trailer move: adding modular axle tare (~3.5-4.0 MT/axle row) and a 25T ballast puller pushes gross combination weight past 150 tonnes.",
  "Mechanical 3-axle low-beds top out around 35-45 tonnes net payload under ordinary axle rules; above ~45-50 tonnes or on restricted bridges, modular hydraulic axles (HT-1 to HT-13) are required.",
  "Site crane capacity, spreader bars, and lashing/center-of-gravity (CoG) balance must be verified at both origin and unloading sites before trailer mobilization.",
] as const;

export const odcTrailersReferences = [
  "[CMVR 1989 Rule 93 - GSR 414(E) of 26 June 2020](https://cgtransport.gov.in/GadgetPDF_File/26062020_GSR%20414%28E%29-dated-26th-June-2020-regardind-dimension-of-vehicles-new.pdf) and [GSR 435(E) of 18 June 2021](https://www.indiacode.nic.in/ViewFileUploaded?file=14th_gsr_435%28e%29_dated_18th_june_2021_indivisible_loads.pdf&path=AC_CEN_30_42_00009_198859_1517807326286%2Fnotificationindividualfile%2F): 4.0 m ordinary height, 4.52 m container height, 4.75 m indivisible-load height, and 29.0 m hydraulic trailer envelope.",
  "[MoRTH Circular RW/NH-35072/01/2010-S&R(B), 27 October 2025](https://morth.gov.in/backend/documents/uploaded/1778746634_CF1xP2qDBr.pdf): HT-1 to HT-13 modular hydraulic configurations, 18 MT/axle row limit, turntable bolsters (HT-10-11), and girders (HT-12-13).",
  "[Indian Roads Congress (IRC:6 Standard Specifications for Road Bridges)](https://www.irc.nic.in/): SV loading and vertical clearance baselines for Indian National Highway bridges and ROBs.",
  "[ZAFTYS India Axle Load & GVW Limits Guide](/blog/india-axle-load-gvw-limits-heavy-freight) and [ZAFTYS MoRTH ODC Guidelines India](/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits).",
] as const;

export const odcTrailersExhibits: Record<string, readonly BlogExhibit[]> = {
  "The loaded-envelope formula: cargo + deck height vs Indian ROB clearances": [
    {
      kind: "bars",
      caption: "Loaded height (m) when carrying a 3.9 m tall transformer across 4 trailer decks",
      source: "Illustrative engineering arithmetic: 3.9 m cargo + 0.15 m wooden skid + trailer deck height vs 4.75 m Rule 93 / 5.2 m ROB clearance.",
      unit: "m",
      items: [
        { label: "40ft Flatbed (1.50 m deck)", value: 5.55 },
        { label: "Semi-Low-Bed (1.00 m deck)", value: 5.05 },
        { label: "Low-Bed Drop-Deck (0.55 m deck)", value: 4.60 },
        { label: "Hydraulic Drop-Beam (0.35 m clearance)", value: 4.40 },
      ],
    },
  ],
  "Four-way trailer comparison: Flatbed vs Semi-Low-Bed vs Low-Bed vs Hydraulic": [
    {
      kind: "table",
      caption: "Side-by-side engineering comparison of Indian ODC & heavy-machinery trailers",
      source: "Representative Indian fleet specifications; verify exact OEM deck height and tare weight per trailer RC.",
      headers: ["Trailer Type", "Typical Deck Height", "Payload Range", "Ground Clearance", "Best-Fit Cargo"],
      rows: [
        [
          "40ft Flatbed (2/3-Axle)",
          "1.45 - 1.55 m",
          "25 - 40 MT",
          "High (~0.45 m+)",
          "Long steel, pipes, crates <=3.0 m tall",
        ],
        [
          "Semi-Low-Bed",
          "0.95 - 1.10 m",
          "25 - 45 MT",
          "Moderate (~0.35 m)",
          "CNC machines, earthmovers, crates 3.1 - 3.7 m tall",
        ],
        [
          "Low-Bed (Drop-Deck)",
          "0.45 - 0.65 m",
          "30 - 50 MT",
          "Low (~0.25 - 0.35 m)",
          "Tall boilers, presses & transformers (3.8 - 4.5 m)",
        ],
        [
          "Hydraulic Modular (HT-1 to HT-13)",
          "0.90 - 1.25 m (adjustable)",
          "50 - 500+ MT",
          "Hydraulic lift (+300 mm)",
          "Transformers, reactors, turbines & bridge girders",
        ],
      ],
    },
  ],
  "Tare weight arithmetic: why a 95-tonne machine becomes a 150-tonne road move": [
    {
      kind: "table",
      variant: "compare",
      caption: "Worked axle-line math: 95 MT machine on 18 MT/row vs 15 MT bridge-restricted route",
      source: "Workshop calculation using MoRTH 27 Oct 2025 18 MT/row limit and ~3.5-4.0 MT/axle-row module tare.",
      headers: ["Component", "Standard NH (18 MT/row)", "15 MT/row Bridge Posting"],
      rows: [
        ["Net Cargo Weight", "95 MT", "95 MT"],
        ["Hydraulic Axle Modules Tare", "~28 MT (8 axle lines)", "~35 MT (10 axle lines)"],
        ["Ballast Puller (3-Axle Tractor)", "~22 - 25 MT (separate in HT chart)", "~22 - 25 MT"],
        ["Gross Road Weight (incl. Puller)", "~145 - 148 MT", "~152 - 155 MT"],
        ["Required HT Portal Class", "HT-3 (8 rows = 144 MT excl. puller)", "HT-4 (10 rows = 180 MT excl. puller)"],
      ],
    },
  ],
  "Ground clearance, speed breakers, and turning-radius traps": [
    {
      kind: "callout",
      caption: "The low-bed belly-scrape trap at railway level crossings",
      source: "Field engineering rule for mechanical drop-deck trailers.",
      items: [
        {
          title: "Never spec a 0.50 m mechanical low-bed without checking level crossings",
          body: "Mechanical low-beds have fixed suspension. On humped railway level crossings or steep factory gate ramps, a 12 m drop-deck belly with 0.25 m clearance can ground out and jam traffic. Hydraulic modular trailers solve this with +/- 300 mm stroke suspension lift.",
          tone: "warm",
        },
      ],
    },
  ],
  "Lashing, center-of-gravity (CoG) checks, and crane-at-site coordination": [
    {
      kind: "tiles",
      caption: "Four pre-dispatch rigging and site-readiness checks",
      source: "Heavy-haul engineering and Transit Damage prevention SOP.",
      items: [
        {
          title: "Center-of-Gravity (CoG) Stencil",
          body: "Confirm manufacturer CoG marking so heavy end sits balanced across bogie/axle groups, not overloading kingpin.",
        },
        {
          title: "D-Shackle & Chain Lashing",
          body: "Rate chains/tensioners to >= 1.5x cargo weight; avoid nylon straps on sharp machinery edges.",
        },
        {
          title: "Gooseneck vs Rear-Ramp Access",
          body: "Self-propelled tracked equipment needs rear ramps or detachable gooseneck; static transformers need crane pads.",
        },
        {
          title: "Tandem Crane Reach Check",
          body: "Verify unloading crane boom radius at site - a 100T crane at 12 m radius cannot lift a 60T transformer.",
        },
      ],
    },
  ],
  "Eight-step ODC trailer RFQ & dispatch checklist": [
    {
      kind: "steps",
      caption: "8-step trailer selection workflow before issuing a heavy-haul PO",
      source: "ZAFTYS Project Logistics SOP.",
      items: [
        {
          title: "Measure packed L x W x H + skid height",
          body: "Never use bare machine drawings; include wooden crates, lifting lugs, and spreader frames.",
        },
        {
          title: "Run ODC Permit & Trailer Matcher",
          body: "Screen Rule 93 status and match Flatbed, Semi-Low-Bed, Low-Bed, or HT-1 to HT-13 in our free tool.",
        },
        {
          title: "Check mechanical axle GVW in Axle Load Calculator",
          body: "Confirm whether a 35-45 MT load fits mechanical trailers legally or must step up to hydraulic axles.",
        },
        {
          title: "Check ROB & level-crossing geometry on route",
          body: "Balance deck height (ROB clearance) against belly clearance (speed breakers and railway humps).",
        },
        {
          title: "Confirm tare weight + ballast puller allocation",
          body: "Verify axle-row count against the weakest posted bridge on the corridor.",
        },
        {
          title: "Lock crane capacity and pad bearing at both ends",
          body: "Prevent ₹50,000+/day trailer detention caused by undersized unloading cranes at site.",
        },
        {
          title: "Issue 20 km/day ODC e-Way Bill & MoRTH permit",
          body: "Align Part-B vehicle details and 20 km/day validity in the e-Way Bill Validity Calculator.",
        },
        {
          title: "Source verified fleet on TranZfort or ZAFTYS 3PL",
          body: "Post equipment specs on TranZfort (0% commission) or book coordinated ODC 3PL execution.",
        },
      ],
    },
  ],
};
