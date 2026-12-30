/** Deep-research blog post: Return load corridors India (khali gaadi backhaul guide).
 * Expanded handbook edition with nested H3 subsections, diesel sensitivity table,
 * composite Transport Nagar vignette, driver call script, and exact live internal links.
 */
import type { BlogFaq, BlogSection } from "@/lib/blog-data";
import { backhaulExhibits } from "@/lib/blog-exhibits-backhaul";

const ex = (heading: string) => backhaulExhibits[heading];

export const backhaulFaqs: readonly BlogFaq[] = [
  {
    question: "How do I calculate whether a cheap return load is worth taking instead of running empty?",
    answer:
      "Compare the return rate against the incremental cost of carrying cargo vs driving empty (extra diesel + extra tyre/AdBlue wear - NOT tolls, since axle tolls are identical both ways). On our illustrative 1,000 km 49T baseline (Rs 90/L diesel), anything above Rs 8,500 beats running empty in pure cash flow; Rs 46,500+ covers all direct loaded variable costs.",
  },
  {
    question: "Should a truck owner wait 2 or 3 days in Transport Nagar for a higher return rate?",
    answer:
      "Only if the extra freight jump is larger than (idle days x daily standing burn) plus any extra broker commission. On a 49T trailer burning Rs 4,667/day, waiting 3 days for Rs 6,000 more actually loses Rs 8,000 net.",
  },
  {
    question: "Which Indian industrial corridors are easiest for finding fast return loads?",
    answer:
      "Balanced high-volume corridors - Delhi NCR <-> Mumbai/Hazira, Mumbai/Pune <-> Nagpur, and Raipur/Durg <-> Nagpur - generally offer faster turns. Strong steel headhauls (Jamshedpur/Angul) and deficit consumer regions (Guwahati/Northeast) reward advance pre-booking or headhaul pricing that covers repositioning.",
  },
  {
    question: "What is a split-leg reposition when direct return loads dry up?",
    answer:
      "Instead of waiting 3 days in a thin industrial belt (like Bellary) hoping for a direct steel return to Mumbai, take a shorter 150-300 km intermediate leg into a deeper liquidity hub (such as Pune or Hyderabad) where outbound freight flows daily.",
  },
  {
    question: "How can a driver or fleet owner book return loads with zero commission?",
    answer:
      "Install TranZfort on Android (free, 0% commission), filter by your unloading city + truck body + tonnage, listen to posts in Hindi or English voice read-aloud, and message suppliers directly via in-app chat with embedded load cards. Active posts stay live for 2 to 30 days, so you can book days before unloading.",
  },
  {
    question: "How much extra profit does cutting empty waits add per truck per year?",
    answer:
      "On our illustrative 49T model (4 round-trips/month, 1,000 km each way), switching from a 2-day mandi wait + Rs 2,500 broker cut (+Rs 367/round-trip) to a pre-booked 0-wait 0% return load (+Rs 12,200/round-trip) lifts annual pre-tax profit on one trailer from Rs 17,616 to Rs 5,85,600.",
  },
  {
    question: "Can I check my corridor rates and run fleet return accounting in one place?",
    answer:
      "Use the free no-login calculators (Trip Profit, Freight Rate, Axle & GVW, 32ft Load Capacity, LR / Bilty PDF Maker) at zaftys.com, and manage owned/attached round-trip P&Ls inside ZAFTYS $0 Forever Solo TMS (app.zaftys.com/request-access, paired with 0%-commission TranZfort overflow and offline NAN-C AI on 4-16 GB / 24-32 GB GPU).",
  },
] as const;

export const backhaulSections: readonly BlogSection[] = [
  {
    heading: "Why most drivers lose money on return loads",
    paragraphs: [
      "Every Indian fleet owner knows the painful choice after unloading 34 tonnes at a factory gate: wait 2-3 days in a Transport Nagar hoping for Rs 5,000 more, accept a cheaper load today, or drive home empty (khali gaadi)?",
      "Composite yard snapshot (details changed): a 49-tonne trailer owner unloaded steel coils in Mumbai on Tuesday morning after earning Rs 85,000 outbound. A direct factory offered a Rs 48,000 return load that same afternoon. Angry at the lower rate, the owner parked in Kalamboli Transport Nagar until Friday morning hoping for Rs 55,000 - finally taking Rs 54,000 minus Rs 2,500 dalali. Three idle days burned Rs 14,000 in EMI/wages/food, turning a profitable week into a Rs 10,500 net loss compared to Tuesday's offer!",
      "When you finish unloading an Rs 85,000 headhaul trip, a dangerous mental anchor sets in: 'I earned Rs 85/km coming in - I refuse to leave for Rs 48/km.' That anchor ignores two hard physical facts: your EMI, insurance, permit, and driver salary do NOT pause while wheels stop turning (~Rs 4,667/day on a 49T trailer), and highway axle tolls are identical loaded or empty (~Rs 8,500 over 1,000 km).",
      "The real question at the unloading gate is never whether Rs 48,000 matches your incoming Rs 85,000. It is whether taking Rs 48,000 today leaves more rupees in your bank at month-end than waiting or running khali. Check exact numbers for your own truck with our free [Trip Profit Calculator](/free-tools/trip-profit-calculator) and [Freight Rate Calculator](/free-tools/freight-rate-calculator).",
    ],
  },
  {
    heading: "Where 100 hours vanish between unloading & next trip",
    paragraphs: [
      "In an illustrative 100-hour turnaround cycle for an unscheduled spot-market trailer without advance return booking, nearly half the clock disappears just sitting idle waiting for broker calls in the yard (48 hours). Another 20 hours go to rate haggling and dead forwards, 14 hours to cross-city empty positioning, 12 hours to gate and weighbridge queues, and 6 hours to advance UTR and LR handover.",
      "Every single idle day requires a minimum extra freight jump just to break even: +Rs 4,667 after Day 1, +Rs 9,333 after Day 2, +Rs 14,000 after Day 3, and +Rs 18,667 after Day 4. If a broker promises '+Rs 5,000 maybe tomorrow evening', slipping into Day 2 puts you Rs 4,333 behind.",
    ],
    exhibits: ex("Where 100 hours vanish between unloading & next trip"),
  },
  {
    heading: "Exact 1,000 km return-load math (49T semi-trailer)",
    paragraphs: [
      "Baseline illustrative assumptions (1,000 km leg, Rs 90.00/L diesel, Rs 8.50/km axle toll, Rs 1,25,000/mo fixed pool over 9,000 km = Rs 13,900/leg fixed, plus Rs 500/day parked driver food/parking): Empty return at 4.0 km/L costs Rs 38,000 direct variable (Rs 22,500 fuel + Rs 8,500 toll + Rs 2,000 bhatta + Rs 5,000 tyre/maint/AdBlue). Loaded return at 3.0 km/L costs Rs 46,500 direct variable (Rs 30,000 fuel + Rs 8,500 toll + Rs 2,000 bhatta + Rs 6,000 wear/AdBlue/gear).",
      "That makes the absolute walk-away floor Rs 46,500 - Rs 38,000 = Rs 8,500 (never haul below this on 1,000 km!). Meanwhile, holding out 3 days for +Rs 6,000 burns 3 x Rs 4,667 = Rs 14,000 - leaving you -Rs 8,000 worse off. Over 48 round-trips/year, switching from a 2-day mandi wait + Rs 2,500 dalali (+Rs 367/RT) to a pre-booked 0% return load on [TranZfort](/network/tranzfort) (+Rs 12,200/RT) saves Rs 5,67,984 per year on ONE single trailer.",
    ],
    exhibits: ex("Exact 1,000 km return-load math (49T semi-trailer)"),
    subsections: [
      {
        heading: "Diesel price sensitivity on the 1,000 km walk-away floor",
        paragraphs: [
          "Diesel VAT varies sharply across Indian states. Re-check your absolute walk-away floor and loaded variable cost whenever refuelling shifts between Rs 85/L and Rs 100/L:",
        ],
        exhibits: [
          {
            kind: "table",
            caption: "1,000 km 49T trailer cost sensitivity by state diesel price (illustrative*)",
            source: "*4.0 km/L empty vs 3.0 km/L loaded; tolls Rs 8,500, bhatta Rs 2,000, wear Rs 5k empty / Rs 6k loaded.",
            headers: ["Diesel price", "Empty var. cost", "Loaded var. cost", "Walk-away floor"],
            rows: [
              ["Rs 85 / litre", "Rs 36,750", "Rs 44,833", "Rs 8,083"],
              ["Rs 90 / litre", "Rs 38,000", "Rs 46,500", "Rs 8,500"],
              ["Rs 95 / litre", "Rs 39,250", "Rs 48,167", "Rs 8,917"],
              ["Rs 100 / litre", "Rs 40,500", "Rs 49,833", "Rs 9,333"],
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "The three return-rate tiers (know your number first)",
    paragraphs: [
      "Print this decision ladder on a laminated card inside your office and truck cab so drivers never panic-accept Zone 0 freight or greed-wait past Zone 2 loads. Scale the figures to your own 16T, 28T, 35T, or 55T vehicle using our free [Axle & GVW Calculator](/free-tools/axle-load-gvw-calculator) and [Diesel Escalation Calculator](/free-tools/diesel-escalation-calculator).",
    ],
    exhibits: ex("The three return-rate tiers (know your number first)"),
  },
  {
    heading: "Directional playbook: India's top 8 industrial corridors",
    paragraphs: [
      "Structural freight direction matters more than gut feel. Balanced trunks reward fast turns; thin steel or consumer deficit lanes require advance pre-booking (15-30 days out) or headhaul rates that already cover empty repositioning.",
      "Explore our live corridor briefs for deeper lane details: [Pune to Nagpur-Chandrapur](/logistics/corridors/pune-nagpur-chandrapur), [Surat/Hazira to Nagpur-Chandrapur](/logistics/corridors/surat-hazira-nagpur-chandrapur), [Raipur-Durg to Nagpur-Chandrapur](/logistics/corridors/raipur-durg-nagpur-chandrapur), [Bellary to Mumbai](/logistics/corridors/bellary-mumbai), [Mumbai/Hazira to Delhi NCR](/logistics/corridors/mumbai-hazira-delhi-ncr), [JNPT / Nhava Sheva](/logistics/corridors/jnpt-nhava-sheva-container), and [Mundra Port EXIM](/logistics/corridors/mundra-port-exim).",
    ],
    exhibits: ex("Directional playbook: India's top 8 industrial corridors"),
    subsections: [
      {
        heading: "How to win repeat return contracts with unloading-city factories",
        paragraphs: [
          "The highest-margin backhaul never touches a public board. Every time you deliver steel, cement, or industrial cargo cleanly to a plant, hand the loading supervisor a clean card showing your home city, truck body class, and next week's arrival window. Follow up on WhatsApp 48 hours before your next trip into that zone - repeating two anchor plants eliminates Transport Nagar waiting completely.",
        ],
      },
    ],
  },
  {
    heading: "Backhaul timing tactics for container & port trucks (JNPT / Mundra)",
    paragraphs: [
      "EXIM container trailers face an extra enemy ordinary flatbeds do not: shipping-line detention clocks ticking daily after gate-out. A 40 km cross-city empty bobtail haul inside Navi Mumbai or Mundra traffic eats half a day and Rs 1,800+ in fuel. Always pair import destuffing yards with nearby export stuffing factories.",
      "On long interior legs (>800 km), compare road backhauls against Western/Eastern DFC rail corridors ([Rail Rakes vs Road FTL](/blog/rail-rakes-vs-road-ftl-india-dedicated-freight-corridor)), and double-check twist-lock spacing and tare limits on Parivahan before accepting a 40ft High Cube export load on a skeletal chassis built for 20ft twin-loads.",
    ],
  },
  {
    heading: "Direct owner vs mandi dalal: protecting the extra Rs 2,500-4,000",
    paragraphs: [
      "On tight Zone 2 return legs, a Rs 2,500-4,000 brokerage cut is not 'just 6%' - it is often 80%-100% of your net round-trip profit. Keep that margin by locking direct supplier contacts in your top 3 unloading cities, searching 0% commission 2-30 day listings on [TranZfort](/network/tranzfort) (built for [return-load truckers](/use-cases/return-load-truckers) - compare [TranZfort vs BlackBuck & Vahak](/compare/tranzfort-vs-blackbuck-vahak)), avoiding unverified WhatsApp token requests ([WhatsApp Load Groups vs Apps](/blog/whatsapp-truck-load-groups-vs-load-apps-india)), and verifying [e-Way Bill Validity](/free-tools/eway-bill-validity-calculator) Part B before exiting the factory gate.",
    ],
    subsections: [
      {
        heading: "Copy-ready message to confirm a return load directly (zero token)",
        paragraphs: [
          "Send this clear check message inside direct in-app chat on TranZfort before committing your truck to a return loading gate:",
        ],
        exhibits: [
          {
            kind: "callout",
            caption: "Copy-ready return-load confirmation note (owner -> supplier)",
            source: "Never send UPI token money before verifying a real plant address and GSTIN.",
            items: [
              {
                title: "Pre-gate confirmation template",
                body: "Locks exact body class, net MT, loading window, 80% UTR advance, and free detention hours in one chat message.",
                tone: "teal",
                copyLabel: "Copy return-load message",
                copyText: `Truck ready at [City] after unloading on [Date/Time].
Vehicle: [Reg No.] | Body: [32ft MXL / 49T Trailer] | Net Capacity: [XX MT]
Please confirm before gate-in:
1. Exact plant loading address & GSTIN
2. Material, net weight & loading slot
3. Fixed rate + 80% bank UTR advance after loading (no token fee)
4. Free detention hours & POD balance payment days`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "8-step pre-booked return-load board & 20-point audit matrix",
    paragraphs: [
      "Start the return search 48 hours before unloading - never after the dock doors close. Score your fleet or attached-owner operation on all 20 controls below, and track round-trip net profit inside [ZAFTYS TMS](/zaftys-tms) ($0 Forever Solo via app.zaftys.com/request-access, paired with TranZfort 0% overflow and offline [NAN-C AI](/nan-c) on 4-16 GB / 24-32 GB GPU).",
    ],
    exhibits: ex("8-step pre-booked return-load board & 20-point audit matrix"),
  },
];
