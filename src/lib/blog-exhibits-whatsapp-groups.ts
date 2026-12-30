/** Deep-research exhibits: WhatsApp truck load groups vs structured load apps India.
 * Pure TypeScript. Zero em-dashes or en-dashes; spaced hyphens only.
 */
import type { BlogExhibit, BlogKpi } from "@/lib/blog-data";

export const waGroupsKpis: readonly BlogKpi[] = [
  {
    value: "92 of 100 min*",
    label: "Illustrative morning noise share",
    detail:
      "*Illustrative desk workshop: 38 min scrolling duplicates, 24 min dead calls, 16 min reposting, and 14 min missing specs leave only 8 min for real rate negotiation.",
  },
  {
    value: "Rs 5,500 / trip*",
    label: "Double-forward rate leak",
    detail:
      "*Illustrative gap when a Rs 54,000 party budget passes through two anonymous forwarders before reaching a truck at Rs 48,500 (10.2% lost to zero-value reposting).",
  },
  {
    value: "5 to 8 trips*",
    label: "Wiped by one Rs 15,000 scam",
    detail:
      "*Recovering one fake token-money UPI advance takes 5 net trips at Rs 3,500 contribution or 8 trips at Rs 2,000 flat commission.",
  },
  {
    value: "1930 Helpline",
    label: "Immediate cyber fraud reporting",
    detail:
      "Official MHA / I4C hotline linked to cybercrime.gov.in to freeze stolen UPI and bank funds inside the first 2 hours before cash-out.",
  },
  {
    value: "2-30 day expiry",
    label: "Auto-expiring structured cards",
    detail:
      "Load cards on TranZfort expire automatically or close in one tap when fixed, eliminating recycled ghost posts.",
  },
  {
    value: "0% commission",
    label: "Up to 20 free loads daily",
    detail:
      "Free Android matching with Hindi/English voice read-aloud and direct 1-to-1 chat. Pairs natively with ZAFTYS $0 Solo TMS (app.zaftys.com/request-access) via 1-click overflow.",
  },
] as const;

export const waGroupsTakeaways = [
  "WhatsApp is a chat tool, not a load board: public 200-to-1,024-member groups lack lane filters, payload caps, auto-expiry, verified phone history, and trip photo timelines.",
  "Every anonymous forward costs real money: two unvetted group forwards can widen a Rs 5,500/trip gap (Rs 1.10 lakh/month across 20 trips) between party budget and driver payout.",
  "One Rs 15,000 token-money UPI scam wipes out 5 to 8 clean trips. Never pay upfront booking fees before verifying a real factory address and GST/LR identity.",
  "If defrauded, act within the first 2 hours: call 1930 and log a complaint on cybercrime.gov.in with exact UTR, UPI ID, phone numbers, and exported chat screenshots.",
  "Separate discovery from execution: use TranZfort (0% commission, 20 free loads/day, 2-30 day auto-expiry) for clean discovery and ZAFTYS $0 Solo TMS (app.zaftys.com) for dual ledgers and LR/POD records.",
] as const;

export const waGroupsReferences = [
  "[National Cyber Crime Reporting Portal & 1930 Helpline](https://cybercrime.gov.in) - Ministry of Home Affairs, Indian Cyber Crime Coordination Centre (I4C).",
  "[Bharatiya Nyaya Sanhita (BNS), 2023](https://www.indiacode.nic.in) - effective 1 July 2024: Section 316 (criminal breach of trust, incl. Sec 316(3) for carriers), Section 318 (cheating), Section 319 (cheating by personation).",
  "[Information Technology Act, 2000](https://www.indiacode.nic.in) - Section 4 (electronic records), Section 10A (electronic contracts), Section 66D (cheating by personation via computer resource).",
  "[Parivahan Sewa (VAHAN 4.0 & SARATHI)](https://parivahan.gov.in) - official MoRTH registries for vehicle RC, fitness, permit, and commercial driving licence checks.",
  "[NIC e-Way Bill System](https://ewaybillgst.gov.in) - Part B vehicle number verification prior to gate-out.",
  "[Reserve Bank of India (RBI)](https://www.rbi.org.in) and [NPCI (UPI / NETC)](https://www.npci.org.in) - payment fraud dispute trails and hold alerts.",
  "Related ZAFTYS guides: [Transit Damage & Shortage Claims](/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide) · [FTL vs PTL in India](/blog/ftl-vs-ptl-freight-services-india-cost-break-even-guide) · [5 Hidden Cost Leaks in Heavy Industrial Freight](/blog/5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide).",
] as const;

export const waGroupsExhibits: Record<string, readonly BlogExhibit[]> = {
  "Why everyone uses WhatsApp load groups - and where they break": [
    {
      kind: "table",
      variant: "compare",
      caption: "Open WhatsApp load group vs structured 0% load app (TranZfort)",
      source: "Operational feature comparison for Indian domestic FTL sourcing.",
      headers: ["Freight need", "Open WhatsApp group", "TranZfort (0% load app)"],
      rows: [
        ["Origin to destination search", "Manual scroll and Find text", "Structured lane filter (city, state, route)"],
        ["Truck body & tonnage filter", "Free-text typos (32ft, SXL, cont)", "Fixed fields (body type, payload, class)"],
        ["Auto-expiry of closed loads", "None - circulates for days", "2 to 30-day validity + 1-tap close"],
        ["Rate privacy", "One leak exposes rate to rivals", "Direct 1-to-1 chat with embedded card"],
        ["Hindi + English accessibility", "Random typed text or voice notes", "Bilingual UI + voice read-aloud"],
        ["Document & trip proof", "Buried in 5,000-photo gallery", "Loading, LR & POD pinned to trip"],
        ["Verified desk upgrade path", "None", "Same login opens app.zaftys.com TMS"],
      ],
    },
  ],
  "The 100-minute morning group audit": [
    {
      kind: "donut",
      caption: "Inside 100 morning minutes on open WhatsApp load groups (illustrative*)",
      source: "*Illustrative desk workshop denominator = 100 minutes. Slices sum strictly to 100%.",
      slices: [
        { label: "Scrolling duplicate / stale posts (38 min)", value: 38, color: "#D97706" },
        { label: "Calling dead / booked numbers (24 min)", value: 24, color: "#0F172A" },
        { label: "Reposting same load in 12 groups (16 min)", value: 16, color: "#64748B" },
        { label: "Answering missing-spec replies (14 min)", value: 14, color: "#94A3B8" },
        { label: "Actual fit-truck negotiation (8 min)", value: 8, color: "#0D9488" },
      ],
    },
    {
      kind: "bars",
      caption: "Daily time spent finding or posting 5 active loads (illustrative minutes/day*)",
      source: "*Illustrative morning desk comparison. Actual minutes vary by group count and lane liquidity.",
      unit: " min",
      items: [
        { label: "12 Open WhatsApp Groups (92 wasted + 8 live)", value: 100 },
        { label: "6 Mandi Broker Calls (repeat explanations)", value: 55 },
        { label: "Structured 0% Load App (filter, post once)", value: 14 },
      ],
    },
    {
      kind: "callout",
      caption: "Monthly payroll math on group noise (illustrative*)",
      source: "*Assumes 25 working days and a Rs 25,000/month loading clerk (Rs 125/hr over 200 hrs).",
      items: [
        {
          title: "38.3 hours lost per month",
          body: "92 wasted minutes x 25 working days = 2,300 minutes (38.3 hours), nearly five full 8-hour workdays every month.",
          tone: "warm",
        },
        {
          title: "Rs 4,792/month direct payroll cost",
          body: "38.33 hours x Rs 125/hr = Rs 4,792/month before counting missed return loads or late-gate detention penalties.",
          tone: "navy",
        },
      ],
    },
  ],
  "Forward-chain rate leakage: how 1 load becomes 30 messages": [
    {
      kind: "imageGrid",
      caption: "Group noise multiplier and double-forward rate leak cards (illustrative*)",
      source: "*Illustrative workshop arithmetic. Replace with your own corridor budget and group count.",
      columns: 2,
      mobileColumns: 1,
      items: [
        {
          src: "/images/blog/wa-groups-noise-formula.png",
          alt: "Formula card showing 1 load times 10 WhatsApp groups times 3 forwards equals 30 posts, with 40 daily loads creating about 1,200 unread messages and 92 of 100 minutes wasted versus 14 minutes on a direct 0% load app",
          caption: "Formula board: 1 real load becomes 30 competing posts",
        },
        {
          src: "/images/blog/wa-groups-rate-leak-card.png",
          alt: "Rate clipping stat card showing Rs 5,500 lost per trip on a Rs 54,000 budget after Rs 3,500 forwarder cuts and Rs 2,000 diesel-slip and delay friction, leaving Rs 48,500 for the driver",
          caption: "Stat card: double-forward gap across 20 trips/month = Rs 1.10L",
        },
      ],
    },
    {
      kind: "stacked",
      caption: "Where one Rs 54,000 industrial corridor load goes in open forward chains (illustrative*)",
      source: "*Illustrative 25T corridor budget. Sum equals Rs 54,000 exactly.",
      items: [
        { label: "Reaches driver via WhatsApp (Rs 48,500)", value: 48500, color: "#0D9488" },
        { label: "Forwarder #1 / group admin clip (Rs 2,000)", value: 2000, color: "#0F172A" },
        { label: "Sub-broker forward #2 clip (Rs 1,500)", value: 1500, color: "#D97706" },
        { label: "Unapproved diesel-slip cut (Rs 1,000)", value: 1000, color: "#64748B" },
        { label: "Stale-post delay / idle friction (Rs 1,000)", value: 1000, color: "#94A3B8" },
      ],
    },
    {
      kind: "callout",
      caption: "Scam payback math: trips needed to recover one Rs 15,000 token scam",
      source: "Illustrative contribution benchmarks.",
      items: [
        {
          title: "Principal broker (Rs 3,500 net/trip)",
          body: "Rs 15,000 / Rs 3,500 = 4.29 -> 5 clean trips wiped out by a single fake advance.",
          tone: "warm",
        },
        {
          title: "Commission agent (Rs 2,000 fee/trip)",
          body: "Rs 15,000 / Rs 2,000 = 7.50 -> 8 clean trips wiped out. One 3-minute VAHAN and identity check saves two weeks of desk profit.",
          tone: "teal",
        },
      ],
    },
  ],
  "Six freight scams that thrive inside open load groups": [
    {
      kind: "table",
      caption: "Six common WhatsApp load-group fraud patterns and 10-second red flags",
      source: "Operational fraud awareness guide. Never share unwatermarked KYC documents in public groups.",
      headers: ["#", "Scam pattern", "How it operates", "Who loses", "10-second red flag"],
      rows: [
        [
          "01",
          "Fake token / commission UPI",
          "Posts above-market load; asks Rs 2k-10k booking token before sending loading address; blocks number.",
          "Truck owners & drivers",
          "Any UPI request before verified plant address + GST/LR name",
        ],
        [
          "02",
          "Edited fake payment screenshot",
          "Sends forged PhonePe/GPay/IMPS screenshot for Rs 35k advance; real bank SMS never arrives.",
          "Truck owners & sub-brokers",
          "Releasing cargo before bank app balance reflects UTR",
        ],
        [
          "03",
          "Hijacked / cloned admin number",
          "Copies known transporter DP on new SIM; DMs members asking to send advance to new account.",
          "Parties, brokers & owners",
          "Paying any new account without calling old saved number",
        ],
        [
          "04",
          "Stale / bait rate harvesting",
          "Recycles 5-day-old loads at fake high rates to collect phone numbers, RC photos, and Aadhaar.",
          "Truck owners & brokers",
          "Refusing exact loading point or current weighbridge slot",
        ],
        [
          "05",
          "Recycled RC / forged doc forward",
          "Forwards real owner RC + DL from an older load to impersonate a vehicle and steal cargo.",
          "Shippers & principal brokers",
          "Unwatermarked RC + refusing live photo beside number plate",
        ],
        [
          "06",
          "Mid-route emergency advance trap",
          "Unknown driver demands Rs 5k-15k UPI at dhaba citing challan/tyre/fuel and threatens abandon.",
          "Brokers & shippers",
          "No live breakdown photo and no VAHAN owner confirmation",
        ],
      ],
    },
  ],
  "WhatsApp groups vs commission brokers vs structured 0% apps vs enterprise TMS": [
    {
      kind: "table",
      caption: "Four freight sourcing and execution channels compared",
      source: "Platform terms as of Dec 2026. Confirm live pricing at /pricing and tranzfort.com.",
      headers: ["Criterion", "Open WhatsApp groups", "Traditional mandi broker", "TranZfort (0% load app)", "ZAFTYS AI TMS"],
      rows: [
        ["Platform / broker cut", "Rs 0 join; 5%-12% hidden clips", "5%-12% (Rs 2k-5.5k+/trip)", "0% commission (free app)", "$0 Solo / $79 Dom / $179 EXIM Team"],
        ["Load freshness", "Stale forever (manual reposts)", "Phone-memory dependent", "2 to 30-day auto-expiry", "Live dispatch board & indents"],
        ["Daily posting quota", "Unlimited spam (low signal)", "Phone call capacity", "Up to 20 free loads/day", "Multi-seat unlimited dispatch"],
        ["Lane / body filtering", "None", "Human recall", "Exact lane, body & tonnage", "Full lane, SLA & contract match"],
        ["Hindi + voice support", "Informal only", "Spoken calls", "Hindi + English + voice", "Offline NAN-C AI (4-16 GB / 24-32 GB GPU)"],
        ["Audit trail & docs", "Buried in chat/gallery", "Paper diary / LR book", "Load card + LR/POD timeline", "Dual-ledger, GST/TDS, ePOD, BYOC"],
        ["Best used for", "Trusted 1-to-1 updates", "Credit / SLA-backed lanes", "Open FTL & return loads", "Full company desk & fleets"],
      ],
    },
  ],
  "Safe direct booking process board (8 steps)": [
    {
      kind: "image",
      caption: "4-step zero-scam direct booking flow card",
      source: "ZAFTYS & TranZfort safe-booking SOP summary.",
      src: "/images/blog/wa-groups-safe-booking-flow.png",
      alt: "Vertical 4-step SOP flow: Step 01 post once on 0% app with 2-30 day auto-expiry, Step 02 negotiate via 1-to-1 chat card, Step 03 VAHAN and SARATHI gate check with live plate photo, Step 04 UTR after loading and pin LR and stamped POD to timeline",
    },
    {
      kind: "steps",
      caption: "8-step zero-scam direct booking workflow",
      source: "Follow every gate check before transferring Day-0 advance.",
      items: [
        { title: "01 Post exact spec", body: "City, body type, net MT, and payment terms clearly stated." },
        { title: "02 Set 2-30d validity", body: "Auto-expires when closed so zero ghost posts recirculate." },
        { title: "03 Chat with load card", body: "Direct 1-to-1 quote keeps rates off public competitor groups." },
        { title: "04 Screen phone & KYC", body: "Verify business/PAN history and call saved numbers." },
        { title: "05 VAHAN + SARATHI", body: "Check RC, fitness, permit, and DL live on parivahan.gov.in." },
        { title: "06 Plate + seal photo", body: "Capture live driver photo beside number plate and loaded cargo." },
        { title: "07 UTR after loading", body: "Verify bank SMS/UTR balance - never trust forwarded screenshots." },
        { title: "08 Archive POD & close", body: "Pin stamped POD to timeline and close the load immediately." },
      ],
    },
  ],
  "20-point load-booking safety & anti-scam audit matrix": [
    {
      kind: "table",
      variant: "scorecard",
      caption: "20-point safety & anti-scam desk scorecard (score 1-5 each)",
      source: "80-100: scam-resistant desk. 55-79: tighten UTR & discovery. Below 55: high token-scam exposure.",
      headers: ["#", "Safety / efficiency control", "Pillar", "Score (1-5)"],
      rows: [
        ["1", "Public invite-link WhatsApp groups stopped for first-time truck sourcing", "Discovery", "___ / 5"],
        ["2", "Loads posted with exact origin, destination, body, tonnage & terms", "Discovery", "___ / 5"],
        ["3", "2-30 day auto-expiry prevents closed loads recirculating as ghosts", "Discovery", "___ / 5"],
        ["4", "Negotiations kept 1-to-1 instead of broadcast to 200 competitors", "Discovery", "___ / 5"],
        ["5", "Closed/fixed loads removed immediately to stop dead calls", "Discovery", "___ / 5"],
        ["6", "Zero UPI booking tokens paid before verified loading address", "Advance Safety", "___ / 5"],
        ["7", "Bank app balance / UTR verified; screenshots never trusted alone", "Advance Safety", "___ / 5"],
        ["8", "New bank/SIM requests confirmed by calling old saved number", "Advance Safety", "___ / 5"],
        ["9", "Unwatermarked Aadhaar / RC / PAN never posted in public groups", "Advance Safety", "___ / 5"],
        ["10", "Day-0 advance capped at 70%-80%; balance strictly POD-gated", "Advance Safety", "___ / 5"],
        ["11", "RC, fitness, permit & tax checked live on Parivahan / VAHAN", "Vehicle Vetting", "___ / 5"],
        ["12", "Driver commercial licence & badge checked on SARATHI", "Vehicle Vetting", "___ / 5"],
        ["13", "Live photo captured of driver beside number plate at loading gate", "Vehicle Vetting", "___ / 5"],
        ["14", "Chassis number check done on high-value FTL before gate-out", "Vehicle Vetting", "___ / 5"],
        ["15", "e-Way Bill Part B vehicle number updated on ewaybillgst.gov.in", "Vehicle Vetting", "___ / 5"],
        ["16", "En-route emergency advance requires owner confirmation + photo", "Transit & Close", "___ / 5"],
        ["17", "Loading, LR, seal & stamped POD saved to one trip timeline", "Transit & Close", "___ / 5"],
        ["18", "Legal 3-copy LR / Bilty issued cleanly (no blurry scratch notes)", "Transit & Close", "___ / 5"],
        ["19", "Staff trained to dial 1930 + cybercrime.gov.in within 2 hours", "Transit & Close", "___ / 5"],
        ["20", "Weekly review of minutes wasted and Rs leaked to forwards", "Transit & Close", "___ / 5"],
      ],
    },
  ],
};
