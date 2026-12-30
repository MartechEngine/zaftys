/** Deep-research blog post: DCSA 3.0, IATA ONE Record & BYOC tracking in EXIM TMS.
 * Expanded handbook edition with nested H3 subsections, ISO 6346 full calculation table,
 * webhook idempotency checklist, regional feeder fallback playbook, and exact live links.
 */
import type { BlogFaq, BlogSection } from "@/lib/blog-data";
import { dcsaByocExhibits } from "@/lib/blog-exhibits-dcsa-byoc";

const ex = (heading: string) => dcsaByocExhibits[heading];

export const dcsaByocFaqs: readonly BlogFaq[] = [
  {
    question: "What is DCSA Track & Trace 3.0 in plain English?",
    answer:
      "It is a standardized REST/JSON API rulebook created by major container lines through DCSA so every participating carrier uses the same event codes (GTIN, LOAD, DISC, GTOT, ARRI, DEPA, PLN/EST/ACT) instead of custom EDIFACT dialects.",
  },
  {
    question: "Does DCSA 3.0 completely replace EDIFACT (IFTSTA) and ANSI X12 (315) overnight?",
    answer:
      "No. Legacy shippers, terminals, and smaller feeder carriers still emit IFTSTA, 315, and CODECO. Modern EXIM desks use DCSA 3.0 first for major participating lines and keep lightweight fallbacks (EDI conversion or local PDF OCR via NAN-C AI) for lagging partners.",
  },
  {
    question: "What is BYOC (Bring Your Own Carrier) tracking?",
    answer:
      "BYOC means you register your own carrier developer/API credentials directly inside your TMS instead of paying a tracking aggregator $2-$4 per container forever to pull the same public or contract data. You own the relationship, data, and cost floor.",
  },
  {
    question: "What is IATA ONE Record and how does it help freight forwarders?",
    answer:
      "IATA ONE Record replaces flat point-to-point air-cargo strings (Cargo-IMP/XML) with one shared, OAuth2-protected JSON-LD Logistics Object accessible via REST API - cutting stale-status mismatches between forwarder, airline, ground handler, and shipper.",
  },
  {
    question: "How does the ISO 6346 container check digit catch typos?",
    answer:
      "It assigns values 10-38 to the 4 prefix letters (skipping multiples of 11), multiplies all 10 prefix+serial characters by weights 2^0 through 2^9, sums them, and takes remainder mod 11 (mapping 10 to 0). Any single transposed digit fails validation immediately.",
  },
  {
    question: "What is the difference between webhook push and polling in container tracking?",
    answer:
      "Polling hammers a carrier API every hour asking 'any change yet?' - wasting rate limits and still missing urgent holds between cycles. Webhook push sends an HTTPS callback instantly the moment a vessel ETA shifts, a container discharges (DISC), or a customs hold clears.",
  },
  {
    question: "Can small 5-person freight forwarders get carrier API credentials directly?",
    answer:
      "Yes - most major global ocean liners now offer free self-service developer portals with OAuth2 sandbox and production credentials once you verify your shipper or forwarder account. Start with your top 3-5 carriers representing ~80% of monthly box volume.",
  },
  {
    question: "Do I need to pay enterprise SaaS pricing to get DCSA 3.0 and ONE Record tracking?",
    answer:
      "No. ZAFTYS International EXIM AI TMS starts at $0 Forever Solo (or flat $179/mo Team - 5 seats, 0% per-shipment fees) with DCSA 3.0 & IATA ONE Record BYOC visibility, BYOK, and unlimited offline NAN-C AI on 4-16 GB / 24-32 GB GPU.",
  },
] as const;

export const dcsaByocSections: readonly BlogSection[] = [
  {
    heading: "Legacy EDI (IFTSTA / 315 / 214) vs DCSA 3.0 & IATA ONE Record",
    paragraphs: [
      "For thirty years, tracking an ocean container or air shipment meant one of two painful choices: pay staff to log into 12 carrier websites every morning, or spend $20,000+ wiring brittle legacy EDI feeds (IFTSTA, ANSI X12 315 / 214) through paid VAN mailboxes that break every time a carrier tweaks a code.",
      "Composite ops failure (details changed): a mid-market forwarder moving 180 boxes/month paid a custom EDI vendor $18,000 to connect four ocean lines. Six months later, one carrier added a custom STS qualifier for transshipment holds; the batch parser silently dropped 11 discharge alerts over a holiday weekend, leaving importers staring at $6,600 in preventable demurrage bills before anyone noticed.",
      "Two open standards finally replace that patchwork: DCSA (Digital Container Shipping Association) standardizes REST/JSON OpenAPIs for ocean Track & Trace (TNT 3.0), Booking, and eBL, while IATA ONE Record introduces semantic JSON-LD linked-data APIs replacing legacy Cargo-IMP / Cargo-XML air messages.",
      "Pair those standards with BYOC (Bring Your Own Carrier) - connecting your own carrier API credentials directly into [ZAFTYS International EXIM AI TMS](/exim-tms) instead of paying $2-$4 per-container aggregator markups - and even a 5-person forwarding desk gets carrier-grade [tracking & visibility](/zaftys-tms/tracking) without vendor lock-in.",
    ],
    exhibits: ex("Legacy EDI (IFTSTA / 315 / 214) vs DCSA 3.0 & IATA ONE Record"),
  },
  {
    heading: "Where 100 visibility hours go on legacy carrier EDI",
    paragraphs: [
      "Before migrating to standardized APIs, illustrative ops/IT audits show 100 visibility-friction hours splitting across manual portal-hopping when EDI lags (36 hrs), custom carrier qualifier fixes (24 hrs), emailing PDF or stale ETA updates (20 hrs), cleaning container/MAWB typos (12 hrs), and onboarding new carrier VAN mailboxes (8 hrs).",
      "On 250 containers/month (9,000 boxes over 3 years), custom 5-carrier legacy EDI reaches $56,000 ($20k setup + $1k/mo VAN/maint) and a $2.50/box visibility aggregator hits $22,500 on top of base TMS seats - compared with $6,444 total on ZAFTYS $179/mo Team EXIM TMS (5 seats + BYOC).",
    ],
    exhibits: ex("Where 100 visibility hours go on legacy carrier EDI"),
    subsections: [
      {
        heading: "Why portal-hopping creates invisible customer churn",
        paragraphs: [
          "Importers do not forgive finding out from the port gate that their container arrived two days earlier. Even when ocean lines display live data on their public websites, copying ETAs manually across 250 boxes creates stale customer updates and forces your operations staff to fight fires instead of selling repeat lanes.",
        ],
      },
    ],
  },
  {
    heading: "Side-by-side payload: cryptic EDIFACT vs clean DCSA JSON",
    paragraphs: [
      "Inspect the exact operational difference between a brittle positional EDIFACT IFTSTA snippet and a modern DCSA 3.0 EQUIPMENT JSON event representing the exact same milestone: Actual Gate-Out of a laden 40ft High Cube (45G1) at Nhava Sheva (INNSA / JNPT).",
    ],
    exhibits: ex("Side-by-side payload: cryptic EDIFACT vs clean DCSA JSON"),
    subsections: [
      {
        heading: "Four engineering wins inside JSON + OpenAPI",
        paragraphs: [
          "Switching from positional EDI text to validated JSON payloads simplifies maintenance for every small IT or ops team:",
        ],
        bullets: [
          "Self-describing keys: eventClassifierCode and UNLocationCode read cleanly without memorizing 90-page EDI qualifier manuals.",
          "ISO-8601 timezone timestamps: +05:30 eliminates IST vs UTC date-shift mistakes around midnight vessel cutoffs.",
          "Schema validation: OpenAPI definitions catch missing fields automatically in staging before production traffic breaks.",
          "Direct AI compatibility: local or cloud AI assistants inspect structured JSON natively without brittle regex parsers.",
        ],
      },
    ],
  },
  {
    heading: "DCSA 3.0 event model: three families you must map",
    paragraphs: [
      "Every ocean container lifecycle maps cleanly into three DCSA event families - SHIPMENT, TRANSPORT, and EQUIPMENT - paired with three classifier codes: PLN (Planned schedule), EST (Estimated forecast for pre-booking trailers), and ACT (Actual occurrence, which starts and stops demurrage and detention free-time clocks).",
    ],
    exhibits: ex("DCSA 3.0 event model: three families you must map"),
    subsections: [
      {
        heading: "Never mix EST and ACT events on free-time dashboards",
        paragraphs: [
          "A classic visibility bug is firing a 'demurrage Day 1' alarm off an EST vessel discharge date when the ship is still anchored outside Mundra waiting for a berth - or ignoring an ACT event because an older EST timestamp overwrote it. Always store the full event history, treat ACT as authoritative over EST/PLN, and handle out-of-order webhook retries idempotently using unique event IDs.",
        ],
      },
    ],
  },
  {
    heading: "IATA ONE Record: moving air cargo past Cargo-IMP / Cargo-XML",
    paragraphs: [
      "Legacy air messages (FWB, FHL, FSU) copy flat strings forward from party to party. When a flight diverts in Dubai, the airline, ground handler, forwarder, and buyer quickly hold four conflicting versions of reality.",
      "IATA ONE Record fixes this with three pillars: (1) a single URI-addressable Logistics Object (Shipment, Piece, Waybill, TransportMovement), (2) Pub/Sub event subscriptions eliminating hourly polling, and (3) granular OAuth2 security so shippers see ETA, brokers see HSN/invoices, and confidential buy/sell rates never leak across parties. Verify live airline endpoint readiness on iata.org before deprecating e-AWB/Cargo-XML fallbacks.",
    ],
    subsections: [
      {
        heading: "Practical hybrid rollout for air-freight forwarders",
        paragraphs: [
          "Not every regional airline or ground handler moves to ONE Record on the same day. Run a two-track rule: connect ONE Record REST APIs for participating major carriers, and retain e-AWB/PDF ingestion through offline [NAN-C AI](/nan-c) for secondary airlines until their live endpoints pass sandbox testing.",
        ],
      },
    ],
  },
  {
    heading: "BYOC vs aggregator vs custom EDI: 3-year TCO math",
    paragraphs: [
      "Saving just 2 days of port demurrage on 1 container per month ($150/day x 2 = $300) covers the entire $179/mo ZAFTYS Team EXIM TMS (5 seats + BYOC) with +$121 net left over. Review the full 3-year waterfall: dropping custom EDI setup (-$20,000), dropping VAN mailboxes (-$24,000), and replacing per-box/seat fees with flat $179/mo (-$5,556) saves $49,556 (88.5%) over 36 months.",
    ],
    exhibits: ex("BYOC vs aggregator vs custom EDI: 3-year TCO math"),
    subsections: [
      {
        heading: "Three local checksums to validate before hitting any carrier API",
        paragraphs: [
          "API providers reject malformed IDs or waste paid quotas. Run three checks right on keystroke inside your TMS: (1) Ocean Containers via ISO 6346 Mod-11 (mapping A=10 through Z=38, skipping 11, 22, 33; remainder 10 -> 0), (2) Air Waybills via IATA Mod-7 (7-digit serial mod 7 = check digit, e.g., 176-12345675), and (3) 5-char UN/LOCODE port identifiers (INNSA, INMUN, INMAA, USLAX) instead of free-text names like 'Bombay port'.",
        ],
      },
      {
        heading: "Step-by-step ISO 6346 check-digit worksheet (ZFTU 123456-9)",
        paragraphs: [
          "Use this reference table when debugging container-entry validation inside your TMS or Excel sheet:",
        ],
        exhibits: [
          {
            kind: "table",
            caption: "Exact ISO 6346 Mod-11 calculation for fictional test ID ZFTU 123456-9",
            source: "5,586 / 11 = 507 remainder 9 -> Check digit = 9. Remainder 10 maps to 0.",
            headers: ["Position", "Char", "Value", "Weight (2^i)", "Product"],
            rows: [
              ["0-3 (prefix)", "Z, F, T, U", "38, 16, 31, 32", "1, 2, 4, 8", "38+32+124+256 = 450"],
              ["4-6 (serial)", "1, 2, 3", "1, 2, 3", "16, 32, 64", "16+64+192 = 272"],
              ["7-9 (serial)", "4, 5, 6", "4, 5, 6", "128, 256, 512", "512+1280+3072 = 4,864"],
              ["Sum total", "10 chars", "-", "-", "450+272+4,864 = 5,586"],
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "Connecting ocean/air APIs to Indian customs, ports & inland trucks",
    paragraphs: [
      "Visibility generates real cash only when wired into action. When TRANSPORT ARRI (EST) shifts earlier, alert your CHA to queue an Advance Bill of Entry on ICEGATE pre-berth. When EQUIPMENT DISC (ACT) lands, start your demurrage clock (aligned with FMC 46 CFR Part 541 billing audit rules on US lanes and our [Demurrage vs Detention vs Per Diem guide](/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide)).",
      "When EQUIPMENT GTOT (ACT) fires at [JNPT / Nhava Sheva](/logistics/corridors/jnpt-nhava-sheva-container) or [Mundra Port EXIM](/logistics/corridors/mundra-port-exim), dispatch inland container trailers immediately via [container transportation](/logistics/container-transportation) fleets or post at 0% commission on [TranZfort](/network/tranzfort). For regional feeder lines lacking APIs, drop PDF Arrival Notices straight into offline [NAN-C AI](/nan-c) (4-16 GB / 24-32 GB GPU, $0 per-token cloud API fees locally). Also pair with [Logistics APIs](/zaftys-tms/apis), [Commercial Invoice Generator](/free-tools/commercial-invoice-generator), and [Detention & Layover Calculator](/free-tools/detention-layover-calculator).",
    ],
    subsections: [
      {
        heading: "5 webhook reliability rules for production EXIM teams",
        paragraphs: [
          "Protect your dispatch board from silent missed updates with five simple engineering guardrails:",
        ],
        bullets: [
          "Return HTTP 200 immediately and process heavy downstream updates asynchronously in a queue.",
          "Deduplicate incoming events by carrier eventID so webhook retries never send double customer alerts.",
          "Store raw carrier JSON payloads for at least 90-180 days to back up FMC Part 541 or port demurrage disputes.",
          "Monitor OAuth2 token expiry and silent-feed alarms (alert ops if zero events arrive for a live line over 24 hours).",
          "Keep company-owned carrier API credentials rotated on a schedule inside a secrets vault (BYOC ownership).",
        ],
      },
    ],
  },
  {
    heading: "8-step BYOC rollout process board & 20-point API audit matrix",
    paragraphs: [
      "Roll out BYOC visibility across your top 5 carriers first (typically 80% of monthly TEU volume) and audit your API readiness across all 20 controls below.",
    ],
    exhibits: ex("8-step BYOC rollout process board & 20-point API audit matrix"),
  },
];
