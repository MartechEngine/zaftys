/** Deep-research blog post: Import landed cost calculator formula (India BCD, SWS, IGST + global FOB).
 * Expanded edition with hierarchical H3 subsections, second worked air-import example,
 * Ind AS 2 journal entries, FX sensitivity matrix, US/EU mini-examples, and HSN/FTA guardrails.
 */
import type { BlogFaq, BlogSection } from "@/lib/blog-data";
import { landedCostExhibits } from "@/lib/blog-exhibits-import-landed-cost";

const ex = (heading: string) => landedCostExhibits[heading];

export const landedCostFaqs: readonly BlogFaq[] = [
  {
    question: "Does India still add a 1% landing charge to CIF for import duty calculation?",
    answer:
      "No. Notification No. 91/2017-Customs (N.T.), effective 26 September 2017, amended Rule 10(2) of the Customs Valuation Rules, 2007 to remove the automatic 1% notional landing charge. Only actual ship-unloading handling charges paid separately are added.",
  },
  {
    question: "Why is total Indian import duty 30.98% instead of 29% when BCD is 10% and IGST is 18%?",
    answer:
      "Because taxes cascade: BCD is 10% of AV; SWS is 10% of BCD (= 1% of AV, total 11% = 1.11x); and IGST (18%) is charged on AV + BCD + SWS (1.11 x 1.18 - 1 = 0.3098, or 30.98%).",
  },
  {
    question: "Is IGST paid on imports included in my product's landed cost?",
    answer:
      "For a GST-registered business using imported inputs for taxable outward supplies, IGST paid on the Bill of Entry is normally claimable as Input Tax Credit (ITC) - so it is part of Day-1 Cash Outflow, not permanent Ind AS 2 Inventory / P&L Unit Cost. BCD, SWS, AIDC, and ADD are non-creditable sunk costs.",
  },
  {
    question: "How does Indian Customs value air freight when shipping costs exceed 20% of FOB?",
    answer:
      "Under Rule 10(2) of CVR 2007, air freight added to Assessable Value is capped at 20% of FOB. For unit inventory costing, however, you still record 100% of the actual air freight paid.",
  },
  {
    question: "Which exchange rate does Indian Customs use to convert USD/EUR invoices into INR?",
    answer:
      "Indian Customs uses the fortnightly CBIC-notified Customs Exchange Rate issued under Section 14 of the Customs Act, 1962 - not the live Google, XE, or bank TT spot rate.",
  },
  {
    question: "What if marine insurance is not stated on my supplier invoice?",
    answer:
      "Under Rule 10(2) of the Customs Valuation Rules, 2007, where actual transit insurance is unascertainable, Indian Customs adds a notional 1.125% of FOB value into Assessable Value.",
  },
  {
    question: "What is the biggest difference between India and US import customs valuation?",
    answer:
      "India and the EU assess customs duty on CIF value (including international freight and insurance). The United States generally assesses duty on FOB / Transaction Value (excluding ocean/air freight and insurance), plus applicable MPF (0.3464% ad valorem, subject to annual CBP min/max), ocean-only HMF (0.125%), and additional HTS trade-remedy tariffs.",
  },
  {
    question: "How can I check CBM, container fit, and inland Indian port-to-plant trucking costs fast?",
    answer:
      "Use the free no-login browser calculators (CBM / DIM Weight, Landed Cost LCL/FCL, 32ft Load Calculator, Axle & GVW Calculator, LR / Bilty PDF Maker) at zaftys.com, and post JNPT / Mundra port-to-plant truck legs at 0% commission on TranZfort.",
  },
] as const;

export const landedCostSections: readonly BlogSection[] = [
  {
    heading: "Two numbers every CFO must keep separate",
    paragraphs: [
      "Most importers evaluate an overseas vendor by taking the FOB quote ($25.50/unit) and adding 'maybe 29% duty'. Weeks later at the port, accounts writes a cheque 42.9% above FOB. Two spreadsheet bugs explain the entire miss: duty compounds rather than adding flat (10% BCD + 10% SWS on BCD + 18% IGST = 30.98% of AV, not 29%), and outdated templates still add the abolished 1% notional landing charge removed in September 2017.",
      "A reliable landed cost calculator never prints a single number. Treasury needs Day-1 Cash Outflow (including ITC-recoverable IGST) to fund the bank account before cargo clears, while Pricing and Sales need True Ind AS 2 Inventory Cost (excluding recoverable IGST) to set profitable selling margins.",
    ],
    exhibits: ex("Two numbers every CFO must keep separate"),
    subsections: [
      {
        heading: "Ind AS 2 accounting treatment in plain English",
        paragraphs: [
          "On the worked 20ft FCL container below (Rs 36,44,656 total Day-1 cash out), your accountant posts two distinct balance-sheet assets upon Bill of Entry clearance: (1) Inventory (Ind AS 2) = Rs 31,01,200 (FOB + ocean + insurance + BCD + SWS + local port/CFS/CHA/road), and (2) IGST Input Tax Credit Receivable = Rs 5,43,456. Dumping the full Rs 36.45L into unit cost inflates COGS by 17.5% and can make sales walk away from profitable deals.",
        ],
      },
    ],
  },
  {
    heading: "Step-by-step Indian customs valuation (CVR 2007)",
    paragraphs: [
      "Under Section 14 of the Customs Act, 1962 and Rule 10(2) of the Customs Valuation Rules, 2007, Assessable Value (AV) starts with transaction value (FOB/Ex-Works + origin inland to port), adds eligible Rule 10(1) additions (selling commission, royalties, free assists - note buying commission is excluded), adds actual freight (capped at 20% FOB for air, or 20% FOB if ocean freight is unascertainable) and actual insurance (or 1.125% FOB if unascertainable), and converts to INR using the fortnightly CBIC-notified Customs Exchange Rate.",
      "Do not add a flat 1% notional landing charge - Notification No. 91/2017-Customs (N.T.) abolished it effective 26 September 2017. Only actual ship-unloading handling charges paid separately are added.",
    ],
    exhibits: ex("Step-by-step Indian customs valuation (CVR 2007)"),
    subsections: [
      {
        heading: "Rule 10(1) hidden additions & FTA Country-of-Origin traps",
        paragraphs: [
          "Two compliance items regularly trigger post-clearance audit demands on Indian importers: undeclared moulds/tooling or design fees supplied free to the overseas factory (Rule 10(1) assists), and claiming preferential Free Trade Agreement (FTA) BCD rates without verifying valid CAROTAR 2020 Country of Origin documentation.",
        ],
        bullets: [
          "Buying commission paid to your own sourcing agent is EXCLUDED from Assessable Value; selling commission paid on behalf of the supplier is INCLUDED.",
          "Under CAROTAR 2020, keep supplier manufacturing process proof ready for at least 5 years when claiming ASEAN/Japan/Korea FTA duty reductions.",
          "Verify non-tariff mandates (BIS compulsory registration, WPC wireless, FSSAI, PQ, CDSCO) before paying supplier advance - a missing licence triggers demurrage that dwarfs duty savings.",
        ],
      },
    ],
  },
  {
    heading: "Four visual formula boards",
    paragraphs: [
      "Every formula below is verified against Section 14, Rule 10(2) CVR 2007, Section 110 Finance Act 2018, and Section 3(7) Customs Tariff Act 1975 using our illustrative 20ft FCL workshop ($30,000 FOB, $1,800 ocean, $200 insurance, Rs 85.00/USD CBIC rate, 10% BCD, 10% SWS, 18% IGST, Rs 82,000 local ex-GST charges).",
      "Check AV = ($30,000 + $1,800 + $200) x Rs 85 = Rs 27,20,000. Total TR-6 Customs Challan = Rs 2,72,000 BCD + Rs 27,200 SWS + Rs 5,43,456 IGST = Rs 8,42,656 (exact 30.98% of AV).",
    ],
    exhibits: ex("Four visual formula boards"),
  },
  {
    heading: "Worked 20ft FCL example: China to JNPT to Pune (1,000 units)",
    paragraphs: [
      "Follow every rupee of our illustrative 20ft FCL shipment carrying 1,000 industrial units from factory FOB through JNPT clearance to Pune Chakan. Notice how true Ind AS 2 inventory cost lands at Rs 3,101.20/unit (+21.62% above FOB), while Day-1 cash outflow including ITC-recoverable IGST hits Rs 3,644.66/unit (+42.93% above FOB).",
    ],
    exhibits: ex("Worked 20ft FCL example: China to JNPT to Pune (1,000 units)"),
    subsections: [
      {
        heading: "Exchange-rate sensitivity check on the same 20ft container",
        paragraphs: [
          "Even a Rs 2.00/USD shift in the fortnightly CBIC exchange rate swings your total Day-1 cash outflow by over Rs 80,000 on a single $32,000 CIF container:",
        ],
        exhibits: [
          {
            kind: "table",
            caption: "CBIC exchange rate impact on $30,000 FOB + $2,000 freight/ins (illustrative*)",
            source: "*Assumes 10% BCD, 10% SWS, 18% IGST, and Rs 82,000 fixed local port/CHA/truck costs.",
            headers: ["CBIC rate", "Assessable value", "TR-6 duty (30.98%)", "Day-1 cash out"],
            rows: [
              ["Rs 83.00 / USD", "Rs 26,56,000", "Rs 8,22,829", "Rs 35,60,829"],
              ["Rs 85.00 / USD", "Rs 27,20,000", "Rs 8,42,656", "Rs 36,44,656"],
              ["Rs 87.00 / USD", "Rs 27,84,000", "Rs 8,62,483", "Rs 37,28,483"],
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "Why air freight duty doesn't match your airline invoice",
    paragraphs: [
      "New air importers often worry when their ICEGATE Bill of Entry Assessable Value appears lower than their actual supplier invoice plus airline freight bill. That is Rule 10(2) of CVR 2007 working in your favour: whenever actual air freight exceeds 20% of FOB, Customs caps the freight added into AV at 20% of FOB.",
      "Keep one critical accounting rule in mind: only the customs duty calculation base uses the 20% cap. Your true P&L inventory cost still includes 100% of the actual airline bill you paid.",
    ],
    subsections: [
      {
        heading: "Side-by-side worked air import: customs AV vs real P&L cost",
        paragraphs: [
          "Suppose you rush $30,000 FOB spares (Rs 25,50,000 @ Rs 85) by air freight costing Rs 7,22,500 (28.3% of FOB) with Rs 17,000 insurance. Customs caps freight in AV at 20% of FOB = Rs 5,10,000, setting AV = Rs 30,77,000. On 10% BCD + 10% SWS + 18% IGST, your TR-6 challan is Rs 9,53,255 (saving Rs 65,833 in duty cash versus taxing actual freight). Yet your P&L inventory cost must still record the full Rs 7,22,500 airline bill - otherwise your gross margin looks Rs 2,12,500 richer on paper than in your bank account.",
        ],
      },
    ],
  },
  {
    heading: "Global duty bases compared: India vs United States vs European Union",
    paragraphs: [
      "When comparing landed costs across destination markets, remember that customs valuation bases differ fundamentally. India and the EU assess duties on CIF (including international freight and insurance), whereas the United States generally uses FOB / Transaction Value (excluding ocean/air freight and insurance) while layering MPF, ocean-only HMF, and applicable HTS trade-remedy tariffs.",
    ],
    exhibits: ex("Global duty bases compared: India vs United States vs European Union"),
    subsections: [
      {
        heading: "Worked US mini-example ($30,000 FOB ocean shipment)",
        paragraphs: [
          "On a $30,000 FOB ocean shipment entering a US port at an illustrative 3.0% MFN duty rate: Customs assesses duty on $30,000 FOB (not $32,000 CIF) = $900 duty + MPF (0.3464% = $103.92, check annual CBP min/max cap) + ocean HMF (0.125% = $37.50) = $1,041.42 before any additional trade-remedy tariffs (such as Section 301). Notice how freight fluctuations do not change US MFN duty - unlike India and the EU.",
        ],
      },
    ],
  },
  {
    heading: "Copy-ready Excel / Google Sheets landed cost formulas",
    paragraphs: [
      "Paste these exact cells into Sheet 1 of your procurement model. The formulas switch automatically between OCEAN and AIR valuation caps in cell B12 while keeping 100% of actual freight inside True P&L Landed Cost (B17).",
      "Tip: duplicate the sheet into two tabs - one for LCL and one for 20ft/40ft FCL - and enter actual destination CFS/THC caps from your forwarder's quote so you can spot the exact CBM break-even before booking. Compare live numbers in our free [Landed Cost LCL/FCL Calculator](/free-tools/landed-cost-lcl-fcl-calculator), [CBM & DIM Weight Calculator](/free-tools/cbm-dim-weight-calculator), and [Container & Pallet Load Calculator](/free-tools/container-pallet-load-calculator), and review our [LCL vs FCL break-even guide](/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide).",
    ],
    exhibits: ex("Copy-ready Excel / Google Sheets landed cost formulas"),
  },
  {
    heading: "Hidden door-to-door costs people leave out",
    paragraphs: [
      "Even a perfectly calibrated duty sheet fails if a document hold stalls the container past free time. A single 6-day delay generating Rs 65,000 demurrage/CFS storage plus Rs 42,000 container detention (Rs 1.07 lakh total) exceeds the entire Rs 82,000 baseline port-to-door budget - adding Rs 107/unit overnight.",
      "Build a standard 2%-5% logistics contingency reserve when quoting fixed annual INR prices to domestic customers, and monitor free-time Day 1 through Day 5 religiously before the vessel berths.",
    ],
    exhibits: ex("Hidden door-to-door costs people leave out"),
  },
  {
    heading: "8-step landed-cost workflow & 20-point importer audit matrix",
    paragraphs: [
      "Run this pre-PO to reconciliation workflow on every new SKU and audit your import team against the 20-point scorecard below. Pair with free no-login browser tools - [Commercial Invoice Generator](/free-tools/commercial-invoice-generator), [LR / Bilty PDF Maker](/free-tools/lr-bilty-generator) for inland port legs on [JNPT / Nhava Sheva](/logistics/corridors/jnpt-nhava-sheva-container) and [Mundra Port EXIM](/logistics/corridors/mundra-port-exim), and [TranZfort](/network/tranzfort) for 0% commission drayage. Track containers inside [ZAFTYS International EXIM AI TMS](/exim-tms) ($0 Solo or $179/mo Team - see [pricing](/pricing)) with offline [NAN-C AI](/nan-c) on 4-16 GB / 24-32 GB GPU. Next read: [Bill of Lading vs Sea Waybill vs Telex Release](/blog/bill-of-lading-vs-sea-waybill-telex-release-hawb-mawb).",
    ],
    exhibits: ex("8-step landed-cost workflow & 20-point importer audit matrix"),
  },
];
