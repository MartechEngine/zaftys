/** Deep-research blog post: Freight broker vs forwarder vs 3PL vs NVOCC vs CHA.
 * Expanded handbook edition with nested H3 subsections, composite claim scenarios,
 * RFP questionnaire template, double-brokering detection checks, and exact live internal links.
 */
import type { BlogFaq, BlogSection } from "@/lib/blog-data";
import { rolesGuideExhibits } from "@/lib/blog-exhibits-roles-guide";

const ex = (heading: string) => rolesGuideExhibits[heading];

export const rolesGuideFaqs: readonly BlogFaq[] = [
  {
    question: "What is the main difference between a freight broker and a freight forwarder?",
    answer:
      "A freight broker typically arranges domestic road transport (connecting shipper and motor carrier) without taking physical custody of goods or owning trucks. A freight forwarder manages international or multimodal shipments (ocean, air, rail, customs coordination, consolidation, and documentation) and may issue House transport documents (HBL/HAWB).",
  },
  {
    question: "What is the difference between an NVOCC and a freight forwarder in India?",
    answer:
      "An NVOCC acts like an ocean carrier without owning ships: it leases or operates containers, purchases wholesale vessel slots from VOCCs, and issues its own House Bill of Lading (HBL). A traditional freight forwarder may act purely as an agent booking directly on the shipping line's MBL without controlling its own container fleet or tariff.",
  },
  {
    question: "Is a CHA (Customs Broker) the same as a freight forwarder?",
    answer:
      "No. In India, a Customs Broker (formerly CHA, licensed under CBLR 2018 / Section 146 Customs Act) is legally authorized to file Bills of Entry and Shipping Bills with Indian Customs on ICEGATE. Many logistics firms hold both capabilities or subcontract a licensed Customs Broker, so always verify which entity holds the licence.",
  },
  {
    question: "Who is legally liable if my cargo is damaged inside a brokered truck in India?",
    answer:
      "If the broker did not issue an LR (pure commission agent), they hold no Common Carrier bailment liability - your claim runs against the carrier who issued the LR. If the broker issued an LR under its own name, it is a Common Carrier under the Carriage by Road Act, 2007, subject to Rule 12(1) (10x freight default cap unless higher value declared).",
  },
  {
    question: "What are the US surety bond minimums for brokers, forwarders, and NVOCCs?",
    answer:
      "Under US federal rules: FMCSA surface freight brokers require a $75,000 BMC-84/85 bond; FMC Ocean Freight Forwarders (OFF) require $50,000; US-based NVOCCs require $75,000; and foreign-based registered NVOCCs require $150,000.",
  },
  {
    question: "Why do I need an MTO registration in India?",
    answer:
      "If a logistics operator issues a single Multimodal Transport Document (MTD) covering two or more transport modes (such as road + ocean or rail + ocean) with international leg accountability, registration with the Directorate General of Shipping under the Multimodal Transportation of Goods Act, 1993 is required.",
  },
  {
    question: "Can a single Indian logistics company hold GTA, MTO, and Customs Broker roles simultaneously?",
    answer:
      "Yes, larger integrated logistics companies hold separate statutory registrations for each activity (Form 1 for Common Carrier/GTA, DG Shipping registration for MTO, and CBLR 2018 licence for Customs Broker). Always verify which exact legal entity name holds each licence before awarding an annual contract.",
  },
  {
    question: "How can I tell immediately whether a 3PL is double-brokering my domestic load?",
    answer:
      "Check three items on every dispatch: (1) does the RC owner name match the carrier's owned fleet or disclosed attached partner? (2) is the LR issuer identical to the vendor you contracted? (3) is the truck advance UTR transparent, with OWN vs NETWORK labeled on the TMS dispatch card?",
  },
] as const;

export const rolesGuideSections: readonly BlogSection[] = [
  {
    heading: "The master 7-role matrix (India + global)",
    paragraphs: [
      "Ask ten shippers who is carrying their container from Pune to Chicago, and eight will say 'our forwarder' - without knowing whether that vendor owns a truck, owns a ship, holds a customs licence, or merely holds a WhatsApp phonebook.",
      "Composite procurement mistake (details changed): an engineering exporter hired an unverified 'all-in 3PL' to move precision valves from Chakan to JNPT and onward to Houston. When a valve crate arrived water-damaged at destination, the exporter demanded compensation from the vendor who emailed the quote - only to learn that vendor subcontracted the domestic truck to a mandi dalal, booked ocean space via a foreign NVOCC's HBL, and hired a third-party CHA solely for Shipping Bill filing. Each party pointed at the other until the 180-day Carriage by Road notice window expired.",
      "Use the master 7-role matrix below to map asset ownership, document signature, licensing regime, revenue model, and cargo-loss liability across India and global EXIM trade before signing your next MSA.",
    ],
    exhibits: ex("The master 7-role matrix (India + global)"),
    subsections: [
      {
        heading: "Follow the signature rule (60-second accountability test)",
        paragraphs: [
          "Forget job titles printed inside email signatures. In a cargo claim or customs dispute, courts and insurers look at exactly one fact: whose legal entity signed the LR / Bilty, House B/L (HBL), Multimodal Transport Document (MTD), or Master B/L (MBL) as 'carrier'? Whoever signs as carrier owns the custody chain and statutory liability floor.",
        ],
      },
    ],
  },
  {
    heading: "Where Rs 100 of an EXIM door-to-door move goes",
    paragraphs: [
      "On an illustrative Rs 4,00,000 end-to-end 40ft FCL door-to-door move (excluding customs duty), only 52% goes to the actual ocean carrier (VOCC). Inland trucking at origin and destination accounts for 18%, port/THC/CFS fees consume 14%, forwarder/NVOCC/broker margins take 10%, and CHA customs clearance accounts for 6%. Knowing who owns each slice stops double-paying fees across overlapping vendors.",
      "US federal surety bonds also reflect how sharply regulatory risk jumps for foreign-based NVOCCs: an FMC-registered foreign NVOCC (such as an Indian entity issuing HBLs into US ports) carries a $150,000 minimum bond - double the $75,000 floor for US-based NVOCCs and FMCSA surface brokers, and triple the $50,000 OFF forwarder bond.",
    ],
    exhibits: ex("Where Rs 100 of an EXIM door-to-door move goes"),
  },
  {
    heading: "Double-brokering markup & liability gap math",
    paragraphs: [
      "Unlabeled brokerage chains compound multiplicatively, not flatly. On a Rs 50,000 direct truck-owner floor, Layer 1 (8% account 3PL) adds Rs 4,000 -> Rs 54,000; Layer 2 (6% regional sub-broker) adds Rs 3,240 -> Rs 57,240; and Layer 3 (5% mandi dalal) adds Rs 2,862 -> Rs 60,102 (+20.2% total). Across just 20 trips/month (240 trips/year), that opacity leaks Rs 24.24 lakh/year compared with direct 0% matching on [TranZfort](/network/tranzfort) (check [TranZfort vs BlackBuck & Vahak](/compare/tranzfort-vs-blackbuck-vahak)).",
    ],
    exhibits: ex("Double-brokering markup & liability gap math"),
    subsections: [
      {
        heading: "Statutory default liability gap (Rs 20 lakh cargo, 1,000 kg, Rs 40k freight)",
        paragraphs: [
          "Compare who pays when an uninsured Rs 20,00,000 consignment is lost in transit: a pure broker or CHA holds Rs 0 bailee liability; an Indian Common Carrier under Carriage by Road Rules 2011 Rule 12(1) defaults to 10x freight = Rs 4,00,000 (Rs 16 lakh uncovered gap); and an ocean Hague-Visby weight benchmark at illustrative 2 SDR/kg x Rs 115/SDR covers only Rs 2,30,000 (Rs 17.7 lakh gap). Always buy all-risk cargo insurance and verify live SDR rates on imf.org.",
        ],
      },
      {
        heading: "Annual savings from stripping 2 hidden domestic layers",
        paragraphs: [
          "Multiply the Rs 10,102/trip 3-layer markup difference (Rs 60,102 vs Rs 50,000 direct floor) by your monthly dispatch volume to see why procurement teams enforce OWN vs NETWORK transparency:",
        ],
        exhibits: [
          {
            kind: "table",
            caption: "Annualized savings removing 2 redundant domestic layers (illustrative*)",
            source: "*Compares unlabeled 3-layer Rs 60,102 vs 1 transparent 8% layer (Rs 54,000) vs 0% direct (Rs 50,000).",
            headers: ["Monthly trips", "vs 1 transparent layer (8%)", "vs 0% direct (TranZfort)"],
            rows: [
              ["20 trips / mo", "Rs 14.64 lakh / yr", "Rs 24.24 lakh / yr"],
              ["50 trips / mo", "Rs 36.61 lakh / yr", "Rs 60.61 lakh / yr"],
              ["100 trips / mo", "Rs 73.22 lakh / yr", "Rs 1.21 crore / yr"],
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "Domestic India deep dive: commission agent vs GTA vs 3PL vs fleet owner",
    paragraphs: [
      "Inside Indian road transport, four distinct business models often share the same vague label. A Commission Agent (Dalal) matches ready trucks with ready loads without issuing an LR (Heading 9967, 18% GST above threshold, lowest cost but zero SLA custody). A Principal GTA issues a Consignment Note / LR, triggering Form 1 registration (10-year validity) and GST GTA options (5% RCM, 5% Forward without ITC, or 18% Forward with ITC post-September 2025 rationalization).",
      "Between asset-heavy and asset-light 3PLs, ask directly which trucks are owned vs attached vs market-brokered before awarding an RFP. Put a blunt no-double-brokering clause in every corporate MSA: 'Carrier may not re-broker or sub-assign this load to an undisclosed third party without written dispatch approval.' Also review [Broker & Carrier Verification](/free-tools/broker-carrier-verification), [How to Start a Transport Brokerage](/blog/how-to-start-transport-brokerage-business-india), and [Commercial Vehicle Verification](/blog/commercial-vehicle-verification-india-bogus-trucks-fraud-prevention).",
    ],
    subsections: [
      {
        heading: "GST billing trap: never blend 18% brokerage inside 5% GTA lines",
        paragraphs: [
          "If a pure commission agent issues a 5% RCM GTA invoice without issuing a legal consignment note, GST auditors disallow RCM treatment and demand 18% output tax plus interest from the supplier. Conversely, if a Principal GTA sub-brokers a trip, verify exact LR issuer identity, Annexure V standing status, and FY 2026-27 Section 393 <=10-truck nil-TDS declarations.",
        ],
      },
    ],
  },
  {
    heading: "Ocean & multimodal deep dive: forwarder vs NVOCC vs MTO vs VOCC",
    paragraphs: [
      "A VOCC (Vessel-Operating Common Carrier) owns or charters container vessels and issues Master B/Ls (MBL). Direct VOCC contracts generally make sense once annual volume hits steady hundreds to thousands of TEUs. An NVOCC leases or owns containers, buys vessel slots wholesale, and issues its own House B/L (HBL) - ideal for LCL consolidation and niche lanes, provided destination local THC/DO fees are capped in writing pre-booking.",
      "In India, an MTO (Multimodal Transport Operator) registers with DG Shipping under the Multimodal Transportation of Goods Act, 1993 to issue a single Multimodal Transport Document (MTD) spanning two or more modes (for example, road + sea or rail + sea) under single-contract accountability. Read our companion [Bill of Lading vs Sea Waybill vs Telex & HAWB/MAWB guide](/blog/bill-of-lading-vs-sea-waybill-telex-release-hawb-mawb) and explore [container transportation](/logistics/container-transportation).",
    ],
    subsections: [
      {
        heading: "When to book direct VOCC vs NVOCC / forwarder",
        paragraphs: [
          "If you ship under 100 TEUs/year, direct ocean-line tenders rarely beat a strong NVOCC or forwarder on rates, equipment access, or flexibility across spot sailings. Above 300-500 TEUs/year on repeating port pairs (such as JNPT -> Jebel Ali or Mundra -> Rotterdam), direct annual VOCC allocations combined with an independent CHA and transparent inland 3PL cut middle-layer margin dramatically.",
        ],
      },
    ],
  },
  {
    heading: "Customs deep dive: CHA / Customs Broker (CBLR 2018) vs freight forwarder",
    paragraphs: [
      "In India, the legacy term CHA (Custom House Agent) was replaced legally by Customs Broker under the Customs Brokers Licensing Regulations, 2018 (CBLR 2018). A licensed Customs Broker under Section 146 of the Customs Act, 1962 verifies importer/exporter KYC, classifies 8-digit HSN codes, and files Bills of Entry and Shipping Bills on ICEGATE.",
      "A Customs Broker does not own vessels, pay highway tolls, guarantee zero RMS exams, or insure highway cargo theft. Always demand four separate quote lines: (1) Ocean/Air Freight, (2) Port/THC/DO Actuals, (3) Customs Duty Challan (TR-6 paid directly to government), and (4) CHA Agency Fee. Never pay customs duty bundled inside a forwarder's all-in invoice - cross-check with our [Import Landed Cost Calculator Guide](/blog/import-landed-cost-calculator-formula-bcd-sws-igst-fob) and [Landed Cost LCL/FCL Calculator](/free-tools/landed-cost-lcl-fcl-calculator).",
    ],
  },
  {
    heading: "3PL vs 4PL - and why OWN vs NETWORK labeling matters",
    paragraphs: [
      "A 3PL executes physical operations (trucks, warehousing, dispatch, settlement), whereas a 4PL acts as a control-tower integrator orchestrating other 3PLs, customs brokers, and forwarders without operating physical assets itself.",
      "At ZAFTYS ([3PL transportation](/logistics/3pl-transportation) and [dedicated fleet](/logistics/dedicated-fleet)), owned fleet (LCV through ODC), dedicated contract logistics, and verified partner / [TranZfort](/network/tranzfort) 0% open-network capacity are explicitly labeled and never blended. Pair transparent dispatches with [ZAFTYS TMS](/zaftys-tms), [EXIM AI TMS](/exim-tms), and offline [NAN-C AI](/nan-c) on 4-16 GB / 24-32 GB GPU.",
    ],
    subsections: [
      {
        heading: "5 RFP questions that unmask black-box vendors in 2 minutes",
        paragraphs: [
          "Copy these five questions into every domestic or EXIM vendor tender before comparing unit rates:",
        ],
        exhibits: [
          {
            kind: "callout",
            caption: "Copy-ready 5-question vendor transparency RFP block",
            source: "Require written answers attached to your MSA schedule.",
            items: [
              {
                title: "Ask before awarding any lane",
                body: "Exposes hidden double-brokering, unbonded NVOCCs, and bundled customs duties immediately.",
                tone: "teal",
                copyLabel: "Copy 5 RFP questions",
                copyText: `1. What exact % of trips on this lane move on your OWN registered assets vs attached partners vs open market?
2. Which exact legal entity name signs our LR / HBL / MTD / MBL as carrier, and what is its Form 1 / MTO / FMC / FMCSA number?
3. Who holds the active CBLR 2018 Customs Broker licence filing our BoE / Shipping Bill on ICEGATE?
4. Do you accept a written ban on undisclosed double-brokering / sub-assignment without dispatch approval?
5. Will you quote Freight, Dest. THC/DO, CHA Fee, and Govt TR-6 Customs Duty as four separate unbundled lines?`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "8-step vendor audit process board & 20-point transparency matrix",
    paragraphs: [
      "Run this 60-second verification flow before awarding any new lane and score every active broker, forwarder, NVOCC, 3PL, and CHA against the 20-point transparency matrix below. Use the free [Rate Confirmation Generator](/free-tools/rate-confirmation-generator) and [Load Comparison Calculator](/free-tools/load-comparison-calculator) to keep quotes apples-to-apples.",
    ],
    exhibits: ex("8-step vendor audit process board & 20-point transparency matrix"),
  },
];
