/**
 * Geo-SEO corridors - aligned with live GBP service areas, description, and custom services.
 * Own fleet lanes stay labeled. Broader India coverage via TranZfort network stays labeled Network.
 * No em dash, en dash, or spaced hyphen used as a dash.
 */

import { corridorPath, paths } from "@/lib/site-paths";
import { wave1Corridors } from "@/lib/corridors-wave1";
import { wave2Corridors } from "@/lib/corridors-wave2";

/** Cities / hubs covered across our owned fleet and national corridors (plus HQ). */
export const gbpServiceCities = [
  "Mumbai",
  "Navi Mumbai (Kalamboli / Taloja / Bhiwandi)",
  "JNPT / Nhava Sheva",
  "Wada (Palghar)",
  "Pune (Chakan / Ranjangaon)",
  "Chhatrapati Sambhajinagar (Aurangabad)",
  "Jalna",
  "Nagpur (Butibori / MIHAN)",
  "Hinganghat",
  "Chandrapur",
  "Wardha",
  "Hazira",
  "Vapi",
  "Silvassa",
  "Surat",
  "Raipur",
  "Durg / Bhilai",
  "Bellary (Ballari)",
  "Mundra",
  "Nashik",
  "Akola",
  "Amravati",
  "Haldia",
  "Kolkata",
  "Indore",
  "Delhi NCR",
  "Hyderabad",
  "Bengaluru",
  "Chennai",
] as const;

/** Core owned-fleet states (7) + national corridor states for JSON-LD areaServed. */
export const ownedFleetStates = [
  "Maharashtra",
  "Gujarat",
  "Andhra Pradesh",
  "Telangana",
  "Karnataka",
  "Madhya Pradesh",
  "Chhattisgarh",
] as const;

export const gbpServiceStates = [
  ...ownedFleetStates,
  "West Bengal",
  "Delhi",
  "Uttar Pradesh",
  "Bihar",
] as const;

/** Quick bi-directional own-truck routes matrix shown on /logistics/corridors. */
export const ownTruckRoutesMatrix = [
  {
    route: "Mumbai / Navi Mumbai / Wada / Pune ↔ Aurangabad / Jalna / Nagpur / Chandrapur",
    direction: "Up & Down · Own Trucks",
    stops: "Mumbai, Navi Mumbai (Kalamboli/Taloja), JNPT, Wada (Palghar), Pune, Nashik, Chhatrapati Sambhajinagar (Aurangabad), Jalna, Akola, Amravati, Wardha, Hinganghat, Nagpur, Chandrapur",
    cargo: "Auto, engineering, steel coils, TMT, cement & 32ft/trailer FTL",
    slug: "pune-nagpur-chandrapur",
  },
  {
    route: "Hazira / Vapi / Silvassa / Surat ↔ Nagpur / Hinganghat / Wardha / Chandrapur",
    direction: "Up & Down · Own Trucks",
    stops: "Hazira, Surat, Vapi, Silvassa, Wada (Palghar), Dhule, Jalgaon, Akola, Amravati, Wardha, Hinganghat, Nagpur, Chandrapur",
    cargo: "Steel coils, chemicals, polymers, machinery & multi-axle trailers",
    slug: "surat-hazira-nagpur-chandrapur",
  },
  {
    route: "Raipur / Durg / Coal Belt ↔ Nagpur / Chandrapur / Pune / Mumbai",
    direction: "Up & Down · Own Trucks",
    stops: "Raipur, Durg, Bhilai, Korba, Gondia, Bhandara, Nagpur, Hinganghat, Chandrapur, Jalna, Aurangabad, Pune, Navi Mumbai, JNPT",
    cargo: "Steel coils, TMT, sponge iron, cement, thermal coal & heavy bulk",
    slug: "raipur-durg-nagpur-chandrapur",
  },
  {
    route: "Bellary (Ballari) ↔ Mumbai",
    direction: "Up & Down · Own Trucks",
    stops: "Bellary, Koppal, Hubballi, Belagavi, Kolhapur, Satara, Pune, Navi Mumbai, Mumbai",
    cargo: "Steel coils, HR/CR plates, billets, iron ore & heavy trailers",
    slug: "bellary-mumbai",
  },
  {
    route: "Mumbai / Hazira ↔ Delhi / Noida / Gurugram (NCR)",
    direction: "Up & Down · Own Trucks",
    stops: "Mumbai, Vapi, Surat, Hazira, Vadodara, Ahmedabad, Jaipur, Gurugram, Delhi, Noida",
    cargo: "Industrial steel, auto parts, FMCG & 32ft SXL/MXL containers",
    slug: "mumbai-hazira-delhi-ncr",
  },
  {
    route: "Mumbai / Pune / Hazira ↔ Kolkata / Haldia / Bihar / UP / West Bengal",
    direction: "Up & Down · Own Trucks",
    stops: "Mumbai, Pune, Hazira, Nagpur, Raipur, Varanasi, Patna, Haldia, Kolkata",
    cargo: "Long-haul heavy freight, chemicals, steel & project cargo",
    slug: "mumbai-kolkata-raipur",
  },
  {
    route: "Mundra Port ↔ All Over India",
    direction: "Containers Up & Down · Pan-India",
    stops: "Mundra Port / CFS to Maharashtra, Gujarat, MP, Chhattisgarh, NCR, South & East India",
    cargo: "20ft / 40ft EXIM containers, import coils & export cargo",
    slug: "mundra-port-exim",
  },
  {
    route: "JNPT / Nhava Sheva ↔ All Over India",
    direction: "Containers Up & Down · Pan-India",
    stops: "JNPT / Nhava Sheva / Navi Mumbai CFS to pan-India factories, ICDs & warehouses",
    cargo: "20ft / 40ft / 32ft EXIM containers & factory-to-port legs",
    slug: "jnpt-nhava-sheva-container",
  },
] as const;

/** High-value pan-India industrial corridors covered via 0%-commission TranZfort Network. */
export const tranzfortNetworkRoutes = [
  {
    zone: "North ↔ South Express (NH-44)",
    route: "Delhi NCR ↔ Bengaluru & Chennai",
    hubs: "Delhi, Noida, Gurugram, Faridabad ↔ Hyderabad, Bengaluru, Hosur, Chennai",
    cargo: "Auto components, electronics, e-commerce linehaul, pharma & FMCG",
    trucks: "32ft MXL / SXL Containers · 24ft Closed Body",
  },
  {
    zone: "West ↔ North Industrial (NH-48)",
    route: "Ahmedabad / Vadodara / Rajkot ↔ Delhi NCR & Ludhiana",
    hubs: "Ahmedabad, Sanand, Vadodara, Morbi, Rajkot ↔ Jaipur, Gurugram, Delhi, Ludhiana",
    cargo: "Textiles, ceramic tiles, engineering goods, polymers & agro-machinery",
    trucks: "10W–16W Open Body · 32ft Containers · Trailers",
  },
  {
    zone: "North Pharma & Auto ↔ West",
    route: "Baddi / Chandigarh / Ludhiana ↔ Mumbai, Pune & Ahmedabad",
    hubs: "Baddi, Rudrapur, Chandigarh, Ludhiana, Panipat ↔ Bhiwandi, Mumbai, Pune, Ahmedabad",
    cargo: "Pharmaceuticals, hosiery, auto parts, cycles & industrial tools",
    trucks: "20ft–32ft Sealed Containers · 14ft–22ft LCV/ICV",
  },
  {
    zone: "South Auto & Textile ↔ West",
    route: "Chennai / Hosur / Coimbatore ↔ Pune, Mumbai & Surat",
    hubs: "Chennai, Sriperumbudur, Hosur, Coimbatore, Tiruppur ↔ Pune Chakan, Mumbai, Surat",
    cargo: "OEM auto assemblies, textiles, yarn, pumps & precision machinery",
    trucks: "32ft MXL Containers · High-Cube · Flatbeds",
  },
  {
    zone: "Deccan Pharma & Port Belt",
    route: "Hyderabad & Visakhapatnam ↔ Bengaluru, Chennai & Mumbai",
    hubs: "Hyderabad, Vizag Port, Vijayawada, Nellore ↔ Bengaluru, Chennai, Pune, Mumbai",
    cargo: "Bulk APIs, pharma, port EXIM containers, steel & granite",
    trucks: "32ft Containers · 40ft Flatbeds · Multi-Axle Open",
  },
  {
    zone: "Central India Industrial Hub",
    route: "Indore / Pithampur / Bhopal ↔ Mumbai, Pune & Delhi NCR",
    hubs: "Indore, Pithampur, Dewas, Bhopal, Mandideep ↔ Mumbai, Pune, Ahmedabad, Delhi NCR",
    cargo: "Auto OEM, pharma, food processing, soya/agri bulk & industrial equipment",
    trucks: "32ft SXL/MXL · 10W–14W Open Body · LCV/ICV",
  },
  {
    zone: "East Steel & Mineral Corridor",
    route: "Jamshedpur / Rourkela / Bhubaneswar / Paradeep ↔ Kolkata, Delhi & Mumbai",
    hubs: "Jamshedpur, Bokaro, Rourkela, Angul, Paradeep Port ↔ Kolkata, Kanpur, Delhi, Mumbai",
    cargo: "Steel coils, TMT, aluminium ingots, ferro-alloys & heavy plant cargo",
    trucks: "40ft High-Bed / Semi-Low-Bed Trailers · 14W–18W Multi-Axle",
  },
  {
    zone: "Tiles, Marble & Building Materials",
    route: "Morbi & Kishangarh / Jaipur ↔ Pan-India (South, East & West)",
    hubs: "Morbi, Gandhidham, Kishangarh, Udaipur, Jaipur ↔ Mumbai, Bengaluru, Hyderabad, Kolkata",
    cargo: "Ceramic tiles, sanitaryware, marble slabs, granite & cement inputs",
    trucks: "12W–18W Open Body · 40ft Flatbed Trailers",
  },
] as const;

/** Live GBP business description - keep in sync with Maps profile. */
export const gbpBusinessDescription =
  "ZAFTYS is a technology-driven 3PL, transportation, and contract logistics provider offering heavy freight transportation across Maharashtra, Gujarat, West Bengal, and pan-India industrial corridors. Powered by our owned fleet and the extensive TranZfort carrier network, we run regular full truckload (FTL) and contract logistics on key routes including Kolkata-Mumbai, Haldia-Surat/Mumbai, Hazira/Surat to Nagpur & Chandrapur, Pune-Nagpur-Chandrapur round trips, as well as South corridors to Hyderabad, Bengaluru, and Chennai. We specialize in heavy cargo, industrial dispatches, and multi-axle freight with transparent, digital dispatch tracking.";

export type CorridorCapacityModel = "own-first" | "own-and-network" | "network-heavy";

export type CorridorCategory = "ports" | "steel" | "mining" | "agri" | "trunks" | "maharashtra" | "national";

export type CorridorFaq = {
  q: string;
  a: string;
};

export type CorridorDef = {
  slug: string;
  /** Short nav / footer label */
  shortName: string;
  /** Hub card title */
  title: string;
  /** Visible H1 */
  h1: string;
  badge: string;
  /** Optional pillar category for hub filtering */
  category?: CorridorCategory;
  lead: string;
  seoTitle: string;
  seoDescription: string;
  /** Featured in footer (top routes) */
  footerFeatured?: boolean;
  capacityModel: CorridorCapacityModel;
  capacityNote: string;
  highways?: string;
  loadingPoints?: string[];
  ptlNote?: string;
  origins: string[];
  destinations: string[];
  lanes: string[];
  transit: string;
  dispatch: string;
  cargo: string[];
  fleet: string[];
  tracking: string;
  scope: string[];
  faqs?: CorridorFaq[];
  relatedSlugs: string[];
};

const baseCorridors: readonly CorridorDef[] = [
  {
    slug: "surat-hazira-nagpur-chandrapur",
    shortName: "Hazira / Vapi / Silvassa ↔ Nagpur",
    title: "Hazira, Surat, Vapi & Silvassa ↔ Nagpur, Hinganghat, Wardha & Chandrapur",
    h1: "Hazira, Vapi and Silvassa to Nagpur, Hinganghat and Chandrapur FTL transport.",
    badge: "South Gujarat to Central India · Up & Down",
    lead:
      "Owned-fleet up-and-down FTL connecting Hazira, Surat, Vapi, Silvassa, and Wada (Palghar) industrial belts with Nagpur, Hinganghat, Wardha, and Chandrapur (plus Dhule, Jalgaon, Akola, Amravati) for steel coils, chemicals, polymers, and machinery.",
    seoTitle: "Hazira, Vapi & Silvassa to Nagpur FTL Transport | ZAFTYS",
    seoDescription:
      "Own-fleet up-down FTL, coil trailers & 32ft trucks from Hazira, Surat, Vapi & Silvassa to Nagpur, Hinganghat, Wardha & Chandrapur.",
    footerFeatured: true,
    capacityModel: "own-first",
    capacityNote:
      "Owned fleet first up and down on Hazira/Surat/Vapi/Silvassa ↔ Nagpur/Hinganghat/Wardha/Chandrapur and all in-between cities. Labeled 0%-commission TranZfort overflow when volume peaks.",
    origins: ["Hazira", "Vapi", "Silvassa", "Surat", "Wada (Palghar)"],
    destinations: ["Nagpur", "Hinganghat", "Wardha", "Chandrapur", "Amravati", "Akola"],
    lanes: [
      "Hazira / Surat ↔ Nagpur, Hinganghat & Wardha (up & down)",
      "Vapi / Silvassa / Wada (Palghar) ↔ Nagpur & Chandrapur (up & down)",
      "Hazira / Vapi ↔ Raipur & Durg via Nagpur NH-53",
      "All in-between cities (Dhule, Jalgaon, Akola, Amravati)",
    ],
    transit:
      "Typical road transit on these Gujarat-Vidarbha legs is about 1.5 to 3 days door-to-door once loaded, depending on plant windows, weighbridge queues, and monsoon. Confirm the current schedule with the desk for your indent.",
    dispatch:
      "Regular industrial FTL and multi-axle trailer capacity. Indent on WhatsApp or email with origin gate, cargo class, and preferred loading window.",
    cargo: [
      "Structural steel and fabricated structures",
      "Steel coils and galvanized material",
      "Machinery and industrial equipment",
      "Port-to-inland heavy freight from Hazira belt",
    ],
    fleet: [
      "Multi-axle trailers and flatbeds",
      "Open high-side trailers",
      "32 ft MXL / sealed body where the cargo needs it",
      "Company trucks first; labeled network overflow when required",
    ],
    tracking:
      "Trips contracted through ZAFTYS sit on ZAFTYS TMS for dispatch status, GPS, and ePOD. Marketplace overflow runs through TranZfort with Own vs Network labels kept honest.",
    scope: [
      "Gujarat industrial belt (Surat, Hazira) to Central India manufacturing and mineral corridors",
      "Daily-style FTL programs where volume supports recurring allotment",
      "Port-adjacent pickup at Hazira with inland delivery discipline",
    ],
    relatedSlugs: ["pune-nagpur-chandrapur", "mumbai-kolkata-raipur", "mundra-port-exim"],
  },
  {
    slug: "pune-nagpur-chandrapur",
    shortName: "Mumbai / Pune / Aurangabad ↔ Nagpur",
    title: "Mumbai, Navi Mumbai, Wada, Pune & Aurangabad ↔ Nagpur, Hinganghat & Chandrapur",
    h1: "Mumbai, Pune and Aurangabad (Chhatrapati Sambhajinagar) to Nagpur and Chandrapur FTL transport.",
    badge: "Maharashtra Spine · Own Fleet Up & Down",
    lead:
      "Dedicated owned-fleet up-and-down FTL connecting Mumbai, Navi Mumbai (Kalamboli/Taloja/Bhiwandi), Wada (Palghar), and Pune MIDCs with Chhatrapati Sambhajinagar (Aurangabad), Jalna, Hinganghat, Nagpur, and Chandrapur along Samruddhi Mahamarg and NH-53.",
    seoTitle: "Mumbai, Pune & Aurangabad to Nagpur FTL Transport | ZAFTYS",
    seoDescription:
      "Up-down FTL trucks & 32ft containers across Mumbai, Wada, Navi Mumbai, Pune, Aurangabad, Jalna, Hinganghat, Nagpur & Chandrapur.",
    footerFeatured: true,
    capacityModel: "own-first",
    capacityNote:
      "Owned trucks across Maharashtra's West-to-East industrial spine (Mumbai, Navi Mumbai, Wada, Pune, Aurangabad, Jalna, Wardha, Hinganghat, Nagpur, Chandrapur). Network overflow only when labeled.",
    origins: ["Mumbai", "Navi Mumbai", "Wada (Palghar)", "Pune", "Chhatrapati Sambhajinagar (Aurangabad)", "Jalna"],
    destinations: ["Nagpur", "Hinganghat", "Chandrapur", "Wardha", "Pune", "Mumbai"],
    lanes: [
      "Mumbai / Navi Mumbai / Wada (Palghar) ↔ Nagpur, Hinganghat & Chandrapur",
      "Pune (Chakan / Ranjangaon) ↔ Aurangabad, Jalna, Nagpur & Chandrapur",
      "Chhatrapati Sambhajinagar (Waluj MIDC) & Jalna ↔ Mumbai, JNPT & Pune",
      "Nagpur / Chandrapur ↔ Pune, Navi Mumbai & Wada return-leg FTL",
    ],
    transit:
      "Typical Pune-Nagpur / Pune-Chandrapur road transit is about 1 to 2.5 days each way after loading, subject to MIDC gates, highway conditions, and plant slots. Round-trip programs are planned so return windows are not left empty by default.",
    dispatch:
      "Two-way indent preference: tell us both legs when you can. Recurring automotive and engineering programs get a named desk owner.",
    cargo: [
      "Automotive and engineering components",
      "Forgings, castings, and finished assemblies",
      "Industrial machinery and plant spares",
      "Mineral and manufacturing returns from Vidarbha",
    ],
    fleet: [
      "Multi-axle and open body suited to industrial pallets and steel",
      "32 ft MXL for sealed or weather-sensitive loads",
      "High-side trailers for bulky fabrications",
      "Own fleet first on the round-trip plan",
    ],
    tracking:
      "ZAFTYS TMS on contracted trips for status and ePOD. Round-trip empty risk is managed at the desk, not left to a last-minute chat hunt.",
    scope: [
      "Pune MIDC clusters to Nagpur and Chandrapur manufacturing belts",
      "Up-and-down capacity planning to cut empty return kilometres",
      "Contract and dedicated program options for steady weekly volume",
    ],
    relatedSlugs: ["surat-hazira-nagpur-chandrapur", "mumbai-kolkata-raipur", "south-india-hyderabad-bengaluru-chennai"],
  },
  {
    slug: "mumbai-kolkata-raipur",
    shortName: "Mumbai-Kolkata / Raipur",
    title: "Mumbai to Kolkata & Raipur Long-Haul",
    h1: "Mumbai to Kolkata and Raipur interstate long-haul.",
    badge: "East-West corridors",
    lead:
      "East-West national highway freight for heavy commodities, industrial goods, and raw materials. Kolkata to Mumbai, Mumbai to Kolkata, and Mumbai to Raipur on lanes covered by our trucks, with GPS tracking and scheduled transit windows.",
    seoTitle: "Mumbai to Kolkata Raipur FTL Long-Haul | ZAFTYS",
    seoDescription:
      "Interstate FTL Mumbai-Kolkata and Mumbai-Raipur. Heavy industrial freight, GPS on contracted trips, owned fleet first. Quote ZAFTYS for your lane.",
    footerFeatured: false,
    capacityModel: "own-first",
    capacityNote:
      "Owned fleet on Kolkata-Mumbai and Mumbai-Raipur legs we run. Labeled TranZfort partners when you need surge capacity.",
    origins: ["Mumbai", "Kolkata"],
    destinations: ["Kolkata", "Mumbai", "Raipur"],
    lanes: ["Kolkata to Mumbai", "Mumbai to Kolkata", "Mumbai to Raipur", "Mumbai to Nagpur", "Mumbai to Chandrapur"],
    transit:
      "Mumbai-Kolkata long-haul is typically about 4 to 7 days door-to-door after loading, depending on route choice, monsoon, and plant free time. Mumbai-Raipur is often shorter; confirm ETA bands with the desk for the vehicle class you need.",
    dispatch:
      "Scheduled transit windows agreed at indent. Share commodity, payload, and whether toll is inside the rate before we lock the truck class.",
    cargo: [
      "Heavy commodities and industrial raw materials",
      "Steel and project cargo suited to open or flatbed",
      "Finished industrial goods for east-west plant programs",
      "Inter-plant and DC replenishment on fixed corridors",
    ],
    fleet: [
      "Multi-axle trailers for long-haul payload",
      "Open high-side and flatbed configurations",
      "32 ft MXL where sealed road legs fit the program",
      "Own trucks on core lanes; network labeled when added",
    ],
    tracking:
      "Contracted trips use ZAFTYS TMS GPS, status, and ePOD. You get a named desk through transit, not only a marketplace ping.",
    scope: [
      "East-West interstate FTL with industrial shippers",
      "Mumbai hub connections into Vidarbha (Nagpur, Chandrapur) on owned lanes",
      "Transparent Own vs Network labeling on every allotment",
    ],
    relatedSlugs: ["haldia-surat-mumbai", "surat-hazira-nagpur-chandrapur", "jnpt-nhava-sheva-container"],
  },
  {
    slug: "haldia-surat-mumbai",
    shortName: "Haldia-Surat / Mumbai",
    title: "Haldia Port to Surat & Mumbai",
    h1: "Haldia to Surat and Mumbai industrial freight.",
    badge: "Port evacuation westbound",
    lead:
      "Port evacuation, industrial chemicals, steel, and cross-country long-haul FTL connecting West Bengal maritime hubs to Western India. Haldia to Mumbai and Haldia to Surat on corridors our trucks cover.",
    seoTitle: "Haldia to Surat Mumbai Port Freight | ZAFTYS",
    seoDescription:
      "Haldia port evacuation to Surat and Mumbai. Industrial FTL, steel and chemicals, long-haul owned fleet lanes. Request capacity from ZAFTYS.",
    footerFeatured: false,
    capacityModel: "own-first",
    capacityNote:
      "Owned fleet on Haldia to Mumbai and Haldia to Surat. Network overflow labeled when port surge exceeds company trucks.",
    origins: ["Haldia", "Kolkata"],
    destinations: ["Surat", "Mumbai", "Hazira"],
    lanes: ["Haldia to Mumbai", "Haldia to Surat"],
    transit:
      "Haldia to Western India is typically a multi-day long-haul (often about 4 to 7+ days after gate-out), driven by port free time, document close, and destination plant windows. Lock the loading slot before promising a hard ETA.",
    dispatch:
      "Port pickup needs clear CFS/port instructions, cargo class, and destination gate rules. Indent early when free time is tight.",
    cargo: [
      "Port-evacuated industrial cargo",
      "Steel and heavy commodities",
      "Industrial chemicals where documentation allows (confirm MSDS / permits)",
      "Factory-bound inbound from eastern maritime hubs",
    ],
    fleet: [
      "Multi-axle and open trailers for port-to-plant",
      "Sealed / 32 ft options when weather or product requires it",
      "Flatbeds for oversized or structural pieces within legal limits",
      "Own capacity first on these westbound legs",
    ],
    tracking:
      "ZAFTYS TMS on contracted trips. Port exit to plant gate stays on one desk so free-time and detention conversations stay factual.",
    scope: [
      "West Bengal maritime hubs to Maharashtra and Gujarat industrial destinations",
      "Coordination around port documents and plant receiving windows",
      "FTL programs, not parcel or sundry LTL theatre",
    ],
    relatedSlugs: ["mumbai-kolkata-raipur", "surat-hazira-nagpur-chandrapur", "jnpt-nhava-sheva-container"],
  },
  {
    slug: "jnpt-nhava-sheva-container",
    shortName: "JNPT / Navi Mumbai / Wada",
    title: "JNPT (Nhava Sheva), Navi Mumbai & Wada Port Container & FTL Transport",
    h1: "JNPT, Navi Mumbai and Wada (Palghar) port container and FTL transport.",
    badge: "Western Coast Port & MIDC FTL",
    lead:
      "20ft/40ft EXIM container drayage, 32ft SXL/MXL FTL, and factory-to-port export haulage connecting JNPT (Nhava Sheva), Navi Mumbai CFS/MIDCs (Kalamboli, Taloja, Bhiwandi), and Wada (Palghar) with Pune, Chhatrapati Sambhajinagar (Aurangabad), Jalna, Nagpur, Hinganghat, Chandrapur, Vapi, Silvassa, and Hazira.",
    seoTitle: "JNPT, Navi Mumbai & Wada Container FTL Transport | ZAFTYS",
    seoDescription:
      "20ft/40ft port container trailers & 32ft FTL from JNPT (Nhava Sheva), Navi Mumbai & Wada (Palghar) to Pune, Aurangabad, Nagpur & Hazira.",
    footerFeatured: true,
    capacityModel: "own-and-network",
    capacityNote:
      "Own 32 ft container and heavy FTL capacity across Maharashtra & South Gujarat lanes. 40 ft ISO chassis and surge trailers via labeled TranZfort network when the yard needs more wheels.",
    origins: ["JNPT (Nhava Sheva)", "Navi Mumbai", "Mumbai", "Wada (Palghar)", "Bhiwandi"],
    destinations: ["Pune", "Chhatrapati Sambhajinagar (Aurangabad)", "Jalna", "Nagpur", "Hinganghat", "Chandrapur", "Vapi", "Silvassa", "Hazira"],
    lanes: [
      "JNPT / Navi Mumbai CFS ↔ Pune, Aurangabad (Waluj) & Jalna",
      "JNPT / Mumbai / Wada (Palghar) ↔ Nagpur, Hinganghat, Chandrapur & Raipur",
      "Wada (Palghar) / Bhiwandi ↔ Vapi, Silvassa, Surat & Hazira",
    ],
    transit:
      "Port-to-plant transit depends on terminal release, weighbridge, and destination distance. Mumbai metro / Pune legs are often same-day to next-day after gate-out; longer inland legs follow corridor norms. Confirm free time and cut-offs with the desk.",
    dispatch:
      "Share container size, laden/empty, shipping line cut-off, and factory gate rules. We match body class before the truck enters the terminal queue.",
    cargo: [
      "EXIM ISO containers (import / export)",
      "Domestic 32 ft sealed movements tied to port programs",
      "Factory-to-port export staging",
      "ICD / CFS bridging where road legs apply",
    ],
    fleet: [
      "32 ft SXL / MXL domestic container backbone",
      "40 ft / ISO chassis via own or labeled network",
      "Trailers for non-box heavy pieces when the move is not containerised",
      "Clear Own vs Network labeling on every allotment",
    ],
    tracking:
      "Contracted ZAFTYS trips use TMS visibility through terminal and plant gates. TranZfort supports digital matching when network capacity is required.",
    scope: [
      "Nhava Sheva / JNPT ecosystem road haulage",
      "Industrial Maharashtra and Gujarat plant doors",
      "Export and import programs with document-aware dispatch",
    ],
    relatedSlugs: ["mundra-port-exim", "mumbai-kolkata-raipur", "haldia-surat-mumbai"],
  },
  {
    slug: "mundra-port-exim",
    shortName: "Mundra Port EXIM",
    title: "Mundra Port Dedicated Trailer & EXIM",
    h1: "Mundra Port dedicated trailer and EXIM freight.",
    badge: "Gujarat port corridors",
    lead:
      "High-capacity trailer freight, heavy machinery, and port-to-inland evacuation connecting Adani Mundra Port to pan-India factories. Dedicated trailer programs with labeled network surge when required.",
    seoTitle: "Mundra Port EXIM Trailer Freight | ZAFTYS",
    seoDescription:
      "Mundra Port EXIM and dedicated trailer freight to inland factories. Heavy machinery, port evacuation, Own fleet and TranZfort network. Get a quote.",
    footerFeatured: true,
    capacityModel: "own-and-network",
    capacityNote:
      "Dedicated trailer and EXIM programs with owned capacity where available. Pan-India inland legs often use labeled TranZfort network trucks under the ZAFTYS desk.",
    origins: ["Mundra", "Hazira", "Surat"],
    destinations: ["Nagpur", "Chandrapur", "Pune", "Mumbai", "Hyderabad", "Bengaluru", "Chennai"],
    lanes: [
      "Mundra port to inland factory doors",
      "Port evacuation and return empties / export staging",
      "Gujarat port belt into Maharashtra and wider India",
    ],
    transit:
      "Mundra to inland India varies widely by destination. Gujarat and Maharashtra plants may clear in about 1 to 3 days after release; longer south or east legs need corridor-specific ETAs from the desk.",
    dispatch:
      "Port free time, trailer type, and inland gate rules drive allotment. Tell us laden weight, ODC flags, and preferred delivery window up front.",
    cargo: [
      "EXIM freight and port-evacuated industrial cargo",
      "Heavy machinery and project pieces within legal limits",
      "High-capacity trailer loads for factory programs",
      "Return and export staging moves",
    ],
    fleet: [
      "High-capacity multi-axle trailers",
      "Flatbeds for machinery and structural cargo",
      "Container chassis where the booking is box freight",
      "Labeled network trailers for pan-India surge",
    ],
    tracking:
      "ZAFTYS TMS on trips we contract. TranZfort matching when network trailers cover the inland leg. Labels stay Own vs Network.",
    scope: [
      "Adani Mundra Port connected industrial programs",
      "Dedicated trailer capacity for recurring EXIM volume",
      "Inland delivery across Maharashtra, Gujarat corridors, and wider India via network when needed",
    ],
    relatedSlugs: ["jnpt-nhava-sheva-container", "surat-hazira-nagpur-chandrapur", "south-india-hyderabad-bengaluru-chennai"],
  },
  {
    slug: "south-india-hyderabad-bengaluru-chennai",
    shortName: "South Corridors",
    title: "South India Corridors",
    h1: "South corridors to Hyderabad, Bengaluru, and Chennai.",
    badge: "Central / West to South",
    lead:
      "Interstate manufacturing dispatches connecting Central and Western industrial belts to Southern tech and automotive corridors. Owned capacity on feeder legs where we run them; labeled TranZfort network across the wider South program.",
    seoTitle: "Hyderabad Bengaluru Chennai FTL Corridors | ZAFTYS",
    seoDescription:
      "FTL to Hyderabad, Bengaluru, and Chennai from Western and Central India. Manufacturing dispatches with Own fleet and TranZfort network. Quote ZAFTYS.",
    footerFeatured: false,
    capacityModel: "network-heavy",
    capacityNote:
      "South long-haul often uses labeled TranZfort network trucks under the ZAFTYS desk. Western/Central feeder legs use owned fleet where we already run the corridor.",
    origins: ["Mumbai", "Pune", "Nagpur", "Chandrapur", "Surat", "Amravati"],
    destinations: ["Hyderabad", "Bengaluru", "Chennai", "Mangaluru"],
    lanes: [
      "Western / Central India to Hyderabad",
      "Western / Central India to Bengaluru",
      "Western / Central India to Chennai",
      "South connections including Mangaluru where the program requires",
    ],
    transit:
      "North/West to South FTL is typically a multi-day interstate move. Exact bands depend on origin cluster and destination plant gates. Ask the desk for a schedule window before you commit production to a hard delivery date.",
    dispatch:
      "Share origin plant, South destination, body class preference, and weekly volume. We will say Own vs Network before allotment.",
    cargo: [
      "Automotive and manufacturing finished goods",
      "Engineering components and plant inputs",
      "Industrial freight suited to FTL trailers",
      "Contract program volume between clusters",
    ],
    fleet: [
      "Multi-axle trailers and open high-side",
      "32 ft MXL for sealed interstate legs",
      "Network trailers verified before allotment",
      "Own fleet on connecting Western/Central lanes when available",
    ],
    tracking:
      "Contracted trips stay on ZAFTYS TMS. TranZfort supports discovery and network capacity across South corridors. Own vs Network never silently mixed.",
    scope: [
      "Hyderabad, Bengaluru, and Chennai manufacturing and tech-adjacent industrial belts",
      "Feed from Maharashtra and Gujarat industrial origins",
      "Pan-India network cover via TranZfort when Own trucks are not on that exact South leg",
    ],
    relatedSlugs: ["pune-nagpur-chandrapur", "mundra-port-exim", "mumbai-kolkata-raipur"],
  },
  {
    slug: "mumbai-hazira-delhi-ncr",
    shortName: "Mumbai / Hazira ↔ Delhi NCR",
    title: "Mumbai & Hazira ↔ Delhi, Noida & Gurugram (NCR)",
    h1: "Mumbai and Hazira to Delhi, Noida and Gurugram freight corridor.",
    badge: "North–West Corridor · Up & Down",
    lead:
      "Owned-fleet and contract FTL up-and-down corridor connecting Mumbai and Hazira industrial & port belts with Delhi, Noida, and Gurugram (NCR) across NH-48 for steel, engineering, FMCG, and sealed container cargo.",
    seoTitle: "Mumbai & Hazira to Delhi NCR FTL Freight | ZAFTYS",
    seoDescription:
      "Own-truck up/down FTL from Mumbai & Hazira to Delhi, Noida & Gurugram (NCR). Multi-axle, 32ft SXL/MXL containers, and contract logistics.",
    footerFeatured: true,
    capacityModel: "own-first",
    capacityNote:
      "Owned fleet first up and down on Mumbai/Hazira ↔ Delhi/Noida/Gurugram, backed by labeled TranZfort capacity for seasonal peaks.",
    origins: ["Mumbai", "Hazira", "Surat", "Vapi"],
    destinations: ["Delhi", "Noida", "Gurugram", "NCR"],
    lanes: [
      "Mumbai ↔ Delhi / Noida / Gurugram (up & down)",
      "Hazira / Surat ↔ Delhi NCR (up & down)",
      "In-between NH-48 hubs (Vadodara, Ahmedabad, Jaipur)",
    ],
    transit:
      "Typical express FTL transit between Mumbai/Hazira and Delhi NCR is 2.5 to 4 days depending on loading windows, entry timings, and truck class.",
    dispatch:
      "Scheduled up-and-down industrial FTL and 32ft container runs. Indent via WhatsApp or ZAFTYS TMS with origin gate and delivery slot.",
    cargo: [
      "Industrial steel, coils, and machinery",
      "Automotive components and engineering goods",
      "Sealed 32ft container FMCG & palletized cargo",
      "Chemicals and polymer bags",
    ],
    fleet: [
      "32ft SXL / MXL closed containers",
      "Multi-axle open body and flatbed trailers",
      "Owned fleet first + labeled TranZfort overflow",
    ],
    tracking:
      "Contracted Mumbai/Hazira ↔ Delhi NCR trips run on ZAFTYS TMS with live GPS tracking, public links, and digital ePOD.",
    scope: [
      "Two-way Western India to Delhi NCR industrial & distribution freight",
      "GST-compliant contract billing via ZAFTYS Logistics Solutions Pvt Ltd",
      "Own vs Network strictly labeled on every dispatch",
    ],
    relatedSlugs: ["surat-hazira-nagpur-chandrapur", "mundra-port-exim", "jnpt-nhava-sheva-container"],
  },
  {
    slug: "raipur-durg-nagpur-chandrapur",
    shortName: "Raipur / Durg ↔ Nagpur & Mumbai",
    title: "Raipur, Durg & Bhilai ↔ Nagpur, Chandrapur, Pune & Mumbai (Up & Down)",
    h1: "Raipur and Durg to Nagpur, Chandrapur, Pune and Mumbai FTL corridor.",
    badge: "Central India ↔ Western Coast · Own Fleet",
    lead:
      "High-frequency owned-fleet up-and-down FTL linking Chhattisgarh's Raipur, Durg, Bhilai, and coal/mining belts with Nagpur, Hinganghat, Chandrapur, Jalna, Chhatrapati Sambhajinagar (Aurangabad), Pune, Navi Mumbai, JNPT, Wada, and Hazira.",
    seoTitle: "Raipur & Durg to Nagpur, Pune & Mumbai FTL Trucks | ZAFTYS",
    seoDescription:
      "Own-truck up-down FTL & steel/coal trailers from Raipur, Durg & Bhilai to Nagpur, Hinganghat, Chandrapur, Pune, JNPT & Mumbai.",
    footerFeatured: true,
    capacityModel: "own-first",
    capacityNote:
      "Owned fleet first up and down connecting Central India (Raipur/Durg/Bhilai) through Vidarbha (Nagpur/Hinganghat/Chandrapur) to Western Maharashtra & South Gujarat.",
    origins: ["Raipur", "Durg", "Bhilai"],
    destinations: ["Nagpur", "Hinganghat", "Chandrapur", "Jalna", "Pune", "Navi Mumbai", "Mumbai", "Hazira"],
    lanes: [
      "Raipur / Durg / Bhilai ↔ Nagpur, Hinganghat, Wardha & Chandrapur (up & down)",
      "Raipur / Durg ↔ Jalna, Aurangabad, Pune, Navi Mumbai & JNPT",
      "Raipur / Nagpur ↔ Surat, Hazira, Vapi & Silvassa (NH-53 East-West)",
    ],
    transit:
      "Fast 12 to 24-hour turnaround between Raipur/Durg and Nagpur/Chandrapur depending on plant gate and weighbridge queues.",
    dispatch:
      "Daily-style industrial FTL and heavy bulk movements on NH-53. Direct allotment from our Central India operations desk.",
    cargo: [
      "Steel coils, TMT bars, billets, and sponge iron",
      "Cement, clinker, and fly ash",
      "Coal, minerals, and industrial bulk",
      "Plant machinery and fabricated structures",
    ],
    fleet: [
      "10W–18W heavy open body trucks",
      "Multi-axle flatbeds and trailers",
      "Tippers and bulkers for mineral/cement lanes",
      "Company trucks first; labeled network overflow when required",
    ],
    tracking:
      "Live dispatch, weighbridge/gate milestones, and digital ePOD inside ZAFTYS TMS.",
    scope: [
      "Chhattisgarh steel & cement belt to Vidarbha industrial hubs",
      "Short-haul high-frequency contract & dedicated fleet programs",
      "Direct GST billing with zero silent broker substitution",
    ],
    relatedSlugs: ["pune-nagpur-chandrapur", "surat-hazira-nagpur-chandrapur", "mumbai-kolkata-raipur"],
  },
  {
    slug: "bellary-mumbai",
    shortName: "Bellary ↔ Mumbai",
    title: "Bellary (Ballari) ↔ Mumbai & Pune (Up & Down)",
    h1: "Bellary to Mumbai up-and-down heavy freight corridor.",
    badge: "Karnataka ↔ Maharashtra · Own Fleet",
    lead:
      "Owned-fleet up-and-down heavy haulage connecting Bellary (Ballari) and Koppal steel & mineral belts with Mumbai, Navi Mumbai, and Pune: covering all in-between cities (Hubballi, Belagavi, Kolhapur, Satara).",
    seoTitle: "Bellary to Mumbai Up & Down Steel & FTL Freight | ZAFTYS",
    seoDescription:
      "Own-truck up/down FTL between Bellary (Ballari) and Mumbai/Pune. Steel coils, HR/CR plates, billets & multi-axle trailers with ZAFTYS TMS live tracking.",
    footerFeatured: true,
    capacityModel: "own-first",
    capacityNote:
      "Owned fleet first up and down on Bellary (Ballari) ↔ Mumbai/Pune across Karnataka and Maharashtra, backed by labeled TranZfort surge capacity.",
    origins: ["Bellary (Ballari)", "Koppal", "Toranagallu"],
    destinations: ["Mumbai", "Navi Mumbai", "Pune", "Taloja", "Bhiwandi"],
    lanes: [
      "Bellary ↔ Mumbai / Navi Mumbai / Taloja (up & down)",
      "Bellary / Koppal ↔ Pune & Chakan (up & down)",
      "All in-between cities (Hubballi, Belagavi, Kolhapur, Satara)",
    ],
    transit:
      "Typical road transit between Bellary and Mumbai is 1.5 to 2.5 days door-to-door depending on mill loading windows, axle weighment, and ghat traffic.",
    dispatch:
      "Regular steel coil, plate, and industrial FTL runs in both directions. Indent directly with our operations desk on WhatsApp or ZAFTYS TMS.",
    cargo: [
      "HR / CR steel coils and sheets",
      "Steel plates, billets, slabs, and structural steel",
      "Heavy machinery and industrial engineering goods",
      "Return-leg industrial & commercial FTL from Mumbai/Pune",
    ],
    fleet: [
      "40ft flatbed & multi-axle coil trailers",
      "12W–18W heavy open body trucks",
      "32ft MXL closed containers for return-leg industrial cargo",
      "Owned fleet first; labeled TranZfort overflow when required",
    ],
    tracking:
      "Contracted Bellary ↔ Mumbai trips run inside ZAFTYS TMS with live GPS tracking, public tracking links, and digital ePOD.",
    scope: [
      "Karnataka steel belt (Bellary/Koppal) to Mumbai/Taloja/Pune industrial hubs",
      "Weighbridge and axle-compliant coil & heavy-haul discipline",
      "GST-compliant invoicing via ZAFTYS Logistics Solutions Pvt Ltd",
    ],
    relatedSlugs: ["pune-nagpur-chandrapur", "jnpt-nhava-sheva-container", "south-india-hyderabad-bengaluru-chennai"],
  },
] as const;

export const corridors: readonly CorridorDef[] = [
  ...baseCorridors,
  ...wave1Corridors,
  ...wave2Corridors,
];

export type CorridorSlug = string;

export const corridorBySlug: Record<string, CorridorDef> = Object.fromEntries(
  corridors.map((c) => [c.slug, c]),
);

export function getCorridor(slug: string): CorridorDef | undefined {
  return corridorBySlug[slug];
}

export function corridorUrl(slug: string): string {
  return corridorPath(slug);
}

export const corridorsHubCopy = {
  badge: "Central India ↔ Western Coast · 40 Pan-India FTL Corridors",
  h1: "Central India to Western Coast & Pan-India FTL Corridors.",
  lead:
    "Owned-fleet up-and-down FTL trucks, 32ft SXL/MXL containers, 40ft coil trailers, and bulk tippers connecting Maharashtra (Mumbai, Navi Mumbai, JNPT, Wada, Pune, Chhatrapati Sambhajinagar/Aurangabad, Jalna, Nagpur, Hinganghat, Chandrapur), South Gujarat (Hazira, Vapi, Silvassa), and Chhattisgarh (Raipur, Durg & coal belts), backed by 0%-commission TranZfort capacity across all 40 corridors.",
  imageAlt: "ZAFTYS heavy freight trucks on national industrial corridors across India",
  areasEyebrow: "National Footprint & Owned-Fleet States",
  areasH2: "7 owned-fleet states, major hubs & pan-India reach",
  areasLead:
    "Pan-India dispatch operations across 7 core owned-fleet industrial states, major seaports, and all in-between corridor cities, backed by 0% commission TranZfort capacity nationwide.",
  honestyEyebrow: "Own vs Network",
  honestyH2: "How capacity is labeled on every corridor",
  honestyLead:
    "Company trucks on our 7-state owned-fleet network and named up/down routes. Verified TranZfort partners for surge and pan-India routes. Never silently blended.",
  honestyPoints: [
    {
      title: "Owned fleet (7 core states)",
      body: "Own trucks across Maharashtra, Gujarat, Andhra Pradesh, Telangana, Karnataka, MP, and Chhattisgarh: covering Mumbai/Pune ↔ Nagpur/Chandrapur, Hazira/Silvassa/Vapi ↔ Nagpur/Wardha/Chandrapur, Raipur/Durg ↔ Nagpur/Chandrapur, Mumbai/Hazira ↔ Delhi NCR, and East–West to Kolkata/Haldia/Bihar/UP.",
    },
    {
      title: "All-India EXIM port containers",
      body: "Mundra Port ↔ All Over India and JNPT / Nhava Sheva ↔ All Over India container movements (up & down) combining owned feeders with labeled partner trailers.",
    },
    {
      title: "National Tech (TMS + TranZfort)",
      body: "ZAFTYS TMS ($0 Solo · $79/mo Team + NAN-C) and 0%-commission TranZfort serve shippers, fleets, and transport nagars in every state across India.",
    },
  ],
  indexEyebrow: "Named lanes",
  indexH2: "Corridor landing pages",
  indexLead: "Each page covers transit bands, cargo, fleet, tracking, and a direct quote CTA.",
  ctaH2: "Need capacity on one of these corridors?",
  ctaLead: "WhatsApp our central dispatch desk with From, To, cargo, and window. We reply with Own vs Network clearly labeled.",
} as const;

export const corridorQuote = {
  label: "Request corridor quote",
  subject: "Corridor freight quote",
  body: "Hi ZAFTYS,\n\nI'd like a quote on a corridor lane.\n\nCorridor / page:\nFrom:\nTo:\nCargo / vehicle class:\nWeight / trips:\nWindow:\n\n",
};

export function corridorWhatsAppMessage(corridor: CorridorDef): string {
  return `Hi ZAFTYS, I need a quote on ${corridor.title}.\n\nFrom:\nTo:\nCargo:\nVehicle class:\nWindow:\n`;
}

export function corridorBreadcrumbs(corridor: CorridorDef) {
  return [
    { name: "Home", path: "/" },
    { name: "Logistics", path: paths.logistics.hub },
    { name: "Routes & Corridors", path: paths.logistics.corridors },
    { name: corridor.shortName, path: corridorUrl(corridor.slug) },
  ];
}

export const footerCorridorLinks = corridors
  .filter((c) => c.footerFeatured)
  .map((c) => ({ name: c.shortName, path: corridorUrl(c.slug) }));
