# ZAFTYS Marketing Copy, Keyword & SEO Review (`review-dec-12-26`)

**Date:** 2026-12-13 (Updated after Pass 2: Live Production Browser Audit + Microscopic Codebase & `dist/` Audit)
**Scope:** Full cross-verification of the external Gemini live-site review against **both** live production (`https://zaftys.com`) and the codebase (`main`, commit `3ce4d56`, 2026-12-11), plus a microscopic audit of all 124 prerendered HTML files, 47 blog posts, 14 free tools, visual banner assets, schemas, scripts, and CI/deploy workflow.
**Method:**
1. **Live production browser inspection (15 URLs on `zaftys.com`)** via Chromium (HTTP status, redirects, rendered DOM, visible banner images, console errors, network assets) + Google `site:zaftys.com` index check.
2. **Automated microscopic audit** across `src/`, `public/`, `scripts/`, `.github/workflows/deploy.yml`, and all 124 prerendered `dist/**/index.html` files.
**Status:** Audit & documentation only. No application code was modified.

---

## 0. Executive Summary

### What Changed After Live Verification (Crucial Correction)
- **Live `zaftys.com` IS ALREADY on the latest `3ce4d56` (Dec 11) build — it is NOT a failed deploy.** Direct live Chromium checks confirmed that `/nancy-ai` → `/nan-c`, `/tools` → `/free-tools`, and `http://` → `https://` redirects **all work live**, `/about` already says `0% commission` (no `"broker fee"`) and `NAN-C` (no `"Nancy AI"`), `/contact` already shows `info@zaftys.com`, a single unified nav renders across all pages, and nonexistent URLs return a **true HTTP `404`** (no soft-404).
- **Why Gemini Chat saw old pages:** Google's cached index (confirmed via `site:zaftys.com` returning `contact@zaftys.com`, `Single-User TMS`, `Nancy AI`, and `₹2,999/month`) simply lags behind the rapid Dec 10–11 pivots. Those items need **Google Search Console re-indexing**, not code rewrites.

### Highest-Severity LIVE Production Bugs Confirmed in Both Code & Live Site
1. **33 live pages mix BOTH USD (`$79`/`$179`) AND legacy INR (`₹2,999`/`₹299`/`₹499`) on the exact same page** (plus `/logistics/corridors` showing only `₹2,999/mo`). Even the **visual ad banners** (`public/images/banners/tms-card.jpg`, `tms-wide.png`, `tms-card.mp4`, `tms-wide.mp4`) still bake **`₹2,999/mo`** right into the artwork next to `"Team from $79/mo"` sidebar copy, and the **3-Year TCO blog contradicts itself inside one article** (`$79/$179` in paragraphs/FAQs vs `₹2,999/mo` and `₹107,964` chart + `₹2,999` JSON-LD!).
2. **Raw AI meta-speak leaked live onto `/pricing` (`src/pages/Pricing.tsx:332`):** Production copy literally tells buyers *"Prices are listed in USD per month **as currently published in this site's source**"*.
3. **Ad/sponsor DOM pollution across 66 of 124 prerendered pages:** `/free-tools` visibly renders **`ZAFTYS Ecosystem · 1/3`**; 66 blog/tool/report pages bake `2× ZAFTYS Ecosystem` + `10× ZAFTYS` badges into static HTML; `SmartAdSlot.tsx:349` unconditionally emits `aria-label="Sponsored sidebar placements"` even with zero paid sponsors; and `SmartAdSlot.tsx:256,584` still carry the latent `"Ad"`/`"Sponsored"` mislabeling bug if `VITE_ADSENSE_CLIENT` is set without slot IDs.
4. **6 live blog posts contain 8 `L₹` text corruptions** (`LRs` replaced with `L₹`, e.g., `"child L₹and separate e-Way Bills"`), not just 1 post.
5. **Fleet marquee duplicates every card 4× in raw DOM (20 `<li>` items) and 2× even in the accessibility tree (10 `<li>` items)** on `/logistics/dedicated-fleet` and all `/logistics/*` leaves using `LogisticsServiceSection.tsx`.
6. **Homepage advertises a deleted tool & wrong tool count:** `/` still says **`"8 Free Logistics Tools"`** (in 6+ places across the site, plus `/resources` computing `freeToolsCatalog.length = 8`) AND explicitly advertises **`"& GTA GST calculators"`** even though `/free-tools/gta-gst-rcm-calculator` was deprecated and 301'd to a blog post. Also, `/resources` renders **two side-by-side hero buttons (`Open Free Tools` and `Global EXIM Tools`) that both link to `/free-tools`**.
7. **Product-truth contradiction between `docs/code-writing-rules-dec-26.md` and live `src/`:** Rules lock **One-Push TMS → TranZfort overflow** and **TranZfort Supplier SSO on `app.zaftys.com`** as *"ROADMAP — NEVER claim live"*, yet live site copy claims both are live in 25+ places. Also, `Pricing.tsx` / `product-marketing.ts` say `4–32 GB RAM` while Home/SEO/Schema say `4–12 GB RAM`.
8. **SEO & CWV hygiene gaps:** 43 non-blog pages + 11 blogs (including **all 10 Dec 2026 Global EXIM posts**) + 2 reports fail title ≤60 / description ≤155 / `| ZAFTYS` suffix rules; Homepage H1 renders `Real Freight.Global AI TMS.Zero Commissions.` with no spaces between `<span>` blocks; 10 `.webm` media loops weigh **818 KB – 3.15 MB** (~18 MB total vs the 400 KB CWV budget); `scripts/prerender.mjs` & `scripts/verify-dist-seo.mjs` reference a stale homepage title; and `public/media/_tmp/` is shipped to production.

---

## 1. Cross-Verification of Gemini's Review (Live Site + Codebase)

Legend: ✅ Confirmed live & in code · 🟢 Already fixed live (Google cache stale only) · 🟡 Partial / mixed live

| # | Gemini Finding | Status | Verified Live (`zaftys.com`) + Codebase Evidence |
|---|---|---|---|
| 1 | Contradictory pricing (`$79/$179` vs `₹2,999`, `₹299`, `₹499`) | ✅ **Confirmed live & worse than reported** | Live `/` and `/pricing` and `/zaftys-tms` are 100% USD (`$0/$79/$179/$399/$649`). **33 live pages mix BOTH USD and INR on the exact same page** (confirmed live on `/free-tools/eway-bill-validity-calculator`, `/blog/dual-ledger-...`, `/blog/tms-software-pricing-india-2026-3-year-tco-comparison`, `/use-cases/brokerage-overflow-network`), `/logistics/corridors` shows only `₹2,999/mo`, **4 visual banner assets** (`public/images/banners/tms-card.jpg`, `tms-wide.png`, `tms-*.mp4`) bake `₹2,999/mo` into the artwork, and 2 JSON-LD schemas still emit `₹2,999/mo`. |
| 2 | `/about` says `"broker fee only on booked loads"` vs `"0% commission"` | 🟢 **Fixed live** | Live `https://zaftys.com/about` returns `200` and states `"0% commission (20 free loads/day, 2–30 day validity)"`. `"broker fee"` does not exist live or in code. Still unify phrasing into 1 canonical constant (§3.2). |
| 3 | `/nancy-ai` live & indexed; `"Nancy AI"` on `/about` & bilty use case | 🟢 **Fixed live** | Live `https://zaftys.com/nancy-ai` redirects cleanly to `https://zaftys.com/nan-c` (`200`). Live `/about` shows `NAN-C` (zero `"Nancy AI"`). In code, `"Nancy"` exists only in `NanC.tsx:208-209` as a deliberate former-name redirect note. Needs GSC re-crawl/removal of cached `/nancy-ai`. |
| 4 | Literal `"Ad"`, `"Sponsored · 1/3"`, and `"ZAFTYS ZAFTYS ZAFTYS"` in DOM | ✅ **Confirmed live & in code** | Live `/free-tools` visibly renders **`ZAFTYS Ecosystem · 1/3`**. Live `/free-tools/eway-bill-validity-calculator` and `/blog/dual-ledger-...` emit `aria-label="Sponsored sidebar placements"` in DOM + visible `ZAFTYS` corner badges. **66 of 124 prerendered pages** contain `ZAFTYS Ecosystem` (2×) and `>ZAFTYS</span>` (10×). Root cause in `SmartAdSlot.tsx` (§2.2). |
| 5a | `/logistics/dedicated-fleet` repeats fleet marquee cards 4× | ✅ **Confirmed live & in code** | `LogisticsServiceSection.tsx:72,114-115` renders 2 segments × 2 copies = **4× (20 `<li>` elements)** in raw prerendered HTML (`>Bulker<` ×4, `>LCV<` ×4) and **2× (10 `<li>` elements)** even in the live accessibility tree. Affects all `/logistics/*` service leaves. |
| 5b | `"child L₹and separate e-Way Bills"` text corruption | ✅ **Confirmed live (6 posts, 8 hits)** | Confirmed live on `/blog/industrial-tms-control-stack-india` (2×). Actually affects **6 blog posts / 8 occurrences** in `src/lib/blog-data.ts` (§2.5). |
| 6a | Three different navigation bars across site | 🟢 **Fixed live** | Live `/`, `/about`, `/zaftys-tms`, `/logistics/dedicated-fleet`, `/pricing` all serve the single unified header (`Tech Stack`, `Freight Operations`, `Pricing`, `Resources`, `Login`, `Book Demo`). Gemini saw mixed Google-cached snapshots. |
| 6b | Two contact emails (`info@` vs `contact@`) | 🟢 **Fixed live** | Live `/`, `/about`, `/contact` all display `info@zaftys.com` (plus footer newsletter unsubscribe `subscribers@zaftys.com`). `contact@zaftys.com` exists only as a backend fallback in `public/api/contact.php:40` and `generate-zaftys-secrets.mjs:49` (ensure Hostinger `MAIL_CONTACT` secret routes to `info@` or an active alias). |
| 7 | `http://zaftys.com/blog/dual-ledger-...` indexed on HTTP | 🟢 **Fixed live** | Live `http://zaftys.com/blog/dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan` redirects cleanly to `https://` and outputs `<link rel="canonical" href="https://zaftys.com/...">`. 0 `http://zaftys.com` links exist in code or `dist/`. Stale Google index entry — inspect & request indexing in GSC. |
| 8 | Primary CTA friction (no direct self-signup) | ✅ **Confirmed live** | Live `/`, `/zaftys-tms`, `/pricing`, `/login` all require Email/WhatsApp verification (or TranZfort Supplier auth) before activation. See §3.3 for low-friction fixes (interactive sandbox / video tour). |
| 9 | Homepage identity overload (3PL + TranZfort + Global EXIM USD TMS) | ✅ **Confirmed live** | Live `/` hero sells all 3 models simultaneously in H1/lead/CTAs. See §3.1. |
| 10 | Two tool hubs (`/free-tools` vs `/tools`) & `"8 Free Logistics Tools"` stale | 🟡 **Hub fixed live; copy broken live** | Live `/tools` redirects cleanly to `/free-tools` (`200`, lists **14 free tools**). However, live `/` STILL says **`"8 Free Logistics Tools"`** (and advertises the deleted **GTA GST calculator**!), live `/use-cases/brokerage-overflow-network` says `"Open all 8 free tools →"`, and 8 more files still hardcode or compute `8` (§2.6). |
| 11 | `/zaftys-tms` title `"Free Single-User TMS… - Zaftys"` | 🟡 **Title updated live, still weak** | Live `/zaftys-tms` title is now `ZAFTYS TMS \| Free Domestic & International EXIM AI TMS \| ZAFTYS` (63 chars, **duplicate brand**, misses `"Transport Management Software India"` / `"Bilty & Dispatch Software"`). `"Single-User TMS"` survives only in Google cache and minor body text. |
| 12 | Brand casing drift (`\| ZAFTYS` vs `- Zaftys`) | 🟢 **Fixed live** | 0 occurrences of `- Zaftys` or `\| Zaftys` in source or `dist/`. However, 4 routes miss `\| ZAFTYS` suffix and 3 repeat `ZAFTYS` twice (§2.9). |
| 13 | Missing bottom-of-funnel comparison (`vs.` / `alternatives`) pages | ✅ **Confirmed** | Zero `/compare/*` or `/alternatives/*` routes exist. |
| 14 | Thin trust proof on commercial pages | ✅ **Confirmed** | No downloadable sample LR/Invoice PDFs, no Play Store rating badge, no anonymised lane case studies (note: hard-lock rules forbid invented metrics — only verifiable proof may be added). |

---

## 2. Deep Microscopic Audit: New Issues Found in Codebase & Live Site

### 2.1 AI Meta-Speak Leaked Live on `/pricing` (Fix Immediately)
- **File:** `src/pages/Pricing.tsx:332` (confirmed live on `https://zaftys.com/pricing`):
  > *"Both Domestic and International plans are shown below. Prices are listed in USD per month **as currently published in this site's source**; taxes (e.g. GST/VAT) and renewal terms are confirmed at activation."*
- **Impact:** Phrases like `"as currently published in this site's source"` expose raw AI editing instructions directly to B2B buyers on your highest-intent conversion page.
- **Fix:** Replace immediately with clean commercial copy (e.g., *"All plans are billed monthly in USD. Applicable taxes (GST/VAT) and billing terms are confirmed at activation."*).

### 2.2 Ad / Sponsor DOM Pollution & Mislabeling (`SmartAdSlot.tsx` & `ad-slots-config.ts`)
- **Scale:** **66 of 124 prerendered pages** (every blog post, free tool, and market report) emit `2× "ZAFTYS Ecosystem"` and `10× >ZAFTYS</span>` badges into static HTML.
- **Exact root causes:**
  1. `src/components/ads/SmartAdSlot.tsx:349`: Sidebar wrapper ALWAYS hardcodes `aria-label="Sponsored sidebar placements"` even when `mode === "house"` (confirmed live on `/free-tools/eway-bill-validity-calculator` and `/blog/dual-ledger-...`).
  2. `src/components/ads/SmartAdSlot.tsx:600`: Carousel header visibly prints `ZAFTYS Ecosystem · 1/3` (confirmed live on `/free-tools`), and `MOBILE_LOOP_SLIDES` (`:657-673`) renders cloned slides into prerendered HTML so corner badges repeat 5× per carousel + sidebar = **10× `ZAFTYS`** per page.
  3. `src/components/ads/SmartAdSlot.tsx:256` & `:583-585`: If `VITE_ADSENSE_CLIENT` is ever set without `VITE_ADSENSE_SLOT_*`, `ad-slots-config.ts` sets `mode: "adsense"`, the `<ins>` branch (`:175`) is skipped, it falls back to house media, and yet labels house promos as **`"Ad"`** (`:256`) and sets `hasPaidSponsor = true` so the carousel prints **`"Sponsored · 1/3"`** (`:600`). That explains Gemini's exact `"Sponsored · 1/3. Ad. Ad."` finding from an earlier build.
  4. **Zone Policy Gap:** `docs/code-writing-rules-dec-26.md` §1.6 defines Zone A (ad-free) and Zone B (`/resources*`, `/blog*`, `/reports*`) — `/free-tools` and `/tools/*` are omitted from both lists, yet `FreeTools.tsx:234` and `ToolPageLayout.tsx:278-306` render ads/carousels.
- **Fix:**
  - Badge strictly by **what actually rendered** (house promo → no `"Ad"` / `"Sponsored"` / `"ZAFTYS"` text badge; or CSS-only `::after` / `data-nosnippet`).
  - Only set `hasPaidSponsor = true` when a live paid sponsor creative OR complete `adsenseClient + adsenseSlot` is active; fix `:349` `aria-label` dynamically (`"ZAFTYS product highlights"` in house mode).
  - Do not prerender infinite-scroll clone slides (`MOBILE_LOOP_SLIDES`); mount carousel clones client-side after hydration and wrap house promo bands in `data-nosnippet`.
  - Document `/free-tools` and `/tools/*` explicitly in `code-writing-rules-dec-26.md` Zone B (never placing ads above the calculator).

### 2.3 Incomplete Dec 11 USD Rollout: 33 Mixed-Currency Pages + 4 Visual Banners + 2 JSON-LD Leaks
- **Context from `docs/agent-log.dec-26.md` (lines 284–295):** On **2026-12-11**, the business locked **USD (`$`) Monthly Pricing Only** across the entire site (`$0` Solo, `$79` Domestic Team, `$179` EXIM Team, `$399` Dom Ent, `$649` EXIM Ent, add-ons `$15/$19/$25/$35`, `$1.50/container`, `$2.50/filing`).
- **What went wrong:** The Dec 11 sweep updated core Zone A pages (`Pricing.tsx`, `home-copy.ts`, `NanC.tsx`, `Technology.tsx`, `page-seo.ts`, `schema.ts` — 171 USD hits across 26 files), **but left behind ~60 legacy `₹2,999` / `₹25,000` / `₹299` / `₹499` references across 25+ files AND 4 visual banner files**:
  - **33 live pages mix BOTH USD and INR SaaS prices on the SAME page:**
    - **25 blog posts + `/blog` hub** (including `/blog/tms-software-pricing-india-2026-3-year-tco-comparison`, where `blog-post-tms-tco.ts` quotes `$0/$79/$179` while `blog-exhibits-tms-tco.ts` on the **exact same page** renders `₹0 Solo · ₹2,999/mo`, a 36-month TCO bar chart of `₹107,964`, and heading `"ROI check: recovering ₹2,999/month in Week 1"`!).
    - **4 free tools:** `/free-tools/axle-load-gvw-calculator`, `/free-tools/diesel-escalation-calculator`, `/free-tools/eway-bill-validity-calculator`, `/free-tools/lr-bilty-generator` (body text & `conversionText` say `₹2,999/mo`, while the right sidebar card says `Team from $79/mo`!).
    - **3 use-case pages:** `/use-cases`, `/use-cases/sme-transporters`, `/use-cases/brokerage-overflow-network` (verified live: mixes `VAHAN (₹299) & FASTag (₹499/mo)` with `$0 Solo` / `$79/mo` / `$179/mo`!).
  - **1 page shows ONLY legacy INR:** `/logistics/corridors` (`CorridorsHub.tsx:83` & `corridors-data.ts:720` say `ZAFTYS TMS (₹2,999/mo)`).
  - **4 visual banner assets have `₹2,999/mo` baked directly into pixels/frames:**
    - `public/images/banners/tms-card.jpg` → visibly displays **`₹2,999/mo · 5 Seats · Print Studio + NAN-C`**
    - `public/images/banners/tms-wide.png` → visibly displays **`₹2,999/mo · Zero Per-Trip Commissions · Live One-Push Overflow`**
    - `public/images/banners/tms-card.mp4` & `public/images/banners/tms-wide.mp4` → animated loops of the same `₹2,999/mo` artwork.
  - **2 JSON-LD schemas still leak `₹2,999/mo`:** `/blog/tms-software-pricing-india-2026-3-year-tco-comparison` (`TechArticle` description) and `/free-tools/lr-bilty-generator` (`FAQPage` answer).
  - **`schema.ts:289-290`:** TranZfort offer uses `priceCurrency: "INR"`, while TMS/NAN-C offers use `"USD"`.
- **Owner Decision Locked (2026-12-13): 100% USD Pricing Only (`$`)** across the entire site (`$0` Solo, `$79/mo` Domestic Team, `$179/mo` EXIM Team, `$399/mo` Dom Enterprise, `$649/mo` EXIM Enterprise, add-ons `$15/$19/$25/$35`, `$1.50/container`, `$2.50/filing`; TranZfort `$0` Always Free / 0% commission).
  - **Execution requirement:** Create a single `src/lib/pricing-config.ts`, purge all ~60 legacy `₹2,999`/`₹25,000`/`₹299`/`₹499` SaaS/add-on references across 25+ files + 2 JSON-LD blocks, **recompute the 3-Year TCO blog chart & ROI math** (`blog-exhibits-tms-tco.ts`, converting ZAFTYS Team to `$79/mo` USD or clearly labeled USD equivalent), **regenerate all 4 TMS banner images/videos** (`public/images/banners/tms-*`), and update `schema.ts:289-290` TranZfort offer currency to `"USD"` (or keep `$0` consistent). Never mix INR and USD SaaS prices on the same page.

### 2.4 Fleet Marquee Duplicates Cards 4× in Raw DOM & 2× in Accessibility Tree
- **File:** `src/components/logistics/LogisticsServiceSection.tsx:72,114-115`.
- `FleetMarqueeSegment` does `const items = [...types, ...types]` (2×), and `FleetSuitableScroller` renders `<FleetMarqueeSegment>` twice (2×2 = **4×**). Even the first `labelled` segment has 2× duplicates exposed to screen readers and crawlers (`10 <li>` visible in a11y tree, `20 <li>` in raw DOM on `/logistics/dedicated-fleet`, confirmed live and in `dist/`).
- **Fix:** Render each fleet card **once** (`items = types`) in the semantic `<ul>`, and mount the visual loop clone strictly client-side after hydration with `aria-hidden="true"` and `data-nosnippet`.

### 2.5 `L₹` Find-and-Replace Corruption Across 6 Live Blog Posts (8 Occurrences)
- **File:** `src/lib/blog-data.ts` — lines **2507, 2516, 3203, 3554, 3860, 4153, 4220, 4374**.
- **6 live URLs affected:**
  1. `/blog/tms-evaluation-guide-indian-manufacturers` (`Delayed paper L₹and`, `physical L₹to head office`)
  2. `/blog/plant-detention-tat-yard-gate-india` (`paper L₹after loading`)
  3. `/blog/epod-fastag-eway-bill-billing-india` (`replace paper L₹with trusted ePOD`)
  4. `/blog/container-trucking-logistics-india` (`on paper L₹still means Manual cash`)
  5. `/blog/industrial-tms-control-stack-india` (`child L₹and separate e-Way Bills`, `on paper L₹is still Manual cash` — confirmed live!)
  6. `/blog/5-hidden-cost-leaks-heavy-industrial-freight-tms-3pl-guide` (`physical paper L₹take 30 to 60 days`)
- **Fix:** Replace `L₹` → `LRs ` (note missing space before next word in every hit!) and add a CI regression check failing on `/[A-Za-z]₹|₹[a-z]/`.

### 2.6 Stale Tool Counts (`8` vs `14`), Deleted Calculator Promoted on Homepage, & Duplicate CTA on `/resources`
- **Homepage advertises a deleted tool:** `src/lib/home-copy.ts:58-59` says **`"8 Free Logistics Tools"`** and **`"...Freight Rate & GTA GST calculators"`** — even though `/free-tools/gta-gst-rcm-calculator` was deprecated and 301-redirected to a blog post (`.htaccess:79`, `App.tsx:277`)!
- **All 10 places still saying `8` instead of `14` (8 India + 6 Global EXIM):**
  - `src/lib/home-copy.ts:58` (confirmed live on `/`)
  - `src/pages/Resources.tsx:20` (`const toolCount = freeToolsCatalog.length` — omits `globalToolsCatalog`!)
  - `src/pages/Documents.tsx:330` (`View all 8 free tools →`)
  - `src/pages/MarketReports.tsx:241` (`8 Free Freight Calculators`)
  - `src/pages/UseCases.tsx:271,407,563` (`Open all 8 free tools →` / `Try 8 Free Tools` / `Explore all 8 free calculators →`, confirmed live!)
  - `src/lib/blog-exhibits-nan-c-ai.ts:30,107` & `src/lib/blog-post-nan-c-ai.ts:24` (`All 8 calculators...`)
- **Duplicate CTA button on `/resources` (`src/pages/Resources.tsx:72-81`):** Two adjacent hero buttons — `Open Free Tools` and `Global EXIM Tools` — both link to the exact same route (`paths.freeTools`), and the page body is only **132 words** (thinnest hub page on the site).

### 2.7 Product-Truth & Governance Locks (Resolved 2026-12-13)
1. **One-Push Overflow, TranZfort Supplier SSO & `app.zaftys.com` — CONFIRMED LIVE:** Owner confirmed `app.zaftys.com` (including One-Push TMS → TranZfort overflow and TranZfort Supplier login on `app.zaftys.com`) is **live today**. `docs/code-writing-rules-dec-26.md` §1.5 has been updated to match production reality.
2. **Local NAN-C RAM Spec — LOCKED TO `4–32 GB RAM`:** `Pricing.tsx:260` & `src/lib/product-marketing.ts:30` already say **`4–32 GB RAM`**. Update all remaining **`4–12 GB RAM`** occurrences (`home-copy.ts:35`, `page-seo.ts:148`, `AgenticSurfacesBand.tsx:32`, `use-cases-data.ts:522`, `schema.ts:336`, `blog-post-nan-c-ai.ts:33`) to **`4–32 GB RAM`** and import from `product-marketing.ts`.
3. **Unverified `"10-24%"` Brokerage Margin Claim:** Violates `code-writing-rules-dec-26.md` §1.5 (*"Zero Unverified Claims"*). Appears in `src/lib/home-copy.ts:51`, `src/components/blog/BlogPostLayout.tsx:106`, and `src/lib/use-cases-data.ts:208,212`. Either cite an attributable source/methodology or replace with factual commission wording (`0% commission on booked loads`).
4. **`/login` vs `app.zaftys.com` UX:** Since `app.zaftys.com` is live, make `"Sign in at app.zaftys.com"` the primary action on `/login` rather than routing a mock email/password form to `/login/activate` (keep `/login/activate` clearly labeled for *new workspace verification*).

### 2.8 Technical SEO, Build Scripts, Deploy Hygiene & CWV Bugs
1. **Homepage H1 Missing Word Spaces (`HomeHeroSection.tsx:50-56`):** Rendering `hero.h1` as three adjacent `<span className="block">` nodes without trailing whitespace makes raw DOM text extract as **`Real Freight.Global AI TMS.Zero Commissions.`** (verified live!). Add `{" "}` between spans.
2. **Broken Build/Verification Scripts:**
   - `scripts/prerender.mjs:21` hardcodes stale `HOME_TITLE = "ZAFTYS | Contract Logistics & Agentic Transport OS India"` — breaking its title-change guard (`waitForPage`).
   - `scripts/verify-dist-seo.mjs:24` asserts that exact same stale title, so it **fails against current `dist/index.html`**, and it is **not even wired into `package.json` or `.github/workflows/deploy.yml`**!
   - `index.html:7-8` (`ZAFTYS | Domestic 3PL, Brokerage & Global AI TMS (Domestic + EXIM)`) mismatches `pageSeo.home` (`ZAFTYS | 3PL, Freight Brokerage & Global AI TMS (Dom + EXIM)`).
3. **Deploy Workflow Hygiene (`.github/workflows/deploy.yml`):**
   - `extract-deploy.php` extracts `deploy.zip` over `public_html` without deleting retired directories or stale hashed `assets/*.js`, causing dead files to accumulate on Hostinger over time.
   - An empty/junk **`public/media/_tmp/`** folder is being copied into `dist/media/_tmp/` and deployed!
   - Local `dist/` was missing `dist/network/transporter-network/index.html` (124 built files vs 125 sitemap URLs; live `/network/transporter-network` returned `200` cleanly, so verify CI prerender output count equals `sitemap.xml` URL count on every build).
4. **Severe `.webm` Video Bloat (~18 MB in `public/media/`):**
   - `code-writing-rules-dec-26.md` §1.5 caps motion loops at **180–400 KB**.
   - Actual sizes in `public/media/`: `agent-chat-desktop.webm` (**3.15 MB**), `tms-ops-overview.webm` (**3.15 MB**), `tms-nan-c-approve.webm` (**2.97 MB**), `agent-chat-mobile.webm` (**1.37 MB**), `use-case-brokerage-overflow-network.webm` (**1.21 MB**), `use-case-multi-branch-dispatch.webm` (**1.21 MB**), `tms-dispatch.webm` (**1.20 MB**), `use-case-sme-transporters.webm` (**1.14 MB**), `use-case-bilty-billing-operations.webm` (**914 KB**), `tms-print-studio.webm` (**837 KB**). Re-encode at 720p/15fps/CRF 34–38 to get under 400 KB each.
5. **Locale, OG Images, Heading Hierarchy & Thin Pages:**
   - **Global Market Reports (`/reports`, `/reports/*`) emit `og:locale="en_IN"`** instead of `en_US`, with 196–200 char meta descriptions.
   - **75 of 124 pages reuse default `/og-image.png`** (including `/pricing`, `/zaftys-tms`, `/nan-c`, `/free-tools`, all 14 tools, all 7 corridors, all 6 use cases). Creating dedicated OG cards for flagship commercial + tool pages improves social/LinkedIn/WhatsApp CTR.
   - **Skipped heading level on `/contact` (`src/pages/Contact.tsx:239`):** Jumps `<h1>` → `<h3>` (`Headquarters`, `Phone Support`, `Email Us`) with no `<h2>` parent.
   - **Thin pages (<300 words in `<main>`):** `/resources` (132 words), `/careers` (235 words), `/legal-notice` (255 words), `/contact` (274 words).
   - **`SEO.tsx:63` unsafe canonical fallback:** If `canonical` is omitted on an indexable page, it silently defaults to `https://zaftys.com/` (the homepage!). Make `canonical` required (unless `noindex` is true).
   - **`sitemap-core.xml` `lastmod` churn:** `generate-sitemap.mjs:30-35` derives one shared `marketingLastmod` from `App.tsx`/`page-seo.ts` mtime, stamping all 59 core URLs with the latest build date on every touch.
   - **Stale doc count:** `docs/code-writing-rules-dec-26.md` says `"27 live blog slugs"`; actual count is **47** (125 total sitemap URLs).

### 2.9 Titles & Meta Descriptions Audit (All 124 Built Pages)
Rule (`code-writing-rules-dec-26.md`): title ≤ 60 chars ending in `| ZAFTYS` (single brand mention); description ≤ 155 chars.
- **43 non-blog/non-report pages flagged** (full list in Appendix A):
  - **Missing `| ZAFTYS` suffix (4):** `/intelligence/analytics`, `/zaftys-tms/apis`, `/zaftys-tms/fleet-management`, `/zaftys-tms/tracking` (plus `/` brand-first by design).
  - **Duplicate brand in title (3):** `/zaftys-tms` (`ZAFTYS TMS | ... | ZAFTYS`), `/careers`, `/contact`.
  - **Severe over-length titles:** `/use-cases/return-load-truckers` (76), `/tools/cbm-dim-weight-calculator` (75), `/tools/freight-class-density-calculator` (69), `/tools/landed-cost-lcl-fcl-calculator` (67), `/tools/packing-list-generator` (67), `/pricing` (65), and 7 of 8 India `/free-tools/*` pages (64–67).
  - **Severe over-length descriptions:** `/use-cases/sme-transporters` (**223**), `/free-tools` (**188**), `/intelligence/analytics` (**180**), `/industries/coal-mining` (**177**), `/zaftys-tms/apis` (**177**), `/zaftys-tms/fleet-management` (**175**), `/pricing` (**166**), `/` (**164**).
- **11 of 47 blog posts flagged** — notably **all 10 Dec 2026 Global EXIM blog posts** exceed 60 chars (61–69 chars)! (Full list in Appendix B.)
- **2 of 2 market reports flagged** — `/reports/digital-freight-matching-market-2027-2036` (T68, D200) and `/reports/global-logistics-market-2027-2036` (T60, D196).

---

## 3. Marketing Copy & Positioning Recommendations

### 3.1 Solve Homepage Identity Overload (Clear Audience Paths)
Right now the `/` hero tries to pitch an Amravati 3PL desk, an Indian trucker load board, and a global USD EXIM AI TMS in one headline. Split the journey cleanly:

| Audience | Primary Landing Path | Lead Promise | Currency |
|---|---|---|---|
| Indian fleet owner / transport office | `/` hero + `/zaftys-tms` | "Free bilty, dispatch & GST billing software for transporters. Offline local AI." | USD (`$0` Solo / `$79` Team) |
| Indian trucker / shipper (load board) | `/network/tranzfort` | "0% commission load board. Post 20 loads/day free. Find direct return loads." | `$0` / Always Free |
| Industrial shipper (plant freight) | `/logistics`, `/industries/*`, `/logistics/corridors/*` | "Own trucks on named industrial corridors. One desk from gate to POD." | Custom freight quote |
| Global EXIM shipper / forwarder | **New `/exim-tms`** + `/tools/*` | "Free EXIM AI TMS: DCSA 3.0 & ONE Record tracking, Commercial Invoice & Packing List." | USD (`$0` Solo / `$179` Team) |

- **Homepage H1 option:** Keep a clear, scannable H1 with proper word spacing (`"Real Freight. Global AI TMS. Zero Commissions."`) and separate **India 3PL & TranZfort** from **Global EXIM AI TMS** into clearly scoped bands below the fold (with `/exim-tms` for international buyers).
- **Pricing UX (100% USD Locked):** Keep all TMS pricing strictly in USD (`$0` Solo / `$79` Dom Team / `$179` EXIM Team / `$399` & `$649` Enterprise) across every page, banner, blog, and JSON-LD block.

### 3.2 Lock One Canonical Commission Claim (in `src/lib/constants.ts`)
> *"TranZfort: free to list and search. 0% commission on loads booked through the app. Post up to 20 free loads a day (2–30 day validity)."*

Reuse this exact constant across Home, `/about`, `/pricing`, `/network/tranzfort`, `/use-cases/*`, and blog CTAs. Cross-check against `/terms` before claiming `"zero forced memberships"` or `"zero booking fees"`.

### 3.3 Reduce Conversion Friction (Without Violating Truth Locks)
- **India:** Keep WhatsApp verification as the primary CTA; add a prefilled WhatsApp template (already done) and specify desk response hours (e.g., Mon–Sat IST business hours).
- **Global EXIM:** Buyers seeing `$79` / `$179` USD won't WhatsApp an Indian number before seeing the product. Add a **zero-login interactive clickable walkthrough / read-only sandbox** (sample Ocean + Air shipment, Print Studio preview, NAN-C prompt replay) or a crisp 90-second product tour video right on `/zaftys-tms`, `/exim-tms`, and `/pricing`.
- **Free Tools → TMS Funnel:** Add a post-calculation CTA inside all 14 tools: *"Save this calculation / auto-number LRs in your free $0 Solo ZAFTYS TMS account"*.

### 3.4 Verifiable Trust Proof (Zero Fabricated Metrics)
Strictly honoring `code-writing-rules-dec-26.md` §1.5 (no fake fleet counts, client logos, or invented testimonials):
1. **Captioned product screenshots / short <400 KB WebM clips** on `/zaftys-tms`, `/documents`, `/nan-c`, and `/network/tranzfort`.
2. **Downloadable sample PDFs** generated from your own tools (1 Sample GST LR/Bilty 3-Copy PDF, 1 Sample Commercial Invoice + Packing List PDF) — boosts conversion AND earns backlinks.
3. **Live Google Play rating/install badge** for TranZfort once rating/install count is meaningful (pulled factually from the live Play Store listing).
4. **1–2 anonymised real corridor case notes** (e.g., Vidarbha–Gujarat move showing actual TAT/detention workflow grounded in `zaftys-intelligence-methodology.md`).

### 3.5 High-Impact Title & Meta Description Rewrites (≤ 60 / ≤ 155 chars)

| Page | Current Title (Chars) | Proposed Title (≤60) | Proposed Meta Description (≤155) |
|---|---|---|---|
| `/zaftys-tms` | `ZAFTYS TMS \| Free Domestic & International EXIM AI TMS \| ZAFTYS` (63, dup brand) | **`Free TMS Software India: Bilty, Dispatch & Billing \| ZAFTYS`** (59) | `Free transport management software for fleets: LR/bilty, dispatch, e-Way Bill alerts, GST billing, Tally export & offline NAN-C AI. Scale with 5-seat Team.` (155) |
| `/pricing` | `Pricing \| Free Domestic & International EXIM AI TMS ($0) \| ZAFTYS` (65) | **`TMS Pricing: $0 Free Solo & Flat Team Plans \| ZAFTYS`** (53) | `Flat-fee TMS pricing with 0% per-trip commission. Start $0 Solo forever with local NAN-C AI, or scale to 5-seat Domestic ($79) & EXIM ($179) Team plans.` (152) |
| `/nan-c` | `NAN-C \| Free Local & Agentic Supply Chain AI Copilot \| ZAFTYS` (61) | **`NAN-C: Free Offline AI for Logistics & Bilty OCR \| ZAFTYS`** (57) | `Run local supply chain AI on 4-32 GB RAM devices at $0 token cost: Bilty/POD OCR, dispatch drafts & approvals. Cloud AI + BYOK included on Team plans.` (150) |
| `/free-tools` | `Free Logistics Tools & Calculators: India & Global \| ZAFTYS` (58, desc 188) | **`14 Free Logistics Tools: LR Bilty, e-Way Bill, CBM \| ZAFTYS`** (58) | `14 free browser-local logistics tools (no login): LR/Bilty PDF maker, e-Way Bill validity, axle GVW, 32ft load, CBM/DIM weight, commercial invoice & packing list.` (154 — trim to 150: drop `32ft load, `) |
| `/network/tranzfort` | `TranZfort App \| Free Truck & Load Marketplace India \| ZAFTYS` (60) | **`TranZfort: 0% Commission Load Board App India \| ZAFTYS`** (55) | `Free load board for Indian truckers & shippers. 0% commission on booked loads, 20 free load posts/day (2-30 day validity), direct chat & booking approvals.` (155) |
| `/use-cases/return-load-truckers` | `Free Return Load App for Truckers India \| 0% Commission \| TranZfort \| ZAFTYS` (76) | **`Free Return Load App for Truckers India \| ZAFTYS`** (49) | `Find direct FTL return loads in India with 0% commission on TranZfort. No broker cuts, 20 free loads/day, in-app chat, and Hindi/English voice read-aloud.` (152) |
| `/use-cases/sme-transporters` | OK (47), desc **223** | Keep title | `Replace WhatsApp and Excel with ZAFTYS TMS for 10-50 truck transporters: A4/thermal LR bilty printing, party vs hire ledgers, ePOD, and Tally export.` (149) |
| `/zaftys-tms/apis` | `ZAFTYS TMS Logistics APIs India \| ERP Integrations` (no suffix, desc 177) | **`Logistics APIs & Tally/ERP Integration \| ZAFTYS`** (48) | `Connect ZAFTYS TMS to Tally, SAP, weighbridges, and carrier tracking APIs (DCSA v3.0 & IATA ONE Record) with clean webhooks and zero per-container markup.` (154) |
| `/zaftys-tms/fleet-management` | `ZAFTYS TMS Fleet Management India \| Vehicles and Drivers` (no suffix, desc 175) | **`Fleet Management Software India: RC & Expenses \| ZAFTYS`** (55) | `Manage vehicles, driver advances, trip P&L, diesel efficiency, RC/permit expiry alerts, and maintenance logs inside ZAFTYS TMS with offline local NAN-C AI.` (155) |
| `/zaftys-tms/tracking` | `ZAFTYS TMS Shipment Tracking India \| Live Visibility` (no suffix) | **`Live Shipment & Truck Tracking Software \| ZAFTYS`** (49) | `Track domestic FTL trucks and global Ocean/Air legs from gate-in to ePOD. Combine GPS, FASTag/ULIP checkpoints, and DCSA carrier milestones in one view.` (152) |
| `/intelligence/analytics` | `ZAFTYS Analytics India \| Operations Transportation Data` (no suffix, desc 180) | **`Freight & Fleet Operations Analytics India \| ZAFTYS`** (52) | `Track lane TAT, plant detention, empty-return km, cost per km, and carrier OTIF inside ZAFTYS Analytics—built directly from live dispatch and ePOD logs.` (152) |

---

## 4. Keyword Strategy & Content Gaps

| Tier | High-Value Keyword Cluster | Target Page | Current Codebase Gap | Recommended Action |
|---|---|---|---|---|
| **1 — Utility Tools (Fast Wins)** | `free online lr bilty maker pdf`, `lorry receipt format pdf`, `gst bilty software free` | `/free-tools/lr-bilty-generator`, `/documents` | Desc 156; body & JSON-LD still say `₹2,999/mo`; no downloadable sample PDF. | Trim desc ≤155; sync pricing; add `"Lorry Receipt (LR) Format PDF"` H2 + downloadable sample PDF. |
| **1 — Utility Tools** | `e-way bill validity calculator`, `odc 20 km calculator` | `/free-tools/eway-bill-validity-calculator` | Title 66; mixes `₹2,999/mo` (body + banner) with `$79/mo` (sidebar). | Shorten title to `e-Way Bill Validity Calculator (200 & 20 km ODC) \| ZAFTYS` (58); sync pricing & banner. |
| **1 — Utility Tools** | `cbm calculator air ocean`, `chargeable weight calculator`, `dim weight calculator` | `/tools/cbm-dim-weight-calculator` | Title **75** (truncated in SERPs). | Shorten to `Free CBM & Chargeable / DIM Weight Calculator \| ZAFTYS` (54). |
| **1 — Utility Tools** | `free commercial invoice generator pdf`, `export packing list generator zero watermark` | `/tools/commercial-invoice-generator`, `/tools/packing-list-generator` | Titles 63 & 67; default `/og-image.png`. | Shorten titles ≤60; add custom OG previews + sample PDFs. |
| **1 — Utility Tools** | `32 ft container truck load calculator`, `sxl vs mxl`, `axle load limit calculator morth`, `nmfc freight class calculator 2026` | `/free-tools/32ft-*`, `/free-tools/axle-load-*`, `/tools/freight-class-*` | Titles 66–69; axle tool mixes `₹2,999` + `$79`. | Shorten all tool titles ≤60; sync pricing CTAs. |
| **2 — 2026 Regulatory Blue Ocean** | `section 393 tds on freight fy 2026-27`, `form 140 transporter tds`, `gta gst 18% forward charge 2026`, `fastag kyv 2026`, `e-way bill 360 day rule`, `morth odc permit portal` | 5 dedicated 2026 blogs | Strong E-E-A-T, **but** all 5 still show legacy `₹2,999/mo` CTAs alongside `$79/mo` sidebars. | Sync pricing CTAs; add visible `"Last reviewed"` date matching schema `dateModified`. |
| **3 — High-Intent Software (Money)** | `free tms software india`, `transport management software india`, `transport bilty software`, `flat fee tms india`, `multi branch transport software` | `/zaftys-tms`, `/pricing`, `/use-cases/*`, TCO blog | **`/zaftys-tms` title & H1 miss these exact search terms**; TCO blog contradicts itself (`₹2,999` vs `$79`); zero comparison pages. | Apply §3.5 title/H1 updates; resolve INR vs USD pricing; build `/compare/*` pages. |
| **3 — Marketplace & Global AI** | `0 commission load board india`, `free return load app truckers`, `free exim tms`, `offline local ai logistics`, `byok tms` | `/network/tranzfort`, `/use-cases/return-load-truckers`, `/nan-c`, **new `/exim-tms`** | Return-load title is 76 chars; EXIM TMS lacks its own clean USD landing page. | Shorten title; launch `/exim-tms` to separate global USD buyers from Amravati 3PL copy. |
| **4 — Global EXIM Blogs** | `lcl vs fcl break even`, `ocean freight surcharges gri baf thc`, `demurrage vs detention fmc 30 day`, `eur epal vs gma 48x40` | 10 Dec 2026 EXIM blogs | **All 10 titles exceed 60 chars (61–69)**; 3 descriptions exceed 155 chars. | Trim all 10 titles ≤60 and 3 descriptions ≤155 (Appendix B). |
| **5 — Corridors & 3PL (Cashflow)** | `surat hazira to nagpur chandrapur transport`, `bellary to mumbai steel coil`, `raipur durg to nagpur`, `cement bulker dedicated fleet` | `/logistics/corridors/*`, `/industries/cement` | `/logistics/corridors` still says `₹2,999/mo`; 3 corridor descriptions >155; `/logistics/dedicated-fleet` repeats cards 4×. | Fix marquee 4× DOM; trim corridor titles/descs; sync pricing; add lane-prefilled quote CTAs. |

### Bottom-of-Funnel Pages to Build (Keep All Existing Slugs Unchanged)
1. **`/compare/zaftys-vs-superprocure`**, **`/compare/zaftys-vs-shipsy`**, **`/compare/zaftys-vs-tally-for-transport`**, **`/compare/tranzfort-vs-blackbuck-vahak`** — grounded strictly in dated, publicly sourced pricing models (per-truck / per-LR / commission vs flat-fee / 0%-commission).
2. **`/alternatives/tms-software-india`** — high-intent hub capturing `"Shipsy / SuperProcure / Tally transport alternatives"`.
3. **`/exim-tms`** — dedicated Global International EXIM AI TMS landing page (`en_US`, USD, DCSA 3.0 / IATA ONE Record / 3D Container Loading).
*(Register every new route across all 6 single-source files listed in `code-writing-rules-dec-26.md` §2.1.)*

---

## 5. Verified Strengths (Keep & Protect)

Confirmed clean across live `zaftys.com` AND all 124 prerendered HTML files:
- **Zero duplicate `<title>`, `<meta description>`, `<link canonical>`, or `og:title` tags** across all 124 pages; zero duplicate titles or descriptions across the entire site.
- **Zero invalid JSON-LD blocks**, zero `LocalBusiness` leakage onto Global EXIM `/tools/*` or global blogs, zero `BreadcrumbList` links pointing to redirects.
- **Zero broken images, zero missing media/OG files, zero `<img>` without `alt`, zero UTF-8 mojibake, zero broken `relatedSlugs` across all 47 blogs, and zero internal links pointing to legacy redirected aliases.**
- **Zero browser console errors** across all 15 live URLs tested.
- **True HTTP `404`** returned on unknown URLs (verified live).
- **Redirects working live:** `/nancy-ai` → `/nan-c`, `/tools` → `/free-tools`, and `http://` → `https://`.
- **Deep regulatory E-E-A-T** (CGST Rule 54(3), Rule 138(10), Notification 15/2025-CT, Income-tax Act 2025 Sec 393 & Form 140, MoRTH S.O. 3467(E), NMFC Docket 2025-1, US FMC 541.7) + **14 zero-login browser-local tools** forming a durable product-led SEO moat.

---

## 6. Prioritised Action Plan

### P0: Immediate Owner Decisions (Locked 2026-12-13) & GSC Cleanup
1. **Pricing lock — DONE:** **100% USD (`$`)** everywhere via a single `src/lib/pricing-config.ts` (purge all legacy `₹` SaaS/add-on copy, TCO chart, JSON-LD, and 4 banner visuals).
2. **Feature truth & RAM lock — DONE:** **`app.zaftys.com`** (One-Push Overflow + TranZfort Supplier SSO) confirmed **live**; local NAN-C target hardware locked to **`4–32 GB RAM`** (`docs/code-writing-rules-dec-26.md` updated).
3. **Google Search Console (to flush Gemini's stale sightings):**
   - Submit URL Inspection + Request Indexing on `/`, `/about`, `/contact`, `/zaftys-tms`, `/pricing`, `/nan-c`, `/free-tools`, and `https://zaftys.com/blog/dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan`.
   - Confirm `/nancy-ai`, `/tools`, and `http://zaftys.com/...` drop out of index via their live 301s.
   - Resubmit `https://zaftys.com/sitemap_index.xml` (or `sitemap.xml`).

### P1: Urgent Code & Asset Fixes (High ROI, Ready to Execute)
1. **Remove AI meta-speak on `/pricing`** (`src/pages/Pricing.tsx:332` — `"as currently published in this site's source"`).
2. **Fix all 8 `L₹` corruptions → `LRs `** across 6 blog posts in `src/lib/blog-data.ts` (§2.5).
3. **Fix Ad/Sponsor DOM pollution** in `src/components/ads/SmartAdSlot.tsx` (`aria-label="Sponsored sidebar placements"`, `ZAFTYS Ecosystem · 1/3`, 10× `ZAFTYS` badges, latent `Ad`/`Sponsored` fallback, client-only clones, `data-nosnippet`).
4. **Fix 4× Fleet Marquee DOM duplication** in `src/components/logistics/LogisticsServiceSection.tsx` (§2.4).
5. **Enforce 100% USD pricing across all 34 pages + 4 visual banners + 2 JSON-LD schemas:**
   - Create `src/lib/pricing-config.ts` and replace all ~60 hardcoded `₹2,999`/`₹25,000`/`₹299`/`₹499` SaaS/add-on strings (including recomputing `blog-exhibits-tms-tco.ts` for `$0` Solo / `$79/mo` Team).
   - **Regenerate the 4 visual banner files** (`public/images/banners/tms-card.jpg`, `tms-wide.png`, `tms-card.mp4`, `tms-wide.mp4`) so they show `$0 Solo / $79 Team` instead of `₹2,999/mo`.
6. **Standardize RAM spec to `4–32 GB RAM`** across `home-copy.ts`, `page-seo.ts`, `AgenticSurfacesBand.tsx`, `use-cases-data.ts`, `schema.ts`, and `blog-post-nan-c-ai.ts`.
7. **Fix stale tool counts & deleted calculator reference:**
   - Update `"8 Free Logistics Tools"` → `"14 Free Logistics Tools"` across all 10 locations (`home-copy.ts`, `Resources.tsx` using `freeToolsCatalog.length + globalToolsCatalog.length`, `Documents.tsx`, `MarketReports.tsx`, `UseCases.tsx`, NAN-C blog).
   - Remove **`"& GTA GST calculators"`** from `src/lib/home-copy.ts:59`.
   - Fix duplicate hero buttons on `src/pages/Resources.tsx:72-81` and expand `/resources` above 300 words.
8. **Fix Homepage H1 spacing (`HomeHeroSection.tsx:52`)**, `/contact` skipped heading `h1 → h3` (`Contact.tsx:239`), `og:locale="en_US"` on `/reports*`, and make `SEO.tsx` `canonical` required.
9. **Title & Meta Description cleanup pass:** Fix all 43 non-blog pages (Appendix A), all 11 blogs (Appendix B — especially all 10 Global EXIM posts), and both market reports. Apply §3.5 keyword-targeted rewrites for `/zaftys-tms`, `/pricing`, `/nan-c`, `/free-tools`, `/network/tranzfort`, and `/use-cases/return-load-truckers`.
10. **Remove or cite the unverified `"10-24%"` claim** (`home-copy.ts:51`, `BlogPostLayout.tsx:106`, `use-cases-data.ts:208,212`).
11. **Repair build/SEO gates & remove junk:**
    - Sync `HOME_TITLE` in `scripts/prerender.mjs:21`, `scripts/verify-dist-seo.mjs:24`, and `index.html:7-8` with `pageSeo.home`.
    - Delete `public/media/_tmp/` and add `npm run verify:seo` (`scripts/verify-dist-seo.mjs`) to `deploy.yml`, failing CI on: `L₹`, `"this site's source"`, `₹` SaaS prices, `4–12 GB` RAM drift, titles >60 / descriptions >155, missing `| ZAFTYS` suffix, duplicate brand in title, prerender count ≠ sitemap URL count (catches missing `/network/transporter-network` locally!), and `>400 KB` `.webm` assets.

### P2: Marketing, Conversion & Growth
1. Re-encode the 10 bloated `.webm` videos in `public/media/` from 837 KB–3.15 MB down to ≤400 KB each (~14+ MB saved).
2. Create dedicated `/og-image` social cards for top commercial & tool pages (`/pricing`, `/zaftys-tms`, `/nan-c`, `/free-tools`, top calculators).
3. Launch `/exim-tms` (Global USD landing page) + bottom-of-funnel `/compare/*` and `/alternatives/tms-software-india` pages (§4).
4. Add interactive read-only product tour / sandbox + downloadable sample LR/Bilty and Commercial Invoice PDFs (§3.3–3.4).
5. Enrich corridor pages with transit time bands, body-class fit, backhaul context, and lane-prefilled quote forms.

### P3: Ongoing Hygiene
- Per-page real `lastmod` dates in `sitemap-core.xml` instead of shared `App.tsx` mtime.
- Update `.github/workflows/deploy.yml` (`extract-deploy.php`) to clean retired static files/old `assets/` chunks safely during deploys.
- Update `docs/code-writing-rules-dec-26.md` (47 blog slugs, Zone B classification of `/free-tools` & `/tools/*`, and verified One-Push / SSO status).
- Add `Disallow: /reports/*/read` to `public/robots.txt` alongside the `.htaccess` `X-Robots-Tag: noindex`.

---

## Appendix A: Non-Blog Title & Description Flags (`dist/`, 43 Pages)

`T` = decoded title > 60 chars · `D` = decoded description > 155 chars · `nosuffix` = missing `| ZAFTYS` · `dupbrand` = `ZAFTYS` repeated twice.

```text
/                                              [D164, brand-first by design]
/careers                                       [dupbrand]
/contact                                       [dupbrand]
/documents                                     [D160]
/free-tools                                    [D188]
/free-tools/32ft-container-load-calculator     [T66]
/free-tools/axle-load-gvw-calculator           [T66, D157]
/free-tools/diesel-escalation-calculator       [T67, D156]
/free-tools/eway-bill-validity-calculator      [T66]
/free-tools/freight-rate-calculator            [T65]
/free-tools/lr-bilty-generator                 [D156]
/free-tools/odc-permit-trailer-matcher         [T64]
/free-tools/trip-profit-calculator             [T66]
/industries/chemicals                          [T63]
/industries/coal-mining                        [D177]
/industries/container-transport                [D163]
/industries/industrial-logistics               [T66]
/industries/manufacturing                      [D163]
/intelligence/analytics                        [D180, nosuffix]
/intelligence/market-intelligence              [D171]
/logistics/3pl-transportation                  [D158]
/logistics/container-transportation            [D160]
/logistics/corridors/mumbai-hazira-delhi-ncr   [D161]
/logistics/corridors/pune-nagpur-chandrapur    [D160]
/logistics/corridors/surat-hazira-nagpur-chandrapur [T65, D167]
/logistics/dedicated-fleet                     [D162]
/logistics/industrial-freight                  [T65]
/nan-c                                         [T61, D161]
/network/truck-capacity                        [T62]
/pricing                                       [T65, D166]
/tools/cbm-dim-weight-calculator               [T75]
/tools/commercial-invoice-generator            [T63]
/tools/container-pallet-load-calculator        [T65]
/tools/freight-class-density-calculator        [T69]
/tools/landed-cost-lcl-fcl-calculator          [T67]
/tools/packing-list-generator                  [T67]
/use-cases/industrial-shippers                 [D172]
/use-cases/return-load-truckers                [T76, D162]
/use-cases/sme-transporters                    [D223]
/zaftys-tms                                    [T63, D159, dupbrand]
/zaftys-tms/apis                               [D177, nosuffix]
/zaftys-tms/fleet-management                   [D175, nosuffix]
/zaftys-tms/tracking                           [nosuffix]
```

## Appendix B: Blog & Report Title / Description Flags (`dist/`, 13 Pages)

```text
/blog/chargeable-weight-vs-actual-weight-air-courier-lcl-formulas          [T65, D153]
/blog/commercial-invoice-packing-list-customs-hold-mistakes-guide          [T67, D152]
/blog/demurrage-vs-detention-vs-per-diem-free-time-dispute-guide           [T68, D150]
/blog/eur-epal-vs-gma-48x40-vs-iso-pallet-dimensions-container-fit         [T61, D153]
/blog/india-axle-load-gvw-limits-heavy-freight                             [T59, D157]
/blog/lcl-vs-fcl-shipping-cbm-break-even-destination-fees-guide            [T66, D159]
/blog/ltl-accessorial-fees-liftgate-limited-access-tonu-detention-guide    [T63, D152]
/blog/nmfc-freight-class-density-chart-ltl-reclassification-guide          [T66, D160]
/blog/ocean-freight-surcharges-decoded-gri-baf-caf-pss-thc-guide           [T67, D154]
/blog/shipping-container-dimensions-20ft-40ft-hc-53ft-dry-van-guide        [T69, D154]
/blog/tms-software-pricing-india-2026-3-year-tco-comparison                [T60, D158]
/reports/digital-freight-matching-market-2027-2036                         [T68, D200, en_IN]
/reports/global-logistics-market-2027-2036                                 [T60, D196, en_IN]
```

## Appendix C: Live URLs Verified in Pass 2 (2026-12-13)
All 15 URLs inspected live in Chromium on `https://zaftys.com` (0 console errors, 0 broken images):
`/` · `/pricing` · `/about` · `/zaftys-tms` · `/nancy-ai` (→ `/nan-c`) · `/tools` (→ `/free-tools`) · `/free-tools` · `/free-tools/eway-bill-validity-calculator` · `/logistics/dedicated-fleet` · `/blog/industrial-tms-control-stack-india` · `http://zaftys.com/blog/dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan` (→ `https://`) · `/contact` · `/nonexistent-audit-test-404` (HTTP `404`) · `/network/transporter-network` (`200`) · `/blog/tms-software-pricing-india-2026-3-year-tco-comparison` · `/use-cases/brokerage-overflow-network`.

*Remaining blind spots:* Live Search Console impression/CTR data, real-user Core Web Vitals (CrUX), backlink profiles, and Hostinger server-side `MAIL_CONTACT` secret routing require direct GSC/Hostinger access.


---

## 7. Next Phase — Free Tools Audit & Expansion Plan (Cross-Verified Against `free-toos-improvement.dec.md`)

**Source Brief Reviewed:** `c:\Users\marte\Desktop\free-toos-improvement.dec.md` (12 Dec 2026)  
**Scope:** Source-code audit of all **14 existing no-login tools** (8 India under `/free-tools/*` + 6 Global EXIM under `/tools/*`), separating **confirmed defects in code** from **product recommendations**, plus the phased roadmap for the next 6 US/Global dispatch workflows.

### 7.1 No-Login & Privacy Verification (Site-Wide Findings)
- **Zero-Login Verified (PASS):** None of the 14 tools require login, auth, or backend API calls (`0` `fetch()` / `XMLHttpRequest` calls across `src/pages/resources/*` and `src/pages/tools/*`). All 14 persist state locally via `useToolStorage` (`localStorage`).
- **CONFIRMED PRIVACY DEFECT #1 — Unmasked Microsoft Clarity Session Replay:** `src/lib/analytics.ts:115` loads Microsoft Clarity globally on all pages, including `/free-tools/*` and `/tools/*`, with **zero** `data-clarity-mask="true"` attributes anywhere in `src/`. User-entered GSTINs, party names, freight rates, and export invoices can be recorded in session replays, contradicting `"100% browser-local"` privacy claims.
- **CONFIRMED PRIVACY DEFECT #2 — Query-Param Financial Data Leaked to GA4 & `/api/` Visit Logs:** Cross-tool handoffs in `FreightRateCalculator.tsx`, `TripProfitCalculator.tsx`, `EwayBillValidityCalculator.tsx`, and `LrBiltyGenerator.tsx` pass `?revenue=...&diesel=...&toll=...&freight=...&ewayExpiry=...` in the URL. `src/App.tsx:134-136` sends `pathname + search` to `trackPageview()` (GA4) and `logVisit()` (`/api/`). Move handoffs to `sessionStorage` and strip query strings on tool routes from analytics/visit logs.
- **CONFIRMED QA GAP — Zero Automated Unit Tests:** The repository has **0** `*.test.ts` / `*.spec.ts` files and no test runner (`vitest`) in `package.json`. None of the 14 calculators have golden-fixture or boundary tests.

### 7.2 Confirmed Defects & Gaps Across All 14 Existing Tools

| # | Tool & Route | Status | Confirmed Code Defects & Gaps |
|---|---|---|---|
| 1 | **LR / Bilty PDF Maker** (`/free-tools/lr-bilty-generator`) | 🟡 Works, needs hardening | `lr-helpers.ts:115-166` hardcodes blanket `"Annexure V filed"` FCM declarations without user confirmation; derives intra/inter-state from GSTIN prefix alone without Place-of-Supply caveat; `localStorage` serial increment (`incrementLrNumber`) can collide across tabs/counters (needs disclosure); demo GSTIN/company needs a visible `SAMPLE` badge + 1-click `"Clear Sample Data"`. |
| 2 | **32ft Container & Truck Load** (`/free-tools/32ft-container-load-calculator`) | 🔴 Confirmed bugs | 1. **Verdict precedence bug (`calculators.ts:180-181`):** when `heightExceeds` is true AND `trucksNeeded > 1`, returns `"Multi-Truck"` instead of `"Height Exceeds"`, hiding physical impossibility.<br>2. **Area-sum heuristic (`calculators.ts:160`):** computes floor fill by summing `L × W` area instead of true 2D row/column grid placement (can claim wide cargo fits when only 1-wide fits physically). Needs true 2D grid check or explicit heuristic disclaimer. |
| 3 | **India Axle Load & GVW** (`/free-tools/axle-load-gvw-calculator`) | 🔴 Confirmed UX/logic gap | 1. **Reconciles `free-toos-improvement.dec.md` priority concern:** for `10w-3a`, default `gvwMt` is `28.0 MT` while `morthStatutoryCapMt` is `28.5 MT` (`calculators.ts:420-421,631`), causing the displayed `28.0 MT` cap to appear inconsistent with the `Default: 28.5 MT` placeholder.<br>2. **No per-axle group load check** (only checks total GVW).<br>3. Hardcodes `1.05` (5% tolerance) and Sec 194(1A) fine without noting conditional applicability / state enforcement differences. |
| 4 | **Diesel Escalation** (`/free-tools/diesel-escalation-calculator`) | 🟡 Minor gaps | Missing optional **cap / floor** inputs and a **one-way escalation toggle** (some contracts prohibit negative downward adjustment). |
| 5 | **Freight Rate & PTKM** (`/free-tools/freight-rate-calculator`) | 🟡 Clarity gaps | `emptyReturnBuffer = directCost * (emptyReturnPct / 100)` (`calculators.ts:890`) scales fixed days + crew + toll by `emptyReturnPct%` rather than explicit empty return km; needs formula disclosure next to result, separate deadhead km option, and explicit `"Margin on Revenue"` label (vs markup). |
| 6 | **e-Way Bill Validity** (`/free-tools/eway-bill-validity-calculator`) | 🟡 Minor bug | Pre-existing ESLint warning on `nowTick` in `useMemo` (`line 68`); needs explicit disclosure of the **180-day / 360-day extension cap** and non-road mode exceptions. (`ist-date.ts` timezone handling is solid.) |
| 7 | **ODC Permit & Trailer Matcher** (`/free-tools/odc-permit-trailer-matcher`) | 🟢 Mostly solid | Needs versioned circular date badge (`MoRTH 27 Oct 2025`), explicit `"Indicative check — confirm with MoRTH ODC portal & state PWD"` disclaimer, and golden tests for HT-1..HT-13 boundaries. |
| — | **GTA GST Calculator Route** (`/free-tools/gta-gst-rcm-calculator`) | 🟢 Confirmed intentional 301 | Intentionally deprecated and 301-redirected (`.htaccess:79`) to `/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide`. Do **not** restore as a calculator unless backed by a CA-reviewed decision table. |
| 8 | **Truck Trip Profit** (`/free-tools/trip-profit-calculator`) | 🔴 Confirmed math bugs | 1. **`returnScale` EMI double-scaling (`TripProfitCalculator.tsx:121-128`):** when `includeReturn = true`, scales `emiFixed`, `batta`, `toll`, and direct `diesel` by `1 + returnDistanceKm / distanceKm` — silently doubling fixed EMI if user entered full-cycle EMI.<br>2. **Return commission mode bug (`:148`):** `returnCommission` is always flat INR even when `commMode === "pct"`.<br>3. Missing deadhead km field and double-counting warning (driver salary inside `emiFixed` vs `batta`). |
| 9 | **Universal CBM & DIM Weight** (`/tools/cbm-dim-weight-calculator`) | 🟡 Minor gaps | Non-stackable slot height (`240 cm`, `line 52`) is hardcoded instead of user-editable/disclosed; add custom carrier DIM divisor override (e.g., 139 vs 166 vs 5000 vs custom). |
| 10 | **3D Container & Pallet Load** (`/tools/container-pallet-load-calculator`) | 🔴 Confirmed bugs | 1. **Unit-toggle rounding drift (`lines 129-142`):** mutates & rounds `boxL/W/H/Wt` in place on every metric ↔ imperial toggle.<br>2. **Missing door-opening check** (40ft HC internal height 269 cm vs door ~258 cm).<br>3. Single-SKU only; label heuristic packing clearly. |
| 11 | **US NMFC Freight Class** (`/tools/freight-class-density-calculator`) | 🟡 Compliance caveat | Implements NMFC Docket 2025-1 13-tier density scale cleanly, but needs a prominent warning that **density alone does not determine class** when handling, stowability, or liability rules apply (verify against NMFTA ClassIT). |
| 12 | **LCL vs FCL Landed Cost** (`/tools/landed-cost-lcl-fcl-calculator`) | 🔴 Confirmed bugs | 1. **Dead imperial unit toggle (`lines 25, 80`):** `unitSystem` toggles in UI but never converts `cbm` or `weightKg`.<br>2. **Multi-20ft omission (`lines 111-114`):** heavy cargo (>26,700 kg, >28 CBM) jumps to `2× 40ft FCL` without evaluating `2× 20ft FCL`.<br>3. `0%` duty/VAT silently computes `$0` without distinguishing `"duty-free"` vs `"not entered"`. |
| 13 | **Commercial Invoice Generator** (`/tools/commercial-invoice-generator`) | 🟡 UX/Template gaps | `unitSystem` toggle is unused; pre-filled sample Tax IDs (`NL823456789B01`, `EIN 94-3829104`) need a visible `SAMPLE` banner + `"Clear Sample Data"` button; add `"Template only — verify HS codes & customs rules"` disclaimer inside the printed PDF. |
| 14 | **Export Packing List Generator** (`/tools/packing-list-generator`) | 🔴 Confirmed bugs | 1. **`sessionStorage` overwrite loop (`lines 85-122`):** importing from Commercial Invoice never clears `EXIM_DOC_DRAFT_KEY`, so every page refresh overwrites the user's edited packing rows with hardcoded `15 kg / 60×40×40` defaults!<br>2. **Unit-toggle rounding drift (`lines 124-136`):** mutates & rounds dimensions/weights on every metric ↔ imperial switch. |

---

### 7.3 Phased Task Plan (Next Phase: Phase 3A → 3C)

#### Phase 3A — Fix All 14 Existing Tools, Privacy & Automated Tests (P1 — Do First)
1. **Privacy & No-Login Hardening:**
   - Add `data-clarity-mask="true"` to tool forms/outputs in `ToolPageLayout.tsx` and `GlobalToolShell.tsx`.
   - Migrate India cross-tool handoffs from URL query params to `sessionStorage` (one-time consume + clear) and strip query params from `trackPageview`/`logVisit` on `/free-tools/*` and `/tools/*`.
   - Add a 1-click `"Clear Sample Data"` button + `"Export / Import JSON"` local backup control in `ToolActionBar.tsx`.
2. **Test Infrastructure & Golden Fixtures:**
   - Add `vitest` (`npm run test`) and extract pure calculation modules (`src/lib/tools/global-calculators.ts`) for all 6 Global EXIM tools alongside `calculators.ts` and `lr-helpers.ts`.
   - Write golden-fixture + boundary unit tests (zero, negative, exact limits, unit round-trips, rounding, no double-counting) for all 14 tools and wire `npm run test` into `.github/workflows/deploy.yml`.
3. **Fix All Confirmed Tool Defects (§7.2):**
   - **32ft Load:** fix `Height Exceeds` verdict precedence; upgrade floor-fit check to 2D grid placement or explicit heuristic warning.
   - **Axle/GVW:** reconcile `28.0 MT` RC default vs `28.5 MT` MoRTH ceiling UI labels; add optional per-axle-group check; add conditional legal/tolerance disclaimer.
   - **Trip Profit:** fix `returnScale` EMI double-scaling & `returnCommission` `%` mode; add deadhead/repositioning km and double-counting warning.
   - **Container Load & Packing List:** store canonical metric internally (eliminate unit-toggle rounding drift); add container door-opening check; clear `EXIM_DOC_DRAFT_KEY` after single-consume import.
   - **Landed Cost:** wire imperial `CFT / lbs` conversion cleanly (or hide unused unit toggle); compare `2× 20ft FCL` vs `2× 40ft FCL`; flag blank/zero duty rate for verification.
   - **Diesel / e-Way / CBM / NMFC / LR / Commercial Invoice:** add cap/floor & one-way toggle on Diesel; fix `nowTick` hook warning + 180/360-day note on e-Way; add custom DIM divisor & editable non-stackable height on CBM; add NMFTA density-only warning on NMFC; add `SAMPLE` markers & legal-review disclaimers on LR/Bilty and Commercial Invoice PDFs.
4. **Unified `/free-tools` Directory Polish:**
   - Add market filter chips (`India`, `US`, `Canada`, `UK`, `EU`, `Global`), `"Popular Tasks"` quick-paths, and `"Last Reviewed"` date badges on regulatory tools.

#### Phase 3B — Shared Dispatch Load Model & 6 New No-Login US/Global Dispatcher Tools (COMPLETED 2026-12-13)
Built shared browser-local `SharedDispatchLoad` store & pure calculation library (`src/lib/tools/dispatch-calculators.ts`) and launched all 6 zero-login dispatcher tools (total live free tools: **20** — 8 India + 12 Global/US; total prerendered sitemap routes: **137/137**, **14/14** unit tests passing, `verify:seo` passing across all 137 routes):
1. **`/tools/load-comparison-calculator`** — Load Comparison & Best Load Picker (`src/pages/tools/LoadComparisonCalculator.tsx`).
2. **`/tools/detention-layover-calculator`** — Detention, Layover & TONU Calculator (`src/pages/tools/DetentionLayoverCalculator.tsx`).
3. **`/tools/fuel-surcharge-calculator`** — Contract Fuel Surcharge (FSC) Calculator (`src/pages/tools/FuelSurchargeCalculator.tsx`).
4. **`/tools/rate-confirmation-generator`** — Free Rate Confirmation Generator (PDF) (`src/pages/tools/RateConfirmationGenerator.tsx`).
5. **`/tools/broker-carrier-verification`** — Broker & Carrier Verification Checklist (`src/pages/tools/BrokerCarrierVerification.tsx`).
6. **`/tools/pod-invoice-checklist`** — POD & Freight Invoice Packet Checker (`src/pages/tools/PodInvoiceChecklist.tsx`).

#### Phase 3C — Extended Dispatch Economics & Compliance Expansion (4 Economics Tools COMPLETED 2026-12-13)
Built and wired all 4 zero-login pure-math dispatch economics calculators (total live free tools: **24** — 8 India + 16 Global/US; total prerendered sitemap routes: **141/141**, **18/18** unit tests passing, `verify:seo` passing across all 141 routes; P3 hygiene completed including `extract-deploy.php` stale asset pruning and per-tool `lastmod` dates):
1. **`/tools/dispatch-fee-calculator`** — Dispatch Fee & ROI Calculator (`src/pages/tools/DispatchFeeCalculator.tsx`).
2. **`/tools/driver-pay-settlement-calculator`** — Driver Pay & Weekly Settlement Calculator (`src/pages/tools/DriverPaySettlementCalculator.tsx`).
3. **`/tools/freight-factoring-calculator`** — Freight Factoring Cost & Cashflow Calculator (`src/pages/tools/FreightFactoringCalculator.tsx`).
4. **`/tools/weekly-dispatch-planner`** — Weekly Truck Dispatch & Revenue Planner (`src/pages/tools/WeeklyDispatchPlanner.tsx`).
- *Deferred (legal-sign-off gated):* Jurisdiction-reviewed IFTA / Driver Hours (HOS) planners — build only with dated official rule tables and legal sign-off.


---

## 8. Microscopic One-by-One Audit of All 24 Free Tools (2026-12-13)

> **Scope Note:** All **24 live browser-local tools** (8 India tools under `/free-tools/*` + 6 Global EXIM tools + 10 Global/US Dispatch tools under `/tools/*`) were audited line-by-line in source code AND empirically probed in headless Chromium (`dist/`, 1280px desktop + 375px mobile). Every tool rendered with **0 JS console errors** and **0 px mobile horizontal overflow**, but the deep audit uncovered **severe visual contrast breakage, input UX traps, math/compliance bugs, hidden/dead fields, and PDF export defects** detailed below.

### 8.1 Systemic Cross-Cutting Issues (Shared Across Multiple / All 24 Tools)

1. **CRITICAL — Dark Chassis vs. Light-Mode Markup (1.04:1 Unreadable Labels on Tools #18–#24):**
   - `ToolPageLayout.tsx:236–253` wraps every tool inside `.hw-workbench-canvas.hw-tool-housing` (`src/index.css:694–739`, dark `#151b26`), and `src/index.css:987–999` forces all inputs/selects/textareas to `#0a0f18 !important` with `#f8fafc !important` text.
   - Tools **#18–#24** (`RateConfirmationGenerator`, `BrokerCarrierVerification`, `PodInvoiceChecklist`, `DispatchFeeCalculator`, `DriverPaySettlementCalculator`, `FreightFactoringCalculator`, `WeeklyDispatchPlanner`) were written with light-mode `text-navy` (`#0d1e3a`) labels directly on `#151b26` (**empirically measured at `1.04:1` WCAG contrast — virtually invisible** across **40 labels/headings**, including 100% of labels on Tools #21 and #23) plus stark `bg-white` cards punctured by forced `#0a0f18` inputs.
2. **CRITICAL — Broken Browser Print (`Ctrl+P`) Across All 24 Tools (`src/index.css:1022–1041`):**
   - `@media print` forces `.hw-workbench-canvas`, `.hw-chassis`, `.hw-module`, `.hw-well`, and `.hw-lcd-panel` to `background: #ffffff !important` **without overriding Tailwind `text-white` / `text-slate-100/200/300`** -> **invisible white text on white paper**. `.hw-meter-*` tiles (`src/index.css:786–832`) are omitted from the print background reset and print as solid dark blocks.
3. **CRITICAL — Broken Number Input UX Across 23 of 24 Tools (Sticky-0, Sticky-Fallback, Decimal Wipe, Wheel Mutation, 205 Unlabeled Inputs):**
   - **Sticky-0 / Sticky-Fallback trap:** `Number(e.target.value) || 0` (and worse: `|| 30` on Factoring Net Days, `|| 0.05` on FSC band step, `|| 1` on ODC Distance / Trucks / Max Layers) prevents clearing an input to type a new number (`30` → backspace → snaps to `30` → typing `15` produces `3015`).
   - **Decimal wipe trap:** `value={x || ""}` wipes `"0."` immediately back to `""` (`Number("0.") === 0`), blocking typing `0.5 MT`, `0.65 $/mi`, or `0.8 km/L`.
   - **No `onWheel` blur guard** on `<input type="number">` (scrolling the page over a focused input mutates freight rates/weights).
   - **205 of 206 inputs across Tools #1–#6 and #8–#17 lack `<label htmlFor>` / wrapper `<label>` / `aria-label`** (empirically verified in Chromium; breaks WCAG 2.1 and click-to-focus).
   - **Fix strategy:** Build one shared `<ToolNumberInput>` component holding string draft state while focused, `inputMode="decimal"`, `onWheel` blur protection, explicit `min`/`max` inline validation, and required `id`/`htmlFor`.
4. **CRITICAL — PDF Export Engine Defects (`src/lib/tools/tool-pdf.ts`):**
   - **Wrong timezone & footer on all 16 Global/US tools (`:42–43, 72, 149`):** Defaults to `IST` and `zaftys.com/free-tools`. None of Tools #9–#24 pass `timezone: "UTC"` or `footerUrl: "zaftys.com/tools"`.
   - **Unicode / WinAnsi mojibake (`:23–31`):** `sanitizePdfText` misses `\u202F` (narrow no-break space from `en-IN` `AM`/`PM` in Tool #6), Greek `Δ` (Tool #17), and international non-WinAnsi characters (Turkish, Polish, Arabic, Cyrillic, CJK in Tools #13 & #14, which don't call `sanitizePdfText` at all).
   - **Silent truncation & overlap (`:54, 60, 66, 77, 95`):** `titleLines[0]` / `subLines[0]` drop wrapped 2nd lines; long `badge` strings collide with the right-aligned timestamp at `y = 24.5`; long section headings aren't wrapped; unsanitized filenames in Tools #16, #18, #20.
   - **Negative currency sign placement:** `₹-1,111`, `Rs. -1,111`, `$-50`, `1 Rs. /L` across Tools #4, #8, #20, #22, #23, #24.
5. **HIGH — Label-Only / Broken `GlobalToolShell` Unit & Currency Switchers (`GlobalToolShell.tsx:81–127`):**
   - Unit buttons hardcode `Metric (cm / kg)` / `Imperial (in / lbs)` even on road-dispatch tools using **mi/km & gal/L** (#15, #17, #22, #24), and **never convert values** on those 4 tools (only swap label strings).
   - Currency switcher (`USD | EUR | GBP | INR`) lacks `CAD` (despite Canada references in #16, #17, #19), lacks `aria-pressed`, never converts/warns, and silently corrupts `INR -> USD` (`₹150,000 -> $150,000`) when writing `SharedDispatchLoad` (`#15`, `#18`).
6. **HIGH — Missing `tool-themes.ts` Entries (Tools #15–#24):**
   - None of the 10 dispatch tool slugs are registered in `src/lib/tools/tool-themes.ts:33–218`; all 10 fall back to `freight-rate-calculator` and display `"PRICING & PROFIT"` in the header eyebrow—even for Compliance (#19) and Shipping Docs (#18, #20).
   - Top horizontal switcher in `ToolPageLayout.tsx:203` crowds all 16 global tools into one ungrouped `no-scrollbar` strip with no visual scroll affordance.
7. **MEDIUM — `localStorage` Resilience, Sample Data & Silent Action Errors:**
   - `useToolStorage.ts:18–20` shallow-merges unvalidated JSON (`null`/wrong types crash `.map()`/`.toFixed()`).
   - Tools #2, #3, #5, #7, #8 never call the `clear()` callback from `useToolStorage` on Reset (re-persisting defaults immediately and failing to clear URL query params).
   - Sample-prefilled document generators (#1, #13, #14, #18, #20, #22) lack a **"Clear / Start Blank"** button (`Reset` restores fake companies/GSTINs/MC#s).
   - `ToolActionBar.tsx:40–62`: `handleDownloadPdf` has no `catch` block; `handleCopy` silently swallows clipboard errors.

---

### 8.2 Empirical Chromium Probe Summary (All 24 Routes in `dist/`)

| # | Route | JS Err | Low-Contrast `<label>`/`<h2>` (<3:1) | Unlabeled Inputs | 375px Overflow | Header Eyebrow |
|---|---|---:|---|---:|---:|---|
| 1 | `/free-tools/lr-bilty-generator` | 0 | 0 | **13 / 13** | 0 px | Documents & GST |
| 2 | `/free-tools/32ft-container-load-calculator` | 0 | 0 | **10 / 11** | 0 px | Load & Compliance |
| 3 | `/free-tools/axle-load-gvw-calculator` | 0 | 0 | **6 / 6** | 0 px | Load & Compliance |
| 4 | `/free-tools/diesel-escalation-calculator` | 0 | 0 | **10 / 10** | 0 px | Pricing & Profit |
| 5 | `/free-tools/freight-rate-calculator` | 0 | 0 | **12 / 12** | 0 px | Pricing & Profit |
| 6 | `/free-tools/eway-bill-validity-calculator` | 0 | 0 | **4 / 4** | 0 px | Documents & GST |
| 7 | `/free-tools/odc-permit-trailer-matcher` | 0 | 0 | 0 / 6 | 0 px | Load & Compliance |
| 8 | `/free-tools/trip-profit-calculator` | 0 | 0 | **10 / 10** | 0 px | Pricing & Profit |
| 9 | `/tools/cbm-dim-weight-calculator` | 0 | 0 | **12 / 12** | 0 px | Calculators |
| 10 | `/tools/container-pallet-load-calculator` | 0 | 0 | **6 / 6** | 0 px | Calculators |
| 11 | `/tools/freight-class-density-calculator` | 0 | 0 | **6 / 6** | 0 px | US & EU Compliance |
| 12 | `/tools/landed-cost-lcl-fcl-calculator` | 0 | 0 | **12 / 12** | 0 px | Calculators |
| 13 | `/tools/commercial-invoice-generator` | 0 | 0 | **30 / 30** | 0 px | Shipping Docs |
| 14 | `/tools/packing-list-generator` | 0 | 0 | **25 / 25** | 0 px | Shipping Docs |
| 15 | `/tools/load-comparison-calculator` | 0 | 0 | **28 / 28** | 0 px | **Pricing & Profit** (fallback) |
| 16 | `/tools/detention-layover-calculator` | 0 | 0 | **14 / 14** | 0 px | **Pricing & Profit** (fallback) |
| 17 | `/tools/fuel-surcharge-calculator` | 0 | 0 | **7 / 7** | 0 px | **Pricing & Profit** (fallback) |
| 18 | `/tools/rate-confirmation-generator` | 0 | **3 labels (1.04:1)** | 0 / 23 | 0 px | **Pricing & Profit** (fallback) |
| 19 | `/tools/broker-carrier-verification` | 0 | **7 labels (1.04:1)** | 0 / 7 | 0 px | **Pricing & Profit** (fallback) |
| 20 | `/tools/pod-invoice-checklist` | 0 | **4 labels (1.04:1)** | 0 / 8 | 0 px | **Pricing & Profit** (fallback) |
| 21 | `/tools/dispatch-fee-calculator` | 0 | **8/8 labels (1.04:1)** | 0 / 8 | 0 px | **Pricing & Profit** (fallback) |
| 22 | `/tools/driver-pay-settlement-calculator` | 0 | **3 labels (1.04:1)** | 0 / 14 | 0 px | **Pricing & Profit** (fallback) |
| 23 | `/tools/freight-factoring-calculator` | 0 | **8/8 labels (1.04:1)** | 0 / 8 | 0 px | **Pricing & Profit** (fallback) |
| 24 | `/tools/weekly-dispatch-planner` | 0 | **7 labels/H2 (1.04:1)** | 0 / 24 | 0 px | **Pricing & Profit** (fallback) |

---

### 8.3 Tool-by-Tool Microscopic Findings (Tools #1–#24)

#### India Free Tools (`/free-tools/*`)

**#1. LR / Bilty PDF Generator (`src/pages/resources/LrBiltyGenerator.tsx`, `LrDocumentSheet.tsx`, `lr-helpers.ts`, `lr-export.ts`)**
- **Logic:**
  - *Confidential freight leak:* `hideFreightOnPrint` (`LrDocumentSheet.tsx:396–401`) hides the freight table, **but `:509–512` still prints `gst.declaration` embedding exact rupee RCM tax** (`lr-helpers.ts:145`, e.g., `GST @ 5% (₹2,685)` -> divide by `0.05` to recover hidden freight).
  - *Rounding mismatch:* KPI rounds `subtotal + gstAmount` (`:368–376`) while printed sheet rounds `cgst`/`sgst`/`subtotal` separately (`LrDocumentSheet.tsx:103–108`) — e.g., `₹1,010` @ `5%` intra shows `₹1,061` in KPI vs `₹1,060` on PDF; fractional `advance` (`100.5`) disagrees with `numberToIndianWords`.
  - *Freight basis & overpayment:* `"Paid"` basis still computes full `Balance Payable`; `advance > grandTotal` silently clamps to `0` and flips "In Words" back to Grand Total (`LrDocumentSheet.tsx:108–109`).
  - *Other:* `incrementLrNumber("")` returns double hyphen **`LR-2026--001`** (`lr-helpers.ts:106`); reload overwrites manual SEZ `IGST` choice (`:186–191`); `weightUnit` switch (`MT` ↔ `kg`) doesn't convert values; Tab 4 OLED prints `TAX (5%): ₹0` under RCM without clarifying RCM; `GSTIN_REGEX` accepts invalid state codes (`00`, `39–96`, `98`).
- **UI/UX & Flow:** 2-Up + Modern Navy header clips edges (`LrDocumentSheet.tsx:125, 132`); `.preserve-light` (`:121`) is undefined in CSS; unused `shortLabel` causes mobile tab truncation; pre-fills fake `"SHREE GANESH ROADLINES"` with **no "Blank LR" button**; incoming `?ewayExpiry` silently updates Tab 3 while user lands on Tab 1; `"Save Locally"` gives zero feedback and silently evicts the 6th saved party.
- **Inputs & Reliability:** 13/13 inputs lack `htmlFor`/`id`; sticky `"0"` defaults on unloading/other charges; missing `step="0.01"`, `type="email"`, `type="tel"`, `inputMode="decimal"`; logo upload ignores `img.onerror` and doesn't reset file input; stale module-load `getIstDateIso()` (`:70, 102`); `60ms` hardcoded PNG export wait (`:329`); `handlePrint` restores `document.title` after `500ms` instead of `afterprint`.
- **Output:** Rasterized PNG-in-PDF (non-searchable text, shrinks skinny in 2-Up with 4+ rows); `"Download PNG"` exports only active preview copy without saying so; WhatsApp summary prints unrounded float weight (`24.299999999999997 MT`, `:388–391`).

**#2. 32ft Container & Truck Load Calculator (`src/pages/resources/Container32ftCalculator.tsx`, `calculators.ts:10–272`)**
- **Logic:**
  - *Default preset fails its own worked example:* Default `450` cartons (`60×40×40 cm`, `maxLayers: 5`, `85%` efficiency) claims to be *"a near-ideal fit for 32ft SXL"* (`:251–252`), yet `Math.max(rawAreaSqFt, gridEquivalentSqFt) / usableFloor` double-penalizes to `106.8%` -> **`Cube-Out` -> recommends `2 × 32ft MXL` on initial page load!** Same breaks the FAQ's `16–18` pallet claim (`17` pallets fail).
  - 2D pallet grid ignores `7.6 ft` door width (`:171–172`); `length = 0` with `wFt > 8` creates `Infinity * 0 = NaN`; misleading floor readout (`truckFloorSqFt` is cargo floor, not truck deck area); no `"Nothing Fits"` state when cargo height exceeds 10 ft (`recommendedRow` still recommends `32ft MXL`).
- **UI/UX & Flow:** Grey-on-dark progress bars look disabled; clickable `<tr>` rows lack keyboard a11y; presets wipe multi-SKU lists without confirmation; multi-truck Freight handoff (`:183–185`) passes total multi-truck weight to a single truck; Reset doesn't call `clear()`.
- **Inputs & Reliability:** Decimal `"0.5"` typing wiped by `value={x || ""}`; sticky-`1` trap on `Max Layers`; 10/11 unlabeled inputs; missing `step`; corrupted `items` crashes `.map()`.
- **Output:** **PDF omits the entire SKU list and all Height/Width/Door warnings** (`:187–227`); WhatsApp omits Floor Fill % and warnings.

**#3. India Axle Load & GVW Calculator (`src/pages/resources/AxleLoadGvwCalculator.tsx`, `calculators.ts:274–692`)**
- **Logic:**
  - *IEEE-754 fine overcharge (`calculators.ts:660`):* `29.2 - 28.2 = 1.0000000000000036` -> `Math.ceil` charges **2 MT (`₹4,000`)** while UI prints `Excess: +1.00 MT`.
  - *Pneumatic bonus contradicts FAQ (`:344`):* Hardcodes `pneumaticBonusMt: 1` for tandem (+2 MT) and tridem (+3 MT) axles.
  - *Built-in OEM preset fails immediately:* Loading `"Blue Energy BEM 5548e"` from Truck Master immediately flags `50.0 MT > 49.5 MT` overload!
  - *Weighbridge `grossSlipMt < tareMt`:* Still renders green `"Legal"` (`:197–198`); `rcGvwOverride = "0.5"` + pneumatic produces negative SVG axle limits (`Max -0.1T`); `Load in Calc` leaves `pneumatic: true` stuck on ineligible configs.
- **UI/UX & Flow:** `"Load in Calc"` in Truck Master updates silently off-screen (no scroll/toast); clicking active category wipes custom inputs; top bar and Truck Master use mismatched category names; no ODC handoff when `>55T`; Reset skips `massUnit` & `clear()`.
- **Inputs & Reliability:** Decimal `"0.5"` MT wiped in MT mode; `rcGvwOverride` stays in MT even in kg mode and `step="0.5"` rejects `14.25 MT`; 6/6 unlabeled inputs; corrupted `tareMt: null` crashes PDF `.toFixed(1)`.
- **Output:** **PDF & WhatsApp ignore the 5% tolerance zone** and print full `₹22,000` fine; PDF cites `7.5T steer` while guide cites `7.0 MT`; PDF omits axle-group table & pneumatic state.

**#4. Diesel Escalation & Negative Adjustment Calculator (`src/pages/resources/DieselEscalationCalculator.tsx`, `calculators.ts:694–858`)**
- **Logic:**
  - *Broken negative formatting everywhere:* Renders `₹-1,111`, `Rs. -1,111`, `1 Rs. /L` across UI, Sensitivity Table, WhatsApp, and PDF.
  - `revisedRate` can go **negative** (`₹-1,143/trip`, `calculators.ts:772`); sensitivity ladder clamps `simDiesel` at `₹40` while computing adjustment from unclamped `step` (`:817–823`); switching `Rate Basis` (`trip -> km`) keeps `50000` -> **`₹173 Crore/month`**.
  - *Broken legal contract clause (`calculators.ts:796–814`):* Embeds programmer pseudocode `((|Current Diesel − Base Diesel| − Deadband) × sign)`, mixes `₹/L` with `%` in `pct + excess` mode, and prints `±₹-2.00/L` on negative deadband.
- **UI/UX & Flow:** Escalation color flips (`rose` in card vs `amber` in ladder); ladder rows lack active highlight & keyboard a11y; Quick Pump Test buttons collapse to identical `₹40.0` when `baseDiesel = 0`; silent clipboard failure on Copy Clause; no Freight/Trip Profit handoff.
- **Inputs & Reliability:** Sticky-0 trap on Deadband + `step="0.5"` blocks `₹0.25`; `step="0.1"` rejects 2-decimal IOCL diesel prices (`₹94.27`); decimal wipe on 8 other inputs; 10/10 unlabeled inputs; `null` in storage crashes `.toFixed()`.
- **Output:** PDF omits billable distance, trips/month, payload, and review cycle in KMPL mode; WhatsApp omits deadband, city, review cycle, annualized impact.

**#5. Truck Freight Rate & PTKM Calculator (`src/pages/resources/FreightRateCalculator.tsx`, `calculators.ts:864–961`)**
- **Logic:**
  - *Guide worked example contradicts live math:* Guide (`:266`) uses 10% markup (`₹51,243`), live formula (`calculators.ts:918`) uses 10% gross margin (`₹51,761` — ₹518 mismatch on page defaults).
  - *Default `tripDays: 3` contradicts `daysAuto` (`4` days):* Editing distance `750 -> 751 -> 750` jumps `tripDays` to `4`, adding **~₹5,878** on the exact same 750 km.
  - `lowQuote` falls **below `totalBaseCost`** when `marginPct < 6%`; unclamped `marginPct = 95` prints `Operator Margin (95% · 80%)` (and redundant `10% · 10%` on defaults); `emptyReturnPct` has no upper clamp; EV & SCV pickups in Truck Master map to `40ft`/`14ft` diesel presets; handoff to Trip Profit double-counts misc/detention/return state.
- **UI/UX & Flow:** Toolbar crowds on `lg` screens; Fixed EMI & Empty Return bar segments blend together (`slate-500`/`slate-600`); `?payload` without `?truck` ignored; auto-sync on Toll/Days is invisible until overwritten; no confirmation after Truck Master selection.
- **Inputs & Reliability:** Sticky-0 on 5 inputs; decimal `"0.5"` wipe on 5 inputs; 12/12 unlabeled inputs; `resetAll` doesn't call `clear()` or clear URL params; `NaN` cascades through `Math.max(1, NaN)`.
- **Output:** **PDF omits all cost assumptions** (diesel ₹/L, km/L, days, fixed/day, empty return %, toll/crew split) and prints raw unclamped margin %; GST exclusion missing from screen & WhatsApp.

**#6. GST e-Way Bill Validity Calculator (`src/pages/resources/EwayBillValidityCalculator.tsx`, `ist-date.ts`, `calculators.ts:967–1019`)**
- **Logic:**
  - *CRITICAL COMPLIANCE BUG (`calculators.ts:992–997`):* Post-expiry 8-hour grace (`expiry < now <= extEnd`) is mislabeled amber **`"Extension Window Open"`** instead of **`"Expired — Extension Required Before Moving"`** (moving without filing Part-B triggers Sec 129 200% penalty).
  - *`-0h` bug:* 1–29 minutes after expiry renders `0h remaining` / `-0h remaining` (`:1015`).
  - *Hard white-screen crash:* Entering huge `distanceKm` overflows `Date` -> `Intl.DateTimeFormat.formatToParts(Invalid Date)` throws uncaught `RangeError` (`ist-date.ts:9, 41`).
  - Future generation date shows `"Active"` with inflated hours; `2026-02-30` silently rolls to `2026-03-02`; blank date/time shows blank in timeline/PDF while calculating on today/`14:00`; negative `expectedHours` renders `"-10h / 106h"`.
- **UI/UX & Flow:** Timeline `-8h Ext. Opens` overlaps `11:59 PM Expiry` at `650 km` (`92.5%`) and `1800 km` (`96.5%`); renders **`"1 Days"`** when `<= 200 km`; `localStorage` restores weeks-old `generatedDate` as expired with no notice; ODC handoff doesn't refresh date or `expectedHours`.
- **Inputs & Reliability:** 4/4 unlabeled inputs; decimal/0 wipe on `distanceKm`/`expectedHours`; `.ics` export revokes object URL synchronously (breaks Safari) and leaves unescaped commas in RFC 5545 `DESCRIPTION`.
- **Output:** Chromium ICU `\u202F` before `AM`/`PM` garbles in jsPDF; PDF & WhatsApp omit the transit delay stress-test even when `"Expiry Risk Detected"` fires.

**#7. MoRTH ODC Permit & Trailer Matcher (`src/pages/resources/OdcPermitMatcher.tsx`, `calculators.ts:1025–1262`)**
- **Logic:**
  - *CRITICAL CONTRADICTION (`calculators.ts:1167, 1197–1206`):* Recommends `"Switch to Semi-Lowbed ... avoids hydraulic ODC"` while simultaneously charging **`HT-1 · NH Permit Fee: ₹12,000`** and flagging **`ODC / OWC PERMIT REQUIRED`**.
  - *CRITICAL CMVR LENGTH ERROR (`:1050, 1062, 1156`):* Compares cargo length directly against overall vehicle length (`18.75 m` tractor+trailer), marking a **17.0 m** cargo on a 40ft (12.2 m) flatbed as **`IN-GAUGE`**!
  - Legal `40.5 MT` load on 55T flatbed falsely escalated to Hydraulic Modular HT-1; `rigid` 13 m load falsely escalated to HT-1; `HT-10`/`HT-11` are unreachable dead code; `>576 MT` silently clamps to `HT-13` with zero over-capacity error; divisible cargo lacks `"ODC permits not issued for divisible loads"` warning.
- **UI/UX & Flow:** **In-Gauge cargo links to `?cargoType=odc` (20 km/day)** instead of normal 200 km/day (`:540–551`); presets lack active highlight; outputs stay strictly in meters when `ft`/`mm` is selected; tiny `10px` low-contrast labels.
- **Inputs & Reliability:** Sticky-`1` trap on `NH Route Distance`; sticky-`0` on 4 inputs; unit round-trip on every keystroke breaks decimal typing; corrupted `null` in storage crashes `.toFixed(2)`; Reset skips `clear()`.
- **Output:** PDF badge overlaps timestamp; PDF prints wrong ODC e-Way Bill & HT fee; WhatsApp prints `NH Permit Fee: ₹0 (11 × 50km @ ₹0)` for in-gauge cargo.

**#8. Truck Trip Profit & Running Cost Calculator (`src/pages/resources/TripProfitCalculator.tsx`, `calculators.ts:1268–1341`)**
- **Logic:**
  - *CRITICAL DEAD INPUT (`:151–152, 561–570`):* `"Return Broker Comm. (₹)"` is completely **ignored** when `commMode === "pct"` — setting it to `₹0` has zero effect!
  - *Silent hidden scaling (`:139–148`):* Round-Trip mode silently multiplies diesel (direct), toll, and batta by `returnScale` with no UI disclosure while leaving loading/EMI unscaled; clearing `kmpl` in KMPL mode silently substitutes hidden Direct diesel `₹21,500`; `distanceKm = 0` drops `returnScale` to `1`.
  - *Breakdown math bugs (`:211–218, 729–766`):* `totalRevenue = 0` displays **`Diesel: 2150000%`**; negative inputs show `-9%` in breakdown while clamped in total; loss-making trips report `"consumed 700.0% of your potential trip profit"` or `Margin: 0.0%`; negative rupees render `₹-1,500`.
- **UI/UX & Flow:** Layout/labels jump on Round-Trip toggle; page mixes `$0 forever` banner with `₹0` guide/FAQ; FreightRate handoff retains stale misc/commission/round-trip state and zeroes empty query params (`?revenue=`).
- **Inputs & Reliability:** 10/10 unlabeled inputs; sticky-0 on 7 inputs; `value={x || ""}` blocks entering `0` in `returnRevenue` for empty returns; `tripsPerMonth` unclamped in JS; Reset fires 18 `setState` calls instead of `clear()`.
- **Output:** **PDF omits the entire itemized expense breakdown** (only 6 high-level totals) and has no GST/TDS/depreciation disclaimer; long badge collides with PDF timestamp.

---

#### Global EXIM Tools (`/tools/*` — #9–#14)

**#9. Universal CBM, Chargeable & DIM Weight Calculator (`src/pages/tools/CbmDimWeightCalculator.tsx`)**
- **Logic:** Non-stackable `240 cm` inflation breaks Air/Courier modes and exceeds 20ft/40ft Dry height (`239 cm`) while underreporting 11 EUR pallets as `76.3%` full; Imperial mode still displays primary KPIs and billing badge in `CBM`/`kg`; tie/zero displays `Billed by Actual Gross Weight (+0 kg)`; fractional `qty` allowed; invalid `mode` silently computes EU Road while header shows Air Freight.
- **UI/UX & Flow:** 6-decimal Imperial noise (`23.622047`) overflows narrow inputs; `sm:col-span-1` cramps `Qty`; Remove button isn't disabled on 1 row; no `sessionStorage` handoff to Landed Cost.
- **Inputs & Reliability:** 12/12 unlabeled inputs; sticky-0 + decimal-typing wipe in Imperial/Metric; `Date.now()` keys collide on rapid clicks; corrupted `rows` crashes `.map()`.
- **Output:** PDF stamps `IST` + `/free-tools`, prints 6-decimal Imperial dimensions, omits Container Fill & per-row CBM; summary always prints `Ocean LCL W/M` even for Air/Courier.

**#10. 3D / Visual Container & Pallet Load Calculator (`src/pages/tools/ContainerPalletLoadCalculator.tsx`)**
- **Logic:** **Cumulative rounding drift on Metric ↔ Imperial toggle** (`60 cm -> 23.62 in -> 59.99 cm`, can halve pallet capacity!); `layersPerPallet === 0` still sets `canDoubleStack = true`; floor-loaded ignores door dimensions; ISO pallet pinwheel undercounted (`8` vs `10` in 20ft) and `53dv`/`45hc` EUR overrides disagree with grid; `boxQty = 0` displays **`"1 / 0"`**; Imperial ignored in results.
- **UI/UX & Flow:** Marketed as `"3D / Visual"` but renders a flat square CSS grid that draws ragged rows on pinwheel overrides and silently truncates floor-load at 36 tiles; overweight has **no alert banner**; dead handoffs from Packing List and to CBM.
- **Inputs & Reliability:** 6/6 unlabeled inputs; sticky-0 on all 6; `maxPalletHeight` `min={8}` silently clamped to `20 cm`; `NaN` in storage breaks all KPIs.
- **Output:** PDF stamps `IST` + `/free-tools`, hardcodes `cm`/`kg`, omits overflow warnings & pallet height; **WhatsApp summary omits BOTH overweight and overflow warnings**.

**#11. US NMFC Freight Class & Density Calculator (`src/pages/tools/FreightClassDensityCalculator.tsx`)**
- **Logic:** `qty = 0` rows still trigger overlength/overheight alerts; fixed `±0.5 PCF` `nearBoundary` triggers permanent false-positive `"HIGH Reclassification Risk"` across 100% of Class 300; per-unit PCF/Class computed for PDF but hidden in UI; extreme weight yields `Infinity PCF -> Class 50`; Metric mode ignored in results/alerts.
- **UI/UX & Flow:** 6-decimal Metric weight (`326.586506`) overflows input; cramped `sm:grid-cols-4` at 640px; no handoff to Container Load.
- **Inputs & Reliability:** 6/6 unlabeled inputs; sticky-0 + Metric decimal wipe; `Date.now()` key collisions; corrupted `units` crashes `.map()`.
- **Output:** **US NMFC PDF stamps `IST` + `/free-tools`**, mixes `cm` with `billed H 96 in`, prints 6-decimal weights, omits 13-tier chart & carrier cube/linear-foot disclaimers.

**#12. LCL vs. FCL Break-Even & Landed Cost Calculator (`src/pages/tools/LandedCostLclFclCalculator.tsx`)**
- **Logic:**
  - *SEVERE SELF-CONTRADICTION (`:118–139, 316–326`):* `bestOption` picks `2× 20ft FCL ($4,200)` on `30 CBM / 27,000 kg`, **yet the green banner tells user `"Switch to 2× 40ft FCL: You save $1,650"`**; `!fits20ft && !fits40ft` branch never compares LCL; weight-driven W/M breaks `"Break-Even is X CBM"` messaging.
  - Undocumented `110%` CIF insurance uplift (`:140`); switching Duty Basis to `US CBP (FOB)` keeps `19% EU VAT` active with no warning; `unitsCount = 0` prints `$0 / unit`; `NaN` in duty/VAT/insurance propagates; container capacities (`28`/`65 CBM`) disagree with Tools #9 & #10 (`33.2`/`67.7 CBM`); dead `unitSystem` state.
- **UI/UX & Flow:** Result grid **never shows 40ft FCL cost, selected freight cost, or insurance** (still shows single `20ft FCL` even when `2× 20ft` or `40ft` is needed); inconsistent decimal/comma formatting; mixed `$ USD` + `19% VAT` defaults; zero cross-tool handoffs.
- **Inputs & Reliability:** 12/12 unlabeled inputs; sticky-0 on all 11 numbers; broken `step` attributes reject `115.50`, `14.25 CBM`, `6.25%` duty, `0.38%` insurance; corrupted `currency` renders `"undefined2,100"`.
- **Output:** PDF stamps `IST` + `/free-tools`, has **zero disclaimers/notes**, and prints single-container FCL rates that contradict multi-container landed cost below it.

**#13. Free Commercial Invoice Generator (`src/pages/tools/CommercialInvoiceGenerator.tsx`)**
- **Logic:** Per-line PDF rounding vs unrounded `totals.subtotal` can disagree by `$0.01+` (customs rejection trigger); `EXW`/`FOB` still adds freight & insurance with no warning; `NaN` propagates in UI; UTC date default shifts day in Americas; missing Country of Export/Destination, Payment Terms, Mode/AWB/BL, Package Count, Gross/Net Weight.
- **UI/UX & Flow:** No live document preview; Exporter/Consignee have no labels (placeholder-only); no per-line total or Goods Subtotal shown in UI; **lossy/destructive Packing List handoff** forces `qty: 1` and silently overwrites existing Packing List; no `"Start Blank"` button.
- **Inputs & Reliability:** **30/30 unlabeled inputs**; sticky-0 on 4 numbers; missing `step="0.01"` on freight/insurance; single-line inputs for international addresses; `Date.now()` key collisions.
- **Output (SEVERE PDF):** Hardcoded `y += 24` makes addresses >3 lines overlap `PO # / Incoterms`; metadata lines clip off right edge; `Qty`/`Unit Price`/`Total` columns collide on large `INR` numbers; **no `sanitizePdfText`** (UTF-16BE mojibake on any non-WinAnsi character); no page numbers; missing thousands separators.

**#14. Free Packing List Generator (`src/pages/tools/PackingListGenerator.tsx`)**
- **Logic:** **Imperial import corruption (`:99–121`)** — importing from Commercial Invoice while `unitSystem === "imperial"` injects `60×40×40` metric defaults without switching to metric -> **60×40×40 inches (16× too large!)**; cumulative rounding drift on unit toggle; **UI totals don't clamp negatives/NaN** (showing negative CBM/weight while PDF clamps to 0); PDF 1-decimal rows disagree with 2-decimal footer total; Imperial PDF mixes `Dims (in)` with `Net (kg)` & `CBM`; Gross < Net check doesn't warn on PDF export.
- **UI/UX & Flow:** No live preview; **Shipper & Consignee have NO labels AND NO placeholders** (`:329–338`); no per-row CBM/weight in UI; `sessionStorage` draft deleted before 250ms debounced save completes; dead `"Check Container Fit"` link; no `"Start Blank"` button.
- **Inputs & Reliability:** **25/25 unlabeled inputs**; sticky-0 on all 6 numbers per row; `Date.now()` key collisions; corrupted `rows` crashes `.map()`.
- **Output (SEVERE PDF):** Hardcoded `y += 22` makes >3-line addresses overlap Shipping Marks; Shipping Marks clip off right edge; `Pkg #` collides into `Description` and `Dims` collides into `CBM`; **no `sanitizePdfText`** (UTF-16BE mojibake); no page numbers, origin, ports, container/seal #, or SOLAS tare weight.

---

#### Global/US Dispatch Tools (`/tools/*` — #15–#24)

**#15. Load Comparison & Best Load Picker (`src/pages/tools/LoadComparisonCalculator.tsx`)**
- **Logic & Dead Fields:** **`Target Profit` input (`:326–336`) is 100% DEAD** (`targetRevenue` never rendered anywhere; `loadedRpm` also unused); **hidden `broker` field (`:50, 65`) has NO UI input** so `"Sample Freight Broker"` silently leaks into Rate Confirmation; negative `neededLinehaulFor(0)` edge case when FSC+Acc > CPM cost; deleting Offer B then adding creates duplicate `"Offer C"`.
- **UI/UX & Flow:** Dark styling matches chassis, except white `Button variant="outline"` (`:546`); unit toggle says `cm/kg` vs `in/lbs` and is label-only; currency lacks `CAD` and silently coerces `INR -> USD` (`:137`); raw camelCase `rankBy` keys printed (`netProfit`, `allInRpm`); catalog says "up to 4 offers", code allows 5; missing from `tool-themes.ts`.
- **Inputs & Output:** **28/28 unlabeled inputs**; sticky-0 on 12 numbers (`tripDays || 0.25` breaks `0.5`); PDF stamps `IST` + `/free-tools` and adds unclamped `extraExpenses`.

**#16. Detention, Layover & TONU Calculator (`src/pages/tools/DetentionLayoverCalculator.tsx`)**
- **Logic:** `hasGateReceipt` checkbox (`:62, 371`) is **never checked in `calc.warnings`**; undocumented retroactive grace cliff (`dispatch-calculators.ts:221`: 135m = $0, 136m jumps to 30m billed); allows billing TONU (cancelled load) simultaneously with pickup/delivery detention + layover with no warning; forces single facility/rate/cap for both stops; `datetime-local` ignores DST/timezones.
- **UI/UX & Flow:** Dark styling matches chassis; missing from `tool-themes.ts`; currency lacks `CAD` (despite guide mentioning Canada); zero `SharedDispatchLoad` integration; hardcoded `2026-12-13` dates.
- **Inputs & Output:** **14/14 unlabeled inputs**; sticky-0 on 7 numbers; negatives print raw in summary/PDF; PDF has unsanitized `loadRef` filename, prints raw enum `up_30`, lacks inline disclaimer, stamps `IST` + `/free-tools`.

**#17. Contract Fuel Surcharge (FSC) Calculator (`src/pages/tools/FuelSurchargeCalculator.tsx`)**
- **Logic:** **IEEE-754 off-by-one band bug (`dispatch-calculators.ts:310`)**: `(1.40 - 1.25) / 0.05 = 2.9999999999999982 -> 2` bands instead of `3`; **3 dead controls remain visible in `percentage` mode** (`Base Diesel`, `Allow Negative`, `Cap` are all ignored); catalog promises `MPG · km/L · L/100km` and `dispatch-calculators.ts` implements `imp_mpg`/`l_100km`, **yet the UI never exposes `L/100km` or `imp_mpg`!**
- **UI/UX & Flow:** Dark styling matches chassis; missing from `tool-themes.ts`; unit toggle shows `cm/kg` and is label-only; zero `SharedDispatchLoad` integration; hardcoded `2026-12-09` benchmark date.
- **Inputs & Output:** **7/7 unlabeled inputs**; `bandIncrementPrice || 0.05` makes typing `0.02`/`0.10` impossible; `fuelEconomy || 1` breaks `0.x`; **PDF prints Greek `Δ` (`:104`) -> WinAnsi garbling**, prints raw enum `delta_per_distance`, omits `%`/`table_band` inputs, stamps `IST` + `/free-tools`.

**#18. Free Rate Confirmation Generator (`src/pages/tools/RateConfirmationGenerator.tsx`)**
- **CRITICAL Visual:** **3 outer labels at `1.04:1` contrast (invisible)** + stark `bg-white` cards with forced `#0a0f18` inputs; missing from `tool-themes.ts` (shows `"PRICING & PROFIT"`).
- **Logic & Missing Input:** **`accessorialNotes` (`"Lumper reimbursed..."`) has NO UI input yet exports into every PDF (`:212`)!** Currency toggle leaves hardcoded `$75/hr`, `$250`, `$200` inside policy strings; `INR -> USD` coercion on save; import ignores `shared.currency` and retains fake sample company/address when shared fields are blank.
- **Flow, Inputs & Output:** Doesn't auto-import from Load Comparison; no `"Start Blank"` button; sticky-0 on 3 rate inputs; **PDF has NO signature blocks** (despite saying *"Both parties should verify terms and sign"*), unsanitized `loadId` filename, raw `T` timestamps, stamps `IST` + `/free-tools`.

**#19. Broker & Carrier Verification Checklist (`src/pages/tools/BrokerCarrierVerification.tsx`)**
- **CRITICAL Visual:** **ALL 7 outer labels at `1.04:1` contrast (invisible)** + stark light cards with `#0a0f18` inputs; missing from `tool-themes.ts` (shows `"PRICING & PROFIT"`).
- **Logic:** **Self-contradicting alert box (`:375–393`)** — when a red flag is active AND all 5 checks are ticked, prints BOTH `"Red Flag — Hold Dispatch & Verify"` AND `"All 5 manual checks ticked with no red flags."`; **blank entity (empty name/USDOT/email/phone) passes as `"Manual Review Checklist Complete"`**; hardcodes `BMC-84 broker bond` in Canada/UK/EU modes; thin 7-domain webmail list.
- **Flow & Output:** Zero `SharedDispatchLoad` integration; **PDF has contradictory timestamps (`IST` header vs `UTC` body row)**, omits webmail red flag from PDF, stamps `/free-tools`.

**#20. POD & Freight Invoice Packet Checker (`src/pages/tools/PodInvoiceChecklist.tsx`)**
- **CRITICAL Visual:** **4 outer labels at `1.04:1` contrast (invisible)** + stark `bg-white`/`bg-surface` cards with `#0a0f18` inputs; missing from `tool-themes.ts` (shows `"PRICING & PROFIT"`).
- **Logic & Missing Inputs:** **`brokerName` & `carrierName` have NO UI inputs (`:46–47`)**, silently printing fake `"Apex Freight Brokerage LLC"` & `"Midwest Linehaul Transport Inc."` on every PDF unless imported; **$0 / blank invoice marked `"Ready to Submit"`**; negative variance renders **`$-50`**; variance warning omits currency symbol; `calculateInvoiceDueDate` silently rolls invalid dates (`2026-02-31`).
- **Flow, Inputs & Output:** Import ignores `shared.currency` and auto-overwrites `billedInvoiceTotal`; sticky-0 on 5 numbers; PDF has unsanitized `invoiceNumber` filename, prints unclamped negatives, stamps `IST` + `/free-tools`.

**#21. Dispatch Fee & ROI Calculator (`src/pages/tools/DispatchFeeCalculator.tsx`)**
- **CRITICAL Visual:** **ALL 8/8 input labels at `1.04:1` contrast (100% invisible)** + stark `bg-white` cards + borderless `bg-navy` banner melting into `#151b26`; missing from `tool-themes.ts`.
- **Logic:** **`pctNetImpactWeekly` & `inHouseNetImpactWeekly` are omitted from UI** (only flat weekly ROI is shown, making ROI comparison impossible; PDF also omits `inHouseNetImpactWeekly`); bottom winner ranks purely on lowest direct cost ignoring uplift/time value (`$0` wins); omits employer payroll tax/benefits on in-house salary; `4.3333 * 12 = 51.9996` drift.
- **Inputs & Output:** Sticky-`1` trap on `Active Trucks` (`|| 1`); sticky-0 on 7 inputs; HTML `max={50}` unclamped in JS; PDF stamps `IST` + `/free-tools`.

**#22. Driver Pay & Weekly Settlement Calculator (`src/pages/tools/DriverPaySettlementCalculator.tsx`)**
- **CRITICAL Visual:** **Top 3 labels at `1.04:1` contrast (invisible)** + stark `bg-white`/`bg-surface` cards + dark `bg-navy` net card melting into `#151b26`; missing from `tool-themes.ts`.
- **Logic:** **Phantom stale miles bug (`dispatch-calculators.ts:496–497`, `:83`)** — in `pct_gross` and `flat_load` modes, `summaryText` computes `Effective Pay / mi` using hidden stale `2560` miles; `carrierRetainedAfterGrossPay` unused and uses hidden `6200`; negative `netSettlement` renders **`$-200`** with a green/check icon and zero overdraft warning; `unitSystem` toggle shows `cm/kg`, is label-only, and dead in `%`/`flat` modes; no W-2/1099 tax disclaimer in UI or PDF.
- **Inputs & Output:** Sticky-0 on all 15 numbers (breaks `$0.65`/`$0.40`); negatives print `--$100` in PDF; **PDF prints `"PER MILE"` even in Metric mode, omits base-pay math (miles × rate / % of gross / load count)**, lacks signature block, stamps `IST` + `/free-tools`.

**#23. Freight Factoring Cost & Cashflow Calculator (`src/pages/tools/FreightFactoringCalculator.tsx`)**
- **CRITICAL Visual:** **ALL 8/8 input labels at `1.04:1` contrast (100% invisible)** + stark `bg-white` cards + borderless `bg-navy` banner melting into `#151b26`; missing from `tool-themes.ts`.
- **Logic & Copy:** **False SEO description (`:97`)** promises `"Compare recourse vs non-recourse freight factoring fees"` with **zero recourse/non-recourse logic**; Effective APR divides by `invoiceAmount` instead of `immediateAdvance` (`43.95%` vs true `48.09%`) and assumes Day-0 QuickPay; `totalReceivedAfterReserve` unused; no warning when `fee% + reserve% > 100%`.
- **Inputs & Output:** **Brutal sticky-`30` trap on `Standard Payment Terms`** (`|| 30` makes backspacing `30` to type `15` impossible -> `3015`!) + sticky-`1` on `monthlyInvoices` + sticky-0 on 6 inputs; PDF prints `$-...` and stamps `IST` + `/free-tools`.

**#24. Weekly Truck Dispatch & Revenue Planner (`src/pages/tools/WeeklyDispatchPlanner.tsx`)**
- **CRITICAL Visual:** **ALL 6 top labels + section `<h2>` at `1.04:1` contrast (invisible)** + stark `bg-white`/`bg-surface` cards + borderless `bg-navy` Add button & below-target card melting into `#151b26`; missing from `tool-themes.ts`.
- **Logic:** **Misleading Total Weekly Costs subtitle (`:360–364`)** displays `$4,775` with `"Driver $1,768.5 + Fixed $1,150"` — omitting Direct Expenses (`$1,660`) and Fees (`$196.50`), so the displayed parts don't add up; loss renders **`$-350`** in neutral navy; `profitPerMile` computed but never shown; unit toggle shows `cm/kg` and is label-only; no guard when `driverPayPct + dispatchFactoringPct > 100%`.
- **Inputs & Output:** Invalid single `<label>` wrapping 2 `<Input>`s (`:301–319`); sticky-0 on 8 numeric handlers; no `"Clear All"` button; PDF omits Target Net, Target Gap, All-In RPM, Profit/Mile, prints `$-...`, yields `zaftys-weekly-dispatch-.pdf` if week label is blank, stamps `IST` + `/free-tools`.

---

### 8.4 Prioritized Remediation Roadmap (Phase 4A → 4D)

1. **Phase 4A — Shared Core & Visual Emergency Fixes (Highest Leverage — Fixes All 24 Tools at Once):**
   - Convert Tools **#18–#24** to proper dark hardware chassis styling (`hw-module` / `bg-slate-900/60`, `text-slate-200/300` labels, `text-white` values, high-contrast semantic alerts) — eliminating all **40 `1.04:1` unreadable labels**.
   - Register all 10 slugs (#15–#24) in `src/lib/tools/tool-themes.ts` with accurate categories (`Calculators`, `Shipping Docs`, `US & EU Compliance`).
   - Fix `@media print` in `src/index.css` so dark-theme text inside `.hw-workbench-canvas` flips to `#0f172a` and `.hw-meter-*` resets to white on paper.
   - Build shared **`<ToolNumberInput>`** (string draft while focused, `inputMode="decimal"`, `onWheel` blur guard, explicit `id`/`htmlFor`, inline validation) and roll out to eliminate sticky-0/sticky-30/decimal-wipe bugs and wire **all 205 unlabeled inputs**.
   - Harden `src/lib/tools/tool-pdf.ts` (default `timezone: "UTC"` & `footerUrl: "zaftys.com/tools"` for global tools, strip `\u202F` + `Δ` + safe ASCII fallback for non-WinAnsi, wrap multi-line titles/subtitles/headings, prevent badge/timestamp collision, sanitize filenames, shared `formatSignedCurrency()` helper eliminating `₹-` / `$-` / `Rs. -`).
   - Harden `GlobalToolShell.tsx` (custom `unitLabels` prop so dispatch tools show `Imperial (mi / gal)` vs `Metric (km / L)`, add `CAD` to `GlobalCurrency`, add `aria-pressed` on currency buttons), `ToolActionBar.tsx` (error toasts on PDF/Copy failures), and `useToolStorage.ts` (runtime schema guard + ensure every Reset calls `clear()` + add `"Clear / Start Blank"` on sample-prefilled generators).
2. **Phase 4B — Critical Math, Compliance & Dead-Field Fixes (India #1–#8):**
   - **#1 LR/Bilty:** Suppress rupee GST amount in RCM declaration when `hideFreightOnPrint` is true; unify KPI vs sheet rounding; fix `"Paid"` balance & `incrementLrNumber` double hyphen; preserve manual SEZ `IGST` on reload; fix 2-Up Navy header clip.
   - **#2 32ft Load:** Fix double-penalty efficiency bug so default 450-carton preset fits 1× 32ft SXL as documented; add `"Nothing Fits"` ODC redirect; include SKU list & dimension warnings in PDF.
   - **#3 Axle/GVW:** Fix IEEE-754 `Math.ceil` epsilon (`1e-9`); reconcile tandem/tridem pneumatic bonus with FAQ; fix `BEM 5548e` default; block `"Legal"` when `grossSlipMt < tareMt`; reflect 5% tolerance in PDF/WhatsApp.
   - **#4 Diesel:** Clamp `revisedRate >= 0`; fix sensitivity ladder clamped `simDiesel`; fix legal clause pseudocode & `pct + excess` unit mix; reset/warn on `Rate Basis` switch.
   - **#5 Freight Rate:** Sync worked example with gross-margin formula; sync default `tripDays` (`4`) with `daysAuto`; clamp `lowQuote >= totalBaseCost`; include all cost inputs in PDF.
   - **#6 e-Way Bill:** Split post-expiry grace (`"Expired — File Part-B Extension Now"`) from pre-expiry; fix `-0h` and `"1 Days"`; guard `Invalid Date` crash (`max distanceKm`); fix timeline overlap; include delay stress-test in PDF/WhatsApp.
   - **#7 ODC Matcher:** Separate cargo length from overall vehicle length (tractor cab allowance); stop charging HT-1 fee when Semi-Lowbed fits; fix 35–41T flatbed escalation; route In-Gauge cargo to normal 200 km/day e-Way Bill; add `>576 MT` & divisible-cargo warnings.
   - **#8 Trip Profit:** Wire `returnCommission` in `%` mode (or hide & explain); disclose/make explicit Round-Trip cost scaling; fix `2150000%` on zero revenue; add full itemized expense breakdown + disclaimer to PDF.
3. **Phase 4C — Critical Math, UI & PDF Fixes (Global EXIM #9–#14):**
   - **#9 CBM:** Scope non-stackable `240 cm` strictly to Ocean/Road (editable height), not Air/Courier; show Imperial primary KPIs when Imperial is active.
   - **#10 Container/Pallet:** Store canonical metric internally (zero toggle drift); add door check on floor-load; fix ISO pinwheel & `layersPerPallet === 0` double-stack; add overweight banner + include warnings in WhatsApp/PDF.
   - **#11 NMFC:** Guard `qty > 0` on alerts; use proportional boundary threshold for Class 300/400; display per-unit Class in UI; guard `Infinity PCF`.
   - **#12 Landed Cost:** Derive banner recommendation directly from `bestOption` (zero contradiction); fix weight-driven W/M break-even copy; disclose 110% CIF insurance; auto-zero VAT warning on US CBP; display 40ft FCL & full breakdown in UI/PDF.
   - **#13 Commercial Invoice & #14 Packing List:** Rewrite PDF layout using dynamic `y` cursors (`splitTextToSize`) + `sanitizePdfText` + page numbers (eliminating all overlaps/mojibake); add missing Exporter/Consignee/Shipper labels & placeholders; fix Packing List Imperial import bug, UI negative clamping, and row-vs-total rounding; add live summary preview & per-line totals.
4. **Phase 4D — Critical Math, Dead-Field & Handoff Fixes (Global Dispatch #15–#24):**
   - **#15 Load Comparison:** Display `targetRevenue` & `loadedRpm`; add editable `Broker` input; fix offer labeling on delete; implement real mi↔km conversion on unit toggle.
   - **#16 Detention:** Check `hasGateReceipt` in warnings; warn on TONU + detention/layover overlap; document grace rule; integrate `SharedDispatchLoad`.
   - **#17 Fuel Surcharge:** Fix IEEE-754 band floor (`+ 1e-9`); expose `L/100km` & `imp_mpg` (matching catalog); hide irrelevant controls in `%` mode; replace `Δ` with `Delta` in PDF.
   - **#18 Rate Con:** Add editable `accessorialNotes` field; add PDF signature & driver/unit lines; sync policy currency symbol; wire auto-import from Load Comparison.
   - **#19 Broker Verification:** Fix self-contradicting red-flag success message; require entity name + authority # before marking Complete; localize BMC-84 text by region; fix IST/UTC PDF contradiction & include webmail red flag in PDF.
   - **#20 POD/Invoice:** Add editable `Broker / Bill-To` & `Carrier / Payee` inputs; require `agreedTotal > 0` & invoice/load refs for Ready status; fix `$-50` & invalid date rollover.
   - **#21 Dispatch Fee:** Display all 3 weekly ROI figures side-by-side (`%`, `Flat`, `In-House`); note employer payroll burden on in-house salary.
   - **#22 Driver Settlement:** Stop dividing `pct_gross`/`flat_load` by hidden stale miles; add negative-settlement warning & W-2/1099 disclaimer in UI/PDF; include base-pay math & signature block in PDF.
   - **#23 Factoring:** Add actual Recourse vs Non-Recourse toggle/comparison (matching SEO) or update SEO; compute true financing APR on `immediateAdvance`; add QuickPay settlement-days input.
   - **#24 Weekly Planner:** Show all 4 cost components in Total Weekly Costs breakdown + `profitPerMile`; fix red loss state & invalid `<label>` wrapping 2 inputs; wire `SharedDispatchLoad` handoffs.
   - **Automated Gate:** Add unit tests for Tools #9–#14 + Chromium contrast (`>= 4.5:1`) & unlabeled-input check into `scripts/test-tools.mjs` / `verify-dist-seo.mjs` so these regressions can never return!


### 8.5 Phase 4 Verification Log (2026-12-13 — Executed & Verified)
- **Headless Chromium Re-Probe (All 24 Routes in `dist/`):**
  - Low-contrast labels (`<3:1`): **40 → 0 across all 24 tools** (`lowCR=0` everywhere).
  - Unlabeled inputs across all 24 tools: **205 → 2** (`unlab=0` on 23/24 tools; only 2 filter selects inside `TruckMasterBrowser.tsx` remain).
  - Frictionless `<ToolNumberInput>` rollout: **Complete across all 24 tools** (zero sticky-`0` / sticky-`30` / decimal-wipe / wheel-scroll traps).
  - Missing `tool-themes.ts` eyebrows on Tools #15–#24: **10/10 fixed** (`Calculators`, `Shipping Docs`, `US & EU Compliance`).
  - JS errors: **0/24** · 375px mobile overflow: **0 px/24**.
- **Automated Verification Suite:**
  - `npm run test` → **19/19 unit tests PASSED** (including Phase 4 regression guards for 32ft default fit, Axle/FSC IEEE-754 precision, LR `hideAmounts`, `incrementLrNumber`, e-Way huge distance, and invalid calendar date).
  - `npm run typecheck` → **0 errors** · `npm run lint` → **0 errors**.
  - `npm run build` → **141/141 routes** prerendered · `npm run verify:seo` → **ALL SEO CHECKS PASSED across 141 routes**.


---

## 9. Google Search Console (GSC) Cleanup, Removal & Priority Submission Plan

> **Important Deployment Order:** Deploy the latest build (`141` prerendered routes + updated `public/sitemap*.xml` + `public/.htaccess`) to `https://zaftys.com` **first**, verify live HTTP `200` / `301` responses, and **then** execute the GSC steps below.

### 9.1 Sitemap Strategy (Already Updated in `public/`)
All sitemaps are already rebuilt and verified at **141 canonical HTTPS URLs** with zero legacy/redirected/noindex URLs:
- `https://zaftys.com/sitemap_index.xml` **(Recommended to submit in GSC)** — gives separate coverage/indexing reports for:
  - `sitemap-core.xml` (**65 URLs** — commercial pages, corridors, industries, use cases, compare/alternatives)
  - `sitemap-tools.xml` (**25 URLs** — `/free-tools` hub + 8 India tools + 16 Global/US tools)
  - `sitemap-blog.xml` (**51 URLs** — `/blog` hub + 47 blog posts + `/reports` hub + 2 market reports)
- `https://zaftys.com/sitemap.xml` (**141 URLs** — flat combined sitemap, referenced in `public/robots.txt`).
- **GSC Cleanup Rule:** In GSC → *Indexing → Sitemaps*, keep **either** `sitemap_index.xml` **or** `sitemap.xml` (delete any old duplicate/stale sitemap entries like `/sitemap.php` or legacy `/resources` sitemaps so GSC tracks one clean source of truth).

---

### 9.2 Old / Legacy URLs — DO NOT Use GSC Removals on 301 Redirects!
Every legacy URL below already has a **server-side HTTP `301` redirect** in `public/.htaccess` (lines 14–86).
**Do NOT submit these to GSC's Removals tool** — Removals suppresses the URL without transferring link equity. Let Googlebot recrawl the `301` naturally (or click *Test Live URL* once on the canonical target).

| Old / Stale URL Sighted in GSC / Google | Server Action in `.htaccess` | Canonical Destination | GSC Action |
|---|---|---|---|
| `https://zaftys.com/nancy-ai` | `301` (`:53`) | `/nan-c` | **Do NOT remove.** Let 301 pass equity; request indexing on `/nan-c`. |
| `https://zaftys.com/tools` | `301` (`:55`) | `/free-tools` | **Do NOT remove.** Let 301 pass equity; request indexing on `/free-tools`. |
| `http://zaftys.com/blog/dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan` (and any `http://` or `www.` URL) | `301` (`:14–16`) | `https://zaftys.com/...` | **Do NOT remove.** Request indexing on the `https://` canonical URL. |
| `/free-tools/gta-gst-rcm-calculator` & `/resources/gta-gst-rcm-calculator` | `301` (`:80`) | `/blog/gst-on-gta-rcm-forward-charge-consignment-note-rules-guide` | **Do NOT remove.** Let 301 consolidate into the GST guide. |
| `/resources/<8-india-tool-slugs>` | `301` (`:83`) | `/free-tools/<slug>` | **Do NOT remove.** Let 301 pass equity. |
| `/tms`, `/platform`, `/technology`, `/technology/*` | `301` (`:43–49`) | `/zaftys-tms` & children | **Do NOT remove.** |
| `/services`, `/tranzfort-network`, `/intelligence/ai` | `301` (`:50–52`) | `/logistics`, `/network/tranzfort`, `/nan-c` | **Do NOT remove.** |
| `/corridors`, `/corridors/*`, `/logistics/corridors/surat-nagpur-chandrapur`, `.../pune-round-trip` | `301` (`:63–68`) | `/logistics/corridors/*` | **Do NOT remove.** |
| `/industries/mining`, `/industries/retail`, `/industries/retail-distribution` | `301` (`:58–60`) | `/industries/coal-mining`, `/industries/fmcg` | **Do NOT remove.** |
| `/resources/reports*`, `/reports/global-logistics-market-2026-2033*` | `301` (`:71–77`) | `/reports/global-logistics-market-2027-2036` | **Do NOT remove.** |

### 9.3 URLs to Actively Remove via GSC Removals (ONLY If Indexed)
Check `site:zaftys.com` and GSC → *Pages* for any of these non-public/utility paths. If any appear as **Indexed**, submit them under GSC → *Indexing → Removals → Temporary Removal* (they are already blocked by `robots.txt` / `X-Robots-Tag: noindex`):
- `https://zaftys.com/login` & `https://zaftys.com/login/activate`
- `https://zaftys.com/reports/*/read` (e.g., `/reports/global-logistics-market-2027-2036/read`)
- Any `https://zaftys.com/api/*` or direct `https://zaftys.com/files/market-reports/*.pdf` URL
- Any `https://zaftys.com/downloads/*.pdf` URL if you prefer HTML landing pages over direct PDF snippets (already `X-Robots-Tag: noindex, follow` via `.htaccess:133–135`)

---

### 9.4 Priority GSC URL Inspection & "Request Indexing" Queue (Post-Deploy)
GSC enforces a daily quota (~10–12 manual *Request Indexing* clicks per day). Submit in this exact 3-day priority order:

#### Day 1 — Flush Stale Pricing/Ad/Copy Sightings & Launch Top Commercial Pages (10 URLs)
1. `https://zaftys.com/` *(updated H1 spacing, USD pricing, 24 Free Tools)*
2. `https://zaftys.com/pricing` *(cleaned USD pricing, removed AI meta-speak)*
3. `https://zaftys.com/zaftys-tms` *(keyword-optimized title + USD pricing)*
4. `https://zaftys.com/exim-tms` *(**NEW** Global EXIM USD landing page)*
5. `https://zaftys.com/nan-c` *(replaces `/nancy-ai`, locked `4–32 GB RAM`)*
6. `https://zaftys.com/about` *(fixed 0% commission consistency)*
7. `https://zaftys.com/free-tools` *(unified 24-tool directory with market filters)*
8. `https://zaftys.com/logistics/dedicated-fleet` *(fixed 4× marquee DOM duplication)*
9. `https://zaftys.com/blog/industrial-tms-control-stack-india` *(fixed `L₹` corruption)*
10. `https://zaftys.com/blog/dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan` *(flush `http://` canonical leak)*

#### Day 2 — New BOFU Comparison Pages & Core Dispatch Tools (11 URLs — Unified `/free-tools/*`)
1. `https://zaftys.com/alternatives/tms-software-india` *(**NEW**)*
2. `https://zaftys.com/compare/zaftys-vs-superprocure` *(**NEW**)*
3. `https://zaftys.com/compare/zaftys-vs-shipsy` *(**NEW**)*
4. `https://zaftys.com/compare/zaftys-vs-tally-for-transport` *(**NEW**)*
5. `https://zaftys.com/compare/tranzfort-vs-blackbuck-vahak` *(**NEW**)*
6. `https://zaftys.com/free-tools/load-comparison-calculator` *(**NEW**)*
7. `https://zaftys.com/free-tools/detention-layover-calculator` *(**NEW**)*
8. `https://zaftys.com/free-tools/fuel-surcharge-calculator` *(**NEW**)*
9. `https://zaftys.com/free-tools/rate-confirmation-generator` *(**NEW**)*
10. `https://zaftys.com/free-tools/broker-carrier-verification` *(**NEW**)*
11. `https://zaftys.com/free-tools/pod-invoice-checklist` *(**NEW**)*

#### Day 3 — New Dispatch Economics Tools & Updated High-Value Pages (9 URLs — Unified `/free-tools/*`)
1. `https://zaftys.com/free-tools/dispatch-fee-calculator` *(**NEW**)*
2. `https://zaftys.com/free-tools/driver-pay-settlement-calculator` *(**NEW**)*
3. `https://zaftys.com/free-tools/freight-factoring-calculator` *(**NEW**)*
4. `https://zaftys.com/free-tools/weekly-dispatch-planner` *(**NEW**)*
5. `https://zaftys.com/blog/tms-software-pricing-india-2026-3-year-tco-comparison` *(recomputed USD TCO)*
6. `https://zaftys.com/free-tools/eway-bill-validity-calculator` *(removed `Ad` DOM spam + fixed logic)*
7. `https://zaftys.com/free-tools/packing-list-generator` *(unified `/free-tools/*` + removed `ZAFTYS ZAFTYS` DOM spam + fixed PDF)*
8. `https://zaftys.com/network/tranzfort` *(keyword-optimized title + 0% commission)*
9. `https://zaftys.com/resources` *(expanded copy + fixed duplicate CTA)*
