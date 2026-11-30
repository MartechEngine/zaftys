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
      "Freight + procurement admin + expected failure cost + detention/delay + expected cargo/risk + documentation and finance cost.",
  },
  {
    value: "Rs 30.7k - 31.65k*",
    label: "100-load scenario per load",
    detail:
      "*Hypothetical monthly illustration (dedicated Rs 30,700 vs marketplace Rs 31,050 vs managed Rs 31,650). Assumptions only - depends on volume holding steady.",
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
      "Export 60-90 days of dispatches, segment lanes, run controlled comparisons, approve lane rules, and score process maturity out of 100.",
  },
] as const;

export const freightProcurementTakeaways = [
  "The lowest freight quote is not automatically the lowest-cost transport decision once non-placement, wrong vehicles, detention, and missing PODs are priced.",
  "Treat the three sourcing models honestly: open marketplaces are sourcing channels, managed transport is an operating service, and dedicated fleets are capacity commitments.",
  "Compare channels with Total Cost of Sourcing (TCOS) across six buckets - avoid double-counting costs already inside a freight rate or management fee.",
  "Do not adopt a universal 70/30 or 80/20 split. Match dedicated capacity, managed overflow, and marketplace sourcing to each lane's predictability, SLA risk, and desk capacity.",
  "A digital listing or booking request does not guarantee truck reporting, vehicle suitability, cargo insurance, or freight settlement - carrier checks and written terms still apply.",
  "Run a 30-day lane review and keep one shipment reference from indent through POD and freight-bill audit so every channel is scored on identical KPI definitions.",
] as const;

export const freightProcurementReferences = [
  "[Zinka Logistics Solutions Limited - Red Herring Prospectus (7 Nov 2024, SEBI filing)](https://www.sebi.gov.in/filings/public-issues/nov-2024/zinka-logistics-solutions-limited-rhp_88393.html) and [SEBI RHP PDF](https://www.sebi.gov.in/sebi_data/attachdocs/nov-2024/1731409759538.PDF) - FY2024 market-structure estimates citing Redseer (~12.5M trucks, ~3.5M operators, ~75% with <5 trucks). Offer-document estimates, not a live count.",
  "[Carriage by Road Act, 2007 (India Code)](https://www.indiacode.nic.in/handle/123456789/2043?locale=en) - registration of common carriers, goods forwarding notes, goods receipts, and liability framework. Read against each party's actual contractual role.",
  "[CBIC - GST Goods and Services Rates](https://cbic-gst.gov.in/hindi/gst-goods-services-rates.html) - official starting point for GTA GST notifications and forward-charge vs RCM treatment.",
  "[GST e-Way Bill System - Official FAQs](https://docs.ewaybillgst.gov.in/html/faq_new.html) and [e-Way Bill portal docs](https://docs.ewaybillgst.gov.in/) - validity calculation (one day per 200 km or part thereof; 20 km basis for ODC). Confirm current notifications.",
  "Product references: [ZAFTYS](/), [ZAFTYS TMS](/zaftys-tms), [TranZfort](https://tranzfort.com/), [TranZfort marketplace overview](/network/tranzfort), [TranZfort Legal](https://tranzfort.com/legal/), [TranZfort Terms of Service](https://tranzfort.com/terms/). Confirm live product terms and contract scope before reliance.",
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
          title: "Open marketplaces",
          body: "Standard spot FTL, secondary corridors, flexible loading windows, and backhaul discovery when your desk can vet and coordinate.",
          tone: "teal",
        },
        {
          title: "Managed transport",
          body: "Multi-carrier coordination, recurring overflow, exception handling, and single-desk reporting and billing under a clear SLA.",
          tone: "navy",
        },
        {
          title: "Dedicated fleets",
          body: "Predictable daily/weekly volume, repeatable corridors, specialised equipment, or strict plant rotation windows.",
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
      variant: "compare",
      caption: "Three freight sourcing models compared",
      source: "Educational comparison. Confirm legal and commercial scope in each written contract.",
      headers: ["Model", "What it does", "Where it can fit", "Main trade-off"],
      rows: [
        [
          "Open truck-load marketplace",
          "Connects suppliers and truckers so they discover loads, request bookings, and negotiate directly",
          "Standard spot loads, secondary lanes, return freight, and flexible windows",
          "Shipper still verifies, selects, and coordinates the carrier",
        ],
        [
          "Managed transportation",
          "Service provider coordinates carrier sourcing and execution under an agreed operating process",
          "Multi-carrier movements, recurring overflow, exception-heavy operations, single-desk control",
          "Management fee and contractual responsibility must be explicit",
        ],
        [
          "Dedicated contract fleet",
          "Capacity committed to a defined lane, plant, or operating programme",
          "Predictable volume, repeat corridors, specialised assets, strict loading windows",
          "Fixed commitment, utilisation, and contract exit flexibility must be managed",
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
      caption: "What a marketplace does - and does not - automatically solve",
      source: "Confirm live platform terms (for TranZfort: https://tranzfort.com/legal/ and https://tranzfort.com/terms/).",
      items: [
        {
          title: "Where marketplaces help",
          body: "Reach beyond local phonebooks, compare responses on identical specs, spot return-load opportunities, and keep chat/trip stages off scattered threads.",
          tone: "teal",
        },
        {
          title: "What listings do not guarantee",
          body: "Truck reporting, legal suitability for cargo/route, valid driver endorsements, cargo insurance, payment/receipt of freight, or plant SLA compliance.",
          tone: "warm",
        },
        {
          title: "Where TranZfort fits",
          body: "Free Android marketplace matching for truckers and transporters (zero in-app freight commission). Parties agree and settle freight directly; ZAFTYS TMS is the separate paid web path for transporters needing enterprise TMS services.",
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
      source: "A dedicated vehicle incurs fixed cost even when plant dispatch dips below forecast.",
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
      caption: "Total Cost of Sourcing (TCOS): six cost buckets",
      source:
        "TCOS = Freight + Admin + Expected failure + Detention + Cargo risk + Doc & finance. Decision model - not an accounting standard; avoid double-counting.",
      items: [
        { title: "01 Base freight", body: "Agreed transport charge on a consistent rate unit and matched payload." },
        { title: "02 Procurement admin", body: "Internal time finding, vetting, confirming, and coordinating carriers." },
        { title: "03 Expected failure", body: "Probability of non-placement or cancellation multiplied by replacement cost." },
        { title: "04 Detention & delay", body: "Plant queues, missed loading slots, overtime, or customer penalties." },
        { title: "05 Cargo & risk", body: "Expected unrecovered loss from damage, shortage, theft, or non-compliance." },
        { title: "06 Docs & finance", body: "Delayed or incorrect LR/POD, invoice variance, GST gaps, and AP friction." },
      ],
    },
    {
      kind: "image",
      caption: "TCOS decision equation (six cost buckets per load)",
      source: "ZAFTYS Intelligence procurement framework. Avoid double-counting items already inside a freight quote.",
      src: "/images/blog/freight-procurement-tcos-equation.png",
      alt: "Mobile-first square formula card showing Total Cost of Sourcing equals Freight plus Admin plus Failure plus Detention plus Cargo Risk plus Finance",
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
          caption: "Open Marketplace: Rs 31,050/load*",
        },
        {
          src: "/images/blog/freight-procurement-model-managed.png",
          alt: "Managed Transport illustrative card: Rs 31,650 per load (Rs 30,800 all-in rate plus Rs 850 admin and disruption)",
          caption: "Managed Transport: Rs 31,650/load*",
        },
        {
          src: "/images/blog/freight-procurement-model-dedicated.png",
          alt: "Dedicated Fleet illustrative card: Rs 30,700 per load at 100 loads, rising to Rs 40,933 per load if volume drops to 75",
          caption: "Dedicated Fleet: Rs 30,700/load*",
        },
      ],
    },
    {
      kind: "table",
      variant: "compare",
      caption: "Worked example: three ways to source 100 standard FTL loads (hypothetical)",
      source: "Assumptions for demonstrating TCOS arithmetic. Dedicated leads here only while the assumed 100-load monthly volume holds.",
      headers: ["Cost component", "Marketplace-led", "Managed transport", "Dedicated programme"],
      rows: [
        ["Base freight per load", "Rs 30,000", "Rs 30,800", "Rs 29,800"],
        ["Monthly base freight (100 loads)", "Rs 30,00,000", "Rs 30,80,000", "Rs 29,80,000"],
        ["Internal admin cost (illustrative)", "Rs 60,000", "Rs 25,000", "Rs 20,000"],
        ["Managed service / programme cost", "Rs 0", "Rs 40,000", "Rs 55,000"],
        ["Expected disruption cost", "Rs 45,000", "Rs 20,000", "Rs 15,000"],
        ["Illustrative monthly total", "Rs 31,05,000", "Rs 31,65,000", "Rs 30,70,000"],
        ["Illustrative cost per load", "Rs 31,050", "Rs 31,650", "Rs 30,700"],
      ],
    },
    {
      kind: "image",
      caption: "Dedicated fleet break-even monthly loads test (tap to zoom)",
      source: "Break-even monthly loads = Fixed monthly dedicated cost / (Comparable spot cost per load - Dedicated variable cost per load).",
      src: "/images/blog/freight-procurement-breakeven-equation.png",
      alt: "Formula card for break-even monthly loads equal to fixed monthly dedicated cost divided by comparable spot cost per load minus dedicated variable cost per load",
    },
  ],

  "A practical lane-allocation framework": [
    {
      kind: "table",
      caption: "Lane-level sourcing matrix",
      source: "Classify individual lanes by predictability, service criticality, equipment, and internal desk capacity.",
      headers: ["Lane or shipment condition", "Starting sourcing choice", "Why"],
      rows: [
        [
          "Repeat daily volume, stable route, predictable loading",
          "Dedicated fleet or contracted capacity",
          "Supports capacity planning and plant operating familiarity",
        ],
        [
          "Repeat volume with variable daily demand",
          "Managed transport plus contracted base",
          "One desk coordinates planned base and overflow capacity",
        ],
        [
          "Standard FTL, flexible loading window, non-critical delivery",
          "Open marketplace / spot sourcing",
          "Direct discovery and like-for-like rate comparison can suffice",
        ],
        [
          "Seasonal peak or sudden volume spike",
          "Managed overflow and marketplace sourcing",
          "Adds surge capacity without paying year-round fixed fleet cost",
        ],
        [
          "Return load near a truck's delivery point",
          "Marketplace discovery or existing carrier network",
          "Can improve utilisation and trim empty running",
        ],
        [
          "Specialised, high-risk, or permit-dependent cargo",
          "Specialist contracted provider with documented controls",
          "Equipment, route survey, permits, and safety require explicit verification",
        ],
      ],
    },
    {
      kind: "steps",
      caption: "Five-gate lane sourcing decision tree",
      source: "Start at Gate 1 for every priority lane; move down only when the answer is No.",
      items: [
        { title: "Gate 1: Specialised spec?", body: "Yes -> source from a qualified specialist and verify equipment before dispatch." },
        { title: "Gate 2: Recurring predictable volume?", body: "Yes -> test a dedicated or contracted base with the break-even model." },
        { title: "Gate 3: Strict SLA / high failure cost?", body: "Yes -> appoint managed transport with timed escalation and remedies." },
        { title: "Gate 4: Standard FTL & flexible window?", body: "Yes -> publish to an open marketplace and compare like-for-like responses." },
        { title: "Gate 5: Can your desk vet & close?", body: "No -> budget managed coordination; a free listing is not a free movement." },
      ],
    },
    {
      kind: "image",
      caption: "Visual decision tree board (tap to zoom)",
      source: "Printable reference version of the five procurement gates.",
      src: "/images/blog/freight-procurement-decision-tree.png",
      alt: "Five-gate procurement decision tree routing lanes across specialist carrier, dedicated fleet, managed transport, open marketplace, and internal coordination check",
    },
  ],

  "The carrier and shipment verification checklist": [
    {
      kind: "table",
      caption: "Pre-dispatch verification checklist (vehicle, cargo, commercial)",
      source: "A digital profile or photo of a document is not a substitute for operational verification.",
      headers: ["Control layer", "Mandatory checks before confirmation / loading"],
      rows: [
        [
          "Vehicle and driver",
          "Registration matches physical truck and booking; valid fitness, permit, and insurance; class and legal payload fit cargo/route; valid commercial DL and Hazchem endorsement where applicable; body, tyres, tarpaulin, lashing points, and safety gear inspected.",
        ],
        [
          "Cargo and route",
          "Accurate commodity and weight; loading/unloading gear confirmed; axle and GVW limits respected; bridge limits, city entry windows, and permits checked; seals, temperature, lashing, escort, or ODC survey documented.",
        ],
        [
          "Commercial & trip evidence",
          "Freight rate and unit recorded; advance, balance, and due dates agreed; detention, cancellation, waiting, and extra-km rules written; LR/consignment note, POD, shortage/damage process, and breakdown escalation contacts fixed.",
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
      caption: "10-step freight procurement workflow (indent to lane scorecard)",
      source: "Keeping one shipment reference across dispatch, transit, POD, and audit eliminates parallel spreadsheets.",
      items: [
        { title: "01 Create indent", body: "Record origin, destination, cargo, net weight, body type, and loading slot." },
        { title: "02 Pick channel", body: "Apply lane policy: dedicated, managed, or open marketplace." },
        { title: "03 Compare quotes", body: "Compare only matched payload, body type, date, rate unit, and terms." },
        { title: "04 Verify carrier", body: "Check vehicle, driver, documents, and route rules before confirmation." },
        { title: "05 Confirm booking", body: "Lock rate, advance, balance, cancellation, detention, and escalation." },
        { title: "06 Loading proof", body: "Capture weighment, LR/consignment note, seal, and loading photos." },
        { title: "07 Monitor exceptions", body: "Log late reporting, breakdown, route deviation, or transshipment." },
        { title: "08 Close trip", body: "Capture stamped POD, shortage/damage remarks, and delivery time." },
        { title: "09 Audit bill", body: "Match agreed rate, approved extras, trip evidence, and GST docs." },
        { title: "10 Update scorecard", body: "Record placement, OTD, PTKM, empty km, and POD closure time." },
      ],
    },
    {
      kind: "image",
      caption: "Visual workflow board (tap to zoom)",
      source: "One shipment reference across sourcing, dispatch, transit, delivery proof, and audit.",
      src: "/images/blog/freight-procurement-10-step-workflow.png",
      alt: "Ten-step snake workflow diagram from 01 Create indent through Pick channel, Compare quotes, Verify carrier, Confirm order, Loading proof, Track exceptions, Close trip, Audit bill, to 10 Lane scorecard",
    },
    {
      kind: "callout",
      caption: "Ecosystem product roles and honest boundaries",
      source: "Confirm live product features and written contract scope before assuming any automation.",
      items: [
        {
          title: "ZAFTYS TMS (web)",
          body: "Web-based transport management product for shared indents, carrier allocation, trip status, documents, exceptions, and settlement records.",
          tone: "navy",
        },
        {
          title: "ZAFTYS transportation",
          body: "Service path for businesses needing transport capacity, contract logistics, and operational coordination.",
          tone: "teal",
        },
        {
          title: "Product boundary",
          body: "TranZfort is a separate mobile marketplace. Do not describe marketplace-to-TMS publishing, automated ERP links, live tracking, guaranteed placement, or auto-payment as live unless tested and confirmed in production and contract.",
          tone: "warm",
        },
      ],
    },
  ],

  "Measure procurement performance by lane": [
    {
      kind: "table",
      caption: "Nine-metric monthly lane procurement scorecard",
      source: "Apply identical denominators across contracted, managed, and marketplace trips.",
      headers: ["KPI", "Suggested definition", "Why it matters"],
      rows: [
        ["Placement rate", "Confirmed vehicles that report as required / vehicles required", "Shows sourcing reliability"],
        ["On-time reporting", "Vehicles reporting within agreed window / vehicles due", "Measures loading readiness"],
        ["On-time delivery", "Deliveries within agreed delivery window / completed trips", "Measures customer service"],
        ["Freight per tonne-km", "Freight cost / (net tonnes x distance in km)", "Normalises cost across payload and distance"],
        ["Empty-km ratio", "Empty km / total vehicle km", "Flags utilisation and backhaul potential"],
        ["Detention hours", "Time beyond agreed free time at loading / unloading", "Exposes plant and carrier delay"],
        ["Document closure time", "Time from delivery to complete POD / document set", "Shows billing readiness"],
        ["Freight invoice variance", "Approved expected charge minus submitted bill", "Catches rate and accessorial leakage"],
        ["Damage / shortage rate", "Trips with substantiated damage or shortage / completed trips", "Tracks physical cargo outcomes"],
      ],
    },
  ],

  "A 30-day freight procurement review": [
    {
      kind: "timeline",
      caption: "Four-week evidence-led lane review plan",
      source: "Start with priority corridors instead of rewriting every plant lane at once.",
      items: [
        {
          phase: "WEEK 1",
          title: "Build the lane baseline",
          body: "Export 60-90 days of dispatches; group by origin, destination, cargo, and body; log actual freight, waiting, cancels, and POD lag.",
        },
        {
          phase: "WEEK 2",
          title: "Segment the lanes",
          body: "Separate predictable core lanes, high failure-cost lanes, specialist cargo, backhaul opportunities, and lanes your team can manage directly.",
        },
        {
          phase: "WEEK 3",
          title: "Run controlled comparisons",
          body: "Test existing contract, direct marketplace, managed quote, and dedicated proposal on identical specs and periods - never mix standby inclusions.",
        },
        {
          phase: "WEEK 4",
          title: "Approve the lane playbook",
          body: "Lock primary and backup channels, verification owner, placement cut-off, escalation contact, required docs, accessorial rules, and KPI owner.",
        },
      ],
    },
  ],

  "Freight procurement audit: 20 questions for logistics and procurement teams": [
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point freight procurement audit matrix (score 0-5 per item; max 100)",
      source: "Internal diagnostic only (0 = not in place, 5 = consistently applied and evidenced) - not an industry benchmark.",
      headers: ["#", "Domain", "Audit question", "Score (0-5)"],
      rows: [
        ["01", "Lane strategy", "Are lanes classified by volume predictability and service criticality?", ""],
        ["02", "Lane strategy", "Is the dedicated-fleet decision supported by utilisation data?", ""],
        ["03", "Lane strategy", "Are spot and marketplace loads limited to suitable shipment types?", ""],
        ["04", "Lane strategy", "Is overflow capacity defined before peak periods?", ""],
        ["05", "Lane strategy", "Are return-load opportunities measured rather than assumed?", ""],
        ["06", "Commercial control", "Are quotes compared using the same rate unit and payload?", ""],
        ["07", "Commercial control", "Are tolls, detention, loading, unloading, and extra km clearly treated?", ""],
        ["08", "Commercial control", "Are advance and balance terms recorded before dispatch?", ""],
        ["09", "Commercial control", "Are cancellation and replacement rules documented?", ""],
        ["10", "Commercial control", "Are actual freight bills reconciled against agreed rates?", ""],
        ["11", "Carrier & cargo", "Are vehicle and driver documents checked before loading?", ""],
        ["12", "Carrier & cargo", "Are payload, axle, and route restrictions checked?", ""],
        ["13", "Carrier & cargo", "Are special cargo requirements documented before sourcing?", ""],
        ["14", "Carrier & cargo", "Is there a clear breakdown and late-reporting escalation process?", ""],
        ["15", "Carrier & cargo", "Are LR, POD, seal, and shortage/damage records retained?", ""],
        ["16", "Digital & KPI", "Can the team trace an indent from request through delivery?", ""],
        ["17", "Digital & KPI", "Are placement and on-time metrics defined consistently?", ""],
        ["18", "Digital & KPI", "Are empty kilometres and detention reviewed by lane?", ""],
        ["19", "Digital & KPI", "Can finance match the freight bill to trip evidence?", ""],
        ["20", "Digital & KPI", "Does management review sourcing-channel performance monthly?", ""],
      ],
    },
    {
      kind: "callout",
      caption: "Score interpretation (internal diagnostic)",
      source: "Use as a baseline across plants, then re-score after your 30-day review.",
      items: [
        {
          title: "80 - 100: Strong discipline",
          body: "Core controls hold. Focus on lane-level TCOS optimisation, backhaul testing, and monthly variance reviews.",
          tone: "teal",
        },
        {
          title: "50 - 79: Partial control",
          body: "Standardise KPI denominators, carrier document checks, and timed non-placement escalation across desks.",
          tone: "navy",
        },
        {
          title: "0 - 49: High exposure",
          body: "Start with one shipment ledger, pre-loading vehicle/driver checks, and freight-bill reconciliation against agreed orders.",
          tone: "warm",
        },
      ],
    },
  ],
};
