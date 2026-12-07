/** Deep-research exhibits: ODC Route Surveys, Utility Shutdowns & State PWD Permits (2026).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const odcPermitsCivilKpis: readonly BlogKpi[] = [
  {
    value: "₹1,200-₹4,800",
    label: "MoRTH NH fee per 50 km",
    detail:
      "MoRTH Circular 27 Oct 2025: ₹1,200 (HT-1-3), ₹2,400 (HT-4-6), ₹3,600 (HT-7-9), ₹4,800 (HT-10-13) per 50 km or part on National Highways.",
  },
  {
    value: "7 days",
    label: "RO bridge review (HT-4-13)",
    detail:
      "HT-1 to HT-3 clear dynamically on payment; HT-4 to HT-13 go to the Regional Officer for up to 7 days of bridge review.",
  },
  {
    value: "₹20,000",
    label: "Sec 194(1A) MV Act fine",
    detail:
      "Baseline penalty plus mandatory off-loading for moving over-dimensional cargo without a valid Central or State exemption permit.",
  },
  {
    value: "15-45 days",
    label: "Utility shutdown lead time",
    detail:
      "Indicative planning window for 25 kV Railway OHE blocks and state DISCOM 11 kV/33 kV line-lifting approvals.",
  },
  {
    value: "4.75 m",
    label: "Vertical clearance trigger",
    detail:
      "Loaded height above 4.75 m under CMVR Rule 93 requires ROB/RUB bypasses or utility wire lifting.",
  },
  {
    value: "20 km/day",
    label: "ODC e-Way Bill pace",
    detail:
      "CGST Rule 138(10) gives 1 day per 20 km so multi-week PWD/utility holds stay legally covered.",
  },
] as const;

export const odcPermitsCivilTakeaways = [
  "The MoRTH ODC/OWC portal (morth-owc.nic.in) covers National Highways only; state highways and the last 20 km to a plant or substation require separate State PWD and District Police NOCs.",
  "Consignor or consignee registration with a signed letterhead affidavit and transporter nomination is mandatory on the MoRTH portal before the carrier can attach pullers or drivers.",
  "A feasible route on the MoRTH screen is not a power-line clearance: 25 kV Railway OHE blocks and DISCOM 11 kV/33 kV line lifts are separate utility workflows with 15-45 day lead times.",
  "Section 194(1A) of the Motor Vehicles Act imposes a ₹20,000 fine plus off-loading unless the truck holds a valid exemption permit AND stays strictly on the approved route.",
  "Never bundle trailer hire, MoRTH portal fees, utility deposits, escort cars, and civil ramping into one opaque per-km quote; separate them into auditable project lines.",
] as const;

export const odcPermitsCivilReferences = [
  "[MoRTH Circular RW/NH-35072/01/2010-S&R(B), 27 October 2025](https://morth.gov.in/backend/documents/uploaded/1778746634_CF1xP2qDBr.pdf): HT-1 to HT-13 portal fee bands (₹1,200-₹4,800 per 50 km), 7-day Regional Officer bridge review, and 4.75 m overhead structure exclusion rule.",
  "[MoRTH ODC / OWC Online Permission Portal](https://morth-owc.nic.in/): consignor/consignee registration, affidavit upload, transporter nomination, and VAHAN/SARATHI auto-verification.",
  "[Motor Vehicles Act, 1988 - Section 194(1A) (IndiaCode)](https://www.indiacode.nic.in/): ₹20,000 penalty for over-dimension violations and the statutory exemption proviso for permitted indivisible loads.",
  "[CMVR 1989 Rule 93 - GSR 414(E) of 26 June 2020](https://cgtransport.gov.in/GadgetPDF_File/26062020_GSR%20414%28E%29-dated-26th-June-2020-regardind-dimension-of-vehicles-new.pdf): ordinary vehicle dimensions and 4.75 m indivisible-load height cap.",
  "[National Highways Authority of India (NHAI)](https://nhai.gov.in/) and [Parivahan Sewa (VAHAN / SARATHI)](https://parivahan.gov.in/): plaza lane clearance and live fitness/licence checks.",
  "[ZAFTYS MoRTH ODC Guidelines India](/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits) and [ZAFTYS e-Way Bill Validity & Extension Playbook](/blog/eway-bill-validity-extension-odc-20km-180-day-rule-india): companion ODC pillars.",
] as const;

export const odcPermitsCivilExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why the MoRTH portal fee is only the tip of the ODC budget": [
    {
      kind: "donut",
      caption: "Illustrative 100-unit ODC non-hire execution cost split (excluding base trailer hire)",
      source: "Illustrative workshop breakdown of non-hire project expenses (summing to 100%) on a multi-state 800 km ODC move.",
      slices: [
        { label: "Utility shutdowns (DISCOM / OHE)", value: 36, color: zaftysViz.amber },
        { label: "State PWD, Police & Escort cars", value: 28, color: zaftysViz.navy },
        { label: "En-route civil ramping & tree trim", value: 20, color: zaftysViz.teal },
        { label: "MoRTH NH portal fee", value: 16, color: zaftysViz.slate },
      ],
    },
  ],
  "MoRTH ODC/OWC portal workflow: consignor nomination & VAHAN checks": [
    {
      kind: "flow",
      caption: "Mandatory 5-step stakeholder sequence on morth-owc.nic.in",
      source: "MoRTH ODC/OWC Portal operational workflow and Circular 27 Oct 2025.",
      items: [
        {
          title: "1. Consignor / Consignee registers",
          body: "Shipper creates account with PAN/GSTIN, enters exact packed L x W x H and gross weight, and uploads signed letterhead affidavit.",
        },
        {
          title: "2. Transporter nominated",
          body: "Consignor nominates the registered ODC carrier on the portal; the carrier cannot self-initiate without nomination.",
        },
        {
          title: "3. Puller, trailer & driver attached",
          body: "Transporter maps ballast tractor, HT-1 to HT-13 modules, and driver licence; portal auto-verifies via VAHAN & SARATHI.",
        },
        {
          title: "4. Bridge screen / 7-day RO review",
          body: "HT-1 to HT-3 clear dynamically if bridges pass; HT-4 to HT-13 wait up to 7 days for Regional Officer bridge review.",
        },
        {
          title: "5. Fee paid & permit issued",
          body: "Fee (₹1,200-₹4,800 per 50 km) must be paid within 7 days of demand or system approval lapses automatically.",
        },
      ],
    },
    {
      kind: "bars",
      caption: "MoRTH National Highway ODC fee per 50 km across HT-1 to HT-13 bands",
      source: "MoRTH Circular 27 Oct 2025, Paragraph 13 (National Highway fee only; excludes state roads and trailer hire).",
      unit: "₹/50 km",
      items: [
        { label: "HT-1 to HT-3 (4-8 axle rows)", value: 1200 },
        { label: "HT-4 to HT-6 (10-14 axle rows)", value: 2400 },
        { label: "HT-7 to HT-9 (16-20 axle rows)", value: 3600 },
        { label: "HT-10 to HT-13 (bolster / girder)", value: 4800 },
      ],
    },
  ],
  "NHAI vs State PWD & District Police permits: the last-20-km trap": [
    {
      kind: "table",
      variant: "compare",
      caption: "National Highway (MoRTH) vs State PWD & Municipal ODC permissions",
      source: "MoRTH OWC guidelines vs state road authority practice (e.g., MPRDC 14 Jul 2025 order).",
      headers: ["Dimension", "MoRTH ODC/OWC Portal", "State PWD / Municipal / Police"],
      rows: [
        ["Road Scope", "National Highways (NH) only", "State Highways, MDRs, village & plant approach roads"],
        ["Application Mode", "Online via morth-owc.nic.in", "State portals (e.g., MPRDC) or physical PWD/Collectorate"],
        ["Non-Hydraulic ODC", "Mechanical low-beds often excluded from HT", "Separate state transport / RTO & PWD route NOC"],
        ["Night Curfew & Escorts", "Set in NH permission conditions", "Enforced locally by District Traffic Police"],
      ],
    },
  ],
  "Railway OHE (25 kV) & DISCOM power-line shutdowns: timelines & deposits": [
    {
      kind: "timeline",
      caption: "Typical utility shutdown coordination sequence before a tall (>4.75 m) ODC move",
      source: "Operational planning sequence for DISCOM (11 kV/33 kV) and Indian Railways (25 kV OHE) crossings.",
      items: [
        {
          phase: "T-30 to T-45 Days",
          title: "Joint route survey & pole-by-pole log",
          body: "Surveyor logs every overhead 11 kV, 33 kV, 132 kV, telecom, and 25 kV Railway OHE crossing against loaded height.",
        },
        {
          phase: "T-20 to T-30 Days",
          title: "Utility application & security deposit",
          body: "File shutdown/lifting request with state DISCOM sub-division or Railway Divisional Electrical Engineer; pay refundable/supervision deposit.",
        },
        {
          phase: "T-3 to T-7 Days",
          title: "Block window confirmation",
          body: "Receive 1-3 hour night or early-morning de-energizing slot; align boom-lift/insulated-pole crew at crossing.",
        },
        {
          phase: "Execution Night",
          title: "Controlled crossing & re-energizing",
          body: "Cross under supervision; missing a scheduled Railway block triggers multi-day trailer and escort standby charges.",
        },
      ],
    },
  ],
  "En-route civil work, toll plazas, and bridge bypass math": [
    {
      kind: "tiles",
      caption: "Four physical civil-work interventions common on Indian ODC corridors",
      source: "Field engineering checklist for >3.5 m wide or >4.75 m tall project cargo.",
      items: [
        {
          title: "Toll Plaza Boom / Canopy Bypass",
          body: "Wide loads (>3.0 m) cannot fit standard FASTag lanes; coordinate special-passage lane widening or side service-road ramp.",
        },
        {
          title: "Culvert Steel-Plate Ramping",
          body: "Lay 16-25 mm MS plates across weak pipe culverts and approach shoulders to spread 18 MT/axle-row point loads.",
        },
        {
          title: "ROB / RUB Diversion Loops",
          body: "When vertical clearance < loaded height + 0.15 m safety margin, survey service roads or level-crossing bypasses.",
        },
        {
          title: "Tree Trimming & Turning-Radius Cut",
          body: "Temporary pruning and corner-shoulder compaction at T-junctions for 29 m hydraulic trailer swept paths.",
        },
      ],
    },
  ],
  "Escort vehicles, night curfews, and Section 194(1A) ₹20,000 penalty": [
    {
      kind: "table",
      caption: "Statutory penalties vs permitted movement under Section 194(1A) MV Act",
      source: "Motor Vehicles Act, 1988 Section 194(1A) and MoRTH Circular 27 Oct 2025.",
      headers: ["Compliance Condition", "Legal Consequence", "Financial & Operational Impact"],
      rows: [
        [
          "Valid MoRTH + State PWD permit & exact route adherence",
          "Protected under Sec 194(1A) exemption proviso",
          "Lawful transit; zero detention on permitted corridor",
        ],
        [
          "Moving ODC without permit or expired permit",
          "Violation of Sec 194(1A) MV Act",
          "₹20,000 fine + mandatory off-loading / detention",
        ],
        [
          "Deviating from approved portal route or >18 MT/axle row",
          "Exemption proviso voided (Para 14.1 breach)",
          "Permit cancellation + ₹20,000 fine + bridge liability",
        ],
        [
          "Missing pilot/escort car or reflective beacons",
          "Permit condition breach",
          "Local police hold until escort/safety gear is deployed",
        ],
      ],
    },
  ],
  "Ten-point ODC route survey & pre-dispatch budgeting checklist": [
    {
      kind: "steps",
      caption: "10-step ODC execution & budgeting SOP from RFQ to site unloading",
      source: "ZAFTYS Project & Heavy-Haul Operations SOP.",
      items: [
        {
          title: "Screen cargo L x W x H and weight in ODC Permit Matcher",
          body: "Identify HT-1 to HT-13 class and National Highway ₹/50 km fee band before requesting quotes.",
        },
        {
          title: "Verify axle-row loading against bridge postings",
          body: "Check net axle load in Axle Load & GVW Calculator so 15T-posted bridges trigger extra axle lines early.",
        },
        {
          title: "Commission physical route survey (not Google Maps)",
          body: "Measure vertical clearances, bridge conditions, turning radii, and overhead wires physically.",
        },
        {
          title: "Register consignor on morth-owc.nic.in and nominate carrier",
          body: "Upload signed letterhead affidavit early; allow 7 days RO review for HT-4 to HT-13.",
        },
        {
          title: "File State PWD & District Police NOCs for non-NH legs",
          body: "Cover state highways, industrial estate roads, and the last 20 km to the plant gate.",
        },
        {
          title: "Apply 15-45 days ahead for Railway OHE & DISCOM blocks",
          body: "Pay utility supervision deposits and lock tentative shutdown windows before puller mobilization.",
        },
        {
          title: "Separate hire, utility, civil, and waiting in the PO",
          body: "Never sign an opaque all-inclusive per-km rate that hides utility deposits or crane standby.",
        },
        {
          title: "Generate 20 km/day ODC e-Way Bill after Part-B readiness",
          body: "Check 20 km/day validity and 360-day ceiling in the e-Way Bill Validity Calculator.",
        },
        {
          title: "Deploy front/rear escort cars with beacons and radios",
          body: "Enforce night-movement curfews and 15-25 km/h speed caps specified in the permission letter.",
        },
        {
          title: "Log permits, shutdown receipts & POD in one TMS trip file",
          body: "Store all statutory NOCs and utility bills in ZAFTYS TMS for clean project billing.",
        },
      ],
    },
  ],
};
