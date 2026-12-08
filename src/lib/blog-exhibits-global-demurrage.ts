/** Deep-research exhibits: demurrage, detention, per diem, and free time.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const demurrageDetentionHeadings = {
  clocks: "Three clocks that arrive on one invoice",
  demurrage: "Demurrage inside the terminal",
  detention: "Detention and per diem outside the gate",
  freetime: "Typical free-time bands are contracts, not FMC day counts",
  storage: "Carrier demurrage versus terminal storage",
  invoice: "What 46 CFR 541.6 requires on a US invoice",
  thirty: "The 30-calendar-day issuance rule in 46 CFR 541.7",
  weekends: "Weekends, holidays, and when free time becomes calendar days",
  exams: "Customs exams, closed gates, and empty-return refusals",
  dispute: "A dispute pack mapped to the billing rule",
  negotiate: "Negotiating combined free time before the booking",
  model: "Putting free-time burn into the landed-cost model",
} as const;

export const demurrageDetentionKpis: readonly BlogKpi[] = [
  {
    value: "Inside",
    label: "Demurrage, full box in the terminal",
    detail:
      "Carrier charge for a full container that stays in the marine terminal or ramp past free time. The day count is the tariff or contract, not an FMC statute.",
  },
  {
    value: "Outside",
    label: "Detention or per diem",
    detail:
      "Charge for keeping the carrier's equipment outside the terminal past free time. Some tariffs use 'per diem' for more than one of these clocks. Read the definition in the contract.",
  },
  {
    value: "30 days",
    label: "US invoice deadline, 46 CFR 541.7",
    detail:
      "The billing party must issue the invoice within 30 calendar days of the date the charge was last incurred, or the billed party need not pay. An NVOCC has 30 days from the invoice it received.",
  },
  {
    value: "541.5",
    label: "Missing fields void the duty to pay",
    detail:
      "Failure to include any required minimum information eliminates any obligation of the billed party to pay the charge.",
  },
  {
    value: "Not a day count",
    label: "FMC does not fix free time",
    detail:
      "Four or five dry days and two or three reefer days are market patterns. The Federal Maritime Commission does not set a universal free-time length.",
  },
  {
    value: "545.5",
    label: "Incentive principle",
    detail:
      "A US demurrage or detention invoice must certify that the charges are consistent with FMC rules, including 46 CFR 545.5, and that the billing party's performance did not cause the charge.",
  },
] as const;

export const demurrageDetentionTakeaways = [
  "Demurrage is the inside-terminal clock on a full container. Detention (often called per diem) is the outside clock on the carrier's equipment. Confirm the words in the tariff, because some lines use 'per diem' for both.",
  "Free-time lengths are contract and terminal practice. A typical dry import band of about 4 to 5 days, or a shorter reefer band, is not an FMC rule.",
  "What US law does fix is the invoice: 46 CFR 541.6 lists the minimum contents, 541.5 removes the duty to pay if those contents are missing, and 541.7 sets a 30-calendar-day issuance limit.",
  "Terminal storage is a different invoice from carrier demurrage. You can owe both for the same day when the terminal and the line bill separately.",
  "A customs exam, a closed empty-return gate, or a missing appointment does not automatically stop the clock. Dispute with dates, screenshots, and the availability facts 541.6 already requires the carrier to print.",
  "Negotiate combined free time in the booking or service contract, then put a burn case into the landed-cost model before you call a low ocean rate cheap.",
] as const;

export const demurrageDetentionReferences = [
  "[46 CFR Part 541](https://www.ecfr.gov/current/title-46/chapter-IV/subchapter-B/part-541): demurrage and detention billing requirements.",
  "[46 CFR 541.5](https://www.ecfr.gov/current/title-46/section-541.5): missing required information eliminates the obligation to pay.",
  "[46 CFR 541.6](https://www.ecfr.gov/current/title-46/section-541.6): minimum invoice contents (identity, time, rate, dispute path, certifications).",
  "[46 CFR 541.7](https://www.ecfr.gov/current/title-46/section-541.7): invoices within 30 calendar days of the last charge date, with a separate NVOCC clock.",
  "[Federal Register, 26 February 2024 (2024-02926)](https://www.federalregister.gov/documents/2024/02/26/2024-02926/demurrage-and-detention-billing-requirements): final rule preamble, including the response that free time is not a single FMC day count.",
  "[FMC announcement of the billing rule](https://www.fmc.gov/articles/fmc-publishes-final-rule-on-detention-and-demurrage-billing-practices/): agency summary of the billing practices rule.",
  "[46 CFR 545.5](https://www.ecfr.gov/current/title-46/section-545.5): interpretive rule on demurrage and detention incentive, named in the 541.6 certification.",
  "[ZAFTYS ocean surcharge glossary](/blog/ocean-freight-surcharges-decoded-gri-baf-caf-pss-thc-guide): how terminal handling and related destination charges sit beside free time.",
] as const;

export const demurrageDetentionExhibits: Record<string, readonly BlogExhibit[]> = {
  [demurrageDetentionHeadings.clocks]: [
    {
      kind: "flow",
      caption: "One import container, three possible invoices",
      source: "Industry framing used by the FMC rule ('demurrage or detention', including per diem). Always confirm definitions in the tariff.",
      items: [
        { title: "Discharge to availability", body: "The box is on the terminal. Free time has not started until the line's availability rule says it has. Read that rule." },
        { title: "Availability to out-gate", body: "Demurrage: the full container is using the terminal past the last free day." },
        { title: "Out-gate to empty return", body: "Detention or per diem: you are holding the carrier's equipment outside." },
        { title: "Yard space itself", body: "Terminal storage may be billed by the terminal operator on top of carrier demurrage." },
      ],
    },
    {
      kind: "tiles",
      caption: "Words that get mixed on the same PDF",
      source: "Carrier tariffs differ. This tile set is a reading guide, not a universal dictionary.",
      items: [
        { title: "Demurrage", body: "Usually the line's charge for the full box inside the terminal or rail ramp after free time." },
        { title: "Detention", body: "Usually the line's charge after the box has left, until the empty (or the full export box) is back." },
        { title: "Per diem", body: "Often a synonym for detention. Sometimes a tariff uses it for both clocks. The contract definition wins." },
        { title: "Storage", body: "The terminal's charge for the space. It is not automatically included in demurrage." },
      ],
    },
  ],
  [demurrageDetentionHeadings.demurrage]: [
    {
      kind: "timeline",
      caption: "Illustrative dry import: 5 free days, then a charge",
      source: "Illustration of a contractual clock. Five days is a common pattern, not 46 CFR text. Weekends depend on the tariff.",
      items: [
        { phase: "Day 0", title: "Container available", body: "Availability date is a required field on a US invoice (541.6(b)(6)). If the line could not actually deliver the box, that date is the dispute." },
        { phase: "Days 1 to 5", title: "Free time in this example", body: "No demurrage line yet. Confirm whether these are working days or calendar days in your tariff." },
        { phase: "Day 6", title: "First chargeable day", body: "The daily rate in the tariff applies. Many tariffs step the rate up after further days." },
        { phase: "Out-gate", title: "Demurrage stops, detention may start", body: "Leaving the terminal ends the inside clock. It starts the outside clock if that free time is separate." },
      ],
    },
    {
      kind: "stacked",
      caption: "Share of an illustrative 9-day dwell when 5 days were free",
      source: "Pedagogy: 5 free days (56 percent) and 4 chargeable days (44 percent). Not an FMC allocation and not a rate.",
      items: [
        { label: "Free days", value: 56, color: zaftysViz.teal },
        { label: "Chargeable demurrage days", value: 44, color: zaftysViz.warm },
      ],
    },
    {
      kind: "callout",
      caption: "Availability is the start, not the vessel arrival photo",
      source: "46 CFR 541.6(b)(6) requires the container availability date on import invoices.",
      items: [
        {
          title: "A box on the ship is not an available box",
          body: "If the invoice starts free time before the container was actually available, the timing block of 541.6 is the first place to look.",
          tone: "navy",
        },
      ],
    },
  ],
  [demurrageDetentionHeadings.detention]: [
    {
      kind: "table",
      variant: "compare",
      caption: "Inside clock versus outside clock",
      source: "Standard commercial framing. Per-diem labels vary by carrier.",
      headers: ["Question", "Demurrage", "Detention / per diem"],
      rows: [
        ["Where is the container?", "Inside the terminal or ramp", "Outside, at the warehouse or yard"],
        ["What are you using?", "Terminal space and the full box", "The carrier's equipment"],
        ["What ends it?", "Out-gate of the full container", "Return of the empty to the agreed depot"],
        ["Who usually invoices?", "Ocean carrier (sometimes via the terminal)", "Ocean carrier"],
        ["US invoice rule", "46 CFR Part 541 if it is demurrage", "46 CFR Part 541 if it is detention, including per diem"],
      ],
    },
    {
      kind: "flow",
      caption: "Export detention is the mirror image",
      source: "541.6(b)(7) requires the earliest return date on export invoices.",
      items: [
        { title: "Empty pickup", body: "You take the carrier's empty to the shipper." },
        { title: "Load and return", body: "Free time runs until the earliest return date and the allowed days in the tariff." },
        { title: "Late return of the full box", body: "Detention accrues if you miss the return window. The invoice must show the earliest return date." },
      ],
    },
  ],
  [demurrageDetentionHeadings.freetime]: [
    {
      kind: "ranges",
      caption: "Planning bands shippers actually see (typical, not law)",
      source: "Market pattern only. The FMC final rule does not prescribe a universal free-time length. Your service contract controls.",
      items: [
        { label: "Dry import demurrage", detail: "A common published starting point. Congested ports and contracts often differ.", low: 4, high: 7, suffix: " days" },
        { label: "Reefer import demurrage", detail: "Usually shorter because the terminal is powering the box.", low: 2, high: 4, suffix: " days" },
        { label: "Negotiated combined free time", detail: "A commercial target from availability to empty return on congested gateways. Write it into the booking.", low: 10, high: 14, suffix: " days" },
      ],
    },
    {
      kind: "bars",
      caption: "Illustrative chargeable days if free time is 5 dry or 3 reefer and dwell is 8 days",
      source: "Subtraction only. It assumes the clock runs on the days you think it runs. Check working-day rules.",
      unit: "chargeable days",
      items: [
        { label: "Dry, 5 free, 8 dwell", value: 3 },
        { label: "Reefer, 3 free, 8 dwell", value: 5 },
        { label: "Combined 12-day grant, 8 dwell", value: 0 },
      ],
    },
    {
      kind: "callout",
      caption: "Say 'typical' out loud when you brief finance",
      source: "Federal Register final rule (2024-02926): free time remains carrier, terminal, and contract specific.",
      items: [
        {
          title: "Do not cite the FMC for '5 free days'",
          body: "Cite the FMC for the invoice contents, the 30-day issuance rule, and the incentive principle. Cite the tariff for the number of free days.",
          tone: "warm",
        },
      ],
    },
  ],
  [demurrageDetentionHeadings.storage]: [
    {
      kind: "table",
      variant: "compare",
      caption: "Two bills, one box, one day",
      source: "US and common-law port practice. Some terminals collect a combined wharf charge; others bill storage beside the line's demurrage.",
      headers: ["Invoice", "Who sends it", "What it prices", "What it does not forgive"],
      rows: [
        ["Carrier demurrage", "Ocean line or its agent", "Use of the line's container inside the terminal past free time", "The terminal's own storage tariff"],
        ["Terminal storage", "Marine terminal operator", "Ground slots and yard time", "The line's equipment free time"],
        ["Combined wharf demurrage", "Terminal, where the port works that way", "A blended terminal charge", "Read whether the line still bills a separate demurrage"],
      ],
    },
    {
      kind: "donut",
      caption: "Illustrative split of a 1,250-unit destination dwell bill",
      source: "Pedagogy only: demurrage 600 (48 percent), storage 250 (20 percent), detention 400 (32 percent). Not a port index.",
      slices: [
        { label: "Carrier demurrage", value: 48, color: zaftysViz.navy },
        { label: "Terminal storage", value: 20, color: zaftysViz.teal },
        { label: "Detention after out-gate", value: 32, color: zaftysViz.warm },
      ],
    },
  ],
  [demurrageDetentionHeadings.invoice]: [
    {
      kind: "table",
      caption: "46 CFR 541.6 minimum contents, grouped",
      source: "eCFR 46 CFR 541.6(a) through (e). The regulation text controls.",
      headers: ["Block", "The invoice must include", "Why you care"],
      rows: [
        ["(a) Identity", "B/L numbers, container numbers, import port of discharge, and why you are the party liable", "Wrong party or wrong box is visible on the face"],
        ["(b) Time", "Invoice date and due date, free days, free-time start and end, import availability date, export earliest return date, and the specific dates charged", "You can recompute the days without calling a help desk"],
        ["(c) Rate", "Total due, the tariff or contract rule that sets the daily rate, and the specific rate or rates", "A lump sum with no rule number is incomplete"],
        ["(d) Dispute path", "Contact for mitigation or waiver, a public URL or QR to the evidence rules, and the timeframes to ask and to get an answer", "The path has to be on the invoice, not only in a portal you cannot find"],
        ["(e) Certifications", "Charges consistent with FMC demurrage rules including 46 CFR 545.5, and the billing party did not cause the charge", "A certification you can test against gate records"],
      ],
    },
    {
      kind: "callout",
      caption: "541.5 is the consequence, not a courtesy",
      source: "46 CFR 541.5: failure to include any required minimum information eliminates any obligation to pay the applicable charge.",
      items: [
        {
          title: "A missing free-time start date is not a formatting nit",
          body: "If a required element is absent, the billed party is not obliged to pay that charge. Say which paragraph is missing, in writing.",
          tone: "warm",
        },
      ],
    },
  ],
  [demurrageDetentionHeadings.thirty]: [
    {
      kind: "timeline",
      caption: "Two different 30-day clocks in 541.7",
      source: "46 CFR 541.7(a) and (b). Calendar days.",
      items: [
        { phase: "Last charge date", title: "Vessel-operating carrier clock starts", body: "The billing party must issue the invoice within 30 calendar days. After that, the billed party need not pay." },
        { phase: "Invoice the NVOCC received", title: "NVOCC clock starts later", body: "An NVOCC must invoice its customer within 30 calendar days of the invoice it received, not of the last charge date." },
        { phase: "Wrong person billed", title: "Correction does not restart the original window", body: "541.7(d): a corrected invoice to the right party still has to fall within 30 days of the last charge date." },
        { phase: "NVOCC dispute notice", title: "Extra 30 days upstream", body: "541.7(c): if the NVOCC tells its billing party that its own customer disputed the charge, that upstream party must allow another 30 days." },
      ],
    },
    {
      kind: "steps",
      caption: "How to test a late invoice",
      source: "46 CFR 541.7. Count calendar days, including weekends.",
      items: [
        { title: "Find the last date charged", body: "Use the specific dates in the 541.6(b)(8) list, not the invoice print date." },
        { title: "Find the issuance date", body: "Invoice date on the face. If you are the NVOCC's customer, also ask for the upstream invoice date." },
        { title: "Count 30 calendar days", body: "If issuance is later, write that 541.7 removes the obligation to pay." },
        { title: "Do not ignore a timely invoice that is merely high", body: "A timely, complete invoice is a tariff dispute, not a 541.7 dispute." },
      ],
    },
  ],
  [demurrageDetentionHeadings.weekends]: [
    {
      kind: "table",
      variant: "compare",
      caption: "A common pattern, and why you still read the tariff",
      source: "Commercial practice. Not an FMC day-count rule.",
      headers: ["Phase", "Pattern many tariffs use", "What still varies"],
      rows: [
        ["During free time", "Working days, skipping weekends and listed port holidays", "Which holidays, and whether the free day count pauses"],
        ["After the last free day", "Every calendar day, including Saturday, Sunday, and holidays", "The daily rate step-ups"],
        ["Rail ramps", "Often a different free-time table from the marine terminal", "Whether ramp storage is a third invoice"],
        ["Combined free time deals", "One clock from availability to empty return", "Whether weekends count inside the grant"],
      ],
    },
    {
      kind: "callout",
      caption: "Once you are in demurrage, Saturday is usually not free",
      source: "Typical carrier tariffs. Confirm the rule number printed under 541.6(c).",
      items: [
        {
          title: "Do not assume the free-time holiday rule survives into the chargeable period",
          body: "Many tariffs are generous only until the last free day. The first chargeable day often starts a calendar-day meter.",
          tone: "navy",
        },
      ],
    },
  ],
  [demurrageDetentionHeadings.exams]: [
    {
      kind: "tiles",
      caption: "Events that feel like a pause and often are not",
      source: "Tariff practice plus the 46 CFR 545.5 incentive principle: charges should promote freight fluidity, and the billing party certifies it did not cause the charge.",
      items: [
        { title: "Customs exam", body: "Most line tariffs keep the clock running during a government hold. Dispute days when the terminal did not make the box available for exam or after release." },
        { title: "No empty-return appointments", body: "Screenshot the appointment board or the line's 'duals only' or 'no empties' notice for each day you claim." },
        { title: "Line or terminal closed the gate", body: "A closure the billing party caused sits under the 541.6(e)(2) certification that its performance did not cause the charge." },
        { title: "Broker document query", body: "A vague invoice you can fix is your delay. It does not stop demurrage by itself. Fix the file the same day." },
      ],
    },
    {
      kind: "steps",
      caption: "Evidence to collect while the day is still today",
      source: "Dispute practice aligned to availability and earliest-return facts.",
      items: [
        { title: "Availability notice", body: "Save the line's availability timestamp and any 'not grounded' or customs-hold status." },
        { title: "Appointment attempts", body: "Screenshot refusals with the date visible." },
        { title: "Empty-return instruction", body: "Save the depot and the 'not accepted' notice." },
        { title: "Out-gate and in-gate tickets", body: "These bookend detention. Without them you are arguing from memory." },
      ],
    },
  ],
  [demurrageDetentionHeadings.dispute]: [
    {
      kind: "table",
      caption: "Dispute checklist mapped to 541.6",
      source: "Each row tests a required invoice element or a 541.5 / 541.7 consequence.",
      headers: ["Check", "Regulation", "If it fails"],
      rows: [
        ["B/L, container, port, and why you were billed", "(a)", "Wrong party or unidentified box. 541.5 if a required element is missing."],
        ["Free-time start, end, allowance, availability or earliest return, dates charged", "(b)", "You cannot audit days. Missing element: 541.5."],
        ["Total, rule number, and daily rates", "(c)", "Lump sum. Ask for the rule. Missing element: 541.5."],
        ["Contact, public dispute URL, and timeframes", "(d)", "No path to mitigation on the face of the invoice."],
        ["545.5 certification and 'we did not cause this'", "(e)", "Test against your gate and appointment evidence."],
        ["Issued within 30 calendar days", "541.7", "Late invoice: no obligation to pay. NVOCCs use the date they received the upstream invoice."],
      ],
    },
    {
      kind: "steps",
      caption: "Send the request so the undisputed days can still move",
      source: "Operational sequence. The invoice's own timeframe under 541.6(d)(3) is the deadline that applies.",
      items: [
        { title: "Separate agreed days from disputed days", body: "Pay the undisputed portion if that is what releases the cargo or the equipment, and say you are doing so without waiving the rest." },
        { title: "Cite the box, the days, and the amount", body: "One email per invoice, with the evidence attached, to the contact printed on the invoice." },
        { title: "Name the paragraph", body: "541.5, 541.6, or 541.7, in plain sentences. Attach the screenshot or ticket that proves it." },
        { title: "Escalate on covered US shipments", body: "If a complete, timely objection is ignored, the FMC charge-complaint process is the formal path. Use it for FMC-regulated invoices, not as a slogan for every foreign port." },
      ],
    },
  ],
  [demurrageDetentionHeadings.negotiate]: [
    {
      kind: "ranges",
      caption: "What to ask for in the recap, as a negotiation range",
      source: "Commercial targets for congested gateways (US coasts, Rotterdam, Felixstowe, Nhava Sheva, and peers). Not a regulation and not a promise that the line will grant them.",
      items: [
        { label: "Dry demurrage free time", detail: "Start from the tariff, then ask for the band that covers your broker and trucking dwell.", low: 5, high: 7, suffix: " days" },
        { label: "Detention free time", detail: "Separate from demurrage unless you win a combined clock.", low: 5, high: 7, suffix: " days" },
        { label: "Combined alternative", detail: "One clock from availability to empty return. Easier to operate if the line will write it.", low: 10, high: 14, suffix: " days" },
      ],
    },
    {
      kind: "callout",
      caption: "If it is not on the booking confirmation, you do not have it",
      source: "Service-contract practice. Verbal 'we usually give seven' is not free time.",
      items: [
        {
          title: "Write the days, the clock start, and the equipment type",
          body: "Dry and reefer differ. Combined free time should say whether it replaces both clocks. Store the recap next to the bill of lading.",
          tone: "teal",
        },
      ],
    },
  ],
  [demurrageDetentionHeadings.model]: [
    {
      kind: "table",
      caption: "Illustrative burn: USD 150 then USD 250 per day after 5 free days",
      source: "Pedagogy only. Real tariffs step differently and add storage. Model your own rates in the landed-cost calculator.",
      headers: ["Dwell after availability", "Free days used", "Chargeable days", "Illustrative demurrage"],
      rows: [
        ["4 days", "4", "0", "USD 0"],
        ["8 days", "5", "3", "USD 450 at a flat 150"],
        ["12 days", "5", "7", "USD 1,550 if days 6 to 8 are 150 and days 9 to 12 are 250"],
      ],
    },
    {
      kind: "bars",
      caption: "Those illustrative totals",
      source: "Same pedagogical step. Do not paste into a quote.",
      unit: "USD",
      items: [
        { label: "4-day dwell", value: 0 },
        { label: "8-day dwell", value: 450 },
        { label: "12-day dwell", value: 1550 },
      ],
    },
    {
      kind: "steps",
      caption: "Put the burn next to the ocean rate",
      source: "ZAFTYS landed-cost calculator for LCL versus FCL. Free-time days remain an input you type, not a default law.",
      items: [
        { title: "Enter the ocean rate and destination fixed fees", body: "THC, documentation, and delivery order sit beside demurrage, not inside it." },
        { title: "Add a dwell case", body: "Use your real free-time grant and a pessimistic dwell, not the best week you ever had." },
        { title: "Compare LCL and FCL", body: "LCL cargo can sit in a CFS on a different clock. Do not assume FCL free time covers a consol box." },
        { title: "Revisit Incoterms", body: "Under CIF you still own destination dwell. The seller's freight payment did not buy your free time." },
      ],
    },
  ],
};
