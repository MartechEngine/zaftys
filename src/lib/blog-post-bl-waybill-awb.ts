/** Deep-research blog post: Bill of Lading vs Sea Waybill vs Telex Release vs Switch B/L (+ HAWB & MAWB).
 * Expanded edition with hierarchical H3 subsections, 3 worked release scenarios,
 * UCP 600 clause-by-clause discrepancy playbook, 2025 Indian maritime updates, and DO fraud walkthrough.
 */
import type { BlogFaq, BlogSection } from "@/lib/blog-data";
import { blWaybillExhibits } from "@/lib/blog-exhibits-bl-waybill-awb";

const ex = (heading: string) => blWaybillExhibits[heading];

export const blWaybillFaqs: readonly BlogFaq[] = [
  {
    question: "What is the difference between a Bill of Lading and a Sea Waybill?",
    answer:
      "An Original Bill of Lading (OB/L) is a document of title - generally negotiable when made 'To Order' - requiring surrender of one original at destination to release cargo. A Sea Waybill is non-negotiable and not a document of title; cargo releases directly to the named consignee with ID verification and zero paper mailing.",
  },
  {
    question: "Is a Telex Release the same as a Sea Waybill?",
    answer:
      "No. A Sea Waybill is issued directly as a non-negotiable document from Day 1. A Telex Release happens after a 3/3 Original B/L set was already issued: the shipper surrenders all three originals at origin (usually paying a $25-$100 surrender fee) so the carrier sends a release instruction to destination.",
  },
  {
    question: "What happens if you lose all three Original Bills of Lading?",
    answer:
      "You cannot claim the container by just showing your invoice. Carriers normally demand a Letter of Indemnity (LOI) countersigned by a bank for up to 200% of CIF cargo value, often held for 1-6 years, freezing working capital. That is why non-LC, advance-paid shipments should use a Sea Waybill or eBL.",
  },
  {
    question: "Is a Switch Bill of Lading legal?",
    answer:
      "Yes, in genuine triangular or cross-trade deals where a trader legitimately buys from a manufacturer and resells to an end buyer, provided the entire first set of 3/3 OB/Ls is surrendered and cancelled first and shipment facts (date, hazards, real origin for customs) are never falsified.",
  },
  {
    question: "What is the difference between HAWB and MAWB in air freight?",
    answer:
      "A MAWB (Master Air Waybill) is issued by the airline (3-digit IATA prefix + 7-digit serial + Mod-7 check digit) to the consolidator or forwarder. A HAWB (House Air Waybill) is issued by the forwarder to the actual shipper and consignee underneath the MAWB.",
  },
  {
    question: "What is the current air cargo liability limit under the Montreal Convention?",
    answer:
      "Effective 28 December 2024, ICAO raised the Montreal Convention cargo liability limit from 22 SDR/kg to 26 SDR/kg under its Article 24 five-year inflation review. Check the live SDR exchange rate on imf.org and purchase all-risk cargo insurance for high-value air freight.",
  },
  {
    question: "Can an importer use a Sea Waybill under a bank Letter of Credit (LC)?",
    answer:
      "Only if the Letter of Credit explicitly permits a non-negotiable Sea Waybill under UCP 600 Article 21. Most traditional LC banks still prefer a negotiable 3/3 Original Bill of Lading consigned 'To Order of [Issuing Bank]' because it provides physical collateral control.",
  },
  {
    question: "What is a 'claused' or 'dirty' Bill of Lading?",
    answer:
      "A claused (dirty/foul) B/L carries an express notation declaring defective condition of goods or packaging - for example, '4 cartons crushed' or 'drums leaking'. Under UCP 600 Article 27, banks automatically reject claused transport documents on LC presentations.",
  },
  {
    question: "Can Indian Customs release an import container without the shipping line's Delivery Order (DO)?",
    answer:
      "No. Even after Customs assesses your Bill of Entry on ICEGATE and grants Out of Charge (OOC), the port or CFS gate requires an active Delivery Order (DO) from the shipping line (or forwarder under an HBL) confirming freight settlement and B/L surrender.",
  },
] as const;

export const blWaybillSections: readonly BlogSection[] = [
  {
    heading: "Master comparison: OB/L vs Sea Waybill vs Telex Release vs Switch B/L vs eBL",
    paragraphs: [
      "Two containers can leave the same port on the same vessel, yet one importer pays $0 in port demurrage while the other pays $1,184 in waiting fees and bank interest. Nine times out of ten, the difference is not customs duty or ship speed - it is the release document.",
      "Choose a negotiable Original Bill of Lading (OB/L) on a fast 7-day open-account sailing and your paper set sits inside a courier bag while free time runs out. Choose a Sea Waybill before receiving payment and you surrender legal control without holding title. Mismanage a Switch B/L in triangular trade and two live sets can trigger double-delivery liability.",
      "This master guide compares every ocean and air cargo release instrument side by side - Original B/L, Sea Waybill, Telex Release, Switch B/L, MBL vs HBL, and MAWB vs HAWB - covering UCP 600 bank rules, India's 2025 maritime law modernization, worked demurrage arithmetic, ICAO's 26 SDR/kg air cap, and DO fraud prevention.",
    ],
    exhibits: ex("Master comparison: OB/L vs Sea Waybill vs Telex Release vs Switch B/L vs eBL"),
    subsections: [
      {
        heading: "Three legal functions (and which documents carry title)",
        paragraphs: [
          "Every freight document performs up to three legal jobs: (1) receipt acknowledging the carrier took cargo in stated condition, (2) evidence of the contract of carriage terms, and (3) document of title enabling ownership transfer while goods are in transit. Only an Original Bill of Lading (or compliant electronic B/L token) performs all three. Sea Waybills and Air Waybills perform only #1 and #2.",
        ],
      },
    ],
  },
  {
    heading: "Why shipments miss free time on document holds",
    paragraphs: [
      "Illustrative audits of held ocean Delivery Orders show that physical paper and bank delays remain the single largest bottleneck past port free time - accounting for 38% of holds, ahead of unpaid freight or local THC holds (27%) and pending Telex or MBL-HBL mismatches (18%).",
      "Moving open-account and intercompany shipments from courier OB/Ls (5-7 days arrival-to-DO) to Sea Waybills or DCSA eBLs compresses release lead time to under 24 hours. On short-sea Asian lanes (such as China to Nhava Sheva, Singapore to Chennai, or Jebel Ali to Mundra), transit time can be shorter than bank courier transit time.",
    ],
    exhibits: ex("Why shipments miss free time on document holds"),
  },
  {
    heading: "Delay cost, air liability & AWB check-digit math",
    paragraphs: [
      "Port demurrage hits over 10x harder than trade-finance interest on short delays (see our [Demurrage vs Detention vs Per Diem guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide) and test wait charges with our [Detention & Layover Calculator](/free-tools/detention-layover-calculator)). On an illustrative 40ft High Cube carrying $60,000 cargo with 5 free days (Days 6-10 at $150/day, Day 11+ at $250/day), a paper OB/L arriving on Day 11 triggers $85 courier + $1,000 demurrage + $99 finance drag = $1,184 per container, versus $50 for Telex Release or $0 for a Sea Waybill.",
      "On air cargo, ICAO's inflation review raised the Montreal Convention limit from 22 SDR/kg to 26 SDR/kg effective 28 December 2024. Even at the higher cap (using an illustrative $1.35/SDR rate - verify live on imf.org), a 500 kg shipment valued at $40,000 faces a $17,550 carrier cap, leaving $22,450 uncovered without separate cargo insurance.",
    ],
    exhibits: ex("Delay cost, air liability & AWB check-digit math"),
    subsections: [
      {
        heading: "Three quick Mod-7 AWB validation examples",
        paragraphs: [
          "The IATA 11-digit Master Air Waybill check digit catches single-digit typos before customs EDI or ONE Record transmission. Divide the 7-digit serial number by 7; the remainder must match the final check digit:",
        ],
        bullets: [
          "176-12345675: 1,234,567 mod 7 = 5 -> VALID.",
          "176-12345674: remainder is 5, last digit is 4 -> INVALID (re-check source AWB).",
          "098-70000000: 7,000,000 mod 7 = 0 -> VALID (remainder 0 uses check digit 0).",
        ],
      },
    ],
  },
  {
    heading: "Original Bill of Lading (OB/L): To Order, endorsements & accomplishment",
    paragraphs: [
      "An Original Bill of Lading governs who owns the cargo on the water. A Straight (Named) B/L lists a specific company name and is generally non-negotiable. An Order B/L ('To Order' or 'To Order of [Issuing Bank]') transfers ownership via endorsement on the reverse side - making it the standard instrument for international trade finance.",
      "Carriers typically issue a full set of 3 originals (3/3 OB/L) to guard against mail loss. Under the accomplishment rule, presenting one properly endorsed original at destination releases the container and automatically voids the remaining two. Never lose an OB/L set: releasing cargo without one normally requires a bank-countersigned Letter of Indemnity (LOI) for up to 200% of CIF value, often locked for 1-6 years.",
      "India legal update (2025): Parliament modernized colonial maritime statutes via the Bills of Lading Act, 2025 (replacing the Indian Bills of Lading Act, 1856) and the Carriage of Goods by Sea Act, 2025 (replacing the 1925 Act), preserving transfer of rights to consignees and endorsees while updating electronic-readiness powers.",
    ],
    subsections: [
      {
        heading: "Worked scenario A: new overseas buyer on 30% advance / 70% D/P",
        paragraphs: [
          "An Indian auto-parts exporter sells $80,000 of forgings to a first-time buyer in Germany with 30% T/T advance and 70% Documents Against Payment (D/P). Issuing a Sea Waybill here would let the buyer collect cargo without paying the remaining $56,000. Instead, the exporter issues a 3/3 Original B/L consigned 'To Order', endorses it in blank only when routing through the collecting bank, and instructs the bank to release the OB/L strictly upon full payment.",
        ],
      },
    ],
  },
  {
    heading: "Sea Waybill vs Telex Release (stop confusing these two)",
    paragraphs: [
      "Traders frequently treat Telex Release and Sea Waybill as synonyms, but they start from completely different workflows. A Sea Waybill is born non-negotiable at loading with no paper originals printed. A Telex Release begins as a 3/3 OB/L set that must be physically surrendered back to the carrier at origin after funds clear before destination release is authorized.",
      "Golden payment rule: never press 'Approve Telex Release' based on a buyer's PDF SWIFT screenshot. Wait until the cleared funds actually appear on your corporate bank ledger.",
    ],
    exhibits: ex("Sea Waybill vs Telex Release (stop confusing these two)"),
    subsections: [
      {
        heading: "Worked scenario B: advance-paid short-sea sailing (avoiding Telex fees)",
        paragraphs: [
          "A Pune manufacturer receives 100% wire transfer from a sister plant in Jebel Ali before vessel cutoff (4-day ocean transit). Requesting a 3/3 OB/L and later surrendering it for Telex Release wastes both $50-$85 in surrender fees and 1-2 days of desk time. Requesting a Sea Waybill at booking cuts carrier fee to $0 and delivers same-day destination DO release against consignee ID.",
        ],
      },
    ],
  },
  {
    heading: "Switch Bill of Lading & MBL vs HBL",
    paragraphs: [
      "In legitimate triangular trade (for example, a manufacturer in Vietnam selling to a Dubai trader reselling to an Indian buyer at JNPT), a Switch B/L hides the factory name and price. First, all 3/3 first-set OB/Ls must be surrendered and cancelled; only then may the carrier issue the switched second set. Never alter shipment date, port of discharge, or hazardous-goods declarations, and always preserve real country of origin on customs CoO filings.",
      "For consolidated or NVOCC bookings, distinguish the Master B/L (MBL) issued by the ocean carrier from the House B/L (HBL) issued by the freight forwarder. Under an HBL, you clear against the forwarder's DO - cap destination local charges in writing before booking so CIF/CFR shipments do not trigger double-DO surprises.",
    ],
    exhibits: ex("Switch Bill of Lading & MBL vs HBL"),
    subsections: [
      {
        heading: "Worked scenario C: Switch B/L compliance guardrail",
        paragraphs: [
          "A Dubai trading house tries to hide a supplier change while requesting the forwarder to keep the vessel's original sailing date blank and replace 'Made in Vietnam' with 'Dubai Origin' on the switched set. That crosses straight into documentary fraud, violates customs rules on ICEGATE, and voids carrier P&I Club protection. Legitimate switching swaps only commercial parties (shipper/consignee/notify) while keeping physical shipment facts and real Country of Origin 100% accurate.",
        ],
      },
    ],
  },
  {
    heading: "Air freight release: MAWB vs HAWB, e-AWB & Montreal Convention",
    paragraphs: [
      "Because aircraft arrive in 1-3 days - faster than any document courier - air freight almost never uses negotiable title documents. The airline issues a Master Air Waybill (MAWB) with a 3-digit IATA airline prefix, 7-digit serial, and Mod-7 check digit to the consolidator, while the forwarder issues a House Air Waybill (HAWB) beneath it listing the real exporter and importer.",
      "Paperless e-AWB and IATA ONE Record standards remove carbon printing and feed API tracking directly into [ZAFTYS International EXIM AI TMS](/exim-tms) (with live [tracking & visibility](/zaftys-tms/tracking)). Before dispatch, check carton dimensions in the [CBM & DIM Weight Calculator](/free-tools/cbm-dim-weight-calculator) and pair high-value air freight (electronics, pharma, spares) with all-risk cargo insurance above the 26 SDR/kg Montreal Convention limit.",
    ],
    subsections: [
      {
        heading: "Why consolidated air shipments can still stall at destination",
        paragraphs: [
          "Even though an HAWB arrives electronically before landing, importers still face two common release delays: (1) missing or mismatched HAWB manifest transmission by the origin consolidator before flight arrival, and (2) unquoted destination break-bulk, terminal handling, and DO fees billed by the forwarder's Indian agent. Lock both pre-alert confirmation and destination local charges in writing before cargo leaves the origin warehouse.",
        ],
      },
    ],
  },
  {
    heading: "UCP 600 bank LC rules & preventing Delivery Order (DO) fraud",
    paragraphs: [
      "When shipping under a Letter of Credit governed by ICC UCP 600, minor wording errors trigger $75-$150 bank discrepancy fees and stall cargo past port free time. Check every draft B/L character-by-character before the vessel sails.",
    ],
    bullets: [
      "Verify the DO issuer email domain to catch spoofed bank-account changes before wiring destination THC or DO fees.",
      "Cross-match container #, seal #, gross weight, and vessel voyage across B/L, Commercial Invoice, Packing List, Arrival Notice, and Bill of Entry.",
      "Never pay an unknown forwarder's personal UPI for destination fees - remit only to corporate accounts matching the Arrival Notice GSTIN.",
      "Schedule your inland port-to-plant trailer early so Customs OOC and DO clearance transition straight to gate-out before detention begins.",
      "Confirm written OB/L surrender status inside the carrier portal before dispatching a container truck to JNPT, Mundra, or Chennai gates.",
    ],
    subsections: [
      {
        heading: "UCP 600 clause-by-clause discrepancy checklist",
        paragraphs: [
          "Print this reference beside your desk whenever checking a draft B/L, Sea Waybill, or Air Waybill for an LC presentation:",
        ],
        exhibits: [
          {
            kind: "table",
            caption: "UCP 600 key transport document articles & common LC rejection triggers",
            source: "ICC UCP 600 framework. Always verify exact LC field 46A and 47A wording with your trade-finance bank.",
            headers: ["UCP 600 article", "Document covered", "Frequent rejection trigger"],
            rows: [
              ["Article 14(c)", "All transport docs", "Presented past 21 calendar days after shipment (stale B/L)"],
              ["Article 20", "Ocean Bill of Lading", "Missing carrier name, 'as agent for carrier' sig, or Shipped on Board date"],
              ["Article 21", "Sea Waybill", "Presented when LC did not authorize non-negotiable waybill"],
              ["Article 23", "Air Waybill", "Missing actual flight date notation when LC requires it"],
              ["Article 27", "Clean document rule", "Any clause noting defective goods/packaging (crushed/wet cartons)"],
            ],
          },
        ],
      },
      {
        heading: "Composite warning: the spoofed Arrival Notice bank-account scam",
        paragraphs: [
          "An importer's accounts team receives a polished Arrival Notice PDF from 'billing@carrier-desk-india.com' (one hyphen off from the real domain) stating 'temporary bank update - remit Rs 1.45 lakh THC + DO fees to new account'. Always verify any bank-account change by calling the carrier's official website helpline number, never the phone number printed inside the email signature.",
        ],
      },
    ],
  },
  {
    heading: "8-step release selection process board & 20-point EXIM audit matrix",
    paragraphs: [
      "Standardize release-instrument selection before vessel sailing using this decision flow and audit every ocean or air desk with the 20-point matrix below.",
      "Manage DCSA 3.0 & IATA ONE Record BYOC container visibility across [container transportation](/logistics/container-transportation) corridors like [JNPT / Nhava Sheva](/logistics/corridors/jnpt-nhava-sheva-container) and [Mundra Port EXIM](/logistics/corridors/mundra-port-exim) inside [ZAFTYS International EXIM AI TMS](/exim-tms) ($0 Forever Solo TMS or flat $179/mo Team - see [pricing](/pricing)) with offline [NAN-C AI](/nan-c) on 4-16 GB / 24-32 GB GPU. Pair with our free [Commercial Invoice Generator](/free-tools/commercial-invoice-generator), [Packing List Generator](/free-tools/packing-list-generator), and [Container & Pallet Load Calculator](/free-tools/container-pallet-load-calculator), plus our [Import Landed Cost Calculator Guide](/blog/import-landed-cost-calculator-formula-bcd-sws-igst-fob).",
    ],
    exhibits: ex("8-step release selection process board & 20-point EXIM audit matrix"),
  },
];
