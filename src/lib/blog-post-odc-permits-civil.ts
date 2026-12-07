/** Deep-research post sections & FAQs: ODC Route Surveys, Utility Shutdowns & State PWD Permits (2026). */
import { odcPermitsCivilExhibits } from "@/lib/blog-exhibits-odc-permits-civil";
import type { BlogFaq, BlogSection } from "@/lib/blog-data";

export const odcPermitsCivilFaqs: readonly BlogFaq[] = [
  {
    question: "Who must register first on the MoRTH ODC/OWC portal - the consignor or the transporter?",
    answer:
      "The consignor or consignee must register first on morth-owc.nic.in, enter exact packed cargo dimensions (L x W x H) and gross weight, upload a signed affidavit on company letterhead, and formally nominate the transporter. Only after nomination can the transporter attach puller tractors, modular axles, and drivers.",
  },
  {
    question: "What are the MoRTH ODC permit fees per 50 km in 2026?",
    answer:
      "Under Paragraph 13 of the MoRTH circular dated 27 October 2025, National Highway permission fees are ₹1,200 per 50 km (or part) for HT-1 to HT-3, ₹2,400 for HT-4 to HT-6, ₹3,600 for HT-7 to HT-9, and ₹4,800 for HT-10 to HT-13. These are highway permission fees only, not trailer hire rates.",
  },
  {
    question: "Does a MoRTH ODC permit cover State Highways and municipal roads?",
    answer:
      "No. A MoRTH ODC/OWC portal letter applies strictly to National Highways. State Highways, Major District Roads, and the final approach roads to factories or substations require separate State PWD, MPRDC/state agency, and District Traffic Police permissions.",
  },
  {
    question: "How long does it take to get Railway OHE or DISCOM power-line shutdowns for ODC?",
    answer:
      "While MoRTH HT-1 to HT-3 permits clear dynamically and HT-4 to HT-13 take up to 7 days for Regional Officer bridge review, DISCOM (11 kV/33 kV) line-lifting and Indian Railways (25 kV OHE) power-block approvals typically require 15 to 45 days of advance joint survey, fee deposit, and slot scheduling.",
  },
  {
    question: "What is the penalty under Section 194(1A) of the Motor Vehicles Act for ODC violations?",
    answer:
      "Section 194(1A) prescribes a ₹20,000 fine plus mandatory off-loading/detention for moving cargo exceeding statutory dimensions. The exemption proviso protects the vehicle only if a valid Central or State Government permit is held and the move adheres strictly to the approved route and axle limits.",
  },
  {
    question: "Why do ODC quotes jump 30% to 40% above base trailer hire?",
    answer:
      "Base axle-line hire and puller fuel exclude DISCOM/Railway utility shutdown deposits, boom-lift/lineman crews, State PWD & police NOCs, front/rear escort vehicles, culvert steel-plate ramping, and empty-return positioning.",
  },
  {
    question: "What happens if an ODC move misses its scheduled Railway OHE block window?",
    answer:
      "Because 25 kV railway overhead blocks are granted in narrow 1-3 hour night slots, missing a window forces the trailer, puller, and escort crew to park until the next approved block - triggering ₹35,000-₹75,000+ per day in project standby charges.",
  },
  {
    question: "Do non-hydraulic mechanical low-bed trailers use the MoRTH HT-1 to HT-13 portal?",
    answer:
      "The HT-1 to HT-13 tables on morth-owc.nic.in apply specifically to single indivisible loads on modular hydraulic trailers. Over-dimensional moves on mechanical low-bed or extendable trailers must follow state transport/PWD and NHAI special-permission channels where dimensions exceed CMVR Rule 93.",
  },
];

export const odcPermitsCivilSections: readonly BlogSection[] = [
  {
    heading: "Why the MoRTH portal fee is only the tip of the ODC budget",
    paragraphs: [
      "Procurement teams pricing their first heavy transformer, boiler drum, or turbine move often make one expensive mistake: they treat the National Highway permission fee (₹1,200-₹4,800 per 50 km) as the regulatory budget, and ask transporters for a single all-inclusive per-km rate.",
      "In reality, the MoRTH portal fee is rarely more than 15%-20% of the non-hire execution budget. Once a piece exceeds CMVR Rule 93 dimensions (covered in our [MoRTH ODC Guidelines India](/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits) pillar), the real cost and schedule drivers sit off the National Highway: State PWD and District Police NOCs for the last 20 km, 25 kV Railway OHE and DISCOM power-line shutdowns, culvert steel-plate ramping, toll-plaza lane widening, and escort vehicles.",
      "This execution playbook breaks down every agency, lead time, and cost line that sits between the MoRTH portal screenshot and safe unloading at site.",
    ],
    exhibits: odcPermitsCivilExhibits["Why the MoRTH portal fee is only the tip of the ODC budget"],
  },
  {
    heading: "MoRTH ODC/OWC portal workflow: consignor nomination & VAHAN checks",
    paragraphs: [
      "Under MoRTH Circular `RW/NH-35072/01/2010-S&R(B)` (27 October 2025), National Highway permissions for single indivisible loads on modular hydraulic trailers (HT-1 to HT-13) run through [morth-owc.nic.in](https://morth-owc.nic.in/). Crucially, the carrier cannot initiate the application alone.",
      "The **consignor or consignee** must register with PAN and GSTIN, input exact packed dimensions (L x W x H) and gross cargo weight, upload a signed declaration/affidavit on company letterhead, and formally **nominate the transporter**. Only then can the transporter attach the 3-axle ballast puller, modular axle lines, and driver credentials - all cross-checked automatically against [VAHAN and SARATHI](https://parivahan.gov.in/).",
      "For HT-1 to HT-3 moves, the portal issues dynamic approval on payment if bridges pass. For HT-4 to HT-13, the Regional Officer (RO) gets up to **7 days** to review bridge safety. Once fee demand opens, payment must be completed within 7 days or the system approval lapses. Screen your HT class and fee band first in the [MoRTH ODC Permit & Trailer Matcher](/free-tools/odc-permit-trailer-matcher).",
    ],
    exhibits: odcPermitsCivilExhibits["MoRTH ODC/OWC portal workflow: consignor nomination & VAHAN checks"],
  },
  {
    heading: "NHAI vs State PWD & District Police permits: the last-20-km trap",
    paragraphs: [
      "A common dispatch failure happens when a project team holds a valid MoRTH OWC letter and assumes the entire origin-to-destination corridor is cleared. Every MoRTH letter covers **National Highways only**.",
      "Almost every industrial move begins and ends on State Highways, Major District Roads (MDRs), municipal arteries, or industrial-estate approach roads. That 'first 10 km and last 20 km' requires separate State PWD approvals (such as MPRDC in Madhya Pradesh, which mirrors the ₹1,200-₹4,800/50 km bands on state roads) plus District Traffic Police curfews and escort orders.",
      "Furthermore, non-hydraulic mechanical low-bed or extendable trailers carrying over-length or over-height cargo outside Rule 93 cannot simply use the hydraulic HT-1 to HT-13 tables; they require state-by-state transport and PWD clearances along the route.",
    ],
    exhibits: odcPermitsCivilExhibits["NHAI vs State PWD & District Police permits: the last-20-km trap"],
  },
  {
    heading: "Railway OHE (25 kV) & DISCOM power-line shutdowns: timelines & deposits",
    paragraphs: [
      "A green 'feasible route' on the MoRTH screen is a bridge-loading check - it is **not** a utility clearance. Whenever loaded height (trailer deck + cargo + packing) exceeds 4.75 m, or crosses low-slung 11 kV / 33 kV distribution lines and 25 kV Indian Railways Overhead Equipment (OHE) at level crossings, power isolation or wire lifting is mandatory.",
      "DISCOM sub-divisions and Railway Divisional Electrical Engineers require a physical joint inspection, supervision/security deposits, and 15 to 45 days of lead time to schedule a 1-3 hour night or early-morning block. Missing a scheduled railway block leaves a ₹40,000-₹75,000/day hydraulic rig parked on the highway shoulder waiting for the next slot.",
    ],
    exhibits: odcPermitsCivilExhibits["Railway OHE (25 kV) & DISCOM power-line shutdowns: timelines & deposits"],
  },
  {
    heading: "En-route civil work, toll plazas, and bridge bypass math",
    paragraphs: [
      "Beyond overhead wires, physical road geometry dictates civil-work budgets. Standard toll-plaza lanes are ~3.2-3.5 m wide; cargo wider than 3.0 m requires advance plaza coordination for wide-lane passage, boom removal, or service-road bypasses.",
      "Weak pipe culverts and factory approach shoulders often need 16-25 mm MS steel plates laid ahead of the trailer to distribute 18 MT/axle-row point loads. Where a bridge is coded distressed or restricted below 18 MT/axle row, you must either add extra hydraulic axle lines (check bridge-adjusted line counts in our [India Axle Load & GVW Calculator](/free-tools/axle-load-gvw-calculator)) or build a vetted diversion loop.",
    ],
    exhibits: odcPermitsCivilExhibits["En-route civil work, toll plazas, and bridge bypass math"],
  },
  {
    heading: "Escort vehicles, night curfews, and Section 194(1A) ₹20,000 penalty",
    paragraphs: [
      "Under **Section 194(1A) of the Motor Vehicles Act, 1988**, operating an over-dimensional vehicle attracts a baseline ₹20,000 fine plus mandatory off-loading/detention - unless the move holds a formal exemption permit from a competent Central or State authority.",
      "Crucially, that statutory protection is conditional: deviating from the approved portal route, exceeding 18.0 tonnes per axle row (Paragraph 14.1 breach), or moving during prohibited daytime hours without the mandated front/rear pilot escort vehicles voids the exemption and exposes both carrier and consignor to detention.",
    ],
    exhibits: odcPermitsCivilExhibits["Escort vehicles, night curfews, and Section 194(1A) ₹20,000 penalty"],
  },
  {
    heading: "How to structure an ODC purchase order without hidden cost blowups",
    paragraphs: [
      "Never bundle trailer hire, utility shutdown deposits, civil ramping, and detention into one opaque lump sum. A clean EPC or plant PO separates: (1) Axle-line + ballast puller mobilization/hire, (2) Fuel & special-passage toll receipts, (3) MoRTH & State PWD fees at actuals, (4) Utility shutdown deposits & boom-lift crews, (5) Escort vehicles, and (6) Empty-return positioning.",
      "Need verified hydraulic trailer partners and an ODC route survey desk? Source vetted heavy-haul carriers directly on [TranZfort](/network/tranzfort) with 0% commission, or engage [ZAFTYS Dedicated & Project 3PL](/logistics/dedicated-fleet) for coordinated heavy-haul execution.",
    ],
  },
  {
    heading: "Ten-point ODC route survey & pre-dispatch budgeting checklist",
    paragraphs: [
      "Before mobilizing a hydraulic trailer or mechanical low-bed, run the 10-step pre-dispatch SOP below. Verify your e-Way Bill 20 km/day validity window in our [e-Way Bill Validity Calculator](/free-tools/eway-bill-validity-calculator), match trailer specs in our [ODC Trailer Selection Guide](/blog/odc-trailer-selection-flatbed-semi-low-bed-low-bed-hydraulic-india), and store every permit PDF and shutdown receipt in [ZAFTYS TMS](/zaftys-tms).",
    ],
    exhibits: odcPermitsCivilExhibits["Ten-point ODC route survey & pre-dispatch budgeting checklist"],
  },
];
