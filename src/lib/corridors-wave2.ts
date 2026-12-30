/**
 * Wave 2 & Wave 3 Pan-India FTL-First / PTL-Ready Corridor Expansion (18 Belts).
 * Evergreen slugs (no -ftl lock) for future-proof FTL + PTL ranking.
 * Strict SEO lengths: seoTitle <= 60 chars, seoDescription <= 155 chars.
 * Zero em-dashes anywhere. Zero hardcoded freight rates (per D-04).
 */
import type { CorridorDef } from "@/lib/corridors-data";

export const wave2Corridors: readonly CorridorDef[] = [
  // =========================================================================
  // PORTS (4)
  // =========================================================================
  {
    slug: "cochin-tuticorin-port",
    shortName: "Cochin & Tuticorin Port",
    title: "Cochin (Vallarpadam) & Tuticorin Port to South & West India",
    h1: "Cochin and Tuticorin Port EXIM container and FTL freight.",
    badge: "South Coast Ports · EXIM & Bulk",
    category: "ports",
    lead:
      "Full truck load (FTL) container trailers, open trucks, and 32ft distribution runs connecting Cochin (Vallarpadam ICTT) and V.O. Chidambaranar (Tuticorin) ports with Coimbatore, Tiruppur, Bengaluru, Chennai, and Mumbai.",
    seoTitle: "Cochin & Tuticorin Port Freight & Trailers | ZAFTYS",
    seoDescription:
      "EXIM container trailers and FTL trucks from Cochin (Vallarpadam) & Tuticorin ports to Coimbatore, Tiruppur, Bengaluru, Chennai & Mumbai.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified 0% commission TranZfort South India port trailers coordinated from the ZAFTYS TMS dispatch desk with digital LR and gate-out tracking.",
    highways: "NH-544, NH-44, NH-38, and NH-66 coastal feeders",
    loadingPoints: [
      "Cochin Port / Vallarpadam International Container Transshipment Terminal (ICTT)",
      "Willingdon Island CFSs & Kalamassery Industrial Area",
      "V.O. Chidambaranar (Tuticorin) Port Container Terminals & SIPCOT CFSs",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) and 20ft/40ft container trailers. Part-Load (PTL) consolidation is available on scheduled Kochi to Coimbatore and Chennai runs.",
    origins: ["Cochin (Vallarpadam)", "Ernakulam", "Tuticorin (Thoothukudi)"],
    destinations: ["Coimbatore", "Tiruppur", "Bengaluru", "Chennai", "Madurai", "Mumbai"],
    lanes: [
      "Cochin (Vallarpadam) ↔ Coimbatore, Tiruppur & Erode",
      "Tuticorin Port ↔ Madurai, Karur, Salem & Bengaluru",
      "Cochin / Tuticorin ↔ Chennai & Sriperumbudur",
      "Kochi / Tuticorin ↔ Mumbai, Pune & Hyderabad",
    ],
    transit:
      "Cochin to Coimbatore or Tuticorin to Madurai runs in 1 day; lanes to Bengaluru or Chennai take 1.5 to 2.5 days depending on port gate release and ghat traffic.",
    dispatch:
      "Pre-assign 20ft/40ft skeleton trailers, flatbeds, and 32ft SXL/MXL containers against Delivery Order (DO) and free-time cut-off deadlines.",
    cargo: [
      "EXIM 20ft / 40ft containers and textile garment exports",
      "Spices, tea, cashew, marine products, and reefer cargo",
      "Salt, fertilizers, copper, and dry bulk imports",
      "Rubber, timber, and engineering machinery",
    ],
    fleet: [
      "20ft and 40ft container skeleton & flatbed trailers",
      "32ft SXL / MXL closed containers for apparel & FMCG",
      "12W to 16W open body trucks for bulk cargo",
      "Reefer containers with genset support on request",
    ],
    tracking:
      "Digital LR/Bilty, CFS gate-out timestamps, live GPS/FASTag visibility, and detention monitoring inside ZAFTYS TMS.",
    scope: [
      "Port and CFS free-time cut-off tracking",
      "Weighbridge slip and e-Way Bill validation",
      "GST-compliant invoicing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Do you provide 20ft and 40ft container trailers at Vallarpadam ICTT and Tuticorin?",
        a: "Yes. Verified port-authorized skeleton and flatbed trailers are placed daily for import evacuation and export factory stuffing.",
      },
      {
        q: "Can you move textile and garment loads from Tiruppur to Tuticorin or Cochin port?",
        a: "Yes. We run scheduled FTL containers and sealed trailers from Tiruppur, Karur, and Coimbatore to both port gates with cut-off tracking.",
      },
      {
        q: "How do I get a freight quote for Cochin or Tuticorin lanes?",
        a: "Submit your origin CFS, destination, container size or tonnage, and cargo type via the quote form above. Rates are quoted live per dispatch week.",
      },
    ],
    relatedSlugs: ["chennai-ennore-kattupalli-port", "salem-coimbatore-steel-engineering", "south-india-hyderabad-bengaluru-chennai"],
  },
  {
    slug: "new-mangalore-mormugao-port",
    shortName: "New Mangalore & Goa Port",
    title: "New Mangalore & Mormugao (Goa) Port to Karnataka & Maharashtra",
    h1: "New Mangalore and Mormugao (Goa) Port bulk, liquid and FTL freight.",
    badge: "Konkan-Malabar Ports · Bulk & EXIM",
    category: "ports",
    lead:
      "Heavy open trucks, container trailers, and industrial tankers linking New Mangalore Port (NMPT) and Mormugao Port (Vasco, Goa) with Bengaluru, Hubballi, Belagavi, Kolhapur, Pune, and Mumbai.",
    seoTitle: "New Mangalore & Goa Port Freight & Trailers | ZAFTYS",
    seoDescription:
      "FTL trucks, bulk haulage & EXIM trailers from New Mangalore (NMPT) & Mormugao (Goa) ports to Bengaluru, Hubballi, Pune & Mumbai.",
    capacityModel: "own-and-network",
    capacityNote:
      "Owned-fleet support on Maharashtra-Karnataka corridors paired with verified TranZfort coastal port carriers.",
    highways: "NH-66, NH-75, NH-48, and NH-748 ghat corridors",
    loadingPoints: [
      "New Mangalore Port Authority (NMPT) Container & Bulk Berths",
      "Baikampady Industrial Area & Mangalore SEZ",
      "Mormugao Port Authority (Vasco da Gama) & Verna Industrial Estate",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) and bulk tipper/trailer. Scheduled Part-Load (PTL) is available on Mangaluru to Bengaluru and Goa to Pune lanes.",
    origins: ["New Mangalore (NMPT)", "Baikampady", "Mormugao (Goa)", "Verna"],
    destinations: ["Bengaluru", "Hubballi-Dharwad", "Belagavi", "Kolhapur", "Pune", "Mumbai"],
    lanes: [
      "New Mangalore ↔ Bengaluru, Mysuru & Hassan",
      "Mormugao (Goa) ↔ Belagavi, Hubballi & Ballari",
      "Goa / Mangalore ↔ Kolhapur, Pune & Mumbai",
    ],
    transit:
      "Mangalore to Bengaluru or Goa to Kolhapur runs in 1 to 1.5 days; Goa or Mangalore to Pune/Mumbai runs in 1.5 to 2.5 days depending on Western Ghats movement.",
    dispatch:
      "Daily placement of multi-axle open trucks, bulk tippers, container trailers, and industrial tankers with mandatory ghat safety checks.",
    cargo: [
      "Coffee, cashew, granite, and container export cargo",
      "Iron ore pellets, coal, cement, and fertilizers",
      "Pharma, engineering parts, and industrial liquids",
    ],
    fleet: [
      "12W to 18W open body multi-axle trucks",
      "20ft and 40ft container trailers & flatbeds",
      "Bulk tippers & tarpaulin-covered dumpers",
      "MS/SS tankers for industrial liquids",
    ],
    tracking:
      "Digital LR/Bilty, live GPS/FASTag corridor tracking, weighbridge reconciliation, and ePOD confirmation.",
    scope: [
      "Port berth and CFS loading coordination",
      "Weight compliance and ghat route scheduling",
      "GST billing with immutable rate snapshot",
    ],
    faqs: [
      {
        q: "Do you handle Western Ghats heavy cargo from Mangaluru and Goa ports?",
        a: "Yes. Multi-axle trucks and trailers are dispatched with compliant axle weights and verified ghat-experienced drivers.",
      },
      {
        q: "What cargo moves most frequently from New Mangalore and Mormugao?",
        a: "Coffee, cashew, granite, containers, coal, iron ore pellets, fertilizers, and pharma/engineering shipments from Verna and Baikampady.",
      },
      {
        q: "Are live freight rates published on this page?",
        a: "No. Freight rates change weekly with diesel and port demand. Share your lane and tonnage for a current dispatch quote.",
      },
    ],
    relatedSlugs: ["bellary-mumbai", "western-maharashtra-kolhapur-sangli-solapur", "jaigarh-dighi-port-konkan"],
  },
  {
    slug: "jaigarh-dighi-port-konkan",
    shortName: "Jaigarh & Dighi Port",
    title: "Jaigarh & Dighi Port (Konkan) to Pune, Mumbai & Kolhapur",
    h1: "Jaigarh and Dighi Port coastal bulk, steel and industrial freight.",
    badge: "Maharashtra Konkan Ports · Own Fleet",
    category: "ports",
    lead:
      "Asset-backed Full Truck Load (FTL) trailers, bulk tippers, and heavy open trucks serving Jaigarh Port (Ratnagiri) and Dighi Port (Raigad) to Pune, Mumbai, Taloja, Kolhapur, and Western Maharashtra.",
    seoTitle: "Jaigarh & Dighi Port Freight & Bulk Trucks | ZAFTYS",
    seoDescription:
      "FTL trailers, coal/bulk tippers, and steel transport from Jaigarh & Dighi ports (Konkan) to Pune, Mumbai, Taloja & Kolhapur.",
    capacityModel: "own-and-network",
    capacityNote:
      "Core Maharashtra owned fleet supported by verified Konkan-Pune attached trucks for peak vessel discharge waves.",
    highways: "NH-66 (Mumbai-Goa), NH-48, and Tamhini/Amba Ghat links",
    loadingPoints: [
      "JSW Jaigarh Port Bulk, Liquid & Container Berths (Ratnagiri)",
      "Dighi Port (Raigad) Multi-Cargo Terminals",
      "Lote Parshuram, Chiplun & Mahad MIDC Industrial Areas",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL), bulk tippers, and trailers. Part-Load (PTL) is available on scheduled Chiplun/Mahad to Pune and Mumbai runs.",
    origins: ["Jaigarh Port", "Ratnagiri", "Dighi Port", "Mahad", "Chiplun"],
    destinations: ["Pune", "Mumbai", "Taloja", "Kolhapur", "Satara", "Nashik"],
    lanes: [
      "Jaigarh Port ↔ Kolhapur, Satara, Sangli & Pune",
      "Dighi Port ↔ Taloja, Navi Mumbai, Pune & Chakan",
      "Lote Parshuram / Mahad MIDC ↔ Mumbai, Thane & Gujarat",
    ],
    transit:
      "Dighi to Taloja/Pune completes in 8 to 16 hours; Jaigarh to Kolhapur or Pune runs in 1 to 1.5 days depending on ghat permits and monsoon speed limits.",
    dispatch:
      "High-volume vessel discharge surge planning using pre-assigned multi-axle tippers, bulkers, and flatbed trailers with QR gate control.",
    cargo: [
      "Coal, limestone, clinker, and gypsum bulk",
      "Steel coils, billets, and coastal project cargo",
      "Chemicals, petrochemicals, and API raw materials",
    ],
    fleet: [
      "12W to 18W bulk tippers and tarpaulin open trucks",
      "40ft flatbed & coil-cradle trailers",
      "32ft containers and MS/SS chemical tankers",
    ],
    tracking:
      "Port gate-out tracking, live GPS/FASTag status, weighbridge tolerance checks, and zero-login customer links.",
    scope: [
      "Vessel discharge surge fleet mobilization",
      "Weighbridge slip and e-Way Bill verification",
      "GST billing with digital POD reconciliation",
    ],
    faqs: [
      {
        q: "Can ZAFTYS handle bulk vessel discharge waves at Jaigarh or Dighi Port?",
        a: "Yes. We mobilize combined owned and verified attached multi-axle tipper and open-truck fleets matched to port loading rates.",
      },
      {
        q: "Do you serve Mahad and Lote Parshuram MIDC chemical plants?",
        a: "Yes. We dispatch compliant trucks and tankers for chemicals, drums, and raw materials between Mahad, Lote Parshuram, Mumbai, Pune, and Gujarat.",
      },
      {
        q: "Which highways connect Jaigarh and Dighi to Pune and Mumbai?",
        a: "Operations run across NH-66 (Mumbai-Goa), NH-48, and connecting Konkan ghat routes with seasonal monsoon advisories built into dispatch.",
      },
    ],
    relatedSlugs: ["jnpt-nhava-sheva-container", "dolvi-kalamboli-taloja-steel-coils", "western-maharashtra-kolhapur-sangli-solapur"],
  },
  {
    slug: "krishnapatnam-kakinada-port",
    shortName: "Krishnapatnam & Kakinada",
    title: "Krishnapatnam & Kakinada Port to Hyderabad, Bengaluru & Chennai",
    h1: "Krishnapatnam and Kakinada Port bulk, grain and EXIM freight.",
    badge: "Andhra Ports · Bulk & Containers",
    category: "ports",
    lead:
      "Full truck load (FTL) bulk trucks, container trailers, and flatbed fleets connecting Krishnapatnam Port and Kakinada Deep Water Port to Hyderabad, Bengaluru, Chennai, Vijayawada, and Central India.",
    seoTitle: "Krishnapatnam & Kakinada Port Freight | ZAFTYS",
    seoDescription:
      "FTL bulk trucks & EXIM container trailers from Krishnapatnam & Kakinada ports to Hyderabad, Bengaluru, Chennai & Vijayawada.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified TranZfort Andhra-Telangana-Tamil Nadu carriers paired with ZAFTYS TMS dispatch tracking and ePOD billing.",
    highways: "NH-16 (East Coast), NH-65, NH-44, and NH-71",
    loadingPoints: [
      "Krishnapatnam Port Container & Coal/Fertilizer Terminals (Nellore)",
      "Kakinada Deep Water Port & Anchorage Port Yards",
      "Samarlakota, Peddapuram & Naidupeta Industrial Parks",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL), bulk trucks, and container trailers. Part-Load (PTL) is supported on Kakinada/Vijayawada to Hyderabad runs.",
    origins: ["Krishnapatnam Port", "Nellore", "Kakinada Port", "Vijayawada"],
    destinations: ["Hyderabad", "Bengaluru", "Chennai", "Visakhapatnam", "Nagpur", "Pune"],
    lanes: [
      "Krishnapatnam Port ↔ Chennai, Bengaluru & Hyderabad",
      "Kakinada Port ↔ Hyderabad, Vijayawada & Visakhapatnam",
      "Kakinada / Nellore ↔ Nagpur, Pune & Mumbai",
    ],
    transit:
      "Krishnapatnam to Chennai runs same day to 1 day; lanes to Bengaluru or Hyderabad take 1 to 2 days. Kakinada to Hyderabad runs in 1.5 days.",
    dispatch:
      "Daily placement of 12W to 18W open trucks, grain/rice carriers, and 20ft/40ft container trailers.",
    cargo: [
      "Coal, iron ore, granite, and fertilizers",
      "Export rice, maize, edible oil, and agri bulk",
      "20ft / 40ft EXIM containers and project cargo",
    ],
    fleet: [
      "12W to 18W multi-axle open body bulk trucks",
      "20ft and 40ft container trailers & flatbeds",
      "Tarpaulin-secured grain and rice trucks",
    ],
    tracking:
      "Digital LR/Bilty, live GPS/FASTag tracking, weighbridge slip capture, and detention monitoring.",
    scope: [
      "Port gate-out coordination and DO tracking",
      "Moisture-safe tarpaulin and seal checks for grain",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Do you handle rice and grain export haulage into Kakinada Port?",
        a: "Yes. Clean, tarpaulin-protected FTL trucks move rice, maize, and agri commodities from Andhra, Telangana, and Chhattisgarh mills directly to Kakinada.",
      },
      {
        q: "How fast can trailers be placed at Krishnapatnam Port?",
        a: "Verified trailers and bulk trucks are typically placed within 6 to 12 hours of confirmed booking and DO documentation.",
      },
      {
        q: "Do you support live tracking for port-to-plant runs?",
        a: "Yes. Every load receives a zero-login tracking link with GPS/FASTag updates and digital ePOD upload on delivery.",
      },
    ],
    relatedSlugs: ["visakhapatnam-paradip-port", "chennai-ennore-kattupalli-port", "guntur-chilli-spices-agri"],
  },

  // =========================================================================
  // STEEL & HEAVY METALS (4)
  // =========================================================================
  {
    slug: "jamshedpur-bokaro-steel-belt",
    shortName: "Jamshedpur & Bokaro Steel",
    title: "Jamshedpur & Bokaro Steel Belt to West, North & South India",
    h1: "Jamshedpur and Bokaro steel coil, wire rod and auto freight.",
    badge: "Jharkhand Steel Belt · Heavy FTL",
    category: "steel",
    lead:
      "Heavy flatbed trailers, coil cradles, and multi-axle open trucks dispatching HR/CR steel coils, TMT bars, wire rods, and auto components from Jamshedpur (Adityapur) and Bokaro to Delhi NCR, Mumbai, Pune, Kolkata, and Chennai.",
    seoTitle: "Jamshedpur & Bokaro Steel Coil Freight | ZAFTYS",
    seoDescription:
      "Heavy trailers & coil-cradle trucks from Jamshedpur (Adityapur) & Bokaro steel belt to NCR, Pune, Mumbai, Kolkata & Chennai.",
    capacityModel: "own-and-network",
    capacityNote:
      "Combined heavy-trailer network integrated with ZAFTYS TMS rate freeze, coil lashing checks, and weighbridge variance control.",
    highways: "NH-19 (GT Road), NH-18, NH-49, and NH-16",
    loadingPoints: [
      "Jamshedpur / Adityapur Industrial Area Steel & Auto Clusters",
      "Bokaro Steel City Industrial Area & BIADA Zones",
      "Ranchi, Ramgarh & Gamharia Engineering Hubs",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) coil trailers and heavy flatbeds. Part-Load (PTL) is available on scheduled Jamshedpur to Kolkata and Ranchi lanes.",
    origins: ["Jamshedpur", "Adityapur", "Bokaro", "Ranchi"],
    destinations: ["Delhi NCR", "Pune", "Mumbai", "Kolkata", "Chennai", "Raipur", "Nagpur"],
    lanes: [
      "Jamshedpur / Bokaro ↔ Kolkata, Haldia & Paradip Port",
      "Jamshedpur ↔ Delhi NCR, Lucknow, Kanpur & Jaipur",
      "Jamshedpur / Bokaro ↔ Nagpur, Pune, Mumbai & Surat",
    ],
    transit:
      "Jamshedpur to Kolkata runs in 1 day; lanes to Delhi NCR, Raipur, or Nagpur take 2.5 to 3.5 days; Pune/Mumbai runs in 3.5 to 4.5 days.",
    dispatch:
      "Strict steel mill safety compliance including coil saddles, chain lashings, valid fitness/PUC, and weighbridge tolerance verification.",
    cargo: [
      "HR/CR steel coils, plates, sheets, and wire rods",
      "TMT bars, structural angles, channels, and billets",
      "Automotive forgings, castings, and engineering parts",
    ],
    fleet: [
      "40ft coil-cradle & flatbed heavy trailers",
      "14W, 16W, and 18W open body multi-axle trucks",
      "32ft containers for auto-component milk runs",
    ],
    tracking:
      "Mill gate-in/out logs, live GPS/FASTag tracking, digital LR/Bilty, and 3-way weighbridge invoice audit.",
    scope: [
      "Plant safety and lashing inspection readiness",
      "Axle load and GVW compliance preflight",
      "GST billing with digital POD reconciliation",
    ],
    faqs: [
      {
        q: "Are your trailers equipped with steel coil cradles and chain lashings?",
        a: "Yes. Flatbed and coil-cradle trailers assigned to Jamshedpur and Bokaro plants meet standard mill saddle, stopper, and lashing safety norms.",
      },
      {
        q: "Do you serve auto-component suppliers in Adityapur?",
        a: "Yes. We provide both FTL open trucks for raw steel and 32ft closed containers for Adityapur auto suppliers shipping to Pune, NCR, and Chennai OEMs.",
      },
      {
        q: "How is weighbridge variance handled on steel shipments?",
        a: "Origin and destination weighbridge slips are logged inside ZAFTYS TMS with automated ±2% variance checks before billing approval.",
      },
    ],
    relatedSlugs: ["odisha-kalinganagar-angul-rourkela-steel", "mumbai-kolkata-raipur", "raniganj-asansol-coal-industrial"],
  },
  {
    slug: "jalna-tmt-steel-cluster",
    shortName: "Jalna & Aurangabad FTL",
    title: "Jalna TMT Steel & Aurangabad (Chhatrapati Sambhajinagar) MIDC FTL Corridor",
    h1: "Jalna TMT steel and Aurangabad (Chhatrapati Sambhajinagar) FTL truck transport.",
    badge: "Marathwada Steel & Auto · Own Fleet",
    category: "steel",
    lead:
      "Direct Full Truck Load (FTL) open trucks, 32ft containers, and 40ft trailers from Jalna MIDC (TMT & steel rolling hub) and Chhatrapati Sambhajinagar / Aurangabad (Waluj & Shendra MIDC) to Mumbai, Navi Mumbai, JNPT, Wada (Palghar), Pune, Nagpur, Hinganghat, Chandrapur, Vapi, Silvassa, and Hazira.",
    seoTitle: "Jalna & Aurangabad TMT Steel FTL Truck Transport | ZAFTYS",
    seoDescription:
      "FTL open trucks, 32ft containers & 40ft trailers from Jalna MIDC & Aurangabad (Chhatrapati Sambhajinagar) to Mumbai, Pune, Wada & Nagpur.",
    capacityModel: "own-and-network",
    capacityNote:
      "Core Maharashtra owned fleet plus verified 0% commission TranZfort steel carriers for daily mill loading.",
    highways: "Samruddhi Mahamarg (ME-2), NH-52, NH-753A, and NH-65",
    loadingPoints: [
      "Jalna MIDC Phases 1 to 4 Steel Rolling & Induction Furnaces",
      "Chhatrapati Sambhajinagar (Aurangabad) Waluj & Shendra MIDC",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) heavy open trucks and trailers. Part-Load (PTL) is available on select Jalna to Pune and Sambhajinagar runs.",
    origins: ["Jalna MIDC", "Chhatrapati Sambhajinagar", "Waluj MIDC"],
    destinations: ["Pune", "Mumbai", "Nashik", "Nagpur", "Surat", "Indore", "Hyderabad", "Kolhapur"],
    lanes: [
      "Jalna MIDC ↔ Pune, Mumbai, Thane & Nashik",
      "Jalna ↔ Nagpur, Wardha, Amravati & Akola (Samruddhi)",
      "Jalna ↔ Surat, Vapi, Indore & Hyderabad",
    ],
    transit:
      "Jalna to Pune, Nashik, or Nagpur runs in 1 day via Samruddhi Mahamarg; Mumbai, Surat, Indore, or Hyderabad completes in 1 to 1.5 days.",
    dispatch:
      "Fast same-day placement of 12W to 16W open body trucks and 40ft trailers straight to furnace and rolling mill yards.",
    cargo: [
      "TMT steel bars, MS billets, ingots, and rounds",
      "Sponge iron, steel scrap, and ferro alloys",
      "Structural steel, pipes, and wire products",
    ],
    fleet: [
      "12W, 14W, and 16W open body trucks",
      "40ft flatbed trailers for 12m TMT bundles",
      "20ft and 25T tippers for sponge iron & scrap",
    ],
    tracking:
      "Live GPS/FASTag corridor tracking, digital LR/Bilty, mill weighbridge slip upload, and ePOD billing.",
    scope: [
      "Daily furnace and rolling mill indent coverage",
      "Legal GVW axle compliance for highway runs",
      "GST billing and digital POD close-out",
    ],
    faqs: [
      {
        q: "Can you place 40ft flatbed trailers for 12-meter TMT bar bundles from Jalna?",
        a: "Yes. We regularly dispatch 40ft flatbeds and high-capacity 14W/16W open body trucks for bundled TMT bars and MS billets.",
      },
      {
        q: "How fast is Jalna to Nagpur or Mumbai transit?",
        a: "With Samruddhi Mahamarg access, Jalna to Nagpur, Nashik, and Pune typically deliver within 12 to 24 hours of gate-out.",
      },
      {
        q: "Do you also handle sponge iron and scrap inbound to Jalna furnaces?",
        a: "Yes. We run return bulk and tipper loads of sponge iron, pig iron, and scrap from Chandrapur, Raipur, Bellary, and Mumbai into Jalna MIDC.",
      },
    ],
    relatedSlugs: ["marathwada-latur-gondia-grain-rice-agri", "pune-nagpur-chandrapur", "raipur-durg-nagpur-chandrapur"],
  },
  {
    slug: "mandi-gobindgarh-steel-hub",
    shortName: "Mandi Gobindgarh Steel",
    title: "Mandi Gobindgarh & Ludhiana Steel Belt to North & West India",
    h1: "Mandi Gobindgarh and Ludhiana steel, coil and scrap FTL freight.",
    badge: "North India Steel Hub · FTL & Trailers",
    category: "steel",
    lead:
      "Full truck load (FTL) open trucks and flatbed trailers serving Mandi Gobindgarh, Ludhiana, and Rajpura steel rolling mills with inbound scrap/billets and outbound finished steel across North and West India.",
    seoTitle: "Mandi Gobindgarh & Ludhiana Steel Freight | ZAFTYS",
    seoDescription:
      "FTL steel trucks & trailers for Mandi Gobindgarh & Ludhiana: TMT, coils, pipes & inbound scrap to NCR, Jaipur, Gujarat & Mumbai.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified 0% commission North India steel carriers coordinated through ZAFTYS TMS with digital LR and ePOD close-out.",
    highways: "NH-44 (GT Road), NH-5, NH-48, and Western DFC feeders",
    loadingPoints: [
      "Mandi Gobindgarh Steel Rolling Mill & Furnace Zones",
      "Ludhiana Focal Point Phases 1 to 8 & Dhandari Kalan ICD",
      "Rajpura, Khanna & Derabassi Industrial Belts",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) open trucks and trailers. Part-Load (PTL) is available on scheduled Ludhiana to Delhi NCR runs.",
    origins: ["Mandi Gobindgarh", "Ludhiana", "Rajpura", "Khanna"],
    destinations: ["Delhi NCR", "Jaipur", "Ahmedabad", "Mundra", "Mumbai", "Kanpur", "Jammu"],
    lanes: [
      "Mandi Gobindgarh ↔ Delhi NCR, Jaipur, Ghaziabad & Meerut",
      "Mandi Gobindgarh / Ludhiana ↔ Ahmedabad, Gandhidham & Mundra",
      "Ludhiana ↔ Mumbai, Pune, Indore & Kanpur",
    ],
    transit:
      "Mandi Gobindgarh to Delhi NCR completes in 12 to 24 hours; Jaipur or Kanpur in 1.5 to 2 days; Gujarat or Mumbai in 3 to 4 days.",
    dispatch:
      "Inbound scrap/sponge iron backhaul paired with outbound TMT, round bars, pipes, and industrial machinery.",
    cargo: [
      "TMT bars, structural steel, pipes, flats, and coils",
      "Imported/domestic metal scrap, ingots, and billets",
      "Auto parts, cycles, hand tools, and engineering goods",
    ],
    fleet: [
      "12W, 14W, and 16W multi-axle open body trucks",
      "40ft flatbed trailers & 32ft SXL/MXL containers",
      "Scrap-rated high-side open trucks",
    ],
    tracking:
      "Live GPS/FASTag status, digital LR/Bilty, weighbridge variance logging, and ePOD confirmation.",
    scope: [
      "Two-way scrap inbound and steel outbound matching",
      "ICD Dhandari Kalan container coordination",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Do you handle inbound metal scrap from Kandla/Mundra to Mandi Gobindgarh?",
        a: "Yes. We move imported scrap, containers, and bulk raw materials from Mundra, Kandla, and Pipavav directly to Mandi Gobindgarh furnaces.",
      },
      {
        q: "Which truck sizes are most used for Ludhiana Focal Point?",
        a: "32ft SXL/MXL containers for auto parts and engineering goods, plus 12W to 16W open trucks and 40ft flatbeds for steel.",
      },
      {
        q: "How do I book a Mandi Gobindgarh load?",
        a: "Submit your mill location, destination, tonnage, and material type in the quote form for a current week dispatch rate.",
      },
    ],
    relatedSlugs: ["mundra-port-exim", "kandla-pipavav-port", "punjab-karnal-basmati-grain"],
  },
  {
    slug: "salem-coimbatore-steel-engineering",
    shortName: "Salem & Coimbatore",
    title: "Salem Steel & Coimbatore Engineering Belt to South & West India",
    h1: "Salem stainless steel and Coimbatore engineering FTL freight.",
    badge: "Tamil Nadu Industrial Belt · FTL",
    category: "steel",
    lead:
      "Full truck load (FTL) coil trailers, 32ft closed containers, and multi-axle trucks from Salem Steel Plant, Coimbatore, Erode, and Tiruppur to Chennai, Bengaluru, Hyderabad, Pune, and Mumbai.",
    seoTitle: "Salem Steel & Coimbatore Freight Transport | ZAFTYS",
    seoDescription:
      "FTL coil trailers & 32ft containers from Salem steel & Coimbatore engineering hubs to Chennai, Bengaluru, Hyderabad, Pune & Mumbai.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified South-to-West FTL carriers connected via TranZfort and managed with ZAFTYS TMS live tracking and billing.",
    highways: "NH-44, NH-544, NH-48, and NH-79",
    loadingPoints: [
      "Salem Steel Plant & SIPCOT Industrial Zones",
      "Coimbatore SIDCO Kurichi, Malumichampatti & Peelamedu Hubs",
      "Tiruppur & Erode Textile/Dyeing Clusters",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) trailers and 32ft containers. Part-Load (PTL) is available on scheduled Coimbatore to Chennai and Bengaluru runs.",
    origins: ["Salem", "Coimbatore", "Tiruppur", "Erode", "Hosur"],
    destinations: ["Chennai", "Bengaluru", "Hyderabad", "Kochi", "Pune", "Mumbai", "Ahmedabad"],
    lanes: [
      "Salem / Coimbatore ↔ Chennai, Sriperumbudur & Bengaluru",
      "Coimbatore / Hosur ↔ Pune, Mumbai, Nashik & Gujarat",
      "Tiruppur / Erode ↔ Tuticorin & Cochin Ports",
    ],
    transit:
      "Salem/Coimbatore to Bengaluru or Chennai runs in 1 day; lanes to Hyderabad take 1.5 to 2 days; Pune/Mumbai in 2.5 to 3.5 days.",
    dispatch:
      "Dedicated stainless-steel coil lashing, closed-container moisture protection for textiles/pumps, and scheduled OEM milk runs.",
    cargo: [
      "Stainless steel coils, sheets, billets, and castings",
      "Industrial pumps, motors, CNC machines, and auto parts",
      "Cotton yarn, hosiery, garments, and engineering exports",
    ],
    fleet: [
      "40ft coil-cradle & flatbed trailers",
      "32ft SXL / MXL high-cube closed containers",
      "12W to 16W open body trucks",
    ],
    tracking:
      "Zero-login live tracking links, digital LR/Bilty, FASTag visibility, and ePOD billing.",
    scope: [
      "Surface-safe lashing for stainless steel coils",
      "OEM schedule adherence and yard slot booking",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Do you handle stainless steel coil protection from Salem?",
        a: "Yes. Flatbed and coil-cradle trailers use clean wooden saddles, tarpaulins, and belt/chain lashing suited for finished stainless coils.",
      },
      {
        q: "Can you carry pumps, motors, and machinery from Coimbatore to North or West India?",
        a: "Yes. Both 32ft closed containers and tarpaulin open trucks operate daily out of Coimbatore SIDCO hubs to Pune, Mumbai, Ahmedabad, and NCR.",
      },
      {
        q: "Are port connectors available from Tiruppur and Coimbatore?",
        a: "Yes. Sealed 20ft/40ft container trailers run daily to Chennai, Tuticorin, and Cochin (Vallarpadam) ports.",
      },
    ],
    relatedSlugs: ["cochin-tuticorin-port", "chennai-ennore-kattupalli-port", "south-india-hyderabad-bengaluru-chennai"],
  },

  // =========================================================================
  // MINING, COAL & CEMENT (4)
  // =========================================================================
  {
    slug: "singrauli-dhanbad-coal-belt",
    shortName: "Singrauli & Dhanbad Coal",
    title: "Singrauli & Dhanbad Coal Belt to Power, Cement & Steel Plants",
    h1: "Singrauli and Dhanbad coal, fly ash and bulk tipper freight.",
    badge: "Coal & Mineral Belt · Bulk Tippers",
    category: "mining",
    lead:
      "High-volume bulk tippers, Hyva dumpers, and multi-axle open trucks serving Singrauli, Waidhan, Dhanbad, and Jharia coal fields for captive power, cement, aluminum, and steel plants across Central, North, and East India.",
    seoTitle: "Singrauli & Dhanbad Coal Bulk Transport | ZAFTYS",
    seoDescription:
      "Bulk tippers, Hyva dumpers & multi-axle open trucks for Singrauli, Waidhan & Dhanbad coal, fly ash & mineral plant runs.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified heavy tipper and bulk fleets managed through ZAFTYS TMS with pit-to-plant weighbridge reconciliation and GST/e-Way validation.",
    highways: "NH-39, NH-19 (GT Road), NH-30, and NH-18",
    loadingPoints: [
      "Singrauli / Waidhan / Jayant NCL Coal Mines & Sidings",
      "Dhanbad / Jharia BCCL Washeries & Railway Sidings",
      "Renukoot, Sonbhadra & Robertsganj Industrial Belt",
    ],
    ptlNote:
      "Strictly Full Truck Load (FTL) bulk tippers, Hyva dumpers, and multi-axle open trucks suited for mineral and industrial plant contracts.",
    origins: ["Singrauli", "Waidhan", "Dhanbad", "Jharia", "Sonbhadra"],
    destinations: ["Varanasi", "Prayagraj", "Satna", "Rewa", "Kanpur", "Raipur", "Kolkata", "Jamshedpur"],
    lanes: [
      "Singrauli / Waidhan ↔ Satna, Rewa, Varanasi & Prayagraj",
      "Dhanbad / Jharia ↔ Jamshedpur, Bokaro, Kolkata & Haldia",
      "Sonbhadra / Singrauli ↔ Kanpur, Lucknow & Raipur",
    ],
    transit:
      "Short-haul siding runs turn around same day; regional inter-state plant runs complete in 1 to 2 days depending on mine gate queues and weighbridge turnaround.",
    dispatch:
      "High-frequency Hyva/tipper cycles with digital royalty pass, e-Way Bill, and gross/tare/net weighbridge slip reconciliation.",
    cargo: [
      "Thermal coal, washed coal, middlings, and pet coke",
      "Fly ash, bottom ash, slag, and alumina bulk",
      "Crushed stone, sand, and mining consumables",
    ],
    fleet: [
      "12W, 14W, and 16W Hyva tippers & dumpers",
      "18W open body multi-axle bulk trucks",
      "Bulk pneumatic tankers for dry fly ash",
    ],
    tracking:
      "Trip-cycle timestamps, origin/destination weighbridge OCR audit, live GPS/FASTag status, and immutable billing ledgers.",
    scope: [
      "Mine gate and railway siding rake clearance",
      "Automated ±2% moisture/weighbridge variance checks",
      "Contract SLA reporting and GST billing",
    ],
    faqs: [
      {
        q: "Do you handle railway siding coal evacuation at Singrauli and Dhanbad?",
        a: "Yes. We mobilize tipper and open-truck fleets matched to rake unloading timelines to minimize railway demurrage and wharfage.",
      },
      {
        q: "Can you provide bulkers for dry fly ash and cement plants?",
        a: "Yes. Sealed pneumatic bulkers run between thermal power stations in Singrauli/Sonbhadra and cement plants in Satna, Rewa, and UP.",
      },
      {
        q: "How do you control coal weight shortages in transit?",
        a: "Tarpaulin sealing, origin/destination weighbridge slip matching, and automated variance flags in ZAFTYS TMS enforce strict accountability.",
      },
    ],
    relatedSlugs: ["chandrapur-wani-korba-coal-belt", "satna-rewa-cement-belt", "raniganj-asansol-coal-industrial"],
  },
  {
    slug: "raniganj-asansol-coal-industrial",
    shortName: "Raniganj & Asansol",
    title: "Raniganj & Asansol Coal, Steel & Refractory Belt Freight",
    h1: "Raniganj, Asansol and Durgapur coal, steel and bulk freight.",
    badge: "West Bengal Mining & Steel · FTL",
    category: "mining",
    lead:
      "Full truck load (FTL) open trucks, tippers, and heavy trailers serving Raniganj coal fields, Asansol, and Durgapur alloy steel & refractory plants across East, North, and Central India.",
    seoTitle: "Raniganj, Asansol & Durgapur Freight | ZAFTYS",
    seoDescription:
      "FTL bulk tippers, coal trucks & steel trailers from Raniganj, Asansol & Durgapur to Kolkata, Haldia, Patna, NCR & Raipur.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified East India bulk and heavy-trailer network tracked inside ZAFTYS TMS with digital LR and weighbridge control.",
    highways: "NH-19 (GT Road), NH-14, and Durgapur Expressway",
    loadingPoints: [
      "Raniganj & Andal ECL Coal Mines and Sidings",
      "Asansol & Burnpur Steel and Refractory Plants",
      "Durgapur Alloy Steel & Heavy Engineering Zones",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL), bulk tippers, and flatbed trailers. Part-Load (PTL) is available on scheduled Durgapur to Kolkata runs.",
    origins: ["Raniganj", "Asansol", "Durgapur", "Burnpur"],
    destinations: ["Kolkata", "Haldia", "Patna", "Siliguri", "Delhi NCR", "Raipur", "Jamshedpur"],
    lanes: [
      "Raniganj / Durgapur ↔ Kolkata, Haldia Port & Siliguri",
      "Asansol / Burnpur ↔ Patna, Muzaffarpur & Varanasi",
      "Durgapur ↔ Jamshedpur, Bokaro, Raipur & Delhi NCR",
    ],
    transit:
      "Durgapur to Kolkata runs same day to 1 day; Haldia or Patna in 1 to 1.5 days; Delhi NCR or Raipur in 2.5 to 3.5 days.",
    dispatch:
      "Daily placement of tippers, open multi-axle trucks, and 40ft trailers for coal, sponge iron, refractories, and finished steel.",
    cargo: [
      "Coal, coke, sponge iron, and refractory bricks",
      "Alloy steel, TMT bars, structural sections, and wire rods",
      "Cement, fly ash, and heavy engineering machinery",
    ],
    fleet: [
      "12W to 16W bulk tippers and Hyva dumpers",
      "14W to 18W open body multi-axle trucks",
      "40ft flatbed trailers for steel and machinery",
    ],
    tracking:
      "Live GPS/FASTag status, digital LR/Bilty, weighbridge slip validation, and ePOD confirmation.",
    scope: [
      "Colliery and steel plant gate coordination",
      "Weighbridge slip and e-Way Bill verification",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Do you handle both coal and finished steel out of Asansol and Durgapur?",
        a: "Yes. We run tippers and bulk open trucks for coal/coke plus flatbed trailers for alloy steel, TMT, and structural products.",
      },
      {
        q: "Are Haldia Port import-export linkages supported from Durgapur?",
        a: "Yes. Inbound raw materials and outbound export steel move regularly between Haldia Dock Complex and Durgapur/Asansol plants.",
      },
      {
        q: "Do you serve refractory and brick plants in Raniganj?",
        a: "Yes. Palletized and loose refractory loads are shipped on tarpaulin-protected FTL trucks to steel plants across India.",
      },
    ],
    relatedSlugs: ["haldia-surat-mumbai", "jamshedpur-bokaro-steel-belt", "siliguri-guwahati-northeast-corridor"],
  },
  {
    slug: "satna-rewa-cement-belt",
    shortName: "Satna & Rewa Cement",
    title: "Satna, Rewa & Maihar Cement Belt to UP, MP, Bihar & Maharashtra",
    h1: "Satna, Rewa and Maihar cement bag and clinker bulk freight.",
    badge: "MP Cement Cluster · Bulk & Bags",
    category: "mining",
    lead:
      "Full truck load (FTL) open trucks, pneumatic bulkers, and tippers serving India's largest cement cluster across Satna, Rewa, Maihar, and Katni to Uttar Pradesh, Madhya Pradesh, Bihar, and Maharashtra.",
    seoTitle: "Satna, Rewa & Maihar Cement Transport | ZAFTYS",
    seoDescription:
      "FTL cement bag trucks, clinker tippers & pneumatic bulkers from Satna, Rewa, Maihar & Katni to UP, MP, Bihar & Maharashtra.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified cement and clinker carrier network managed in ZAFTYS TMS with bag-count verification, QR yard gate passes, and ePOD.",
    highways: "NH-30, NH-39, NH-135, and NH-44",
    loadingPoints: [
      "Satna & Maihar Cement Plants and Railway Sidings",
      "Rewa & Bella Industrial Cement Units",
      "Katni Limestone Quarries & Lime Kiln Belt",
    ],
    ptlNote:
      "Strictly Full Truck Load (FTL) cement bag trucks, clinker tippers, and pneumatic bulkers aligned with dealer/project orders.",
    origins: ["Satna", "Rewa", "Maihar", "Katni"],
    destinations: ["Prayagraj", "Varanasi", "Lucknow", "Kanpur", "Patna", "Jabalpur", "Bhopal", "Nagpur"],
    lanes: [
      "Satna / Rewa ↔ Prayagraj, Varanasi, Lucknow & Kanpur",
      "Maihar / Katni ↔ Jabalpur, Bhopal, Indore & Nagpur",
      "Satna / Rewa ↔ Patna, Ara & Bihar Dealer Networks",
    ],
    transit:
      "Satna/Rewa to Prayagraj, Varanasi, or Jabalpur completes in 1 day; Lucknow, Kanpur, Bhopal, or Patna in 1.5 to 2 days; Nagpur in 1.5 days.",
    dispatch:
      "Weather-protected double-tarpaulin loading for bagged cement plus pneumatic bulkers for RMC plants and infrastructure projects.",
    cargo: [
      "OPC / PPC bagged cement (50kg HDPE bags) and jumbo bags",
      "Bulk cement, clinker, limestone, and lime powder",
      "Gypsum, fly ash, and slag inbound raw materials",
    ],
    fleet: [
      "12W, 14W, and 16W open body trucks with double tarpaulins",
      "Pneumatic bulk tankers (bulkers) for loose cement",
      "Bulk tippers for clinker and limestone",
    ],
    tracking:
      "Plant gate-in/out logs, live GPS/FASTag tracking, moisture-check photos, and digital bag-count ePOD.",
    scope: [
      "Plant yard queue and slot coordination",
      "Double-tarpaulin monsoon protection checks",
      "Shortage-tracked GST billing and ePOD",
    ],
    faqs: [
      {
        q: "Do you supply pneumatic bulkers for RMC and highway projects from Satna and Rewa?",
        a: "Yes. We provide sealed bulkers for loose cement transport directly to RMC batching plants and infrastructure sites across UP, MP, and Bihar.",
      },
      {
        q: "How do you prevent rain damage on bagged cement loads?",
        a: "All open trucks carry checked double tarpaulins, side ropes, and dry floor inspection logs before leaving the plant gate.",
      },
      {
        q: "Can you cover inbound limestone and fly ash to Katni and Maihar?",
        a: "Yes. Backhaul tippers and bulkers run inbound fly ash from Singrauli/thermal plants and coal/gypsum raw materials.",
      },
    ],
    relatedSlugs: ["singrauli-dhanbad-coal-belt", "lucknow-kanpur-leather-fmcg", "pune-nagpur-chandrapur"],
  },
  {
    slug: "kalaburagi-wadibelt-cement",
    shortName: "Kalaburagi & Wadi Cement",
    title: "Kalaburagi, Sedam & Wadi Cement Belt to Maharashtra & Telangana",
    h1: "Kalaburagi, Sedam and Wadi cement and clinker FTL freight.",
    badge: "Deccan Cement Belt · Own & Network",
    category: "mining",
    lead:
      "Full truck load (FTL) cement trucks, bulkers, and tippers connecting Kalaburagi (Gulbarga), Sedam, Wadi, and Malkhed cement plants to Pune, Solapur, Mumbai, Hyderabad, and Bengaluru.",
    seoTitle: "Kalaburagi, Sedam & Wadi Cement Freight | ZAFTYS",
    seoDescription:
      "FTL cement bag trucks, bulkers & clinker tippers from Kalaburagi, Sedam & Wadi to Pune, Solapur, Mumbai, Hyderabad & Bengaluru.",
    capacityModel: "own-and-network",
    capacityNote:
      "Maharashtra-Karnataka owned fleet coverage backed by verified 0% commission TranZfort cement and bulker carriers.",
    highways: "NH-65, NH-50, NH-44, and NH-150",
    loadingPoints: [
      "Wadi, Malkhed & Sedam Integrated Cement Plant Cluster",
      "Kalaburagi (Gulbarga) & Chittapur Railway Sidings",
      "Tandur Stone & Limestone Industrial Belt",
    ],
    ptlNote:
      "Strictly Full Truck Load (FTL) bagged cement trucks, pneumatic bulkers, and clinker tippers.",
    origins: ["Kalaburagi", "Sedam", "Wadi", "Malkhed", "Tandur"],
    destinations: ["Solapur", "Pune", "Mumbai", "Hyderabad", "Bengaluru", "Kolhapur", "Nashik"],
    lanes: [
      "Kalaburagi / Sedam ↔ Solapur, Pune, Kolhapur & Mumbai",
      "Wadi / Malkhed ↔ Hyderabad, Vijayawada & Telangana",
      "Kalaburagi ↔ Raichur, Ballari, Hubballi & Bengaluru",
    ],
    transit:
      "Sedam/Kalaburagi to Solapur or Hyderabad runs same day to 1 day; Pune in 1 to 1.5 days; Mumbai or Bengaluru in 1.5 to 2 days.",
    dispatch:
      "Dedicated plant-gate dispatch with monsoon-safe double tarpaulins, weighbridge checks, and digital dealer POD capture.",
    cargo: [
      "Bagged OPC / PPC cement and jumbo bags",
      "Bulk cement, clinker, limestone, and gypsum",
      "Tandur stone slabs and construction aggregates",
    ],
    fleet: [
      "12W, 14W, and 16W open body cement trucks",
      "Pneumatic bulkers for loose cement",
      "Multi-axle bulk tippers for clinker",
    ],
    tracking:
      "Zero-login live tracking links, plant gate timestamps, FASTag updates, and digital ePOD reconciliation.",
    scope: [
      "Dealer network and mega-project site deliveries",
      "Inbound coal, gypsum, and fly ash backhauls",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Do you handle daily dispatches from Wadi, Sedam, and Malkhed cement plants?",
        a: "Yes. Verified open trucks and bulkers cover both bagged dealer shipments and bulk RMC deliveries across Maharashtra, Telangana, and Karnataka.",
      },
      {
        q: "What is the typical transit time from Kalaburagi to Pune or Hyderabad?",
        a: "Hyderabad typically receives same-day or next-day delivery; Pune delivers in 1 to 1.5 days via NH-65.",
      },
      {
        q: "Can I get both FTL and bulker capacity on one contract?",
        a: "Yes. ZAFTYS TMS tracks both bagged FTL trucks and pneumatic bulkers under unified rate cards and GST billing.",
      },
    ],
    relatedSlugs: ["western-maharashtra-kolhapur-sangli-solapur", "bellary-mumbai", "south-india-hyderabad-bengaluru-chennai"],
  },

  // =========================================================================
  // AGRI, PHARMA, INDUSTRIAL & NATIONAL TRUNKS (6)
  // =========================================================================
  {
    slug: "baddi-ludhiana-pharma-textiles",
    shortName: "Baddi & Ludhiana",
    title: "Baddi Pharma & Ludhiana Textile Belt to Pan-India Metros",
    h1: "Baddi pharma and Ludhiana textile 32ft container freight.",
    badge: "North Pharma & Textile · Sealed FTL",
    category: "trunks",
    lead:
      "Sealed 32ft SXL/MXL high-cube containers, reefer trucks, and express FTL fleets serving Baddi, Nalagarh, Kala Amb, and Ludhiana for pharma, FMCG, apparel, and auto-parts distribution across India.",
    seoTitle: "Baddi Pharma & Ludhiana Container Freight | ZAFTYS",
    seoDescription:
      "32ft sealed containers & reefer trucks from Baddi pharma & Ludhiana textile hubs to Mumbai, Pune, Bengaluru, Hyderabad & Kolkata.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified Pan-India container fleet with GPS lock tracking, digital LR/Bilty, and ePOD confirmation inside ZAFTYS TMS.",
    highways: "NH-44, NH-105, NH-48, and Western DFC corridors",
    loadingPoints: [
      "Baddi, Barotiwala & Nalagarh (BBN) Pharma & FMCG Estates",
      "Kala Amb & Parwanoo Industrial Areas",
      "Ludhiana Textile, Hosiery & Auto-Parts Clusters",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) 32ft sealed containers. Part-Load (PTL) consolidation is available on scheduled Baddi/Ludhiana to Delhi NCR and Mumbai lanes.",
    origins: ["Baddi", "Nalagarh", "Kala Amb", "Ludhiana", "Chandigarh"],
    destinations: ["Delhi NCR", "Mumbai", "Pune", "Ahmedabad", "Hyderabad", "Bengaluru", "Kolkata"],
    lanes: [
      "Baddi / Nalagarh ↔ Mumbai, Bhiwandi, Pune & Ahmedabad",
      "Baddi ↔ Hyderabad, Bengaluru, Chennai & Kolkata",
      "Ludhiana ↔ Delhi NCR, Jaipur, Surat & Mumbai",
    ],
    transit:
      "Baddi/Ludhiana to Delhi NCR runs in 12 to 24 hours; Ahmedabad/Jaipur in 2 days; Mumbai/Pune/Kolkata in 3 to 4 days; South India in 4.5 to 5.5 days.",
    dispatch:
      "Tamper-evident sealed 32ft containers and validated reefer trucks for high-value pharma, cosmetics, and FMCG dispatches.",
    cargo: [
      "Pharmaceutical formulations, APIs, and healthcare goods",
      "FMCG, personal care, cosmetics, and packaged foods",
      "Textiles, hosiery, garments, woolens, and auto parts",
    ],
    fleet: [
      "32ft SXL / MXL high-cube closed containers",
      "20ft and 24ft closed body trucks",
      "Temperature-controlled reefer containers (2C to 25C)",
    ],
    tracking:
      "Live GPS/FASTag status, door-seal photography, digital LR/Bilty, and ePOD timestamps.",
    scope: [
      "Clean, odor-free pharma container inspection",
      "Strict transit SLA and seal integrity logging",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Are your containers suitable for pharmaceutical shipments from Baddi?",
        a: "Yes. We dispatch clean, dry, odor-free sealed 32ft containers and temperature-controlled reefers with full seal-number logging on the digital LR.",
      },
      {
        q: "Do you support Part-Load (PTL) from Baddi to Mumbai or South India?",
        a: "FTL 32ft containers are our primary mode. Scheduled PTL consolidation is available for Baddi/Chandigarh to Delhi NCR and select West India hubs.",
      },
      {
        q: "How fast can a 32ft container be placed in Baddi or Nalagarh?",
        a: "Verified 32ft SXL/MXL containers are placed daily with advance morning or evening dock-slot confirmation.",
      },
    ],
    relatedSlugs: ["mumbai-hazira-delhi-ncr", "mandi-gobindgarh-steel-hub", "nh44-north-south-trunk"],
  },
  {
    slug: "guntur-chilli-spices-agri",
    shortName: "Guntur Chilli & Agri",
    title: "Guntur Chilli, Spices & Agri Mandi to Pan-India Markets",
    h1: "Guntur chilli, spices, cotton and agri FTL freight.",
    badge: "Andhra Agri Belt · Dry & Reefer",
    category: "agri",
    lead:
      "Clean, weather-proof Full Truck Load (FTL) open trucks, 32ft containers, and cold-chain reefers transporting red chilli, turmeric, cotton, tobacco, and rice from Guntur, Warangal, and Khammam to Mumbai, Delhi NCR, Kolkata, Gujarat, and ports.",
    seoTitle: "Guntur Chilli, Spices & Agri Transport | ZAFTYS",
    seoDescription:
      "FTL trucks & 32ft containers for Guntur chilli, spices, cotton & grain to Mumbai, Delhi NCR, Kolkata, Mundra & Krishnapatnam.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified Pan-India agri and container carriers with clean-floor checks, tarpaulin sealing, and live TMS tracking.",
    highways: "NH-16, NH-65, NH-44, and NH-53",
    loadingPoints: [
      "Guntur Mirchi Yard & Cold Storage Clusters",
      "Warangal & Khammam Cotton/Chilli Mandis",
      "Vijayawada & Tenali Grain/Pulses Markets",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) bags, cotton bales, and containers. Part-Load (PTL) is available on scheduled Guntur to Hyderabad and Chennai runs.",
    origins: ["Guntur", "Warangal", "Khammam", "Vijayawada"],
    destinations: ["Mumbai", "Delhi NCR", "Kolkata", "Ahmedabad", "Mundra", "Chennai", "Bengaluru"],
    lanes: [
      "Guntur / Warangal ↔ Mumbai, Navi Mumbai (APMC), Surat & Mundra",
      "Guntur ↔ Delhi NCR, Jaipur, Unjha & Indore",
      "Guntur / Vijayawada ↔ Chennai, Krishnapatnam & Kolkata",
    ],
    transit:
      "Guntur to Hyderabad or Chennai runs in 1 day; Mumbai/Bengaluru in 1.5 to 2 days; Ahmedabad/Kolkata in 2.5 to 3 days; Delhi NCR in 3 to 4 days.",
    dispatch:
      "Peak-season chilli and cotton harvest fleet mobilization with moisture-safe double tarpaulins and clean container floors.",
    cargo: [
      "Dry red chilli, turmeric, tamarind, and spices",
      "Cotton bales, tobacco, maize, pulses, and rice",
      "Cold-storage agri exports to Krishnapatnam & Chennai ports",
    ],
    fleet: [
      "12W, 14W, and 16W clean open body trucks",
      "32ft SXL / MXL closed containers for export spices",
      "Reefer trucks for cold-storage perishables",
    ],
    tracking:
      "Digital LR/Bilty, live GPS/FASTag status, tarpaulin seal photos, and ePOD confirmation.",
    scope: [
      "Peak harvest mandi yard loading coordination",
      "Dry, odor-free floor and double-tarpaulin inspection",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Do you handle Guntur chilli shipments to Unjha (Gujarat) and Mumbai APMC?",
        a: "Yes. We run peak-season FTL trucks and closed containers directly from Guntur Mirchi Yard and cold storages to Unjha, Ahmedabad, Mumbai, and Delhi.",
      },
      {
        q: "Can export spice containers move directly to Mundra, Chennai, or Krishnapatnam?",
        a: "Yes. Sealed 20ft/40ft containers and 32ft trucks connect Guntur and Warangal directly to major export ports.",
      },
      {
        q: "How do you protect chilli and spices from moisture in transit?",
        a: "Clean wooden floors, dry tarpaulins, side ropes, and sealed closed containers are inspected prior to loading.",
      },
    ],
    relatedSlugs: ["krishnapatnam-kakinada-port", "visakhapatnam-paradip-port", "south-india-hyderabad-bengaluru-chennai"],
  },
  {
    slug: "punjab-karnal-basmati-grain",
    shortName: "Punjab & Karnal Grain",
    title: "Punjab & Karnal Basmati Rice & Grain Belt to Ports & Metros",
    h1: "Punjab and Karnal basmati rice, wheat and grain FTL freight.",
    badge: "North Agri Export Belt · FTL & Ports",
    category: "agri",
    lead:
      "Clean, moisture-proof Full Truck Load (FTL) trucks and container trailers hauling Basmati rice, wheat, maize, and cattle feed from Karnal, Kurukshetra, Taraori, Amritsar, and Tarn Taran to Mundra, Kandla, Mumbai, and pan-India metros.",
    seoTitle: "Punjab & Karnal Basmati Rice Freight | ZAFTYS",
    seoDescription:
      "FTL grain trucks & export containers from Karnal, Taraori & Amritsar basmati rice mills to Mundra, Kandla, NCR, Mumbai & South India.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified North-to-Port agri and container fleets managed in ZAFTYS TMS with mill-to-port weight verification.",
    highways: "NH-44, NH-52, NH-27, and NH-48 port feeders",
    loadingPoints: [
      "Karnal, Taraori & Kurukshetra Basmati Rice Mill Clusters",
      "Amritsar, Tarn Taran & Batala Agri Mandis",
      "Kaithal, Panipat & Sonipat Grain & Textile Zones",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) bagged grain trucks and 20ft/40ft export containers.",
    origins: ["Karnal", "Taraori", "Amritsar", "Kaithal", "Panipat"],
    destinations: ["Mundra Port", "Kandla Port", "Delhi NCR", "Mumbai", "Hyderabad", "Bengaluru", "Kolkata"],
    lanes: [
      "Karnal / Amritsar ↔ Mundra Port, Kandla Port & Pipavav",
      "Karnal / Kaithal ↔ Delhi NCR, Mumbai, Pune & Ahmedabad",
      "Punjab Rice Belt ↔ Hyderabad, Bengaluru, Chennai & Kolkata",
    ],
    transit:
      "Karnal/Amritsar to Mundra or Kandla runs in 2.5 to 3.5 days; Mumbai in 3 to 4 days; South India in 4.5 to 5.5 days.",
    dispatch:
      "Food-grade dry-body inspection, moisture-safe double tarpaulins, and port cut-off scheduling for export Basmati containers.",
    cargo: [
      "Basmati & non-Basmati rice (export & domestic bags)",
      "Wheat, maize, pulses, atta, and cattle feed",
      "Panipat home textiles and handloom bales",
    ],
    fleet: [
      "12W, 14W, and 16W clean tarpaulin open trucks",
      "20ft and 40ft container trailers for port exports",
      "32ft SXL / MXL closed containers for packaged foods",
    ],
    tracking:
      "Live GPS/FASTag tracking, digital LR/Bilty, weighbridge variance logging, and ePOD confirmation.",
    scope: [
      "Mill-to-port export cut-off coordination",
      "Clean, odor-free, rain-proof vehicle checks",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Do you handle Basmati rice export runs from Karnal and Taraori to Mundra/Kandla?",
        a: "Yes. Clean, dry FTL trucks and 20ft/40ft containers haul export rice from Karnal, Taraori, and Amritsar mills directly to Gujarat port CFSs.",
      },
      {
        q: "Can you place 32ft closed containers for packaged food brands?",
        a: "Yes. Dry, clean 32ft containers operate regularly from Karnal, Panipat, and Sonipat to pan-India distribution centers.",
      },
      {
        q: "How are export port cut-offs tracked?",
        a: "Every dispatch carries a live GPS/FASTag link inside ZAFTYS TMS with ETA alerts ahead of vessel gate-in deadlines.",
      },
    ],
    relatedSlugs: ["mundra-port-exim", "kandla-pipavav-port", "mandi-gobindgarh-steel-hub"],
  },
  {
    slug: "lucknow-kanpur-leather-fmcg",
    shortName: "Lucknow & Kanpur",
    title: "Lucknow, Kanpur & Unnao Leather, FMCG & Industrial Freight",
    h1: "Lucknow, Kanpur and Unnao FTL, container and industrial freight.",
    badge: "UP Industrial Heartland · FTL",
    category: "trunks",
    lead:
      "Full truck load (FTL) 32ft containers, open trucks, and flatbeds serving Lucknow, Kanpur, Unnao, and Barabanki for leather exports, FMCG, packaging, edible oil, and engineering goods across India.",
    seoTitle: "Lucknow, Kanpur & Unnao Freight Transport | ZAFTYS",
    seoDescription:
      "FTL 32ft containers & open trucks from Lucknow, Kanpur & Unnao to Delhi NCR, Mumbai, Kolkata, Gujarat & South India.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified Pan-India FTL network coordinated via TranZfort and managed with digital LR, GPS tracking, and ePOD billing.",
    highways: "Agra-Lucknow Expressway, Purvanchal Expressway, NH-19, and NH-27",
    loadingPoints: [
      "Kanpur Panki, Dada Nagar & Jajmau Industrial Areas",
      "Unnao Banthar Leather & Chemical Park",
      "Lucknow Amausi, Nadarganj & Barabanki FMCG Hubs",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) 32ft containers and open trucks. Part-Load (PTL) is available on scheduled Kanpur/Lucknow to Delhi NCR runs.",
    origins: ["Kanpur", "Lucknow", "Unnao", "Barabanki"],
    destinations: ["Delhi NCR", "Mumbai", "JNPT", "Ahmedabad", "Kolkata", "Hyderabad", "Bengaluru"],
    lanes: [
      "Kanpur / Lucknow ↔ Delhi NCR, Noida, Agra & Jaipur",
      "Kanpur / Unnao ↔ Mumbai, JNPT, Mundra & Ahmedabad",
      "Lucknow ↔ Varanasi, Patna, Kolkata & Guwahati",
    ],
    transit:
      "Kanpur/Lucknow to Delhi NCR runs in 12 to 24 hours; Kolkata or Patna in 1.5 to 2.5 days; Mumbai/Gujarat in 2.5 to 3.5 days.",
    dispatch:
      "Daily placement of 32ft sealed containers, 20ft/40ft port trailers, and 12W to 16W open body trucks.",
    cargo: [
      "Finished leather, footwear, saddlery, and export goods",
      "FMCG, pan masala, edible oil, sugar, and packaged foods",
      "Engineering parts, plastics, fertilizers, and packaging",
    ],
    fleet: [
      "32ft SXL / MXL high-cube closed containers",
      "20ft and 24ft closed body trucks",
      "12W to 16W open body heavy trucks",
    ],
    tracking:
      "Digital LR/Bilty, live GPS/FASTag status, seal verification, and ePOD confirmation.",
    scope: [
      "Port-bound export container scheduling to JNPT/Mundra",
      "Expressway transit optimization and ETA visibility",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Do you handle export leather containers from Kanpur and Unnao to JNPT or Mundra?",
        a: "Yes. Sealed containers operate regularly between Kanpur/Unnao ICDs and factory loading points to JNPT, Mundra, and Pipavav ports.",
      },
      {
        q: "Are 32ft high-cube containers available daily in Lucknow and Kanpur?",
        a: "Yes. Both SXL and MXL 32ft containers are placed daily for FMCG, footwear, packaging, and e-commerce distribution.",
      },
      {
        q: "Do you cover eastern UP and Bihar lanes from Lucknow?",
        a: "Yes. Purvanchal Expressway connectivity supports fast FTL runs to Varanasi, Gorakhpur, Patna, and Kolkata.",
      },
    ],
    relatedSlugs: ["satna-rewa-cement-belt", "mumbai-hazira-delhi-ncr", "siliguri-guwahati-northeast-corridor"],
  },
  {
    slug: "siliguri-guwahati-northeast-corridor",
    shortName: "Siliguri & Guwahati (NE)",
    title: "Siliguri & Guwahati (Northeast India) FTL Freight Corridor",
    h1: "Siliguri, Guwahati and Northeast India FTL and container freight.",
    badge: "Northeast Gateway · Long-Haul FTL",
    category: "trunks",
    lead:
      "Long-haul Full Truck Load (FTL) 32ft containers and open body trucks connecting Mumbai, Delhi NCR, Kolkata, Ahmedabad, and South India into Siliguri, Guwahati, and Northeast distribution hubs.",
    seoTitle: "Siliguri & Guwahati Northeast Freight | ZAFTYS",
    seoDescription:
      "Long-haul FTL trucks & 32ft containers to/from Siliguri, Guwahati & Northeast India from Kolkata, Delhi NCR, Mumbai & Ahmedabad.",
    capacityModel: "own-and-network",
    capacityNote:
      "Verified long-haul Northeast carriers with GPS/FASTag checkpoint tracking, border documentation checks, and digital ePOD.",
    highways: "NH-27 (East-West Corridor), NH-12, and NH-31",
    loadingPoints: [
      "Siliguri / Jalpaiguri Gateway Warehouses & ICDs",
      "Guwahati (Amingaon / Changsari / Khanapara) Logistics Parks",
      "Byrnihat, Jorhat & Dibrugarh Industrial Zones",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) 32ft containers and heavy open trucks. Part-Load (PTL) is available on scheduled Kolkata to Siliguri/Guwahati runs.",
    origins: ["Kolkata", "Delhi NCR", "Mumbai", "Ahmedabad", "Guwahati", "Siliguri"],
    destinations: ["Siliguri", "Guwahati", "Shillong", "Jorhat", "Dibrugarh", "Agartala", "Kolkata"],
    lanes: [
      "Kolkata / Durgapur ↔ Siliguri, Guwahati & Upper Assam",
      "Delhi NCR / Kanpur ↔ Siliguri & Guwahati (NH-27)",
      "Mumbai / Ahmedabad / South India ↔ Guwahati & Northeast",
    ],
    transit:
      "Kolkata to Siliguri runs in 1.5 to 2 days; Kolkata to Guwahati in 2.5 to 3.5 days; Delhi NCR to Guwahati in 4.5 to 6 days; Mumbai/Ahmedabad in 6 to 8 days.",
    dispatch:
      "Experienced Northeast-corridor drivers, double-tarpaulin monsoon readiness, and strict e-Way Bill/permit verification before crossing Siliguri.",
    cargo: [
      "FMCG, pharma, cosmetics, and e-commerce distribution",
      "Tea, bamboo products, plywood, and agri outbound loads",
      "Steel, cement, construction equipment, and project cargo",
    ],
    fleet: [
      "32ft SXL / MXL high-cube closed containers",
      "12W, 14W, and 16W open body trucks with double tarpaulins",
      "40ft flatbed trailers for infrastructure/project cargo",
    ],
    tracking:
      "Long-haul GPS/FASTag checkpoint alerts, digital LR/Bilty, monsoon route updates, and ePOD confirmation.",
    scope: [
      "Northeast entry permit and e-Way Bill preflight checks",
      "Two-way tea/plywood backhaul optimization",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Do you handle both inbound FMCG and outbound tea/plywood from Guwahati and Siliguri?",
        a: "Yes. Inbound containers carry FMCG, pharma, and industrial supplies, while return loads carry tea, plywood, and regional agri products.",
      },
      {
        q: "How do you manage monsoon and highway delays on the Siliguri-Guwahati corridor?",
        a: "Vehicles carry verified double tarpaulins, active FASTag/GPS tracking, and proactive dispatch check-ins across NH-27.",
      },
      {
        q: "What truck types work best for long-haul Northeast shipments?",
        a: "Sealed 32ft SXL/MXL containers for FMCG and pharma, and 12W to 16W open trucks with strong tarpaulins for steel and bulk goods.",
      },
    ],
    relatedSlugs: ["raniganj-asansol-coal-industrial", "haldia-surat-mumbai", "lucknow-kanpur-leather-fmcg"],
  },
  {
    slug: "nh44-north-south-trunk",
    shortName: "NH-44 North-South Trunk",
    title: "NH-44 National Trunk: Delhi NCR, Nagpur, Hyderabad & Bengaluru",
    h1: "NH-44 North-South India FTL, container and reefer trunk.",
    badge: "National Spine · Own & Network",
    category: "trunks",
    lead:
      "End-to-end Full Truck Load (FTL) 32ft containers, multi-axle open trucks, and reefers running India's longest highway spine (NH-44): Delhi NCR, Agra, Gwalior, Nagpur, Hyderabad, Bengaluru, and Chennai/Madurai.",
    seoTitle: "NH-44 Delhi, Nagpur, Hyderabad & Bengaluru Freight | ZAFTYS",
    seoDescription:
      "Pan-India NH-44 FTL trucks, 32ft containers & reefers linking Delhi NCR, Nagpur, Hyderabad, Bengaluru & Chennai with live tracking.",
    capacityModel: "own-and-network",
    capacityNote:
      "Central-India owned fleet anchor around Nagpur combined with verified 0% commission TranZfort North-South long-haul carriers.",
    highways: "NH-44 (North-South Corridor) with feeder links to NH-48 & NH-53",
    loadingPoints: [
      "Delhi NCR (Gurugram, Manesar, Noida, Ghaziabad, Sonipat)",
      "Nagpur (Butibori MIDC, Hingna, MIHAN Logistics Park)",
      "Hyderabad (Medchal, Patancheru, Shadnagar) & Bengaluru (Peenya, Hoskote)",
    ],
    ptlNote:
      "Primary dispatch is Full Truck Load (FTL) 32ft containers and multi-axle trucks. Part-Load (PTL) is available on high-frequency hub-to-hub pairs (Nagpur-Hyderabad, Hyderabad-Bengaluru).",
    origins: ["Delhi NCR", "Agra", "Gwalior", "Nagpur", "Hyderabad", "Bengaluru"],
    destinations: ["Bengaluru", "Chennai", "Madurai", "Hyderabad", "Nagpur", "Delhi NCR"],
    lanes: [
      "Delhi NCR ↔ Nagpur, Hyderabad, Bengaluru & Chennai",
      "Nagpur ↔ Hyderabad, Bengaluru & Chennai (Daily)",
      "Hyderabad ↔ Bengaluru, Chennai & Madurai",
    ],
    transit:
      "Delhi NCR to Nagpur runs in 2 days; to Hyderabad in 3 days; to Bengaluru in 4 to 4.5 days. Nagpur to Hyderabad completes in 1 day.",
    dispatch:
      "Predictable relay and direct FTL dispatch with sealed containers, live GPS/FASTag tracking, and proactive exception alerts.",
    cargo: [
      "FMCG, e-commerce, electronics, and white goods",
      "Auto components, engineering goods, and industrial machinery",
      "Pharma, cold-chain perishables, steel, and textiles",
    ],
    fleet: [
      "32ft SXL / MXL high-cube closed containers",
      "12W, 14W, and 16W open body multi-axle trucks",
      "40ft flatbed trailers & reefer containers",
    ],
    tracking:
      "Continuous NH-44 GPS/FASTag visibility, zero-login customer links, digital LR/Bilty, and ePOD confirmation.",
    scope: [
      "Dedicated SLA long-haul trunk contracts",
      "Two-way return-load matching at 0% commission",
      "GST billing with digital POD close-out",
    ],
    faqs: [
      {
        q: "Can you run dedicated weekly FTL schedules on NH-44 between Delhi NCR and Bengaluru?",
        a: "Yes. We manage both ad-hoc spot loads and SLA-backed contract schedules across Delhi NCR, Nagpur, Hyderabad, and Bengaluru.",
      },
      {
        q: "Why is Nagpur important on the NH-44 trunk?",
        a: "Nagpur (Butibori/MIHAN) sits at India's geographic center on NH-44, enabling fast cross-docking, driver relay, and owned-fleet support.",
      },
      {
        q: "Do you handle both 32ft containers and open trucks on NH-44?",
        a: "Yes. 32ft SXL/MXL containers handle FMCG, pharma, and auto parts, while multi-axle open trucks and flatbeds carry steel and heavy cargo.",
      },
    ],
    relatedSlugs: ["mumbai-hazira-delhi-ncr", "south-india-hyderabad-bengaluru-chennai", "pune-nagpur-chandrapur"],
  },
];
