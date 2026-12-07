/** Deep-research exhibits: e-Way Bill Validity & Extension Playbook (2026).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const ewayBillOdcKpis: readonly BlogKpi[] = [
  {
    value: "200 km/day",
    label: "Normal cargo (Rule 138(10))",
    detail:
      "Notification No. 94/2020-CT (effective 1 Jan 2021) doubled standard validity from 100 km to 200 km per day or part thereof.",
  },
  {
    value: "20 km/day",
    label: "ODC & ship-leg multimodal",
    detail:
      "CGST Rule 138(10): 1 day per 20 km or part thereof for single indivisible ODC under CMVR Rule 93 or multimodal cargo with a ship leg.",
  },
  {
    value: "T-8h to T+8h",
    label: "16-hour extension window",
    detail:
      "Portal allows Part-B validity extension strictly within 8 hours before to 8 hours after midnight IST expiry.",
  },
  {
    value: "180 days",
    label: "Max base document age",
    detail:
      "NIC advisory active 1 Jan 2025: generation blocked if invoice, bill of supply, or challan is older than 180 days.",
  },
  {
    value: "360 days",
    label: "Hard extension ceiling",
    detail:
      "NIC advisory active 1 Jan 2025: cumulative extensions cannot exceed 360 days from original e-Way Bill generation.",
  },
  {
    value: "₹1,000 vs 200%",
    label: "Circular 64/38 vs Sec 129",
    detail:
      "Minor clerical errors without evasion intent cap at ₹1,000 (Sec 125) under Circular 64/38/2018-GST; expired/misdeclared EWB risks 200% tax penalty.",
  },
] as const;

export const ewayBillOdcTakeaways = [
  "Part-A saves a draft for 15 days; only the first Part-B vehicle entry starts the validity clock, and every day ends at 12:00 midnight IST of the following calendar day.",
  "CGST Rule 138(10) gives normal cargo 1 day per 200 km (Notification 94/2020-CT) and genuine CMVR Rule 93 ODC or ship-leg multimodal cargo 1 day per 20 km.",
  "Two hard NIC portal walls active since 1 Jan 2025 block generation if the base invoice/challan is >180 days old and cap total extensions at 360 days from original generation.",
  "Mandatory Ship-To GSTIN validation and Voluntary e-Way Bill Closure (planned for August 2026) were placed on indefinite hold by GSTN; standard Rule 138 workflows continue.",
  "Updating Part-B for a relief puller or transshipment does not automatically extend validity; dispatchers must explicitly trigger 'Extend Validity' within the T-8h to T+8h window.",
  "Circular No. 64/38/2018-GST caps 6 specific clerical errors at ₹1,000, while Supreme Court precedent (Satyam Shivam Papers, 2022) protects genuine force-majeure expiry without evasion intent.",
] as const;

export const ewayBillOdcReferences = [
  "[Central Goods and Services Tax Rules, 2017 - Rule 138 and Rule 138(10)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html): statutory validity slabs (200 km/day normal vs 20 km/day ODC and multimodal shipment with at least one leg by ship), midnight IST expiry, 72-hour recipient acceptance (Rule 138(12)), and 8-hour extension window.",
  "[CBIC Notification No. 94/2020 - Central Tax, 22 December 2020](https://taxinformation.cbic.gov.in/): CGST (Fourteenth Amendment) Rules, 2020 increasing normal e-Way Bill validity from 100 km/day to 200 km/day effective 1 January 2021 while keeping ODC at 20 km/day.",
  "[CBIC Circular No. 64/38/2018-GST, 14 September 2018](https://www.gstcouncil.gov.in/sites/default/files/Circulars/circular_no.64.pdf): Paragraph 5 lists 6 minor clerical/typographical discrepancies (spelling, PIN, locality address, 1-2 digit document/vehicle typo, 4-digit HSN) penalized at ₹500 CGST + ₹500 SGST under Section 125 instead of Section 129.",
  "[NIC e-Way Bill Portal and System Advisories](https://ewaybillgst.gov.in/): 180-day base document age restriction and 360-day cumulative extension cap effective 1 January 2025, plus indefinite hold on Ship-To GSTIN and Voluntary Closure.",
  "[CMVR 1989 Rule 93 - GSR 414(E) of 26 June 2020](https://cgtransport.gov.in/GadgetPDF_File/26062020_GSR%20414%28E%29-dated-26th-June-2020-regardind-dimension-of-vehicles-new.pdf) and [GSR 435(E) of 18 June 2021](https://www.indiacode.nic.in/ViewFileUploaded?file=14th_gsr_435%28e%29_dated_18th_june_2021_indivisible_loads.pdf&path=AC_CEN_30_42_00009_198859_1517807326286%2Fnotificationindividualfile%2F): ordinary envelope (2.6 m wide, 12 m/18.75 m long, 4.0 m high) and 4.75 m indivisible-load cap.",
  "[MoRTH Circular RW/NH-35072/01/2010-S&R(B), 27 October 2025](https://morth.gov.in/backend/documents/uploaded/1778746634_CF1xP2qDBr.pdf): HT-1 to HT-13 modular hydraulic trailer classifications, 18 tonnes/axle row cap, and National Highway ODC permission fees.",
  "Supreme Court of India - Assistant Commissioner (ST) & Ors. v. M/s. Satyam Shivam Papers Pvt. Ltd. & Anr., (2022) 14 SCC 157, SLP (C) No. 21132 of 2021, decided 12 January 2022: mere technical expiry of an e-Way Bill due to external road blockades without mens rea (intent to evade tax) does not justify Section 129 penalty.",
  "[ZAFTYS MoRTH ODC Guidelines India](/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits) and [ZAFTYS ePOD, FASTag and e-Way Bill Billing Guide](/blog/epod-fastag-eway-bill-billing-india): companion operational pillars.",
] as const;

export const ewayBillOdcExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why e-Way Bill validity causes more highway detentions than unpaid GST": [
    {
      kind: "callout",
      caption: "Three silent traps that detain compliant, tax-paid Indian freight",
      source: "CGST Rule 138(10) and NIC e-Way Bill Portal validations (2025-2026).",
      items: [
        {
          title: "1. The 23:45 IST gate-release trap",
          body: "Generating Part-B 15 minutes before midnight consumes Day 1 at 23:59 the next night - losing nearly 24 hours of transit cover compared to 00:05 IST.",
          tone: "navy",
        },
        {
          title: "2. The 180-day & 360-day portal locks",
          body: "Since 1 Jan 2025, invoices older than 180 days cannot generate an EWB, and extensions hard-stop at 360 days from original generation.",
          tone: "warm",
        },
        {
          title: "3. Missing the 16-hour extension window",
          body: "Extensions are allowed strictly 8 hours before to 8 hours after midnight expiry. Once T+8h01m passes, the portal locks the trip.",
          tone: "teal",
        },
      ],
    },
  ],
  "Part-A vs Part-B: when the validity clock actually starts": [
    {
      kind: "flow",
      caption: "How Part-A, Part-B, and midnight IST determine exact expiry",
      source: "CGST Rule 138(10). Validity starts only upon first Part-B vehicle entry.",
      items: [
        {
          title: "1. Part-A saved (Clock: Stopped)",
          body: "Invoice, HSN, value, and GSTINs are entered. Valid for 15 days to fill Part-B; goods cannot move on Part-A alone.",
        },
        {
          title: "2. Part-B updated (Clock: Starts)",
          body: "Vehicle registration number is entered. Relevant date and 200 km/day or 20 km/day validity begins immediately.",
        },
        {
          title: "3. Midnight IST rule (Day 1 ends)",
          body: "One day expires at 12:00 midnight of the day following generation. Generating at 23:45 loses nearly 24 hours vs 00:05.",
        },
        {
          title: "4. Extension window (T-8h to T+8h)",
          body: "If cargo is still in transit, validity must be extended within 8 hours before or 8 hours after midnight expiry.",
        },
      ],
    },
    {
      kind: "image",
      caption: "Normal 200 km/day vs ODC 20 km/day validity formula and midnight IST rule",
      source: "CGST Rule 138(10) and Notification No. 94/2020-CT.",
      src: "/images/blog/eway-bill-formula-card.png",
      alt: "Infographic card comparing Normal cargo 1 day per 200 km versus ODC 1 day per 20 km e-Way Bill validity and the midnight IST expiry rule",
    },
    {
      kind: "table",
      caption: "The Midnight IST Trap: 23:45 IST vs 00:05 IST Part-B generation (200 km/day normal cargo)",
      source: "Worked arithmetic under CGST Rule 138(10) Explanation 1.",
      headers: ["Haul Distance", "Validity Days", "Part-B at 23:45 IST (10 Dec)", "Part-B at 00:05 IST (11 Dec)", "Hours Gained by Waiting 20 Min"],
      rows: [
        ["180 km", "1 day", "Expires 11 Dec, 23:59 IST (24h 14m)", "Expires 12 Dec, 23:59 IST (47h 54m)", "+23 hrs 40 min"],
        ["380 km", "2 days", "Expires 12 Dec, 23:59 IST (48h 14m)", "Expires 13 Dec, 23:59 IST (71h 54m)", "+23 hrs 40 min"],
        ["580 km", "3 days", "Expires 13 Dec, 23:59 IST (72h 14m)", "Expires 14 Dec, 23:59 IST (95h 54m)", "+23 hrs 40 min"],
      ],
    },
  ],
  "Normal 200 km vs ODC 20 km: distance slabs and misdeclaration risk": [
    {
      kind: "table",
      variant: "compare",
      caption: "CGST Rule 138(10) validity: Normal FTL vs ODC / Multimodal Ship Leg",
      source: "CGST Rule 138(10). Distances rounded up to the next 200 km (Normal) or 20 km (ODC) slab.",
      headers: ["Haul Distance", "Normal Cargo (200 km/day)", "ODC / Multimodal (20 km/day)"],
      rows: [
        ["100 km", "1 day (expires next midnight)", "5 days"],
        ["250 km", "2 days", "13 days"],
        ["500 km", "3 days", "25 days"],
        ["1,000 km", "5 days", "50 days"],
        ["1,800 km", "9 days", "90 days"],
      ],
    },
    {
      kind: "bars",
      caption: "ODC 20 km/day validity days by Indian industrial corridor distance",
      source: "CGST Rule 138(10) arithmetic (20 km per day). Compare against Normal FTL (2 to 9 days for the same distances).",
      unit: "days",
      items: [
        { label: "400 km (e.g., Pune - Surat)", value: 20 },
        { label: "800 km (e.g., Mundra - Pune)", value: 40 },
        { label: "1,200 km (e.g., Hazira - Nagpur)", value: 60 },
        { label: "1,800 km (e.g., Jamnagar - Chennai)", value: 90 },
      ],
    },
    {
      kind: "callout",
      caption: "Never select 'ODC' on a standard FTL load just to buy extra days",
      source: "CGST Act Section 129 & CMVR Rule 93 enforcement practice.",
      items: [
        {
          title: "ODC misdeclaration triggers Section 129 detention",
          body: "To claim 20 km/day validity, cargo must be a single indivisible unit exceeding CMVR Rule 93 dimensions (2.6 m wide, 12 m/18.75 m long, 4.0 m high) or multimodal with a ship leg. Marking palletized boxes or divisible steel coils as ODC on a standard 32ft container invites highway squad detention.",
          tone: "warm",
        },
      ],
    },
  ],
  "The 16-hour extension window (T-8h to T+8h) and portal reason codes": [
    {
      kind: "timeline",
      caption: "Hour-by-hour extension clock around a 23:59 IST midnight expiry",
      source: "CGST Rule 138(10) third proviso and NIC portal extension workflow.",
      items: [
        {
          phase: "15:59 IST (T-8h)",
          title: "Extension window opens",
          body: "Portal unlocks 'Extend Validity' 8 hours before midnight expiry. Best practice: extend by 18:00 IST while office staff are on shift.",
        },
        {
          phase: "23:59 IST (T0)",
          title: "Original e-Way Bill expires",
          body: "If unextended at midnight, the truck is technically moving on an expired EWB; only the 8-hour grace extension window remains.",
        },
        {
          phase: "07:59 IST (T+8h)",
          title: "Final extension cutoff",
          body: "Portal permanently closes extensions at 07:59 IST the next morning. Updating Part-B without clicking Extend does not renew validity.",
        },
        {
          phase: "08:00 IST (T+8h01m)",
          title: "Hard portal lock",
          body: "No extension is possible on the portal. Moving the truck now carries direct Section 129 200% tax penalty exposure.",
        },
      ],
    },
    {
      kind: "table",
      caption: "NIC portal extension reason codes and highway evidence to hold in the cab",
      source: "NIC e-Way Bill Portal Form EWB-01 extension menu.",
      headers: ["NIC Extension Reason", "When to Select", "Supporting Proof for Driver / File"],
      rows: [
        ["Natural Calamity", "Flooded ghats, cyclone, landslide highway closure", "IMD/highway advisory screenshot + GPS halt log"],
        ["Law & Order Situation", "Bandh, agitation, district curfew, election convoy hold", "Local police/district order or news advisory + toll log"],
        ["Transshipment", "Breakdown requiring cargo shift or puller swap", "Garage/RSA job card + updated Part-B vehicle no."],
        ["Accident", "Road collision or crane recovery delay", "Police GD entry / insurance intimation + photos"],
        ["Others (ODC / Utility Hold)", "PWD curfew, Railway OHE block wait, weighbridge queue", "MoRTH OWC permit + utility shutdown schedule"],
      ],
    },
  ],
  "The 180-day invoice wall, 360-day cap, and Ship-To GSTIN status": [
    {
      kind: "timeline",
      caption: "2018-2026 GSTN and CBIC rule evolution governing e-Way Bill validity",
      source: "CBIC Notifications 12/2018-CT, 94/2020-CT, and NIC e-Way Bill Advisories (Jan 2025 - Aug 2026).",
      items: [
        {
          phase: "Sep 2018",
          title: "Circular 64/38/2018-GST issued",
          body: "CBIC separates 6 minor clerical errors (₹1,000 penalty under Sec 125) from Section 129 tax-evasion detentions.",
        },
        {
          phase: "1 Jan 2021",
          title: "Normal validity doubled to 200 km/day",
          body: "Notification No. 94/2020-CT changes normal cargo from 100 km/day to 200 km/day; ODC stays at 20 km/day.",
        },
        {
          phase: "1 Jan 2025",
          title: "180-day invoice wall & 360-day extension cap go live",
          body: "NIC blocks EWB generation on documents >180 days old and caps cumulative extensions at 360 days from original generation.",
        },
        {
          phase: "Jul-Aug 2026",
          title: "Ship-To GSTIN & Voluntary Closure deferred",
          body: "Proposed mandatory Ship-To GSTIN validation and Voluntary e-Way Bill Closure placed on indefinite hold by GSTN.",
        },
      ],
    },
    {
      kind: "image",
      caption: "2025-2026 e-Way Bill lifecycle: 180-day wall, Part-B clock, 16-hour window, and 360-day cap",
      source: "NIC e-Way Bill System Advisories and CGST Rule 138(10).",
      src: "/images/blog/eway-bill-extension-flow.png",
      alt: "Portrait flowchart showing the 4 lifecycle stages of an e-Way Bill: 180-day base document wall, Part-B clock start, T-8h to T+8h extension window, and 360-day ceiling",
    },
    {
      kind: "table",
      caption: "Worked date examples: 180-day base document age wall & 360-day cumulative ceiling",
      source: "NIC e-Way Bill Advisory (effective 1 Jan 2025). Illustrative calendar checks.",
      headers: ["Rule", "Base / Generation Date", "Hard Portal Cutoff", "Outcome on Portal"],
      rows: [
        ["180-Day Age Wall", "Invoice dated 10 May 2026", "Must generate EWB by 6 Nov 2026", "Blocked on 7 Nov 2026 (Day 181)"],
        ["180-Day Age Wall", "Delivery Challan dated 15 Jun 2026", "Must generate EWB by 12 Dec 2026", "Blocked if Part-A/EWB attempted later"],
        ["360-Day Extension Cap", "EWB generated 1 Jan 2026 (ODC)", "Max extended validity: 26 Dec 2026", "Extensions blocked beyond Day 360"],
      ],
    },
    {
      kind: "ranges",
      caption: "Project ODC transit time vs 360-day NIC ceiling (1,400 km heavy transformer scenario)",
      source: "Illustrative workshop scenario: initial 70-day ODC validity plus utility/PWD permit holds stays inside the 360-day ceiling.",
      items: [
        { label: "Initial ODC EWB validity (1,400 km @ 20 km/day)", detail: "70 days from Part-B", low: 0, high: 70, suffix: " d" },
        { label: "PWD NOC, bridge check & Railway OHE shutdown wait", detail: "Typical 30-75 day cumulative hold", low: 70, high: 145, suffix: " d" },
        { label: "Remaining extension headroom before 360-day cap", detail: "Hard NIC cutoff at Day 360", low: 145, high: 360, suffix: " d" },
      ],
    },
  ],
  "Bill-To / Ship-To, Ship-To GSTIN deferral, and 72-hour acceptance": [
    {
      kind: "table",
      caption: "Bill-To / Ship-To vs Dispatch-From / Ship-From rules and 2026 GSTN status",
      source: "CGST Rule 138(12) and GSTN Advisories (2026).",
      headers: ["Transaction / Feature", "How Validity Distance Is Computed", "2026 Status / Compliance Rule"],
      rows: [
        [
          "Bill-To / Ship-To (3-party sale)",
          "Actual distance from Dispatch-From PIN to Ship-To PIN",
          "Live. Enter actual delivery PIN in Ship-To even if buyer is in another state",
        ],
        [
          "Mandatory Ship-To GSTIN validation",
          "N/A (proposed recipient GSTIN check)",
          "Deferred indefinitely by GSTN (originally slated for Aug 2026)",
        ],
        [
          "Voluntary e-Way Bill Closure",
          "N/A (proposed early closure button)",
          "Deferred indefinitely by GSTN alongside Ship-To GSTIN",
        ],
        [
          "Recipient Acceptance / Rejection (Rule 138(12))",
          "Deemed accepted if no action within 72 hours (or delivery)",
          "Live. Recipient must reject within 72 hours or before delivery, whichever is earlier",
        ],
      ],
    },
  ],
  "Transshipment, puller swaps, and multi-vehicle Part-B rules": [
    {
      kind: "table",
      caption: "When Part-B must be updated vs when Part-B is exempted under Rule 138",
      source: "CGST Rule 138(3) and Rule 138(5) operational matrix.",
      headers: ["Transit Event", "Portal Action Required", "Clock Reset?", "Highway Risk if Skipped"],
      rows: [
        [
          "Transshipment to another truck or relief puller",
          "Update Part-B with new vehicle no. before moving",
          "No (remaining validity continues unless extended)",
          "Section 129 detention (vehicle mismatch)",
        ],
        [
          "First-mile / last-mile within 50 km intra-state (consignor/consignee to transporter godown)",
          "Part-B optional under Rule 138(3)/(5) proviso",
          "Clock starts only when long-haul Part-B is entered",
          "Must carry Part-A slip + invoice/LR",
        ],
        [
          "Single invoice split across multiple trucks (e.g., knocked-down plant)",
          "Use Multi-Vehicle Part-B option under Rule 138",
          "Validity tied to primary EWB; track each vehicle",
          "Unlisted truck detained as moving without EWB",
        ],
        [
          "Multiple small invoices on one LTL/FTL truck",
          "Generate Consolidated e-Way Bill (Form EWB-02)",
          "Each underlying EWB retains its own expiry",
          "One expired EWB inside EWB-02 can stall the whole truck",
        ],
      ],
    },
  ],
  "Worked corridor math: ODC transformer vs Normal 32ft MXL container": [
    {
      kind: "table",
      variant: "compare",
      caption: "Worked comparison: 1,200 km ODC Transformer vs 1,450 km Normal 32ft MXL",
      source: "Illustrative workshop comparison using CGST Rule 138(10) distance slabs.",
      headers: ["Parameter", "1,200 km ODC Hydraulic Move", "1,450 km Normal 32ft MXL"],
      rows: [
        ["Legal Cargo Class", "Single indivisible transformer (>Rule 93)", "Divisible industrial cartons (<=Rule 93)"],
        ["Rule 138(10) Slab", "20 km per day", "200 km per day"],
        ["Initial EWB Validity", "60 days", "8 days (ceil(1,450 / 200))"],
        ["Typical Transit Speed", "15-25 km/h + night/utility holds", "350-450 km/day"],
        ["Primary Extension Trigger", "PWD NOC, Railway OHE block, bridge hold", "Breakdown, border check, factory gate queue"],
        ["Hard Portal Ceiling", "360 days from original EWB date", "360 days from original EWB date"],
      ],
    },
  ],
  "Highway detention defence: Section 129 vs Circular 64/38/2018-GST": [
    {
      kind: "image",
      caption: "Highway detention penalty split: Circular 64/38/2018-GST (₹1,000) vs Section 129 (200%) vs Supreme Court precedent",
      source: "CBIC Circular 64/38/2018-GST and Satyam Shivam Papers (2022) 14 SCC 157.",
      src: "/images/blog/eway-bill-sec129-defence.png",
      alt: "Portrait decision card comparing ₹1,000 Circular 64/38/2018-GST minor clerical error penalty, 200% Section 129 penalty, and the 2022 Supreme Court Satyam Shivam Papers ruling",
    },
    {
      kind: "table",
      caption: "Detention exposure: Circular 64/38/2018-GST Paragraph 5 vs Section 129",
      source: "CGST Act Section 129 and CBIC Circular No. 64/38/2018-GST (14 Sep 2018).",
      headers: ["Scenario at Highway Check", "Governing Provision", "Penalty Exposure", "Required Dispatch Action"],
      rows: [
        [
          "1-2 digit typo in vehicle/invoice no. or 4-digit HSN match (tax paid, no evasion)",
          "Circular 64/38/2018-GST (Para 5)",
          "₹1,000 total (₹500 CGST + ₹500 SGST)",
          "Show original tax invoice & LR; update Part-B",
        ],
        [
          "Minor PIN code error that does not alter state or validity distance",
          "Circular 64/38/2018-GST (Para 5)",
          "₹1,000 total under Sec 125",
          "Record explanation; avoid repeating in master data",
        ],
        [
          "Validity expired (>8 hrs past midnight) due to dispatch oversight",
          "Section 129(1)(a)/(b)",
          "200% of tax payable (or 50% value if exempted)",
          "Extend within T-8h to T+8h window via TMS alerts",
        ],
        [
          "Expired EWB solely due to documented highway blockade / force majeure",
          "Satyam Shivam Papers (2022) 14 SCC 157",
          "Quashed where zero mens rea proven",
          "Preserve GPS logs, police/toll advisories & photos",
        ],
        [
          "Normal FTL falsely marked as ODC (20 km/day)",
          "Section 129 + Rule 138(10)",
          "Detention + 200% tax penalty exposure",
          "Screen dimensions in ODC Permit Matcher first",
        ],
      ],
    },
    {
      kind: "donut",
      caption: "Illustrative 100-incident highway EWB detention root-cause breakdown",
      source: "Illustrative operational model (100 hypothetical highway intercepts, summing to 100%) for dispatch risk prioritization.",
      slices: [
        { label: "Missed T-8h/T+8h extension", value: 42, color: zaftysViz.amber },
        { label: "Puller swap / transshipment without Part-B", value: 26, color: zaftysViz.navy },
        { label: "False ODC / wrong vehicle class", value: 18, color: zaftysViz.teal },
        { label: "Minor clerical typo (Circular 64/38)", value: 14, color: zaftysViz.slate },
      ],
    },
  ],
  "Master transporter contract clauses for e-Way Bill extensions & detention": [
    {
      kind: "tiles",
      caption: "Four enforceable contract clauses that prevent e-Way Bill detention disputes",
      source: "Recommended SLA structure for shipper-transporter freight contracts.",
      items: [
        {
          title: "2-Hour Breakdown Alert SLA",
          body: "Transporter must report breakdown or relief-puller swap within 2 hours so Part-B is updated before wheels roll.",
        },
        {
          title: "T-8h Extension Escalation",
          body: "Define whether shipper's GST desk or 3PL executes portal extension at 16:00 IST on expiry day.",
        },
        {
          title: "ODC Dimension Sign-Off",
          body: "20 km/day ODC flag permitted only when consignor's packing list confirms Rule 93 over-dimension.",
        },
        {
          title: "Detention Fault Allocation",
          body: "Sec 129 penalty & trailer detention born by whichever party missed the documented Part-B or extension SLA.",
        },
      ],
    },
  ],
  "Twelve-point dispatch desk checklist: zero-detention e-Way Bill SOP": [
    {
      kind: "steps",
      caption: "12-step dispatch workflow for Normal and ODC e-Way Bills",
      source: "ZAFTYS Operations SOP for plant and 3PL dispatch desks.",
      items: [
        {
          title: "Verify base document age (<180 days)",
          body: "Confirm invoice or delivery challan date is well inside the 180-day NIC window before booking the trailer.",
        },
        {
          title: "Screen cargo dimensions for ODC eligibility",
          body: "Confirm single indivisible unit exceeds CMVR Rule 93 limits via the ODC Permit Matcher before choosing 20 km/day.",
        },
        {
          title: "Verify Ship-To PIN code on Bill-To/Ship-To moves",
          body: "Ensure distance is calculated to the actual unloading Ship-To PIN, not the corporate billing office PIN.",
        },
        {
          title: "Time Part-B generation after 00:05 IST when possible",
          body: "Avoid 23:30-23:59 Part-B generation so you do not lose nearly a full calendar day on Day 1.",
        },
        {
          title: "Use Multi-Vehicle Part-B for split machinery loads",
          body: "Never send two trucks on a photocopy of a single Part-B; register every truck under Multi-Vehicle.",
        },
        {
          title: "Track consolidated EWB-02 child expiries",
          body: "Remember that a consolidated EWB does not extend an individual child invoice's expiry.",
        },
        {
          title: "Set automated T-8h expiry reminders",
          body: "Trigger alerts at 16:00 IST on the expiry date so the desk extends within the 8h-before / 8h-after window.",
        },
        {
          title: "Click 'Extend Validity' explicitly (not just Part-B update)",
          body: "Confirm the new expiry timestamp prints on the portal PDF after every extension.",
        },
        {
          title: "Log cumulative extensions against the 360-day cap",
          body: "Track total elapsed days on long ODC project moves so total life never approaches 360 days.",
        },
        {
          title: "Update Part-B immediately on transshipment or puller swap",
          body: "Never move a relief tractor or transshipped trailer without updating Part-B before wheels roll.",
        },
        {
          title: "Carry force-majeure proof in cab if delayed",
          body: "Keep police/IMD advisories and toll/GPS logs to invoke Satyam Shivam Papers if ever detained.",
        },
        {
          title: "Pair e-Way Bill with clean LR and ePOD at closure",
          body: "Attach signed POD and FASTag trail to the trip record for audit-ready freight billing.",
        },
      ],
    },
  ],
};
