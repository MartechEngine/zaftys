/** Deep-research exhibits: Freight broker vs forwarder vs 3PL vs NVOCC vs CHA.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const rolesGuideKpis: readonly BlogKpi[] = [
  {
    value: "7 distinct roles",
    label: "Stop treating as synonyms",
    detail:
      "Only asset-owning fleets and VOCCs physically move freight. Brokers, forwarders, NVOCCs, 4PLs, and CHAs arrange, consolidate, clear, or orchestrate.",
  },
  {
    value: "+20.2% markup*",
    label: "3-layer unlabeled chain",
    detail:
      "*Passing a Rs 50,000 truck through 8% -> 6% -> 5% brokers inflates cost to Rs 60,102 (Rs 24.24L/yr leaked across 20 trips/month).",
  },
  {
    value: "Rs 0 vs 10x",
    label: "Bailee liability reality",
    detail:
      "Pure brokers and CHAs hold Rs 0 cargo-custody liability. Indian Common Carriers default to 10x freight under Rule 12(1) unless declared.",
  },
  {
    value: "$50k / $75k / $150k",
    label: "US statutory surety bonds",
    detail:
      "FMC Ocean Forwarder ($50k), FMCSA Surface Broker & US NVOCC ($75k), and Foreign-based registered NVOCC ($150k).",
  },
  {
    value: "CBLR & MTO",
    label: "Specialized Indian licences",
    detail:
      "Customs Brokers (CHA) hold Sec 146 / CBLR 2018 licences; Multimodal Operators (MTO) register with DG Shipping.",
  },
  {
    value: "OWN vs NETWORK",
    label: "Zero black-box blending",
    detail:
      "On ZAFTYS, owned fleet, contracted brokerage, and TranZfort 0% open network stay explicitly tagged on every dispatch.",
  },
] as const;

export const rolesGuideTakeaways = [
  "Follow the signature on the transport document: whoever signs the LR, HBL, HAWB, MTD, or MBL owns the legal custody chain.",
  "Never assume a '3PL' owns the truck: require every dispatch to explicitly tag OWNED vs NETWORK vs BROKERED.",
  "A Customs Broker (CHA) under CBLR 2018 files Bills of Entry and Shipping Bills on ICEGATE - they are not a cargo carrier or insurer.",
  "An NVOCC behaves like a shipping line without ships and issues HBLs, so cap destination local THC/DO charges in writing before sailing.",
  "Eliminating two hidden brokerage hops saves Rs 10,102/trip (Rs 24.24L/year on 20 trips/mo) on a Rs 50,000 domestic corridor.",
] as const;

export const rolesGuideReferences = [
  "[India Code](https://www.indiacode.nic.in) and [DG Shipping India](https://dgshipping.gov.in) - Carriage by Road Act 2007, MTO Act 1993, and Carriage of Goods by Sea Act 2025.",
  "[CBIC](https://www.cbic.gov.in) and [ICEGATE](https://www.icegate.gov.in) - Customs Act 1962 Section 146 and CBLR 2018.",
  "[US FMCSA](https://www.fmcsa.dot.gov) (49 CFR 371) · [US FMC](https://www.fmc.gov) (46 CFR 515) · [US CBP](https://www.cbp.gov) (19 CFR 111).",
  "[IMF SDR Valuation](https://www.imf.org) - live SDR conversion for statutory cargo liability limits.",
  "Related ZAFTYS guides: [Bill of Lading vs Sea Waybill vs Telex](/blog/bill-of-lading-vs-sea-waybill-telex-release-hawb-mawb) · [Transit Damage & Shortage Claims](/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide) · [5 Hidden Cost Leaks](/blog/5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide).",
] as const;

export const rolesGuideExhibits: Record<string, readonly BlogExhibit[]> = {
  "The master 7-role matrix (India + global)": [
    {
      kind: "table",
      caption: "Seven logistics roles compared by ownership, licence, document, and liability",
      source: "Verify active licences on ICEGATE, DG Shipping, FMCSA, or FMC portals prior to vendor onboarding.",
      headers: ["Role", "Owns assets?", "Doc issued", "Primary regime", "Cargo liability"],
      rows: [
        ["1. Freight broker (dalal)", "No", "Booking slip (no LR)", "India Hdg 9967 / FMCSA $75k", "Rs 0 bailee (agent)"],
        ["2. Common Carrier / GTA", "Sometimes", "LR / Consignment Note", "Carriage by Road 2007 (Form 1)", "Sec 10/17 (10x freight cap)"],
        ["3. Freight forwarder", "Usually no", "Booking / HAWB / HBL", "MTO 1993 / FMC OFF $50k", "Agent low; HBL carrier-like"],
        ["4. NVOCC", "Boxes sometimes", "House B/L (HBL)", "FMC $75k/$150k / India SCMTR", "Carrier liability per HBL"],
        ["5. 3PL / 4PL provider", "3PL partial; 4PL no", "MSA + LR/WMS SLAs", "Contract + carrier regs", "Defined by MSA & role"],
        ["6. CHA / Customs Broker", "No", "BoE / Shipping Bill", "CBLR 2018 / CBP 19 CFR 111", "Filing only (Rs 0 transit)"],
        ["7. VOCC (shipping line)", "Yes - vessels", "Master B/L (MBL) / SWB", "COGSA 2025 / Hague-Visby", "Maritime convention caps"],
      ],
    },
  ],
  "Where Rs 100 of an EXIM door-to-door move goes": [
    {
      kind: "donut",
      caption: "Anatomy of a Rs 4,00,000 door-to-door 40ft FCL move (ex-duty, illustrative*)",
      source: "*Illustrative EXIM cost breakdown. Denominator = Rs 4,00,000; slices sum strictly to 100%.",
      slices: [
        { label: "Ocean line haulage - VOCC (52%)", value: 52, color: "#0A1420" },
        { label: "Origin + dest. inland trucking (18%)", value: 18, color: "#F07818" },
        { label: "Port, THC, CFS & terminal (14%)", value: 14, color: "#172331" },
        { label: "Forwarder / NVOCC / broker (10%)", value: 10, color: "#D96610" },
        { label: "CHA / customs clearance (6%)", value: 6, color: "#64748B" },
      ],
    },
    {
      kind: "bars",
      caption: "US federal statutory surety bond minimums (USD)",
      source: "Reference CFR bond floors on fmc.gov and fmcsa.dot.gov. Foreign NVOCCs face double the US-based floor.",
      unit: " USD",
      items: [
        { label: "FMC Ocean Freight Forwarder (OFF)", value: 50000 },
        { label: "FMCSA Surface Broker (BMC-84/85)", value: 75000 },
        { label: "FMC US-Based Licensed NVOCC", value: 75000 },
        { label: "FMC Foreign-Based NVOCC (e.g. IN->US)", value: 150000 },
      ],
    },
  ],
  "Double-brokering markup & liability gap math": [
    {
      kind: "imageGrid",
      caption: "3-layer compound markup and US surety bond comparison cards",
      source: "*Illustrative 8% -> 6% -> 5% domestic chain on Rs 50,000 truck floor.",
      columns: 2,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/roles-markup-chain.png",
          alt: "Formula card showing Rs 50,000 times 1.08 times 1.06 times 1.05 equals Rs 60,102 (+20.2% markup), leaking Rs 24.24 lakh per year across 20 trips/month",
          caption: "Formula card: compounding 3-layer broker chain (+20.2%)",
        },
        {
          src: "/images/blog/roles-bond-comparison.png",
          alt: "Stat card showing US surety bond floors: FMC OFF $50,000, FMCSA broker $75,000, US NVOCC $75,000, foreign NVOCC $150,000, contrasted with Rs 0 pure Indian broker custody",
          caption: "Stat card: US federal surety bond floors (USD)",
        },
      ],
    },
    {
      kind: "stacked",
      caption: "Unlabeled 3-layer chain vs direct truck-owner floor (Rs 60,102 total*)",
      source: "*Illustrative domestic load. Direct 0% match = Rs 50,000; 1 transparent 8% layer = Rs 54,000.",
      items: [
        { label: "Direct truck-owner floor", value: 50000, color: "#F07818" },
        { label: "Layer 1: Account 3PL (8%)", value: 4000, color: "#0A1420" },
        { label: "Layer 2: Regional sub-broker (6%)", value: 3240, color: "#172331" },
        { label: "Layer 3: Mandi dalal (5%)", value: 2862, color: "#D96610" },
      ],
    },
  ],
  "8-step vendor audit process board & 20-point transparency matrix": [
    {
      kind: "image",
      caption: "60-second vendor role & quote audit flow card",
      source: "Verify licence, document signature, and OWN vs NETWORK tag before booking.",
      src: "/images/blog/roles-60sec-audit-flow.png",
      alt: "Vertical 4-step flow: Step 01 separate quote lines, Step 02 verify Form 1 / MTO / CBLR / FMCSA / FMC licence, Step 03 follow who signs LR / HBL / MTD / MBL, Step 04 tag OWN vs NETWORK per dispatch",
    },
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point vendor role & transparency audit matrix (score 1-5 each)",
      source: "80-100: transparent roster. 55-79: cap HBL fees & verify portals. Below 55: high markup & claim risk.",
      headers: ["#", "Transparency / licensing control", "Pillar", "Score (1-5)"],
      rows: [
        ["1", "Exact legal role identified (Broker/GTA/FF/NVOCC/3PL/CHA)", "Role Clarity", "___ / 5"],
        ["2", "Owned vs attached vs brokered % stated in writing", "Role Clarity", "___ / 5"],
        ["3", "Every dispatch tagged OWN vs NETWORK (never blended)", "Role Clarity", "___ / 5"],
        ["4", "LR issuer holds active Carriage by Road Form 1/3", "Licensing", "___ / 5"],
        ["5", "Indian customs filer holds active CBLR 2018 licence", "Licensing", "___ / 5"],
        ["6", "Multimodal operator registered under MTO Act 1993", "Licensing", "___ / 5"],
        ["7", "US surface broker active on FMCSA ($75k bond)", "Licensing", "___ / 5"],
        ["8", "US NVOCC/OFF active on FMC ($50k-$150k bond)", "Licensing", "___ / 5"],
        ["9", "MSA includes explicit no double-brokering clause", "Risk & Claims", "___ / 5"],
        ["10", "Named entity signing LR/HBL/MBL verified pre-booking", "Risk & Claims", "___ / 5"],
        ["11", "All-risk cargo insurance above 10x / 2 SDR caps", "Risk & Claims", "___ / 5"],
        ["12", "180-day Carriage by Road Sec 16 notice SLA active", "Risk & Claims", "___ / 5"],
        ["13", "Quotes split freight, THC, DO, CHA & duty", "Pricing", "___ / 5"],
        ["14", "Customs TR-6 duty paid directly to government", "Pricing", "___ / 5"],
        ["15", "Dest. NVOCC/HBL local fees & free days capped", "Pricing", "___ / 5"],
        ["16", "Surge overflow routed transparently (0% TranZfort)", "Pricing", "___ / 5"],
        ["17", "Physical RC + DL verified on Parivahan pre-load", "Execution", "___ / 5"],
        ["18", "Ocean milestones tracked via DCSA 3.0 / BYOC", "Execution", "___ / 5"],
        ["19", "No blended invoices hiding 18% fee inside 5% GTA", "Execution", "___ / 5"],
        ["20", "All licences, MSAs, LRs & BoEs archived 72+ months", "Execution", "___ / 5"],
      ],
    },
  ],
};
