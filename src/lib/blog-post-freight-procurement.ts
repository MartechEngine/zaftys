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
    question: "Is a free truck-load marketplace always cheaper?",
    answer:
      "Not necessarily. Removing a platform access charge does not erase the internal cost of selecting carriers, checking documents, coordinating vehicles, handling exceptions, and closing PODs. Compare Total Cost of Sourcing (TCOS), not only the platform fee or sticker freight quote.",
  },
  {
    question: "When should a manufacturer use a dedicated fleet?",
    answer:
      "A dedicated fleet is worth evaluating when a lane has recurring demand, stable operating requirements, and enough utilisation to support committed capacity. Test the decision against idle time, empty kilometres, maintenance, driver availability, seasonal dips, and contract exit terms. Full fleet trade-offs: [spot market vs dedicated fleets](/blog/spot-market-vs-dedicated-fleet-india).",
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
      "Every procurement decision therefore spans five distinct layers: capacity availability, like-for-like commercial comparability, execution coordination, risk allocation, and evidence-backed settlement. A marketplace is a sourcing channel, managed transportation is an operating service, and a dedicated fleet is a capacity commitment. They are not interchangeable - compare like with like.",
    ],
    exhibits: freightProcurementExhibits["Why freight procurement needs more than a rate comparison"],
  },
  {
    heading: "Open truck-load marketplaces: where direct matching makes sense",
    paragraphs: [
      "An open truck-load marketplace lets a supplier publish a transport requirement so truckers and fleet operators can discover it, request a booking, and agree commercial terms directly. It works best for standard full truckloads, secondary corridors, flexible loading windows, and backhaul discovery when your internal desk can vet and coordinate the carrier.",
      "Listing quality decides response quality. An incomplete message produces avoidable phone calls and mismatched booking requests. Give truckers enough operational truth - exact industrial PIN codes, commodity and handling rules, body type, net payload requirement (not only advertised GVW), loading window, rate unit, advance/balance terms, and plant-entry requirements - so unsuitable vehicles self-filter before anyone wastes an hour negotiating.",
      "Used cleanly, direct matching extends reach beyond a local phonebook, improves like-for-like price comparison on identical specs, helps truckers spot return loads near unloading points (which can improve utilisation even though it never guarantees a lower outbound rate), and keeps chat and trip milestones out of scattered personal phones. Still, a digital listing is not a completed transport service: it does not by itself guarantee reporting, legal suitability, driver endorsements, cargo insurance, freight settlement, or plant SLA adherence.",
      "Within the ZAFTYS ecosystem, [TranZfort](https://tranzfort.com/) (also [marketplace overview](/network/tranzfort)) is the Android truck-load marketplace for suppliers and truckers, featuring load posting, load discovery, booking requests, in-app chat, trip stages, and LR/POD photo uploads. Core marketplace matching is free for truckers and transporters with zero in-app freight commission; the parties remain responsible for agreeing and settling freight directly, while ZAFTYS TMS is the paid web path for transporters needing enterprise TMS services. Always verify current rules at [TranZfort Legal](https://tranzfort.com/legal/) and [Terms of Service](https://tranzfort.com/terms/) before relying on any product policy. Deep dive on marketplace mechanics: [how truck-load marketplaces work in India](/blog/online-truck-load-marketplaces-india-freight-apps-guide).",
    ],
    exhibits: freightProcurementExhibits["Open truck-load marketplaces: where direct matching makes sense"],
  },
  {
    heading: "Managed transportation: when coordination is part of the service",
    paragraphs: [
      "Managed transportation fits when a shipper needs more than access to trucks - it needs a defined operating desk to coordinate capacity and absorb day-to-day execution work. Depending on contract scope, that desk validates daily indents, sources from an agreed carrier pool, verifies vehicle and driver details, aligns loading slots, escalates unplaced indents, monitors transit exceptions, collects LR and POD packs, reconciles rates and approved extras, and delivers monthly scorecards.",
      "Exact contractual scope matters because 'managed transport' covers very different service levels in the Indian market. One provider may simply broker vehicles under a monthly retainer; another may operate daily placement control, replacement escalation, exception tracking, and billing closure.",
      "Before appointing a managed provider, settle ten operational and legal questions in writing - from whether the provider acts as principal, common carrier, or agent, through subcontracting disclosure and GST invoicing, to measurable remedies for non-placement. Never accept a headline placement percentage without its denominator, measurement period, exclusions, evidence trail, and contractual remedy. Related placement discipline: [transporter indent and placement management](/blog/transporter-indent-management-otif-india-placement-sla-guide).",
    ],
    exhibits: freightProcurementExhibits["Managed transportation: when coordination is part of the service"],
  },
  {
    heading: "Dedicated fleets: when recurring demand justifies committed capacity",
    paragraphs: [
      "A dedicated fleet commits a defined number and type of vehicles to a plant, corridor, or operating programme. It earns its keep when daily or weekly demand is reasonably predictable, origin-destination patterns repeat, cargo requires specific body or safety configurations, loading bays rely on disciplined vehicle rotation, or the operational cost of a missed truck is severe.",
      "Dedicated programmes build familiarity with plant gates, safety rules, and consignee docks - yet they never run on autopilot. You still must manage preventive maintenance, driver and relief-driver cover, route disruptions, utilisation, and contract performance.",
      "Utilisation is the decisive economic test. A committed vehicle carries fixed cost even on quiet days. Model realistic loaded trips per month, round-trip versus empty kilometres, plant and consignee dwell, downtime allowance, seasonal troughs, and genuinely usable return loads before locking a multi-month commitment. A fleet that looks economical at 95% utilisation can quickly turn expensive when plant dispatches dip below forecast. Broader fleet comparison: [spot freight vs dedicated contract fleets](/blog/spot-market-vs-dedicated-fleet-india).",
    ],
    exhibits: freightProcurementExhibits["Dedicated fleets: when recurring demand justifies committed capacity"],
  },
  {
    heading: "Compare total cost of sourcing, not only the freight quote",
    paragraphs: [
      "A disciplined procurement decision captures both the price of buying transport and the operational cost of making it work. Use the six-bucket Total Cost of Sourcing (TCOS) equation: Freight + Procurement Administration + Expected Service Failure Cost + Detention/Delay Cost + Expected Cargo/Risk Cost + Documentation and Finance Cost. Treat TCOS as a decision model rather than an accounting standard, and avoid double-counting items already embedded in a base freight quote or management fee.",
      "Consider an illustrative 100-load monthly scenario for standard FTL movements on one corridor (hypothetical numbers only - not a ZAFTYS customer result or national rate survey). Marketplace-led sourcing at Rs 30,000 base freight carries Rs 60,000 internal admin and Rs 45,000 expected disruption, totalling Rs 31,05,000 (Rs 31,050/load). Managed transport at Rs 30,800 base freight, Rs 25,000 internal admin, Rs 40,000 service fee, and Rs 20,000 expected disruption totals Rs 31,65,000 (Rs 31,650/load). A dedicated programme at Rs 29,800 base freight, Rs 20,000 internal admin, Rs 55,000 programme cost, and Rs 15,000 expected disruption totals Rs 30,70,000 (Rs 30,700/load).",
      "Under those assumed 100-load inputs, the dedicated programme finishes lowest - but that outcome is fragile if monthly volume falls or turns volatile. That is why every dedicated proposal should pass the break-even test: Break-even monthly loads = Fixed monthly dedicated cost divided by (Comparable spot cost per load minus Dedicated variable cost per load). Include minimum commitments, idle time, extra kilometres, tolls, driver pay, maintenance, replacement trucks, and exit clauses. If the denominator is zero or negative, the simple model shows no break-even advantage. Rate-building detail: [calculate and benchmark truck freight rates](/blog/truck-freight-rates-india-cost-rate-benchmarking-guide).",
    ],
    exhibits: freightProcurementExhibits["Compare total cost of sourcing, not only the freight quote"],
  },
  {
    heading: "A practical lane-allocation framework",
    paragraphs: [
      "Resist setting a company-wide sourcing split (such as 80/20 or 70/30) before analysing individual lanes. Two corridors leaving the same factory can need completely different operating models depending on volume stability, customer penalties, equipment scarcity, and how much coordination bandwidth your dispatch desk actually holds.",
      "Classify every lane using the allocation matrix and run it through the five procurement gates in order: specialist equipment first, recurring predictable volume second, strict SLA or high failure-cost risk third, standard flexible spot fit fourth, and internal verification/closure capacity fifth.",
      "That fifth gate is where many 'zero-fee' experiments stumble. If your desk cannot verify vehicle documents, chase exceptions, and close clean PODs reliably, price managed coordination honestly instead of pretending a free listing produces a zero-overhead movement.",
    ],
    exhibits: freightProcurementExhibits["A practical lane-allocation framework"],
  },
  {
    heading: "The carrier and shipment verification checklist",
    paragraphs: [
      "A digital profile or a WhatsApp photograph of an RC is not operational verification. Before confirming any truck - whether sourced via marketplace, broker, or subcontracted managed pool - verify three operational layers: vehicle and driver compliance, cargo and route fit, and written commercial and trip-evidence rules.",
      "Three regulatory anchors deserve clean reading against the exact transaction rather than desk folklore. First, the [Carriage by Road Act, 2007](https://www.indiacode.nic.in/handle/123456789/2043?locale=en) governs common carrier registration, goods forwarding notes, goods receipts, and liability - read it against each party's real contractual role rather than assuming every software platform is a common carrier.",
      "Second, use the [CBIC GST rate table and notifications](https://cbic-gst.gov.in/hindi/gst-goods-services-rates.html) as the official starting point for GTA tax treatment: whether a supplier is a GTA, whether a consignment note is issued, who pays tax, and whether forward charge applies are transaction-specific facts, not a blanket '5% RCM' slogan. Third, check the [official e-Way Bill FAQ](https://docs.ewaybillgst.gov.in/html/faq_new.html) for validity rules (normal validity described as one day per 200 km or part thereof, with a separate 20 km basis for ODC) and confirm live notifications before generating or extending documents. Deep dives: [commercial vehicle verification](/blog/commercial-vehicle-verification-india-bogus-trucks-fraud-prevention) and [GTA GST rules](/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide).",
    ],
    exhibits: freightProcurementExhibits["The carrier and shipment verification checklist"],
  },
  {
    heading: "Digital workflow: from indent to proof of delivery",
    paragraphs: [
      "Procurement discipline breaks down when sourcing lives in phone calls, gate reporting lives in a security register, PODs live in WhatsApp chats, and freight bills land in finance two weeks later. Keeping one shipment reference across all ten stages - from indent creation and lane-policy routing through quote comparison, carrier verification, order confirmation, loading proofs, exception logging, POD closure, freight-bill audit, and lane scorecard updates - turns fragmented dispatches into an auditable process.",
      "A transport management system (TMS) gives multi-user plant teams, carriers, and finance one shared record for that workflow. Within the ZAFTYS ecosystem, [ZAFTYS TMS](/zaftys-tms) is the web-based transport management product, [ZAFTYS transportation and contract logistics](/logistics/contract-logistics) is the service path for businesses seeking capacity and operational coordination, and [TranZfort](https://tranzfort.com/) is the separate mobile marketplace for suppliers and truckers.",
      "Keep product boundaries explicit during procurement reviews: do not describe marketplace-to-TMS publishing, automated ERP integration, live vehicle tracking, guaranteed placement, or automatic payment as live capabilities unless tested and confirmed in the current production system and signed contract. Workflow architecture detail: [industrial TMS workflow](/blog/industrial-tms-control-stack-india).",
    ],
    exhibits: freightProcurementExhibits["Digital workflow: from indent to proof of delivery"],
  },
  {
    heading: "Measure procurement performance by lane",
    paragraphs: [
      "A monthly review that only tracks average freight per trip hides which sourcing channel is actually leaking money. Score every lane across nine consistent KPIs: placement rate, on-time reporting, on-time delivery, freight per tonne-kilometre, empty-kilometre ratio, detention hours, document closure time, freight invoice variance, and substantiated damage/shortage rate.",
      "Lock definitions before comparing carriers or channels. A placement metric is useless if one transporter counts every nominated truck number as 'placed' while another counts only compliant vehicles that physically report at the weighbridge inside the agreed slot.",
    ],
    exhibits: freightProcurementExhibits["Measure procurement performance by lane"],
  },
  {
    heading: "A 30-day freight procurement review",
    paragraphs: [
      "You do not need to re-tender every factory lane overnight. Run a four-week evidence-led review starting with your top corridors: build a 60-to-90-day dispatch baseline in Week 1, segment lanes by predictability and failure risk in Week 2, run controlled like-for-like sourcing comparisons in Week 3 (never comparing a standby-inclusive dedicated quote against a bare spot rate), and publish a one-page lane playbook in Week 4 with named owners for verification, cut-offs, escalation, and monthly KPIs.",
      "The output should be a working operating rule dispatchers can execute on a busy Monday morning - not a procurement slide deck that gets filed away.",
    ],
    exhibits: freightProcurementExhibits["A 30-day freight procurement review"],
  },
  {
    heading: "Freight procurement audit: 20 questions for logistics and procurement teams",
    paragraphs: [
      "Score your plant or regional desk against the 20-question internal audit below (0 = not in place, 5 = consistently applied and evidenced; max 100). Treat the band as an internal diagnostic baseline rather than an external industry benchmark, and re-score after your 30-day lane review.",
      "Build your freight sourcing model around the lane, not the label. Use dedicated capacity where recurring volume justifies commitment, managed transportation where coordination and exception handling are part of the brief, and open marketplaces where standard FTL loads suit direct discovery and your desk can verify and close trips cleanly. Explore [TranZfort](https://tranzfort.com/) for free supplier/trucker load discovery, or review [ZAFTYS](/) and [ZAFTYS TMS](/zaftys-tms) for managed operations and web dispatch control. The goal is not merely a cheaper sticker quote - it is sourcing the right capacity, executing reliably, and closing freight cost with evidence.",
    ],
    exhibits: freightProcurementExhibits["Freight procurement audit: 20 questions for logistics and procurement teams"],
  },
];
