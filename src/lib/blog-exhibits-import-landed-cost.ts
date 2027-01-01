/** Deep-research exhibits: Import landed cost calculator formula (India BCD, SWS, IGST + global FOB).
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const landedCostKpis: readonly BlogKpi[] = [
  {
    value: "30.98% (not 29%)",
    label: "Effective cash duty on AV",
    detail:
      "At 10% BCD + 10% SWS on BCD (1% AV) + 18% IGST, compounding (1.11 x 1.18 - 1) adds +1.98% extra cash outlay over flat addition.",
  },
  {
    value: "Rs 0 landing fee",
    label: "No notional 1% since 2017",
    detail:
      "Rule 10(2) CVR 2007 amended effective 26 Sept 2017 (Notif. 91/2017-Customs (N.T.)). Only actual separately paid unloading charges are added.",
  },
  {
    value: "20% FOB air cap",
    label: "Rule 10(2) proviso",
    detail:
      "High-cost air freight added to Assessable Value is capped at 20% of FOB (unascertainable ocean = 20% FOB; unascertainable insurance = 1.125% FOB).",
  },
  {
    value: "Rs 3,101 vs Rs 3,645*",
    label: "Inventory cost vs cash out/unit",
    detail:
      "*Worked 20ft FCL (1,000 units @ $30 FOB, Rs 85/USD CBIC): true Ind AS 2 cost is +21.62% vs FOB; Day-1 cash outflow incl. IGST is +42.93%.",
  },
  {
    value: "ITC separation",
    label: "Ind AS 2 accounting split",
    detail:
      "BCD + SWS (+ AIDC/ADD) enter permanent unit inventory cost. Eligible IGST is normally claimable as Input Tax Credit (ITC).",
  },
  {
    value: "Rs 0 tools",
    label: "No-login EXIM calculators",
    detail:
      "Check CBM/DIM weight, container pallet fit, and landed cost LCL/FCL free in your browser on zaftys.com.",
  },
] as const;

export const landedCostTakeaways = [
  "Always compute both Day-1 Cash Outflow and True Ind AS 2 Inventory Cost: putting recoverable 18% IGST into unit cost overstates product pricing, while ignoring it causes a Rs 5.43L cash shortfall on one 20ft FCL.",
  "Remove the stale 1% notional landing charge from old spreadsheets: India abolished it effective 26 September 2017.",
  "Use the fortnightly CBIC-notified Customs Exchange Rate (not Google or bank TT spot rates) to match ICEGATE Bill of Entry assessments.",
  "Under Section 110 of the Finance Act, 2018, Social Welfare Surcharge (10%) applies to BCD - never to Assessable Value.",
  "Check 8-digit HSN add-ons (AIDC, ADD, safeguard duties, BIS, WPC, FSSAI) before signing POs so hidden compliance holds never wipe out sourcing savings.",
] as const;

export const landedCostReferences = [
  "[CBIC](https://www.cbic.gov.in) and [CBIC Tax Information](https://taxinformation.cbic.gov.in) - Customs Act 1962 (Sec 14), Customs Tariff Act 1975 (Sec 3(7)), CVR 2007 Rule 10(2) (Notif. 91/2017-Customs (N.T.)), Finance Act 2018 (Sec 110 SWS).",
  "[ICEGATE](https://www.icegate.gov.in) and [India Code](https://www.indiacode.nic.in) - Bill of Entry assessments, fortnightly exchange rates, and statutory texts.",
  "[DGFT ITC(HS) Policy](https://www.dgft.gov.in) and [MCA (Ind AS 2)](https://www.mca.gov.in) - import policy conditions and inventory capitalization rules.",
  "[USITC HTS](https://hts.usitc.gov) · [US CBP](https://www.cbp.gov) · [WCO HS](https://www.wcoomd.org) · [ICC Incoterms 2020](https://iccwbo.org).",
  "Related ZAFTYS guides: [5 Hidden Cost Leaks in Heavy Industrial Freight](/blog/5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide) · [Rail Rakes vs Road FTL (DFC)](/blog/rail-rakes-vs-road-ftl-india-dedicated-freight-corridor) · [Transit Damage & Shortage Claims](/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide).",
] as const;

export const landedCostExhibits: Record<string, readonly BlogExhibit[]> = {
  "Two numbers every CFO must keep separate": [
    {
      kind: "table",
      caption: "Day-1 cash outflow vs true Ind AS 2 inventory cost",
      source: "Exception: if unregistered, buying exempt-supply inputs, or Sec 17(5) blocked credit, IGST rolls into unit cost.",
      headers: ["Metric", "What it includes", "Accounting treatment", "Who uses it"],
      rows: [
        [
          "1. Day-1 cash outflow",
          "FOB + freight + ins + BCD + SWS (+ AIDC/ADD) + IGST + port/CFS/CHA + truck",
          "Bank funds needed before cargo reaches warehouse",
          "Treasury / CFO (OD limits)",
        ],
        [
          "2. True inventory / P&L cost",
          "Same as above, excluding ITC-recoverable IGST & GST on local services",
          "Capitalized under Ind AS 2 into unit inventory cost",
          "Pricing / procurement / sales",
        ],
      ],
    },
  ],
  "Step-by-step Indian customs valuation (CVR 2007)": [
    {
      kind: "table",
      caption: "Indian import duty cascade order",
      source: "Always verify exact 8-digit HSN tariff, AIDC/ADD notifications, and SWS exemptions on CBIC.",
      headers: ["Step", "Duty / tax head", "Legal basis", "Base used", "Recoverable ITC?"],
      rows: [
        ["1", "Basic Customs Duty (BCD)", "Customs Tariff Act, 1975", "Assessable Value (AV)", "No - sunk cost"],
        ["2", "AIDC (notified HSNs)", "Finance Act, 2021+", "Per notification", "No - sunk cost"],
        ["3", "Social Welfare Surcharge (SWS)", "Sec 110, Finance Act, 2018", "BCD (normally 10% of BCD)", "No - sunk cost"],
        ["4", "Anti-Dumping / Safeguard Duty", "Customs Tariff Act, 1975", "Per notification", "No - sunk cost"],
        ["5", "IGST on imports", "Sec 3(7), Customs Tariff Act", "AV + BCD + SWS (+ AIDC/ADD)", "Yes (eligible GST buyers)"],
        ["6", "Compensation Cess (notified)", "GST (Comp. to States) Act", "Same as IGST base", "Limited / verify"],
      ],
    },
  ],
  "Four visual formula boards": [
    {
      kind: "imageGrid",
      caption: "Cascading 30.98% duty proof and per-unit P&L vs cash-out result (illustrative*)",
      source: "*Worked 20ft FCL: $30k FOB, $1.8k ocean, $200 ins, Rs 85/USD CBIC, 10% BCD, 10% SWS, 18% IGST, Rs 82k local.",
      columns: 2,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/landed-cost-duty-cascade.png",
          alt: "Formula card proving (1 + 0.10 + 0.01) times 1.18 minus 1 equals 30.98% effective duty on Rs 27.20L AV: BCD Rs 2,72,000, SWS Rs 27,200, and IGST Rs 5,43,456",
          caption: "Formula card: why 10% + 1% + 18% equals 30.98%",
        },
        {
          src: "/images/blog/landed-cost-unit-result.png",
          alt: "Stat card showing Rs 3,101 true Ind AS 2 inventory cost per unit (+21.6% vs Rs 2,550 FOB) versus Rs 3,644.66 Day-1 cash outflow including recoverable IGST",
          caption: "Stat card: Ind AS 2 unit cost vs Day-1 cash out",
        },
      ],
    },
    {
      kind: "callout",
      caption: "Air freight 20% FOB cap proof (Rule 10(2), CVR 2007)",
      source: "Only the duty calculation base is capped - P&L inventory cost still includes 100% of actual airline freight.",
      items: [
        {
          title: "Worked air scenario (actual freight 28.3% of FOB)",
          body: "FOB Rs 25,50,000 + actual air freight Rs 7,22,500 + insurance Rs 17,000. Cap = 20% of FOB = Rs 5,10,000. Assessable Value = Rs 25,50,000 + Rs 5,10,000 + Rs 17,000 = Rs 30,77,000 (excess Rs 2,12,500 not taxed). If insurance is unascertainable, use 1.125% FOB (Rs 28,687.50).",
          tone: "teal",
        },
      ],
    },
  ],
  "Worked 20ft FCL example: China to JNPT to Pune (1,000 units)": [
    {
      kind: "table",
      caption: "Full FOB-to-door reconciliation ledger (illustrative 20ft FCL, 1,000 units*)",
      source: "*Local THC/CFS/CHA/truck shown ex-GST (normally ITC-recoverable for GST-registered buyers).",
      headers: ["Line item", "Total INR", "Per unit", "% of FOB", "In P&L cost?"],
      rows: [
        ["FOB supplier invoice ($30,000 x Rs 85)", "Rs 25,50,000", "Rs 2,550.00", "100.00%", "Yes"],
        ["Ocean freight ($1,800 x Rs 85)", "Rs 1,53,000", "Rs 153.00", "6.00%", "Yes"],
        ["Marine insurance ($200 x Rs 85)", "Rs 17,000", "Rs 17.00", "0.67%", "Yes"],
        ["CIF / Assessable Value (AV)", "Rs 27,20,000", "Rs 2,720.00", "106.67%", "-"],
        ["BCD (10% of AV)", "Rs 2,72,000", "Rs 272.00", "10.67%", "Yes (sunk)"],
        ["SWS (10% of BCD)", "Rs 27,200", "Rs 27.20", "1.07%", "Yes (sunk)"],
        ["Dest. liner THC + DO + local (ex-GST)", "Rs 28,000", "Rs 28.00", "1.10%", "Yes"],
        ["CFS handling / lift-on / scan", "Rs 18,000", "Rs 18.00", "0.71%", "Yes"],
        ["CHA customs clearance fee (ex-GST)", "Rs 12,000", "Rs 12.00", "0.47%", "Yes"],
        ["Inland 20ft trucking (JNPT to Pune)", "Rs 24,000", "Rs 24.00", "0.94%", "Yes"],
        ["TRUE INVENTORY COST (Ind AS 2)", "Rs 31,01,200", "Rs 3,101.20", "121.62%", "P&L unit cost"],
        ["Add: IGST 18% on Rs 30,19,200 (ITC)", "Rs 5,43,456", "Rs 543.46", "21.31%", "No (ITC asset)"],
        ["TOTAL DAY-1 CASH OUTFLOW", "Rs 36,44,656", "Rs 3,644.66", "142.93%", "Bank cash"],
      ],
    },
    {
      kind: "donut",
      caption: "Inside Rs 100 of true Ind AS 2 inventory landed cost (Rs 31,01,200, illustrative*)",
      source: "*Excludes recoverable IGST. Rupee sum = Rs 25,50,000 + Rs 2,99,200 + Rs 1,70,000 + Rs 82,000 = Rs 31,01,200.",
      slices: [
        { label: "FOB supplier value (Rs 25.50L)", value: 82.23, color: "#0A1420" },
        { label: "BCD + SWS sunk duty (Rs 2.99L)", value: 9.65, color: "#D96610" },
        { label: "Ocean + insurance (Rs 1.70L)", value: 5.48, color: "#172331" },
        { label: "Port, CFS, CHA & road (Rs 0.82L)", value: 2.64, color: "#F07818" },
      ],
    },
    {
      kind: "stacked",
      caption: "Per-unit FOB to Day-1 cash-out buildup (illustrative INR/unit*)",
      source: "*Ind AS 2 inventory cost stops at Rs 3,101.20. Recoverable IGST (+Rs 543.46) brings Day-1 cash to Rs 3,644.66.",
      items: [
        { label: "FOB unit price", value: 2550, color: "#0A1420" },
        { label: "Ocean + insurance", value: 170, color: "#172331" },
        { label: "BCD (10%) + SWS (1%)", value: 299.2, color: "#D96610" },
        { label: "THC + CFS + CHA + road", value: 82, color: "#F07818" },
        { label: "IGST 18% (ITC-recoverable)", value: 543.46, color: "#64748B" },
      ],
    },
  ],
  "Global duty bases compared: India vs United States vs European Union": [
    {
      kind: "table",
      caption: "India vs US vs EU customs valuation and import tax comparison",
      source: "Verify live tariff chapters, trade-remedy lists, and annual MPF min/max caps before shipping.",
      headers: ["Jurisdiction", "Valuation base", "Core duties & taxes", "Key watch-out", "Official portal"],
      rows: [
        ["India", "CIF (no 1% fee since 2017; air 20% cap)", "BCD + SWS + AIDC/ADD + IGST", "Fortnightly CBIC FX & FTA CoO rules", "cbic.gov.in / icegate.gov.in"],
        ["United States", "FOB / transaction value (excl. freight)", "MFN + Sec 301/remedies + MPF (0.3464%) + HMF (0.125% ocean)", "Annual CBP MPF min/max; extra HTS chapters", "hts.usitc.gov / cbp.gov"],
        ["European Union", "CIF (freight + ins to EU border)", "TARIC customs duty + Import VAT", "EORI, 10-digit TARIC & CBAM rules", "wcoomd.org (6-digit HS)"],
      ],
    },
  ],
  "Copy-ready Excel / Google Sheets landed cost formulas": [
    {
      kind: "table",
      caption: "Excel / Google Sheets cells for ocean and air imports (India CVR 2007)",
      source: "Works for both OCEAN and AIR modes; B17 uses actual freight even when air is capped at 20% FOB in B12.",
      headers: ["Cell", "Field label", "Example input / formula"],
      rows: [
        ["B2", "Quantity (units)", "1000"],
        ["B3", "Mode (OCEAN or AIR)", '"OCEAN"'],
        ["B4", "FOB total (FCY)", "30000"],
        ["B5", "Freight total (FCY)", "1800"],
        ["B6", "Insurance (0 if unascertainable)", "200"],
        ["B7", "CBIC exchange rate (INR/FCY)", "85"],
        ["B8", "BCD rate %", "0.10"],
        ["B9", "SWS rate % (of BCD)", "0.10"],
        ["B10", "IGST rate %", "0.18"],
        ["B11", "Local port + CFS + CHA + road (ex-GST)", "82000"],
        ["B12", "Assessable Value (INR)", '=(B4+IF(B3="AIR",MIN(B5,B4*0.20),IF(B5=0,B4*0.20,B5))+IF(B6=0,B4*0.01125,B6))*B7'],
        ["B13", "BCD (INR)", "=ROUND(B12*B8,0)"],
        ["B14", "SWS (INR)", "=ROUND(B13*B9,0)"],
        ["B15", "IGST (INR, ITC-recoverable)", "=ROUND((B12+B13+B14)*B10,0)"],
        ["B16", "Total TR-6 customs challan (INR)", "=B13+B14+B15"],
        ["B17", "True P&L landed cost (INR)", "=(B4+B5+B6)*B7+B13+B14+B11"],
        ["B18", "True unit cost (INR/unit)", "=B17/B2"],
        ["B19", "Day-1 cash outflow (INR/unit)", "=(B17+B15)/B2"],
      ],
    },
  ],
  "Hidden door-to-door costs people leave out": [
    {
      kind: "bars",
      caption: "Unbudgeted cost shocks per delayed 20ft FCL (illustrative INR*)",
      source: "*A single 6-day document hold (Rs 1.07L) exceeds the entire Rs 82,000 baseline local logistics budget.",
      unit: " Rs",
      items: [
        { label: "Port demurrage + CFS storage (6 extra days)", value: 65000 },
        { label: "Container detention (5 extra days post-gate)", value: 42000 },
        { label: "100% RMS physical exam + destuff/restuff", value: 25000 },
        { label: "Bank LC discrepancy + courier / telex rush", value: 12000 },
        { label: "Unquoted local THC / destination surcharge", value: 9000 },
      ],
    },
  ],
  "8-step landed-cost workflow & 20-point importer audit matrix": [
    {
      kind: "image",
      caption: "4-step Indian Customs Valuation (CVR 2007 Rule 10(2)) flow card",
      source: "Zero notional 1% landing charge since 26 Sept 2017.",
      src: "/images/blog/landed-cost-cvr-flow.png",
      alt: "Vertical 4-step CVR 2007 flow: Step 01 FOB plus Rule 10(1) additions, Step 02 freight with 20% FOB air cap, Step 03 actual insurance or 1.125% FOB with zero notional 1% fee, Step 04 convert via fortnightly CBIC exchange rate",
    },
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point import landed cost audit matrix (score 1-5 each)",
      source: "80-100: margin-protected desk. 55-79: separate ITC & lock caps. Below 55: expect 10%-20% cost surprises.",
      headers: ["#", "Control check", "Pillar", "Score (1-5)"],
      rows: [
        ["1", "Exact 8-digit HSN verified on CBIC & DGFT ITC(HS)", "Classification", "___ / 5"],
        ["2", "AIDC, ADD & safeguard duty lists checked pre-PO", "Classification", "___ / 5"],
        ["3", "Non-tariff mandates checked (BIS, WPC, FSSAI, PQ)", "Classification", "___ / 5"],
        ["4", "Incoterm aligned with local fee control", "Valuation", "___ / 5"],
        ["5", "Notional 1% landing charge removed (post-2017 rule)", "Valuation", "___ / 5"],
        ["6", "CBIC fortnightly FX rate used (not Google/bank)", "Valuation", "___ / 5"],
        ["7", "Rule 10(1) royalties/assists reviewed pre-BoE", "Valuation", "___ / 5"],
        ["8", "20% air cap on duty base only; actual in P&L", "Valuation", "___ / 5"],
        ["9", "SWS computed as 10% of BCD (not AV)", "Duty Math", "___ / 5"],
        ["10", "IGST computed on cascaded base (AV+BCD+SWS)", "Duty Math", "___ / 5"],
        ["11", "P&L unit cost separated from Day-1 cash outflow", "Duty Math", "___ / 5"],
        ["12", "Sec 17(5) blocked ITC items flagged to unit cost", "Duty Math", "___ / 5"],
        ["13", "Written cap on dest. THC, DO & CFS fees", "Logistics", "___ / 5"],
        ["14", "Demurrage & detention free-time calendar live", "Logistics", "___ / 5"],
        ["15", "Advance Bill of Entry queued pre-berth on ICEGATE", "Logistics", "___ / 5"],
        ["16", "Release doc set to SWB/Telex/checked OB/L", "Logistics", "___ / 5"],
        ["17", "Inland port trailer booked before Day 4", "Logistics", "___ / 5"],
        ["18", "Actual vs pre-PO landed variance reconciled/SKU", "Post-Audit", "___ / 5"],
        ["19", "FX delta between booking & debit logged", "Post-Audit", "___ / 5"],
        ["20", "Container tracked via DCSA 3.0 / BYOC", "Post-Audit", "___ / 5"],
      ],
    },
  ],
};
