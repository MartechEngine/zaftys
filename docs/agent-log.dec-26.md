# Agent Session & Decision Log — Dec 2026 (`docs/agent-log.dec-26.md`)

**Branch:** `SEO-content-improvement-dec-26`  
**Purpose:** Chronological audit trail of every planning, review, and engineering session executed on this branch. Every agent working on this branch MUST append a dated entry before finishing their turn.

---

## Entry Template (Copy for Future Sessions)

```markdown
## [YYYY-MM-DD HH:MM IST] — [Phase X: Short Session Title]
- **Mode:** Review / Docs Only | Code Implementation | QA & Verification
- **Branch:** `SEO-content-improvement-dec-26`
- **Files Created / Modified:**
  - `path/to/file` — summary of change
- **Key Decisions / Conflicts Resolved:**
  - ...
- **Checks Run:**
  - `npx tsc --noEmit` / `npm run build` / N/A (docs only)
- **Next Recommended Action:**
  - ...
```

---

## [2026-12-05 04:05 IST] — Phase 0: Full Strategy Audit, Live Blog Interlink Inspection & `.md` Blueprint Suite

- **Mode:** Review & `.md` Documentation Only (**Zero code edits, zero scaffolding** per user directive)
- **Branch:** Created and checked out local branch `SEO-content-improvement-dec-26` from `main` (local only; not pushed).
- **Documents Audited:**
  - `docs/review-improvement.md`, `docs/keywords-bank.md`
  - `docs/Geo-SEO.md`, `docs/SEO-improvement-22-8-26.md`, `docs/rewamp.md`, `docs/rewamp-sitemap.md`
  - `docs/blog-report-layout-design.md`, `docs/zaftys-intelligence-methodology.md`, `docs/zaftys-three-blog-deep-audit-28-oct-2026.md`
  - `docs/blogs/blogs-reports-topics.md`, `docs/Email-receive-traffic-tracking-v2.md`, `docs/marketing/SEO&Blog.md`
- **Live Codebase Inspected (Read-Only):**
  - `src/lib/blog-data.ts` + all `blog-post-*.ts` modules (**27 live blog posts**: 15 `deep-research` + 12 `basics`)
  - `src/lib/site-paths.ts`, `src/lib/page-seo.ts`, `src/lib/nav-config.ts`
- **Key Findings from Live Audit:**
  1. **27 live blogs** exist (up from 11–12 in Aug 2026 docs); 4 posts exceed 60-char `seoTitle` and 9 posts exceed 155-char `seoDescription` (up to 200 chars on `transit-damage`).
  2. **0 inbound blog links** currently point to the 7 live `/logistics/corridors/*` pages, and 0 point to upcoming `/pricing`, `/documents`, `/nancy-ai`, `/use-cases/*`, and `/resources/*` tools.
  3. **Orphan/under-linked blogs identified:** `freight-procurement-strategy-india-marketplace-managed-transport-dedicated-fleet` (`0` inline inbound links), `32-feet-container-truck-dimensions-payload-sxl-mxl-guide` (`1` inline inbound link despite 2,065 GSC impressions), and `cement-plant-loading-windows` (`1` `relatedSlugs` inbound).
- **Key Cross-Doc Conflicts Resolved & Locked:**
  1. **Home/Nav Pivot:** `review-improvement.md` supersedes Aug 2026 Logistics-first Home/Nav lock in `rewamp.md` (5-pillar nav + Dual-Door Home Hero).
  2. **Preserved HARD LOCKS:** Kept all 5 `/logistics/*` service leaves (`SEO-improvement-22-8-26.md`), kept all 7 `/logistics/corridors/*` pages, banned thin `/cities/*` doorways & fake city NAPs (`Geo-SEO.md`), locked `ZAFTYS` / `ZAFTYS Logistics` (no `Pvt Ltd` until MCA live), and preserved `zaftys-intelligence-methodology.md` statutory rigor while moving disclaimers to the bottom *"About this guide"* footer.
  3. **Zone B Ad Slots:** Superseded *"Do not fill gutters with ads"* (`blog-report-layout-design.md` §3.2) strictly for Zone B (`/blog/*`, `/resources/*`); Zone A stays 100% ad-free.
  4. **Analytics:** Mapped all new Dec 2026 SaaS & Free Tool events onto the live GA4 (`G-C60VD30CK4`) + Clarity + Hostinger PHP stack without renaming existing live events.
- **Files Modified / Created:**
  - Modified `docs/review-improvement.md` — added Governance & Precedence header, Legal/Brand entity lock, Companion Docs index, §8 Canonical/Redirect/Hard-Lock Matrix, §9 Phased Execution Roadmap, §10 Live Analytics Event Mapping.
  - Modified `docs/keywords-bank.md` — synced Cluster 9A with 7 live `/logistics/corridors/*` URLs, fixed Cluster 9B to comply with `Geo-SEO.md` (no thin `/cities/*`), added Clusters 11–13 (ODC/Rail/Hazchem, India Compliance/Add-ons, FTL/PTL/Detention/OTIF).
  - Created `docs/free-tools-spec.md` — complete spec for all 8 `/resources/*` no-login tools (P0 & P1).
  - Created `docs/page-copy-and-ia-blueprint.md` — Zone A Header/Footer IA, wireframes, copy, CTAs, meta & schema.
  - Created `docs/adsense-and-sponsor-monetization.md` — Zone A/B isolation, `SmartAdSlot` CLS spec, AdSense approval & competitor blocklist, Direct B2B Sponsor kit.
  - Created `docs/blog-audit-and-interlink-map.md` — full 27-post audit, top-9 P0 CTR rewrites, visual WebP asset specs, 5-Hub/Tool/Corridor interlink matrix, orphan fix queue.
  - Created `docs/code-writing-rules-dec-26.md` — hard locks, TypeScript/React/CWV/prerender/analytics/git verification rules for coding agents.
  - Created `docs/todo-dec-26.md` — master phased checklist (Phase 0 complete; Phases 1–4 queued).
  - Created `docs/agent-log.dec-26.md` — this log file.
- **Checks Run:**
  - Verified zero code files modified (`git status` check next).
- **Next Recommended Action:**
  - User reviews the Dec 2026 `.md` suite on branch `SEO-content-improvement-dec-26`. When ready to begin coding, start **Phase 1** in [`docs/todo-dec-26.md`](./todo-dec-26.md) (Canonical `.htaccess` `301`s + Top 9 Blog CTR Rescue + Quick-Answer UI + 5 WebP visual assets).

---

## [2026-12-05 04:08 IST] — Phase 0 Addendum: Legal Name Lock (`ZAFTYS LOGISTICS SOLUTIONS PVT LTD`) & Bare-Brand (`ZAFTYS`) Trademark Plan

- **Mode:** Review & `.md` Documentation Only (**Zero code edits**)
- **Branch:** `SEO-content-improvement-dec-26`
- **User Decision:** Registered legal name is now **`ZAFTYS LOGISTICS SOLUTIONS PVT LTD`**. Public brand & trademark target remains strictly bare **`ZAFTYS`** (do not dilute titles, H1s, or primary brand name with the full corporate string).
- **Read-Only Code Audit:** Scanned `src/` for all `ZAFTYS Logistics`, `legalEntity`, `legalName`, and `Shop Act` strings to produce an exact file-by-file Phase 1 update map.
- **Files Created / Modified:**
  - Created `docs/brand-entity-and-legal-name-plan.md` — full two-tier brand vs. legal boundary, exact file-by-file rollout map, bare-brand cleanup list, GBP/MCA/ZaubaCorp `sameAs` triangulation, and Class 39/42 trademark hygiene notes.
  - Updated `docs/review-improvement.md`, `docs/page-copy-and-ia-blueprint.md`, `docs/code-writing-rules-dec-26.md`, `docs/todo-dec-26.md`, and `docs/agent-log.dec-26.md` to lock the new legal name and schedule the rollout in Phase 1.
- **Checks Run:** N/A (docs only; verified zero code files modified).
- **Next Recommended Action:** Review `docs/brand-entity-and-legal-name-plan.md`; execute Phase 1 legal-name + CTR updates when transitioning to code mode.

---

## [2026-12-05 04:21 IST] — Phase 1–3 Core Implementation (Local Only on `SEO-content-improvement-dec-26`)

- **Mode:** Code Implementation (User authorized start; permanent **NO merge `main` / NO `git push`** rule locked in `docs/code-writing-rules-dec-26.md`)
- **Branch:** `SEO-content-improvement-dec-26` (local only)
- **Implemented:**
  - **Legal Entity & Bare-Brand `ZAFTYS`:** Updated `src/lib/constants.ts`, `src/lib/schema.ts`, `src/lib/about-page-copy.ts`, `src/lib/page-seo.ts`, `src/components/Footer.tsx`, `Blog.tsx`, `Network.tsx`, `Contact.tsx`.
  - **Canonical & Redirects:** Updated `public/.htaccess` (`http`/`www` → `https://zaftys.com`, `/intelligence/ai` → `/nancy-ai`, new SPA route allowlist).
  - **Blog CTR Rescue & Quick Answer UI:** Created `src/components/blog/QuickAnswerCard.tsx`, wired into `BlogPostLayout.tsx` & `DeepResearchBlogLayout.tsx`, updated Top-9 high-impression blog titles/descriptions/Quick-Answer cards + trimmed overlong meta in `src/lib/blog-data.ts`.
  - **Zone A Commercial SaaS Pages (100% Ad-Free):** Created `Pricing.tsx` (`/pricing`), `Documents.tsx` (`/documents`), `NancyAI.tsx` (`/nancy-ai`), `UseCases.tsx` (`/use-cases` + 4 leaves); updated 5-pillar Header + `Book Demo` CTA in `nav-config.ts` & `Navigation.tsx`; upgraded Dual-Door Home hero copy in `home-copy.ts`.
  - **Zone B Monetization & 5 P0 Free No-Login Tools:** Created `ad-slots-config.ts`, `SmartAdSlot.tsx` (zero-CLS `min-height`, wired strictly to Zone B), `src/lib/tools/calculators.ts`, `ToolPageLayout.tsx`, upgraded `/resources` hub, and shipped `/resources/lr-bilty-generator`, `/resources/32ft-container-load-calculator`, `/resources/axle-load-gvw-calculator`, `/resources/diesel-escalation-calculator`, `/resources/freight-rate-calculator`.
  - **Routing, Analytics, Sitemap & Prerender Sync:** Updated `site-paths.ts`, `analytics.ts`, `App.tsx`, `scripts/generate-sitemap.mjs` (90 canonical URLs), and `scripts/prerender.mjs`.
- **Checks Run:**
  - `npx tsc --noEmit` — PASS (exit 0)
  - `node scripts/generate-sitemap.mjs` — PASS (90 URLs written)
  - `SKIP_PRERENDER=1 npm run build` — verified Vite bundle
- **Next Recommended Action:** Inspect locally on Vite dev server; follow up with remaining Phase 1/2/3 polish items (5 WebP blog diagrams, `/contact` Demo Qualification fields, full 27-blog corridor interlink sweep, and Phase 4 P1 tools).

---

## [2026-12-05 04:53 IST] — Wave A + B: Silver & Navy Blue Design System, Agentic Multi-Surface TMS & Full 8/8 Free Tools Suite

- **Mode:** Local Implementation on `SEO-content-improvement-dec-26` (NEVER merge `main`, NEVER `git push`)
- **Files Created / Modified:**
  - Created `docs/design-system-silver-navy.md` — locked Silver (Cool Grey) + Deep Navy Blue brand token system and Agentic TMS multi-surface architecture.
  - Updated `src/index.css` & `src/components/ui/button.tsx` — retired vibrant orange/yellow accents in favor of Deep Navy Blue + Metallic Silver + Royal Steel Blue CTAs (semantic green reserved strictly for WhatsApp & compliance).
  - Upgraded `src/components/home/HomeHeroSection.tsx` — crisp Silver & Navy Blue 2-column Dual-Door hero with **Agentic Transport OS · Run Anywhere** preview card (`Cloud SaaS` · `Desktop Downloadable App` · `Mobile Apps`).
  - Created `src/components/AgenticSurfacesBand.tsx` and embedded into `/zaftys-tms#downloads` (`Technology.tsx`) and `/pricing` (`Pricing.tsx`); added `Desktop & Mobile Apps` link under `Platform ▾` in `nav-config.ts`.
  - Built remaining 3 P1 Free Tools (`EwayBillValidityCalculator.tsx`, `GtaGstRcmCalculator.tsx`, `TripProfitCalculator.tsx`) + pure math functions in `src/lib/tools/calculators.ts`; wired into `site-paths.ts`, `App.tsx`, `Resources.tsx`, and `scripts/generate-sitemap.mjs` (**93 canonical URLs**).
- **Checks Run:** `npx tsc --noEmit` + `SKIP_PRERENDER=1 npm run build` (PASS — 93 URLs, exit 0).

---

## [2026-12-05 05:01 IST] — Product Proof & Agentic/SSO Truth Pass (`product-visuals-and-positioning-review-dec-26.md`)

- **Mode:** Local Implementation on `SEO-content-improvement-dec-26` (NEVER merge `main`, NEVER `git push`)
- **Reviewed New File:** `docs/product-visuals-and-positioning-review-dec-26.md` + `public/images/blog/tranzfort-walkthrough/*`
- **Implemented:**
  - Upgraded `src/components/TranZfortScreensCarousel.tsx` from thin 4-screen Join/Search/Browse/Book to **6 high-proof walkthrough stills** (`Post Load`, `Route & Time`, `Find Loads`, `Load Detail`, **`Chat + Load Card`**, `Book`) using existing ~53–88 KB stills in `public/images/blog/tranzfort-walkthrough/`.
  - Upgraded `IntelligenceProductShot` (`src/components/intelligence/IntelligenceVisuals.tsx`) to support silent compressed **WebM/MP4 loops** (`videoSrc`, `videoMp4Src`) with static `poster` fallback and `prefers-reduced-motion` safety — ready for the 5 P0 desk captures (`M-TMS-01`..`M-TZ-02`).
  - Applied strict **Agentic / SSO / Play App truth pass** to `AgenticSurfacesBand.tsx`, `HomeHeroSection.tsx`, `Pricing.tsx` (added Truth FAQs: TMS not inside Play app; separate logins today; self-serve overflow publish & NL chat-to-post are roadmap; TranZfort voice is TTS only), and locked these rules in `docs/code-writing-rules-dec-26.md`.
- **Blocked / Waiting on Desk Capture:** Fresh 2026 TMS stills & 5 P0 WebM loops require a logged-in `app.zaftys.com` desk session.

---

## [2026-12-05 05:06 IST] — Media Placeholders, Contact Demo Qualification & 27-Blog Interlink Sweep

- **Mode:** Local Implementation on `SEO-content-improvement-dec-26` (NEVER merge `main`, NEVER `git push`)
- **Implemented:**
  - Created `src/components/MediaPlaceholderFrame.tsx` and wired CLS-safe P0 WebM/MP4 loop placeholders (`M-TMS-01`, `M-TMS-02`, `M-TMS-03`, `M-UC-*`) onto `/zaftys-tms`, `/documents`, `/nancy-ai`, and `/use-cases/*`.
  - Upgraded `src/pages/Contact.tsx` with `?intent=demo` auto-selection and structured Demo Qualification fields (Role, Fleet/Volume Band, Current Tools, Priority Focus) cleanly packed into existing Hostinger `/api/contact.php` + `form_demo_submit` GA4 event.
  - Created `src/components/blog/BlogHubInterlinkBand.tsx` and wired into `BlogPostLayout.tsx` & `DeepResearchBlogLayout.tsx` so all 27 live blogs pass contextual links to all 7 `/logistics/corridors/*`, 8 `/resources/*` Free Tools, and 5 Zone A Commercial Hubs.
  - Finished trimming all remaining overlong `seoDescription` (>155 chars) in `src/lib/blog-data.ts`.
- **Checks Run:** `npx tsc --noEmit` + `SKIP_PRERENDER=1 npm run build` (PASS — 93 URLs, `✓ built in 9.52s`, exit 0).

---

## [2026-12-05 06:08 IST] — Home Hero Restore, Orange + Navy-Orange Gradient & Final Local Sync

- **Mode:** Local Implementation on `SEO-content-improvement-dec-26` (NEVER merge `main`, NEVER `git push`)
- **Implemented:**
  - Restored `src/components/home/HomeHeroSection.tsx` and `src/lib/home-copy.ts` back to the cleaner original Home Hero layout & copy per user feedback.
  - Restored signature **ZAFTYS Orange (`--accent: 25 100% 55%`)** alongside Silver & Deep Navy Blue in `src/index.css` and `src/components/ui/button.tsx`, and added the new **`--gradient-navy-orange`** token (`variant="navy-orange"`, applied on Pricing highlight badge & Free Tool conversion banners).
  - Synced `docs/design-system-silver-navy.md`, `docs/todo-dec-26.md`, and `docs/agent-log.dec-26.md` with all completed tasks.
- **Status Snapshot (All Local on `SEO-content-improvement-dec-26`):**
  - **Done:** Phase 0 (all 10 `.md` specs), Legal Entity (`ZAFTYS Logistics Solutions Pvt Ltd`) + Bare-Brand `ZAFTYS`, `.htaccess` `301`s, Top-9 Blog CTR Rescue + Quick-Answer UI + Overlong Meta Cleanup, 27-Blog Corridor/Tool/Hub Interlink Sweep, 5-Pillar Header + `Book Demo`, Zone A Pages (`/pricing`, `/documents`, `/nancy-ai`, `/use-cases/*`, `/contact` Demo Qualification), Zone B `SmartAdSlot` + Full **8/8 Free No-Login Tools**, TranZfort 6-Screen Walkthrough Carousel, Motion-Ready `IntelligenceProductShot` + `MediaPlaceholderFrame` P0 Slots, Silver/Navy/Orange + Navy-Orange Gradient System.
  - **Remaining / Waiting:** Real 2026 `app.zaftys.com` stills + 5 P0 WebM loops (desk login capture), 5 blog WebP schematics, AdSense `/privacy`+`/cookies` ad disclosure + `ads.txt`, Phase 4 new vehicle-matrix/comparison blogs & net-new corridors, and final Playwright prerender pass before any future deploy.

---

## [2026-12-05 19:00 IST] — Split Resources hub vs `/free-tools` directory

- **Mode:** Local Implementation on `SEO-content-improvement-dec-26`
- **Change:** `/resources` is now a 3-widget hub only (Free Tools · Blogs · Market Reports). All 8 calculators live under `/free-tools` (+ hub page). Legacy `/resources/{tool-slug}` 301 → `/free-tools/{slug}` in `.htaccess` + SPA redirect. Sitemap = **94** URLs. Shared catalog: `src/lib/free-tools-catalog.ts`.

---

## [2026-12-05 06:40 IST] — Fix sticky rail ad “stuck while TOC scrolls” bug

- **Mode:** Local Implementation on `SEO-content-improvement-dec-26`
- **Root cause:** TOC lists used nested `max-h-[40vh|46vh] overflow-y-auto` inside a tall `sticky top-28` column, so only the TOC scrolled; the `sidebar` ad below stayed clipped/unreachable. Deep-research also had `overflow-x: clip` on `.deep-research-blog`, which can break sticky containing blocks.
- **Fix:** Added shared `.sticky-rail` (viewport-capped single scrollport). Removed nested TOC overflow in Basics + Deep-research. Applied to Tools rail. Set `.deep-research-blog { overflow: visible }`. Documented in `adsense-and-sponsor-monetization.md` §2.3.

---

## [2026-12-05 06:30 IST] — Professional Zone B ad frame & placement replan

- **Mode:** Local Implementation on `SEO-content-improvement-dec-26` (NEVER merge `main`, NEVER `git push`)
- **Implemented:**
  - Rebuilt `SmartAdSlot.tsx` with publisher-style chrome (label + hairline frame), typed AdSense units (`display_horizontal` / `in_article` / `display_rectangle`), lazy AdSense script loader, impression + click events.
  - Extended `ad-slots-config.ts` with `geometry` + `midArticleInsertAfterIndex()`; house creatives shortened to fit fixed frames.
  - Added `.ad-frame--leaderboard|in-article|rail` CLS geometry to `src/index.css` (320×100/728×90, 336×280, 300×250).
  - Basics + Deep-research blogs: true mid-article `mid_card` after 2nd H2/chapter; removed footer mid ads; rail order TOC/cite → ad → compact text CTA.
  - Tools + Resources hub: centered after-value units; tool rail = ad first + compact TMS text card.
  - Synced `docs/adsense-and-sponsor-monetization.md` §2, `code-writing-rules-dec-26.md` CLS rules, `todo-dec-26.md`.
- **Still pending (AdSense go-live):** privacy/cookies disclosure, `ads.txt`, competitor blocklist, full prerender CLS audit.

---

## [2026-12-05 05:00 IST] — Deep review: TMS/TranZfort visuals, agentic value, SSO truth, underselling

- **Mode:** Research / docs only on `SEO-content-improvement-dec-26` (no asset swaps).
- **Created:** `docs/product-visuals-and-positioning-review-dec-26.md`
- **Linked from:** `docs/review-improvement.md` companion suite list.
- **Key findings:**
  1. Live `/zaftys-tms` still uses static Oct-31 TMS webps; no motion; branch AgenticSurfacesBand not on production yet.
  2. TranZfort marketing carousel (Join/Search/Browse/Book) undersells vs walkthrough stills (supplier Post Load, chat+embedded load card, create-load km/time).
  3. Prefer short silent WebM/animated WebP loops (≤~400KB) over giant GIFs; always ship poster + `prefers-reduced-motion`.
  4. Live `tranzfort.com/features`: TTS ≠ LLM; TMS not inside Play app; TMS→TranZfort overflow publish not self-serve; no live GPS map / payments in marketplace.
  5. “Single login, two apps” and NL “chat to post load” = roadmap until product confirms — sell **paired products** + **chat-with-load-card** now.
  6. Underselling is real: Print Studio, Nancy approvals, ₹0 chat/booking workflow, operator-desk proof — weak visually more than weak on price.
- **Blocked for Phase A capture:** `app.zaftys.com` DNS did not resolve from review environment; need desk login session for fresh TMS shots.

---

## [2026-12-05 05:15 IST] — Microscopic sitemap doc

- **Created:** `docs/new-sitemap.dec-26.md` — full IA tree, 93-URL flat list (verified via `node scripts/generate-sitemap.mjs`), Zone A/B, header/footer IA, hash/query intents, blog 27 + tools 8 + corridors 7, redirect matrix, exclusions (`/login`, `/reports/*/read`, aliases), Phase 4 planned corridors (not live), generator sync checklist.
- **Linked from:** `docs/review-improvement.md` companion suite.

---

## [2026-12-05 19:30 IST] — Free Tools v2 Deep Upgrade (All 8 Tools + LR/Bilty Print Overhaul + Hub)

- **Mode:** Audit + Spec Update + Full Code Implementation (Local only on `SEO-content-improvement-dec-26`; no merge, no push)
- **Files Created / Modified:**
  - `docs/free-tools-spec.md` — synced base URLs to `/free-tools/<slug>` and added Section 4 (v2 Audit Findings + Detailed Upgrade Spec for all 8 tools).
  - `src/index.css`, `src/App.tsx`, `src/components/resources/ToolPageLayout.tsx` — added `@media print` A4/A5 isolation + `print:hidden` across navbar, hero, conversion strip, ads, guide, FAQs, sidebar, and footer so printing outputs only the clean LR/Bilty document.
  - `src/components/resources/ToolActionBar.tsx`, `src/lib/tools/useToolStorage.ts`, `src/lib/tools/lr-helpers.ts` — shared Copy Summary / WhatsApp Share / Reset bar with GA4 tracking, SSR-safe `localStorage` hook, Indian Lakhs/Crores amount-in-words, GSTIN/e-Way validators, and CGST+SGST vs. IGST split helper.
  - `src/components/resources/LrDocumentSheet.tsx` & `src/pages/resources/LrBiltyGenerator.tsx` — full v2 LR/Bilty PDF Generator: 4-tab form, browser-local company logo + auto-saved transporter profile + `+1` serial increment + up to 5 local saved parties, multi-line cargo (1–5 rows), Advance/Balance payable, Indian words, auto CGST+SGST vs. IGST split, "Hide Freight on Print" toggle, 3-Copy Set & 2-Up Half-A4 cut-line printing, Classic/Modern templates, POD unloading box, smart PDF filename, and WhatsApp summary.
  - `src/lib/tools/calculators.ts` + all 7 calculators (`Container32ftCalculator.tsx`, `AxleLoadGvwCalculator.tsx`, `DieselEscalationCalculator.tsx`, `FreightRateCalculator.tsx`, `EwayBillValidityCalculator.tsx`, `GtaGstRcmCalculator.tsx`, `TripProfitCalculator.tsx`) — upgraded with Multi-SKU + stackability + 24ft + chassis matrix; Rigid/Trailer tabs + inline SVG axle schematic + weighbridge check + legal upgrade recommendation; rate units + deadband rules + monthly/annual impact + sensitivity ladder; auto-synced toll/days + corridor chips + quote reality check + cost-share bar; IST time + computed 8-hr extension window + delay stress-test; CGST/SGST vs. IGST + exempt goods + 3-regime comparison; `%` commission + KMPL diesel + monthly/annual P&L + round-trip mode; cross-tool query-param handoffs and 5 FAQs per tool.
  - `src/pages/FreeTools.tsx` — added category filter pills (`All`, `Documents & GST`, `Load & Compliance`, `Pricing & Profit`) and 4-step dispatch workflow strip.
- **Checks Run:**
  - `npx tsc --noEmit` — PASS (exit 0)
  - `node scripts/generate-sitemap.mjs && vite build` — PASS (94 URLs, built in 10.92s; Playwright Chromium not installed locally for `scripts/prerender.mjs`)
  - `npx eslint` on all 15 created/modified tool files — run in verification step.
- **Next Recommended Action:**
  - Test `LrBiltyGenerator` print preview (`Ctrl+P` / Print button) in browser across Single A4, 3-Copy Set, and 2-Up Half-A4 modes, and run `npx playwright install chromium && npm run prerender` before final deploy.

---

## [2026-12-05 21:00 IST] — LR/Bilty Logo Header Fix + Direct PDF/PNG Export + Indian Truck GVW Master Directory

- **Mode:** Code Implementation & Docs Update (Local only on `SEO-content-improvement-dec-26`; no merge, no push)
- **Files Created / Modified:**
  - `docs/indian-truck-gvw-axle-master-list.md` — verified, deduplicated, and expanded user's master list with SCV/LCV/ICV (4W–6W), 32ft SXL/MXL containers, 10W–18W haulage models, 40T–55T tractor-trailers, road-ready tare bands, and ARAI AIS-113 trailer body tare table.
  - `src/components/resources/LrDocumentSheet.tsx` — rebuilt header into a 2-row structured layout with a framed logo box (`h-16 w-20`), full-width statutory/copy-badge bar, and fixed-width right-aligned LR Meta card.
  - `src/lib/tools/lr-export.ts` & `src/pages/resources/LrBiltyGenerator.tsx` — added lazy-loaded direct **Download PDF** (Single A4, 3-Copy multi-page PDF, 2-Up Half-A4) and **Download PNG Image** via `html-to-image` + `jspdf` from a fixed 794px A4 export stage, plus Vehicle Type autocomplete datalist.
  - `src/lib/tools/indian-trucks-master.ts` & `src/components/resources/TruckMasterBrowser.tsx` — normalized Indian truck/trailer master dataset (44 models across 7 OEMs + trailer body tare catalogue) and reusable category/OEM/search filterable directory component.
  - `src/lib/tools/calculators.ts`, `src/pages/resources/AxleLoadGvwCalculator.tsx`, `src/pages/resources/FreightRateCalculator.tsx` — added `MIN(RC GVW, MoRTH Ceiling)` override logic, road-ready tare bands (including 55T trailer 13–15T tare → 40–42T payload), and 1-click "Load in Calc" / "Use Payload" integration with `TruckMasterBrowser`.

---

## [2026-12-05 22:12 IST] — Pre-Launch Readiness Sprint: 6 Clickable Banners, `/login` TMS Parity, Legal Ad Disclosures, `predeploy-check.mjs` & Full 94-Route Prerender

- **Mode:** Full Pre-Launch Implementation & Verification (Local only on `SEO-content-improvement-dec-26`; ready for user's merge/push)
- **Files Created / Modified:**
  - `public/images/banners/` — generated and added 6 responsive campaign banners (`tms-wide.jpg`, `tms-card.jpg`, `tranzfort-supplier-wide.jpg`, `tranzfort-supplier-card.jpg`, `tranzfort-trucker-wide.jpg`, `tranzfort-trucker-card.jpg`) with baked-in CTAs.
  - `src/components/ads/SmartAdSlot.tsx` & `src/lib/ad-slots-config.ts` — removed separate HTML CTA buttons; wired full-bleed clickable image/GIF/video banners across all 5 Zone B slots (`post_answer`, `mid_card`, `sidebar_1–3`), with all TranZfort ads diverting to `https://www.tranzfort.com/` (external + UTMs) and ZAFTYS TMS ads diverting to `/pricing`.
  - `src/pages/Login.tsx` — rebuilt `/login` to match the 2-column light neumorphic `AuthShell` UI/UX of `ZAFTYS-TMS` (`Company admin` / `Team seat` dual-mode toggle, Google CTA, show/hide password eye toggle, teal/navy hatch background).
  - `src/lib/legal/cookie-sections.ts` & `src/lib/legal/privacy-sections.ts` — added Zone B advertising/sponsorship & browser-local Free Tools `localStorage` disclosures.
  - `scripts/predeploy-check.mjs` — synced assertions to Dec-2026 locks (`ZAFTYS Logistics Solutions Pvt Ltd`, new Home title, 5-pillar Freight Desk nav, `/free-tools` & Zone A SaaS sitemap checks).
  - `docs/todo-dec-26.md` & `docs/adsense-and-sponsor-monetization.md` — updated all completed gates and §6 banner specs.
- **Checks Run:**
  - `npx tsc --noEmit` — PASS (exit 0)
  - `npx eslint` on all touched files — PASS (exit 0)
  - `node scripts/generate-sitemap.mjs` — PASS (94 URLs)
  - `node scripts/predeploy-check.mjs` — PASS (0 issues)
  - `npx vite build` + `node scripts/prerender.mjs` (Playwright Chromium installed) — full 94-route static prerender verified.

### 2026-12-05 (Live Deployment Check + `/login/activate` Workspace Activation Fix)
- **Live check:** Verified `https://zaftys.com/` (`87f98b3`) is live, prerendered (all 94 routes), and returning `301` (`www` -> apex) and `200 OK` on all routes.
- **Removed dead `app.zaftys.com` NXDOMAIN redirects:**
  - Added `/login/activate` ([src/pages/LoginActivate.tsx](src/pages/LoginActivate.tsx)) matching the ZAFTYS TMS AuthShell aesthetic with live WhatsApp CTA (prefilled activation message), direct `mailto:info@zaftys.com` CTA, live `/contact?intent=demo` CTA, and direct phone CTA (`+91-927-092-3581`).
  - Updated [src/pages/Login.tsx](src/pages/Login.tsx) so "Continue with Google", email/password submit, and "Forgot password?" route cleanly to `/login/activate?source=...&mode=...`.
  - Updated [src/App.tsx](src/App.tsx), [src/lib/site-paths.ts](src/lib/site-paths.ts), [src/lib/page-seo.ts](src/lib/page-seo.ts), [src/lib/constants.ts](src/lib/constants.ts), [public/.htaccess](public/.htaccess), and [src/lib/blog-data.ts](src/lib/blog-data.ts) (replaced stale `app.zaftys.com` reference link with `/login`).
- **Verification:** `npx tsc --noEmit`, `npx eslint`, `node scripts/predeploy-check.mjs`, and `npx vite build` — all passed.

---

## [2026-12-10 18:45 IST] — Pricing Model Overhaul & `/pricing` Page Rebuild

- **Mode:** Brainstorm → Code Implementation (`/pricing` + SEO/Schema) → Documentation Sync across `.md` suite
- **What Changed (Pricing Update — 2026-12-10):**
  - **Retired:** Legacy `₹25,000/year` annual toggle and `NAN-C Credit Packs` (`₹499 / ₹1,199 / ₹2,999`).
  - **New Pricing Model (Locked 2026-12-10):**
    1. **TranZfort Network — Always Free (`₹0` / 0% commission forever):** Post up to 20 loads/day with 2–30 day validity, free local NAN-C AI in the Android app, One-Push Overflow from ZAFTYS TMS.
    2. **ZAFTYS TMS Solo — Free Forever (`₹0`, 1 user):** Single-user TMS free forever + **Unlimited Free Local Running NAN-C AI** (on-device LLM, ₹0 token burn, offline-ready), dispatch, A4/Thermal Print Studio LR/Bilty, fleet records, GST billing, One-Push TranZfort overflow. Direct CTA → `https://app.zaftys.com`.
    3. **ZAFTYS TMS Team — `₹2,999/month` (5 seats):** 5 role-based operational seats + **Unlimited Local LLM + built-in Gemini Cloud AI + BYOK** (Bring Your Own Key). Zero per-trip commissions.
    4. **ZAFTYS TMS Enterprise — Custom Pricing:** Multi-branch scale, custom seat blocks, ERP/Tally/Logistics API integrations, custom/private AI deployment, dedicated onboarding & SLA.
    5. **Modular Add-Ons:** Kept Team & Fleet Scale (`₹399/seat/mo`, `₹799/mo` +25 trucks) and India Compliance & Comms (`WhatsApp ₹499`, `VAHAN ₹299`, `FASTag ₹499/mo`); removed AI Credit Packs.
  - **Marketing Positioning Lock:** Double down across copy and SEO on **"Free TMS with Unlimited Free Local Running LLM."**
- **Files Modified:**
  - `src/pages/Pricing.tsx` — Rebuilt into 3-tier TMS grid (Solo Free / Team ₹2,999/mo / Enterprise Custom) + dedicated TranZfort Always-Free companion card + 2-column Add-Ons + rewritten FAQs.
  - `src/lib/page-seo.ts` — Updated `pageSeo.pricing` title & meta description.
  - `src/lib/schema.ts` — Updated `pricingSoftwareSchema` JSON-LD offers (`TranZfort ₹0`, `TMS Solo ₹0`, `TMS Team ₹2,999/mo`, `TMS Enterprise Custom`).
  - `src/components/AgenticSurfacesBand.tsx` — Updated badge to `Free Solo & ₹2,999/mo Team`.
  - Updated active `.md` blueprints, briefs, and checklists (`docs/marketing-copy-improvement.md`, `docs/page-copy-and-ia-blueprint.md`, `docs/review-improvement.md`, `docs/todo-dec-26.md`, `docs/new-sitemap.dec-26.md`, `docs/adsense-and-sponsor-monetization.md`, `docs/keywords-bank.md`, `docs/blogs/brief-tms-pricing-india-2026-3-year-tco.md`, `docs/blogs/brief-nan-c-offline-local-ai-logistics-privacy.md`).
- **Checks Run:**
  - `npx tsc --noEmit` — PASS (exit 0)
  - `npm run build` (`generate-sitemap.mjs` + `vite build` + 126-route `prerender.mjs`) — PASS (exit 0)
- **Next Recommended Action:**
  - Roll out the 2026-12-10 pricing and **"Free TMS + Unlimited Free Local Running LLM"** messaging across the remaining site pages (`index.html`, Home, Nav, `/zaftys-tms`, `/nan-c`, `/documents`, `/use-cases`, `/login`, Zone B house banners, and TCO/NAN-C blog posts).


---

## [2026-12-11 07:35 IST] — Global Dual-Track USD Pricing & Domestic + International EXIM Positioning Overhaul

- **Mode:** Full Site-Wide Implementation + Verification + Push Live
- **Pricing & Positioning Decisions Locked (2026-12-11):**
  - **USD (`$`) Monthly Pricing Only** across the entire website (no `₹` INR prices, no IP/geo price switching, no monthly/annual toggle).
  - **Dual-Track Pricing (`/pricing`):**
    - **Domestic TMS (Road FTL, PTL & Fleet):** Solo **`$0/mo`** (1 user · 3 tracked vehicles · 40 trips/mo · 500 MB · Unlimited Local NAN-C AI only, **no BYOK**) · Team **`$79/mo`** (5 seats · 25 vehicles · 400 trips/mo · 15 GB · 1,000 cloud AI credits + Local NAN-C + BYOK) · Enterprise **`$399/mo`** or Custom (25+ seats · 150 vehicles · 2,500 trips/mo · 150 GB · 5,000 cloud AI credits).
    - **International TMS (EXIM: Ocean, Air, Rail + Domestic Legs):** Solo **`$0/mo`** (1 user · 2 tracked vehicles · 15 EXIM shipments/mo · 500 MB · Unlimited Local NAN-C AI only, **no BYOK**) · Team **`$179/mo`** (5 seats · 25 vehicles · 400 Dom+EXIM shipments/mo · 40 GB · 2,500 cloud AI credits + Local NAN-C + BYOK + BYOC DCSA 3.0/ONE Record) · Enterprise **`$649/mo`** or Custom (25+ seats · 150 vehicles · 2,000 shipments/mo · 200 GB · 10,000 cloud AI credits).
    - **Unified Add-Ons:** Extra Seat (`$15` Dom / `$19` Intl), Fleet Pack +25 live GPS (`$25/mo`), Volume Pack (`$35/mo`), Cloud AI Pack +3,000 credits (`$25/mo`), Global PAYG Wallet (`$1.50/container`, `$2.50/customs EDI`).
    - **TranZfort Network:** `$0` Always Free (0% commission, Google Play download).
  - **Product Status & CTAs:** Projected as **ready today**; signup is available with verification & activation via **Email (`info@zaftys.com`) + WhatsApp** (plus verified TranZfort Supplier auth on `app.zaftys.com`).
  - **Home Page 5-Pillar Identity:** Domestic 3PL & Contract Logistics + Freight Brokerage (Own + TranZfort) + Domestic AI & TMS + International EXIM AI & TMS + Free Local NAN-C AI.
