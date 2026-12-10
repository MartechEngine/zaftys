# Master Execution Checklist — Dec 2026 (`docs/todo-dec-26.md`)

**Branch:** `SEO-content-improvement-dec-26` (Local ONLY — **NEVER merge `main`, NEVER `git push`**)  
**Master Blueprint:** [`docs/review-improvement.md`](./review-improvement.md)  
**Code Rules:** [`docs/code-writing-rules-dec-26.md`](./code-writing-rules-dec-26.md)  
**Session Ledger:** [`docs/agent-log.dec-26.md`](./agent-log.dec-26.md)

> **Rule for Agents:** Check off `[x]` ONLY after the item is implemented AND verified per `code-writing-rules-dec-26.md` §5. Always log your session in `agent-log.dec-26.md`.

---

## Phase 0 — Planning, Audit, Branch & `.md` Spec Suite *(Current Session — Zero Code)*

- [x] Create local git branch `SEO-content-improvement-dec-26` from `main`
- [x] Audit `docs/review-improvement.md`, `docs/keywords-bank.md`, and cross-check all existing strategy/SEO/Geo-SEO/methodology/tracking `.md` docs
- [x] Inspect live `src/lib/blog-data.ts` (all 27 live blog posts), `site-paths.ts`, `page-seo.ts`, and `nav-config.ts` (read-only)
- [x] Resolve cross-doc conflicts (Aug `rewamp.md` nav/Home pivot, `Geo-SEO.md` corridor/entity locks, `SEO-improvement-22-8-26.md` `/logistics/*` HARD LOCK, Zone B ad rail rules, live GA4 event mapping)
- [x] Expand [`docs/review-improvement.md`](./review-improvement.md) (Governance locks, Canonical/Redirect Matrix, Phased Roadmap, Analytics Event Map)
- [x] Expand [`docs/keywords-bank.md`](./keywords-bank.md) (Sync live corridors, remove `/cities/*` doorways, add Clusters 11–13: ODC/Rail/Hazchem, Compliance/Add-ons, FTL/PTL/Detention/OTIF)
- [x] Create [`docs/free-tools-spec.md`](./free-tools-spec.md) (Full spec for all 8 `/resources/*` no-login tools)
- [x] Create [`docs/page-copy-and-ia-blueprint.md`](./page-copy-and-ia-blueprint.md) (Zone A wireframe, copy, CTAs, nav/footer IA, meta & schema)
- [x] Create [`docs/adsense-and-sponsor-monetization.md`](./adsense-and-sponsor-monetization.md) (Zone A/B rules, `SmartAdSlot`, AdSense checklist, B2B sponsor kit)
- [x] Create [`docs/blog-audit-and-interlink-map.md`](./blog-audit-and-interlink-map.md) (27-post audit, P0 CTR rewrites, visual assets, 5-Hub/Tool/Corridor interlink matrix)
- [x] Create [`docs/code-writing-rules-dec-26.md`](./code-writing-rules-dec-26.md) (Hard locks, TypeScript/CWV/prerender/analytics guardrails)
- [x] Create [`docs/brand-entity-and-legal-name-plan.md`](./brand-entity-and-legal-name-plan.md) (`ZAFTYS` bare-brand/trademark ownership + `ZAFTYS LOGISTICS SOLUTIONS PVT LTD` rollout map)
- [x] Create `docs/todo-dec-26.md` and `docs/agent-log.dec-26.md`

---

## Phase 1 — Immediate CTR Rescue, Canonical Consolidation & Contradiction Fix

**Spec Reference:** `docs/blog-audit-and-interlink-map.md`, `docs/review-improvement.md` §1 & §8

- [x] **Canonical & Redirect Hygiene (`public/.htaccess`):** Add `301` redirects for `http://`, `http://www.`, and `https://www.` → `https://zaftys.com/$1`; verify self-referencing canonicals in `SEO.tsx`.
- [x] **Legal Entity Rollout (`ZAFTYS Logistics Solutions Pvt Ltd`) & Bare-Brand `ZAFTYS` Tightening (`docs/brand-entity-and-legal-name-plan.md`):**
  - [x] Update `src/lib/constants.ts` (`legalEntity.name`, `billingNote`, remove Shop Act comments) while keeping `brandEntity.brandName = "ZAFTYS"`.
  - [x] Update `src/lib/schema.ts` (`legalName: "ZAFTYS Logistics Solutions Pvt Ltd"`, keep `name: "ZAFTYS"`, expand `alternateName`, rename `ZAFTYS Logistics Resources` → `ZAFTYS Resources`).
  - [x] Update `src/components/Footer.tsx` (`Operated by ZAFTYS Logistics Solutions Pvt Ltd`, logo `alt="ZAFTYS"`), `src/lib/about-page-copy.ts`, `src/lib/page-seo.ts` (legal/about descriptions), and tighten stray `ZAFTYS Logistics` strings in `Blog.tsx`, `Network.tsx`, `Contact.tsx`.
- [x] **Blog Quick-Answer UI Support:** Add optional `quickAnswer` data block to `BlogPost` (`src/lib/blog-data.ts`) and render above the fold in `BlogPostLayout.tsx` & `DeepResearchBlogLayout.tsx`.
- [x] **Top 9 High-Impression Blog CTR Rewrites (`src/lib/blog-data.ts`):**
  - [x] `32-feet-container-truck-dimensions-payload-sxl-mxl-guide` (title, meta, 4-row SXL/MXL/HQ table)
  - [x] `india-axle-load-gvw-limits-heavy-freight` (title, meta, MoRTH GVW quick chart, Sec 194 callout)
  - [x] `truck-freight-rates-india-cost-rate-benchmarking-guide` (title, meta, cost benchmark card)
  - [x] `odc-cargo-india-morth-hydraulic-trailer-route-survey-permits` (title, meta, **ODC Route Survey & Partner Quote** WhatsApp CTA)
  - [x] `steel-coil-transport-basics` (title, meta, coil trailer spec card)
  - [x] `5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide` (title ≤59c, meta ≤155c, 5-leak summary card)
  - [x] `diesel-surcharge-freight-contract-india` (title, meta, escalation + negative adjustment formula card)
  - [x] `gst-on-gta-rcm-forward-charge-consignment-note-rules-guide` (title, meta, 3-row GST decision table)
  - [x] `fastag-mlff-gnss-tolling-india-freight` (title, meta, tolling status table)
- [x] **Remaining Overlong Meta Cleanup:** Trim >60c `seoTitle` and >155c `seoDescription` on `transit-damage`, `chemical-hazchem`, `ftl-vs-ptl`, `online-truck-load-marketplaces`, `rail-rakes`, `freight-procurement`, `container-trucking`.
- [ ] **Visual & Diagram WebP Assets (`public/images/blog/`):** Create/compress and wire the 5 priority visuals (`steel-coil-flatbed-cradle-loading.webp`, `32ft-sxl-vs-mxl-dimensions-diagram.webp`, `indian-truck-axle-load-chart.webp`, `diesel-escalation-formula-card.webp`, `gta-gst-rcm-vs-fcm-flowchart.webp`) with exact keyword `alt` tags.
- [x] **Phase 1 Verification Gate:** `npx tsc --noEmit` + `npm run build` (sitemap + Playwright prerender) + spot-check prerendered HTML.

---

## Phase 2 — Zone A Commercial SaaS Pages, Pricing & Navigation Upgrade

**Spec Reference:** `docs/page-copy-and-ia-blueprint.md`, `docs/code-writing-rules-dec-26.md`

- [x] **Header & Footer IA (`src/lib/nav-config.ts`, `Navigation.tsx`, `Footer.tsx`):** Ship 5-pillar Header (`Platform`, `TranZfort`, `Freight Desk`, `Pricing`, `Resources` + `Login` + `Book Demo`); keep all HARD-LOCKED `/logistics/*` & `/logistics/corridors/*` footer links.
- [x] **New Page — `/pricing`:** Two-card layout (`TranZfort ₹0` vs `ZAFTYS TMS ₹2,999/mo` / `₹25,000/yr` toggle), 3-column modular PAYG add-ons, Pricing Fairness Guarantee, FAQ + `Product`/`Offer` JSON-LD.
- [x] **New Page — `/documents`:** Documents & Print Studio (LR/Bilty/GR) page, Free Tool vs TMS comparison table, scope clarity note, FAQ + JSON-LD.
- [x] **New Page — `/nancy-ai` + `301` `/intelligence/ai` → `/nancy-ai`:** Eliminates live *"Not a live chat product today"* contradiction; 3-Mode AI Economics (Local / Managed 50/day & 1,000/mo / BYOK), Human-in-the-Loop approvals, Execution Continuity, `Coming Soon` roadmap badge.
- [x] **New Pages — `/use-cases` + 4 Buyer Leaves:** `sme-transporters`, `multi-branch-dispatch`, `brokerage-overflow-network`, `bilty-billing-operations` (no thin `/cities/*` doorways).
- [x] **Home Hero (`/`):** Restored original clean Home Hero layout & copy (`HomeHeroSection.tsx`, `home-copy.ts`) per user preference, styled with signature Orange + Silver/Navy accents.
- [x] **TranZfort 6-Screen Walkthrough Carousel (`TranZfortScreensCarousel.tsx`):** Upgraded from 4 screens to 6 high-proof Android stills (`Post Load`, `Route & Time`, `Find Loads`, `Load Detail`, `Chat + Load Card`, `Book`).
- [x] **Video/Motion-Ready Product Frame (`IntelligenceVisuals.tsx`):** Added silent WebM/MP4 loop + static poster + `prefers-reduced-motion` support to `IntelligenceProductShot`.
- [x] **Agentic / SSO / Play-App Truth Pass:** Added Truth FAQs to `/pricing` and locked product boundaries across `AgenticSurfacesBand.tsx` & `code-writing-rules-dec-26.md` (Agentic = Nancy in TMS; TranZfort voice = TTS only; TMS not inside Play app; separate logins today; SSO & self-serve overflow publish = roadmap).
- [x] **Upgrade `/contact` Demo & Trial Qualification Form:** Auto-detects `?intent=demo`, captures Role, Fleet Size, Current Tools, Priority Pain (packing cleanly into Hostinger `/api/contact.php`), and fires `form_demo_submit`.
- [x] **P0 Media Placeholders (`MediaPlaceholderFrame.tsx`):** Wired CLS-safe WebM/MP4 loop placeholders (`M-TMS-01`, `M-TMS-02`, `M-TMS-03`, `M-UC-*`) across `/zaftys-tms`, `/documents`, `/nancy-ai`, and `/use-cases/*` ready for desk captures.
- [x] **Analytics Events (`src/lib/analytics.ts`):** Wire `pricing_plan_view`, `pricing_annual_toggle`, `pricing_faq_expand`, `ai_page_cta_click`, `form_demo_submit`, `tranzfort_download_click` without renaming existing events.
- [x] **Sync `site-paths.ts`, `page-seo.ts`, `generate-sitemap.mjs` (93 URLs), `prerender.mjs`, `public/.htaccess`.**
- [x] **Local Build Verification:** `npx tsc --noEmit` + `SKIP_PRERENDER=1 npm run build` PASS (exit 0, 93 URLs); full Playwright prerender deferred until final pre-deploy pass.

---

## Phase 3 — P0 Free No-Login Tools (`/resources/*`), `SmartAdSlot` & 27-Blog Interlink Sweep

**Spec Reference:** `docs/free-tools-spec.md`, `docs/adsense-and-sponsor-monetization.md`, `docs/blog-audit-and-interlink-map.md`

- [x] **Shared Tool Layout & Pure Math Modules (`src/lib/tools/`):** Build reusable Zero-Login Tool Shell (Above-the-fold widget, Conversion Strip, 400–600 word Formula Guide, FAQ, `WebApplication` + `FAQPage` JSON-LD, Zone B `SmartAdSlot`).
- [x] **Ship 5 P0 Free Tools (Lazy-Loaded Routes):**
  - [x] `/resources/lr-bilty-generator` (Client-side printable 3-copy LR/Bilty PDF, HSN 996511/RCM toggle)
  - [x] `/resources/32ft-container-load-calculator` (SXL vs MXL vs HQ, CFT/CBM, cube-out vs weigh-out)
  - [x] `/resources/axle-load-gvw-calculator` (MoRTH S.O. 3467(E) 6W–18W & trailers, 5% tolerance, Sec 194 fine exposure)
  - [x] `/resources/diesel-escalation-calculator` (Weightage + KMPL methods, negative adjustment, copyable contract clause)
  - [x] `/resources/freight-rate-calculator` (Cost stack, `₹/km`, `₹/MT`, PTKM)
- [x] **Upgrade `/resources` Hub:** Directory showcasing all Free Tools + Blog + Reports.
- [x] **Build `SmartAdSlot` Component (`Zone B Only`):** Support `sponsor` / `adsense` / `house` modes with fixed CLS `min-height` (`post_answer`, `mid_card`, `sidebar`) on `/resources/*` and `/blog/*` (both `Basics` right rail and `Deep-researched` left rail bottom).
- [x] **Full 27-Blog Interlink Sweep (`BlogHubInterlinkBand.tsx`):**
  - [x] Wired deterministic 5-Hub (`/zaftys-tms`, `/documents`, `/network/tranzfort`, `/nancy-ai`, `/pricing`), 8 Free Tools (`/resources/*`), and 7 live `/logistics/corridors/*` links across all 27 live blogs via `BlogPostLayout.tsx` & `DeepResearchBlogLayout.tsx`.
- [x] **Professional Ad Frame Replan (`SmartAdSlot`):** Fixed inventory frames (728×90 / 320×100, 336×280, 300×250), true mid-article insert via `midArticleInsertAfterIndex`, denser-safe rail order (TOC → ad → compact CTA), AdSense unit kinds (horizontal / in-article / rectangle), impression tracking, CSS in `index.css`. Spec synced in `adsense-and-sponsor-monetization.md` §2.
- [x] **Responsive House-Ad Image Banners (`SmartAdSlot` — TranZfort & ZAFTYS TMS):**
  - [x] Generated and added 6 responsive banners in `public/images/banners/` (`tms-wide.jpg`, `tms-card.jpg`, `tranzfort-supplier-wide.jpg`, `tranzfort-supplier-card.jpg`, `tranzfort-trucker-wide.jpg`, `tranzfort-trucker-card.jpg`) with baked-in CTAs and clickable campaign divert URLs (TranZfort ads → `https://www.tranzfort.com/` with UTMs; TMS ads → `/pricing` with UTMs).
  - [x] Upgraded `SmartAdSlot.tsx` + `ad-slots-config.ts` to render full-bleed clickable image/GIF/video banners (`<picture>` responsive swap, zero separate HTML CTA buttons, CLS = `0`) across all Zone B slots (`post_answer`, `mid_card`, `sidebar_1–3`).
- [x] **`/login` Page UI/UX Parity with ZAFTYS-TMS App:**
  - [x] Audited `C:\Users\Public\project\ZAFTYS-TMS\src\components\app\auth-shell.tsx` & `login-form.tsx` and rebuilt `src/pages/Login.tsx` with the exact 2-column light neumorphic AuthShell layout, radial teal/navy hatch background, Company admin / Team seat dual-mode toggle, Google CTA, and password visibility toggle.
- [x] **AdSense Privacy/Cookies Disclosure:** Updated `src/lib/legal/cookie-sections.ts` and `src/lib/legal/privacy-sections.ts` with Zone B advertising/sponsorship & browser-local Free Tools `localStorage` disclosures (`public/ads.txt` to be added once AdSense publisher ID is issued).
- [x] **Pre-Deploy Gate Cleanup:** Updated `scripts/predeploy-check.mjs` for Dec-2026 legal entity (`ZAFTYS Logistics Solutions Pvt Ltd`), Home title, 5-pillar Freight Desk nav, and `/free-tools` + Zone A SaaS sitemap checks (`Predeploy check passed`, 0 issues); installed Playwright Chromium and ran full 94-route prerender.
- [x] **Phase 3 Verification Gate:** Free Tools v2 math/state audit (10 bugs fixed), `npx tsc --noEmit`, `npx eslint`, `node scripts/predeploy-check.mjs`, and full `npm run build` + 94-route prerender PASS.

---

## Pricing Overhaul (2026-12-10) — Free Single-User TMS + Unlimited Local AI, ₹2,999/mo Team & Custom Enterprise

> **Date:** 2026-12-10  
> **New Pricing Model:**
> - **TranZfort:** Always Free (`₹0` / 0% commission forever).
> - **ZAFTYS TMS Solo (Free Forever):** `₹0` for 1 user + **Unlimited Free Local Running NAN-C AI** (on-device LLM, ₹0 token burn, direct CTA to `https://app.zaftys.com`).
> - **ZAFTYS TMS Team:** `₹2,999/month` for 5 seats + Unlimited Local LLM + built-in **Gemini Cloud AI** + **BYOK** (`₹25,000/yr` and `NAN-C Credit Packs` retired).
> - **ZAFTYS TMS Enterprise:** Custom pricing (multi-branch, ERP/APIs, custom AI, SLA).
> - **Modular Add-Ons:** Keep seat/fleet (`₹399/seat/mo`, `₹799/mo` +25 trucks) & India compliance packs (`WhatsApp ₹499`, `VAHAN ₹299`, `FASTag ₹499/mo`).
> - **Positioning Lock:** Double down in marketing copy on **"Free TMS with Unlimited Free Local Running LLM."**

- [x] Rebuild `src/pages/Pricing.tsx` (3-tier TMS grid + TranZfort Always-Free banner + 2-col Add-Ons + updated FAQs).
- [x] Update `pageSeo.pricing` (`src/lib/page-seo.ts`), `pricingSoftwareSchema` (`src/lib/schema.ts`), and `AgenticSurfacesBand.tsx` badge.
- [x] Sync all relevant `.md` blueprints, blog briefs, SEO docs, and `docs/agent-log.dec-26.md` with the 2026-12-10 pricing change.
- [x] Verify `npx tsc --noEmit` + `npm run build` (126-route prerender PASS).
- [x] Roll out 2026-12-10 pricing + **"Free TMS + Unlimited Free Local Running LLM"** copy across remaining pages (`index.html`, Home, Nav, `/zaftys-tms`, `/nan-c`, `/documents`, `/use-cases`, `/login`, Zone B banners, and TCO/NAN-C blog posts).

---

## Phase 4 — Remaining Free Tools, Vehicle Spec Matrix, Corridors & Off-Page Growth

- [x] **Ship 3 P1 Free Tools (Full 8/8 Suite Complete!):**
  - [x] `/resources/eway-bill-validity-calculator` (200 km/day normal vs 20 km/day ODC, CGST Rule 138(10))
  - [x] `/resources/gta-gst-rcm-calculator` (5% RCM vs 5%/18% FCM + copyable LR declaration)
  - [x] `/resources/trip-profit-calculator` (Net trip profit, margin %, breakeven `₹/km`, broker commission impact)
- [x] **Silver, Navy Blue & Signature Orange Design System (`docs/design-system-silver-navy.md`):**
  - [x] Locked Deep Navy Blue + Metallic Silver surfaces, restored signature ZAFTYS Orange (`--accent: 25 100% 55%`), and added `--gradient-navy-orange` gradient token (`variant="navy-orange"` button + Pricing & Free Tool conversion banners).
  - [x] Built `AgenticSurfacesBand.tsx` (Online Cloud SaaS + Downloadable Desktop App + Paired TranZfort Android App) and wired into `/zaftys-tms#downloads`, `/pricing`, and `nav-config.ts`.
- [ ] **Vehicle Size Matrix Content Expansion (Cluster 5):** Publish scannable 1,500–2,500 word guides covering `14ft–24ft` LCV/ICV and `10W–18W` Taurus / `40ft` Flatbed/Low-Bed specs linking into the calculators.
- [ ] **TMS Buyer Comparison Content (Cluster 3):** Publish factual, non-defamatory *"Top 10 TMS Software in India 2026"* and *"Excel/WhatsApp vs TMS ROI for 15–50 Truck Fleets"*.
- [ ] **Net-New Industrial Corridors:** Add `/logistics/corridors/raipur-pune-steel`, `/logistics/corridors/jamshedpur-pune-steel`, and `/logistics/corridors/bellary-pune-hyderabad-steel` (following `Geo-SEO.md` operational depth rules).
- [ ] **Off-Page & Distribution Ops (Non-Code):**
  - [ ] Verify/optimize GBP (`ZAFTYS`, Amravati HQ NAP).
  - [ ] List ZAFTYS TMS on G2, Capterra, SoftwareSuggest, Techjockey (`₹2,999/mo` transparent pricing).
  - [ ] List ZAFTYS Freight Desk on IndiaMART / TradeIndia (Steel Coils, Cement, FTL).
  - [ ] Pitch Direct B2B Sponsors (Tyres, AIS-140 GPS, CV Finance/Insurance, Tarpaulins/Coil Saddles) for Zone B `SmartAdSlot` retainers.
  - [ ] Post-deploy GSC sitemap submission, Rich Results validation, and 30-day CTR review (Target: Avg CTR `1.16%` → `≥2.5%`).
