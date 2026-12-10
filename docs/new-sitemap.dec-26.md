# ZAFTYS Canonical Sitemap — Microscopic Spec (`docs/new-sitemap.dec-26.md`)

**Status:** Locked inventory for branch `SEO-content-improvement-dec-26`  
**Canonical host:** `https://zaftys.com` (never `www`, never `http`)  
**Generator:** `node scripts/generate-sitemap.mjs` → `public/sitemap.xml`  
**Verified count (5 Dec 2026 evening):** **94** `<url>` entries (`/free-tools` hub added; tools moved off `/resources/*`)  
**Source locks:** `src/lib/site-paths.ts` · `src/App.tsx` · `public/.htaccess` · `src/lib/nav-config.ts` · `src/lib/page-seo.ts` · `scripts/prerender.mjs`  
**Companions:** [`review-improvement.md`](./review-improvement.md) · [`page-copy-and-ia-blueprint.md`](./page-copy-and-ia-blueprint.md) · [`Geo-SEO.md`](./Geo-SEO.md) · [`todo-dec-26.md`](./todo-dec-26.md) · [`product-visuals-and-positioning-review-dec-26.md`](./product-visuals-and-positioning-review-dec-26.md)

> **Agent rule:** Any new public indexable route MUST be added to **all** of: `site-paths.ts` (if shared) · `App.tsx` · `generate-sitemap.mjs` · `.htaccess` SPA allowlist · `prerender` input (via sitemap) · this doc. Do not invent thin `/cities/*` doorways.

---

## 0. Executive inventory (micro counts)

| Bucket | Count in `sitemap.xml` | Zone | Notes |
| :--- | ---: | :---: | :--- |
| Home | 1 | A | `/` priority `1.0` |
| Logistics hub + 5 HARD-LOCKED leaves | 6 | A | Never 301-retire leaves |
| Corridors hub + 7 leaves | 8 | A | Geo-SEO lock |
| Network hub + 3 leaves | 4 | A | TranZfort money leaf `0.9` |
| Platform TMS hub + 3 leaves | 4 | A | `/zaftys-tms*` |
| SaaS commercial NEW (Dec 26) | 8 | A | `/documents` `/nancy-ai` `/pricing` `/use-cases` + 4 leaves |
| Intelligence hub + 3 leaves | 4 | A | `/intelligence/ai` **not** in sitemap (301 → `/nancy-ai`) |
| Fleet | 1 | A | |
| Industries hub + 8 leaves | 9 | A | Aliases redirect, not listed |
| Company (partner/about/contact/careers) | 4 | A | |
| Resources hub + **8 free tools** | 9 | **B** | AdSense / sponsor eligible |
| Reports hub + 2 report briefs | 3 | B-ish | PDF reader `/read` **excluded** (noindex) |
| Blog hub + **27** posts | 28 | **B** | |
| Legal (privacy/terms/cookies/legal-notice) | 4 | A | Low priority |
| **TOTAL INDEXABLE IN SITEMAP** | **93** | — | Regenerated 5 Dec 2026 |
| Intentionally **excluded** from sitemap | see §7 | — | `/login`, `/reports/*/read`, 404, APIs, redirects |

### Zone legend (monetization + ads)

| Zone | Ads | Examples |
| :---: | :--- | :--- |
| **A** | **100% ad-free** | `/`, `/zaftys-tms*`, `/documents`, `/nancy-ai`, `/pricing`, `/use-cases*`, `/network*`, `/logistics*`, `/industries*`, `/fleet`, company, legal, `/login` |
| **B** | AdSense + Direct B2B sponsor slots OK | `/blog*`, `/resources*`, (reports catalog treated carefully — no competitor TMS ads) |

---

## 1. Information architecture tree (canonical)

```text
https://zaftys.com/
│
├── /                                    Home · Dual-Door Transport OS + Freight Desk
│
├── PLATFORM (header: Platform ▾)
│   ├── /zaftys-tms                      ZAFTYS TMS hub (+ #downloads AgenticSurfacesBand)
│   ├── /zaftys-tms/fleet-management
│   ├── /zaftys-tms/tracking
│   ├── /zaftys-tms/apis
│   ├── /documents                       Print Studio (LR/Bilty/GR)
│   ├── /nancy-ai                        Nancy AI (replaces /intelligence/ai)
│   ├── /pricing                         Free Single-User TMS + Unlimited Local AI · ₹2,999/mo Team (5 seats + Gemini + BYOK) · Custom Enterprise · TranZfort ₹0 (Updated 2026-12-10; ₹25k/yr & #ai-packs retired)
│   ├── /use-cases                       Hub
│   │   ├── /use-cases/sme-transporters
│   │   ├── /use-cases/multi-branch-dispatch
│   │   ├── /use-cases/brokerage-overflow-network
│   │   └── /use-cases/bilty-billing-operations
│   └── /login                           EXCLUDED from sitemap (invitation-only)
│
├── TRANZFORT (header: TranZfort ▾)
│   ├── /network                         Network hub
│   ├── /network/tranzfort               Marketplace leaf (₹0)
│   ├── /network/transporter-network
│   └── /network/truck-capacity
│
├── FREIGHT DESK (header: Freight Desk ▾)
│   ├── /logistics                       Hub
│   ├── /logistics/3pl-transportation          HARD LOCK
│   ├── /logistics/contract-logistics          HARD LOCK
│   ├── /logistics/dedicated-fleet             HARD LOCK
│   ├── /logistics/industrial-freight          HARD LOCK
│   ├── /logistics/container-transportation    HARD LOCK
│   ├── /logistics/corridors             Hub
│   │   ├── /logistics/corridors/surat-hazira-nagpur-chandrapur
│   │   ├── /logistics/corridors/pune-nagpur-chandrapur
│   │   ├── /logistics/corridors/mumbai-kolkata-raipur
│   │   ├── /logistics/corridors/haldia-surat-mumbai
│   │   ├── /logistics/corridors/jnpt-nhava-sheva-container
│   │   ├── /logistics/corridors/mundra-port-exim
│   │   └── /logistics/corridors/south-india-hyderabad-bengaluru-chennai
│   ├── /fleet
│   └── /industries
│       ├── /industries/cement
│       ├── /industries/coal-mining
│       ├── /industries/steel-metals
│       ├── /industries/container-transport
│       ├── /industries/chemicals
│       ├── /industries/manufacturing
│       ├── /industries/fmcg
│       └── /industries/industrial-logistics
│
├── INTELLIGENCE (footer / secondary)
│   ├── /intelligence
│   ├── /intelligence/analytics
│   ├── /intelligence/freight-rates
│   └── /intelligence/market-intelligence
│       └── /intelligence/ai  →  301 /nancy-ai   (NOT in sitemap)
│
├── RESOURCES (header: Resources ▾) · Zone B
│   ├── /resources                       Hub only: Free Tools · Blogs · Market Reports widgets
│   ├── /free-tools                      Free tools directory (all 8 tools)
│   ├── /free-tools/lr-bilty-generator
│   ├── /free-tools/32ft-container-load-calculator
│   ├── /free-tools/axle-load-gvw-calculator
│   ├── /free-tools/diesel-escalation-calculator
│   ├── /free-tools/freight-rate-calculator
│   ├── /free-tools/eway-bill-validity-calculator
│   ├── /free-tools/gta-gst-rcm-calculator
│   ├── /free-tools/trip-profit-calculator
│   │   └── legacy /resources/{tool-slug} → 301 /free-tools/{slug}
│   ├── /blog                            Hub
│   │   └── /blog/{27-slugs}             see §5
│   └── /reports                         Hub
│       ├── /reports/global-logistics-market-2027-2036
│       ├── /reports/digital-freight-matching-market-2027-2036
│       └── /reports/{slug}/read         NOINDEX · SPA · NOT in sitemap
│
└── COMPANY / LEGAL
    ├── /about · /contact · /careers · /partner
    └── /privacy · /terms · /cookies · /legal-notice
```

---

## 2. Header & footer IA (what humans click)

### 2.1 Header (Dec 2026 5-pillar lock — `nav-config.ts`)

| Order | Label | Type | Hub / path | Dropdown leaves |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Platform | dropdown | `/zaftys-tms` | TMS · Documents · Nancy AI · `#downloads` · Use Cases · Fleet Mgmt · Tracking |
| 2 | TranZfort | dropdown | `/network/tranzfort` | TranZfort Network · Network Hub · Partner |
| 3 | Freight Desk | dropdown | `/logistics` | Transportation · Fleet · Industries · Corridors |
| 4 | Pricing | link | `/pricing` | — |
| 5 | Resources | dropdown | `/resources` | Free Tools · Blog · Reports |
| R1 | Login | action | `/login` | — |
| R2 | Book Demo | action | `/contact?intent=demo` | — |

### 2.2 Footer columns (HARD-LOCK leaves preserved)

| Column | Must keep |
| :--- | :--- |
| Logistics | All 5 `/logistics/*` service leaves + `/fleet` |
| Routes & Corridors | Hub + all **7** live corridor leaves (`footerCorridorLinks`) |
| Platform | TMS, Documents, Nancy, Pricing, Use Cases, Tracking, Fleet Mgmt, APIs, Login |
| Network | Hub, TranZfort, Transporter Network, Truck Capacity |
| Intelligence | Analytics, Freight Rates, Market Intelligence, Supply Chain AI → `/nancy-ai` |
| Company | About, Industries, Contact, Careers, Partner |
| Resources | Free Tools hub + key tool deep-links + Blog + Reports |

---

## 3. Microscopic URL table — static / commercial (Zone A + shared)

Legend: **P** = sitemap `<priority>` · **CF** = `<changefreq>` · **Comp** = primary page component

| # | Path | P | CF | Zone | Comp / data | SEO title key (`page-seo` / leaf) | Index |
| ---: | :--- | :---: | :---: | :---: | :--- | :--- | :---: |
| 1 | `/` | 1.0 | weekly | A | `Home.tsx` | `pageSeo.home` | ✅ |
| 2 | `/logistics` | 0.9 | weekly | A | `LogisticsHub` | `pageSeo.logistics` | ✅ |
| 3 | `/logistics/3pl-transportation` | 0.85 | monthly | A | `ThreePlTransportation` | leaf SEO | ✅ HARD |
| 4 | `/logistics/contract-logistics` | 0.85 | monthly | A | `ContractLogistics` | leaf SEO | ✅ HARD |
| 5 | `/logistics/dedicated-fleet` | 0.85 | monthly | A | `DedicatedFleet` | leaf SEO | ✅ HARD |
| 6 | `/logistics/industrial-freight` | 0.85 | monthly | A | `IndustrialFreight` | leaf SEO | ✅ HARD |
| 7 | `/logistics/container-transportation` | 0.85 | monthly | A | `ContainerTransportation` | leaf SEO | ✅ HARD |
| 8 | `/logistics/corridors` | 0.9 | weekly | A | `CorridorsHub` | `pageSeo.corridors` | ✅ |
| 9 | `/logistics/corridors/surat-hazira-nagpur-chandrapur` | 0.85 | monthly | A | `CorridorLeaf` + `corridors-data` | corridor.h1 | ✅ |
| 10 | `/logistics/corridors/pune-nagpur-chandrapur` | 0.85 | monthly | A | same | | ✅ |
| 11 | `/logistics/corridors/mumbai-kolkata-raipur` | 0.85 | monthly | A | same | | ✅ |
| 12 | `/logistics/corridors/haldia-surat-mumbai` | 0.85 | monthly | A | same | | ✅ |
| 13 | `/logistics/corridors/jnpt-nhava-sheva-container` | 0.85 | monthly | A | same | | ✅ |
| 14 | `/logistics/corridors/mundra-port-exim` | 0.85 | monthly | A | same | | ✅ |
| 15 | `/logistics/corridors/south-india-hyderabad-bengaluru-chennai` | 0.85 | monthly | A | same | | ✅ |
| 16 | `/network` | 0.9 | weekly | A | `NetworkHub` | `pageSeo.networkHub` | ✅ |
| 17 | `/network/tranzfort` | 0.9 | weekly | A | `Network.tsx` | `pageSeo.network` | ✅ |
| 18 | `/network/transporter-network` | 0.8 | monthly | A | `TransporterNetworkPage` | | ✅ |
| 19 | `/network/truck-capacity` | 0.8 | monthly | A | `TruckCapacityPage` | | ✅ |
| 20 | `/zaftys-tms` | 0.9 | weekly | A | `Technology.tsx` | `pageSeo.technology` | ✅ |
| 21 | `/zaftys-tms/fleet-management` | 0.8 | monthly | A | `FleetManagementPage` | | ✅ |
| 22 | `/zaftys-tms/tracking` | 0.8 | monthly | A | `TrackingVisibilityPage` | | ✅ |
| 23 | `/zaftys-tms/apis` | 0.8 | monthly | A | `LogisticsApisPage` | | ✅ |
| 24 | `/documents` | 0.9 | weekly | A | `Documents.tsx` | `pageSeo.documents` | ✅ NEW |
| 25 | `/nancy-ai` | 0.9 | weekly | A | `NancyAI.tsx` | `pageSeo.nancyAi` | ✅ NEW |
| 26 | `/pricing` | 0.95 | weekly | A | `Pricing.tsx` | `pageSeo.pricing` | ✅ NEW |
| 27 | `/use-cases` | 0.85 | monthly | A | `UseCases.tsx` | `pageSeo.useCases` | ✅ NEW |
| 28 | `/use-cases/sme-transporters` | 0.8 | monthly | A | `UseCases.tsx` slug | | ✅ NEW |
| 29 | `/use-cases/multi-branch-dispatch` | 0.8 | monthly | A | same | | ✅ NEW |
| 30 | `/use-cases/brokerage-overflow-network` | 0.8 | monthly | A | same | | ✅ NEW |
| 31 | `/use-cases/bilty-billing-operations` | 0.8 | monthly | A | same | | ✅ NEW |
| 32 | `/intelligence` | 0.8 | weekly | A | `IntelligenceHub` | `pageSeo.intelligenceHub` | ✅ |
| 33 | `/intelligence/analytics` | 0.75 | monthly | A | `AnalyticsPage` | | ✅ |
| 34 | `/intelligence/freight-rates` | 0.75 | monthly | A | `FreightRatesPage` | | ✅ |
| 35 | `/intelligence/market-intelligence` | 0.75 | monthly | A | `MarketIntelligencePage` | | ✅ |
| 36 | `/fleet` | 0.8 | monthly | A | `Fleet.tsx` | `pageSeo.fleet` | ✅ |
| 37 | `/industries` | 0.8 | weekly | A | `Industries.tsx` | `pageSeo.industries` | ✅ |
| 38 | `/industries/cement` | 0.7 | monthly | A | `IndustryDetail` | industries-data | ✅ |
| 39 | `/industries/coal-mining` | 0.7 | monthly | A | same | | ✅ |
| 40 | `/industries/steel-metals` | 0.7 | monthly | A | same | | ✅ |
| 41 | `/industries/container-transport` | 0.7 | monthly | A | same | | ✅ |
| 42 | `/industries/chemicals` | 0.7 | monthly | A | same | | ✅ |
| 43 | `/industries/manufacturing` | 0.7 | monthly | A | same | | ✅ |
| 44 | `/industries/fmcg` | 0.7 | monthly | A | same | | ✅ |
| 45 | `/industries/industrial-logistics` | 0.7 | monthly | A | same | | ✅ |
| 46 | `/partner` | 0.8 | monthly | A | `Partner.tsx` | `pageSeo.partner` | ✅ |
| 47 | `/about` | 0.7 | monthly | A | `About.tsx` | `pageSeo.about` | ✅ |
| 48 | `/contact` | 0.8 | monthly | A | `Contact.tsx` | `pageSeo.contact` | ✅ |
| 49 | `/careers` | 0.5 | monthly | A | `Careers.tsx` | `pageSeo.careers` | ✅ |
| 50 | `/resources` | 0.85 | weekly | **B** | `Resources.tsx` | `pageSeo.resources` | ✅ |
| 51 | `/resources/lr-bilty-generator` | 0.9 | weekly | **B** | `LrBiltyGenerator` | tool SEO | ✅ |
| 52 | `/resources/32ft-container-load-calculator` | 0.85 | weekly | **B** | `Container32ftCalculator` | | ✅ |
| 53 | `/resources/axle-load-gvw-calculator` | 0.85 | weekly | **B** | `AxleLoadGvwCalculator` | | ✅ |
| 54 | `/resources/diesel-escalation-calculator` | 0.85 | weekly | **B** | `DieselEscalationCalculator` | | ✅ |
| 55 | `/resources/freight-rate-calculator` | 0.85 | weekly | **B** | `FreightRateCalculator` | | ✅ |
| 56 | `/resources/eway-bill-validity-calculator` | 0.85 | weekly | **B** | `EwayBillValidityCalculator` | | ✅ |
| 57 | `/resources/gta-gst-rcm-calculator` | 0.85 | weekly | **B** | `GtaGstRcmCalculator` | | ✅ |
| 58 | `/resources/trip-profit-calculator` | 0.85 | weekly | **B** | `TripProfitCalculator` | | ✅ |
| 59 | `/reports` | 0.8 | weekly | B | `MarketReports` | `pageSeo.reports` | ✅ |
| 60 | `/blog` | 0.8 | weekly | **B** | `Blog.tsx` | `pageSeo.blog` | ✅ |
| 61 | `/privacy` | 0.3 | yearly | A | `Privacy.tsx` | `pageSeo.privacy` | ✅ |
| 62 | `/terms` | 0.3 | yearly | A | `Terms.tsx` | `pageSeo.terms` | ✅ |
| 63 | `/cookies` | 0.3 | yearly | A | `Cookies.tsx` | `pageSeo.cookies` | ✅ |
| 64 | `/legal-notice` | 0.3 | yearly | A | `LegalNotice.tsx` | `pageSeo.legalNotice` | ✅ |

Static commercial subtotal in sitemap: **64** (rows 1–64) before blog posts + report leaves.

---

## 4. Hash anchors & query intents (not separate sitemap URLs)

| URL fragment / query | Page | Purpose |
| :--- | :--- | :--- |
| `/zaftys-tms#downloads` | TMS | `AgenticSurfacesBand` Cloud / Desktop / Mobile |
| `/zaftys-tms#tms` `#tracking` `#fleet` `#apis` | TMS | Module deep-links from `technology-hub-copy` |
| `/pricing#ai-packs` | Pricing | Nancy credit packs S/M/L |
| `/network/tranzfort#explore-app` | TranZfort | App screens carousel |
| `/network/tranzfort#how-it-works` | TranZfort | Flow steps |
| `/network/tranzfort#compare` | TranZfort | Broker vs TranZfort |
| `/contact?intent=demo` | Contact | Demo qualification form |
| `/contact?intent=demo&topic=nancy-ai` | Contact | Nancy demo |
| `/contact?intent=demo&surface=desktop` | Contact | Desktop installer request |
| UTM params | any | Captured by `captureUtmFromLocation` — never create duplicate indexables |

**Rule:** Fragments and query variants must **canonicalize** to the clean path. Never list `#` URLs in `sitemap.xml`.

---

## 5. Blog inventory (27 posts · Zone B · priority `0.7`)

Source: `src/lib/blog-data.ts` · Path pattern: `/blog/{slug}` · `lastmod` = `updatedAt` ?? `publishedAt`

| # | Slug | Cluster / role (short) |
| ---: | :--- | :--- |
| 1 | `freight-procurement-strategy-india-marketplace-managed-transport-dedicated-fleet` | Procurement / TCOS |
| 2 | `transporter-indent-management-otif-india-placement-sla-guide` | Indent / OTIF |
| 3 | `commercial-vehicle-verification-india-bogus-trucks-fraud-prevention` | Gate / fraud |
| 4 | `32-feet-container-truck-dimensions-payload-sxl-mxl-guide` | **P0 CTR** container |
| 5 | `gst-on-gta-rcm-forward-charge-consignment-note-rules-guide` | **P0 CTR** GTA GST |
| 6 | `online-truck-load-marketplaces-india-freight-apps-guide` | Marketplace / TranZfort |
| 7 | `ftl-vs-ptl-freight-services-india-cost-break-even-guide` | FTL vs PTL |
| 8 | `transit-damage-shortage-cargo-insurance-india-carrier-liability-guide` | Claims |
| 9 | `rail-rakes-vs-road-ftl-india-dedicated-freight-corridor` | Rail vs road |
| 10 | `odc-cargo-india-morth-hydraulic-trailer-route-survey-permits` | **P0 CTR** ODC |
| 11 | `chemical-hazchem-transportation-india-peso-trem-tanker-safety` | Hazchem |
| 12 | `truck-freight-rates-india-cost-rate-benchmarking-guide` | **P0 CTR** rates |
| 13 | `tms-for-heavy-haul` | TMS beyond GPS |
| 14 | `steel-coil-transport-basics` | **P0 CTR** coil |
| 15 | `cement-plant-loading-windows` | Cement ops |
| 16 | `planning-industrial-shipments` | Planning SOP |
| 17 | `reduce-empty-return-trips` | Empty km / TranZfort |
| 18 | `tms-evaluation-guide-indian-manufacturers` | TMS buyer guide |
| 19 | `india-axle-load-gvw-limits-heavy-freight` | **P0 CTR** axle/GVW |
| 20 | `spot-market-vs-dedicated-fleet-india` | Spot vs dedicated |
| 21 | `plant-detention-tat-yard-gate-india` | Detention / TAT |
| 22 | `epod-fastag-eway-bill-billing-india` | ePOD / e-Way |
| 23 | `container-trucking-logistics-india` | Container market |
| 24 | `industrial-tms-control-stack-india` | Gate→weigh→LR→ePOD |
| 25 | `5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide` | **P0 CTR** cost leaks |
| 26 | `diesel-surcharge-freight-contract-india` | **P0 CTR** diesel clause |
| 27 | `fastag-mlff-gnss-tolling-india-freight` | **P0 CTR** tolling |

**Blog hub:** `/blog` (row 60) + 27 posts = **28** blog-related sitemap URLs.

**Interlink hard requirement:** Every post must expose the 5-Hub band (`/zaftys-tms`, `/documents`, `/network/tranzfort`, `/nancy-ai`, `/pricing`) + relevant tools + corridors (see `blog-audit-and-interlink-map.md`).

---

## 6. Reports inventory

| Path | In sitemap? | Index | Notes |
| :--- | :---: | :---: | :--- |
| `/reports` | ✅ `0.8` | index | Catalog |
| `/reports/global-logistics-market-2027-2036` | ✅ `0.7` | index | HTML brief |
| `/reports/digital-freight-matching-market-2027-2036` | ✅ `0.7` | index | HTML brief |
| `/reports/{slug}/read` | ❌ | **noindex** | PDF reader SPA; `.htaccess` sets `E=NOINDEX:1` |
| Legacy `…/global-logistics-market-2026-2033` | ❌ | 301 → 2027-2036 | App + `.htaccess` |
| Legacy `/resources/reports…` | ❌ | 301 → `/reports…` | |

---

## 7. Explicitly NOT in `sitemap.xml`

| Path / pattern | Why excluded | Behavior |
| :--- | :--- | :--- |
| `/login` | Invitation-only auth mirror | Routable, indexable meta exists but **omit from sitemap** |
| `/reports/*/read` | Gated reader UX | noindex |
| `/intelligence/ai` | Deprecated | **301** → `/nancy-ai` |
| `/platform` `/technology` `/technology/*` | Legacy TMS paths | **301** → `/zaftys-tms*` |
| `/services` | Legacy logistics | **301** → `/logistics` |
| `/tranzfort-network` | Legacy network | **301** → `/network/tranzfort` |
| `/industries/mining` | Alias | **301** → `/industries/coal-mining` |
| `/industries/retail` `/industries/retail-distribution` | Alias | **301** → `/industries/fmcg` |
| `/resources/{unknown-slug}` | Old blog-under-resources | Client redirect → `/blog/{slug}` or `/blog` |
| `/*` 404 | `NotFound` | noindex |
| `/api/*` | PHP backends | rewrite passthrough; never sitemap |
| `/config/*` | Forbidden | `[F]` |
| Raw PDF under `/files/market-reports/` or `/reports/*.pdf` | Direct hotlink blocked | `[F]` |
| Trailing-slash duplicates | Hygiene | **301** strip trailing `/` |
| `http://` `http://www.` `https://www.` | Canonical host | **301** → `https://zaftys.com{URI}` |
| External: `app.zaftys.com` | Product app | Separate product domain — link out, do not sitemap |
| External: `tranzfort.com` / Play Store | Marketplace | Link out, do not sitemap |
| Planned corridors (not live) | Phase 4 | see §9 — **do not invent URLs in sitemap until shipped** |

---

## 8. Redirect & rewrite matrix (micro)

### 8.1 Host / protocol (`.htaccess`)

```
http://zaftys.com/*          → 301 https://zaftys.com/*
http://www.zaftys.com/*      → 301 https://zaftys.com/*
https://www.zaftys.com/*     → 301 https://zaftys.com/*
…/path/                      → 301 …/path   (trailing slash strip)
```

### 8.2 Product / IA redirects

| From | To | Layer |
| :--- | :--- | :--- |
| `/platform` | `/zaftys-tms` | `.htaccess` + `App.tsx` |
| `/technology` | `/zaftys-tms` | both |
| `/technology/zaftys-tms` | `/zaftys-tms` | App |
| `/technology/fleet-management` | `/zaftys-tms/fleet-management` | App |
| `/technology/tracking` | `/zaftys-tms/tracking` | App |
| `/technology/apis` | `/zaftys-tms/apis` | App |
| `/services` | `/logistics` | both |
| `/tranzfort-network` | `/network/tranzfort` | both |
| `/intelligence/ai` | `/nancy-ai` | both |
| `/industries/mining` | `/industries/coal-mining` | both |
| `/industries/retail` | `/industries/fmcg` | both |
| `/industries/retail-distribution` | `/industries/fmcg` | both |
| `/resources/reports` | `/reports` | both |
| `/resources/reports/:slug` | `/reports/:slug` | both |
| `/resources/reports/:slug/read` | `/reports/:slug/read` | both |
| `/reports/global-logistics-market-2026-2033` | `/reports/global-logistics-market-2027-2036` | both |
| `…/2026-2033/read` | `…/2027-2036/read` | both |

### 8.3 SPA allowlist (must match `App.tsx`)

`.htaccess` ends unmatched pretty URLs into `index.html` for:

`about|fleet|careers|partner|contact|privacy|terms|cookies|legal-notice|login|pricing|documents|nancy-ai` · `use-cases(/…)?` · `logistics(/…(/…)?)?` · `network(/…)?` · `intelligence(/…)?` · `zaftys-tms(/…)?` · `blog(/…)?` · `industries(/…)?` · `resources(/…)?` · `reports` / `reports/:slug` / `reports/:slug/read`

---

## 9. Planned / not-yet-live URLs (Phase 4+ — do NOT add to sitemap until shipped)

| Planned path | Spec source | Gate |
| :--- | :--- | :--- |
| `/logistics/corridors/raipur-pune-steel` | `todo-dec-26.md` Phase 4 | Geo-SEO ops depth required |
| `/logistics/corridors/jamshedpur-pune-steel` | same | same |
| `/logistics/corridors/bellary-pune-hyderabad-steel` | same | same |
| New `/blog/*` vehicle-size matrix posts | Cluster 5 | Publish then generator picks slug from `blog-data.ts` |
| New TMS comparison blog posts | Cluster 3 | same |
| `/cities/*` | **FORBIDDEN** | Thin doorway ban (`Geo-SEO.md`) |

When shipping a new corridor/page: update `corridors-data.ts` (or page) → `generate-sitemap.mjs` static list if needed → regenerate → prerender → this doc §3/§9.

---

## 10. Generator mechanics (how the 93 is built)

`scripts/generate-sitemap.mjs`:

1. **Static array** — commercial + legal + tool + corridor + use-case URLs (priorities hardcoded).  
2. **Industries** — scrape `slug:` from `industries-data.ts` before `INDUSTRY_SLUG_ALIASES`.  
3. **Blogs** — scrape `slug` + `publishedAt`/`updatedAt` from `blog-data.ts`.  
4. **Reports** — scrape `report({…})` blocks from `market-reports-data.ts`.  
5. Write `public/sitemap.xml` with `xmlns=http://www.sitemaps.org/schemas/sitemap/0.9`.  
6. `lastmod` for static = **build date**; for blog/report = content dates.

**Prerender:** `scripts/prerender.mjs` consumes sitemap locs (Playwright) — every sitemap URL should prerender cleanly with self-canonical `https://zaftys.com{path}`.

**Robots:** `public/robots.txt` should `Sitemap: https://zaftys.com/sitemap.xml` (verify on deploy).

---

## 11. Priority policy (micro)

| Priority | Use for |
| :---: | :--- |
| `1.0` | Home only |
| `0.95` | `/pricing` (commercial conversion) |
| `0.9` | Core money hubs: TMS, TranZfort, Documents, Nancy, corridors hub, logistics hub, network hub, LR tool |
| `0.85` | Service leaves, corridor leaves, use-cases hub, resources hub, other tools |
| `0.8` | Secondary hubs / company conversion / blog+reports hubs |
| `0.75` | Intelligence leaves |
| `0.7` | Industry leaves, blog posts, report briefs |
| `0.5` | Careers |
| `0.3` | Legal |

---

## 12. External domains (linked, never sitemapped here)

| URL | Role |
| :--- | :--- |
| `https://app.zaftys.com` | ZAFTYS TMS product login / workspace |
| `https://www.tranzfort.com` | TranZfort marketing / features / legal |
| `https://play.google.com/store/apps/details?id=com.tranzfort.app` | Android marketplace app |
| Social: LinkedIn / Facebook / Instagram / YouTube / X | Brand |

---

## 13. Full flat list (93 locs — copy/paste audit)

```
https://zaftys.com/
https://zaftys.com/logistics
https://zaftys.com/logistics/3pl-transportation
https://zaftys.com/logistics/contract-logistics
https://zaftys.com/logistics/dedicated-fleet
https://zaftys.com/logistics/industrial-freight
https://zaftys.com/logistics/container-transportation
https://zaftys.com/logistics/corridors
https://zaftys.com/logistics/corridors/surat-hazira-nagpur-chandrapur
https://zaftys.com/logistics/corridors/pune-nagpur-chandrapur
https://zaftys.com/logistics/corridors/mumbai-kolkata-raipur
https://zaftys.com/logistics/corridors/haldia-surat-mumbai
https://zaftys.com/logistics/corridors/jnpt-nhava-sheva-container
https://zaftys.com/logistics/corridors/mundra-port-exim
https://zaftys.com/logistics/corridors/south-india-hyderabad-bengaluru-chennai
https://zaftys.com/network
https://zaftys.com/network/tranzfort
https://zaftys.com/network/transporter-network
https://zaftys.com/network/truck-capacity
https://zaftys.com/zaftys-tms
https://zaftys.com/zaftys-tms/fleet-management
https://zaftys.com/zaftys-tms/tracking
https://zaftys.com/zaftys-tms/apis
https://zaftys.com/documents
https://zaftys.com/nancy-ai
https://zaftys.com/pricing
https://zaftys.com/use-cases
https://zaftys.com/use-cases/sme-transporters
https://zaftys.com/use-cases/multi-branch-dispatch
https://zaftys.com/use-cases/brokerage-overflow-network
https://zaftys.com/use-cases/bilty-billing-operations
https://zaftys.com/intelligence
https://zaftys.com/intelligence/analytics
https://zaftys.com/intelligence/freight-rates
https://zaftys.com/intelligence/market-intelligence
https://zaftys.com/fleet
https://zaftys.com/industries
https://zaftys.com/industries/cement
https://zaftys.com/industries/coal-mining
https://zaftys.com/industries/steel-metals
https://zaftys.com/industries/container-transport
https://zaftys.com/industries/chemicals
https://zaftys.com/industries/manufacturing
https://zaftys.com/industries/fmcg
https://zaftys.com/industries/industrial-logistics
https://zaftys.com/partner
https://zaftys.com/about
https://zaftys.com/contact
https://zaftys.com/careers
https://zaftys.com/resources
https://zaftys.com/resources/lr-bilty-generator
https://zaftys.com/resources/32ft-container-load-calculator
https://zaftys.com/resources/axle-load-gvw-calculator
https://zaftys.com/resources/diesel-escalation-calculator
https://zaftys.com/resources/freight-rate-calculator
https://zaftys.com/resources/eway-bill-validity-calculator
https://zaftys.com/resources/gta-gst-rcm-calculator
https://zaftys.com/resources/trip-profit-calculator
https://zaftys.com/reports
https://zaftys.com/blog
https://zaftys.com/privacy
https://zaftys.com/terms
https://zaftys.com/cookies
https://zaftys.com/legal-notice
https://zaftys.com/blog/freight-procurement-strategy-india-marketplace-managed-transport-dedicated-fleet
https://zaftys.com/blog/transporter-indent-management-otif-india-placement-sla-guide
https://zaftys.com/blog/commercial-vehicle-verification-india-bogus-trucks-fraud-prevention
https://zaftys.com/blog/32-feet-container-truck-dimensions-payload-sxl-mxl-guide
https://zaftys.com/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide
https://zaftys.com/blog/online-truck-load-marketplaces-india-freight-apps-guide
https://zaftys.com/blog/ftl-vs-ptl-freight-services-india-cost-break-even-guide
https://zaftys.com/blog/transit-damage-shortage-cargo-insurance-india-carrier-liability-guide
https://zaftys.com/blog/rail-rakes-vs-road-ftl-india-dedicated-freight-corridor
https://zaftys.com/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits
https://zaftys.com/blog/chemical-hazchem-transportation-india-peso-trem-tanker-safety
https://zaftys.com/blog/truck-freight-rates-india-cost-rate-benchmarking-guide
https://zaftys.com/blog/tms-for-heavy-haul
https://zaftys.com/blog/steel-coil-transport-basics
https://zaftys.com/blog/cement-plant-loading-windows
https://zaftys.com/blog/planning-industrial-shipments
https://zaftys.com/blog/reduce-empty-return-trips
https://zaftys.com/blog/tms-evaluation-guide-indian-manufacturers
https://zaftys.com/blog/india-axle-load-gvw-limits-heavy-freight
https://zaftys.com/blog/spot-market-vs-dedicated-fleet-india
https://zaftys.com/blog/plant-detention-tat-yard-gate-india
https://zaftys.com/blog/epod-fastag-eway-bill-billing-india
https://zaftys.com/blog/container-trucking-logistics-india
https://zaftys.com/blog/industrial-tms-control-stack-india
https://zaftys.com/blog/5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide
https://zaftys.com/blog/diesel-surcharge-freight-contract-india
https://zaftys.com/blog/fastag-mlff-gnss-tolling-india-freight
https://zaftys.com/reports/global-logistics-market-2027-2036
https://zaftys.com/reports/digital-freight-matching-market-2027-2036
```

**Count check:** 64 static/commercial/legal/tools + 27 blogs + 2 report leaves = **93**.

---

## 14. Sync checklist (every sitemap change)

- [ ] Update `src/lib/site-paths.ts` if path is shared  
- [ ] Add `Route` in `src/App.tsx`  
- [ ] Add SPA rewrite in `public/.htaccess` if new top-level segment  
- [ ] Add to `scripts/generate-sitemap.mjs` (or ensure scraper finds slug)  
- [ ] Run `node scripts/generate-sitemap.mjs` → confirm count  
- [ ] Ensure prerender includes new loc  
- [ ] Update this doc (§0 counts, §3 table, §13 flat list)  
- [ ] Log in `docs/agent-log.dec-26.md`  
- [ ] After production deploy: GSC → Sitemaps → resubmit `https://zaftys.com/sitemap.xml`

---

## 15. Supersession note

This Dec 2026 microscopic sitemap **supersedes** route inventory in older docs (`docs/marketing-website-sitemap-new.md` July 2026, parts of `docs/rewamp-sitemap.md`) for **live + branch canonical paths**. Keep Geo-SEO / logistics HARD LOCKS from those docs; do not resurrect `/services` or `/technology` as indexable primaries.

---

*Generated against branch `SEO-content-improvement-dec-26` · `public/sitemap.xml` = 93 URLs · 5 Dec 2026.*
