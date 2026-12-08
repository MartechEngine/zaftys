import type { BlogSection } from "@/lib/blog-data";
import { freightProcurementExhibits } from "@/lib/blog-exhibits-freight-procurement";

export const freightProcurementFaqs = [
  {
    question: "What is freight procurement?",
    answer:
      "Freight procurement is the process of sourcing, evaluating, contracting, and managing transport capacity for the movement of goods. It covers rate negotiation, carrier selection, service-level requirements, shipment execution, risk controls, and freight-bill verification.",
  },
  {
    question: "What is the difference between a truck-load marketplace and a transport broker?",
    answer:
      "A truck-load marketplace primarily provides a digital place for suppliers and truckers to discover loads, request bookings, and communicate. A transport broker or managed transport provider may take on additional responsibilities such as sourcing, negotiation, carrier coordination, and shipment execution. The actual legal and commercial role depends on the contract and what the provider does - not only the label used on a website.",
  },
  {
    question: "Is a zero-charge truck-load marketplace always cheaper?",
    answer:
      "Not necessarily. Removing a platform posting fee or marketplace freight commission does not erase the internal cost of selecting carriers, checking documents, coordinating vehicles, handling exceptions, and closing PODs. Compare Total Cost of Sourcing (TCOS), not only the platform fee or sticker freight quote.",
  },
  {
    question: "Does TranZfort charge a freight commission on supplier loads?",
    answer:
      "No. TranZfort is a zero-charge freight marketplace where suppliers can post loads and truckers can discover freight opportunities without marketplace posting fees or freight commissions on independent supplier transactions. ZAFTYS operates a separate managed freight and brokerage service, where brokerage charges may apply to loads contracted directly through ZAFTYS under its Bilty arrangement, with transactions and settlements handled outside TranZfort.",
  },
  {
    question: "When should a manufacturer use a dedicated fleet?",
    answer:
      "A dedicated fleet is worth evaluating when a lane has recurring demand, stable operating requirements, and enough utilisation to pass a fixed-versus-variable break-even test. High shipment volume alone is not enough - check idle time, empty kilometres, maintenance, driver availability, seasonal dips, and contract exit terms. Full fleet trade-offs: [spot market vs dedicated fleets](/blog/spot-market-vs-dedicated-fleet-india).",
  },
  {
    question: "Can a company use dedicated fleets and spot trucks together?",
    answer:
      "Yes. Many manufacturing desks combine committed capacity for predictable base demand with managed overflow or marketplace sourcing for surges and secondary lanes. Determine the exact mix from your own lane and service data rather than a fixed universal ratio.",
  },
  {
    question: "What should be included in a truck-load posting?",
    answer:
      "At minimum, include origin and destination (with industrial area and PIN code), commodity, net payload, vehicle body type, number of trucks, loading date and time window, delivery expectation, freight basis, and payment terms. Add permits, lashing, safety, plant-entry, and special equipment rules where relevant.",
  },
  {
    question: "Does a marketplace booking guarantee payment or delivery?",
    answer:
      "No. A booking request or digital trip record is not a payment guarantee, cargo insurance, or guaranteed delivery unless a separate written contract expressly provides that protection. Confirm the responsibilities of supplier, transporter, and platform before dispatch.",
  },
  {
    question: "What is the role of a TMS in freight procurement?",
    answer:
      "A TMS helps teams manage indents, carrier allocation, trip milestones, documents, exceptions, KPI scorecards, and freight settlement in a shared system. It supports control and auditability - it does not replace carrier verification or a clear commercial contract. See [industrial TMS control stack](/blog/industrial-tms-control-stack-india).",
  },
] as const;

export const freightProcurementSections: readonly BlogSection[] = [
  {
    heading: "Why freight procurement needs more than a rate comparison",
    paragraphs: [
      "Freight procurement is often treated as a rate-comparison exercise. A plant raises an indent, transporters quote, a vehicle is allocated, and the dispatch desk tries to get the truck through the gate on time. Yet the lowest quotation is not necessarily the lowest-cost transport decision.",
      "A truck that fails to report, arrives with the wrong body type, carries an unsuitable payload, misses a loading slot, or delivers without usable proof creates costs that never appear on the original quote. Conversely, putting every shipment under a managed contract can force a plant to pay for coordination and standby capacity it does not need. The practical question for an Indian manufacturer is not whether spot freight, a load marketplace, or a dedicated fleet is universally better - it is which sourcing channel fits each lane, shipment, and service requirement.",
      "Indian road freight operates in a deeply fragmented supply market. In its November 2024 Red Herring Prospectus, Zinka Logistics Solutions (citing Redseer) estimated roughly 12.5 million trucks and 3.5 million truck operators in India in FY2024, with around 75% of operators owning fewer than five trucks ([SEBI RHP filing](https://www.sebi.gov.in/filings/public-issues/nov-2024/zinka-logistics-solutions-limited-rhp_88393.html)). Those are FY2024 offer-document estimates, not a live census, yet they explain why plant desks routinely deal with small fleet owners and multi-layered intermediaries who confirm vehicles, check documents, and bill freight in inconsistent ways.",
      "Clear role terminology avoids commercial confusion in Indian freight: shippers are businesses procuring transportation for their goods; suppliers are businesses or individuals posting freight requirements on a marketplace; transporters are transport businesses or fleet operators managing multi-truck or contracted movements; and truckers are truck owners and operators searching for loads. Every procurement decision spans five layers: capacity availability, like-for-like commercial comparability, execution coordination, risk allocation, and evidence-backed settlement. A marketplace is a sourcing channel, managed transportation is an operating service, and a dedicated fleet is a capacity commitment. They are not interchangeable - compare like with like.",
    ],
    exhibits: freightProcurementExhibits["Why freight procurement needs more than a rate comparison"],
  },
  {
    heading: "Open truck-load marketplaces: where direct matching makes sense",
    paragraphs: [
      "An open truck-load marketplace lets a supplier publish a transport requirement so truckers can discover available loads, request a booking, and agree commercial terms directly. It works best for standard full truckloads, secondary corridors, flexible loading windows, and return-load discovery when your internal desk can vet and coordinate the carrier.",
      "Listing quality decides response quality. An incomplete message produces avoidable phone calls and mismatched booking requests. Give truckers enough operational truth - exact industrial PIN codes, commodity and handling rules, body type, net payload requirement (not only advertised GVW), loading window, rate unit, advance/balance terms, and plant-entry requirements - so unsuitable vehicles self-filter before anyone wastes an hour negotiating.",
      "Used cleanly, direct matching extends reach beyond a local phonebook, improves like-for-like price comparison on identical specs, helps truckers spot return loads near unloading points (which can improve utilisation even though it never guarantees a lower outbound rate), and keeps chat and trip milestones out of scattered personal phones. Still, a digital listing is not a completed transport service: it does not by itself guarantee truck placement, freight availability, legal suitability, driver endorsements, cargo insurance, freight settlement, or plant SLA adherence.",
      "Within the ZAFTYS ecosystem, [TranZfort](https://tranzfort.com/) (also [marketplace overview](/network/tranzfort)) is a zero-charge freight marketplace where suppliers can post loads and truckers can discover freight opportunities without marketplace posting fees or freight commissions on independent supplier transactions. ZAFTYS operates a separate managed freight and brokerage service. Brokerage charges may apply to loads contracted directly through ZAFTYS under its Bilty arrangement, with transactions and settlements handled outside TranZfort. Not every load discovered on TranZfort is a ZAFTYS load, TranZfort does not collect or deduct ZAFTYS brokerage commissions, and ZAFTYS does not earn commission on independent supplier transactions. Always confirm live platform policies at [TranZfort Legal](https://tranzfort.com/legal/) and [Terms of Service](https://tranzfort.com/terms/). Deep dive on marketplace mechanics: [how truck-load marketplaces work in India](/blog/online-truck-load-marketplaces-india-freight-apps-guide).",
    ],
    exhibits: freightProcurementExhibits["Open truck-load marketplaces: where direct matching makes sense"],
  },
  {
    heading: "Managed transportation: when coordination is part of the service",
    paragraphs: [
      "Managed transportation fits when a shipper needs more than access to trucks - it needs a defined operating desk to coordinate capacity and absorb day-to-day execution work. Depending on contract scope, that desk validates daily indents, sources from an agreed carrier pool, verifies vehicle and driver details, aligns loading slots, escalates unplaced indents, monitors transit exceptions, collects LR and POD packs, reconciles rates and approved extras, and delivers monthly scorecards.",
      "Exact contractual scope matters because 'managed transport' covers very different service levels in the Indian market. One provider may simply broker vehicles under a monthly retainer; another may operate daily placement control, replacement escalation, exception tracking, and billing closure. Unlike an open marketplace, a managed transportation provider carries explicitly contracted operational accountability for coordination and execution.",
      "Before appointing a managed provider, settle ten operational and legal questions in writing - from whether the provider acts as principal, common carrier, or agent, through subcontracting disclosure and GST invoicing, to measurable remedies for non-placement. Never accept a headline placement percentage without its denominator, measurement period, exclusions, evidence trail, and contractual remedy. Related placement discipline: [transporter indent and placement management](/blog/transporter-indent-management-otif-india-placement-sla-guide).",
    ],
    exhibits: freightProcurementExhibits["Managed transportation: when coordination is part of the service"],
  },
  {
    heading: "Dedicated fleets: when recurring demand justifies committed capacity",
    paragraphs: [
      "A dedicated fleet commits a defined number and type of vehicles to a plant, corridor, or operating programme. It earns its keep when daily or weekly demand is reasonably predictable, origin-destination patterns repeat, cargo requires specific body or safety configurations, loading bays rely on disciplined vehicle rotation, or the operational cost of a missed truck is severe.",
      "Dedicated programmes build familiarity with plant gates, safety rules, and consignee docks - yet they never run on autopilot. You still must manage preventive maintenance, driver and relief-driver cover, route disruptions, utilisation, and contract performance.",
      "Utilisation is the decisive economic test. Dedicated fleet economics are sensitive to utilisation: the effect of lower volume depends on the proportion of fixed monthly commitments, variable operating costs, and the ability to redeploy unused capacity. Model realistic loaded trips per month, round-trip versus empty kilometres, plant and consignee dwell, downtime allowance, seasonal troughs, and genuinely usable return loads before locking a multi-month commitment. Broader fleet comparison: [spot freight vs dedicated contract fleets](/blog/spot-market-vs-dedicated-fleet-india).",
    ],
    exhibits: freightProcurementExhibits["Dedicated fleets: when recurring demand justifies committed capacity"],
  },
  {
    heading: "Compare total cost of sourcing, not only the freight quote",
    paragraphs: [
      "A disciplined procurement decision captures both the price of buying transport and the operational cost of making it work. Use the six-bucket Total Cost of Sourcing (TCOS) model: (1) base freight cost, (2) procurement and administration effort, (3) loading and unloading delays/detention, (4) transit disruptions and service failures, (5) documentation and compliance overhead, and (6) payment, reconciliation, and financial costs. Treat TCOS as a decision framework rather than an accounting standard, and avoid double-counting expenses already embedded in a base freight rate or management fee.",
      "Why the lowest quoted rate often loses: suppose a low-rate transporter quotes ₹28,000 instead of ₹30,000 on an industrial FTL lane (a ₹2,000 apparent saving), then reports six hours late, misses the plant loading shift, triggers ₹2,500 in yard overtime and detention, and submits an unstamped POD that delays invoice closure and working-capital reconciliation by three weeks. That single movement quietly costs more than the ₹30,000 carrier - without a single rupee showing up on the initial rate-comparison sheet (illustrative example, not a market survey).",
      "Consider an illustrative 100-load monthly scenario for standard FTL movements on one corridor (hypothetical numbers only - not a ZAFTYS customer result or national rate survey). Marketplace-led sourcing at ₹30,000 base freight carries ₹60,000 internal admin and ₹45,000 expected disruption, totalling ₹31,05,000 (₹31,050/load). Managed transport at ₹30,800 base freight, ₹25,000 internal admin, ₹40,000 service fee, and ₹20,000 expected disruption totals ₹31,65,000 (₹31,650/load). A dedicated programme at ₹29,800 base freight, ₹20,000 internal admin, ₹55,000 programme cost, and ₹15,000 expected disruption totals ₹30,70,000 (₹30,700/load).",
      "To see how utilisation shifts dedicated economics, separate fixed monthly commitments from variable per-trip costs in a simplified hypothetical split of the same ₹30,70,000 baseline: assume ₹18,70,000 in fixed monthly commitments (vehicle lease/EMI, fixed driver pay, insurance, permits, and programme admin) plus ₹12,000 per load in variable operating cost (fuel, tolls, trip allowance, and variable wear = ₹12,00,000 at 100 loads). If volume falls to 75 loads, total cost drops to ₹27,70,000 (₹18,70,000 fixed + ₹9,00,000 variable), raising unit cost to ₹36,933/load - less extreme than an all-fixed assumption (₹40,933/load), yet still ₹5,883/load above the marketplace baseline. If the same fleet absorbs 125 loads without adding trucks, total cost is ₹33,70,000, pulling unit cost down to ₹26,960/load. Dedicated fleet economics are sensitive to utilisation: the actual impact depends on the share of fixed commitments, variable operating costs, and whether idle vehicles can be redeployed.",
      "Every dedicated proposal should therefore pass the break-even test: Break-even monthly loads = Fixed monthly dedicated cost divided by (Comparable spot cost per load minus Dedicated variable cost per load). Fixed costs cover committed lease/EMI, standing driver payroll, insurance, permits, and dedicated programme overhead; variable costs cover fuel, tolls, trip allowances, and mileage-linked maintenance. The denominator must be positive (comparable spot cost must exceed dedicated variable cost per load) or no break-even volume exists. Using the simplified hypothetical above against the ₹31,050 marketplace baseline: ₹18,70,000 / (₹31,050 - ₹12,000) = ₹18,70,000 / ₹19,050 = ~99 loads per month. Always compare equivalent service levels, vehicle types, lanes, and operating conditions rather than treating the formula as a universal rule. Rate-building detail: [calculate and benchmark truck freight rates](/blog/truck-freight-rates-india-cost-rate-benchmarking-guide).",
    ],
    exhibits: freightProcurementExhibits["Compare total cost of sourcing, not only the freight quote"],
  },
  {
    heading: "A practical lane-allocation framework",
    paragraphs: [
      "A shipper does not have to choose one procurement model for the entire business. Two corridors leaving the same factory often require completely different sourcing models depending on five practical tests: shipment frequency, lane predictability, volume consistency, service criticality, and availability of qualified transport capacity.",
      "Resist adopting a blanket company-wide ratio such as 70/30 or 80/20 before scoring individual lanes. Use a practical lane portfolio: route unpredictable or occasional freight to open marketplaces or spot sourcing, recurring freight with coordination overhead to managed transportation, stable high-volume lanes to dedicated capacity only after passing break-even checks, and mixed portfolios to a deliberate lane-by-lane blend.",
      "Run every priority lane through the five procurement gates in sequence, paying special attention to Gate 5 (internal verification and closure capacity). If your dispatch desk cannot consistently verify documents, manage exceptions, and close clean PODs, budget for managed coordination instead of assuming a zero-charge marketplace listing equals a zero-overhead movement.",
    ],
    exhibits: freightProcurementExhibits["A practical lane-allocation framework"],
  },
  {
    heading: "The carrier and shipment verification checklist",
    paragraphs: [
      "A digital profile or a WhatsApp photograph of an RC is not operational verification. Procurement teams should separate three distinct control steps before and after dispatch: (1) document collection (gathering RC, fitness, permit, insurance, DL, GST/transporter details, LR, and e-Way Bill inputs), (2) document validity checks (confirming registration matches the physical vehicle, policies and permits are active for the cargo class and route, and driver endorsements are valid), and (3) actual carrier performance verification (tracking historical placement, on-time reporting, transit exceptions, and clean POD closure).",
      "Do not assume that a freight marketplace independently verifies every vehicle document or guarantees the performance of marketplace users. On TranZfort, independent suppliers and truckers remain responsible for verifying vehicle suitability, documentation, and agreed commercial terms before loading.",
      "Three Indian regulatory anchors deserve clean reading against the exact transaction rather than desk folklore. First, the [Carriage by Road Act, 2007](https://www.indiacode.nic.in/handle/123456789/2043?locale=en) governs common carrier registration, goods forwarding notes, goods receipts, and liability - read it against each party's real contractual role rather than assuming every software platform is a common carrier. Second, use the [CBIC GST rate table and notifications](https://cbic-gst.gov.in/hindi/gst-goods-services-rates.html) as the official starting point for GTA tax treatment: whether a supplier is a GTA, whether a consignment note is issued, who pays tax, and whether forward charge applies are transaction-specific facts, not a blanket '5% RCM' slogan. Third, check the [official e-Way Bill FAQ](https://docs.ewaybillgst.gov.in/html/faq_new.html) for validity rules (normal validity described as one day per 200 km or part thereof, with a separate 20 km basis for ODC) and confirm live notifications before generating or extending documents. Deep dives: [commercial vehicle verification](/blog/commercial-vehicle-verification-india-bogus-trucks-fraud-prevention) and [GTA GST rules](/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide).",
    ],
    exhibits: freightProcurementExhibits["The carrier and shipment verification checklist"],
  },
  {
    heading: "Digital workflow: from indent to proof of delivery",
    paragraphs: [
      "Procurement discipline breaks down when sourcing lives in phone calls, gate reporting lives in a security register, PODs live in WhatsApp chats, and freight bills land in finance two weeks later. Keeping one shipment reference across all ten stages - from requirement creation and vehicle specification through channel selection, carrier qualification, rate comparison, confirmation, loading/dispatch, transit exception management, delivery documentation, and freight reconciliation - connects shipper, procurement, transporter, trucker, operations, and finance on one auditable trail.",
      "Within the ZAFTYS ecosystem, product roles stay cleanly separated: [TranZfort](https://tranzfort.com/) is the zero-charge freight marketplace for suppliers and truckers to post and discover loads directly; [ZAFTYS TMS](/zaftys-tms) is the web-based transport management platform for shipment, fleet, documentation, and workflow control; and [ZAFTYS contract logistics and managed transportation](/logistics/contract-logistics) is the separate managed logistics and freight brokerage service path for businesses seeking freight procurement, transport coordination, and operational execution (where ZAFTYS brokerage charges may apply to loads contracted directly under ZAFTYS Bilty arrangements, handled outside TranZfort).",
      "Keep capability boundaries explicit during procurement evaluations: do not assume automatic marketplace-to-TMS integration, continuous GPS tracking, guaranteed truck placement, automated ERP links, or guaranteed payment settlement unless tested and confirmed in the live production system and written contract. Workflow architecture detail: [industrial TMS workflow](/blog/industrial-tms-control-stack-india).",
    ],
    exhibits: freightProcurementExhibits["Digital workflow: from indent to proof of delivery"],
  },
  {
    heading: "Measure procurement performance by lane",
    paragraphs: [
      "A monthly review that only tracks average freight per trip hides which sourcing channel is actually leaking money. Score every lane across nine consistent, measurable KPIs: placement rate, on-time reporting, on-time delivery, freight per tonne-kilometre, empty-kilometre ratio, detention hours, POD/document closure time, freight invoice variance, and substantiated damage or shortage rate.",
      "Lock formulas and denominators before comparing carriers or channels. A placement metric is useless if one transporter counts every nominated truck number as 'placed' while another counts only compliant vehicles that physically report at the weighbridge inside the agreed window.",
    ],
    exhibits: freightProcurementExhibits["Measure procurement performance by lane"],
  },
  {
    heading: "A 30-day freight procurement review",
    paragraphs: [
      "You do not need to re-tender every factory lane overnight. Run a structured four-week review starting with your top corridors: build a 60-to-90-day dispatch baseline in Week 1, segment stable versus volatile and high-disruption lanes in Week 2, run controlled like-for-like TCOS comparisons across marketplace, managed, and dedicated options in Week 3 (never comparing a standby-inclusive dedicated quote against a bare spot rate), and assign lane models, KPIs, and named owners in Week 4.",
      "Each week should end with a concrete operational output - a clean lane ledger, a segmented corridor sheet, a like-for-like TCOS comparison, and a signed one-page lane playbook that dispatchers can actually run on a busy Monday morning.",
    ],
    exhibits: freightProcurementExhibits["A 30-day freight procurement review"],
  },
  {
    heading: "Freight procurement audit: 20 questions for logistics and procurement teams",
    paragraphs: [
      "Score your plant or regional desk against the 20-question internal audit below (0 = not in place, 5 = consistently applied and evidenced; max 100). Treat the result as an educational internal baseline rather than a formal procurement assessment or guaranteed financial outcome, and remember that high shipment volume alone never justifies a dedicated fleet without validating predictability, utilisation, service scope, and fixed-cost exposure.",
      "Build your freight sourcing model around the lane, not the label. Use dedicated capacity where recurring volume passes break-even tests, managed transportation where coordination and exception handling are part of the brief, and open marketplaces where standard FTL loads suit direct discovery and your desk can verify and close trips cleanly. Explore [TranZfort](/network/tranzfort) for 0%-commission supplier and trucker load discovery (20 free loads/day), [ZAFTYS TMS](/zaftys-tms) (flat ₹2,999/month for 5 seats; see [Pricing](/pricing)) for shipment and workflow control with offline [NAN-C AI](/nan-c), or [ZAFTYS managed logistics](/logistics/contract-logistics) for freight procurement and managed execution. Benchmark lane economics in our free [Truck Trip Profit Calculator](/free-tools/trip-profit-calculator) and [Truck Freight Rate Calculator](/free-tools/freight-rate-calculator), and see [TMS Software Pricing India 2026](/blog/tms-software-pricing-india-2026-3-year-tco-comparison) plus [Truck Trip Profit & Breakeven Arithmetic](/blog/truck-trip-profit-breakeven-emi-empty-return-broker-commission-india).",
    ],
    exhibits: freightProcurementExhibits["Freight procurement audit: 20 questions for logistics and procurement teams"],
  },
];
