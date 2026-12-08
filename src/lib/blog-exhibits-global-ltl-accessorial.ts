/** Deep-research exhibits: US and Canada LTL accessorial fees.
 * Spaced hyphens only. Dollar bands are illustrative carrier-tariff ranges, not federal mandates.
 */
import { zaftysViz } from "@/lib/blog-exhibits-tms-eval";
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const ltlAccessorialKpis: readonly BlogKpi[] = [
  {
    value: "180 days",
    label: "Overcharge contest window",
    detail:
      "49 U.S.C. 13710: a shipper must contest a motor-carrier bill within 180 days of receipt. 49 CFR Part 378 sets the claim procedure.",
  },
  {
    value: "15 to 30 min",
    label: "Typical LTL free time",
    detail:
      "Rules tariffs, not a federal clock. Full truckload free time is commonly about 2 hours. After LTL free time, carriers bill in 15-minute steps.",
  },
  {
    value: "USD 290",
    label: "Worked undisclosed-fee gap",
    detail:
      "Illustrative Chicago to Dallas case: declaring liftgate and limited access on the quote versus full published tariff after delivery.",
  },
  {
    value: "2,500 to 3,000 lb",
    label: "Common liftgate cap",
    detail:
      "Platform depth is often 48 to 60 inches. A longer pallet can be refused even when the fee was prepaid.",
  },
  {
    value: "96 inches",
    label: "Common overlength trigger",
    detail:
      "Carrier practice, not an NMFTA statute. Fees step up again around 12 feet and 16 feet. Confirm the rules tariff item.",
  },
  {
    value: "750 cu ft",
    label: "Common cubic-capacity tripwire",
    detail:
      "Low-density freight that also occupies a long run of floor can be re-rated off the discounted class tariff. Ask for volume LTL first.",
  },
] as const;

export const ltlAccessorialTakeaways = [
  "A dock-to-dock LTL rate assumes a forklift or a standard dock, open receiving hours, accurate weight and class, and no driver wait. Every exception is an accessorial.",
  "Dollar amounts live in the carrier rules tariff. Publish them as typical ranges. They are not set by FMCSA as a national price list.",
  "Declaring liftgate, limited access, and an appointment on the quote keeps the contract discount. Discovering them at the door bills the published tariff.",
  "Limited access is about the trailer, not the zoning word 'commercial'. Schools, job sites, strip malls, and military gates are the usual list.",
  "Contest billing errors within 180 days of receipt under 49 U.S.C. 13710, with the POD, photos, and the tariff item number in the file.",
  "Reclass and inspection fees travel with bad density. Measure the wrapped pallet and run PCF before the BOL, using the freight-class calculator.",
] as const;

export const ltlAccessorialReferences = [
  "[49 U.S.C. 13710](https://uscode.house.gov/us/usc/119-149/t49/s13710/): billing and collection, including the 180-day period for a shipper to contest charges.",
  "[49 CFR Part 378](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-378): overcharge claims, including acknowledgment and disposition timing.",
  "[NMFTA density overview](https://nmfta.org/news/decoding-density-the-freight-factor-you-cant-afford-to-overlook/) and [Docket 2025-1 class breaks](https://help.nmfta.org/hc/en-us/articles/38932132157979-NMFC-Changes-FAQ-Can-you-share-with-us-the-density-and-class-breaks-for-the-new-13-sub-structure): why a dimension error becomes a reclass accessorial.",
  "[ZAFTYS NMFC density guide](/blog/nmfc-freight-class-density-chart-ltl-reclassification-guide): PCF formula, the 13-sub scale, and the W&I dispute pack.",
  "Liftgate, limited access, residential, inside delivery, detention, TONU, and overlength dollars in this guide are illustrative 2026 rules-tariff ranges. Read the named carrier's item before you dispute or budget.",
] as const;

export const ltlAccessorialExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why a dock-to-dock LTL quote is not the invoice you pay": [
    {
      kind: "callout",
      caption: "The baseline the base rate already bought",
      source: "Standard LTL rules-tariff assumption. Your contract addendum can widen it.",
      items: [
        {
          title: "Dock or forklift at both ends",
          body: "No liftgate. The driver sets the pallet at the threshold of a dock, not inside the building and not on a curb.",
          tone: "navy",
        },
        {
          title: "Open commercial hours",
          body: "No appointment and no 'call 24 hours ahead' sentence on the BOL. A note that forces a phone call is an accessorial.",
          tone: "teal",
        },
        {
          title: "Facts on the BOL match the laser",
          body: "Weight, class, and outer dimensions survive the terminal dimensioner. A miss becomes weight-and-inspection plus a reclass, on top of any service fee.",
          tone: "warm",
        },
      ],
    },
    {
      kind: "stacked",
      caption: "Illustrative Chicago to Dallas invoice when services were not on the quote",
      source: "Worked example: USD 340 linehaul plus published-tariff liftgate, limited access, notification, and a billing adjustment. Not a carrier rate confirmation.",
      items: [
        { label: "Base linehaul", value: 340, color: zaftysViz.navy },
        { label: "Liftgate", value: 165, color: zaftysViz.primaryBright },
        { label: "Limited access", value: 175, color: zaftysViz.warm },
        { label: "Notify + adjustment", value: 110, color: zaftysViz.teal },
      ],
    },
  ],
  "Master accessorial reference: what each fee actually buys": [
    {
      kind: "table",
      caption: "What the fee is for, and the illustrative 2026 tariff band",
      source: "Carrier rules tariffs differ. Treat every dollar as a range to verify, not a federal schedule.",
      headers: ["Accessorial", "What triggers it", "Illustrative band", "Practical reduction"],
      rows: [
        ["Liftgate", "No dock or forklift", "USD 85 to 175", "Hold at terminal, or a contracted cap"],
        ["Limited access", "Site the 53ft cannot dock normally", "USD 95 to 190", "Declare on the quote to keep the discount"],
        ["Residential", "Home, apartment, or residential zoning", "USD 110 to 210", "Ship to a commercial dock or the terminal"],
        ["Inside delivery", "Driver crosses the threshold", "USD 125 to 300+", "Keep it dock or curbside"],
        ["Appointment / notify", "Call-ahead or a timed window", "USD 35 to 85", "Print open receiving hours on the BOL"],
        ["Detention", "Wait past free time", "USD 75 to 125 per hour", "Stage freight before the driver arrives"],
        ["Reclass / W&I", "Laser or scale beats the BOL", "USD 100 to 400+ plus rate difference", "Weigh and measure the wrapped pallet"],
        ["Overlength", "Handling unit about 8 ft or longer", "USD 75 to 250, higher past 12 ft", "Shorter crates, or volume LTL"],
        ["Re-delivery", "Closed, refused, or missed window", "USD 95 to 225 plus storage", "Confirm hours and a phone number"],
        ["TONU", "Truck ordered, freight not ready or cancelled late", "USD 150 to 350", "Cancel hours before the cutoff"],
        ["Hazmat", "Fully regulated dangerous goods", "USD 45 to 95", "Check limited-quantity eligibility first"],
      ],
    },
    {
      kind: "ranges",
      caption: "Illustrative midpoint band for the fees that most often surprise a first invoice",
      source: "Same ranges as the table. Low and high are tariff examples, not a quote.",
      items: [
        { label: "Liftgate", detail: "Per pickup or delivery", low: 85, high: 175, suffix: "USD" },
        { label: "Limited access", detail: "Per service location", low: 95, high: 190, suffix: "USD" },
        { label: "Residential", detail: "Often stacks with liftgate", low: 110, high: 210, suffix: "USD" },
        { label: "Inside delivery", detail: "Threshold only, not white glove", low: 125, high: 300, suffix: "USD" },
        { label: "TONU", detail: "After the carrier has dispatched", low: 150, high: 350, suffix: "USD" },
      ],
    },
  ],
  "Worked Chicago to Dallas: declared accessorials versus the tariff penalty": [
    {
      kind: "table",
      variant: "compare",
      caption: "Two-pallet Chicago to Dallas load quoted at USD 340 linehaul",
      source: "Illustrative contract discount versus published tariff. Your addendum numbers will differ.",
      headers: ["Line", "A. Declared on the quote", "B. Found at the door"],
      rows: [
        ["Linehaul", "USD 340", "USD 340"],
        ["Liftgate", "USD 75 contracted", "USD 165 published"],
        ["Limited access", "USD 85 contracted", "USD 175 published"],
        ["Notification", "USD 0 (open hours)", "USD 65"],
        ["Billing adjustment", "USD 0", "USD 45"],
        ["Invoice total", "USD 500", "USD 790"],
      ],
    },
    {
      kind: "bars",
      caption: "The USD 290 gap is the discount you lose by hiding the service",
      source: "Scenario A total USD 500. Scenario B total USD 790. Same freight, same door.",
      unit: "USD",
      items: [
        { label: "Declared upfront", value: 500 },
        { label: "Billed after delivery", value: 790 },
      ],
    },
  ],
  "Limited access: why a commercial address can still be billed": [
    {
      kind: "tiles",
      caption: "Locations major US LTL rules tariffs commonly treat as limited access",
      source: "Operational reading of typical rules tariffs (national LTL carriers). Match the item number on the invoice to the tariff in the contract.",
      items: [
        { title: "Retail and streets", body: "Strip malls, shopping centres, and downtown blocks where a 53ft cannot turn or dock." },
        { title: "Job sites", body: "Construction, mines, and quarries. The address can be 'commercial' and still fail the trailer test." },
        { title: "Institutions", body: "Schools, universities, churches, hospitals, and nursing homes." },
        { title: "Secured gates", body: "Airports, prisons, military bases, and courthouses. Escort time is the point of the fee." },
        { title: "Not a warehouse", body: "Farms, wineries, country clubs, self-storage, and home-zoned offices." },
        { title: "Events", body: "Trade shows, convention centres, and hotels, which often add a separate exhibition item." },
      ],
    },
    {
      kind: "flow",
      caption: "How to classify a new ship-to before the quote",
      source: "Desk practice. A satellite photo is evidence for your file, not a substitute for the carrier's tariff definition.",
      items: [
        { title: "1. Can a 53ft dock?", body: "Look for a real dock or a paved apron. A front door on a retail street is limited access until proved otherwise." },
        { title: "2. Is there a forklift?", body: "No forklift and no dock means liftgate as well. The two fees stack." },
        { title: "3. Are hours open?", body: "If the receiver wants a call or a window, put appointment on the quote. Do not hide it in a BOL comment." },
        { title: "4. Declare, then book", body: "A declared accessorial keeps the contracted price. An undeclared one is repriced at the rules tariff." },
      ],
    },
  ],
  "Liftgate weight, platform depth, and the refusal trap": [
    {
      kind: "ranges",
      caption: "Physical limits that a prepaid liftgate fee does not waive",
      source: "Typical LTL equipment. Heavy-duty rail gates exist. The driver can still refuse a piece that does not fit the gate on the truck that showed up.",
      items: [
        { label: "Standard gate capacity", detail: "Per handling unit, not per shipment", low: 2500, high: 3000, suffix: "lb" },
        { label: "Heavy-duty rail gate", detail: "Only if that equipment was ordered", low: 3000, high: 3500, suffix: "lb" },
        { label: "Platform depth", detail: "A longer pallet overhangs and is often refused", low: 48, high: 60, suffix: "in" },
        { label: "Length that usually fails", detail: "Beyond this, plan a different asset", low: 72, high: 84, suffix: "in" },
      ],
    },
    {
      kind: "callout",
      caption: "Refusal is more expensive than the liftgate line",
      source: "Illustrative redelivery and transfer costs. Not a tariff.",
      items: [
        {
          title: "Over the gate means a second truck",
          body: "A refused pickup or delivery bills redelivery, storage, and often a straight truck or flatbed transfer. Check weight and length in the freight-class calculator before the BOL is cut.",
          tone: "warm",
        },
      ],
    },
  ],
  "Detention clocks: LTL minutes versus truckload hours": [
    {
      kind: "table",
      variant: "compare",
      caption: "Free time is a tariff item, not a nationwide statute",
      source: "Typical US rules. Canada intra-provincial tariffs differ. Write the free-time minutes into the rate confirmation.",
      headers: ["Mode", "Typical free time", "Then"],
      rows: [
        ["LTL under about 5,000 lb", "15 to 30 minutes", "USD 25 to 45 per 15 minutes (about USD 100 to 180 per hour)"],
        ["LTL volume / larger pickup", "Often still under an hour", "Same increment, sometimes a higher hourly floor"],
        ["Truckload", "About 2 hours", "Then an hourly detention rate in the contract"],
      ],
    },
    {
      kind: "timeline",
      caption: "A 30-minute LTL free-time clock that starts only when the driver is at the right door",
      source: "Dispute practice under carrier tariffs. Arrival outside the appointment window is the usual defence.",
      items: [
        { phase: "Arrival", title: "Log the check-in", body: "Ask for ELD or GPS in and out if the invoice claims wait. A BOL stamp time is the minimum evidence." },
        { phase: "0 to 30 min", title: "Free time", body: "Freight should already be wrapped, labeled, and staged. Printing the BOL after the driver arrives spends the clock." },
        { phase: "Minute 31", title: "Paid wait starts", body: "Increments are often 15 minutes. A 50-minute load can be two billed blocks, not 'a few minutes over'." },
        { phase: "Dispute", title: "Late arrival", body: "If the driver missed the window you booked, detention for your unloading time is the line to challenge with the appointment record." },
      ],
    },
  ],
  "TONU, redelivery, and notify-before-delivery": [
    {
      kind: "bars",
      caption: "Illustrative one-time fees that are not on a dock-to-dock rate confirmation",
      source: "Midpoints of the ranges in this guide, for scale only.",
      unit: "USD",
      items: [
        { label: "Notify / appointment", value: 60 },
        { label: "Re-delivery", value: 160 },
        { label: "TONU", value: 250 },
        { label: "Overlength, 8 to 12 ft", value: 160 },
      ],
    },
    {
      kind: "callout",
      caption: "Three sentences on the BOL that create fees",
      source: "Rules-tariff practice.",
      items: [
        {
          title: "Call before delivery",
          body: "A 24-hour notify instruction is an appointment item, often USD 35 to 85, even when the freight is otherwise dock-to-dock.",
          tone: "navy",
        },
        {
          title: "Cancel after dispatch",
          body: "TONU is the charge when the pickup is pulled after the carrier has sent the driver, or the driver arrives and the freight is not ready. Cancel hours ahead of the cutoff.",
          tone: "warm",
        },
        {
          title: "Receiver closed",
          body: "A missed window becomes redelivery plus storage. Put a reachable phone number and real hours on the BOL, not a generic main line.",
          tone: "teal",
        },
      ],
    },
  ],
  "Inside delivery, white glove, and hold-at-terminal": [
    {
      kind: "table",
      variant: "compare",
      caption: "Three different 'last metres' that shippers collapse into one phrase",
      source: "Service definitions vary by carrier. White glove is usually a different product and a different carrier.",
      headers: ["Service", "What the driver does", "What it is not"],
      rows: [
        ["Dock or curbside", "Pallet to the dock or the curb", "Not inside the suite"],
        ["Inside delivery", "Pallet jack past the first doorway, ground floor", "Not stairs, not unpack, not debris removal"],
        ["White glove", "Often two people, placement, unpack, haul-away", "Not a standard LTL accessorial you can assume is offered"],
        ["Hold at terminal", "Consignee collects at the service centre", "The practical way to zero residential plus liftgate"],
      ],
    },
    {
      kind: "donut",
      caption: "Illustrative residential plus liftgate stack that hold-at-terminal avoids",
      source: "Upper-midpoint teaching example: USD 210 residential + USD 175 liftgate. Your avoidance is the sum of the lines you do not order.",
      slices: [
        { label: "Residential", value: 210, color: zaftysViz.warm },
        { label: "Liftgate", value: 175, color: zaftysViz.navy },
      ],
    },
  ],
  "Linear foot and cubic capacity: the silent re-rate": [
    {
      kind: "callout",
      caption: "Correct class does not protect a long, light load",
      source: "Typical cubic-capacity and linear-foot items. Thresholds differ by carrier. Confirm before you rely on a number.",
      items: [
        {
          title: "The tripwire",
          body: "A common pattern: about 10 to 12 linear feet of floor, or about 750 cubic feet at under 6 PCF. The carrier can set aside the discounted LTL class rate and apply a minimum tied to floor space.",
          tone: "warm",
        },
        {
          title: "The exit",
          body: "At roughly 6 standard GMA pallets, 10 linear feet, or 5,000 lb, ask for a spot volume LTL or partial truckload quote. Those prices are built on space and weight, not on a surprise reclass.",
          tone: "teal",
        },
      ],
    },
    {
      kind: "bars",
      caption: "Illustrative re-rate scale once a capacity rule replaces the class tariff",
      source: "Teaching band from carrier practice (about USD 400 to 1,200). Not a calculation of a specific NMFC class.",
      unit: "USD",
      items: [
        { label: "Discounted 6-pallet LTL (example)", value: 480 },
        { label: "Capacity-rule minimum, low", value: 700 },
        { label: "Capacity-rule minimum, high", value: 1200 },
      ],
    },
  ],
  "Overlength handling units and how they stack with freight class": [
    {
      kind: "ranges",
      caption: "Illustrative overlength steps by the longest side of one handling unit",
      source: "Carrier tariffs. The 96-inch line is industry practice, not a sentence in Docket 2025-1.",
      items: [
        { label: "About 8 to 12 ft", detail: "First overlength item", low: 75, high: 250, suffix: "USD" },
        { label: "About 12 to 16 ft", detail: "Extreme length", low: 250, high: 550, suffix: "USD" },
        { label: "About 16 ft and longer", detail: "Often a different asset, not a fee on a pup trailer", low: 400, high: 800, suffix: "USD" },
      ],
    },
    {
      kind: "flow",
      caption: "Class, then length, then capacity: the order the invoice is built",
      source: "How surprise LTL invoices actually stack. See the NMFC guide for the density half.",
      items: [
        { title: "1. Density class", body: "PCF from outer inches and gross pounds sets the class under the 13-sub scale, unless handling, stowability, or liability overrides it." },
        { title: "2. Overlength item", body: "A correct class does not waive an 8-foot length fee on that same piece." },
        { title: "3. Capacity rule", body: "Several long or non-stackable pieces can then leave the class tariff entirely." },
        { title: "4. Service fees", body: "Liftgate and limited access still apply on top if the address needs them." },
      ],
    },
  ],
  "The 180-day overcharge clock under 49 U.S.C. 13710": [
    {
      kind: "timeline",
      caption: "Federal billing clock versus the faster commercial window",
      source: "49 U.S.C. 13710 and 49 CFR Part 378. The 15 to 30 day target is operating practice for a faster credit, not the statute.",
      items: [
        { phase: "Day 0", title: "You receive the bill", body: "The 180-day contest period runs from receipt. Do not wait for the month-end accrual meeting." },
        { phase: "15 to 30 days", title: "Best evidence window", body: "POD, dimensioner photo request, scale ticket, and appointment log are easiest to assemble while the terminal still has the images." },
        { phase: "Claim filed", title: "Part 378 procedure", body: "Overcharge claims have an acknowledgment step and a disposition step in the regulation. Keep the claim in writing." },
        { phase: "Day 180", title: "Contest deadline", body: "After the statutory window, the carrier's defence is late notice. Pay-and-dispute can still work inside the 180 days." },
      ],
    },
    {
      kind: "steps",
      caption: "What the dispute file should contain",
      source: "49 CFR Part 378 claim practice, applied to accessorials and reclass.",
      items: [
        { title: "Rate confirmation", body: "The quote that did not list the accessorial you are challenging, or that listed a lower contracted amount." },
        { title: "BOL and POD", body: "A liftgate or inside-delivery fee needs a delivery receipt that shows the service. No notation, no fee." },
        { title: "Tariff item", body: "Ask for the rules-tariff item number. A fee with no item is an admin line, not a service." },
        { title: "Time stamps", body: "For detention: arrival, departure, and whether that arrival was inside the appointment." },
        { title: "Address proof", body: "For a wrong residential or limited-access code: dock photo, zoning, or the commercial receiving profile." },
      ],
    },
  ],
  "Five-step invoice audit and annual accessorial caps": [
    {
      kind: "steps",
      caption: "Audit this invoice, then cap next year's tariff addendum",
      source: "Illustrative caps (liftgate USD 65, limited access USD 75) are negotiation targets, not market medians.",
      items: [
        { title: "Match every line to the rate confirmation", body: "W&I, reclass, liftgate, limited access, and detention that were not quoted get flagged before payment." },
        { title: "Read the POD", body: "Service fees require evidence the service happened. Detention requires times." },
        { title: "Demand the dimensioner pack on reclass", body: "Photo, certificate, and the class math. Cross-check PCF in the freight-class calculator." },
        { title: "Challenge zoning from the building, not the ZIP", body: "A warehouse dock photo beats a generic 'commercial' argument." },
        { title: "Cap the top three fees annually", body: "At meaningful volume, write flat caps and a longer free-time minute into the addendum. Track leakage monthly." },
      ],
    },
    {
      kind: "image",
      caption: "The liftgate is a separate piece of equipment from the linehaul rate",
      source: "ZAFTYS editorial photograph. Fee amounts in this guide are tariff illustrations.",
      src: "/images/blog/ltl-accessorial-liftgate-detention.jpg",
      alt: "US LTL box truck with the hydraulic liftgate lowered at a warehouse dock",
    },
  ],
};
