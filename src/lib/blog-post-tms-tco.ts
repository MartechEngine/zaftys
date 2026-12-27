/** Deep-research post sections & FAQs: TMS Pricing in India (2026): 3-Year TCO. */
import { tmsTcoExhibits } from "@/lib/blog-exhibits-tms-tco";
import type { BlogFaq, BlogSection } from "@/lib/blog-data";

export const tmsTcoFaqs: readonly BlogFaq[] = [
  {
    question: "How much does transport management software (TMS) cost per vehicle in India in 2026?",
    answer:
      "Entry-level fleet apps run ₹150-₹300/vehicle/month (often with a 5-10 truck minimum), while full-suite per-vehicle SaaS runs ₹400-₹800/vehicle/month - costing a 40-truck fleet ₹1.9L-₹3.8L/year before hardware or API add-ons.",
  },
  {
    question: "What is the 3-year TCO of a flat-fee TMS vs per-vehicle SaaS?",
    answer:
      "Per-vehicle SaaS and legacy enterprise TMS suites charge punitive per-truck or per-container fees that compound rapidly over 36 months. ZAFTYS TMS is $0/mo forever for Solo (1 user + unlimited local NAN-C AI), $79/mo for 5-seat Domestic Team, and $179/mo for 5-seat International EXIM Team, with 0% per-shipment commissions.",
  },
  {
    question: "What hidden fees should I watch out for in Indian TMS quotes?",
    answer:
      "Watch for AIS-140 GPS hardware lock-in, attached/market truck surcharges, per-LR or per-trip fees, legacy data migration charges, NIC/VAHAN API markups, and WhatsApp/SMS credit packs.",
  },
  {
    question: "Does ZAFTYS TMS charge per vehicle or per trip?",
    answer:
      "No per-trip or per-shipment commissions. ZAFTYS TMS offers $0/mo Solo forever (Domestic & International EXIM with unlimited local NAN-C AI), $79/mo Domestic Team (5 seats), $179/mo International EXIM Team (5 seats), and Enterprise ($399/$649/mo), with optional modular packs ($15-$35/mo).",
  },
];

export const tmsTcoSections: readonly BlogSection[] = [
  {
    heading: "Why headline '₹199/truck' TMS quotes explode by Year 2",
    paragraphs: [
      "Most Indian fleet owners and transport agencies start their TMS search by comparing monthly per-truck rates. A ₹199 or ₹399 per-vehicle quote looks harmless when you have 8 trucks. Two years later - after adding 25 attached market trucks, 3 dispatchers, NIC e-Way Bill APIs, and WhatsApp alerts - the software bill quietly crosses ₹2-₹3 lakh a year.",
      "While our [TMS Evaluation Guide for Manufacturers](/blog/tms-evaluation-guide-indian-manufacturers) covers enterprise feature checklists, this guide runs an honest **3-year Total Cost of Ownership (TCO)** comparison for 15-100 truck fleets, transport agencies, and 3PLs.",
    ],
  },
  {
    heading: "The four Indian TMS pricing models & hidden TCO traps",
    paragraphs: [
      "Indian logistics software vendors price across four distinct models: Per-Vehicle SaaS, Per-Trip/Per-LR commissions, Quote-only Enterprise / Custom SQL builds, and Flat Organization Subscriptions. Always check whether seasonal market trucks trigger extra vehicle fees.",
    ],
    exhibits: tmsTcoExhibits["The four Indian TMS pricing models & hidden TCO traps"],
  },
  {
    heading: "3-year TCO math: 15 trucks vs 40 trucks vs 100 trucks",
    paragraphs: [
      "Over 36 months, per-vehicle and per-trip multipliers compound rapidly. On ZAFTYS TMS ([/pricing](/pricing)), Solo is **$0/mo forever** (with unlimited local NAN-C AI), Domestic Team is **$79/mo** (5 seats + Cloud AI + BYOK), and International EXIM Team is **$179/mo** (5 seats + Multi-Leg + BYOC + BYOK), eliminating per-shipment commissions.",
      "Even better, pairing [ZAFTYS TMS](/zaftys-tms) with [TranZfort](/network/tranzfort) (**₹0 / 0% commission**) ensures your load sourcing never carries hidden marketplace markups.",
    ],
    exhibits: tmsTcoExhibits["3-year TCO math: 15 trucks vs 40 trucks vs 100 trucks"],
  },
  {
    heading: "ROI check: recovering $79/month in Week 1",
    paragraphs: [
      "Stopping a single unbilled detention, catching one missing diesel slip in your [dual-ledger trip accounting](/blog/dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan), or preventing one expired e-Way Bill pays for months of flat-fee Team TMS ($79/mo), and solo desks start at $0 forever. Model your trip margins in our [Trip Profit Calculator](/free-tools/trip-profit-calculator) and [Diesel Escalation Calculator](/free-tools/diesel-escalation-calculator).",
    ],
    exhibits: tmsTcoExhibits["ROI check: recovering $79/month in Week 1"],
  },
  {
    heading: "Seven-point TMS pricing audit checklist before signing any annual contract",
    paragraphs: [
      "Use the 7 questions below during vendor demos, and inspect ZAFTYS's transparent modular breakdown directly on [/pricing](/pricing).",
    ],
    exhibits: tmsTcoExhibits["Seven-point TMS pricing audit checklist before signing any annual contract"],
  },
];
