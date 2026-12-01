/** Deep-research exhibits: freight procurement strategy India.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 * Illustrative numerical examples only. Confirm live rates, contracts, and statutes per lane.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const freightProcurementKpis: readonly BlogKpi[] = [
  {
    value: "~12.5M / 75%*",
    label: "Fragmented truck base (FY24 est.)",
    detail:
      "*Zinka Logistics Solutions RHP (7 Nov 2024, citing Redseer) estimated ~12.5M trucks, ~3.5M operators, and ~75% owning fewer than 5 trucks in FY2024. Offer-document estimate, not a live census.",
  },
  {
    value: "3 channels",
    label: "Marketplace / Managed / Dedicated",
    detail:
      "Not interchangeable: a marketplace is a sourcing channel, managed transport is an operating service, and a dedicated fleet is a capacity commitment.",
  },
  {
    value: "6 cost buckets",
    label: "Total Cost of Sourcing (TCOS)",
    detail:
      "Base freight + procurement admin + loading/unloading delays + transit disruptions + documentation/compliance + payment & finance cost.",
  },
  {
    value: "₹30.7k - ₹31.65k*",
    label: "100-load scenario per load",
    detail:
      "*Hypothetical monthly illustration (dedicated ₹30,700 vs marketplace ₹31,050 vs managed ₹31,650). Dedicated economics depend on utilisation and fixed-vs-variable split.",
  },
  {
    value: "9 lane KPIs",
    label: "Consistent monthly scorecard",
    detail:
      "Placement, on-time reporting, OTD, freight per tonne-km, empty-km ratio, detention hours, POD closure, invoice variance, damage/shortage.",
  },
  {
    value: "30 days / 20 Qs",
    label: "Baseline to lane playbook",
    detail:
      "Export 60-90 days of dispatches, segment lanes, run controlled TCOS comparisons, approve lane rules, and score process maturity out of 100.",
  },
] as const;

export const freightProcurementTakeaways = [
  "The lowest freight quote is not automatically the lowest-cost transport decision once non-placement, wrong vehicles, detention, and missing PODs are priced.",
  "Treat the three sourcing models honestly: open marketplaces are sourcing channels, managed transport is an operating service, and dedicated fleets are capacity commitments.",
  "TranZfort is a zero-charge freight marketplace for suppliers and truckers; ZAFTYS operates a separate managed freight and brokerage service (with Bilty brokerage handled outside TranZfort).",
  "Compare channels with Total Cost of Sourcing (TCOS) across six non-overlapping buckets, and test dedicated fleets on fixed-versus-variable break-even volume rather than headline trips alone.",
  "Do not adopt a universal 70/30 or 80/20 split. Match dedicated capacity, managed overflow, and marketplace sourcing to each lane's predictability, SLA risk, and desk capacity.",
  "Run a 30-day lane review and keep one shipment reference from indent through POD and freight-bill audit so every channel is scored on identical KPI definitions.",
] as const;

export const freightProcurementReferences = [
  "[Zinka Logistics Solutions Limited - Red Herring Prospectus (7 Nov 2024, SEBI filing)](https://www.sebi.gov.in/filings/public-issues/nov-2024/zinka-logistics-solutions-limited-rhp_88393.html) and [SEBI RHP PDF](https://www.sebi.gov.in/sebi_data/attachdocs/nov-2024/1731409759538.PDF) - FY2024 market-structure estimates citing Redseer (~12.5M trucks, ~3.5M operators, ~75% with <5 trucks). Offer-document estimates, not a live census.",
  "[Carriage by Road Act, 2007 (India Code)](https://www.indiacode.nic.in/handle/123456789/2043?locale=en) - registration of common carriers, goods forwarding notes, goods receipts, and liability framework. Read against each party's actual contractual role.",
  "[CBIC - GST Goods and Services Rates](https://cbic-gst.gov.in/hindi/gst-goods-services-rates.html) - official starting point for GTA GST notifications and forward-charge vs RCM treatment.",
  "[GST e-Way Bill System - Official FAQs](https://docs.ewaybillgst.gov.in/html/faq_new.html) and [e-Way Bill portal docs](https://docs.ewaybillgst.gov.in/) - validity calculation (one day per 200 km or part thereof; 20 km basis for ODC). Confirm current notifications.",
  "Product references: [ZAFTYS](/), [ZAFTYS TMS](/zaftys-tms), [ZAFTYS contract logistics](/logistics/contract-logistics), [TranZfort](https://tranzfort.com/), [TranZfort marketplace overview](/network/tranzfort), [TranZfort Legal](https://tranzfort.com/legal/), [TranZfort Terms of Service](https://tranzfort.com/terms/). Confirm live product terms and contract scope before reliance.",
  "Internal cluster: [online truck load marketplaces](/blog/online-truck-load-marketplaces-india-freight-apps-guide), [spot vs dedicated fleets](/blog/spot-market-vs-dedicated-fleet-india), [truck freight rates benchmarking](/blog/truck-freight-rates-india-cost-rate-benchmarking-guide), [transporter indent management and OTIF](/blog/transporter-indent-management-otif-india-placement-sla-guide), [industrial TMS control stack](/blog/industrial-tms-control-stack-india), [vehicle verification](/blog/commercial-vehicle-verification-india-bogus-trucks-fraud-prevention), [GTA GST guide](/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide).",
] as const;

export const freightProcurementExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why freight procurement needs more than a rate comparison": [
    {
      kind: "callout",
      caption: "Executive takeaway - match the channel to the lane",
      source: "ZAFTYS Intelligence procurement framework. No universal 70/30 or 80/20 ratio fits every plant.",
      items: [
        {
          title: "Open marketplaces (Sourcing channel)",
          body: "Helps discover available trucks and connect suppliers with truckers directly for standard spot FTL, secondary corridors, flexible windows, and return loads.",
          tone: "teal",
        },
        {
          title: "Managed transport (Operating service)",
          body: "Coordinated allocation, execution monitoring, documentation, exception handling, and single-desk reporting under an explicit service scope.",
          tone: "navy",
        },
        {
          title: "Dedicated fleets (Capacity commitment)",
          body: "Reserved vehicles for predictable daily/weekly volume, repeatable corridors, or specialised equipment - subject to utilisation and fixed-cost break-even.",
          tone: "warm",
        },
      ],
    },
    {
      kind: "steps",
      caption: "Five separate decisions inside every freight indent",
      source: "Evaluating only quoted rate hides execution, risk, and settlement failure.",
      items: [
        { title: "01 Capacity", body: "Is a legally suitable truck available for the required date and lane?" },
        { title: "02 Commercials", body: "Are quotes genuinely comparable on payload, unit, and inclusions?" },
        { title: "03 Execution", body: "Who confirms vehicle, driver, loading slot, and trip milestones?" },
        { title: "04 Risk", body: "Who owns vehicle suitability, cargo docs, insurance, and exceptions?" },
        { title: "05 Settlement", body: "What evidence is mandatory before finance approves the freight bill?" },
      ],
    },
    {
      kind: "table",
      caption: "Three freight procurement models compared across 10 operational dimensions",
      source: "Educational comparison. Confirm legal and commercial scope in each written contract.",
      headers: ["Dimension", "Truck-load marketplace", "Managed transportation", "Dedicated fleet"],
      rows: [
        [
          "Best use case",
          "Occasional spot loads, secondary corridors, return-load discovery",
          "Recurring multi-carrier lanes, overflow surges, exception-heavy plants",
          "Stable, predictable high-volume corridors or specialised body specs",
        ],
        [
          "Cost structure",
          "Variable per-trip spot rate; zero marketplace commission on TranZfort",
          "Variable freight plus explicit management/operating fee or contracted rate",
          "Fixed monthly vehicle/programme commitment plus variable fuel, tolls, trip cost",
        ],
        [
          "Capacity flexibility",
          "High - source only when a load exists, subject to market availability",
          "Medium to high - scales across a vetted carrier pool",
          "Low - committed trucks incur fixed cost even during volume dips",
        ],
        [
          "Operational responsibility",
          "Shipper/supplier verifies carrier, coordinates loading, and resolves issues",
          "Shared under written SLA; provider runs daily allocation and exceptions",
          "Structured joint discipline across plant dispatch and dedicated fleet operator",
        ],
        [
          "Service control",
          "Direct negotiation per trip; no automatic platform fulfilment guarantee",
          "Governed by placement cut-offs, escalation ladders, and KPI scorecards",
          "High familiarity with plant gates, safety gear, and consignee docks",
        ],
        [
          "Visibility",
          "Trip stages/chat inside app or manual carrier updates",
          "Single-desk milestone tracking and structured exception reporting",
          "Predictable rotation schedules; GPS/telematics if contracted",
        ],
        [
          "Documentation",
          "Supplier and trucker exchange LR, e-Way Bill, and POD directly",
          "Provider manages LR/POD pack collection and invoice reconciliation",
          "Standardised monthly billing pack tied to contracted trip logs",
        ],
        [
          "Scalability",
          "Broad market reach, but constrained by internal desk verification bandwidth",
          "High - adds volume without proportionally expanding internal dispatch staff",
          "Step-function - adding capacity requires new vehicle commitments",
        ],
        [
          "Key risk",
          "Non-placement, variable carrier quality, and hidden admin overhead",
          "Unclear principal-vs-agent liability or opaque subcontracting chains",
          "Under-utilisation, idle fixed cost, and rigid contract exit clauses",
        ],
        [
          "Ideal shipment pattern",
          "Unpredictable, seasonal, or flexible-window standard FTL",
          "Recurring lanes with fluctuating daily dispatch counts",
          "Consistent daily/weekly round-trips passing break-even utilisation",
        ],
      ],
    },
  ],

  "Open truck-load marketplaces: where direct matching makes sense": [
    {
      kind: "tiles",
      caption: "What a complete industrial load posting includes",
      source: "Incomplete listings trigger wasted calls and unsuitable booking requests.",
      items: [
        { title: "Exact origin & destination", body: "Industrial area and PIN code - not only a city name." },
        { title: "Cargo & handling", body: "Commodity, packaging, lashing, and loading/unloading needs." },
        { title: "Body & net payload", body: "Required body type and actual net payload - not only advertised GVW." },
        { title: "Count & windows", body: "Number of trucks, loading date/time window, and delivery expectation." },
        { title: "Freight & payment terms", body: "Fixed trip or per-tonne unit plus advance and balance triggers." },
        { title: "Compliance & gate rules", body: "Required permits, safety gear, and plant-entry conditions." },
      ],
    },
    {
      kind: "callout",
      caption: "Marketplace boundaries and TranZfort commercial clarity",
      source: "Confirm live platform policies at https://tranzfort.com/legal/ and https://tranzfort.com/terms/.",
      items: [
        {
          title: "Where marketplaces help",
          body: "Finding available trucks, discovering return loads, posting freight requirements, and connecting independent suppliers and truckers beyond local phonebooks.",
          tone: "teal",
        },
        {
          title: "What listings do not guarantee",
          body: "Truck placement, freight availability, automatic carrier verification beyond platform checks, continuous GPS tracking, payment guarantees, or plant SLA compliance.",
          tone: "warm",
        },
        {
          title: "TranZfort vs ZAFTYS commercial model",
          body: "TranZfort is a zero-charge freight marketplace for suppliers and truckers with no posting fees or freight commissions on independent supplier loads. ZAFTYS runs a separate managed freight and brokerage service where brokerage charges may apply to loads contracted directly under ZAFTYS Bilty arrangements, settled outside TranZfort.",
          tone: "navy",
        },
      ],
    },
  ],

  "Managed transportation: when coordination is part of the service": [
    {
      kind: "table",
      caption: "10 due-diligence questions before appointing a managed transport provider",
      source: "Do not accept a placement percentage without denominator, period, exclusions, evidence, and contractual remedy.",
      headers: ["#", "Question to settle in writing", "Why it protects the plant"],
      rows: [
        ["01", "Is the provider acting as tech platform, agent, transporter, common carrier, or principal?", "Defines legal liability under contract and Carriage by Road rules"],
        ["02", "Who contracts directly with the truck owner?", "Clarifies recourse during non-placement or cargo loss"],
        ["03", "Who is responsible if a confirmed vehicle does not report?", "Separates soft confirmation from enforceable placement"],
        ["04", "What is the replacement-vehicle escalation process?", "Sets timed cut-offs before afternoon dispatch panic"],
        ["05", "Are owned, partner, and subcontracted capacity identified separately?", "Stops hidden broker chains inside a 'managed' invoice"],
        ["06", "Who checks vehicle documents and cargo suitability?", "Prevents security-gate assumptions and insurance warranty gaps"],
        ["07", "What tracking and exception updates are included?", "Defines real visibility cadence vs ad-hoc phone calls"],
        ["08", "What proof is mandatory to close a trip?", "Locks LR, stamped POD, and shortage notation before billing"],
        ["09", "Who issues the freight invoice and under what GST treatment?", "Aligns GTA forward-charge vs RCM and ITC documentation"],
        ["10", "Which service levels are measurable, and what remedies apply?", "Turns headline SLA claims into auditable governance"],
      ],
    },
  ],

  "Dedicated fleets: when recurring demand justifies committed capacity": [
    {
      kind: "tiles",
      caption: "Eight utilisation variables to model before committing a dedicated fleet",
      source: "Dedicated fleet economics are sensitive to utilisation, fixed-vs-variable split, and ability to redeploy unused capacity.",
      items: [
        { title: "Loaded trips / month", body: "Realistic monthly cycle count per truck, not peak-week optimism." },
        { title: "Round-trip & empty km", body: "Separate paid outbound km from deadhead repositioning." },
        { title: "Loading & unloading dwell", body: "Plant and consignee TAT directly cap monthly trips." },
        { title: "Maintenance & downtime", body: "Planned service days and breakdown buffer." },
        { title: "Driver & relief cover", body: "Single vs double-driver rotation and holiday continuity." },
        { title: "Seasonality & backhauls", body: "Demand troughs plus whether return loads are actually usable." },
      ],
    },
  ],

  "Compare total cost of sourcing, not only the freight quote": [
    {
      kind: "tiles",
      caption: "Total Cost of Sourcing (TCOS): six non-overlapping cost buckets",
      source:
        "Decision framework - not an accounting standard. Avoid double-counting costs already inside a base freight rate or management fee.",
      items: [
        { title: "01 Base freight cost", body: "Agreed transport charge on a matched payload, body type, and rate unit." },
        { title: "02 Procurement & admin", body: "Internal team effort finding, vetting, confirming, and coordinating carriers." },
        { title: "03 Loading & unloading delays", body: "Plant yard queues, detention charges, missed slots, and dock overtime." },
        { title: "04 Transit disruptions", body: "Non-placement re-sourcing, breakdowns, missed delivery SLAs, and cargo loss." },
        { title: "05 Docs & compliance", body: "LR/consignment note errors, e-Way Bill re-work, permits, and audit gaps." },
        { title: "06 Payment & finance", body: "Delayed POD closure, invoice disputes, GST/ITC friction, and AP rework." },
      ],
    },
    {
      kind: "image",
      caption: "TCOS decision equation (six cost buckets per load)",
      source: "ZAFTYS Intelligence procurement framework. Avoid double-counting items already inside a freight quote.",
      src: "/images/blog/freight-procurement-tcos-equation.png",
      alt: "Mobile-first square formula card showing Total Cost of Sourcing equals Freight plus Admin plus Failure plus Detention plus Risk plus Finance",
    },
    {
      kind: "imageGrid",
      caption: "100-load illustrative comparison across all three sourcing models",
      source: "*Hypothetical monthly scenario only - not a ZAFTYS customer result or market rate survey.",
      columns: 3,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/freight-procurement-model-marketplace.png",
          alt: "Open Marketplace illustrative card: Rs 31,050 per load (Rs 30,000 base freight plus Rs 1,050 admin and disruption)",
          caption: "Open Marketplace: ₹31,050/load*",
        },
        {
          src: "/images/blog/freight-procurement-model-managed.png",
          alt: "Managed Transport illustrative card: Rs 31,650 per load (Rs 30,800 all-in rate plus Rs 850 admin and disruption)",
          caption: "Managed Transport: ₹31,650/load*",
        },
        {
          src: "/images/blog/freight-procurement-model-dedicated.png",
          alt: "Dedicated Fleet illustrative card: Rs 30,700 per load at 100 loads (Rs 18.70L fixed plus Rs 12,000 variable per load; Rs 36,933 per load at 75 loads)",
          caption: "Dedicated Fleet: ₹30,700/load at 100 loads*",
        },
      ],
    },
    {
      kind: "table",
      caption: "Worked example: three ways to source 100 standard FTL loads (hypothetical)",
      source: "Assumptions for demonstrating TCOS arithmetic. Dedicated leads here only while the assumed 100-load monthly volume holds.",
      headers: ["Cost component", "Marketplace-led", "Managed transport", "Dedicated programme"],
      rows: [
        ["Base freight per load", "₹30,000", "₹30,800", "₹29,800"],
        ["Monthly base freight (100 loads)", "₹30,00,000", "₹30,80,000", "₹29,80,000"],
        ["Internal admin cost (illustrative)", "₹60,000", "₹25,000", "₹20,000"],
        ["Managed service / programme cost", "₹0", "₹40,000", "₹55,000"],
        ["Expected disruption cost", "₹45,000", "₹20,000", "₹15,000"],
        ["Illustrative monthly total", "₹31,05,000", "₹31,65,000", "₹30,70,000"],
        ["Illustrative cost per load", "₹31,050", "₹31,650", "₹30,700"],
      ],
    },
    {
      kind: "table",
      caption: "Dedicated fleet utilisation sensitivity: 75 vs 100 vs 125 loads (simplified hypothetical)",
      source: "Simplified hypothetical split of the ₹30,70,000 baseline into ₹18,70,000 fixed monthly commitment + ₹12,000 variable operating cost per load. Not market rate data.",
      headers: ["Monthly volume", "Fixed commitment", "Variable cost (₹12,000/load)", "Total monthly cost", "Cost per load"],
      rows: [
        ["75 loads (low utilisation)", "₹18,70,000", "₹9,00,000", "₹27,70,000", "₹36,933"],
        ["100 loads (baseline)", "₹18,70,000", "₹12,00,000", "₹30,70,000", "₹30,700"],
        ["125 loads (high utilisation*)", "₹18,70,000", "₹15,00,000", "₹33,70,000", "₹26,960"],
      ],
    },
    {
      kind: "image",
      caption: "Dedicated fleet break-even monthly loads test (tap to zoom)",
      source: "Break-even monthly loads = Fixed monthly dedicated cost / (Comparable spot cost per load - Dedicated variable cost per load). Denominator must be positive.",
      src: "/images/blog/freight-procurement-breakeven-equation.png",
      alt: "Formula card for break-even monthly loads equal to fixed monthly dedicated cost divided by comparable spot cost per load minus dedicated variable cost per load, showing Rs 18.70L divided by (Rs 31,050 minus Rs 12,000) equals approximately 99 loads per month",
    },
  ],

  "A practical lane-allocation framework": [
    {
      kind: "table",
      caption: "Practical lane-level procurement decision matrix",
      source: "Different lanes in the same plant can use different models. Classify by frequency, predictability, volume consistency, criticality, and capacity.",
      headers: ["Shipment or lane pattern", "Starting sourcing choice", "Why"],
      rows: [
        [
          "Unpredictable, occasional, or flexible-window standard FTL",
          "Open marketplace / spot sourcing",
          "Direct discovery and like-for-like rate comparison without fixed commitments",
        ],
        [
          "Recurring freight with variable daily demand or coordination needs",
          "Managed transportation",
          "Single-desk allocation, exception handling, and KPI governance across carriers",
        ],
        [
          "Stable, predictable high-volume lanes (passing break-even)",
          "Dedicated capacity / contracted fleet",
          "Supports capacity planning, plant gate familiarity, and lower unit cost at steady utilisation",
        ],
        [
          "Mixed freight portfolios (steady base + seasonal peaks + backhauls)",
          "Blended portfolio across all three models",
          "Matches dedicated base, managed overflow, and marketplace spot to each lane's actual risk",
        ],
        [
          "Specialised, high-risk, or permit-dependent cargo",
          "Specialist contracted provider with documented controls",
          "Equipment, route survey, permits, and safety require explicit pre-dispatch verification",
        ],
      ],
    },
    {
      kind: "steps",
      caption: "Five-gate lane sourcing decision tree",
      source: "Start at Gate 1 for every priority lane; move down only when the answer is No.",
      items: [
        { title: "Gate 1: Specialised spec?", body: "Yes -> source from a qualified specialist and verify equipment before dispatch." },
        { title: "Gate 2: Recurring predictable volume?", body: "Yes -> test a dedicated or contracted base with the fixed-vs-variable break-even model." },
        { title: "Gate 3: Strict SLA / high failure cost?", body: "Yes -> appoint managed transport with timed escalation and remedies." },
        { title: "Gate 4: Standard FTL & flexible window?", body: "Yes -> publish to an open marketplace and compare like-for-like responses." },
        { title: "Gate 5: Can your desk vet & close?", body: "No -> budget managed coordination; a zero-charge listing is not a zero-overhead movement." },
      ],
    },
    {
      kind: "image",
      caption: "Visual decision flow (tap to zoom)",
      source: "Mobile-first vertical summary of the lane selection flow.",
      src: "/images/blog/freight-procurement-decision-tree.png",
      alt: "Vertical four-step procurement flow checking steady volume for dedicated fleet, strict SLA for managed transport, flexible spot for open marketplace, and lane-by-lane blending",
    },
  ],

  "The carrier and shipment verification checklist": [
    {
      kind: "table",
      caption: "Three-stage operational verification checklist (collect, validate, verify performance)",
      source: "A digital profile or photo of an RC is not operational verification. Marketplaces do not guarantee user performance.",
      headers: ["Verification layer", "What procurement & dispatch must check"],
      rows: [
        [
          "1. Document collection",
          "Vehicle registration (RC) and vehicle class; fitness certificate and applicable state/national permits; active motor insurance; driver licence and Hazchem/commercial authorisation; GST and transporter registration details where applicable; e-Way Bill responsibility; LR/consignment note format.",
        ],
        [
          "2. Document validity & commercial lock",
          "Confirm RC matches physical truck at gate; verify policy, fitness, and permit validity for exact cargo class and route; confirm agreed freight rate, advance/balance payment terms, detention/cancellation clauses, loading confirmation, POD requirements, and breakdown escalation contacts in writing.",
        ],
        [
          "3. Actual carrier performance verification",
          "Review historical placement rate, on-time reporting, transit exceptions, shortage/damage history, and POD closure speed before awarding repeat or high-value lanes.",
        ],
      ],
    },
    {
      kind: "callout",
      caption: "Regulatory orientation - verify bare text per transaction",
      source: "Operational orientation only - not legal or tax advice. Re-check official portals before relying on a provision.",
      items: [
        {
          title: "Carriage by Road Act, 2007",
          body: "Covers common carrier registration, goods forwarding notes, goods receipts, and carrier liability. Do not assume a software marketplace shares a transporter's legal role.",
          tone: "navy",
        },
        {
          title: "GTA GST (CBIC rates)",
          body: "GTA status, consignment-note issuance, liable party, and forward-charge vs RCM are transaction-specific - never flatten to a blanket '5% RCM' slogan.",
          tone: "warm",
        },
        {
          title: "e-Way Bill validity",
          body: "Official FAQ describes normal validity as 1 day per 200 km (or part thereof) and a separate 20 km basis for ODC. Confirm current rules before generating or extending.",
          tone: "teal",
        },
      ],
    },
  ],

  "Digital workflow: from indent to proof of delivery": [
    {
      kind: "steps",
      caption: "10-step freight procurement workflow (indent to freight reconciliation)",
      source: "One shipment reference aligns shipper, procurement, transporter, trucker, operations, and finance.",
      items: [
        { title: "01 Requirement creation (Shipper / Ops)", body: "Raise indent with origin, destination PINs, commodity, net payload, and loading slot." },
        { title: "02 Lane & vehicle spec (Procurement)", body: "Lock body type, payload class, permits, safety gear, and handling rules." },
        { title: "03 Sourcing channel selection (Procurement)", body: "Route to dedicated fleet, managed transport, or open marketplace per lane policy." },
        { title: "04 Carrier qualification (Procurement / Ops)", body: "Collect and validate RC, fitness, permits, insurance, DL, and GST/transporter records." },
        { title: "05 Rate comparison (Procurement)", body: "Compare quotes only on identical payload, inclusions, detention, and payment terms." },
        { title: "06 Vehicle confirmation (Transporter / Trucker)", body: "Confirm truck number, driver contact, reporting slot, and written rate/cancellation terms." },
        { title: "07 Loading & dispatch (Ops / Trucker)", body: "Capture weighment, LR/consignment note, e-Way Bill, seal, and loading photos." },
        { title: "08 Transit & exceptions (Ops / Transporter)", body: "Log late reporting, breakdown, route deviation, or transshipment with timestamps." },
        { title: "09 Delivery documentation (Trucker / Consignee)", body: "Capture stamped POD, delivery timestamp, and any shortage or damage remarks." },
        { title: "10 Reconciliation & review (Finance / Procurement)", body: "Audit freight bill against agreed rate and POD, then update monthly lane KPIs." },
      ],
    },
    {
      kind: "image",
      caption: "Four-phase control loop (indent to freight-bill audit)",
      source: "Visual summary pairing with the 10-step operational workflow above.",
      src: "/images/blog/freight-procurement-10-step-workflow.png",
      alt: "Vertical four-phase freight control loop from Phase 01 Indent and Spec Lock through Phase 02 Source and Carrier Check, Phase 03 Dispatch and Exception Log, to Phase 04 POD and Freight-Bill Audit",
    },
    {
      kind: "callout",
      caption: "Ecosystem product roles and honest boundaries",
      source: "Confirm live product features and written contract scope before assuming any automation.",
      items: [
        {
          title: "TranZfort (Zero-charge marketplace)",
          body: "Zero-charge freight marketplace for suppliers and truckers to post and discover loads directly without marketplace posting fees or freight commissions on independent supplier transactions.",
          tone: "teal",
        },
        {
          title: "ZAFTYS TMS & Managed Logistics",
          body: "ZAFTYS TMS is the web platform for shipment, fleet, documentation, and workflow control; ZAFTYS also provides separate contract logistics, managed transportation, and freight brokerage (where Bilty brokerage applies only to loads contracted directly through ZAFTYS, outside TranZfort).",
          tone: "navy",
        },
        {
          title: "Capability boundary",
          body: "Do not assume automatic marketplace-to-TMS publishing, continuous GPS tracking, guaranteed truck placement, automated ERP integration, or guaranteed payment unless verified live and contracted in writing.",
          tone: "warm",
        },
      ],
    },
  ],

  "Measure procurement performance by lane": [
    {
      kind: "table",
      caption: "Nine-metric monthly lane procurement scorecard",
      source: "Apply identical formulas and denominators across dedicated, managed, and marketplace trips.",
      headers: ["KPI", "Formula / measurable definition", "Why procurement monitors it"],
      rows: [
        ["Vehicle placement rate", "(Compliant vehicles reported / vehicles indented) x 100", "Measures true sourcing reliability beyond soft confirmations"],
        ["On-time pickup / reporting", "(Vehicles reporting within agreed slot / vehicles due) x 100", "Protects plant loading bay schedules and shift output"],
        ["On-time delivery (OTD)", "(Deliveries within agreed window / completed trips) x 100", "Tracks consignee SLA performance by channel"],
        ["Freight cost per tonne-km", "Total approved freight / (net tonnes x distance km)", "Normalises rate across different payloads and distances"],
        ["Empty-kilometre ratio", "(Empty repositioning km / total vehicle km) x 100", "Exposes under-utilisation and return-load potential"],
        ["Detention hours", "Total hours beyond agreed free time at loading / unloading", "Quantifies yard and consignee dwell leakage"],
        ["POD / document closure time", "Average days from delivery to complete verified POD pack", "Controls billing speed and working-capital drag"],
        ["Freight invoice variance", "Submitted carrier bill minus approved order and extras", "Catches rate creep, unapproved accessorials, and AP rework"],
        ["Claims / damage rate", "(Trips with substantiated damage or shortage / completed trips) x 100", "Measures physical cargo risk across carriers"],
      ],
    },
  ],

  "A 30-day freight procurement review": [
    {
      kind: "timeline",
      caption: "Four-week evidence-led lane review plan with tangible weekly outputs",
      source: "Start with priority corridors instead of rewriting every plant lane at once.",
      items: [
        {
          phase: "WEEK 1 - BASELINE",
          title: "Collect spend & performance data",
          body: "Export 60-90 days of dispatches by lane, current sourcing model, freight spend, cancellations, detention, and POD lag. Output: clean baseline lane ledger.",
        },
        {
          phase: "WEEK 2 - SEGMENTATION",
          title: "Separate stable vs volatile lanes",
          body: "Group corridors by frequency, volume stability, failure cost, and high disruption. Output: segmented lane priority sheet.",
        },
        {
          phase: "WEEK 3 - MODEL TESTING",
          title: "Compare channels on TCOS",
          body: "Run like-for-like TCOS and dedicated break-even tests across marketplace, managed, and dedicated options on identical specs. Output: channel economics comparison.",
        },
        {
          phase: "WEEK 4 - ALLOCATION",
          title: "Assign lane models & KPI owners",
          body: "Assign primary and backup models per lane, define KPI formulas, verification owners, and monthly review cadence. Output: signed one-page lane playbook.",
        },
      ],
    },
  ],

  "Freight procurement audit: 20 questions for logistics and procurement teams": [
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point freight procurement audit matrix (score 0-5 per item; max 100)",
      source: "Educational self-assessment only (0 = not in place, 5 = consistently applied and evidenced) - not a formal audit or guaranteed financial outcome.",
      headers: ["#", "Domain", "Audit question", "Score (0-5)"],
      rows: [
        ["01", "Lane strategy", "Are lanes classified by volume predictability, frequency, and service criticality?", ""],
        ["02", "Lane strategy", "Is any dedicated-fleet decision validated by fixed-vs-variable break-even and utilisation data (not volume alone)?", ""],
        ["03", "Lane strategy", "Are open marketplace and spot loads limited to suitable shipment types?", ""],
        ["04", "Lane strategy", "Is overflow capacity defined before seasonal peaks or dispatch surges?", ""],
        ["05", "Lane strategy", "Are return-load opportunities measured rather than assumed?", ""],
        ["06", "Commercial control", "Are quotes compared using the same rate unit, payload, and service inclusions?", ""],
        ["07", "Commercial control", "Are tolls, detention, loading, unloading, and extra km clearly documented?", ""],
        ["08", "Commercial control", "Are advance and balance payment triggers recorded before dispatch?", ""],
        ["09", "Commercial control", "Are cancellation and replacement-vehicle rules documented in writing?", ""],
        ["10", "Commercial control", "Are actual freight bills reconciled against agreed orders and PODs?", ""],
        ["11", "Carrier & cargo", "Are vehicle and driver documents collected and validated before loading?", ""],
        ["12", "Carrier & cargo", "Are payload, axle, GVW, and route restrictions checked before dispatch?", ""],
        ["13", "Carrier & cargo", "Are special cargo, permit, and safety requirements documented before sourcing?", ""],
        ["14", "Carrier & cargo", "Is there a clear breakdown and late-reporting escalation process?", ""],
        ["15", "Carrier & cargo", "Are LR, e-Way Bill, POD, seal, and shortage/damage records retained?", ""],
        ["16", "Digital & KPI", "Can the team trace one shipment reference from indent through delivery?", ""],
        ["17", "Digital & KPI", "Are placement and on-time metrics defined with identical denominators across channels?", ""],
        ["18", "Digital & KPI", "Are empty kilometres and detention hours reviewed by lane?", ""],
        ["19", "Digital & KPI", "Can finance match every freight bill to verified trip evidence?", ""],
        ["20", "Digital & KPI", "Does leadership review sourcing-channel TCOS and KPIs monthly?", ""],
      ],
    },
    {
      kind: "callout",
      caption: "Score interpretation (educational internal diagnostic)",
      source: "Use as an internal baseline across plants, then re-score after your 30-day review. Not a formal procurement assessment.",
      items: [
        {
          title: "80 - 100: Strong discipline",
          body: "Core controls hold. Focus on lane-level TCOS optimisation, utilisation testing, and monthly variance reviews.",
          tone: "teal",
        },
        {
          title: "50 - 79: Partial control",
          body: "Standardise KPI denominators, document validity checks, and timed non-placement escalation across desks.",
          tone: "navy",
        },
        {
          title: "0 - 49: High exposure",
          body: "Start with one shipment ledger, pre-loading vehicle/driver validation, and freight-bill reconciliation against agreed orders.",
          tone: "warm",
        },
      ],
    },
  ],
};
