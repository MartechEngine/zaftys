/** Deep-research exhibits: How to start a transport & freight brokerage business in India.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const startBrokerageKpis: readonly BlogKpi[] = [
  {
    value: "Rs 1,000 fee",
    label: "Carriage by Road Form 1",
    detail:
      "Central Rule 4 application fee for a 10-year Common Carrier certificate under Sec 4(5). State stamp and processing fees vary.",
  },
  {
    value: "10x freight cap",
    label: "Default uninsured liability",
    detail:
      "Under Rule 12(1) of Carriage by Road Rules, 2011, liability without declared higher risk is capped at 10x freight paid/payable (or actual value, whichever is less).",
  },
  {
    value: "Rs 35.97L float*",
    label: "50 Principal trips / month",
    detail:
      "*Net cash locked on Rs 25L monthly billing with 80% Day-0 advance, 20% Day-10 POD balance, and Net 45-day party credit.",
  },
  {
    value: "18 vs 36 trips*",
    label: "True cash-flow break-even",
    detail:
      "*Monthly trips needed (Rs 50k desk opex, 12% p.a. OD, 45d credit) to cover desk bills alone (18) or add a Rs 50k founder draw (36).",
  },
  {
    value: "Rs 17.98L hybrid*",
    label: "50/50 launch cuts cash 50%",
    detail:
      "*25 Principal + 25 Commission-Only trips cut float from Rs 35.97L to Rs 17.98L while keeping Rs 69,517/mo surplus before founder draw.",
  },
  {
    value: "Rs 0 software",
    label: "Launch stack floor",
    detail:
      "0% commission TranZfort sourcing (20 free loads/day) + ZAFTYS $0 Forever Solo TMS with offline NAN-C AI running locally on 4-16 GB / 24-32 GB GPU.",
  },
] as const;

export const startBrokerageTakeaways = [
  "Know your legal hat before Trip #1: pure brokerage without an LR is an intermediary service (Heading 9967, 18% GST). Printing your own LR crosses into Common Carrier / GTA territory requiring Form 1.",
  "A Rs 4,000 gross spread shrinks to Rs 1,781 net per trip at 50 Principal trips/month after Rs 500 leakage, Rs 1,000 desk opex, and Rs 719 working-capital interest.",
  "Credit days dominate survival: cutting party credit from 45 days to 15 days frees Rs 25.00L in cash and adds Rs 25,000/month (Rs 3.00L/year) directly to profit.",
  "FY 2026-27 compliance: collect signed <=10-goods-carriages nil-TDS declarations + PAN under Income-tax Act, 2025 Section 393 before paying Day-0 advances.",
  "Launch lean with zero SaaS burn: pair 0% commission TranZfort overflow sourcing with ZAFTYS free no-login PDF tools and $0 Forever Solo TMS (4-16 GB / 24-32 GB GPU offline AI).",
] as const;

export const startBrokerageReferences = [
  "[Carriage by Road Act, 2007](https://www.indiacode.nic.in) and [MoRTH](https://morth.nic.in) - Sections 2(a), 3, 4(5), 8-12, 16-18; Rules 4 (Form 1, Rs 1,000 central fee), 10, and 12(1) (10x freight cap).",
  "[CBIC Tax Information](https://taxinformation.cbic.gov.in) and [GST Common Portal](https://www.gst.gov.in) - CGST Act Sec 2(98), 9(1), 9(3), 16(2)(aa), 22, 24, 50; Notif. 5/2017, 11/2017, 12/2017, 13/2017, 03/2022, 04/2022, 06/2023-CT(Rate).",
  "[Income Tax Department](https://incometaxindia.gov.in) - Income-tax Act, 2025 (effective 1 April 2026 / FY 2026-27) Section 393 migrating legacy Section 194C.",
  "[Udyam Registration](https://udyamregistration.gov.in) · [MSME Samadhaan](https://samadhaan.msme.gov.in) · [RBI](https://www.rbi.org.in) - MSMED Act 2006 Sec 15-16 (15/45-day payment cap & 3x Bank Rate interest).",
  "[MCA](https://www.mca.gov.in) · [Parivahan Sewa](https://parivahan.gov.in) · [NIC e-Way Bill](https://ewaybillgst.gov.in).",
  "Related ZAFTYS guides: [FTL vs PTL in India](/blog/ftl-vs-ptl-freight-services-india-cost-break-even-guide) · [5 Hidden Cost Leaks](/blog/5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide) · [Transit Damage & Shortage Claims](/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide).",
] as const;

export const startBrokerageExhibits: Record<string, readonly BlogExhibit[]> = {
  "Four different businesses all called transport broker": [
    {
      kind: "table",
      caption: "Four Indian road transport operating models compared",
      source: "With under Rs 5L spare cash, avoid 45-day Principal GTA credit contracts on Day 1.",
      headers: ["Operating model", "Own LR?", "Pays owner?", "Typical spread*", "Float (50 trips/mo)*", "Legal exposure"],
      rows: [
        ["1. Pure commission agent (dalal)", "No", "Party pays direct", "Rs 1,000-2,500 fee", "~Rs 1.5L", "Intermediary only"],
        ["2. Principal freight broker (GTA)", "Yes", "Yes (80% D0 + bal)", "Rs 3,000-5,500 (5%-10%)", "Rs 11L-48L", "High (Common Carrier)"],
        ["3. Attached-fleet operator", "Yes", "Lane / retainer terms", "8%-14% spread", "Rs 15L-50L+", "High (SLA + Carrier)"],
        ["4. Asset-owning fleet / 3PL", "Yes", "EMI, diesel, driver", "12%-20% EBITDA", "Rs 45L-55L/trailer", "High (full asset risk)"],
      ],
    },
  ],
  "Statutory registration & entity checklist (India, FY 2026-27)": [
    {
      kind: "table",
      caption: "Entity structure comparison for Indian transport brokers",
      source: "Confirm live FY 2026-27 Section 393 TDS sub-clauses with your CA.",
      headers: ["Structure", "Ideal stage", "TDS on freight (Sec 393)*", "Asset shield", "Tier-1 plant onboarding"],
      rows: [
        ["Sole proprietorship", "Trips 1-50, solo", "1% (or Nil w/ <=10-truck decl.)", "None", "Good for MSMEs; slow for RFPs"],
        ["Partnership / LLP", "2+ partners", "2% (or Nil w/ <=10-truck decl.)", "LLP shielded", "Strong mid-market acceptance"],
        ["Private Limited", ">100 trips/mo, OD/CC", "2% (or Nil w/ <=10-truck decl.)", "Separate entity", "Preferred by corporates & banks"],
      ],
    },
  ],
  "GST & TDS rules that trigger retrospective demands": [
    {
      kind: "table",
      caption: "Active GTA GST options (Heading 9965, consignment note issued)",
      source: "Verify post-September 2025 rate rationalization notifications on taxinformation.cbic.gov.in.",
      headers: ["GTA option", "Who pays GST?", "ITC?", "Portal election", "Common trap"],
      rows: [
        ["5% RCM (default)", "Specified recipient (cash)", "No ITC", "Default (no Annex. V)", "Billing unregistered individual shifts tax"],
        ["5% Forward Charge", "GTA (Sec 9(1))", "No ITC", "Annexure V on gst.gov.in", "Missing invoice declaration causes disputes"],
        ["18% Forward Charge*", "GTA (Sec 9(1))", "Full ITC", "Annexure V on gst.gov.in", "Stale templates still print 12%"],
      ],
    },
  ],
  "First 50 trips unit economics (full worked workshop)": [
    {
      kind: "donut",
      caption: "Where Rs 100 of party freight billing goes (50 trips/mo, 45d credit, illustrative*)",
      source: "*Denominator = Rs 25,00,000 monthly billing. Sum = Rs 23L + Rs 50k + Rs 35,967 + Rs 25k + Rs 89,033 = Rs 25L.",
      slices: [
        { label: "Truck hire paid (Rs 23.00L)", value: 92.0, color: "#0F172A" },
        { label: "Net surplus pre-founder/tax (Rs 0.89L)", value: 3.56, color: "#0D9488" },
        { label: "Fixed desk overhead (Rs 0.50L)", value: 2.0, color: "#2563EB" },
        { label: "Working-capital interest (Rs 0.36L)", value: 1.44, color: "#D97706" },
        { label: "Leakage / adjustments (Rs 0.25L)", value: 1.0, color: "#64748B" },
      ],
    },
    {
      kind: "imageGrid",
      caption: "45-day credit float formula and 50/50 hybrid launch card (illustrative*)",
      source: "*Illustrative FY 2026-27 math (Rs 50k freight, Rs 46k hire, 80% D0 advance, 12% p.a. OD).",
      columns: 2,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/brokerage-float-formula.png",
          alt: "Formula card showing Rs 37.50L party receivables minus Rs 1.53L owner credit equals Rs 35.97L locked working capital, costing Rs 35,967/month at 12% p.a. OD interest",
          caption: "Formula card: 45-day credit working-capital float",
        },
        {
          src: "/images/blog/brokerage-hybrid-card.png",
          alt: "Stat card showing 50/50 hybrid launch cuts working capital from Rs 35.97L to Rs 17.98L (-50%) while generating Rs 69,517/month surplus before founder draw",
          caption: "Stat card: 50/50 hybrid halves capital needed",
        },
      ],
    },
    {
      kind: "stacked",
      caption: "Where one Rs 50,000 Principal GTA trip bill goes (illustrative*)",
      source: "*Sum = Rs 46,000 hire + Rs 500 leakage + Rs 1,000 opex + Rs 719 interest + Rs 1,781 net = Rs 50,000.",
      items: [
        { label: "Truck hire paid to owner", value: 46000, color: "#0F172A" },
        { label: "Net surplus (pre-founder/tax)", value: 1781, color: "#0D9488" },
        { label: "Fixed desk opex share", value: 1000, color: "#2563EB" },
        { label: "45-day interest @ 12% p.a.", value: 719, color: "#D97706" },
        { label: "Avg leakage / claim buffer", value: 500, color: "#64748B" },
      ],
    },
  ],
  "The working-capital float wall & 50/50 hybrid launch model": [
    {
      kind: "bars",
      caption: "Net working capital locked by party credit cycle (50 trips/mo, illustrative Rs lakh*)",
      source: "*Cutting party credit 45 -> 15 days frees Rs 25.00L cash and adds Rs 25,000/month profit.",
      unit: " L",
      items: [
        { label: "15-day party credit (Rs 10,967/mo int.)", value: 10.97 },
        { label: "30-day party credit (Rs 23,467/mo int.)", value: 23.47 },
        { label: "45-day party credit (Rs 35,967/mo int.)", value: 35.97 },
        { label: "60-day party credit (Rs 48,467/mo int.)", value: 48.47 },
      ],
    },
    {
      kind: "table",
      caption: "Volume ramp table (100% Principal mode, 45-day credit, Rs 50k opex, illustrative*)",
      source: "*At 75+ trips/month most desks add a second clerk (~Rs 18k-25k/mo).",
      headers: ["Trips / mo", "Party billing", "Net float locked", "Interest @ 12% p.a.", "Net surplus*"],
      rows: [
        ["10", "Rs 5,00,000", "Rs 7,19,333", "Rs 7,193", "-Rs 22,193 (loss)"],
        ["20", "Rs 10,00,000", "Rs 14,38,667", "Rs 14,387", "+Rs 5,613"],
        ["30", "Rs 15,00,000", "Rs 21,58,000", "Rs 21,580", "+Rs 33,420"],
        ["50", "Rs 25,00,000", "Rs 35,96,667", "Rs 35,967", "+Rs 89,033 (3.56%)"],
        ["75*", "Rs 37,50,000", "Rs 53,95,000", "Rs 53,950", "+Rs 1,58,550 (4.23%)"],
      ],
    },
  ],
  "8-step launch process board & 20-point Day-1 audit matrix": [
    {
      kind: "image",
      caption: "4-phase brokerage launch roadmap card",
      source: "Zero to 50 clean trips with lean cash and $0 software floor.",
      src: "/images/blog/brokerage-launch-flow.png",
      alt: "Vertical 4-phase launch roadmap: Legal (Entity, Form 1, GST, Udyam, Sec 393 TDS), Desk Pack (6 papers, Trip ID spine, $0 Solo TMS), First 3 Anchor Plants (1-2 corridors, 15-20 direct owners), Scale (TranZfort 0% overflow, POD gate, cut DSO to 15d)",
    },
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point Day-1 launch & first-50-trips audit matrix (score 1-5 each)",
      source: "80-100: bankable desk. 55-79: tighten credit/TDS/LR. Below 55: high GST/fraud/cash-freeze risk.",
      headers: ["#", "Operational control", "Pillar", "Score (1-5)"],
      rows: [
        ["1", "Model locked: Agent vs Principal GTA vs 50/50 Hybrid", "Legal & Model", "___ / 5"],
        ["2", "Entity formed + dedicated current bank account", "Legal & Model", "___ / 5"],
        ["3", "Free Udyam (MSME) registration live", "Legal & Model", "___ / 5"],
        ["4", "Carriage by Road Form 1 filed before issuing LR", "Legal & Model", "___ / 5"],
        ["5", "GST path locked (9967 18% vs 9965 RCM/Forward)", "Tax & Compliance", "___ / 5"],
        ["6", "Standing Annexure V filed (if Forward Charge)", "Tax & Compliance", "___ / 5"],
        ["7", "Sec 393 <=10-truck nil-TDS decl. + PAN SOP live", "Tax & Compliance", "___ / 5"],
        ["8", "CA retained for GSTR-1/3B, 2B & TDS returns", "Tax & Compliance", "___ / 5"],
        ["9", "6-paper trip pack ready (Slip, LR, THC, Adv, Bill, POD)", "Desk & Tools", "___ / 5"],
        ["10", "Dual-ledger separates Party Rec. vs Owner Payable", "Desk & Tools", "___ / 5"],
        ["11", "ZAFTYS $0 Solo TMS + Free LR PDF print-tested", "Desk & Tools", "___ / 5"],
        ["12", "Single Trip ID links LR, THC, EWB & bank UTRs", "Desk & Tools", "___ / 5"],
        ["13", "Cash / OD float covers DSO before 45d credit", "Cash & Finance", "___ / 5"],
        ["14", "No single 60-day buyer exceeds 35% receivables", "Cash & Finance", "___ / 5"],
        ["15", "Advance capped 70%-80%; balance POD-gated", "Cash & Finance", "___ / 5"],
        ["16", "Credit days priced into quotes (15d vs 45d)", "Cash & Finance", "___ / 5"],
        ["17", "15-20 direct attached owners on 1-2 anchor lanes", "Sourcing & Safety", "___ / 5"],
        ["18", "TranZfort active for 0% overflow & return loads", "Sourcing & Safety", "___ / 5"],
        ["19", "VAHAN RC + SARATHI DL + live gate photo pre-UTR", "Sourcing & Safety", "___ / 5"],
        ["20", "Weekly review of net Rs/trip after int., leak & opex", "Sourcing & Safety", "___ / 5"],
      ],
    },
  ],
};
