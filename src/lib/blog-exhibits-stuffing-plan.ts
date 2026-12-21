/** Deep-research exhibits: 3D container loading & stuffing plan guide.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const stuffingPlanKpis: readonly BlogKpi[] = [
  {
    value: "83.4% vs 75.8%*",
    label: "Same carton, same 40HC",
    detail:
      "*Rotating one row in a 1.20 m module fits 660 cartons (63.36 CBM) vs 600 straight (57.60 CBM) - +10% more cargo with zero extra freight.",
  },
  {
    value: "$400 / box*",
    label: "Ocean freight saved",
    detail:
      "*At $4,000 per 40HC, fitting 60 extra cartons cuts cost from $6.67 to $6.06/carton ($24,000/yr saved across 5 containers/month).",
  },
  {
    value: "5.4 m - 6.6 m",
    label: "40HC safe CoG zone",
    detail:
      "Keeping longitudinal Center of Gravity within +-5% of the 12.0 m length prevents crane spreader tilt and drive-axle fines.",
  },
  {
    value: "76%-84% fill",
    label: "Real loose-carton efficiency",
    detail:
      "Double-stacked pallets hit ~62%-70%; single-tier fragile pallets hit ~38%-45%. Naive 76/CBM division never fits on a dock.",
  },
  {
    value: "No VGM = No Load",
    label: "SOLAS Reg. VI/2 rule",
    detail:
      "Under IMO SOLAS, ocean carriers cannot load any packed export container without a certified Verified Gross Mass (Method 1 or 2).",
  },
  {
    value: "Free tools",
    label: "Plan before gate-in",
    detail:
      "Check CBM/DIM weight, container pallet fit, 32ft load, and Axle & GVW free in your browser on zaftys.com.",
  },
] as const;

export const stuffingPlanTakeaways = [
  "Never quote container count from total CBM / carton CBM: dimension-matching along Length x Width x Height beats naive division every time.",
  "One mixed 1.20 m pinwheel module unlocks +60 free cartons (660 vs 600) on 60x40x40 cm boxes inside a 40ft High Cube.",
  "Always calculate longitudinal CoG after placing heavy SKUs: 12,000 kg at the nose + 6,000 kg at the door puts CoG at 5.0 m (8.3% nose-heavy - fails!).",
  "Spread concentrated heavy loads on timber dunnage spanning multiple cross-members and obey ISPM 15 HT stamps on all export wood.",
  "Capture 4 mandatory photos (empty, half-loaded, full rear-door net, sealed door + plate) and file SOLAS VGM before carrier cut-off.",
] as const;

export const stuffingPlanReferences = [
  "[IMO SOLAS Chapter VI, Reg. 2](https://www.imo.org) - mandatory Verified Gross Mass (VGM) Method 1 & Method 2 rules.",
  "[UNECE / IMO / ILO CTU Code](https://unece.org) - packing, blocking, bracing, and balance of Cargo Transport Units.",
  "[ISO 6346 / ISO 1496](https://www.iso.org) - Series 1 freight container design, floor ratings, and check digits.",
  "[MoRTH](https://morth.nic.in) · [ICEGATE](https://www.icegate.gov.in) · [CBIC](https://www.cbic.gov.in) - Indian road axle limits and export filing.",
  "Related ZAFTYS guides: [Shipping Container Dimensions (20ft/40ft/HC/53ft)](/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide) · [EUR/EPAL vs GMA 48x40 vs ISO Pallets](/blog/eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit) · [Transit Damage & Shortage Claims](/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide).",
] as const;

export const stuffingPlanExhibits: Record<string, readonly BlogExhibit[]> = {
  "Where 76.0 CBM really goes inside a 40HC": [
    {
      kind: "donut",
      caption: "Inside 76.00 CBM of a real mixed 40ft High Cube (illustrative*)",
      source: "*Illustrative volume sum = 60.80 + 5.32 + 4.56 + 3.80 + 1.52 = 76.00 CBM (100.0%).",
      slices: [
        { label: "Packed cargo volume (60.80 CBM)", value: 80, color: "#0D9488" },
        { label: "Uneven stack headspace (5.32 CBM)", value: 7, color: "#0F172A" },
        { label: "Pallets, dunnage & airbags (4.56 CBM)", value: 6, color: "#2563EB" },
        { label: "Door-end swing clearance (3.80 CBM)", value: 5, color: "#D97706" },
        { label: "Wall gap & carton bulge (1.52 CBM)", value: 2, color: "#64748B" },
      ],
    },
    {
      kind: "bars",
      caption: "Achievable cube fill % by stuffing method inside a 40HC (illustrative*)",
      source: "*Typical warehouse ranges. Naive 100% volume math is physically impossible.",
      unit: "%",
      items: [
        { label: "Naive volume math (impossible)", value: 100 },
        { label: "3D pinwheel mixed-row cartons", value: 83 },
        { label: "Straight loose cartons", value: 76 },
        { label: "Double-stacked pallets (EUR/GMA)", value: 66 },
        { label: "Single-tier pallets (tall/fragile)", value: 42 },
      ],
    },
  ],
  "Exact 3D fit, CoG balance & SOLAS VGM math": [
    {
      kind: "imageGrid",
      caption: "CoG balance check and 3D pinwheel +60 carton cards (illustrative*)",
      source: "*Verify exact container tare stencilled on the right-hand door plate before filing VGM.",
      columns: 2,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/stuffing-cog-formula.png",
          alt: "Formula card showing longitudinal CoG equals (12,000 times 3.0 + 6,000 times 9.0) divided by 18,000 equals 5.0 m from nose, failing the 5.4 m to 6.6 m safe zone, plus 22,500 kg SOLAS VGM Method 2",
          caption: "Formula card: longitudinal CoG balance & SOLAS VGM",
        },
        {
          src: "/images/blog/stuffing-pinwheel-card.png",
          alt: "Stat card showing 660 cartons (83.4% fill, $6.06/carton) with mixed pinwheel versus 600 straight ($6.67) and 540 rotated ($7.41), saving $24,000/yr at 5 containers/month",
          caption: "Stat card: +60 cartons from one pinwheel module",
        },
      ],
    },
    {
      kind: "bars",
      caption: "Effective ocean freight per carton on a $4,000 40HC (illustrative USD*)",
      source: "*Naive 791 cartons ($5.06) never fits physically. Pinwheel 660 is the best real fit.",
      unit: " USD",
      items: [
        { label: "Rotated B (540 cartons)", value: 7.41 },
        { label: "Straight A (600 cartons)", value: 6.67 },
        { label: "3D pinwheel mixed row (660 cartons)", value: 6.06 },
      ],
    },
  ],
  "The four core stuffing patterns (when to use each)": [
    {
      kind: "table",
      caption: "Comparison of the four container stuffing patterns",
      source: "Always verify carton ECT/BCT crush strength before stacking 6+ tiers high.",
      headers: ["Pattern", "Cube fill", "Compression", "Shift resistance", "Best cargo fit"],
      rows: [
        ["Column stack", "High", "Highest (100%)", "Low (strap tight)", "Double-wall uniform export cartons"],
        ["Brick / interlock", "High", "Lower (~80-85%)", "High", "Lighter retail cartons, bagged goods"],
        ["Pinwheel module", "Highest (82-85%)", "High (aligned)", "Very high", "Uniform master cartons (60x40 cm)"],
        ["Mixed-SKU zone", "Medium-high", "Good (heavy low)", "High (airbags)", "Machinery + spares + cartons in 1 box"],
      ],
    },
  ],
  "SOLAS VGM Method 1 vs Method 2": [
    {
      kind: "table",
      variant: "compare",
      caption: "SOLAS VGM Method 1 vs Method 2",
      source: "Mandatory under IMO SOLAS Chapter VI, Regulation 2 since 1 July 2016.",
      headers: ["Aspect", "Method 1 (total weigh)", "Method 2 (sum + tare)"],
      rows: [
        ["How measured", "Weigh packed container on certified bridge", "Sum cargo + packing + dunnage + door tare"],
        ["Best suited for", "Loose bulk, irregular scrap, mixed heavy", "Uniform boxed goods w/ certified weights"],
        ["Biggest watch-out", "Subtract recent truck + chassis + fuel tare", "Read exact tare from that box's door plate"],
      ],
    },
  ],
  "Printable warehouse stuffing plan sheet (copy-ready template)": [
    {
      kind: "callout",
      caption: "Copy-ready Container / FTL Stuffing Plan Sheet",
      source: "Complete and sign before closing the container doors and applying the ISO 17712 bolt seal.",
      items: [
        {
          title: "Stuffing Plan & Pre-Seal Record",
          body: "Captures box tare, light-leak test, ISPM-15 HT status, 3 weight zones, longitudinal CoG, SOLAS VGM, and 4 mandatory photo checks.",
          tone: "teal",
          copyLabel: "Copy Stuffing Plan sheet",
          copyText: `CONTAINER / FTL STUFFING PLAN SHEET
Shipment / Booking # : _________________  Date      : __/__/2026
Container / Truck #  : _________________  Type/ISO  : [ ] 20GP [ ] 40HC [ ] 32FT
Door-Plate Tare (kg) : _________ kg       Max Payld : _________ kg
Dry/Odour/Light Test : [ ] PASS (0 holes) ISPM-15 HT: [ ] YES [ ] N/A
High-Sec Bolt Seal # : _________________  Desiccant : ____ pcs hung

STUFFING ZONES (NOSE = 0 m -> DOOR = 12 m for 40HC)
  Zone 1 (0-4 m, Nose)   : SKU(s) _______________ Qty ____ Wt _____ kg
  Zone 2 (4-8 m, Center) : SKU(s) _______________ Qty ____ Wt _____ kg
  Zone 3 (8-12 m, Door)  : SKU(s) _______________ Qty ____ Wt _____ kg
  Total Cargo + Packing  : _______ kg  Dunnage/Pallets: _______ kg
  Longitudinal CoG Est.  : ____ m from nose (40HC safe: 5.4 - 6.6 m)

VGM SUMMARY (SOLAS): [ ] Method 1 (Weighbridge)  [ ] Method 2 (Sum + Tare)
Declared VGM (kg): __________ kg (Must be <= CSC Max Gross)

4 MANDATORY PHOTOS: [ ] Empty + plate  [ ] Half-loaded  [ ] Rear net  [ ] Sealed door
Supervisor Sign: _________________  Authorized VGM Sign: _________________`,
        },
      ],
    },
  ],
  "8-step stuffing process board & 20-point pre-seal audit matrix": [
    {
      kind: "image",
      caption: "4-stage gate proof & zero-claim stuffing flow card",
      source: "Archive stuffing sheet + 4 photos alongside B/L / LR for 72+ months.",
      src: "/images/blog/stuffing-preseal-flow.png",
      alt: "Vertical 4-stage stuffing SOP: Stage 01 daylight empty box inspection, Stage 02 ISPM-15 wood and low centered dunnage, Stage 03 airbags rear net and desiccants, Stage 04 VGM ISO 6346 and bolt seal photos",
    },
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point pre-stuffing & seal audit matrix (score 1-5 each)",
      source: "80-100: high-fill zero-claim desk. 55-79: add CoG & 4-photo proof. Below 55: port roll-over/fine risk.",
      headers: ["#", "Stuffing / safety control", "Pillar", "Score (1-5)"],
      rows: [
        ["1", "Real 3D orientation fit checked (not naive CBM)", "Planning", "___ / 5"],
        ["2", "Pinwheel / rotated row tested (+5%-10% fill)", "Planning", "___ / 5"],
        ["3", "Actual door-plate Tare & Max Payload verified", "Planning", "___ / 5"],
        ["4", "Heavy SKUs low & centered; fragile high", "Balance", "___ / 5"],
        ["5", "Longitudinal CoG verified within +-5% length", "Balance", "___ / 5"],
        ["6", "Timber dunnage spreads heavy point-loads", "Balance", "___ / 5"],
        ["7", "Indian highway trailer axle weights checked", "Balance", "___ / 5"],
        ["8", "Inside-out daylight gasket test passed", "Box Prep", "___ / 5"],
        ["9", "Floor dry, splinter-free, oil-free & odour-free", "Box Prep", "___ / 5"],
        ["10", "Export wood carries valid ISPM 15 HT stamp", "Box Prep", "___ / 5"],
        ["11", "Voids >15 cm filled with airbags/honeycomb", "Bracing", "___ / 5"],
        ["12", "Rear-door restraint net/bar fitted", "Bracing", "___ / 5"],
        ["13", "Desiccants hung clear of cartons (no rain)", "Bracing", "___ / 5"],
        ["14", "Hazchem placarded & segregated per IMDG/PESO", "Bracing", "___ / 5"],
        ["15", "4-stage photo proof saved (empty->sealed)", "Docs & Gate", "___ / 5"],
        ["16", "ISO 17712 bolt seal locked & photographed", "Docs & Gate", "___ / 5"],
        ["17", "SOLAS VGM filed before carrier cut-off", "Docs & Gate", "___ / 5"],
        ["18", "Container # passed ISO 6346 check digit", "Docs & Gate", "___ / 5"],
        ["19", "e-Way Bill Part B & PL match exact box count", "Docs & Gate", "___ / 5"],
        ["20", "Stuffing sheet archived 72+ months", "Docs & Gate", "___ / 5"],
      ],
    },
  ],
};
