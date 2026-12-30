/** Deep-research exhibits: Excel, Tally & paper registers vs free AI TMS.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const excelTmsKpis: readonly BlogKpi[] = [
  {
    value: "550 rows / mo*",
    label: "50-trip Excel tipping point",
    detail:
      "*Each FTL trip creates ~11 records (6 papers + 3 updates + 2 payments). At 50 trips/mo that equals 6,600 rows/yr and 300 loose PDFs/photos monthly.",
  },
  {
    value: "41.7 hrs / mo*",
    label: "Manual re-typing workload",
    detail:
      "*Illustrative 50 min/trip of repeated entry, gallery hunts, and manual balancing burns 500 hours/year (62.5 full 8-hour workdays).",
  },
  {
    value: "70% cut*",
    label: "Single-entry + offline AI",
    detail:
      "*Eliminating double-entry plus local NAN-C AI indent/Bilty OCR cuts load to 12.5 hrs/mo - saving Rs 52,500/yr at illustrative Rs 150/hr.",
  },
  {
    value: "4 clean trips*",
    label: "Wiped by 1 broken cell",
    detail:
      "*A single missed Rs 12,000 detention charge or overwritten Excel advance wipes out nearly 4 trips at Rs 3,500 net contribution/trip.",
  },
  {
    value: "$0 / yr software",
    label: "Solo TMS + offline AI",
    detail:
      "ZAFTYS $0 Forever Solo TMS + unlimited offline NAN-C AI on 4-16 GB / 24-32 GB GPU laptops ($0 per-token cloud API fees locally). Flat $79 Dom / $179 EXIM Team upgrades.",
  },
  {
    value: "Keep Tally",
    label: "Coexistence, not replacement",
    detail:
      "Tally Prime stays for GST returns, TDS, and CA audits. Move daily dispatch, LR, THC, POD, and dual ledgers into your TMS.",
  },
] as const;

export const excelTmsTakeaways = [
  "Tally is built for statutory accounts (GSTR-1/2B/3B, TDS, balance sheet); a TMS is built for moving trucks (indents, LR, THC, advances, POD timelines).",
  "Below 20 trips/month, stay lean with Excel and free browser PDF tools on zaftys.com - do not over-tool early.",
  "Past 50 trips/month (550 rows + 300 PDFs/mo), spreadsheet version conflicts and buried WhatsApp photos create silent cash leaks.",
  "Never migrate 3 years of messy history on Day 1: import only Party Master, Truck-Owner Master, active in-transit trips, and unpaid open balances.",
  "Test risk-free over one weekend using ZAFTYS $0 Forever Solo TMS + offline NAN-C AI (4-16 GB / 24-32 GB GPU, $0 per-token cloud API fees locally), keeping Excel read-only for 14 days.",
] as const;

export const excelTmsReferences = [
  "[Tally Solutions](https://tallysolutions.com) - Tally Prime statutory accounting and GST/TDS return workflows.",
  "[GST Common Portal](https://www.gst.gov.in) and [NIC e-Way Bill System](https://ewaybillgst.gov.in) - GSTR-1/2B/3B and Part B compliance.",
  "[Income Tax Department](https://incometaxindia.gov.in) - FY 2026-27 Section 393 TDS rules migrating legacy Section 194C.",
  "[India Code](https://www.indiacode.nic.in) - CGST Act 2017 Section 36 (72-month retention) and IT Act 2000 Sections 4 & 10A.",
  "[Parivahan Sewa](https://parivahan.gov.in) - live VAHAN RC and SARATHI DL verification.",
  "Related ZAFTYS guides: [Dual-Ledger Transport Accounting](/blog/dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan) · [Indian Transport Document Pack](/blog/indian-transport-document-pack-loading-slip-challan-pod) · [How to Start a Transport Brokerage](/blog/how-to-start-transport-brokerage-business-india).",
] as const;

export const excelTmsExhibits: Record<string, readonly BlogExhibit[]> = {
  "What Excel, Tally, registers & AI TMS are each built for": [
    {
      kind: "table",
      variant: "compare",
      caption: "Where each tool wins vs breaks on a growing transport desk",
      source: "Keep Tally for statutory books and CA audits; move daily trip execution to a TMS.",
      headers: ["Tool", "Best job (keep it for)", "Where it breaks past 50 trips/mo"],
      rows: [
        ["Paper register / carbon book", "Power or internet outage backup at gate", "Zero search, fades, no backups, single copy"],
        ["Excel / Google Sheets", "Quick calculators & desks under 20 trips/mo", "No dual ledger, no POD link, #REF! & overwrites"],
        ["Tally Prime", "Statutory GST, TDS, trial balance, CA audit", "Weak at VAHAN checks, THC, advances & PODs"],
        ["WhatsApp", "Fast chat with trusted known drivers", "Gallery chaos, no Trip ID search, lost UTRs"],
        ["ZAFTYS $0 Solo AI TMS", "Dispatch, dual ledger, LR/THC/POD, local AI", "Needs clean master CSVs & 1 weekend setup"],
      ],
    },
  ],
  "Where 100 operational minutes vanish on manual desks": [
    {
      kind: "donut",
      caption: "Inside 100 minutes of manual register + Excel + WhatsApp work (2 trips, illustrative*)",
      source: "*Illustrative 50 min/trip manual desk audit. Denominator = 100 minutes; slices sum to 100%.",
      slices: [
        { label: "Re-typing LR -> Excel -> Tally -> EWB (30 min)", value: 30, color: "#D97706" },
        { label: "Chasing gallery/driver for POD/UTR (26 min)", value: 26, color: "#0F172A" },
        { label: "Manual party vs owner balancing (22 min)", value: 22, color: "#2563EB" },
        { label: "Fixing copy-paste / dup LR typos (12 min)", value: 12, color: "#64748B" },
        { label: "Explaining gaps to CA / partners (10 min)", value: 10, color: "#0D9488" },
      ],
    },
    {
      kind: "bars",
      caption: "Monthly operational rows created in Excel (11 records/trip, illustrative*)",
      source: "*50 trips/mo = 550 rows/mo (6,600/yr) plus ~300 loose PDFs and POD photos.",
      unit: " rows",
      items: [
        { label: "15 trips/mo (Excel comfortable)", value: 165 },
        { label: "30 trips/mo (Getting messy)", value: 330 },
        { label: "50 trips/mo (TIPPING POINT)", value: 550 },
        { label: "100 trips/mo (Excel breaks)", value: 1100 },
        { label: "150 trips/mo (Mandatory TMS)", value: 1650 },
      ],
    },
  ],
  "Re-typing, error & tipping-point math": [
    {
      kind: "imageGrid",
      caption: "550-row tipping point and annual manual vs $0 Solo TMS cost cards (illustrative*)",
      source: "*Illustrative 50-trip/mo desk @ Rs 150/hr clerk cost. Legacy SaaS example = Rs 8,000/mo.",
      columns: 2,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/excel-tms-tipping-point.png",
          alt: "Formula card showing 50 trips times 11 records equals 550 rows/month (6,600 rows/year) and 300 loose PDFs/photos monthly, dropping to 12.5 hours/month (-70%) with single-entry TMS and local AI",
          caption: "Formula card: 50 trips = 550 rows/month tipping point",
        },
        {
          src: "/images/blog/excel-tms-savings-card.png",
          alt: "Stat card showing Rs 52,500 clerk hours saved per year by moving from 41.7 hrs/mo manual Excel to 12.5 hrs/mo on ZAFTYS $0 Solo TMS with offline NAN-C AI on 4-16 GB / 24-32 GB GPU",
          caption: "Stat card: Rs 52,500/yr recovered at $0 software fee",
        },
      ],
    },
    {
      kind: "bars",
      caption: "Monthly admin hours before & after single-entry TMS + offline AI (50 trips/mo*)",
      source: "*Waterfall: 41.7 - 10.5 single-entry - 8.5 NAN-C AI - 7.2 POD timeline - 3.0 dual ledger = 12.5 hrs/mo.",
      unit: " hrs",
      items: [
        { label: "Manual desk (Excel + WhatsApp + Tally)", value: 41.7 },
        { label: "After single-entry Trip ID", value: 31.2 },
        { label: "After offline NAN-C AI OCR", value: 22.7 },
        { label: "After same-day TranZfort POD timeline", value: 15.5 },
        { label: "After auto dual-ledger balances", value: 12.5 },
      ],
    },
  ],
  "The exact 50-trip breakpoint: stay vs migrate": [
    {
      kind: "table",
      caption: "Excel vs $0 Solo TMS vs Team Plan decision matrix",
      source: "Verify live pricing at /pricing. Zero per-LR or per-vehicle penalties.",
      headers: ["Office signal", "Stay on Excel + free tools", "Migrate to $0 Solo TMS", "Team ($79 Dom / $179 EXIM)"],
      rows: [
        ["Monthly FTL trips", "Under 20 trips", "20-100 trips", "50-500+ trips"],
        ["People editing trip data", "1 person", "1 founder (+1 viewer)", "2-5+ seats (ops, accounts, gate)"],
        ["Open unpaid balances", "Under 20 open rows", "20-120 open rows", "100+ across branches"],
        ["Time finding old POD", "Under 30 seconds", "5-15 min in gallery", "Hours across phones"],
        ["AI / OCR privacy need", "Minimal", "Local NAN-C AI (4-16 GB / 24-32 GB GPU)", "Local + Cloud AI + BYOK/BYOC"],
      ],
    },
  ],
  "Copy-ready CSV / Excel migration templates (4 core sheets)": [
    {
      kind: "callout",
      caption: "Copy-ready CSV headers (skip closed 2023-2025 history)",
      source: "Clean only active masters, in-transit trips, and unpaid open balances as of cutoff date.",
      items: [
        {
          title: "1_Party_Master.csv",
          body: "Standardize duplicate spellings under each party's exact 15-character GSTIN and credit days.",
          tone: "navy",
          copyLabel: "Copy Party Master CSV",
          copyText: `party_code,legal_name,gstin,state_code,billing_address,city,pincode,credit_days,gst_mode,contact_name,mobile,email
PTY-001,"ABC Steels Pvt Ltd","27AABCA1234F1Z5","27","MIDC Hingna Plot B-14","Nagpur","440016",30,"RCM_5","Rajesh Deshmukh","9823000001","accounts@abcsteels.example"`,
        },
        {
          title: "2_Truck_Owner_Master.csv",
          body: "Store verified PAN, bank A/c + IFSC, and FY 2026-27 Section 393 <=10-truck declaration flags.",
          tone: "teal",
          copyLabel: "Copy Owner Master CSV",
          copyText: `owner_code,owner_name,pan,mobile,bank_name,account_no,ifsc,tds_10_truck_decl,decl_fy,default_vehicle_no,body_type,rated_payload_mt
OWN-001,"Ramesh Patil Roadways","ABCDE1234F","9822000002","SBI","000000123456","SBIN0001234","YES","2026-27","MH40CD1234","32FT_MXL",15.0`,
        },
        {
          title: "3_Open_Trips_Cutoff.csv & 4_Opening_Balances_Cutoff.csv",
          body: "Import active in-transit trips and unpaid pre-cutoff Party AR / Owner AP items only.",
          tone: "warm",
          copyLabel: "Copy Open Trips & Balances CSV",
          copyText: `trip_id,lr_no,lr_date,ewb_no,party_code,owner_code,vehicle_no,origin,destination,commodity,net_wt_mt,party_freight_inr,truck_hire_inr,advance_paid_inr,advance_utr,pod_status,trip_status
TRP-2026-12-0104,"LR-4412","2026-12-19","123456789012","PTY-001","OWN-001","MH40CD1234","Nagpur","Pune","HR Coils",34.0,58000,53500,42800,"UTR99887766","PENDING","IN_TRANSIT"

ledger_side,entity_code,ref_invoice_or_thc,ref_date,due_date,total_amount_inr,received_or_paid_inr,open_balance_inr,tds_or_deduction_inr,notes
PARTY_AR,"PTY-001","INV-2026-0891","2026-11-10","2026-12-25",58000,0,58000,0,"POD verified; awaiting Day-45 NEFT"
OWNER_AP,"OWN-001","THC-2026-0744","2026-12-05","2026-12-22",53500,42800,10700,0,"Balance gated on stamped POD"`,
        },
      ],
    },
  ],
  "8-step migration process board & 20-point readiness matrix": [
    {
      kind: "image",
      caption: "48-hour weekend zero-downtime migration flow card",
      source: "Keep Excel read-only for 14 days as a reconciliation safety net.",
      src: "/images/blog/excel-tms-migration-flow.png",
      alt: "Vertical 4-step weekend migration plan: Fri 6 PM freeze Excel backup, Sat AM clean 2 master lists, Sat PM load open balances only, Mon live print LR and sync monthly to Tally",
    },
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point migration readiness audit matrix (score 1-5 each)",
      source: "80-100: clean migration. 55-79: dedupe GSTIN/PAN first. Below 55: fix dirty opening balances.",
      headers: ["#", "Migration control", "Pillar", "Score (1-5)"],
      rows: [
        ["1", "Read-only cutoff backup saved in 2 locations", "Backup & Scope", "___ / 5"],
        ["2", "Scope limited to masters + active trips + open balances", "Backup & Scope", "___ / 5"],
        ["3", "Duplicate party names merged under exact 15-char GSTIN", "Data Hygiene", "___ / 5"],
        ["4", "Every owner has verified PAN, mobile & Bank A/c + IFSC", "Data Hygiene", "___ / 5"],
        ["5", "FY 2026-27 Sec 393 <=10-truck TDS flag updated", "Data Hygiene", "___ / 5"],
        ["6", "GST mode (RCM 5% / Fwd 5% / Fwd 18%) tagged", "Data Hygiene", "___ / 5"],
        ["7", "One Master Trip ID rule adopted (TRP-YYYY-MM-XXXX)", "Ledger Design", "___ / 5"],
        ["8", "Party AR strictly separated from Owner AP", "Ledger Design", "___ / 5"],
        ["9", "Old misc-cash discrepancies settled pre-cutoff", "Ledger Design", "___ / 5"],
        ["10", "72-month CGST Sec 36 archive folder ready", "Ledger Design", "___ / 5"],
        ["11", "LR / Bilty PDF test-printed on A4 or 80mm thermal", "Desk Testing", "___ / 5"],
        ["12", "Sample THC & advance voucher verified", "Desk Testing", "___ / 5"],
        ["13", "e-Way Bill Part B cross-check tested", "Desk Testing", "___ / 5"],
        ["14", "Offline NAN-C AI tested on 1 indent + 1 Bilty photo", "Desk Testing", "___ / 5"],
        ["15", "One-Push Overflow from ZAFTYS TMS to 0%-commission TranZfort", "Desk Testing", "___ / 5"],
        ["16", "Clerk stopped editing old daily Excel after Monday", "Go-Live", "___ / 5"],
        ["17", "Same-day photo POD upload rule active", "Go-Live", "___ / 5"],
        ["18", "Day-14 AR/AP matched cleanly against Tally", "Go-Live", "___ / 5"],
        ["19", "Monthly export date locked with CA", "Go-Live", "___ / 5"],
        ["20", "Weekly review of hours saved & >30d receivables", "Go-Live", "___ / 5"],
      ],
    },
  ],
};
