# ZAFTYS Website — Microscopic Image, MP4, WebM & GIF Replan

Generated from live `dist/` audit (163 prerendered routes) and disk scan of `public/images/`, `public/media/`, `src/assets/`, `ZAFTYS-TMS`, and `tranzfort-lab`.

---

## 1. Current Media Inventory (321 Files · 46.69 MB)

| Asset Type | Count | Total Size | Notes |
|---|---:|---:|---|
| `.png` | 133 | **21.09 MB** | Huge savings opportunity (banners, OG, duplicate TMS PNGs, report covers) |
| `.jpg` / `.jpeg` | 111 | **20.29 MB** | Dominated by `public/images/blog/` (168 files, **28.12 MB** total) |
| `.webp` | 55 | **3.43 MB** | Already well optimized (`20–64 KB` per TMS screenshot) |
| `.webm` | 10 | **1.94 MB** | Real TMS & use-case demos (`150–398 KB` each) |
| `.mp4` | 4 | **1.05 MB** | 4 TranZfort banner ad loops (`198–327 KB` each) |
| `.svg` | 5 | **11 KB** | Partner marks |
| `.gif` | **0** | **0 KB** | No GIFs used (good — WebM/MP4 is 5×–10× smaller than GIF) |

### Largest Subfolders
- `public/images/blog/`: **168 files · 28.12 MB** (60% of all media!)
- `public/images/tms/`: **33 files · 3.08 MB** (contains duplicate raw PNGs + `_backup-oct31/` folder!)
- `public/images/banners/`: **10 files · 2.32 MB** (heavy PNG/MP4 ad banners)
- `public/images/og/`: **6 files · 2.23 MB** (`378–384 KB` each)
- `public/images/services/`: **18 files · 1.85 MB**
- `public/images/marketing/`: **18 files · 1.60 MB**
- `public/images/reports/`: **3 files · 0.98 MB** (duplicate 420 KB PNG!)
- `public/images/tranzfort/`: **7 files · 0.39 MB**

---

## 2. Microscopic Gaps & Issues Found

### Issue A — Ad Slot Over-Repetition (`426` `<video>` Elements & `342×` `tms-card.jpg`)
- **`/images/banners/tms-card.jpg`** (`115 KB`) is rendered **342 times across 86 pages** (avg **4× per blog/tool/report page**!).
- **Only 4 `.mp4` banner files** exist, yet they render **426 `<video>` tags across `<main>`** on blogs, free tools, and reports:
  - `tranzfort-trucker-wide.mp4` (`227 KB`) → **170× across 86 pages**
  - `tranzfort-supplier-wide.mp4` (`198 KB`) → **86× across 86 pages**
  - `tranzfort-supplier-card.mp4` (`300 KB`) → **85× across 85 pages**
  - `tranzfort-trucker-card.mp4` (`327 KB`) → **85× across 85 pages**
- **Missing relevance:** Those 4 generic TranZfort load-board MP4s play identically on **Global US/EXIM blogs**, **Tax/GST/TDS compliance blogs**, **Market Reports**, and **Free Calculators** where users care about **ZAFTYS TMS**, **`NAN-C` local OCR/3-way audit**, or **EXIM containers** — NOT domestic truck-driver ads!

### Issue B — Zero `ZAFTYS-TMS` / `NAN-C` / `Driver Hiring` Ad Videos in `/blog` & `/reports`
- We already have **10 real product `.webm` clips** in `public/media/` (`tms-dispatch.webm`, `tms-print-studio.webm`, `tms-ops-overview.webm`, `tms-nan-c-approve.webm`, `agent-chat-desktop.webm`, `agent-chat-mobile.webm`, 4 `use-case-*.webm`), yet **none** of them are used inside the banner ad rotation on `/blog/*`, `/free-tools/*`, or `/reports/*`!
- **`public/images/banners/tranzfort-supplier-wide.png` (`487 KB`)** & **`tranzfort-trucker-wide.png` (`463 KB`)** are nearly **0.5 MB each** just as poster images!

### Issue C — Duplicate & Stale Files Wasting **~6–8 MB** in Repo & Deploy
- **`public/images/tms/_backup-oct31/`** (5 old `.webp` files, `485 KB`) — dead backup folder sitting inside `public/`.
- **`public/images/tms/2026/*.png`** (12 raw uncompressed PNGs, **`~2.0 MB`**) — duplicates of the optimized `.webp` files one folder up!
- **Old un-prefixed duplicates** in `public/images/tms/`: `command-center.webp`, `dispatch.webp`, `map.webp`, `network.webp`, `shipments.webp` duplicate `2026-*.webp`.
- **`public/images/reports/global-logistics-market-2027-2036.png` (`420 KB`)** is an exact duplicate of **`global-logistics-market-2027-2036-preview.png` (`420 KB`)**.
- **Duplicate `industry-*.jpg` vs `industry-*.webp`** in `public/images/marketing/` (`~1.0 MB` dead `.jpg` fallbacks).

### Issue D — **25 Heavy Images Over 300 KB** (Hurting Mobile LCP on Blogs & Reports)
- `tranzfort-supplier-wide.png` (`487 KB`), `tranzfort-trucker-wide.png` (`463 KB`)
- `global-logistics-market-2027-2036-preview.png` (`420 KB`)
- `chemical-hazchem-transport-india-hero.jpg` (`398 KB`), `01-trucker-home-find.png` (`397 KB`)
- All 6 `public/images/og/*.png` (`378–384 KB` each = **2.23 MB** — safe to compress to ~80–120 KB JPG/WebP or optimized PNG)
- 9 blog hero JPGs between `302–367 KB` (`broker-vs-forwarder...`, `odc-route-survey...`, `freight-procurement...`, `truck-freight-rates...`, `lorry-receipt...`, `commercial-vehicle...`, `ltl-accessorial...`, `ocean-freight-surcharges...`, `5-hidden-cost-leaks...`, `32-feet-container-truck...`, `online-truck-load-marketplaces...`)

### Issue E — **`/reports` & `/reports/*` Visual Mismatch**
- On `/reports` and both report landing pages, **5 TranZfort/TMS video ads** sit on institutional market research pages designed for executives & investors.
- Report pages should show **clean, institutional chart previews, executive TOC thumbnails, and a subtle `NAN-C` / `ZAFTYS TMS` enterprise CTA** — not consumer trucker banner videos.

### Issue F — **Missing Real Product Visuals for Key New Features**
- **Free Commercial Driver Hiring** (`/network/tranzfort#driver-hiring`): zero real screenshots yet (no Driver Card screen, no `/network/jobs` TMS screen, no applicant list screen).
- **International EXIM TMS** (`/exim-tms`): needs real ocean/air shipment, MBL/HBL, container milestone, or customs-doc visuals instead of domestic road screenshots.
- **Documents & Print Studio** (`/documents`): has `2026-print-studio.webp` (`46 KB`) and `tms-print-studio.webm` (`161 KB`) — should also showcase real generated LR/Bilty, Invoice, and Packing List paper-size previews.
- **Corridors & Industries** (`/logistics/corridors/*`, `/industries/*`): reuse generic `hero-services.webp` across all **24** corridor/service pages instead of category-specific visuals (Ports / Steel Coils / Coal & Iron Ore / Maharashtra Agri & Mandis).

### Issue G — **Heavy `tms-nan-c-approve.webm` (`398 KB`)**
- Right at the upper edge of our `420 KB` cap — can be trimmed/re-encoded to **~180–220 KB** (`-45%`).

### Issue H — **No Real Media Inside `ZAFTYS-TMS` Repo Yet**
- Scanning `ZAFTYS-TMS` found **0 real marketing screenshots** (only test drop files & browser binaries), and `tranzfort-lab` only has app logos/icons — meaning **all new real captures must be recorded/captured directly from running the live local apps**.

---

## 3. Target Visual Mapping (What Should Show Where)

| Page / Section | Currently Showing | What SHOULD Be Shown (Relevant Real Asset) |
|---|---|---|
| **Global / EXIM Blogs (`en_US`, 14 posts)** | Domestic TranZfort trucker MP4s + `tms-card.jpg` | **EXIM TMS & `NAN-C` Cloud/Core banners** (container tracking, CBM/DIM, MBL/HBL, Commercial Invoice OCR) |
| **India Tax / Compliance Blogs (GST, TDS, e-Way, LR)** | Generic TranZfort trucker MP4s | **Print Studio / Billing GST / `NAN-C` 3-Stage OCR** visuals + **LR/Bilty PDF Maker** card |
| **India Fleet / Load / Corridor Blogs** | Repeated `tranzfort-trucker-wide.mp4` 2–3×/page | **1 crisp TranZfort Load Board loop** + **1 Driver Hiring card** + **1 Corridor Quote card** (no repeats on same page!) |
| **`/reports` & `/reports/*`** | 5 `<video>` ad banners (noisy for execs) | Clean **report cover previews (WebP)**, **2–3 sample chart previews** from the PDF, **0 autoplay trucker videos** |
| **`/network/tranzfort#driver-hiring`** | Text/cards only | Real **Driver Card**, **Job Post Form (TMS `/network/jobs`)**, and **Applicant List** screenshots |
| **`/zaftys-tms` & `/nan-c`** | Clean hero + real `.webp` screenshots below | Add short, crisp **muted looping `.webm` demos** below the hero (`tms-dispatch.webm`, `tms-print-studio.webm`, `agent-chat-desktop.webm`, `tms-nan-c-approve.webm`) |
| **`/logistics/corridors/*` (22 pages)** | Same `hero-services.webp` on all 22 | **5 distinct category hero WebPs**: Ports/EXIM · Steel Coils · Coal/Iron Ore · Maharashtra Agri/Mandis · Highway Trunks |
| **`/free-tools/*` (24 tools)** | Same 4 generic ad banners | **Context-matched tool banner**: India tools → `ZAFTYS TMS` / `TranZfort`; Global tools → `EXIM TMS` / `NAN-C` |

---

## 4. Real-Asset Capture Plan (`ZAFTYS-TMS` & `tranzfort-lab`)

### From **`ZAFTYS-TMS`** (Playwright automated capture script, `1440×900` @ 1× → WebP + 6–8s `.webm` @ `15fps`, `VP9`, `<220 KB`):
1. **`tms-driver-hiring-jobs.webp`** — `/network/jobs` posting & applicant screen (real TMS hiring desk)
2. **`tms-exim-ocean-air.webp`** — EXIM Master Console / HBL / container milestones screen
3. **`tms-documents-matrix.webp`** — Print Studio showing LR/Bilty + GST Invoice template preview
4. **`tms-3way-audit.webp`** — Weighbridge / freight audit variance screen (for `NAN-C` & steel/coal blogs)
5. **`tms-tyre-maintenance.webp`** — Fleet Tyre CPK & maintenance screen (for `/zaftys-tms/fleet-management` & `/fleet`)
6. **Re-encode `tms-nan-c-approve.webm`** (`398 KB` → `~180–220 KB`)

### From **`tranzfort-lab`** (Flutter/Android emulator or real device screenshots, cropped cleanly → WebP `360–720px` wide):
7. **`tz-driver-card-signup.webp`** — Free 10-second Driver Card (no truck/RC required)
8. **`tz-driver-jobs-feed.webp`** — Real driver job listings & 1-tap apply screen (`v2.2.0`)
9. **`tz-post-load-offline.webp`** — Supplier post-load flow (`0%` commission, `NAN-C Edge` prompt)
10. **`tz-trucker-bid-screen.webp`** — Trucker lane search & direct bid confirmation

### From **`zaftys` Reports & Corridors** (static asset batch):
11. **Convert all 25 assets `>300 KB` → WebP** (`target ≤120 KB` blog heroes, `≤80 KB` posters, `≤120 KB` report covers)
12. **Generate 5 category hero WebPs** for `/logistics/corridors/*` (Ports, Steel Coils, Coal/Iron Ore, Maharashtra Agri, National Highways)
13. **Delete dead duplicates** (`_backup-oct31/`, `public/images/tms/2026/*.png`, duplicate `global-logistics-market-2027-2036.png`, unused `industry-*.jpg` duplicates) → saves **`~6–8 MB` immediately**!

---

## 5. Safe Rollout Order (Recommended)
1. **Batch M1 (Zero-risk cleanup & context matching):** Remove dead backups/duplicates, compress banners/report PNGs/blog heroes to WebP, and make `SmartAdSlot` context-aware (**Global EXIM / Tax / Reports** stop showing domestic trucker MP4s!).
2. **Batch M2 (Real `ZAFTYS-TMS` captures):** Capture the 5 missing TMS screens (`Driver Hiring`, `EXIM`, `Print Studio`, `3-Way Audit`, `Tyre CPK`) and wire them into `/network/tranzfort`, `/exim-tms`, `/documents`, `/zaftys-tms`, and `/zaftys-tms/fleet-management`.
3. **Batch M3 (Real `tranzfort-lab` captures):** Capture the 4 mobile Driver Hiring / `NAN-C Edge` / Load Board screens and swap into `/network/tranzfort` and walkthrough posts.
4. **Batch M4 (Corridor Category Heroes):** Add 5 distinct WebP heroes for Ports, Steel Coils, Mining, Maharashtra Agri, and National Trunks.
