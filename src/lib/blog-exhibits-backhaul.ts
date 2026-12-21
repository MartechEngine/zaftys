/** Deep-research exhibits: Return load corridors India (khali gaadi backhaul guide).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const backhaulKpis: readonly BlogKpi[] = [
  {
    value: "Rs 4,667 / day*",
    label: "49T idle standing burn",
    detail:
      "*Monthly fixed pool (Rs 1,25,000 / 30 = Rs 4,167/day) plus Rs 500/day parked driver food/parking spent every day wheels stop turning.",
  },
  {
    value: "-Rs 8,000 net*",
    label: "3-day wait trap",
    detail:
      "*Holding out 3 days for +Rs 6,000 extra freight burns Rs 14,000 standing cash, leaving you Rs 8,000 worse off before any broker cut.",
  },
  {
    value: "Rs 8,500 floor*",
    label: "1,000 km walk-away rate",
    detail:
      "*Incremental loaded-vs-empty cost (Rs 7,500 extra diesel + Rs 1,000 wear/AdBlue). Below this, hauling loses more than running empty.",
  },
  {
    value: "Rs 12.2k vs Rs 367*",
    label: "Round-trip profit impact",
    detail:
      "*Pre-booked 0% return nets Rs 12,200/RT (Rs 5.86L/yr). A 2-day wait + Rs 2,500 dalali erases 97% of profit (Rs 367 left).",
  },
  {
    value: "48 of 100 hrs*",
    label: "Yard waiting share",
    detail:
      "*Illustrative idle dwell between unloading and next loading when relying on reactive broker calls instead of advance matching.",
  },
  {
    value: "2-30 day validity",
    label: "Pre-book while rolling",
    detail:
      "Multi-week posts on TranZfort (0% commission, Hindi/English voice read-aloud) let you lock return freight 24-72 hrs before unloading.",
  },
] as const;

export const backhaulTakeaways = [
  "Always compare today's rate (0 wait) against future rate minus (Rs 4,667 x waiting days) plus any extra broker commission.",
  "Never accept a 1,000 km 49T return load below Rs 8,500 (Rs 90/L diesel illustrative) - extra fuel and wear exceed revenue.",
  "Two wasted mandi days + Rs 2,500 dalali erases 97% of annual trailer profit (Rs 5.86L down to Rs 17,616 per year).",
  "Start searching return freight 24-48 hours BEFORE reaching the unloading gate using 2-30 day listings on TranZfort.",
  "Balanced trunks (Delhi-Mumbai, Mumbai/Pune-Nagpur) reward instant turns; severe deficit ends (Guwahati/NE) require headhaul pricing that covers repositioning.",
] as const;

export const backhaulReferences = [
  "[Parivahan Sewa (VAHAN & SARATHI)](https://parivahan.gov.in) and [MoRTH](https://morth.nic.in) - vehicle class, twist-lock, permit, and driver verification.",
  "[NPCI NETC FASTag](https://www.npci.org.in) and [NIC e-Way Bill System](https://ewaybillgst.gov.in) - axle tolls and Part B compliance.",
  "[India Code](https://www.indiacode.nic.in) - Carriage by Road Act, 2007 and Motor Vehicles Act, 1988.",
  "Related ZAFTYS guides: [Truck Trip Profit & Breakeven Cost/km](/blog/truck-trip-profit-breakeven-emi-empty-return-broker-commission-india) · [WhatsApp Load Groups vs Apps](/blog/whatsapp-truck-load-groups-vs-load-apps-india) · [Rail Rakes vs Road FTL (DFC)](/blog/rail-rakes-vs-road-ftl-india-dedicated-freight-corridor).",
] as const;

export const backhaulExhibits: Record<string, readonly BlogExhibit[]> = {
  "Where 100 hours vanish between unloading & next trip": [
    {
      kind: "donut",
      caption: "100 hours between unloading & next return loading (unscheduled spot, illustrative*)",
      source: "*Illustrative turnaround gap denominator = 100 hours; slices sum strictly to 100%.",
      slices: [
        { label: "Waiting for broker calls in yard (48 hrs)", value: 48, color: "#D97706" },
        { label: "Rate haggling / dead forwards (20 hrs)", value: 20, color: "#0F172A" },
        { label: "Cross-city empty positioning (14 hrs)", value: 14, color: "#2563EB" },
        { label: "Loading gate & weighbridge queue (12 hrs)", value: 12, color: "#64748B" },
        { label: "Advance UTR & LR handover (6 hrs)", value: 6, color: "#0D9488" },
      ],
    },
    {
      kind: "bars",
      caption: "Minimum extra return freight needed just to break even on waiting (49T, Rs 4,667/day*)",
      source: "*Excludes broker commission. If offered +Rs 5k tomorrow, slipping to Day 2 loses Rs 4,333.",
      unit: " Rs",
      items: [
        { label: "0 days wait (pre-booked)", value: 0 },
        { label: "1 day wait", value: 4667 },
        { label: "2 days wait", value: 9333 },
        { label: "3 days wait", value: 14000 },
        { label: "4 days wait", value: 18667 },
      ],
    },
  ],
  "Exact 1,000 km return-load math (49T semi-trailer)": [
    {
      kind: "imageGrid",
      caption: "3-day wait trap and annual 0% app vs mandi wait profit cards (illustrative*)",
      source: "*49T trailer, 1,000 km each way, Rs 90/L diesel, Rs 8.50/km toll, 4 round-trips/month.",
      columns: 2,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/backhaul-wait-trap.png",
          alt: "Formula card showing +Rs 6,000 extra rate minus 3 times Rs 4,667 standing burn equals -Rs 8,000 net loss, plus Rs 8,500 walk-away floor and Rs 1,12,300 minimum headhaul if returning empty",
          caption: "Formula card: why waiting 3 days loses Rs 8,000",
        },
        {
          src: "/images/blog/backhaul-annual-swing.png",
          alt: "Stat card showing Rs 5.86L annual profit per trailer with pre-booked 0% return (+Rs 12,200/RT) versus +Rs 367/RT after 2-day wait and Rs 2,500 broker cut (Rs 5,67,984/yr swing)",
          caption: "Stat card: Rs 5.68L/yr swing on ONE trailer",
        },
      ],
    },
    {
      kind: "stacked",
      caption: "Where Rs 1,33,000 round-trip revenue goes (Rs 85k headhaul + Rs 48k return*)",
      source: "*Pre-booked 0% return keeps +Rs 12,200. Adding 2-day wait (Rs 9,333) + Rs 2,500 dalali leaves just +Rs 367.",
      items: [
        { label: "Direct variable cost (2 x Rs 46.5k)", value: 93000, color: "#0F172A" },
        { label: "Standing EMI / overhead (2 x Rs 13.9k)", value: 27800, color: "#2563EB" },
        { label: "2-day mandi wait (2 x Rs 4,667)", value: 9333, color: "#D97706" },
        { label: "Mandi dalal commission cut", value: 2500, color: "#64748B" },
        { label: "Net left (97% profit erased!)", value: 367, color: "#0D9488" },
      ],
    },
  ],
  "The three return-rate tiers (know your number first)": [
    {
      kind: "table",
      caption: "Laminated cab card: 1,000 km 49T return-rate decision tiers (illustrative*)",
      source: "*Scale per your truck class (16T/28T/35T/55T) and live diesel price using ZAFTYS free calculators.",
      headers: ["Tier", "Rate band (1,000 km)", "Per MT-km (34T)", "Covers", "Action rule"],
      rows: [
        ["Zone 0: Dead loss", "Under Rs 8,500", "< Rs 0.25", "Less than extra fuel + wear", "REJECT - run khali"],
        ["Zone 1: Cash-offset", "Rs 8,500 - Rs 46,499", "Rs 0.25 - Rs 1.37", "Beats empty; partial var. cost", "Take only to exit dead zone"],
        ["Zone 2: Var. break-even", "Rs 46,500 - Rs 60,399", "Rs 1.37 - Rs 1.78", "100% var. + partial EMI", "Strong instant accept (0-1d)"],
        ["Zone 3: Full-cost+", "Rs 60,400+", "Rs 1.78+", "Var. + full EMI + margin", "Anchor lane (hold 1-2d max)"],
      ],
    },
  ],
  "Directional playbook: India's top 8 industrial corridors": [
    {
      kind: "table",
      caption: "Structural directional flow guide across 8 major Indian freight corridors",
      source: "Spot quotes shift weekly with harvest cycles, steel/cement dispatches, and diesel VAT.",
      headers: ["Corridor", "Headhaul flow", "Return reality", "Best strategy"],
      rows: [
        ["1. Hazira/Vapi <-> Nagpur", "Chemicals, plastics, textiles east", "Moderate minerals, agri, steel back", "Search 7d out before Nagpur MIDC"],
        ["2. Mumbai/Pune <-> Nagpur", "Auto, FMCG, port cargo", "Balanced steel, agri, cotton", "Fast 0-1d turn beats +Rs 4k wait"],
        ["3. Raipur/Durg <-> Nagpur", "Steel, sponge iron, billets, coal", "Short (~290 km) loop", "Lock 2-way repeat loops; cut gate queue"],
        ["4. Bellary <-> Mumbai", "Heavy steel coils, billets", "Thinner direct steel back", "Use Pune / JNPT split reposition"],
        ["5. JNPT/Mundra <-> Interior", "Import EXIM containers inland", "Export stuffing / empty repo", "Pair destuff -> export within free days"],
        ["6. Delhi NCR <-> Mumbai/Hazira", "Mega-trunk both ways", "Deepest liquidity, tight rates", "Never sit 3d; turn wheels fast"],
        ["7. Jamshedpur/Angul -> Pune/NCR", "Strong steel outbound", "Lighter return; 2-3d wait risk", "Pre-book 15-30d listings pre-exit"],
        ["8. Guwahati/NE <- Kolkata/NCR", "High inbound FMCG & materials", "Severe outbound deficit", "Price headhaul to cover empty exit"],
      ],
    },
  ],
  "8-step pre-booked return-load board & 20-point audit matrix": [
    {
      kind: "image",
      caption: "48-hour pre-booked zero-wait return flow card",
      source: "Lock your exit load while rolling 400+ km before the unloading dock.",
      src: "/images/blog/backhaul-prebook-flow.png",
      alt: "Vertical 4-step return-load flow: T-48 hrs filter 2-30 day TranZfort posts, T-24 hrs direct in-app chat, at dock verify GSTIN and sweep bed, gate-out confirm EWB Part B and UTR before exit",
    },
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point backhaul & fleet utilization audit matrix (score 1-5 each)",
      source: "80-100: Rs 5L+/yr extra/trailer. 55-79: cut yard wait <18 hrs. Below 55: heavy empty-km leak.",
      headers: ["#", "Backhaul / utilization control", "Pillar", "Score (1-5)"],
      rows: [
        ["1", "Empty-return cost (Rs/km) known per truck class", "Rate Math", "___ / 5"],
        ["2", "Incremental walk-away floor known (no below-fuel)", "Rate Math", "___ / 5"],
        ["3", "Idle cash burn (Rs/day) posted on desk wall", "Rate Math", "___ / 5"],
        ["4", "Wait decisions checked vs Rs 4,667 x days", "Rate Math", "___ / 5"],
        ["5", "Deficit headhauls priced for empty exit", "Rate Math", "___ / 5"],
        ["6", "Return search starts 24-48 hrs pre-unload", "Timing", "___ / 5"],
        ["7", "Multi-week (2-30d) TranZfort posts browsed", "Timing", "___ / 5"],
        ["8", "Drivers avoid >24h waits in thin yards", "Timing", "___ / 5"],
        ["9", "Unloading gate ETA tracked for next slot", "Timing", "___ / 5"],
        ["10", "Split-leg repositions evaluated (100-250 km)", "Timing", "___ / 5"],
        ["11", "0% direct bookings prioritized over 2-tier dalals", "Margin", "___ / 5"],
        ["12", "Direct shipper roster built in top 3 unload cities", "Margin", "___ / 5"],
        ["13", "Hindi/English voice read-aloud used safely", "Margin", "___ / 5"],
        ["14", "Zero UPI token money paid to unknown callers", "Safety", "___ / 5"],
        ["15", "Plant address, GSTIN & adv. confirmed in chat", "Safety", "___ / 5"],
        ["16", "e-Way Bill Part B verified pre-exit", "Safety", "___ / 5"],
        ["17", "Bed swept, tarps & lashing checked pre-gate", "Operations", "___ / 5"],
        ["18", "Loading, seal, LR & POD uploaded to timeline", "Operations", "___ / 5"],
        ["19", "Fuel cards / NETC FASTag audited per round-trip", "Operations", "___ / 5"],
        ["20", "Monthly review of empty km %, wait hrs & net/RT", "Operations", "___ / 5"],
      ],
    },
  ],
};
