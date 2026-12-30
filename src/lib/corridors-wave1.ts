/**
 * Wave 1 Pan-India FTL-First / PTL-Ready Corridor Expansion (12 Deep Anchor Belts).
 * Evergreen slugs (no -ftl lock) for future-proof FTL + PTL ranking.
 * Strict SEO lengths: seoTitle <= 60 chars, seoDescription <= 155 chars.
 * Zero em-dashes anywhere.
 */
import type { CorridorDef } from "@/lib/corridors-data";

export const wave1Corridors: readonly CorridorDef[] = [
  // =========================================================================
  // PILLAR 1: MAJOR INDIAN PORTS (4 NEW)
  // =========================================================================
  {
    slug: "kandla-pipavav-port",
    shortName: "Kandla & Pipavav Port",
    title: "Deendayal (Kandla) & Pipavav Port to North, West & Central India",
    h1: "Kandla (Deendayal) and Pipavav Port FTL, bulk and container freight.",
    badge: "West Coast Ports · Bulk & EXIM",
    category: "ports",
    lead:
      "Full truck load (FTL) trailers, open multi-axle trucks, and EXIM container evacuation from Deendayal Port (Kandla) and Gujarat Pipavav Port to Delhi NCR, Jaipur, Ludhiana, Morbi, Indore, and Maharashtra.",
    seoTitle: "Kandla & Pipavav Port Freight & Trailers | ZAFTYS",
    seoDescription:
      "FTL trailers, bulk open trucks, and EXIM container transport from Kandla (Deendayal) & Pipavav Port to NCR, Jaipur, Ludhiana, Morbi & Indore.",
    capacityModel: "own-and-network",
    capacityNote:
      "Owned fleet support across Gujarat-Maharashtra lanes plus verified 0% commission TranZfort port trailers for North India, Rajasthan, and Punjab runs.",
    highways: "NH-27, NH-48, NH-47, and Western DFC feeder roads",
    loadingPoints: [
      "Deendayal Port Authority (Kandla) Cargo Berths & Gandhidham CFSs",
      "Gujarat Pipavav Port (APM Terminals) Container & RoRo Yard",
      "Gandhidham Timber Mart & Tuna Tekra Bulk Terminals",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) and 20ft/40ft container trailers. Part-Load (PTL) consolidation is available on scheduled Gandhidham to Delhi NCR and Ahmedabad runs.",
    origins: ["Kandla (Deendayal Port)", "Gandhidham", "Pipavav Port", "Rajula"],
    destinations: ["Delhi NCR", "Jaipur", "Ludhiana", "Morbi", "Ahmedabad", "Indore", "Mumbai"],
    lanes: [
      "Kandla / Gandhidham ↔ Delhi NCR, Jaipur & Ludhiana",
      "Pipavav Port ↔ Sanand, Ahmedabad, Morbi & Rajkot",
      "Kandla Timber & Bulk ↔ Indore, Bhopal & Nagpur",
      "Kandla / Pipavav ↔ Mumbai, Pune & Maharashtra MIDCs",
    ],
    transit:
      "Kandla to Jaipur/Ahmedabad runs in 1 to 2 days; Kandla/Pipavav to Delhi NCR, Ludhiana, or Indore takes 2.5 to 4 days depending on port gate release, customs clearance, and weighbridge queues.",
    dispatch:
      "Daily placement of 20ft/40ft skeleton trailers, 40ft flatbeds, and 12W to 18W open body trucks. Share BOE/DO copy, CFS gate name, and free-time deadline for priority slot allotment.",
    cargo: [
      "Imported timber logs, lumber, and plywood raw material",
      "20ft / 40ft EXIM containers and RoRo automotive units",
      "Coal, fertilizers, edible oil drums, and dry bulk",
      "Scrap steel, cotton bales, and agri export commodities",
    ],
    fleet: [
      "20ft and 40ft container skeleton & flatbed trailers",
      "12W, 14W, 16W, and 18W open body heavy trucks",
      "32ft SXL / MXL containers for Gandhidham distribution",
      "Tarpaulin-secured bulk trucks with lashing chains",
    ],
    tracking:
      "Digital LR/Bilty, CFS gate-out timestamping, live GPS/FASTag visibility, and detention-free port release tracking inside ZAFTYS TMS.",
    scope: [
      "Port/CFS gate-out coordination before free-time expiry",
      "Weighbridge slip and e-Way Bill validation at origin",
      "GST-compliant billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "What truck types are available at Kandla (Deendayal) and Pipavav Port?",
        a: "We place 20ft/40ft container trailers, 40ft flatbeds for timber and machinery, and 12W to 18W open body trucks for coal, fertilizers, and bulk dry cargo.",
      },
      {
        q: "How do you prevent port demurrage and container detention at Kandla or Pipavav?",
        a: "Share your Delivery Order (DO) and CFS free-time cut-off 12 to 24 hours in advance. Our dispatch desk pre-assigns verified trailers and tracks gate-in to empty-yard return.",
      },
      {
        q: "Do you handle Part-Load (PTL) from Gandhidham to Delhi or Ahmedabad?",
        a: "Full Truck Load (FTL) is our primary mode, while Part-Load (PTL) consolidation is supported on high-frequency Gandhidham to Ahmedabad and Delhi NCR lanes.",
      },
    ],
    relatedSlugs: ["mundra-port-exim", "hazira-dahej-port", "ahmedabad-morbi-rajkot-tiles-auto"],
  },
  {
    slug: "hazira-dahej-port",
    shortName: "Hazira & Dahej Port",
    title: "Hazira & Dahej Port Cluster to Mumbai, Pune, NCR & Central India",
    h1: "Hazira and Dahej Port steel coil, chemical and project cargo freight.",
    badge: "Gujarat Industrial Ports · Own Fleet",
    category: "ports",
    lead:
      "Owned-fleet first FTL trailers and heavy multi-axle trucks from Adani Hazira Port, AM/NS Hazira steel jetties, and Dahej PCPIR chemical terminals to Mumbai, Pune, Ahmedabad, Delhi NCR, and Vidarbha.",
    seoTitle: "Hazira & Dahej Port FTL Trailers & Coils | ZAFTYS",
    seoDescription:
      "Own-fleet first FTL trailers from Hazira & Dahej Port for steel coils, chemicals, polymers & ODC to Mumbai, Pune, NCR & Nagpur.",
    capacityModel: "own-first",
    capacityNote:
      "Direct owned-fleet coverage across Gujarat and Maharashtra industrial belts, backed by labeled 0% commission TranZfort trailers for pan-India surges.",
    highways: "NH-48, NH-53, NH-64, and Delhi-Mumbai Expressway feeders",
    loadingPoints: [
      "Adani Hazira Port Container & Multi-Cargo Terminals",
      "Hazira Steel & Heavy Engineering Belt (AM/NS, L&T Hazira)",
      "Dahej SEZ, PCPIR Petrochemical & Bharuch/Ankleshwar GIDC",
    ],
    ptlNote:
      "Primary mode is Full Truck Load (FTL) coil trailers, flatbeds, and 32ft containers. Consolidated PTL runs are available for bagged polymers and packed chemicals on Surat/Bharuch to Mumbai/Pune lanes.",
    origins: ["Hazira Port", "Dahej SEZ", "Surat", "Ankleshwar", "Bharuch"],
    destinations: ["Mumbai", "Pune", "Ahmedabad", "Delhi NCR", "Nagpur", "Indore", "Bengaluru"],
    lanes: [
      "Hazira Port ↔ Mumbai, Taloja, Pune Chakan & Ranjangaon",
      "Dahej PCPIR / Ankleshwar ↔ Bhiwandi, Vapi & Delhi NCR",
      "Hazira Steel Belt ↔ Nagpur, Wardha, Raipur & Indore",
      "Hazira / Dahej ↔ Ahmedabad, Vadodara & South India",
    ],
    transit:
      "Hazira/Dahej to Mumbai or Pune runs in 12 to 24 hours; Delhi NCR and Nagpur take 2 to 3 days depending on plant gate loading windows and coil securing checks.",
    dispatch:
      "Regular placement of coil-well trailers, 40ft flatbeds, semi-low-beds, and 32ft closed containers. Specify coil weight/ID, chemical MSDS class, or container size when indenting.",
    cargo: [
      "HR/CR steel coils, galvanized sheets, and heavy plates",
      "Petrochemicals, PVC/PP polymer granules, and packed chemicals",
      "LNG/refinery project equipment and ODC fabrication",
      "20ft / 40ft EXIM containers from Hazira terminals",
    ],
    fleet: [
      "40ft flatbeds and multi-axle coil trailers with cradles",
      "Semi-low-bed trailers for refinery and project ODC",
      "12W to 18W open body trucks for bagged polymers",
      "32ft SXL/MXL containers for packed chemicals and textiles",
    ],
    tracking:
      "Live trip status, plant weighbridge verification, e-Way Bill validation, and GST invoicing inside ZAFTYS TMS.",
    scope: [
      "Steel coil lashing, saddle/wooden chock, and tarpaulin discipline",
      "MSDS-aware dispatch for non-hazardous and packed industrial chemicals",
      "Direct port-to-factory and factory-to-port round-trip planning",
    ],
    faqs: [
      {
        q: "Does ZAFTYS deploy its own trucks at Hazira and Dahej?",
        a: "Yes. Gujarat and Maharashtra are core owned-fleet states for ZAFTYS, so we deploy owned trucks first on Hazira/Dahej to Mumbai, Pune, and Nagpur lanes.",
      },
      {
        q: "Can you move heavy HR/CR steel coils from Hazira to Pune auto plants?",
        a: "Yes. We place 40ft flatbeds and multi-axle coil trailers with proper saddles, chains, and moisture-proof tarpaulins for auto-grade coils into Chakan and Ranjangaon.",
      },
      {
        q: "What documents are needed for Dahej SEZ or Hazira Port pickup?",
        a: "Share the Delivery Order (DO), SEZ gate pass or plant loading slip, commercial invoice/e-Way Bill, and MSDS sheet if moving packed chemicals.",
      },
    ],
    relatedSlugs: ["surat-hazira-nagpur-chandrapur", "mumbai-hazira-delhi-ncr", "dolvi-kalamboli-taloja-steel-coils"],
  },
  {
    slug: "chennai-ennore-kattupalli-port",
    shortName: "Chennai, Ennore & Kattupalli",
    title: "Chennai, Kamarajar (Ennore) & Kattupalli Port FTL & Container Freight",
    h1: "Chennai, Ennore and Kattupalli Port container and industrial freight.",
    badge: "South Coast Ports · Auto & EXIM",
    category: "ports",
    lead:
      "Full truck load (FTL) container trailers, 32ft MXL closed trucks, and heavy flatbeds linking Chennai Port, Kamarajar (Ennore), and Kattupalli with Sriperumbudur, Hosur, Bengaluru, Coimbatore, Hyderabad, and Pune.",
    seoTitle: "Chennai, Ennore & Kattupalli Port Freight | ZAFTYS",
    seoDescription:
      "EXIM container trailers and FTL trucks from Chennai, Ennore & Kattupalli Ports to Sriperumbudur, Bengaluru, Hosur, Coimbatore & Pune.",
    capacityModel: "network-heavy",
    capacityNote:
      "Managed 3PL dispatch backed by verified South India port trailers and 0% commission TranZfort capacity across Madhavaram, Puzhal, and Redhills trucking clusters.",
    highways: "NH-48, NH-16, NH-45, and Chennai-Bengaluru Expressway corridors",
    loadingPoints: [
      "Chennai Port Container Terminals (CCTPL / CITPL) & Ennore (Kamarajar)",
      "Kattupalli International Container Terminal (Adani) & Manali CFS Belt",
      "Madhavaram, Puzhal & Redhills Trucking & CFS Aggregation Hubs",
    ],
    ptlNote:
      "Primary focus is 20ft/40ft EXIM trailers and 32ft MXL FTL trucks. Part-Load (PTL) consolidation is available on Chennai to Bengaluru, Coimbatore, and Pune auto/engineering lanes.",
    origins: ["Chennai Port", "Ennore (Kamarajar)", "Kattupalli Port", "Sriperumbudur", "Oragadam"],
    destinations: ["Bengaluru", "Hosur", "Coimbatore", "Tiruppur", "Hyderabad", "Pune", "Mumbai"],
    lanes: [
      "Chennai / Kattupalli Port ↔ Sriperumbudur, Oragadam & Hosur",
      "Chennai / Ennore ↔ Bengaluru (Peenya / Nelamangala / Whitefield)",
      "Chennai Ports ↔ Coimbatore, Tiruppur & Salem",
      "Chennai Auto Belt ↔ Pune Chakan, Mumbai & Delhi NCR",
    ],
    transit:
      "Chennai port to Sriperumbudur/Hosur/Bengaluru runs in 6 to 16 hours; Coimbatore and Hyderabad take 1 to 1.5 days; long-haul legs to Pune or Mumbai run in 2.5 to 3.5 days.",
    dispatch:
      "Daily trailer placement from Madhavaram and Manali CFS yards. Provide container number, terminal gate window, and factory unloading slot for zero-detention turnarounds.",
    cargo: [
      "20ft / 40ft / 40ft HC EXIM import and export containers",
      "OEM automotive assemblies, engines, tyres, and press parts",
      "Electronics, telecom hardware, and precision machinery",
      "Granite blocks, leather goods, and export textiles",
    ],
    fleet: [
      "20ft and 40ft skeleton container trailers",
      "32ft MXL / SXL sealed containers for auto & electronics",
      "40ft flatbeds for granite, machinery, and heavy steel",
      "14ft to 24ft ICV closed body for local CFS-to-plant shuttles",
    ],
    tracking:
      "Terminal gate-out alerts, live highway tracking, digital LR/POD, and SLA monitoring inside ZAFTYS TMS.",
    scope: [
      "Madhavaram / Manali CFS container pickup and empty return",
      "Strict OEM plant slot adherence for Sriperumbudur & Oragadam",
      "Transparent 0% commission TranZfort surge capacity when volumes spike",
    ],
    faqs: [
      {
        q: "Do you handle container evacuation from all three Chennai-area ports?",
        a: "Yes. We coordinate FTL container trailers across Chennai Port, Kamarajar Port (Ennore), and Adani Kattupalli Port, plus surrounding Manali and Madhavaram CFS yards.",
      },
      {
        q: "Can you run regular auto-component FTL trucks from Chennai to Pune?",
        a: "Yes. We operate regular 32ft MXL and flatbed lanes connecting Sriperumbudur, Oragadam, and Hosur with Pune Chakan, Ranjangaon, and Mumbai.",
      },
      {
        q: "How fast can a trailer be placed at Kattupalli or Ennore?",
        a: "Standard 20ft/40ft container trailers can be placed within 4 to 12 hours of receiving your Delivery Order and CFS gate confirmation.",
      },
    ],
    relatedSlugs: ["south-india-hyderabad-bengaluru-chennai", "visakhapatnam-paradip-port", "bellary-mumbai"],
  },
  {
    slug: "visakhapatnam-paradip-port",
    shortName: "Vizag & Paradip Port",
    title: "Visakhapatnam (Vizag) & Paradip Port Bulk, Steel & Container Freight",
    h1: "Visakhapatnam and Paradip Port steel, mineral and EXIM freight.",
    badge: "East Coast Deep-Water Ports",
    category: "ports",
    lead:
      "Heavy multi-axle open trucks, 40ft flatbeds, and EXIM container trailers connecting Visakhapatnam, Gangavaram, Paradip, and Dhamra ports with Hyderabad, Raipur, Nagpur, Angul, Rourkela, and Kolkata.",
    seoTitle: "Vizag & Paradip Port Freight & Bulk FTL | ZAFTYS",
    seoDescription:
      "FTL bulk trucks, flatbeds & container trailers from Visakhapatnam (Vizag), Gangavaram & Paradip Ports to Hyderabad, Raipur, Nagpur & Kolkata.",
    capacityModel: "own-and-network",
    capacityNote:
      "Owned-fleet support into Andhra Pradesh, Telangana, Chhattisgarh, and Vidarbha, paired with verified 0% commission TranZfort trailers across Odisha and East Coast ports.",
    highways: "NH-16 (East Coast Golden Quadrilateral), NH-53, NH-55, and NH-30",
    loadingPoints: [
      "Visakhapatnam Port Authority (VPA), VCTPL Container Terminal & Gangavaram Port",
      "Paradip Port Authority (Odisha) Iron Ore, Coal & Multi-Cargo Berths",
      "Dhamra Port (Adani) Bulk & Steel Gateways",
    ],
    ptlNote:
      "Primary focus is heavy FTL (14W to 18W open bulk, 40ft flatbeds, and 20ft/40ft EXIM trailers). PTL consolidation is available on Vizag to Hyderabad and Kolkata pharma/engineering runs.",
    origins: ["Visakhapatnam Port", "Gangavaram Port", "Paradip Port", "Dhamra Port"],
    destinations: ["Hyderabad", "Raipur", "Nagpur", "Angul", "Rourkela", "Jamshedpur", "Kolkata", "Chennai"],
    lanes: [
      "Visakhapatnam / Gangavaram ↔ Hyderabad, Vijayawada & Bengaluru",
      "Visakhapatnam ↔ Raipur, Durg, Bhilai & Nagpur",
      "Paradip / Dhamra Port ↔ Angul, Kalinganagar, Rourkela & Jamshedpur",
      "Paradip / Vizag ↔ Kolkata, Haldia & Central India",
    ],
    transit:
      "Vizag to Hyderabad or Raipur runs in 1.5 to 2 days; Paradip to Angul/Rourkela/Kolkata takes 1 to 2 days; long-haul port legs to Nagpur or Chennai take 2 to 3 days.",
    dispatch:
      "Heavy-duty multi-axle and container trailer placement aligned with vessel discharge schedules and port yard allotments.",
    cargo: [
      "Imported coking coal, thermal coal, and limestone bulk",
      "Iron ore pellets, steel coils, aluminium ingots, and billets",
      "20ft / 40ft EXIM containers, pharma APIs, and seafood reefers",
      "Fertilizers, granite blocks, and refinery project cargo",
    ],
    fleet: [
      "14W, 16W, and 18W multi-axle open body bulk trucks",
      "40ft high-bed and semi-low-bed trailers for steel & project cargo",
      "20ft and 40ft container skeleton trailers",
      "32ft sealed containers for pharma and FMCG distribution",
    ],
    tracking:
      "Weighbridge-verified dispatch, port gate-out logging, live GPS/FASTag milestones, and digital PODs in ZAFTYS TMS.",
    scope: [
      "Bulk moisture tarpaulin sealing and port weighbridge reconciliation",
      "Continuous rake-to-road and port-to-plant evacuation fleets",
      "Clear Own vs TranZfort Network labeling before truck allotment",
    ],
    faqs: [
      {
        q: "Do you handle both bulk cargo and EXIM containers from Vizag and Paradip?",
        a: "Yes. We deploy 14W to 18W open body trucks for coal, fertilizers, and ore alongside 20ft/40ft container trailers and 40ft flatbeds for steel coils and EXIM boxes.",
      },
      {
        q: "Can ZAFTYS move cargo from Visakhapatnam Port to Raipur and Nagpur?",
        a: "Yes. Andhra Pradesh, Chhattisgarh, and Maharashtra are core owned-fleet states for ZAFTYS, giving you reliable turnaround on Vizag to Raipur, Bhilai, and Nagpur.",
      },
      {
        q: "Do you cover Gangavaram and Dhamra private ports as well?",
        a: "Yes. We support vessel-discharge road evacuation from Gangavaram Port (near Vizag) and Dhamra Port (Odisha) into inland steel and power plants.",
      },
    ],
    relatedSlugs: ["odisha-kalinganagar-angul-rourkela-steel", "keonjhar-barbil-hospet-iron-ore", "haldia-surat-mumbai"],
  },

  // =========================================================================
  // PILLAR 2: STEEL COIL & HEAVY METALLURGY BELTS (2 NEW)
  // =========================================================================
  {
    slug: "odisha-kalinganagar-angul-rourkela-steel",
    shortName: "Kalinganagar, Angul & Rourkela Steel",
    title: "Kalinganagar, Angul & Rourkela Steel Coil & Heavy Flatbed Corridor",
    h1: "Kalinganagar, Angul and Rourkela steel coil and flatbed freight.",
    badge: "India's Steel Bowl · Heavy FTL",
    category: "steel",
    lead:
      "Dedicated 40ft coil trailers, high-bed flatbeds, and 16W to 18W multi-axle FTL trucks moving HR/CR steel coils, plates, billets, and aluminium ingots from Kalinganagar, Angul, Rourkela, and Jamshedpur to pan-India plants.",
    seoTitle: "Kalinganagar, Angul & Rourkela Steel Freight | ZAFTYS",
    seoDescription:
      "40ft coil trailers & heavy flatbeds from Kalinganagar, Angul, Rourkela & Jamshedpur for HR/CR steel coils & plates to Mumbai, Pune, NCR & Kolkata.",
    capacityModel: "own-and-network",
    capacityNote:
      "Long-haul East-West owned fleet support combined with specialized Odisha-Jharkhand steel coil trailers via our verified 0% commission TranZfort network.",
    highways: "NH-16, NH-49, NH-55, NH-53, and NH-19",
    loadingPoints: [
      "Kalinganagar Industrial Complex (Jajpur: Tata Steel, Jindal Stainless, Neelachal)",
      "Angul–Talcher Heavy Steel & Aluminium Belt (JSPL, NALCO)",
      "Rourkela Steel Plant (SAIL) & Sundargarh / Kalunga Industrial Estate",
      "Jamshedpur (Adityapur) & Bokaro Steel Belt",
    ],
    ptlNote:
      "Steel coils and plates move strictly as Full Truck Load (FTL) due to axle-load and lashing safety. Consolidated loads are only arranged for smaller bundled pipes or engineering spares.",
    origins: ["Kalinganagar", "Angul", "Rourkela", "Jamshedpur", "Bokaro"],
    destinations: ["Kolkata", "Haldia", "Mumbai", "Pune", "Delhi NCR", "Ahmedabad", "Chennai", "Raipur"],
    lanes: [
      "Kalinganagar / Angul ↔ Kolkata, Haldia & Paradip Port",
      "Kalinganagar / Rourkela ↔ Pune Chakan, Mumbai & Hazira",
      "Angul / Rourkela ↔ Delhi NCR, Faridabad & Ludhiana",
      "Kalinganagar / Jamshedpur ↔ Chennai, Hyderabad & Bengaluru",
    ],
    transit:
      "Odisha steel hubs to Kolkata/Paradip run in 12 to 24 hours; Raipur/Nagpur in 1.5 to 2.5 days; Pune, Mumbai, Chennai, or Delhi NCR in 3.5 to 5 days.",
    dispatch:
      "Provide coil tonnage (per coil weight), eye-to-sky vs eye-to-side requirement, and crane-unloading hours at destination so we place the exact trailer class.",
    cargo: [
      "Hot-Rolled (HR) and Cold-Rolled (CR) steel coils",
      "Stainless steel coils, galvanized sheets, and heavy plates",
      "Aluminium ingots, wire rods, billets, and blooms",
      "Structural beams, rails, and heavy plant fabrications",
    ],
    fleet: [
      "40ft high-bed flatbed and coil-well trailers (25 to 35 MT payload)",
      "Multi-axle pullers with heavy steel chains, binders, and wooden saddles",
      "16W and 18W open body trucks for billets and bundled TMT",
      "Double-tarpaulin weather protection for moisture-sensitive CR coils",
    ],
    tracking:
      "Plant gate-in/gate-out timestamps, weighbridge tolerance checks (+/- 2% audit), live highway tracking, and e-POD close-out in ZAFTYS TMS.",
    scope: [
      "Axle-load legal GVW planning for heavy 18 to 32 MT single/twin coils",
      "Zero-rust double-tarpaulin wrapping for CR/galvanized auto coils",
      "Direct GST billing with weighbridge slip reconciliation",
    ],
    faqs: [
      {
        q: "What trailer specs do you use for HR and CR steel coils from Kalinganagar and Angul?",
        a: "We place 40ft flatbeds and multi-axle coil trailers equipped with heavy wooden saddles/cradles, lashing chains, ratchets, and waterproof double tarpaulins for CR coils.",
      },
      {
        q: "Can you deliver steel coils directly from Odisha plants to Pune and Faridabad auto parks?",
        a: "Yes. We run regular long-haul flatbeds from Kalinganagar, Angul, Rourkela, and Jamshedpur straight into Pune (Chakan/Ranjangaon), Mumbai/Taloja, and Delhi NCR/Faridabad.",
      },
      {
        q: "How do you handle weighbridge variance on heavy steel shipments?",
        a: "Every trip captures origin plant weighbridge slips and destination weighment inside ZAFTYS TMS, flagging any variance beyond contract tolerance before invoice close-out.",
      },
    ],
    relatedSlugs: ["visakhapatnam-paradip-port", "keonjhar-barbil-hospet-iron-ore", "raipur-durg-nagpur-chandrapur"],
  },
  {
    slug: "dolvi-kalamboli-taloja-steel-coils",
    shortName: "Kalamboli, Taloja, Wada & Dolvi",
    title: "Kalamboli, Taloja, Wada (Palghar) & Dolvi Steel Coil & Industrial Corridor",
    h1: "Kalamboli, Taloja, Wada (Palghar) and Dolvi steel coil and FTL freight.",
    badge: "MMR & Palghar Steel Hub · Own Fleet",
    category: "steel",
    lead:
      "Owned-fleet first 40ft flatbeds, coil trailers, and multi-axle FTL trucks from Kalamboli Steel Market, Taloja MIDC, Wada (Palghar), Tarapur, and Dolvi (Raigad) to Pune, Chhatrapati Sambhajinagar (Aurangabad), Jalna, Nagpur, Vapi, Silvassa, Hazira, and pan-India.",
    seoTitle: "Kalamboli, Taloja, Wada & Dolvi Steel FTL Trucks | ZAFTYS",
    seoDescription:
      "Own-fleet 40ft coil trailers & FTL open trucks from Kalamboli, Taloja, Wada (Palghar) & Dolvi to Pune, Aurangabad, Jalna, Nagpur & Surat.",
    capacityModel: "own-first",
    capacityNote:
      "Maharashtra and Gujarat are core owned-fleet states. Direct company trailers first from Dolvi, Kalamboli, and Taloja with labeled TranZfort surge capacity.",
    highways: "NH-66 (Mumbai-Goa), Mumbai-Pune Expressway, NH-48, and Samruddhi Mahamarg",
    loadingPoints: [
      "Dolvi Steel Plant Belt (Pen / Raigad: JSW Steel & Ancillaries)",
      "Kalamboli Steel Market (Asia's largest steel trading yard, Navi Mumbai)",
      "Taloja MIDC Steel Processing, Pipe & Galvanizing Units",
      "Wada (Palghar), Tarapur & Boisar Steel, Tyre & Polymer Industrial Belt",
    ],
    ptlNote:
      "Full Truck Load (FTL) for coils, plates, and pipes. Part-Load (PTL) / multi-drop delivery is available for Kalamboli traders shipping 5 to 10 MT mixed steel lots to Pune, Nashik, and Surat.",
    origins: ["Kalamboli", "Taloja MIDC", "Wada (Palghar)", "Dolvi (Raigad)", "Tarapur", "Navi Mumbai"],
    destinations: ["Pune", "Nashik", "Chhatrapati Sambhajinagar", "Nagpur", "Surat", "Ahmedabad", "Bengaluru", "Delhi NCR"],
    lanes: [
      "Dolvi / Kalamboli ↔ Pune (Chakan, Bhosari, Ranjangaon, Talegaon)",
      "Kalamboli / Taloja ↔ Nashik, Chhatrapati Sambhajinagar & Nagpur",
      "Dolvi / Tarapur ↔ Vapi, Surat, Hazira, Vadodara & Ahmedabad",
      "Kalamboli Steel Market ↔ Kolhapur, Belagavi, Hubballi & Bengaluru",
    ],
    transit:
      "Kalamboli/Dolvi to Pune or Nashik runs in 4 to 10 hours; Surat/Vapi in 8 to 14 hours; Nagpur, Ahmedabad, or Bengaluru in 1.5 to 2.5 days.",
    dispatch:
      "Same-day placement at Kalamboli Steel Market and Taloja yards; scheduled gate-slot placement at Dolvi plant. Share coil weight, length, and destination crane hours.",
    cargo: [
      "HR/CR steel coils, slit coils, and color-coated sheets",
      "ERW/seamless steel pipes, angles, channels, and beams",
      "TMT bars, structural plates, and stainless steel flats",
      "Auto-stamping blanks and heavy engineering fabrications",
    ],
    fleet: [
      "40ft flatbeds and coil trailers (up to 35 MT legal payload)",
      "10W, 12W, 14W, and 16W open body trucks for pipes & structurals",
      "19ft to 24ft open ICVs for city/MIDC steel trader lots",
      "Tarpaulin and steel-chain lashing kits on every trailer",
    ],
    tracking:
      "Digital LR/Bilty with coil/heat-number notes, live GPS tracking, and GST e-Invoice ready billing inside ZAFTYS TMS.",
    scope: [
      "Daily Kalamboli yard and Taloja MIDC loading with zero broker layers",
      "Strict wet-weather protection for CR and color-coated coils",
      "Return-load optimization back into MMR and JNPT",
    ],
    faqs: [
      {
        q: "Can you place same-day trucks at Kalamboli Steel Market?",
        a: "Yes. We place 10W to 16W open trucks and 40ft flatbeds at Kalamboli Steel Market and Taloja MIDC daily for dispatches to Pune, Nashik, Gujarat, and South India.",
      },
      {
        q: "Do you handle multi-drop steel orders for Kalamboli traders?",
        a: "Yes. Alongside dedicated FTL coil trailers, we support multi-drop and Part-Load (PTL) steel dispatches on Kalamboli to Pune, Nashik, and Surat lanes.",
      },
      {
        q: "Are your Dolvi and Taloja coil trailers compliant with axle-load limits?",
        a: "Yes. Every trailer is matched to exact coil weight and Maharashtra/NHAI axle-load GVW limits to avoid en-route RTO detention.",
      },
    ],
    relatedSlugs: ["bellary-mumbai", "pune-nagpur-chandrapur", "hazira-dahej-port"],
  },

  // =========================================================================
  // PILLAR 3: IRON ORE & COAL MINING BELTS (2 NEW)
  // =========================================================================
  {
    slug: "chandrapur-wani-korba-coal-belt",
    shortName: "Chandrapur, Hinganghat & Korba Coal",
    title: "Chandrapur, Wani, Hinganghat, Korba & Singareni Coal & Mining Freight",
    h1: "Chandrapur, Wani, Hinganghat and Korba coal and mining bulk FTL.",
    badge: "Central India Coal & Mining · Own Fleet",
    category: "mining",
    lead:
      "Owned-fleet first 12W to 18W heavy open body trucks and bulk tippers moving thermal coal, fly ash, clinker, and sponge iron inputs from WCL (Chandrapur/Wani), Vidarbha industrial yards (Hinganghat/Wardha/Nagpur), SECL (Korba/Bilaspur/Raipur/Durg), and SCCL (Singareni) to Maharashtra and South Gujarat plants.",
    seoTitle: "Chandrapur, Hinganghat & Korba Coal Bulk FTL | ZAFTYS",
    seoDescription:
      "Own-fleet 12W-18W open trucks & bulk tippers from Chandrapur, Wani, Hinganghat & Korba coalfields to Nagpur, Raipur, Wardha & South Gujarat.",
    capacityModel: "own-first",
    capacityNote:
      "Owned fleet first across Maharashtra (WCL), Chhattisgarh (SECL), and Telangana (SCCL) coalfields, backed by verified bulk fleets on TranZfort.",
    highways: "NH-930, NH-44, NH-53, NH-130, and NH-363",
    loadingPoints: [
      "WCL Wardha Valley Coalfields (Chandrapur, Wani, Ballarpur, Ghugus, Umred)",
      "SECL Coalfields (Korba, Gevra, Dipka, Bilaspur, Raigarh)",
      "SCCL Singareni Collieries (Kothagudem, Ramagundam, Mancherial, Bellampalli)",
    ],
    ptlNote:
      "Coal, clinker, and mining minerals move exclusively as Full Truck Load (FTL) bulk dispatches (12W to 18W open body and tippers).",
    origins: ["Chandrapur", "Wani", "Ghugus", "Korba", "Bilaspur", "Ramagundam", "Kothagudem"],
    destinations: ["Nagpur", "Wardha", "Raipur", "Hyderabad", "Surat", "Ankleshwar", "Indore", "Pune"],
    lanes: [
      "Chandrapur / Wani / Ghugus ↔ Nagpur, Wardha, Butibori & Nashik",
      "Wani / Chandrapur ↔ Surat, Vapi, Ankleshwar & Morbi ceramic/textile boilers",
      "Korba / Bilaspur ↔ Raipur, Durg, Nagpur & MP cement/sponge plants",
      "Singareni (Ramagundam / Kothagudem) ↔ Hyderabad, Vijayawada & Solapur",
    ],
    transit:
      "Pithead/siding to regional Nagpur, Raipur, or Hyderabad plants runs in 8 to 18 hours; long-haul coal runs to Gujarat textile/ceramic belts (Surat, Morbi) take 2 to 3 days.",
    dispatch:
      "Continuous daily bulk placement synced with CIL/WCL/SECL/SCCL Delivery Orders (DO), colliery weighbridge shifts, and mining transit passes (e-TP / Khanij).",
    cargo: [
      "Thermal coal, washed coal, and crushed boiler coal",
      "Fly ash, cement clinker, gypsum, and limestone",
      "Sponge iron, DRI, and ferro-alloy raw materials",
      "Industrial coke and power-plant bulk inputs",
    ],
    fleet: [
      "12W, 14W, 16W, and 18W heavy high-side open body trucks",
      "Heavy-duty tippers / Hyvas for short-lead siding-to-plant shuttles",
      "Reinforced tarpaulin-covered bodies to prevent transit dust and moisture loss",
    ],
    tracking:
      "Colliery weighbridge vs plant weighbridge reconciliation (+/- 2% audit), mining e-TP compliance logging, and live trip visibility in ZAFTYS TMS.",
    scope: [
      "Dedicated fleet contracts against monthly WCL/SECL/SCCL DO quotas",
      "Strict gross/tare weighment tracking to eliminate transit pilferage",
      "24/7 pithead and plant gate turnaround monitoring",
    ],
    faqs: [
      {
        q: "Does ZAFTYS supply trucks directly at WCL Chandrapur, Wani, and Ghugus sidings?",
        a: "Yes. Chandrapur, Wani, and Vidarbha are core owned-fleet zones for ZAFTYS, with daily 12W to 18W open trucks serving cement, textile, paper, and power plants.",
      },
      {
        q: "Can you haul coal from Chandrapur or Korba to Gujarat boilers in Surat and Morbi?",
        a: "Yes. We run regular multi-axle bulk coal trucks from WCL and SECL coalfields straight to industrial boilers in Surat, Vapi, Ankleshwar, and Morbi.",
      },
      {
        q: "How do you prevent weight shortage during long-haul coal transport?",
        a: "Every trip logs colliery weighbridge slips, sealed tarpaulin dispatch photos, and destination weighbridge checks inside ZAFTYS TMS with automated variance alerts.",
      },
    ],
    relatedSlugs: ["raipur-durg-nagpur-chandrapur", "keonjhar-barbil-hospet-iron-ore", "pune-nagpur-chandrapur"],
  },
  {
    slug: "keonjhar-barbil-hospet-iron-ore",
    shortName: "Keonjhar, Barbil & Hospet Iron Ore",
    title: "Keonjhar, Barbil, Hospet & Bailadila Iron Ore & Mineral Belt Freight",
    h1: "Keonjhar, Barbil, Hospet and Bailadila iron ore and pellet freight.",
    badge: "India's Iron Ore Belts · Heavy Bulk",
    category: "mining",
    lead:
      "Heavy multi-axle open body trucks and bulk trailers moving iron ore lumps, fines, pellets, and manganese from Keonjhar–Barbil (Odisha), Noamundi (Jharkhand), Hospet–Bellary (Karnataka), and Bailadila (Chhattisgarh) to steel plants and ports.",
    seoTitle: "Keonjhar, Barbil & Hospet Iron Ore Freight | ZAFTYS",
    seoDescription:
      "Heavy 14W to 18W bulk trucks for iron ore, pellets & manganese from Keonjhar, Barbil, Hospet & Bailadila to Paradip, Vizag, Raipur & steel plants.",
    capacityModel: "own-and-network",
    capacityNote:
      "Owned-fleet presence across Karnataka (Bellary/Hospet) and Chhattisgarh, plus verified Odisha-Jharkhand mining fleets via our 0% commission TranZfort network.",
    highways: "NH-20, NH-49, NH-520, NH-67, NH-50, and NH-30",
    loadingPoints: [
      "Keonjhar, Barbil, Joda & Koira Mining Sector (Odisha) + Noamundi / Gua (Jharkhand)",
      "Hospet, Sandur, Bellary & Chitradurga Iron Ore Belt (Karnataka)",
      "Bailadila & Dalli-Rajhara Hematite Mining Sector (Chhattisgarh)",
    ],
    ptlNote:
      "Iron ore, pellets, and manganese move strictly as Full Truck Load (FTL) multi-axle bulk contracts (14W to 18W open body and tippers).",
    origins: ["Keonjhar", "Barbil", "Joda", "Hospet", "Sandur", "Bellary", "Bailadila"],
    destinations: ["Paradip Port", "Dhamra Port", "Visakhapatnam Port", "New Mangalore Port", "Raipur", "Kalinganagar", "Jamshedpur", "Goa"],
    lanes: [
      "Keonjhar / Barbil / Joda ↔ Kalinganagar, Angul, Rourkela & Paradip Port",
      "Barbil / Noamundi ↔ Jamshedpur, Durgapur, Haldia & Dhamra Port",
      "Hospet / Sandur / Bellary ↔ Koppal, Goa (Mormugao), Mangalore & Maharashtra plants",
      "Bailadila / Dalli-Rajhara ↔ Raipur, Bhilai, Vizag & Gangavaram Port",
    ],
    transit:
      "Mine-to-plant or mine-to-port corridors typically run 8 to 24 hours on regional loops (200 to 450 km), with multi-shift turnaround planning for high-tonnage contracts.",
    dispatch:
      "Contracted multi-axle fleets aligned with i3MS (Odisha) / DMG (Karnataka) / Khanij (Chhattisgarh) mining e-permits and weighbridge shifts.",
    cargo: [
      "Iron ore lumps, calibrated lumps (CLO), and iron ore fines",
      "Iron ore pellets and DRI / sponge iron",
      "Manganese ore, chrome ore, and dolomite/limestone",
      "Bauxite and ferro-alloy smelter inputs",
    ],
    fleet: [
      "14W, 16W, and 18W heavy multi-axle open body bulk trucks",
      "Heavy tippers / Hyvas for mine-to-siding and mine-to-pellet plant runs",
      "GPS-fitted fleets compliant with state mining-department tracking mandates",
    ],
    tracking:
      "i3MS/mining-permit aligned GPS tracking, dual weighbridge audit, and shift-wise tonnage reporting inside ZAFTYS TMS.",
    scope: [
      "Strict adherence to legal GVW and state mining transit passes",
      "Automated weighbridge variance control across high-frequency trips",
      "GST-compliant monthly tonnage billing and fleet reconciliation",
    ],
    faqs: [
      {
        q: "Do your iron ore fleets support Odisha i3MS and Karnataka DMG mining permit rules?",
        a: "Yes. All contracted mining vehicles comply with state transit-pass documentation, legal weighbridge limits, and GPS tracking requirements.",
      },
      {
        q: "Can you haul iron ore pellets from Barbil/Keonjhar to Paradip and Raipur?",
        a: "Yes. We arrange 14W to 18W multi-axle bulk trucks for continuous pellet and ore evacuation to Paradip, Dhamra, Kalinganagar, and Raipur plants.",
      },
      {
        q: "Do you also operate in the Hospet-Bellary-Goa iron ore belt?",
        a: "Yes. Karnataka and Maharashtra are owned-fleet states for ZAFTYS, giving us strong direct control on Bellary/Hospet to Mumbai, Goa, and regional steel plants.",
      },
    ],
    relatedSlugs: ["odisha-kalinganagar-angul-rourkela-steel", "visakhapatnam-paradip-port", "bellary-mumbai"],
  },

  // =========================================================================
  // PILLAR 4: ENTIRE MAHARASHTRA FOOD, GRAIN, FRUITS, SUGAR, ONION & MIDCs (3 NEW)
  // =========================================================================
  {
    slug: "nashik-lasalgaon-onion-grapes",
    shortName: "Nashik, Lasalgaon & Jalgaon Agri",
    title: "Nashik, Lasalgaon, Pimpalgaon & Jalgaon Onion, Grapes & Banana Freight",
    h1: "Nashik, Lasalgaon and Jalgaon onion, grapes, banana and MIDC freight.",
    badge: "North Maharashtra Agri & MIDC · Own Fleet",
    category: "maharashtra",
    lead:
      "Owned-fleet first FTL trucks and containers from Lasalgaon, Pimpalgaon, Chandwad, Yeola, Jalgaon, and Nashik MIDCs moving onions, grapes, bananas, cotton, dal, and industrial goods to Delhi NCR, Kolkata, Bengaluru, Mumbai, and JNPT export.",
    seoTitle: "Nashik, Lasalgaon & Jalgaon Agri FTL Freight | ZAFTYS",
    seoDescription:
      "Direct FTL trucks from Lasalgaon, Pimpalgaon & Jalgaon for onions, grapes, bananas, dal & Nashik MIDC cargo to Delhi, Kolkata, Mumbai & JNPT.",
    capacityModel: "own-first",
    capacityNote:
      "Owned fleet first across North Maharashtra (Nashik, Dhule, Jalgaon) with rapid peak-harvest expansion via verified 0% commission TranZfort truckers.",
    highways: "NH-60, NH-52 (Mumbai-Agra), NH-53, and Samruddhi Mahamarg",
    loadingPoints: [
      "Lasalgaon APMC (Asia's largest onion mandi) & Lasalgaon Rail Goods Shed",
      "Pimpalgaon Baswant, Chandwad, Yeola, Satana & Niphad Onion/Grape Hubs",
      "Jalgaon, Raver & Bhusawal Banana, Cotton & Dal Mill Belt",
      "Nashik Ambad, Satpur & Sinnar MIDC Industrial Estates",
    ],
    ptlNote:
      "Primary mode is Full Truck Load (FTL) open ventilated trucks (10W to 16W) for onions/bananas and 32ft containers for MIDC goods. Part-Load (PTL) is available on Nashik to Mumbai/Pune industrial lanes.",
    origins: ["Lasalgaon", "Pimpalgaon", "Nashik", "Jalgaon", "Raver", "Dhule", "Manmad"],
    destinations: ["Mumbai (Vashi APMC)", "JNPT Port", "Delhi NCR", "Kolkata", "Bengaluru", "Chennai", "Guwahati", "Surat"],
    lanes: [
      "Lasalgaon / Pimpalgaon / Yeola ↔ Delhi (Azadpur), Kolkata, Bengaluru & Chennai",
      "Nashik / Niphad / Satana ↔ JNPT / Nhava Sheva (Export Onion & Grape Containers)",
      "Jalgaon / Raver / Bhusawal ↔ Delhi NCR, Punjab, UP & Mumbai (Bananas & Dal)",
      "Nashik Ambad / Satpur / Sinnar MIDC ↔ Pune, Mumbai, Gujarat & NCR",
    ],
    transit:
      "Nashik/Lasalgaon to Mumbai/JNPT runs in 5 to 8 hours; Surat/Pune in 6 to 10 hours; Delhi NCR, Bengaluru, or Chennai in 2 to 3 days; Kolkata in 3 to 4 days.",
    dispatch:
      "Fast mandi-gate placement aligned with APMC auction timings and harvest urgency. Ventilated open trucks with dry-sheet protection for onions and cushioned loading for bananas.",
    cargo: [
      "Red and summer onions in mesh/jute bags (APMC auction lots)",
      "Fresh table grapes, tomatoes, pomegranates, and export horticulture",
      "Jalgaon Cavendish bananas, cotton bales, and tur/moong dal",
      "Auto electricals, packaging, wine, and Nashik MIDC engineering goods",
    ],
    fleet: [
      "10W, 12W, 14W, and 16W ventilated open body trucks for onions & fruits",
      "19ft to 24ft ICVs for regional APMC-to-Vashi and Pune deliveries",
      "20ft / 40ft container trailers for JNPT export onion & grape runs",
      "32ft SXL / MXL closed containers for Nashik MIDC auto & pharma cargo",
    ],
    tracking:
      "Live transit ETA tracking for perishable shelf-life protection, digital Bilty/LR, and mandi-to-mandi delivery confirmation in ZAFTYS TMS.",
    scope: [
      "Peak-season harvest surge capacity without broker markups via TranZfort",
      "Ventilation-friendly tarpaulin rigging to prevent onion/banana heat damage",
      "Direct APMC, cold-storage, and MIDC factory gate pickups",
    ],
    faqs: [
      {
        q: "Can ZAFTYS place trucks directly inside Lasalgaon and Pimpalgaon APMC yards?",
        a: "Yes. We regularly place 10W to 16W open body trucks at Lasalgaon, Pimpalgaon, Chandwad, and Yeola APMCs for pan-India onion dispatches to Delhi, Kolkata, Bengaluru, and Chennai.",
      },
      {
        q: "Do you handle Jalgaon and Raver banana loads to North India?",
        a: "Yes. We provide fast-transit ventilated open trucks from Jalgaon, Raver, and Bhusawal to Delhi NCR, Punjab, Haryana, and UP mandis.",
      },
      {
        q: "Do you also move industrial cargo from Ambad, Satpur, and Sinnar MIDCs?",
        a: "Yes. Alongside agri FTL, we run daily 32ft containers and ICVs from Nashik MIDCs to Pune, Mumbai/JNPT, Gujarat, and Delhi NCR.",
      },
    ],
    relatedSlugs: ["western-maharashtra-kolhapur-sangli-solapur", "jnpt-nhava-sheva-container", "surat-hazira-nagpur-chandrapur"],
  },
  {
    slug: "western-maharashtra-kolhapur-sangli-solapur",
    shortName: "Kolhapur, Sangli, Solapur & Pune Sugar",
    title: "Western Maharashtra Sugar, Turmeric, Pomegranate, Dairy & Foundry Freight",
    h1: "Kolhapur, Sangli, Solapur and Pune agri, sugar and MIDC freight.",
    badge: "Western Maharashtra · Own Fleet",
    category: "maharashtra",
    lead:
      "Owned-fleet first FTL trucks and containers across Maharashtra's Sugar Bowl and agri-industrial heartland: Kolhapur (Shahu Market Yard), Sangli (Turmeric), Satara, Solapur (Pomegranate), Baramati, and Pune (Gultekdi APMC & Chakan).",
    seoTitle: "Kolhapur, Sangli, Solapur & Pune FTL Freight | ZAFTYS",
    seoDescription:
      "Own-fleet FTL trucks from Kolhapur, Sangli, Satara, Solapur & Pune for sugar, jaggery, turmeric, pomegranates, dairy & foundry cargo pan-India.",
    capacityModel: "own-first",
    capacityNote:
      "Direct owned-fleet coverage across all Western Maharashtra districts (Pune, Satara, Sangli, Kolhapur, Solapur, Ahilyanagar) backed by 0% commission TranZfort capacity.",
    highways: "NH-48 (Pune-Bengaluru), NH-65 (Pune-Solapur-Hyderabad), and NH-166",
    loadingPoints: [
      "Kolhapur Shahu Market Yard (GI Jaggery), Kagal Five Star & Shiroli Foundry MIDC",
      "Sangli APMC (Asia's premier Turmeric & Raisin Mandi) & Miraj",
      "Solapur, Pandharpur & Indapur Pomegranate, Sugar & Textile Belt",
      "Pune Gultekdi Market Yard, Baramati, Ahilyanagar & Chakan/Ranjangaon MIDC",
    ],
    ptlNote:
      "Full Truck Load (FTL) is primary for sugar mill rakes, turmeric/jaggery, and auto assemblies. Part-Load (PTL) is available on Kolhapur/Sangli to Pune and Mumbai corridors.",
    origins: ["Kolhapur", "Sangli", "Satara", "Solapur", "Baramati", "Pune", "Ahilyanagar"],
    destinations: ["Mumbai", "JNPT Port", "Hyderabad", "Bengaluru", "Chennai", "Delhi NCR", "Ahmedabad", "Kolkata"],
    lanes: [
      "Kolhapur / Sangli / Satara ↔ Mumbai, Pune, Gujarat & Delhi NCR",
      "Solapur / Baramati / Ahilyanagar ↔ Hyderabad, Bengaluru & Pune",
      "Sangli Turmeric & Raisin Belt ↔ Delhi, Kolkata, Indore & North India",
      "Kolhapur / Ichalkaranji / Chakan ↔ Chennai, Hosur & Pan-India OEMs",
    ],
    transit:
      "Kolhapur/Sangli/Solapur to Mumbai, Pune, or Hyderabad runs in 8 to 16 hours; Bengaluru in 12 to 18 hours; Gujarat in 1.5 days; Delhi NCR or Kolkata in 3 to 4 days.",
    dispatch:
      "Cooperative sugar mill gate loading, APMC yard pickups, and MIDC factory indents with moisture-proof tarpaulin protection for sugar, jaggery, and turmeric.",
    cargo: [
      "White sugar bags, Kolhapur GI jaggery (gur), and molasses/ethanol drums",
      "Sangli turmeric, raisins (kishmish), grapes, and Solapur pomegranates",
      "Dairy products, packaged food, vegetables, and Baramati agro-processing",
      "Kolhapur foundry castings, Ichalkaranji textiles, and Pune auto parts",
    ],
    fleet: [
      "10W, 12W, 14W, and 16W heavy open body trucks for sugar & grain bags",
      "32ft SXL / MXL sealed containers for foundry, textiles & FMCG",
      "19ft to 24ft closed/open ICVs for fresh fruits, jaggery & dairy",
      "40ft flatbeds for heavy machinery and export containers to JNPT",
    ],
    tracking:
      "Mill weighbridge verification, e-Way Bill validation, live highway GPS visibility, and clean GST billing inside ZAFTYS TMS.",
    scope: [
      "Waterproof double-tarpaulin rigging for moisture-sensitive sugar & turmeric",
      "Dedicated crushing-season sugar mill evacuation fleets",
      "Direct return-load matching between Western MH, Karnataka, and MMR",
    ],
    faqs: [
      {
        q: "Do you handle sugar mill dispatches from Kolhapur, Sangli, Satara, and Ahilyanagar?",
        a: "Yes. We deploy 12W to 16W open body trucks directly at cooperative and private sugar mills across Western Maharashtra with moisture-proof tarpaulin protection.",
      },
      {
        q: "Can we book FTL trucks for Sangli turmeric and Kolhapur jaggery to North India?",
        a: "Yes. We run regular FTL dispatches from Sangli APMC and Kolhapur Shahu Market Yard to Delhi NCR, UP, Rajasthan, MP, and Kolkata.",
      },
      {
        q: "Do you also serve Kolhapur foundry and Ichalkaranji textile hubs?",
        a: "Yes. We place 32ft containers and open trucks at Kagal Five Star, Shiroli, and Ichalkaranji for deliveries to Pune, Chennai, Gujarat, and Delhi NCR.",
      },
    ],
    relatedSlugs: ["nashik-lasalgaon-onion-grapes", "pune-nagpur-chandrapur", "bellary-mumbai"],
  },
  {
    slug: "marathwada-latur-gondia-grain-rice-agri",
    shortName: "Latur, Gondia, Nagpur & Vashi Agri",
    title: "Marathwada & Vidarbha Grain, Dal, Rice, Oranges & Vashi APMC Freight",
    h1: "Latur, Gondia, Nagpur and Vashi APMC grain, rice and fruit freight.",
    badge: "Marathwada, Vidarbha & Vashi APMC · Own Fleet",
    category: "maharashtra",
    lead:
      "Owned-fleet first FTL trucks connecting Maharashtra's grain, pulse, rice, and citrus heartlands: Latur APMC (Tur/Soyabean), Gondia (Rice City), Nagpur/Katol Oranges, Akola/Yavatmal Cotton, and Navi Mumbai's Vashi APMC & Bhiwandi food hubs.",
    seoTitle: "Latur, Gondia, Nagpur & Vashi Agri FTL Freight | ZAFTYS",
    seoDescription:
      "Own-fleet FTL trucks from Latur dal mandi, Gondia rice mills, Nagpur oranges & Vashi APMC to Mumbai, Pune, Gujarat, Delhi NCR & South India.",
    capacityModel: "own-first",
    capacityNote:
      "Direct owned-fleet coverage across Marathwada, Vidarbha, and MMR/Vashi APMC, backed by 0% commission TranZfort capacity for peak harvest surges.",
    highways: "Samruddhi Mahamarg, NH-53, NH-44, NH-361, and NH-65",
    loadingPoints: [
      "Latur APMC & Latur Road (India's major Tur, Chana, Soyabean & Oilseed Hub)",
      "Gondia & Bhandara Rice Mill Cluster ('Rice City of Maharashtra')",
      "Nagpur, Katol, Kalmeshwar & Warud Orange & Chilli Mandis + Akola/Amravati Cotton",
      "Vashi APMC (Navi Mumbai Grain, Fruit, Spice & Veg Markets) & Bhiwandi Food Warehouses",
    ],
    ptlNote:
      "Full Truck Load (FTL) is primary for dal mills, rice mills, cotton bales, and citrus lots. Part-Load (PTL) consolidation is available on Nagpur/Latur to Pune and Vashi APMC runs.",
    origins: ["Latur", "Nanded", "Jalna", "Gondia", "Bhandara", "Nagpur", "Akola", "Vashi APMC"],
    destinations: ["Mumbai", "Bhiwandi", "Pune", "Surat", "Ahmedabad", "Hyderabad", "Bengaluru", "Delhi NCR", "Kolkata"],
    lanes: [
      "Latur / Nanded / Parbhani ↔ Mumbai (Vashi APMC), Pune, Hyderabad & Gujarat",
      "Gondia / Bhandara Rice Mills ↔ Mumbai, Pune, Gujarat, Rajasthan & Delhi NCR",
      "Nagpur / Katol / Warud Oranges ↔ Delhi, Kolkata, Bengaluru, Chennai & Mumbai",
      "Vashi APMC & Bhiwandi ↔ All Maharashtra Divisions & Pan-India Distribution",
    ],
    transit:
      "Latur to Mumbai/Pune/Hyderabad runs in 10 to 16 hours; Gondia/Nagpur to Mumbai/Pune via Samruddhi Mahamarg in 16 to 24 hours; Delhi NCR, Bengaluru, or Kolkata in 2 to 3.5 days.",
    dispatch:
      "Direct mill-gate and APMC yard placement for bagged pulses, rice, soyabean DOC, cotton bales, and ventilated fruit crates.",
    cargo: [
      "Tur dal, chana, moong, urad, soyabean, and edible oil / DOC",
      "Non-basmati and parboiled rice bags from Gondia & Bhandara mills",
      "Nagpur Mandarin oranges, chillies, turmeric (Nanded/Hingoli), and cotton bales",
      "Vashi APMC wholesale dry fruits, spices, grains, and Bhiwandi FMCG",
    ],
    fleet: [
      "10W, 12W, 14W, and 16W open body trucks with clean, dry floors & tarpaulins",
      "32ft SXL / MXL sealed containers for Bhiwandi FMCG & packaged food",
      "19ft to 24ft ICVs for Vashi APMC and regional mandi distribution",
    ],
    tracking:
      "Mill-to-mandi weighbridge checks, live GPS tracking, digital LR/Bilty, and GST-compliant billing inside ZAFTYS TMS.",
    scope: [
      "Clean, odor-free, moisture-sealed truck beds for food-grade rice & pulses",
      "Fast Samruddhi Mahamarg transit connecting Vidarbha/Marathwada to MMR",
      "Direct 0% commission overflow on TranZfort during peak harvest arrivals",
    ],
    faqs: [
      {
        q: "Can ZAFTYS place trucks directly at Latur dal mills and Gondia rice mills?",
        a: "Yes. Both Marathwada and Vidarbha are core owned-fleet zones for ZAFTYS, with daily 10W to 16W trucks loading directly at Latur APMC and Gondia/Bhandara rice mills.",
      },
      {
        q: "Do you transport Nagpur oranges and Akola/Yavatmal cotton bales pan-India?",
        a: "Yes. We provide ventilated open trucks for Katol/Warud/Nagpur oranges and high-side open trucks for pressed cotton bales moving to Gujarat, South, and North India.",
      },
      {
        q: "Do you handle outbound food and grain dispatches from Vashi APMC and Bhiwandi?",
        a: "Yes. We place ICVs, open trucks, and 32ft closed containers at Vashi APMC and Bhiwandi warehouses for both Maharashtra-wide and pan-India distribution.",
      },
    ],
    relatedSlugs: ["nashik-lasalgaon-onion-grapes", "western-maharashtra-kolhapur-sangli-solapur", "pune-nagpur-chandrapur"],
  },

  // =========================================================================
  // PILLAR 5: HIGH-DEMAND NATIONAL FTL/PTL TRUNK (1 NEW)
  // =========================================================================
  {
    slug: "ahmedabad-morbi-rajkot-tiles-auto",
    shortName: "Morbi, Rajkot & Ahmedabad",
    title: "Morbi Ceramic Tiles, Rajkot Foundry & Ahmedabad Auto Pan-India Freight",
    h1: "Morbi tiles, Rajkot foundry and Ahmedabad pan-India freight.",
    badge: "Gujarat High-Volume FTL & PTL Hub",
    category: "national",
    lead:
      "High-frequency FTL trucks, 40ft flatbeds, and 32ft containers from Morbi's ceramic tile cluster, Rajkot foundry belt, Sanand auto parks, and Ahmedabad (Naroda/Vatva/Aslali/Changodar) to Mumbai, Pune, Bengaluru, Hyderabad, Chennai, Delhi NCR, and Kolkata.",
    seoTitle: "Morbi Tiles, Rajkot & Ahmedabad FTL Freight | ZAFTYS",
    seoDescription:
      "Daily FTL trucks & flatbeds from Morbi ceramic tiles, Rajkot foundry & Ahmedabad/Sanand to Mumbai, Bengaluru, Hyderabad, Delhi NCR & Kolkata.",
    capacityModel: "own-and-network",
    capacityNote:
      "Owned-fleet coverage on Gujarat to Maharashtra and Delhi NCR lanes, backed by high-density Morbi and Ahmedabad truck liquidity on 0% commission TranZfort.",
    highways: "NH-27, NH-47, NH-48, NE-1, and Delhi-Mumbai Expressway",
    loadingPoints: [
      "Morbi Ceramic Tile & Sanitaryware Cluster (8A National Highway / Jetpar / Halvad Road)",
      "Rajkot Shapar-Veraval, Metoda & Aji GIDC Foundry & Machine Tool Belt",
      "Ahmedabad Aslali, Naroda, Vatva, Changodar & Sanand Auto GIDC",
    ],
    ptlNote:
      "Full Truck Load (FTL) is standard for heavy vitrified tiles (18 to 35 MT). Part-Load (PTL) consolidation is available on Ahmedabad/Rajkot to Mumbai, Pune, and Delhi NCR engineering and pharma lanes.",
    origins: ["Morbi", "Rajkot", "Ahmedabad", "Sanand", "Vadodara"],
    destinations: ["Mumbai", "Pune", "Bengaluru", "Hyderabad", "Chennai", "Delhi NCR", "Kolkata", "Nagpur", "Indore"],
    lanes: [
      "Morbi Ceramic Cluster ↔ Mumbai, Pune, Bengaluru, Hyderabad & Chennai",
      "Morbi / Rajkot ↔ Delhi NCR, Jaipur, Ludhiana, Lucknow & Kolkata",
      "Ahmedabad / Sanand / Changodar ↔ Mumbai, Pune, Indore & Delhi NCR",
      "Morbi / Rajkot ↔ Mundra, Kandla & Pipavav Ports (Export Tile Containers)",
    ],
    transit:
      "Morbi/Ahmedabad to Mumbai or Pune runs in 1 to 1.5 days; Delhi NCR or Indore in 1.5 to 2 days; Bengaluru, Hyderabad, or Nagpur in 2 to 3 days; Kolkata or Chennai in 3.5 to 4.5 days.",
    dispatch:
      "Daily placement of heavy multi-axle open trucks and flatbeds built for dense ceramic tile loads, plus 20ft export containers to Mundra and Pipavav.",
    cargo: [
      "Vitrified tiles, ceramic wall/floor tiles, and sanitaryware",
      "Rajkot diesel engines, castings, pumps, and precision auto parts",
      "Sanand OEM automotive components, pharma, and textiles",
      "Packed chemicals, plastics, and Vatva/Naroda engineering goods",
    ],
    fleet: [
      "12W, 14W, 16W, and 18W heavy open body trucks for dense tile loads",
      "40ft flatbeds and 20ft export container trailers to Mundra/Pipavav",
      "32ft MXL / SXL sealed containers for Sanand auto, pharma & FMCG",
      "19ft to 24ft ICVs for city dealer drops and PTL consolidation",
    ],
    tracking:
      "Factory-gate loading timestamps, axle-load compliance checks, live GPS tracking, and digital PODs inside ZAFTYS TMS.",
    scope: [
      "Damage-minimized pallet/box stacking and smooth highway routing for tiles",
      "High-volume daily truck placement across Morbi 8A and Ahmedabad Aslali",
      "Direct 0% commission TranZfort bidding for transparent spot rates",
    ],
    faqs: [
      {
        q: "Can ZAFTYS place 12W to 18W trucks daily in Morbi for ceramic tile dispatches?",
        a: "Yes. We provide daily multi-axle open trucks and flatbeds across Morbi's 8A highway ceramic belt for pan-India deliveries to Maharashtra, South India, NCR, and East India.",
      },
      {
        q: "Do you handle export tile containers from Morbi to Mundra and Pipavav ports?",
        a: "Yes. We arrange 20ft heavy-duty container trailers from Morbi ceramic factories directly to Mundra Port and Pipavav Port CFS gates.",
      },
      {
        q: "Is Part-Load (PTL) available from Ahmedabad and Rajkot?",
        a: "Yes. While Morbi tiles move primarily as FTL, we support Part-Load (PTL) and multi-drop dispatches for engineering, auto, and pharma cargo from Ahmedabad and Rajkot to Mumbai, Pune, and Delhi NCR.",
      },
    ],
    relatedSlugs: ["kandla-pipavav-port", "mundra-port-exim", "mumbai-hazira-delhi-ncr"],
  },
];
