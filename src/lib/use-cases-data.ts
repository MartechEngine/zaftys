import { paths } from "@/lib/site-paths";

export type UseCaseWorkflowStep = {
  stage: string;
  before: string;
  after: string;
};

export type UseCaseFaq = {
  question: string;
  answer: string;
};

export type UseCaseDef = {
  slug: string;
  iconKey: "truck" | "branch" | "broker" | "bilty" | "factory" | "route";
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  summary: string;
  transformation: string;
  hubs: string;
  priceAnchor: string;
  stackPills: readonly string[];
  pains: readonly string[];
  solutions: readonly string[];
  workflow: readonly UseCaseWorkflowStep[];
  costBreakdown: {
    zaftysLine: string;
    legacyLine: string;
    highlight: string;
  };
  media: {
    src: string;
    videoSrc?: string;
    caption: string;
  };
  freeTools: readonly { label: string; to: string; blurb: string }[];
  faqs: readonly UseCaseFaq[];
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
};

export const useCaseList: readonly UseCaseDef[] = [
  {
    slug: "sme-transporters",
    iconKey: "truck",
    title: "10–50 Truck SME Transporters",
    shortTitle: "10–50 Truck Fleets",
    seoTitle: "TMS for 10-50 Truck Transporters India | ZAFTYS",
    seoDescription:
      "Replace WhatsApp and Excel with $0/mo Solo ZAFTYS TMS + unlimited local NAN-C AI (or $79/mo Domestic Team / $179/mo EXIM Team for 5 seats + Cloud AI + BYOK): dispatch board, Print Studio, fleet care, and TranZfort overflow.",
    eyebrow: "Moving Off WhatsApp & Excel",
    summary:
      "Built for fleet owners and transport offices across hubs like Nagpur, Amravati, Raipur, Pune, and Indore who outgrew spreadsheets but refuse ₹25,000+/mo enterprise ERP bloat.",
    transformation: "Scattered WhatsApp groups & 45-day billing delays → 1 dispatch board, instant 3-copy LR, and same-week GST billing.",
    hubs: "Nagpur · Amravati · Raipur · Indore · Pune",
    priceAnchor: "$0 Solo · $79/mo Domestic Team",
    stackPills: ["ZAFTYS TMS", "Print Studio", "Offline NAN-C", "One-Push TranZfort"],
    pains: [
      "Trip status, driver advances, and truck availability trapped in personal WhatsApp chats",
      "Missed RC, fitness, insurance, and permit renewals causing avoidable highway fines",
      "30 to 45-day billing delays waiting for paper biltys and PODs to return to the office",
      "Losing peak shipper indents when own trucks are busy because overflow takes too many calls",
    ],
    solutions: [
      "Start $0/mo forever for 1 user + unlimited local NAN-C AI, or scale to $79/mo Domestic Team (5 seats + Cloud AI + BYOK) — zero per-trip commissions",
      "A4 & Thermal 3-copy LR/Bilty Print Studio + public shipment tracking links for shippers",
      "Fleet compliance expiry alerts, maintenance work orders, and offline NAN-C POD OCR on 4–12GB RAM phones",
      "Live One-Push Overflow: push unallocated indents straight from ZAFTYS TMS to 0%-commission TranZfort",
    ],
    workflow: [
      {
        stage: "1. Indent & Allotment",
        before: "Munshi scribbles orders in a diary and calls 12 drivers on personal phones.",
        after: "Indent logged in ZAFTYS TMS; assign own truck or push overflow to TranZfort in 1 click.",
      },
      {
        stage: "2. LR / Bilty & Gate Exit",
        before: "Handwritten carbon bilty book with arithmetic errors and missing GST Rule 54 text.",
        after: "Print branded 3-copy A4/Thermal LR from Print Studio tied directly to the trip ID.",
      },
      {
        stage: "3. Highway Transit",
        before: "Shipper calls 6 times a day asking where the truck is; signal drops break cloud apps.",
        after: "Share 1 public tracking link; drivers & desk query offline-ready NAN-C at ₹0 token burn.",
      },
      {
        stage: "4. POD & GST Billing",
        before: "Wait weeks for physical POD to return before accounts can re-type an invoice.",
        after: "NAN-C extracts POD photo details with human approval; 1-click GST invoice & party ledger.",
      },
    ],
    costBreakdown: {
      zaftysLine: "$0/mo Solo (1 user + local NAN-C) · $79/mo Domestic Team (5 seats + Cloud AI + BYOK) · TranZfort $0",
      legacyLine: "₹18,000–₹35,000/mo legacy ERP + per-truck fees + paid AI add-ons",
      highlight: "Save ₹1.8L–₹3.5L/year while cutting billing cycle time from 45 days to under 7 days.",
    },
    media: {
      src: "/images/tms/2026-dispatch-board.webp",
      videoSrc: "/media/use-case-sme-transporters.webm",
      caption: "ZAFTYS TMS Dispatch Board · own fleet + One-Push TranZfort overflow",
    },
    freeTools: [
      { label: "Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, blurb: "Benchmark per-trip diesel, toll & margin before quoting." },
      { label: "Trip Profit & P&L Calculator", to: paths.tools.tripProfitCalculator, blurb: "Check net monthly profit per truck with empty return %." },
      { label: "Free Online LR / Bilty Maker", to: paths.tools.lrBiltyGenerator, blurb: "Generate a 3-copy printable LR PDF with zero login." },
    ],
    faqs: [
      {
        question: "Do I need an IT team to move my 15–40 truck office off WhatsApp and Excel?",
        answer: "No. Our Amravati onboarding desk sets up your company logo, LR number series, truck registry, and 5 staff seats in under a day. Your team can run on Cloud Web, Windows/Mac Desktop, or Android.",
      },
      {
        question: "Are there any per-truck or per-trip fees as my fleet grows?",
        answer: "Zero per-trip commissions. Solo TMS + unlimited local NAN-C AI is $0/mo forever; Domestic Team ($79/mo) and International EXIM Team ($179/mo) include 5 seats + Cloud AI + BYOK, with extra seats at $15/$19/mo or +25 live GPS vehicle Fleet Packs at $25/mo.",
      },
    ],
    primaryCta: { label: "See $0 Solo & Team Pricing", to: paths.pricing },
    secondaryCta: { label: "Book 15-Min Live Demo", to: `${paths.contact}?intent=demo&useCase=sme-transporters` },
  },
  {
    slug: "multi-branch-dispatch",
    iconKey: "branch",
    title: "Multi-Branch Transport Offices",
    shortTitle: "Multi-Branch Offices",
    seoTitle: "Multi-Branch Transport Dispatch Software India | ZAFTYS",
    seoDescription:
      "Coordinate branch-wise LR number series, role-based dispatch boards, and centralized party billing across Pune, Bhiwandi, Ahmedabad, and Surat hubs.",
    eyebrow: "Branch Control & Role Permissions",
    summary:
      "Keep head-office billing, branch dispatchers, and yard supervisors aligned across major transport nagars (Bhiwandi, Pune Chakan, Ahmedabad, Surat, Chennai, Bengaluru) on one shared workspace.",
    transformation: "Duplicate LR numbers & disconnected branch spreadsheets → Unified HQ ledger, branch-scoped LR series, and real-time margin control.",
    hubs: "Bhiwandi · Pune Chakan · Ahmedabad · Surat · Bengaluru",
    priceAnchor: "$79/mo Team + $15/extra seat",
    stackPills: ["Role-Based Seats", "Branch LR Series", "Central GST Ledger", "Offline Desktop App"],
    pains: [
      "Duplicate LR numbers and inconsistent freight rate cards across branches",
      "No real-time HQ view of branch-level margin, detention, or pending PODs",
      "Transport Nagar Wi-Fi drops halting branch bilty printing during peak evening dispatch",
      "Per-truck enterprise licensing that punishes multi-branch expansion",
    ],
    solutions: [
      "Role-based access with branch-scoped LR prefixes, sequential series, and centralized audit logs",
      "Offline-resilient Windows/Mac Desktop App keeps A4/Thermal bilty printing live during Wi-Fi drops",
      "Add extra branch seats at ₹399/seat/mo and fleet blocks at ₹799/mo (+25 trucks)",
      "Unified party ledger, GST 5% RCM / 18% FCM billing, TDS 194C, and Tally export workflow",
    ],
    workflow: [
      {
        stage: "1. Branch Indent Intake",
        before: "Each branch quotes off outdated WhatsApp rate sheets without HQ visibility.",
        after: "Branch managers log indents under role-scoped permissions with live HQ oversight.",
      },
      {
        stage: "2. Branch-Scoped Bilty Print",
        before: "Manual pre-printed books cause duplicate LR numbers and audit reconciliation chaos.",
        after: "Auto-incremented branch prefixes (e.g., BWD-26-0041, PUNE-26-0118) printed locally.",
      },
      {
        stage: "3. Exception & Detention Escalation",
        before: "HQ learns about plant detention or short delivery 20 days later during billing.",
        after: "Live exception queues + NAN-C summaries flag delayed trips and missing PODs daily.",
      },
      {
        stage: "4. Centralized HQ Billing",
        before: "Accounts chases 5 branches on phone every month-end to compile GST invoices.",
        after: "Head office closes consolidated party invoices and GST 5% RCM / 18% FCM from one ledger.",
      },
    ],
    costBreakdown: {
      zaftysLine: "$79/mo Domestic Team (5 seats) + $15/mo per extra seat · Unlimited branches · Enterprise from $399/mo",
      legacyLine: "₹40,000–₹75,000/mo multi-branch ERP + annual AMC + per-branch server setup",
      highlight: "Run 3–5 branches with 10 seats for under ₹5,000/month — single GST invoice via annual plan.",
    },
    media: {
      src: "/images/tms/2026-shipments-lifecycle.webp",
      videoSrc: "/media/use-case-multi-branch-dispatch.webm",
      caption: "ZAFTYS TMS Shipments Lifecycle · multi-branch control & exception queues",
    },
    freeTools: [
      { label: "GTA GST 5% RCM vs 18% FCM Guide", to: "/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide", blurb: "Verify inter-state IGST vs intra-state CGST/SGST rules." },
      { label: "Diesel Escalation Clause Calculator", to: paths.tools.dieselEscalationCalculator, blurb: "Standardize fuel surcharge adjustments across branches." },
      { label: "Free Online LR / Bilty Maker", to: paths.tools.lrBiltyGenerator, blurb: "Preview 3-copy branch LR formatting instantly." },
    ],
    faqs: [
      {
        question: "Can each branch have its own LR prefix while HQ sees all billing?",
        answer: "Yes. Print Studio supports branch-wise prefixes, logos, and sequential numbering while rolling every trip and party ledger into one centralized head-office view.",
      },
      {
        question: "What happens if internet drops at our Bhiwandi or Chakan booking counter?",
        answer: "Our downloadable Desktop App and offline-ready NAN-C keep dispatch lookups and local A4/Thermal bilty printing running smoothly and sync cleanly once Wi-Fi returns.",
      },
    ],
    primaryCta: { label: "Book Multi-Branch Demo", to: `${paths.contact}?intent=demo&useCase=multi-branch` },
    secondaryCta: { label: "Compare Pricing", to: paths.pricing },
  },
  {
    slug: "brokerage-overflow-network",
    iconKey: "broker",
    title: "Freight Brokers & Market-Truck Execution",
    shortTitle: "Brokers & Overflow",
    seoTitle: "Brokerage & Overflow Truck Dispatch Software India | ZAFTYS",
    seoDescription:
      "Pair ZAFTYS TMS with 0%-commission TranZfort (20 free loads/day) via live One-Push Overflow to source verified market trucks and keep 10–24% margin.",
    eyebrow: "Live One-Push TMS → TranZfort Overflow",
    summary:
      "Run contracted shipper indents inside ZAFTYS TMS and push peak overflow straight to the 0%-commission TranZfort marketplace in one click — without losing trip visibility or margin.",
    transformation: "10–24% middleman margin leakage & double data entry → 1-click overflow push to 0%-commission TranZfort with verified truckers.",
    hubs: "Pan-India Industrial & Port Corridors",
    priceAnchor: "$0 Solo TMS + $0 TranZfort",
    stackPills: ["One-Push Overflow", "TranZfort (0%)", "20 Free Loads/Day", "VAHAN & FASTag Add-ons"],
    pains: [
      "Unverified trucks from random WhatsApp groups risking fake-truck (farzi gaadi) fraud",
      "Losing 10–24% to layered broker cuts and forced marketplace memberships",
      "Re-typing the same load details twice across dispatch sheets and load boards",
      "Zero visibility once an overflow load is handed to an outside market truck",
    ],
    solutions: [
      "Live One-Push Overflow: push open loads directly from ZAFTYS TMS to TranZfort in 1 click",
      "0% commission forever on TranZfort — post up to 20 loads/day free with 2 to 30-day validity",
      "In-app chat with embedded load cards, KYC/RC review, plus optional VAHAN (₹299) & FASTag (₹499/mo) packs",
      "Own vs Network labeling, public tracking links, and clean ePOD close-out on every market truck",
    ],
    workflow: [
      {
        stage: "1. Contract Indent Lands",
        before: "Own fleet is full; dispatcher panics and blasts 8 WhatsApp groups.",
        after: "Mark indent as Overflow in ZAFTYS TMS and click One-Push to TranZfort.",
      },
      {
        stage: "2. Direct Trucker Matching",
        before: "Layered commission agents take 10–24% margin and send unverified papers.",
        after: "Receive direct bids on TranZfort (0% commission) with KYC/RC docs inside in-app chat.",
      },
      {
        stage: "3. Booking & LR Issuance",
        before: "Rate confusion and missing driver details delay gate entry.",
        after: "Approve booking in 1 click; issue LR & track trip inside ZAFTYS TMS under Network label.",
      },
      {
        stage: "4. ePOD & Settlement",
        before: "Chasing outside drivers for POD photos to release balance payment.",
        after: "Driver uploads LR/POD photo in TranZfort; accounts settles balance and bills shipper fast.",
      },
    ],
    costBreakdown: {
      zaftysLine: "$0 commission on TranZfort (always free) + $0 Solo ZAFTYS TMS (or $79/mo Domestic / $179/mo EXIM Team)",
      legacyLine: "10–24% brokerage leakage per trip + paid load-board memberships",
      highlight: "Saving just 5% margin on two ₹40,000 FTL loads pays for an entire month of ZAFTYS TMS.",
    },
    media: {
      src: "/images/tms/2026-fleet-hub.webp",
      videoSrc: "/media/use-case-brokerage-overflow-network.webm",
      caption: "ZAFTYS TMS + TranZfort · live One-Push Overflow & market truck execution",
    },
    freeTools: [
      { label: "Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, blurb: "Reality-check market truck quotes against diesel + toll floors." },
      { label: "32ft SXL / MXL Load Calculator", to: paths.tools.container32ftCalculator, blurb: "Match the right container chassis before posting overflow." },
      { label: "e-Way Bill Validity Calculator", to: paths.tools.ewayBillValidityCalculator, blurb: "Check legal transit clock & 8-hr extension windows." },
    ],
    faqs: [
      {
        question: "Is TranZfort really 0% commission for overflow loads?",
        answer: "Yes. TranZfort is strictly 0% commission with zero listing fees, zero search fees, and zero forced memberships. You can post up to 20 loads/day free with 2 to 30-day validity.",
      },
      {
        question: "Do I have to re-enter my TMS load into TranZfort manually?",
        answer: "No. One-Push Overflow is live — push open loads directly from your ZAFTYS TMS dispatch board to TranZfort with one click.",
      },
    ],
    primaryCta: { label: "Explore TranZfort (0% Commission)", to: paths.network.tranzfort },
    secondaryCta: { label: "See ZAFTYS TMS + One-Push", to: paths.technology.tms },
  },
  {
    slug: "bilty-billing-operations",
    iconKey: "bilty",
    title: "Bilty-Heavy & Billing-Intensive Operations",
    shortTitle: "Bilty & GST Billing",
    seoTitle: "Bilty & Freight Billing Automation Software India | ZAFTYS",
    seoDescription:
      "Automate A4/Thermal 3-copy LR/Bilty printing, ePOD capture, NAN-C OCR, GST 5% RCM vs 18% FCM rules, and TDS 194C freight billing in ZAFTYS Print Studio.",
    eyebrow: "Print Studio + NAN-C OCR + GST",
    summary:
      "Designed for high-volume dispatch and accounts desks where every handwritten bilty error, missing POD, or GST mismatch delays shipper payments by weeks.",
    transformation: "Carbon bilty books & manual invoice re-entry → Branded A4/Thermal 3-copy Print Studio + NAN-C OCR + 1-click GST billing.",
    hubs: "Bhiwandi · Surat · Ahmedabad · Ludhiana · Jaipur",
    priceAnchor: "$0 Solo Print Studio · $79/mo Team",
    stackPills: ["A4 & Thermal Print Studio", "NAN-C POD OCR", "GST 5% RCM / 18% FCM", "Free LR Maker"],
    pains: [
      "Handwritten biltys with arithmetic errors and missing CGST Rule 54 declarations",
      "Manual re-entry of LR data into freight bills, party ledgers, and Tally",
      "Unreconciled diesel escalations, detention claims, and short-delivery deductions",
      "Accounts teams spending hours typing details from blurry WhatsApp POD photos",
    ],
    solutions: [
      "Branded 3-copy A4 & Thermal LR/Bilty Print Studio linked directly to trip & party records",
      "Unlimited free local NAN-C AI extracts consignor, LR/BL number, weight, and POD remarks with human approval (+ Cloud AI & BYOK on Team)",
      "Built-in Paid / To-Pay / TBB, HSN 996511, 5% RCM vs 18% Forward Charge, and TDS 194C workflows",
      "Free no-login LR / Bilty PDF & PNG Maker available right now for instant testing",
    ],
    workflow: [
      {
        stage: "1. Instant 3-Copy LR Print",
        before: "Staff hand-writes Consignor, Consignee, and Driver copies with carbon paper.",
        after: "Print branded 3-copy A4, 2-up A5, or Thermal LR with auto sequential numbering.",
      },
      {
        stage: "2. Statutory GST Compliance",
        before: "Shipper AP rejects invoice over wrong RCM/FCM declaration or missing SAC 996511.",
        after: "Configurable CGST Rule 54 templates enforce 5% RCM vs 18% FCM automatically.",
      },
      {
        stage: "3. NAN-C POD Extraction",
        before: "Billing clerk manually reads 40 WhatsApp POD photos and types remarks into Excel.",
        after: "NAN-C extracts POD fields & shortage notes for 1-click human approval and audit log.",
      },
      {
        stage: "4. 1-Click Party Invoice",
        before: "Data re-typed a third time to generate monthly freight bills and party ledgers.",
        after: "Approved LRs convert straight into GST invoices and reconciled party ledgers.",
      },
    ],
    costBreakdown: {
      zaftysLine: "$0 Free Online LR & EXIM Makers · $0 Solo Print Studio + Local NAN-C · $79/mo Domestic / $179/mo EXIM Team",
      legacyLine: "₹15,000+/mo billing software + separate OCR tool + manual clerk overtime",
      highlight: "Eliminate double data entry and get shipper invoices approved on the first submission.",
    },
    media: {
      src: "/images/tms/2026-billing-gst.webp",
      videoSrc: "/media/use-case-bilty-billing-operations.webm",
      caption: "ZAFTYS Print Studio & GST Billing · LR-to-Invoice automation",
    },
    freeTools: [
      { label: "Free Online LR / Bilty PDF Maker", to: paths.tools.lrBiltyGenerator, blurb: "Generate branded 3-copy LR PDF & PNG with zero login." },
      { label: "GTA GST 5% RCM vs 18% FCM Guide", to: "/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide", blurb: "Compare tax outflow and ITC eligibility side by side." },
      { label: "Diesel Escalation Calculator", to: paths.tools.dieselEscalationCalculator, blurb: "Compute exact contract fuel adjustment lines for invoices." },
    ],
    faqs: [
      {
        question: "Can I test ZAFTYS bilty formatting before moving to the Team plan?",
        answer: "Yes — open our Free Online LR / Bilty Maker (/free-tools/lr-bilty-generator) with zero login to generate 3-copy A4 and 2-up Half-A4 PDFs or PNGs right in your browser.",
      },
      {
        question: "Does Print Studio support Thermal printers as well as A4 laser printers?",
        answer: "Yes. Print Studio inside ZAFTYS TMS supports A4 3-copy, 2-up A5, and thermal printer layouts with branch-wise logos and number series.",
      },
    ],
    primaryCta: { label: "Try Free LR / Bilty Maker", to: paths.tools.lrBiltyGenerator },
    secondaryCta: { label: "Explore Print Studio", to: paths.documents },
  },
  {
    slug: "industrial-shippers",
    iconKey: "factory",
    title: "Industrial Shippers & Plant Dispatch Heads",
    shortTitle: "Industrial Shippers",
    seoTitle: "3PL & Contract Logistics + Shipper Portal India | ZAFTYS",
    seoDescription:
      "Asset-backed 3PL & contract FTL for cement, steel, mining, and manufacturing plants. Owned fleet first, labeled network overflow, axle discipline, and live TMS ePOD portal.",
    eyebrow: "Asset-Backed 3PL + Shipper Portal",
    summary:
      "Built for plant logistics heads and procurement teams in cement, steel, coal/mining, chemicals, and manufacturing who need axle-compliant trucks, gate-window discipline, and live ePOD visibility.",
    transformation: "Missed plant gate windows & silent broker switching → Owned fleet first, labeled partner overflow, GST billing, and live TMS portal.",
    hubs: "Surat-Hazira · Nagpur · Chandrapur · Pune · Mumbai · Kolkata · JNPT · Mundra",
    priceAnchor: "Contract / Per-Trip FTL + Free Shipper Visibility",
    stackPills: ["Owned Fleet First", "Labeled Network", "Shipper Portal & ePOD", "GST Compliant 3PL"],
    pains: [
      "Brokers silently substituting unverified market trucks that fail plant gate or axle checks",
      "Missed plant loading windows and weighbridge bottlenecks causing ₹5,000–₹15,000/day detention",
      "Zero live shipment visibility — dispatchers calling transporters all day for truck locations",
      "Delayed freight reconciliation and GST 2B mismatches from informal transport vendors",
    ],
    solutions: [
      "One Amravati operational desk: owned heavy fleet first, labeled verified partner overflow when peaks hit",
      "Strict axle/GVW compliance (10W–18W haulage, 40T–55T trailers, 32ft SXL/MXL containers, tippers)",
      "Live Shipper Portal & public tracking links via ZAFTYS TMS with digital ePOD on every contracted trip",
      "Formal GST-compliant billing through ZAFTYS Logistics Solutions Pvt Ltd with diesel-clause clarity",
    ],
    workflow: [
      {
        stage: "1. Contract or Spot Indent",
        before: "Splitting volume across 10 uncoordinated brokers with zero SLA accountability.",
        after: "Place recurring or spot indents with one named ZAFTYS desk — Own vs Network confirmed upfront.",
      },
      {
        stage: "2. Axle & Gate Compliance",
        before: "Wrong body class or expired RC stalls trucks at the plant gate and weighbridge.",
        after: "Pre-verified vehicles matched to MoRTH axle limits, coil cradles, or sealed container specs.",
      },
      {
        stage: "3. Live Portal Visibility",
        before: "Customers escalate delays because nobody knows real-time truck ETA.",
        after: "Plant and dealer teams view live GPS status and milestones on ZAFTYS TMS without phone chases.",
      },
      {
        stage: "4. Clean ePOD & GST Close-Out",
        before: "Shortage disputes and missing LRs hold up month-end AP reconciliation.",
        after: "Digital ePOD attached to every trip record with clean GST-compliant invoicing.",
      },
    ],
    costBreakdown: {
      zaftysLine: "Contracted FTL / Dedicated Fleet rates with ZAFTYS TMS shipper visibility & ePOD included",
      legacyLine: "Hidden spot-market surcharges + plant detention penalties + manual AP audit overhead",
      highlight: "One commercial relationship across Maharashtra, Gujarat, West Bengal, and South India corridors.",
    },
    media: {
      src: "/images/tms/2026-live-map.webp",
      caption: "ZAFTYS TMS Live Map · real-time shipper visibility on contracted industrial lanes",
    },
    freeTools: [
      { label: "India Axle Load & GVW Checker", to: paths.tools.axleLoadCalculator, blurb: "Verify MoRTH legal payload limits across 44 Indian truck models." },
      { label: "32ft Container Load & CFT Calculator", to: paths.tools.container32ftCalculator, blurb: "Size SXL vs MXL vs HQ containers before indenting." },
      { label: "Diesel Escalation Calculator", to: paths.tools.dieselEscalationCalculator, blurb: "Audit monthly contract fuel surcharge clauses cleanly." },
    ],
    faqs: [
      {
        question: "How do I know if my plant load is running on a ZAFTYS owned truck or a partner truck?",
        answer: "We confirm Own vs Network before allotment and keep both explicitly labeled inside ZAFTYS TMS — never silently blended.",
      },
      {
        question: "Which industrial corridors does the ZAFTYS Freight Desk cover?",
        answer: "Regular FTL and contract corridors include Surat-Hazira to Nagpur/Chandrapur, Pune round-trips, Mumbai-Kolkata, Haldia westbound, JNPT/Mundra EXIM container lanes, and South India.",
      },
    ],
    primaryCta: { label: "Explore 3PL & Freight Desk", to: paths.logistics.hub },
    secondaryCta: { label: "View Active Corridors", to: paths.logistics.corridors },
  },
  {
    slug: "return-load-truckers",
    iconKey: "route",
    title: "Fleet Owners & Highway Truckers (Return Loads)",
    shortTitle: "Truckers & Return Loads",
    seoTitle: "Free Return Load App for Truckers India | 0% Commission | TranZfort",
    seoDescription:
      "Stop losing 10-24% to hidden broker cuts. Find direct commercial return loads across India at 0% commission on the TranZfort Android app with Hindi/English voice.",
    eyebrow: "0% Commission · Direct Return Loads",
    summary:
      "Built for independent truck owners, 2–15 truck operators, and highway drivers tired of paying 10–24% brokerage cuts or running empty return legs after unloading.",
    transformation: "Empty return kilometres & 10–24% dalal commissions → Direct shipper loads at 0% commission on any mid-range Android phone.",
    hubs: "All-India National Highways & Transport Nagars",
    priceAnchor: "0% Commission · ₹0 Forever",
    stackPills: ["TranZfort Android (₹0)", "0% Commission", "In-App Chat Load Cards", "Hindi/English Voice TTS"],
    pains: [
      "Losing 10–24% of hard-earned freight revenue to layered roadside brokers and hidden margins",
      "Running empty return kilometres or waiting 2–3 days at transport nagars for a backhaul load",
      "Forced annual app memberships and listing fees just to view shipper phone numbers",
      "Complex English-only apps that lag on mid-range 4GB Android phones on highway networks",
    ],
    solutions: [
      "Strictly 0% commission forever — zero search fees, zero booking fees, zero forced memberships",
      "Direct shipper & verified supplier loads with route distance, weight, and rate pinned in chat cards",
      "Built for mid-range Android phones with Hindi & English voice read-aloud (TTS) and LR/POD photo upload",
      "Scale cleanly into ZAFTYS TMS + offline NAN-C (4–12GB RAM) whenever your fleet grows past 10 trucks",
    ],
    workflow: [
      {
        stage: "1. Browse Direct Loads Free",
        before: "Paying dalals or buying expensive app subscriptions just to see available loads.",
        after: "Open TranZfort Android and filter verified corridor loads at ₹0 cost.",
      },
      {
        stage: "2. Chat with Embedded Load Card",
        before: "Confusing phone calls and WhatsApp forward chains with missing rate/weight details.",
        after: "Message the supplier directly with route, tonnage, and rate pinned in one card.",
      },
      {
        stage: "3. Direct Booking Approval",
        before: "Middlemen take 10–24% cut before confirming the trip.",
        after: "Get direct booking approval with 0% commission — keep 100% of your negotiated rate.",
      },
      {
        stage: "4. Trip Proof & Next Backhaul",
        before: "Stranded empty at destination waiting for a return load.",
        after: "Upload LR/POD photo in-app and line up your next return leg before unloading.",
      },
    ],
    costBreakdown: {
      zaftysLine: "₹0 forever on TranZfort Android — 0% commission, zero forced memberships",
      legacyLine: "10–24% broker cut per trip (₹4,000–₹10,000 lost on every single long-haul load)",
      highlight: "Keep ₹30,000–₹80,000+ extra net profit per truck every year by cutting middleman leakage.",
    },
    media: {
      src: "/images/blog/tranzfort-walkthrough/06-in-app-chat.png",
      caption: "TranZfort Android · in-app chat with embedded load card & 0% commission",
    },
    freeTools: [
      { label: "Truck Trip Profit Calculator", to: paths.tools.tripProfitCalculator, blurb: "Calculate net profit per trip after diesel, toll & driver bhatta." },
      { label: "Freight Rate & PTKM Calculator", to: paths.tools.freightRateCalculator, blurb: "Know your minimum break-even rate before accepting a load." },
      { label: "Axle Load & GVW Checker", to: paths.tools.axleLoadCalculator, blurb: "Avoid highway overload fines by checking exact legal tonnage." },
    ],
    faqs: [
      {
        question: "Do truckers pay any commission or membership fee on TranZfort?",
        answer: "No. TranZfort is strictly 0% commission with zero search fees and zero forced memberships for truckers and shippers.",
      },
      {
        question: "Does TranZfort work in Hindi on everyday Android phones?",
        answer: "Yes. TranZfort is built specifically for mid-range Android phones with Hindi & English interface and voice read-aloud (TTS).",
      },
    ],
    primaryCta: { label: "Explore TranZfort (0% Commission)", to: paths.network.tranzfort },
    secondaryCta: { label: "Calculate Trip Profit Free", to: paths.tools.tripProfitCalculator },
  },
] as const;

export const stackComparisonRows = [
  {
    profile: "Solo Trucker / Small Fleet (1–9 Trucks)",
    recommended: "TranZfort Android App",
    price: "₹0 Forever (0% Commission)",
    highlights: "Direct return loads, in-app chat load cards, Hindi/English TTS, LR/POD photo uploads",
    ctaLabel: "Explore TranZfort",
    ctaTo: paths.network.tranzfort,
  },
  {
    profile: "SME Fleet / Broker Office (10–50 Trucks)",
    recommended: "ZAFTYS TMS + NAN-C + TranZfort",
    price: "$0 Solo · $79/mo Dom · $179/mo EXIM",
    highlights: "Dispatch board, A4/Thermal Print Studio, live One-Push Overflow, offline NAN-C (4–12GB RAM)",
    ctaLabel: "See TMS Pricing",
    ctaTo: paths.pricing,
  },
  {
    profile: "Multi-Branch Transport Nagar Office",
    recommended: "ZAFTYS TMS + Extra Seats / Fleet Blocks",
    price: "$79/mo + $15/extra seat · Enterprise $399/mo",
    highlights: "Branch-wise LR series, offline Desktop printing, centralized GST 5% RCM/18% FCM & Tally",
    ctaLabel: "Book Branch Demo",
    ctaTo: `${paths.contact}?intent=demo&useCase=multi-branch`,
  },
  {
    profile: "Industrial Manufacturer / Plant Shipper",
    recommended: "ZAFTYS 3PL Freight Desk + Shipper Portal",
    price: "Contract / Per-Trip FTL",
    highlights: "Owned fleet first, labeled network overflow, axle discipline, live GPS & digital ePOD",
    ctaLabel: "Explore Freight Desk",
    ctaTo: paths.logistics.hub,
  },
] as const;
