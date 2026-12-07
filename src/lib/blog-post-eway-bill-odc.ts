/** Deep-research post sections & FAQs: e-Way Bill Validity & Extension Playbook (2026). */
import { ewayBillOdcExhibits } from "@/lib/blog-exhibits-eway-bill-odc";
import type { BlogFaq, BlogSection } from "@/lib/blog-data";

export const ewayBillOdcFaqs: readonly BlogFaq[] = [
  {
    question: "How is e-Way Bill validity calculated for ODC vs normal cargo in 2026?",
    answer:
      "Under CGST Rule 138(10) and Notification No. 94/2020-CT (effective 1 January 2021), normal cargo gets 1 day for every 200 km (or part thereof). Over Dimensional Cargo (ODC) as defined under CMVR Rule 93 - or multimodal shipments involving at least one leg by ship - gets 1 day for every 20 km (or part thereof), giving 10 times longer validity.",
  },
  {
    question: "What is the e-Way Bill 180-day rule and 360-day extension limit?",
    answer:
      "Effective 1 January 2025, the NIC e-Way Bill portal programmatically blocks generation if the underlying invoice, delivery challan, or bill of supply is dated more than 180 days earlier. It also caps cumulative extensions at 360 days from the original e-Way Bill generation date.",
  },
  {
    question: "When does the e-Way Bill validity clock actually start?",
    answer:
      "Generating Part-A only creates a draft (valid 15 days for Part-B entry) and does not start the validity timer. The clock starts only when Part-B (vehicle registration number) is entered for the first time, and each day expires at 12:00 midnight IST of the following calendar day.",
  },
  {
    question: "How does the midnight IST rule affect late-night factory dispatches?",
    answer:
      "Under Explanation 1 to CGST Rule 138(10), 'relevant date' means the date on which the e-Way Bill has been generated, and each day is counted as the period expiring at midnight of the day immediately following the date of generation. Generating Part-B at 23:45 IST gives 24 hours 15 minutes for Day 1, whereas generating at 00:05 IST gives 47 hours 55 minutes.",
  },
  {
    question: "What is the exact time window to extend an e-Way Bill?",
    answer:
      "You can extend an active e-Way Bill strictly within a 16-hour window: up to 8 hours before its expiry time and up to 8 hours after its expiry time. Once 8 hours past midnight expiry elapse, the portal locks extensions.",
  },
  {
    question: "Does updating Part-B for a breakdown vehicle automatically extend e-Way Bill validity?",
    answer:
      "No. Updating Part-B transfers the active e-Way Bill to the new vehicle number without resetting or extending the expiry date. If the truck needs extra days, you must explicitly select 'Extend Validity' within the 8-hour before / 8-hour after expiry window.",
  },
  {
    question: "Is Ship-To GSTIN mandatory on e-Way Bills in late 2026?",
    answer:
      "No. While GSTN had scheduled mandatory Ship-To GSTIN validation and Voluntary e-Way Bill Closure for August 2026, both enhancements were placed on indefinite hold and remain deferred until further notice.",
  },
  {
    question: "When does Circular 64/38/2018-GST protect against Section 129's 200% penalty?",
    answer:
      "Under Paragraph 5 of CBIC Circular No. 64/38/2018-GST (14 September 2018), if goods are accompanied by a valid invoice and e-Way Bill with no intent to evade tax, 6 minor clerical errors - spelling mistakes with correct GSTIN, PIN errors not altering distance/state, locality address typos, 1-2 digit document or vehicle number typos, and 4-digit HSN mismatches - attract ₹1,000 (₹500 CGST + ₹500 SGST) under Section 125 instead of Section 129.",
  },
  {
    question: "What did the Supreme Court rule in Satyam Shivam Papers on expired e-Way Bills?",
    answer:
      "In Assistant Commissioner (ST) v. M/s. Satyam Shivam Papers Pvt. Ltd. (2022) 14 SCC 157, the Supreme Court held that mere technical expiry of an e-Way Bill caused by external traffic blockades and holidays - with zero intent to evade tax (mens rea) - cannot trigger Section 129 penalties, and imposed ₹59,000 in costs on the revenue authorities.",
  },
  {
    question: "Does a rail-only multimodal shipment qualify for the 20 km/day validity slab?",
    answer:
      "No. CGST Rule 138(10) grants 20 km/day validity only to Over Dimensional Cargo (ODC) or multimodal shipments in which at least one leg involves transport by ship. A rail-plus-road container move that is in-gauge and has no ship leg stays on the 200 km/day normal slab.",
  },
  {
    question: "Do I need a new e-Way Bill if the puller tractor breaks down and is swapped mid-route?",
    answer:
      "No new e-Way Bill is required if the existing one is still valid. You must update Part-B with the relief puller's registration number on the portal before the vehicle moves; failing to update Part-B exposes the move to Section 129 detention.",
  },
  {
    question: "What happens if a recipient does not accept or reject an e-Way Bill within 72 hours?",
    answer:
      "Under CGST Rule 138(12), if the recipient does not communicate acceptance or rejection within 72 hours of the details being made available (or before delivery of goods, whichever is earlier), it is deemed that the recipient has accepted the e-Way Bill.",
  },
];

export const ewayBillOdcSections: readonly BlogSection[] = [
  {
    heading: "Why e-Way Bill validity causes more highway detentions than unpaid GST",
    paragraphs: [
      "Across Indian industrial corridors, the overwhelming majority of Section 129 highway detentions do not involve tax evasion or fake invoices. They involve fully tax-paid consignments whose e-Way Bill expired at midnight while a truck waited in a factory gate queue, swapped a breakdown puller without updating Part-B, or crossed a portal age limit that nobody checked at dispatch.",
      "Under CGST Rule 138, an e-Way Bill is mandatory whenever the consignment value exceeds ₹50,000 (including GST), with narrow state-level intrastate variations and specific exemptions for handicraft goods or job-work movement. Once generated, however, the document is a perishable timer. A 15-minute mistake at the weighbridge or a missed 16-hour extension window turns a compliant shipment into a detained truck facing 200% tax-penalty proceedings.",
      "This playbook breaks down the exact 2025-2026 rules governing Normal (200 km/day) vs ODC (20 km/day) validity, the NIC 180-day invoice age block and 360-day extension ceiling, why GSTN deferred Ship-To GSTIN validation, and how Circular 64/38/2018-GST and Supreme Court precedent protect genuine operators.",
    ],
    exhibits: ewayBillOdcExhibits["Why e-Way Bill validity causes more highway detentions than unpaid GST"],
  },
  {
    heading: "Part-A vs Part-B: when the validity clock actually starts",
    paragraphs: [
      "Most highway detentions start with a simple misunderstanding between invoice date, Part-A creation, and Part-B entry. Under CGST Rule 138, filling Part-A (invoice number, HSN, taxable value, origin, and destination) only saves a temporary draft on the NIC portal for 15 days. Goods cannot move on Part-A alone, and the validity timer does not start.",
      "The validity clock starts only when Part-B - the vehicle registration number - is entered for the first time. That timestamp becomes the 'relevant date' under [CGST Rule 138(10)](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter16/rule138_v1.00.html). Once Part-B is saved, every single day of validity is counted as expiring at 12:00 midnight IST of the calendar day immediately following the date of generation.",
    ],
    subsections: [
      {
        heading: "The 50-km intra-state first-mile and last-mile proviso",
        paragraphs: [
          "Under the provisos to Rule 138(3) and Rule 138(5), where goods are moved for a distance of up to 50 km within the same State or Union Territory from the consignor's place of business to the transporter's booking godown (or from the transporter's godown to the consignee's place), updating Part-B is optional. Even then, the driver must carry the Part-A slip and consignment note, and the long-haul validity clock begins the moment the highway truck's Part-B is entered.",
        ],
      },
      {
        heading: "Worked midnight clock: 23:45 IST vs 00:05 IST",
        paragraphs: [
          "Explanation 1 to Rule 138(10) creates a silent trap for night-shift factory gates. If a dispatcher generates Part-B at 23:45 IST on 10 December for a 180 km haul (1 day validity), the e-Way Bill expires at 23:59 IST on 11 December - giving 24 hours and 14 minutes. Waiting just 20 minutes until 00:05 IST on 11 December pushes expiry to 23:59 IST on 12 December - giving 47 hours and 54 minutes for the exact same truck.",
          "Test your exact dispatch timestamp and distance in our free [e-Way Bill Validity Calculator](/free-tools/eway-bill-validity-calculator) before releasing a truck from the weighbridge.",
        ],
      },
    ],
    exhibits: ewayBillOdcExhibits["Part-A vs Part-B: when the validity clock actually starts"],
  },
  {
    heading: "Normal 200 km vs ODC 20 km: distance slabs and misdeclaration risk",
    paragraphs: [
      "CGST Rule 138(10) divides road freight into two distinct validity speeds. Originally set at 100 km/day in 2018, CBIC Notification No. 94/2020 - Central Tax (effective 1 January 2021) doubled standard cargo validity to 1 day per 200 km or part thereof. Conversely, Over Dimensional Cargo (ODC) and multimodal shipments that include at least one leg by ship remain on 1 day per 20 km or part thereof - a 10x longer transit window.",
      "On a 500 km corridor, a normal 32ft container gets 3 days, whereas a genuine ODC transformer gets 25 days. On a 1,800 km cross-country move, normal cargo gets 9 days while ODC gets 90 days. That 20 km/day allowance exists because hydraulic modular trailers travel at 15-25 km/h, face state night-movement curfews, and pause for railway OHE or DISCOM power-line shutdowns. For full axle-row limits and MoRTH portal fees, see our [MoRTH ODC Guidelines India](/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits) pillar.",
      "Two common misclassifications routinely trigger GST mobile squads. First, a rail-plus-road container move that has no ship leg does not qualify for 20 km/day; it stays on 200 km/day unless the cargo itself is ODC. Second, cargo only qualifies as ODC if it is a single indivisible unit exceeding the vehicle dimensions prescribed under Central Motor Vehicles Rules (CMVR), 1989, Rule 93 (substituted by [GSR 414(E)](https://cgtransport.gov.in/GadgetPDF_File/26062020_GSR%20414%28E%29-dated-26th-June-2020-regardind-dimension-of-vehicles-new.pdf) and [GSR 435(E)](https://www.indiacode.nic.in/ViewFileUploaded?file=14th_gsr_435%28e%29_dated_18th_june_2021_indivisible_loads.pdf&path=AC_CEN_30_42_00009_198859_1517807326286%2Fnotificationindividualfile%2F)).",
      "Never tick the ODC radio button on a normal divisible FTL load (such as palletized cartons, steel coils, or cement) just to buy extra validity days. Enforcement officers measure the physical body and load at checkpoints; a false ODC flag strips compliance protection and invites Section 129 detention. Screen your cargo dimensions first in the [MoRTH ODC Permit & Trailer Matcher](/free-tools/odc-permit-trailer-matcher).",
    ],
    exhibits: ewayBillOdcExhibits["Normal 200 km vs ODC 20 km: distance slabs and misdeclaration risk"],
  },
  {
    heading: "The 16-hour extension window (T-8h to T+8h) and portal reason codes",
    paragraphs: [
      "When a truck is delayed en route by factory unloading queues, highway traffic, or weather, CGST Rule 138(10) allows the generator or transporter to extend validity - but strictly inside a 16-hour window: **up to 8 hours before** the expiry timestamp and **up to 8 hours after** the expiry timestamp. Because most e-Way Bills expire at 23:59 IST, the active window opens at 15:59 IST on expiry day and closes permanently at 07:59 IST the next morning.",
      "A frequent operational mistake is assuming that updating Part-B (for example, after a breakdown vehicle swap) automatically extends validity. It does not. Updating Part-B only changes the vehicle number; to add fresh days from the current location's remaining distance, the user must explicitly trigger the 'Extend Validity' workflow and select one of the portal's valid reason codes.",
      "Once 07:59 IST passes without an extension, the NIC portal locks the e-Way Bill. For long-haul ODC moves and 20+ truck fleets, relying on a driver to call at 11:30 PM guarantees missed windows. Set automated T-8h alerts at 16:00 IST inside [ZAFTYS TMS](/zaftys-tms) so every expiring Part-B is extended during office hours.",
    ],
    exhibits: ewayBillOdcExhibits["The 16-hour extension window (T-8h to T+8h) and portal reason codes"],
  },
  {
    heading: "The 180-day invoice wall, 360-day cap, and Ship-To GSTIN status",
    paragraphs: [
      "Two hard system-level validations enforced by NIC on the [e-Way Bill portal](https://ewaybillgst.gov.in/) since 1 January 2025 now govern every dispatch desk. First is the **180-day base document age limit**: the portal programmatically rejects e-Way Bill generation (including Part-A slips and consolidated EWBs) if the supporting tax invoice, bill of supply, delivery challan, or credit note is dated more than 180 days prior to the generation date.",
      "This 180-day wall frequently catches capital-goods manufacturers and EPC contractors whose machinery sits in yard testing or awaits site readiness for six months after invoicing. If an invoice crosses 180 days before wheels roll, the portal will not issue an e-Way Bill against it - forcing accounting teams to handle fresh documentation or delivery challan restructuring before dispatch.",
      "Second is the **360-day cumulative extension ceiling**: an existing e-Way Bill can no longer be extended indefinitely. NIC caps total cumulative validity at 360 days from the original generation timestamp (`ewayBillDate`). Even on a 1,400 km heavy transformer move (70 days initial validity) hit by monsoon bridge closures and 45-75 day utility shutdown waits, every extension must stay inside that 360-day hard ceiling.",
    ],
    exhibits: ewayBillOdcExhibits["The 180-day invoice wall, 360-day cap, and Ship-To GSTIN status"],
  },
  {
    heading: "Bill-To / Ship-To, Ship-To GSTIN deferral, and 72-hour acceptance",
    paragraphs: [
      "In three-party industrial supply chains (where a distributor or EPC contractor is billed at its corporate office in Mumbai, but goods ship directly to a project site in Nagpur), validity distance must always be computed from the **Dispatch-From PIN** to the actual **Ship-To PIN**. Entering the corporate Bill-To PIN distorts distance and shortchanges transit validity.",
      "Ahead of August 2026, GSTN had announced two major portal upgrades: mandatory **Ship-To GSTIN** validation for Bill-To/Ship-To transactions and a **Voluntary e-Way Bill Closure** option. Both features were subsequently placed on **indefinite hold** by GSTN. Until a fresh rollout date is notified, standard Rule 138 generation and recipient-acceptance workflows remain unchanged.",
      "Meanwhile, remember **CGST Rule 138(12)** (the 72-hour acceptance rule): once an e-Way Bill is generated, the recipient has 72 hours (or until actual delivery, whichever is earlier) to communicate acceptance or rejection on the portal; silence after 72 hours counts as deemed acceptance.",
    ],
    exhibits: ewayBillOdcExhibits["Bill-To / Ship-To, Ship-To GSTIN deferral, and 72-hour acceptance"],
  },
  {
    heading: "Transshipment, puller swaps, and multi-vehicle Part-B rules",
    paragraphs: [
      "Long-haul and ODC moves rarely finish with the exact same tractor-trailer combination that left the origin gate. Mechanical breakdowns, state-border tractor swaps, and feeder-to-linehaul transshipments require disciplined Part-B updates.",
      "Whenever cargo shifts from one truck to another - or an ODC hydraulic module swaps its 3-axle ballast puller - the transporter or consignor must update Part-B with the new vehicle registration number on the portal before the replacement vehicle moves. For knocked-down plant equipment shipped under a single tax invoice across multiple trucks, use the **Multi-Vehicle** option under Rule 138 rather than sending duplicate photocopies of one Part-B.",
      "When consolidating multiple small invoices onto a single truck via **Form EWB-02** (Consolidated e-Way Bill), remember that EWB-02 does not override or extend the individual expiry timestamps of the underlying child e-Way Bills. A single expired child EWB inside a consolidated sheet can still stall the entire vehicle.",
    ],
    exhibits: ewayBillOdcExhibits["Transshipment, puller swaps, and multi-vehicle Part-B rules"],
  },
  {
    heading: "Worked corridor math: ODC transformer vs Normal 32ft MXL container",
    paragraphs: [
      "Comparing two real-world industrial lanes illustrates why validity planning is operational, not theoretical. On a 1,200 km ODC hydraulic move (for example, a power transformer from Hazira to Nagpur), Rule 138(10) grants 60 days of initial validity at 20 km/day. Because hydraulic rigs crawl at 15-25 km/h and pause for State PWD curfews and Railway OHE shutdowns, those 60 days can easily stretch to 120+ days via extensions - still safely inside the 360-day ceiling.",
      "By contrast, a 1,450 km normal 32ft MXL container move (such as Pune to Delhi NCR) receives 8 days at 200 km/day (`ceil(1450 / 200)`). If the truck loses 2 days at an origin weighbridge and 2 days in a border breakdown, a single missed T-8h/T+8h extension at midnight Day 8 exposes the entire consignment to Section 129 detention.",
      "Benchmark your corridor transit time and validity days side-by-side in our [e-Way Bill Validity Calculator](/free-tools/eway-bill-validity-calculator).",
    ],
    exhibits: ewayBillOdcExhibits["Worked corridor math: ODC transformer vs Normal 32ft MXL container"],
  },
  {
    heading: "Highway detention defence: Section 129 vs Circular 64/38/2018-GST",
    paragraphs: [
      "When a commercial vehicle is intercepted by a GST mobile squad, the financial stakes swing sharply between a ₹1,000 administrative fine and a 200% tax penalty under Section 129 of the CGST Act. Knowing the exact boundary between clerical protection and substantive violation saves lakhs in working capital and truck detention.",
      "Under Paragraph 5 of [CBIC Circular No. 64/38/2018-GST](https://www.gstcouncil.gov.in/sites/default/files/Circulars/circular_no.64.pdf) (14 September 2018), where goods are accompanied by a valid tax invoice and e-Way Bill and there is no intent to evade tax, officers must not invoke Section 129 for 6 specific minor discrepancies: (1) spelling errors in consignor/consignee name if GSTIN is correct, (2) PIN code errors that do not alter distance/validity, (3) locality address typos, (4) 1-2 digit typos in document numbers, (5) 4-digit HSN mismatches when the first 2 digits and tax rate are right, and (6) 1-2 digit typos in the vehicle registration number. These cap at ₹500 CGST + ₹500 SGST (₹1,000 total) under Section 125.",
      "Where an e-Way Bill expires strictly due to external factors beyond the transporter's control - such as highway agitations, floods, or weekend closures - the Supreme Court's landmark ruling in *Assistant Commissioner (ST) v. M/s. Satyam Shivam Papers Pvt. Ltd.* ((2022) 14 SCC 157) affirms that mere technical expiry without *mens rea* (intent to evade tax) cannot sustain Section 129 penalties (quashing the order and imposing ₹59,000 in costs on the department). However, relying on litigation is slow and expensive: if a dispatcher simply misses the 8-hour post-expiry window through negligence, the truck still faces multi-day detention.",
      "After delivery, close the compliance loop by pairing the valid e-Way Bill with signed ePOD and FASTag toll logs as detailed in our [ePOD, FASTag and e-Way Bill Billing Guide](/blog/epod-fastag-eway-bill-billing-india).",
    ],
    exhibits: ewayBillOdcExhibits["Highway detention defence: Section 129 vs Circular 64/38/2018-GST"],
  },
  {
    heading: "Master transporter contract clauses for e-Way Bill extensions & detention",
    paragraphs: [
      "Most shipper-transporter disputes after a Section 129 intercept happen because the transport agreement never assigned who watches the midnight clock or who pays when a driver swaps a tractor without calling the plant desk.",
      "Write four concrete SLAs into your master transport contract: a 2-hour breakdown notification window, a 16:00 IST T-8h extension escalation owner, an explicit Rule 93 sign-off before anyone selects the 20 km/day ODC slab, and clear fault-based allocation of Section 129 penalties and trailer detention.",
    ],
    exhibits: ewayBillOdcExhibits["Master transporter contract clauses for e-Way Bill extensions & detention"],
  },
  {
    heading: "Twelve-point dispatch desk checklist: zero-detention e-Way Bill SOP",
    paragraphs: [
      "Eliminating e-Way Bill detentions is an operating discipline across three handoffs: document-age verification (<180 days), Rule 93 ODC screening (200 km vs 20 km), and automated T-8h midnight expiry alerts.",
      "Run your next corridor distance and dispatch timestamp through the free [e-Way Bill Validity Calculator](/free-tools/eway-bill-validity-calculator), verify heavy-haul trailer classes in the [MoRTH ODC Permit & Trailer Matcher](/free-tools/odc-permit-trailer-matcher), and if you manage 20+ active trips or multi-week ODC moves, automate T-8h extension alerts and Part-B tracking inside [ZAFTYS TMS](/zaftys-tms).",
    ],
    exhibits: ewayBillOdcExhibits["Twelve-point dispatch desk checklist: zero-detention e-Way Bill SOP"],
  },
];
