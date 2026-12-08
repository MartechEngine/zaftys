# Website Improvement — Full-Site Microscopic Audit & Remediation Blueprint (`zaftys.com`)

> **Audit Date:** 2026-12-08  
> **Audit Scope:** Strictly read-only microscopic inspection of the **entire website**: all 116 prerendered pages, Zone A commercial pages & layouts, Zone B blogs (37 posts), market reports (2), all 14 free tools (see companion deep-dive [tool-review-dec-26.md](./tool-review-dec-26.md)), code quality, dead code, performance/CWV, Hostinger/PHP security, technical SEO, keywords, JSON-LD schema, full internal link graph, and **live Google Search Console (GSC) data (24h, 7d, 28d)**.

---

## 1. Live Google Search Console (GSC) Diagnosis (24h / 7d / 28d)

### 1.1 Headline Metrics & Trajectory
- **Rapid Impression Growth:** Daily impressions grew **4.6×** in 3 weeks (`163/day` on Nov 9 → `753/day` on Dec 1–3).
- **28-Day Totals:** `133 clicks` · `12,943 impressions` · `1.03% blended CTR`
  - **Desktop:** `83 clicks` / `6,883 imp` / **`1.21% CTR`** / **Avg Pos `6.81`**
  - **Mobile:** `50 clicks` / `6,000 imp` / **`0.83% CTR`** / **Avg Pos `9.73`** (**-2.92 position mobile ranking gap** and **-31% mobile CTR** vs Desktop — directly correlated with the 1.27 MB `blog-data` chunk, 2.57 MB hero JPG, 10 concurrent autoplaying ad videos, and 1,500px mobile TOC wall found in §§4–6 below!).
- **7-Day Totals:** `36 clicks` / `4,564 imp` (`0.79% CTR`, Mobile pos `11.67` vs Desktop `7.91`).
- **Last 24h Breakout:** `8 clicks` / `736 imp` — **6 of 8 `/free-tools/*` pages just broke onto Page 1–2**:
  - `/free-tools/diesel-escalation-calculator` (`7 imp`, **pos `3.86`**)
  - `/free-tools/32ft-container-load-calculator` (`2 imp`, **pos `4.00`**)
  - `/free-tools/trip-profit-calculator` (`6 imp`, **pos `4.33`**)
  - `/free-tools/lr-bilty-generator` (`5 imp`, **pos `5.60`**)
  - `/free-tools/freight-rate-calculator` (`19 imp`, **pos `6.21`**)
  - `/free-tools/eway-bill-validity-calculator` (`6 imp`, pos `20.17`)

### 1.2 Massive Page-1 CTR Leaks (Immediate Traffic Multipliers)
| Page | 28d Imp (24h) | 28d Clicks | CTR | Avg Pos | Why Clicks Are Leaking & Fix |
|---|---:|---:|---:|---:|---|
| `/blog/32-feet-container-truck-dimensions-payload-sxl-mxl-guide` | **2,856** (304) | 9 | **0.32%** | **6.54** | Queries `sxl meaning` (**116 imp in 24h alone**), `sxl size` (118 imp), `32 feet single/multi axle container capacity` (50 imp), `32ft sxl container capacity` (**pos 2.62**) get **0 clicks**. Rewrite title/description to lead with exact answer hook (`SXL vs MXL Meaning, 32ft Dimensions in mm/ft & 7T/15T Payload Chart + Free Load Calculator`). |
| `/blog/india-axle-load-gvw-limits-heavy-freight` | **1,302** (71) | 6 | **0.46%** | **6.47** | Queries `axle load limit` (pos 9.36), `6 axle truck weight limit` (pos 4.0), `maximum gvw for rigid trucks` (pos 9.2). Sharpen title/meta with `MoRTH GVW Chart (18.5T–55T) & Fine Table + Free GVW Calculator`. |
| `/blog/truck-freight-rates-india-cost-rate-benchmarking-guide` | **1,639** (30) | 16 | **0.98%** | **9.32** | Commercial queries `truck freight rates per km india` (pos 31), `truck transport cost per km india` (pos 34) sit on Page 3–4; strengthen internal anchor links + embed rate table snippet above fold. |
| `/blog/container-trucking-logistics-india` | **251** (14) | 0 | **0%** | **11.22** | Cannibalizes `/blog/32-feet-container-...` & `/logistics/container-transportation`. Differentiate strictly toward JNPT/Mundra EXIM container backhaul. |
| `/blog/commercial-vehicle-verification-india-bogus-trucks-fraud-prevention` | **131** (3) | 0 | **0%** | **10.96** | Page-2 cusp; boost internal links & tighten CTR title (`VAHAN & SARATHI Truck Verification Checklist`). |
| `/blog/transporter-indent-management-otif-india-placement-sla-guide` | **122** (9) | 0 | **0%** | **8.96** | Ranks **pos 2.43** for `daily indent` with 0 clicks — add explicit "Daily Indent Sheet Format" hook. |
| `/reports/digital-freight-matching-market-2027-2036` | **277** (14) | 0 | **0%** | **39.38** | 124 imp on `digital freight matching market` + 75 on `digital freight matching`; 0 blog posts currently link to this report! |

### 1.3 Live Index Canonical & Redirect Leaks Seen in GSC
- **`http://www.zaftys.com/`** (`49 imp`, `2 clicks` in 28d; **still `9 imp` in last 24h**), **`http://zaftys.com/`** (`6 imp`), **`https://www.zaftys.com/`** (`3 imp`) are still indexed alongside `https://zaftys.com/`.
- **`https://zaftys.com/intelligence/ai`** (`77 imp` in 28d, **`62 imp` in last 7d!**) and **`/nancy-ai`** (`1 imp`) are still showing in Google Search despite 301 rules in `.htaccess` — aggravated by missing HSTS, internal `paths.intelligence.ai` links, and legacy crawl retention.
- **Zero Rich Results (`Search appearance.csv`):** Only `Product snippets` (`11 imp, 0 clicks`). **0 FAQ / SoftwareApplication / Rich Article snippets** triggered, explained by the invalid Schema.org types & duplicate `Organization` blocks found in §5.3.

### 1.4 Geography Signal (Validating Tier-1 Global Expansion)
- **India:** `122 clicks / 10,455 imp / 1.17% CTR / pos 5.69` (80.8% of impressions, 91.7% of clicks).
- **Tier-1 Global Already Arriving (`1,150+ imp/mo`, ~0.3% CTR):** **United States** (`720 imp`, **307 imp in last 7d!**, pos `17.13`, `0.14% CTR` — already receiving impressions for US queries like `spread axle weight limits`, `are spread axles legal`, `axle spacing per state`, `trucking rates`), **UK** (`118`), **Germany** (`90`), **Canada** (`59`), **UAE** (`57`), **Netherlands** (`50`), **Singapore** (`44`), **Australia** (`24`). Un-orphaning `/tools/*` and publishing the 10 drafted global blogs directly monetizes this existing Tier-1 footprint.

---

## 2. P0 Critical Bugs (Fix Immediately — Live Production Breakage & Security)

| # | Area | Exact File & Line | Bug / Vulnerability | Concrete Fix |
|---|---|---|---|---|
| **1** | **Security / CI** | `.github/workflows/deploy.yml:65–88`; `scripts/generate-zaftys-secrets.mjs:65` | **Plaintext FTP (port 21)** transmits `FTP_PASSWORD` & `zaftys-secrets.php` (`DB_PASS`, `SMTP_PASS`, `MIGRATE_TOKEN`, `IP_HASH_SALT`) unencrypted AND deploys secrets **inside webroot (`public_html/config/`)**; `dangerous-clean-slate: true` wipes rate-limit files every deploy. | Switch to `ftps` or SFTP/SSH; deploy `zaftys-secrets.php` above `public_html` (`../config/zaftys-secrets.php`, already supported by `_config.php:11`); exclude rate-limit dir. |
| **2** | **Security / PHP** | `public/api/visit-digest.php:44–48, 95–115` | **CSV Formula Injection:** Unauthenticated `POST /api/visit.php` writes attacker-controlled `path`/`referrer`/`utm_*` into emailed CSV without escaping leading `=`, `+`, `-`, `@`, `\t`, `\r`. | Strip `[\r\n]` and prefix values matching `/^[=+\-@\t\r]/` with `'` before CSV quoting. |
| **3** | **Security / Privacy** | `src/pages/Login.tsx:30–43, 236–254, 274`; `src/App.tsx:138–140` | **3-in-1 Bug:** (a) `<a href={mailtoCompany}>` passes function reference instead of `mailtoCompany()`! (b) Collects real passwords while Microsoft Clarity session replay is active (Show Password exposes plaintext) then discards them and never links to `https://app.zaftys.com`. (c) Passes `email` in query string → leaks PII into **GA4** (ToS violation) & `zaftys_page_visits` CSV! | Call `mailtoCompany()`; remove fake password capture (link directly to `https://app.zaftys.com` + separate Activation form); pass `email` via Router `state` (not URL); exclude `/login*` from Clarity & `visit.php`. |
| **4** | **SEO / Prerender** | `scripts/prerender.mjs:33–36, 89–95, 124` | **32 KB `<head>` Bloat Bug:** Snapshotting `/` first overwrites `dist/index.html` with Sonner's 14.6 KB `<style>`, causing all 115 subsequent routes to double-inject **29.4 KB of `<style>`**, pushing `canonical` (byte 31,836), `description` (31,931), and `og:title` (32,185) past the 32 KB scraper truncation limit! | Remove unused `sonner` entirely, AND prerender `/` **last** (or write to temp and swap) + hoist Helmet tags cleanly. |
| **5** | **UI / Runtime** | `src/pages/GlobalTools.tsx:59–77` | Passes 5 non-existent `<PageHero>` props (`eyebrow/subtitle/backgroundImage/backgroundAlt/compact`) & 2 invalid `<Button>` variants (`hero/heroOutline`) — `/tools` hero renders without badge, description, or background image. | Use `badge`, `description`, `imageSrc`, `imageAlt`, `<CTAGroup>` (`accent` / `on-dark-outline`), and add `globalToolsHubSchema`. |
| **6** | **Broken 404s / `.htaccess`** | `src/pages/tools/*.tsx` (10 links); `public/.htaccess:42–48, 97–107` | **10 hard 404 links** in Global Tool `relatedLinks` to 7 unpublished `/blog/*` slugs; `/tools` + 6 `/tools/*` pages are **100% orphaned** (0 links from rest of site) & missing Apache SPA fallback in `.htaccess`; 4 legacy `/technology/*` sub-routes missing Apache 301s. | Repoint `relatedLinks` to live pages until global blogs publish; link `/tools` in Nav/Footer/Resources/FreeTools/Home; add `^tools(?:/[A-Za-z0-9-]+)?/?$` & 4 `/technology/*` 301s in `.htaccess`. |
| **7** | **UI / Reports** | `src/components/market-reports/ReportDownloadGate.tsx:61–103`; `ReportPdfReader.tsx:66–70` | **Stale React state closure** breaks Download/Read for returning unlocked users (click 1 dead, click 2 runs wrong action); raw `<iframe>` PDF breaks on iOS/Android; `report-pdf.php` lacks HTTP Range (forces full 7.23 MB / 3.68 MB download). | Pass `actionIntent` directly into `finishIntent(actionIntent, token)`; validate token/403; add "Open in new tab" + Range support in `report-pdf.php`. |
| **8** | **UI / Forms** | `src/pages/Careers.tsx:37–53, 211–213, 273–282`; `public/api/careers.php:35–37` | All 3 **"Apply Now" buttons are dead** (no `onClick`/`href`/`Link`); required Resume Upload silently discards the file and emails `"Resume file name (not attached)"`. | Wire buttons to scroll & pre-select role; submit `FormData` with PDF/DOCX validation in `careers.php` (or replace with CV/LinkedIn URL). |
| **9** | **UI / Contrast** | `src/pages/logistics/LogisticsServiceLeaf.tsx:104–120`; `LogisticsServiceSection.tsx:151–153` | **Invisible 1:1 Navy-on-Navy CTA link** (`text-primary` on `bg-navy`) on all 5 `/logistics/*` service leaves. | Add `surface?: "light" \| "navy"` prop and use `text-white/90` on navy. |
| **10** | **Data / Blog** | `src/lib/blog-data.ts:5474`; `DeepResearchBlogLayout.tsx:684`; `BlogExhibits.tsx:51,314,762`; `blog-exhibits-*.ts` | `tms-software-pricing-...` has invalid **`category: "tms"`** (blank pill, hidden from `/blog` filters); **7 non-liability posts** show `"WhatsApp liability desk"`; **5 raw `[label](url)` links** render literally in exhibits; **9 undefined `zaftysViz.amber/slate/muted`** chart colors at runtime! | Fix `category: "technology"`; add `whatsappLabel` prop; render exhibit text with `<RichText />`; define `amber/slate/muted` on `zaftysViz`. |
| **11** | **Legal / Trust** | `src/lib/legal/terms-sections.ts:7`; `src/pages/Documents.tsx:259–260`; `src/pages/Network.tsx:31–40` | Live `/terms` exposes internal draft warning: *`"Review by an Indian advocate is recommended..."`*; `/documents` renders literal markdown backticks in table headers; `/network/tranzfort` `highlightIcons`/`highlightLinks` are completely misaligned. | Remove advocate disclaimer; remove backticks in `Documents.tsx`; co-locate `icon/href/ctaLabel` in `networkHighlights`. |
| **12** | **Security / `.htaccess`** | `public/.htaccess:22, 32–33, 113–120`; `public/api/_bootstrap.php:8,23` | Zero HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`); `/api/_*.php` helpers directly web-executable; wildcard `Access-Control-Allow-Origin: *` across all APIs; case-sensitive `\.pdf$` block. | Add full security headers + `RewriteRule ^api/_ - [F,L]` + `[NC]` on PDF block; lock CORS `Origin` to `https://zaftys.com`. |
| **13** | **Tools P0s** | `src/lib/tools/tool-pdf.ts`, `ToolPageLayout.tsx:228`, `OdcPermitMatcher.tsx`, `TripProfitCalculator.tsx`, `ContainerPalletLoadCalculator.tsx`, `LandedCostLclFclCalculator.tsx`, `CommercialInvoiceGenerator.tsx`, `PackingListGenerator.tsx` | Full details in [tool-review-dec-26.md](./tool-review-dec-26.md): WinAnsi `₹`/`−` PDF corruption; `overflow-hidden` breaking `lg:sticky` on 6 tools; missing `.hw-lcd-panel`; 49T vs 55T ODC bug; unscaled round-trip `costBars`; 50% container toggle drop; 20ft FCL capacity ignored; zero PDF pagination + crushed 40px inputs + ghost `SKU` + missing `pkgType`/`Date`. | Execute Sprint A of [tool-review-dec-26.md](./tool-review-dec-26.md). |

---

## 3. UI/UX, Forms, Navigation & Accessibility Audit (Zone A + Zone B)

### 3.1 Functional Form, Scroll & Layout Defects (`P1`)
- **`Contact.tsx:31–138, 198–200, 318–364`:** Ignores `?topic=` and `?useCase=` params passed by `NanC.tsx`, `Documents.tsx`, and `use-cases-data.ts`; doesn't re-sync `searchParams` when already on `/contact`; submits hidden ghost `demoMode: "15-Min Zoom / Google Meet"`; phone/email info cards aren't clickable `tel:`/`mailto:` links; lacks `response.ok` check & phone/PIN validation.
- **`Footer.tsx:58, 67, 117, 136` & `Blog.tsx:293` & `newsletter.ts:14`:** Uncontrolled `<input name="website">` honeypot is never read (`newsletter.ts` hardcodes `website: ""` — zero bot protection!). Footer `2xl:grid-cols-8` squishes columns to `~124px` overflowing `info@zaftys.com` & Play Store badge (cap at `xl:grid-cols-4`).
- **`PartnerEnquiryForm.tsx:170–185` & `Partner.tsx:34–37`:** `expandMode` not cleared on reset; `#ownership-partner` / `#fleet-partner` hashes don't scroll into view.
- **`IndustryDetail.tsx:34–35`:** Prepends `"Hi ZAFTYS,\n\n"` onto `whatsappPrefill` which already starts with `"Hi ZAFTYS,"` (double greeting).
- **White Hero Gap (`NanC.tsx:39`, `Documents.tsx:131`, `Pricing.tsx:61`, `UseCases.tsx:60, 362`):** `pt-24` on white wrapper above `bg-navy` hero leaves a 16–32px white bar under the fixed navbar. Move padding into the dark hero section.
- **Hash Scroll Broken (`Pricing.tsx:219, 252`, `App.tsx:130–133`):** `/pricing#ai-packs` fails to scroll cleanly on lazy mount and lacks `scroll-mt-28`. Add central hash-scroll retry in `ScrollToTop`.
- **Z-Index Collision (`WhatsAppButton.tsx:53` vs `Navigation.tsx:86`):** Both use `z-50`, so `WhatsAppFab` floats over the open mobile nav drawer (change FAB to `z-40`).
- **Hero Animation Flicker (`index.css:176–178`, `PageHero.tsx:74–90`, `HomeHeroSection.tsx:53–65`):** `.animate-fade-in-up` lacks `animation-fill-mode: both` AND starts at `opacity: 0` on above-the-fold LCP text (remove opacity-0 start on heroes).
- **Gradient & Offset Mismatches:** Embedded `HomeBlogTeasers` & `HomeReportsTeasers` fade `from-white` on `bg-surface`; `Fleet.tsx:105` sticky `top-16` collides with 80px unscrolled navbar; `HomeHeroSection.tsx:67` CTA says `"Book a TMS Demo"` but links to `/zaftys-tms` instead of `/contact?intent=demo`; `CorridorLeaf.tsx:67–76` puts two orange `variant="accent"` buttons side-by-side and skips `cta_whatsapp` tracking; `IntelligenceLeafLayout.tsx:14` hardcodes `heroTechnology` on Network leaves; `TmsScreensCarousel`/`TranZfortScreensCarousel` duplicate clones under `prefers-reduced-motion: reduce`; `NotFound.tsx:17` `"404"` overlaps `<h2>`.
- **Soft-404s on Unknown Slugs:** `UseCases.tsx:51–55` renders hub instead of `<NotFound />`; `CorridorLeaf.tsx:316–318` client-redirects instead of `<NotFound />`.
- **Blog & Ad UX (`Blog.tsx`, `DeepResearchBlogLayout.tsx`, `SmartAdSlot.tsx`):**
  - `/blog` dumps all **37 cards + 37 images** with no search, no pagination/Load More, no filter counts, and no `?category=` URL sync.
  - Mobile TOC (`DeepResearchBlogLayout.tsx:458–473`) expands up to **27 links** above Chapter 1 (~1,500px pushdown) — wrap in `<details>`.
  - `StickyAdFirstRail` (`SmartAdSlot.tsx:348–377`) forcibly yanks sidebar back to `top: 0` 220ms after any scroll >60px, fighting desktop readers using the TOC!
  - **`1024px–1279px` (`lg`) Ad Dead Zone:** Zero ads render on `lg` laptops (`xl:block` vs `lg:hidden`).
  - `FreeTools.tsx:92` renders `<MobileHorizontalAdCarousel visibility="always" />` **above** the tool grid on all breakpoints.

### 3.2 Accessibility (WCAG 2.1 AA) & Semantic HTML Audit
1. **84+ Invalid Interactive Nestings (`<Link><Button>` / `<a><Button>`):** Violates HTML5 & WCAG 4.1.2 across `Navigation`, Home sections, `About`, `Fleet`, `Technology`, `NanC`, `Documents`, `Pricing`, `UseCases`, `Industries`, `Resources`, `Logistics*`, `NetworkHub`, `IntelligenceHub`, `NotFound`. Convert all to `<Button asChild><Link to="...">`.
2. **Systemic WCAG AA Contrast Failures (`src/index.css` & `Footer.tsx`):**
   - `--accent` (`#ff7a1a`) with `#ffffff` = **2.96:1** (fails AA on every `variant="accent"` button & `text-accent` label on light surfaces).
   - `--whatsapp` (`#22c35d`) with `#ffffff` = **2.20:1** (darken to `#15803d` ≥ 5.1:1).
   - `Footer.tsx` `text-gray-500` on `bg-navy` = **3.37:1** (bump to `text-gray-300`/`text-gray-400`).
   - `IntelligenceVisuals`/`AgentChatMediaPair` `text-white/40` on `#121a2b` = **~3.0:1** (bump to `text-white/70`).
3. **Missing Landmarks:** 37 of 39 Zone A routes lack `<main id="main-content">`; `Navigation.tsx` lacks `<header>`, `aria-label="Primary"`, and a Skip-to-content link.
4. **Heading Hierarchy Defects:** Hidden mobile `<h1>` on `Login.tsx:71,88` & `LoginActivate.tsx:104,121` (`hidden lg:flex`); `h1 → h3` skips on `Contact`, `About`, `Pricing`, `UseCases`; flat `h2 → h2` on `Resources.tsx:88,106`; `h3 → h4` footer nesting; `NotFound.tsx` puts `<h1>` on decorative `"404"`.
5. **Missing ARIA & Labels:** `Footer.tsx:118` newsletter `<Input>` has no label/`aria-label`; `Contact.tsx:369` `<Label htmlFor="interest">` mismatched with `<SelectTrigger>`; `Navigation.tsx:200` mobile toggle missing `type="button"` & `aria-expanded`, desktop dropdowns lack click-outside/`Escape`; `Pricing.tsx:88–107` toggles lack `aria-pressed`; `ReportDownloadGate.tsx:140` & `BlogExhibits.tsx:407` modals lack `Escape`/focus-trap/scroll-lock.
6. **19 `<img>` Tags Missing `width`/`height` Attributes** (CLS risk across `HomeBlogTeasers`, `HomeReportsTeasers`, carousels, `About`, `Industries`, `IndustryDetail`, `LogisticsServiceSection`, `ReportCover`, `BlogExhibits`).

### 3.3 Brand, Product Copy & Zone Boundary Consistency
- **Zone A / Zone B Ad Boundary:** **CLEAN PASS** (zero ads rendered on Zone A commercial pages).
- **Brand & Copy Inconsistencies:**
  - Uncanonical `"ZAFTYS Logistics"` (instead of `"ZAFTYS"` or `"ZAFTYS Logistics Solutions Pvt Ltd"`) in `LegalDocument.tsx:99`, `privacy-sections.ts:4`, `terms-sections.ts:16`, `MarketReportLayout.tsx:552`, `blog-data.ts:4574`.
  - Stale **"GTA GST Calculator"** claims (tool was removed & redirected to blog) in `home-copy.ts:59`, `Resources.tsx:26`, `MarketReports.tsx:241–245`, `Documents.tsx:88–92,340`, `use-cases-data.ts:184,339`.
  - Contradictory AI status: `intelligence-hub-copy.ts:38,129` labels `"Supply Chain AI"` as `"Research — Not sold as a finished module"` while linking to `/nan-c` (`"Shipped in ZAFTYS TMS"`).
  - Dead nav checks in `Navigation.tsx:107–110, 215–218` (`entry.id === "intelligence" | "network"`), broken `/fleet#heavy` & `/fleet#contract` anchors (`constants.ts:258,294`), duplicate Footer link to `/nan-c` (`nav-config.ts:106` vs `130`).

---

## 4. Code Quality, Dead Code, Performance (CWV) & Security Audit

### 4.1 TypeScript & ESLint Health (33 `tsc` Errors + 12 ESLint Problems Hidden Today)
- `package.json` `"build"` and `.github/workflows/deploy.yml` run `vite build` (SWC only) and **never run `tsc`**; `tsconfig.app.json` has `strict: false`, `noUnusedLocals: false`, `noUnusedParameters: false`, and `eslint.config.js:23` turns `@typescript-eslint/no-unused-vars` OFF.
- **Fix all 6 ESLint errors & 6 warnings:**
  - `textarea.tsx:5`: `export type TextareaProps = ...` (fixes empty interface error).
  - `site-paths.ts:84` + `UseCases.tsx:25,64,70,319,410,477`: Rename `useCasePath` → `getUseCasePath` (fixes 5 `rules-of-hooks` false-positive errors); remove `export { useCaseList }` at `UseCases.tsx:33`.
  - `MarketReport.tsx:18` & `ReportPdfReader.tsx:27`: Extract `reportSlug` above `useEffect`.
  - `badge.tsx:29` / `button.tsx:79`: Extract `*Variants` or scope `react-refresh` override to `src/components/ui/**`.
  - Delete unused `src/components/ui/sonner.tsx`.
- **Fix remaining `tsc` errors:** Export `BlogFaq` from `blog-data.ts` (10 files); fix `LogisticsServiceCopy` union type (`logistics-hub-copy.ts:297`); type `heroAspectRatio?: ImageAspectRatio` (`blog-data.ts`); stringify `mobile` in `TranZfortAppCta.tsx:42`; type `subscribeNewsletter` error return (`newsletter.ts:6`); add `"typecheck": "tsc -p tsconfig.app.json --noEmit"` to `package.json` & CI.

### 4.2 React Anti-Patterns & Logic Bugs
- **`DeepResearchBlogLayout.tsx:194–225`:** `useActiveHash(toc.map(...))` passes a fresh array every render, **destroying and recreating `IntersectionObserver` on every render**. Memoize `tocIds`.
- **`ResponsiveImage.tsx:42–84`:** `opacity-0` until JS `onLoad` hurts LCP on `priority` images and never resets on `src` change or `img.complete`.
- **`App.tsx:135–141`:** `trackPageview(page, document.title)` fires synchronously *before* lazy route & Helmet update, logging the **previous page's title** to GA4.
- **`use-toast.ts:6, 169–177`:** `[state]` in `useEffect` deps causes listener churn; `TOAST_REMOVE_DELAY = 1000000` retains timers for 16.6 min (reduce to `5000`, deps `[]`).
- **`useToolStorage.ts:23–41`:** `clear()` removes key then triggers `useEffect` immediately re-writing `initialValue`; synchronous JSON write on every keystroke hurts INP (debounce 250ms).
- **`SmartAdSlot.tsx:82, 164–171, 205, 239`:** AdSense `<ins>` never loads `adsbygoogle.js` or calls `push({})`; brittle `className.includes("min-h-[215px]")` sniffing; undefined CSS classes `ad-media-animate` / `ad-sheen-sweep`.
- **Uncleaned `setTimeout`s & Index Keys:** Clean up timers in `LrBiltyGenerator.tsx:281`, `BlogExhibits.tsx:486,497` (also drop deprecated `execCommand("copy")`), `ToolActionBar.tsx:53`, `DieselEscalationCalculator.tsx:83`; replace array-index React `key`s (`Careers.tsx`, `Contact.tsx`, `SEO.tsx`, etc.); add `{ passive: true }` on `Navigation.tsx:67`.

### 4.3 Dead Code, Unused Packages & ~42 MB Public Bloat
- **Dead `src/` Files (13 files to delete):** `Services.tsx`, `SupplyChainAiPage.tsx`, `TransportationExplorer.tsx`, `transportation-matrix.ts`, `supply-chain-ai-article.ts`, `ImageContentCard.tsx`, `MediaPlaceholderFrame.tsx`, `ServiceCard.tsx`, `components/ui/use-toast.ts`, `components/ui/sonner.tsx`, `components/ui/tooltip.tsx` *(keep tooltip ONLY if adopting it for tool helper `?` tips in `tool-review-dec-26.md`)*, `cta-recipe.ts`, `home-sections.ts` + dead `App.tsx:21,94` lazy imports + unused `Select`/`Textarea` in `Careers.tsx:6-8` + 15 unused `src/assets/*.jpg/png` (~2.32 MB).
- **Packages (`package.json`):** Uninstall `sonner`; move `tailwindcss-animate` to `devDependencies`; either register `@tailwindcss/typography` in `tailwind.config.ts:172` (needed by `LegalDocument.tsx:104` `prose`) or remove it; delete stale `bun.lockb`.
- **~42 MB Dead Files Deployed to Hostinger (`public/`):**
  - `public/media/_frames/` (**81 files, 24.8 MB** raw ffmpeg PNGs!) — **DELETE**
  - `public/media/_raw/` (**2 files, 3.35 MB** raw recordings!) — **DELETE**
  - Unreferenced `public/media/tms-ops-overview.webm` & `tms-nan-c-approve.webm` (**6.12 MB**) — **DELETE**
  - Unreferenced `public/images/tms/2026/*.png` (2.0 MB), `tms/_backup-oct31/` (196 KB), `marketing/*.jpg` (1.43 MB), duplicate `reports/global-logistics-market-2027-2036.png` (430 KB), 3 public `ATTRIBUTION.md` files, `debug.log`, `scripts/__pycache__/`, duplicate `config/zaftys-secrets.example.php`, and conflicting `vercel.json` & `public/_redirects` (only 4 redirects vs 25+ in `.htaccess`).

### 4.4 Core Web Vitals & Performance Bottlenecks (Why Mobile Ranks 3 Positions Lower)
1. **1.27 MB Eager `blog-data` Bundle (`dist/assets/blog-data-*.js` = 1,271.78 KB):** Imported statically by `HomeBlogTeasers`, `Blog`, `Resources`, `MarketReportLayout`, and `BlogPost`. **Fix:** Split into `blog-index.ts` (~5 KB metadata) + per-slug dynamic `import()` map in `blog-loaders.ts` → **cuts ~1.2 MB JS from Homepage, `/blog`, `/resources`, and every blog post!**
2. **447.7 KB Initial `index.js` Chunk:** Pulls full `corridors-data.ts` (37.9 KB) via `nav-config.ts` & `schema.ts`, plus unused `sonner`/`tooltip`, with no `manualChunks` in `vite.config.ts`. Extract `corridors-meta.ts` (~1 KB) and split `vendor-react`/`vendor-router`.
3. **10 Concurrent Autoplaying `<video>` Decoders (`SmartAdSlot.tsx`):** Plays MP4s inside `display: none` containers, off-screen slots, and cloned carousel slides with zero `IntersectionObserver`! Plus `IntelligenceVisuals`/`AgentChatMediaPair` download 1–4.5 MB `.webm` files with `preload="auto"` even under `prefers-reduced-motion` (and lack Safari H.264 `.mp4` fallback). **Fix:** Gate mounting by viewport breakpoint (`isLgUp`) + `IntersectionObserver` + `preload="none"` + static `<img>` on clones.
4. **Oversized Images & 125 KB Render-Blocking CSS:** Compress `5-hidden-cost-leaks...jpg` (**2.57 MB** → <150 KB WebP), 5 formula PNGs (**5.3 MB** → <500 KB WebP), banner wide PNGs (436–487 KB → WebP), and `logo-header.png` (97.6 KB, 1775×544 used as `apple-touch-icon` → 180×180 <10 KB). Split 77 `.hw-*` rules & `.deep-research-blog` out of global `index.css` and delete 18 dead `.auth-*`, `.ad-frame-*`, and `.dark` rules (~30% CSS cut).
5. **Hydration & CLS Fixes:** Switch `main.tsx` to `hydrateRoot` (excluding `#lcp-shell`), strip `#lcp-shell` script in `prerender.mjs`, fix `LazyTranZfortScreensCarousel.tsx:37` (`min-h-[320px]` → `min-h-[520px]`), and add `Cache-Control` (`immutable` on `/assets/*`) + `mod_deflate` to `public/.htaccess`.

### 4.5 Remaining PHP & API Hardening (`P1`/`P2`)
- **Runtime DDL & Blocking Geo (`_geo.php:20–54, 72–95`, `visit.php`, `visit-digest.php:92`):** Move `SHOW COLUMNS`/`ALTER TABLE` out of request path into `004_page_visits_geo.sql`; stop calling `ipwho.is` sequentially inside `visit-digest.php` (15,000-row timeout risk) and add `require_once '_db.php'` in `careers.php`/`partner.php`; read `$_SERVER['HTTP_USER_AGENT']` instead of client JSON in `visit.php:29`; hash visitor IPs in `zaftys_page_visits`.
- **Rate Limiter (`_rate-limit.php:41–61`) & Ops Auth (`migrate.php`, `visit-digest.php`):** Use single `fopen('c+')` + `flock(LOCK_EX)` (fix TOCTOU race); add rate-limit GC; return HTTP `429` instead of silent-200 on real form drops (`contact/partner/careers/newsletter.php`); throttle `migrate.php` & `visit-digest.php`; split `migrate_token` vs `digest_token` and decouple `ip_hash_salt`.
- **Report Tokens (`report-pdf.php`, `report-lead.php`):** Move 90-day bearer token from URL query string (`?token=`) to `HttpOnly; Secure; SameSite=Lax` cookie, store SHA-256 hash in DB, scope to `report_slug`, unblock `zoho.com` (`report-lead.php:59`), and add explicit newsletter opt-in checkbox (stop silent force-subscribe at `report-lead.php:111–135`).
- **PDO & SMTP (`_db.php:24`, `_mail.php:49,104–139`):** Set `PDO::ATTR_EMULATE_PREPARES => false`; enforce TLS `verify_peer`/`verify_peer_name` on SMTP socket; normalize `\r\n` + strip header newlines; restrict `CURLOPT_PROTOCOLS` to HTTPS.

---

## 5. Technical SEO, Keywords, Meta Tags, Schema & Crawlability Audit

### 5.1 Title & Meta Description Hygiene
- **27 Branded Titles > 60 chars (12 critical > 65 chars):** Worst offenders: `/use-cases/return-load-truckers` (76 chars, 3 pipes), `/tools/cbm-dim-weight-calculator` (75), `/tools/freight-class-density-calculator` (69), `/reports/digital-freight-matching-market-2027-2036` (68), `/free-tools/{diesel,32ft,axle,eway,trip}` (66–67), `/tools/{landed-cost,packing-list}` (67), `/industries/industrial-logistics` (66). Trim all to ≤58 chars.
- **Double-Brand Repetition in `page-seo.ts`:** Remove manual `| ZAFTYS` / duplicate `ZAFTYS` on `technology` (`L51`), `contact` (`L71`), `careers` (`L76`), `login` (`L81`), `loginActivate` (`L86`); delete dead `pageSeo.technologyHub` & `pageSeo.services`.
- **36 Meta Descriptions > 155 chars (27 critical > 160 chars):** Worst offenders: both Market Reports (200 & 196 chars), `/intelligence/analytics` (180), `/network` (178), `/industries/coal-mining` (177), `/network/transporter-network` (177), `/zaftys-tms/apis` (177), `/logistics/corridors` (176), `/zaftys-tms/fleet-management` (175), `/zaftys-tms` (173). Trim all to 140–154 chars.
- **Canonical / OG Defects:** Remove cross-page `canonical` on `noindex` `/reports/:slug/read` (`ReportPdfReader.tsx:38–40`); stop emitting homepage `og:url` on `noindex` `/login` & `404` (`SEO.tsx:63,82`); add `heroWidth`/`heroHeight` on 13 older blog posts + both Market Reports (`MarketReport.tsx:41`); sync `<html lang>` (`en-IN` vs `en-US`) in `SEO.tsx`.

### 5.2 Keyword Cannibalization Matrix (Consolidate & Assign 1 Primary Term Per URL)
1. **3PL & Contract Logistics (5-way collision):** `/`, `/logistics`, `/logistics/3pl-transportation`, `/logistics/contract-logistics`, and `/use-cases/industrial-shippers` all target `"3PL"` + `"contract logistics India"`. Also `/logistics/industrial-freight` directly overlaps `/industries/industrial-logistics`.
2. **Container Road Transport (5-way collision):** `/industries/container-transport`'s own FAQ (`industries-data.ts:338–340`) admits it is the same service as `/logistics/container-transportation`! **301-redirect `/industries/container-transport` → `/logistics/container-transportation`** (or narrow strictly to EXIM/CHA/ICD cargo), and change `/logistics/corridors` H1 from `"Transport OS"` to `"Pan-India FTL Freight Corridors"`.
3. **Bilty / Load App / TMS Pricing:** `/documents` vs `/use-cases/bilty-billing-operations` (shift use-case to GST freight billing reconciliation); `/blog/online-truck-load-marketplaces-...` uses transactional title `"Truck Load Booking App India"` cannibalizing `/network/tranzfort` (reframe blog as informational guide); drop `₹2,999/mo` from `/zaftys-tms` `<title>` so `/pricing` owns TMS pricing.
4. **7 India Tool ↔ Blog Pairs:** Enforce strict intent split — **Tools** own `[Topic] Calculator / Generator (Free Tool)`, **Blogs** own `[Topic] Rules, Formula & Benchmark Guide` (no `"Calculator"` in blog titles; link up to tool in intro).
5. **Blog-vs-Blog Overlaps (7 clusters):** Thin Dec 2026 ODC stubs (`odc-route-survey...`, `odc-trailer-selection...`) cannibalize flagship 7,036-word `odc-cargo-india-morth-...`; `freight-procurement-strategy...` cannibalizes `spot-market-vs-dedicated-fleet-india`; `commercial-fastag-kyv-ulip...` splits `fastag-mlff-gnss...` & `commercial-vehicle-verification...`; `truck-trip-profit...` overlaps `truck-freight-rates...` & `reduce-empty-return-trips`; `tms-for-heavy-haul` overlaps `industrial-tms-control-stack-india`.

### 5.3 Structured Data (JSON-LD) Fixes (`src/lib/schema.ts`)
1. Replace invalid **`"@type": "LogisticsService"`** (8 pages, `schema.ts:119,307`) and **`"@type": "DeliveryService"`** (10 corridor pages, `schema.ts:324`) with valid **`"@type": "Service"`**; fix corridor `Offer` missing `price` and non-city `areaServed` (`NCR`, `JNPT`, `Nhava Sheva` → `Place`/`AdministrativeArea`).
2. Fix invalid **`billingIncrement: "P1M"` / `"P1Y"`** (`schema.ts:166,181,464,478`) → `billingDuration: 1, unitCode: "MON" / "ANN"`.
3. Fix **`webToolHowToSchema` (`schema.ts:433`)** to accept `hubPath` (stops 9 broken `/free-tools/` 404 URLs on `/tools/*`), and set **`priceCurrency: "USD"`** on `en_US` global tools (`schema.ts:405`).
4. Fix **39 unlinked `author` `Organization` blocks** (`schema.ts:519,582`) by linking `@id: "https://zaftys.com/#organization"` (or named `Person` authors for E-E-A-T); remove duplicate `websiteSchema` from `Technology.tsx:40`; unify `ZAFTYS TMS` `operatingSystem` (`schema.ts:146` vs `443`) and separate TranZfort offer on `/pricing`; trim **14 blog JSON-LD `headline`s >110 chars** (`schema.ts:576`); add `CollectionPage` on `/tools`, `FAQPage` on `/partner`, and `BreadcrumbList` on all 4 legal pages.

### 5.4 Robots, Sitemaps & Verification Scripts
- **`public/robots.txt:1–15` RFC 9309 Bug:** Named `User-agent: Googlebot` / `Bingbot` (`Allow: /`) blocks override `User-agent: *` (`Disallow: /login`), exposing `/login` to Google & Bing! Consolidate to a single `User-agent: *` (`Allow: /`, `Disallow: /login`, `Disallow: /api/`).
- **Duplicate Sitemap Declaration (`robots.txt:18–19`):** Remove `sitemap.php` from `robots.txt` so crawlers only fetch `https://zaftys.com/sitemap.xml` once (add `X-Robots-Tag: noindex` to `sitemap.xml` in `.htaccess`).
- **Fabricated `lastmod: today` (`scripts/generate-sitemap.mjs:14,173–194`):** Remove the `NEW_BLOG_SLUGS` override and stop stamping today's date onto unchanged static/legal pages every build.
- **Stale Scripts:** Rewrite `scripts/verify-dist-seo.mjs` (currently fails on old title assertions) to dynamically validate all `dist/**/index.html` files (title ≤60, desc ≤155, canonical, 0 duplicate `<style>`, valid Schema types, 0 broken internal links), and fix `scripts/check-blog-words.mjs` to read modular `blog-post-*.ts` files.

---

## 6. Content Quality, Blogs (37), Market Reports & Site-Wide Interlink Graph

### 6.1 Interlink Graph & Orphan Repair
- **Un-orphan `/tools` + 6 `/tools/*` pages (currently 0 inbound links from the other 109 pages!):** Add Global EXIM Tools links in `Navigation`, `Footer`, `Home`, `Resources.tsx`, `FreeTools.tsx`, and `MarketReports.tsx`, plus cross-link `/tools/freight-class-density-calculator` & `/tools/packing-list-generator` from sibling tools.
- **Un-orphan 3 Zero-Contextual-Inbound Corridors:** Wire `mumbai-hazira-delhi-ncr`, `raipur-durg-nagpur-chandrapur`, and `bellary-mumbai` into sibling corridor `relatedSlugs`, `BlogHubInterlinkBand.tsx`, and relevant steel/cement/port blogs.
- **Fix 129 Truncated Blog Links (`blog-data.ts:5654–5659`):** Increase `relatedPosts()` cap from 3–4 to **6** so newer posts (`commercial-fastag-kyv...`, `truck-trip-profit...`) don't drop to **0 rendered related-reading inbound links**.
- **Expand `BlogHubInterlinkBand.tsx`:** Currently maps only **13 of 37 blog slugs** (24 fall back to defaults). Map all 37 slugs to their matching tools, corridors, `/reports/*`, and `/tools/*`, and fix mislabeled `Corridor / Desk` badges on lines `24, 69`.
- **Fix `UseCases.tsx:57`:** Replace `.slice(0, 3)` with cyclic/round-robin slicing so `industrial-shippers` & `return-load-truckers` get sibling links; add contextual links from `Home`, `/zaftys-tms`, `/pricing`, and blogs into `/use-cases` and into both **Market Reports** (currently **0 of 37 blogs** link to either report!).
- **Strengthen Hub Cross-Linking:** Add `/tools`, `/documents`, `/logistics/corridors`, `/use-cases` to `Home`; add `/free-tools`, `/tools`, `/pricing`, `/documents`, `/nan-c` to `/blog`; enrich `/resources` (currently ~80 words and 3 links) with featured calculators, reports, and pillar guides; link `/intelligence` in `Footer`.

### 6.2 Blog Quality, Discover & E-E-A-T Upgrades (37 Posts)
- **Fix 9 Thin Dec 2026 "Deep Research" Stubs (302–975 prose words, 0 image exhibits, fake "18–28 min read" badges):**
  - Severely thin (<500w): `offline-local-ai-...` (302w / "18 min"), `truck-trip-profit-...` (321w / "24 min"), `tms-software-pricing-...` (338w / "20 min"), `commercial-fastag-kyv-...` (397w / "22 min"), `dual-ledger-transport-...` (462w / "22 min").
  - Mid-thin (578–975w, 3 featured on Home!): `tds-on-freight-...` (578w / "24 min"), `lorry-receipt-bilty-...` (726w / "26 min"), `odc-trailer-selection-...` (743w / "25 min"), `odc-route-survey-...` (975w / "28 min").
  - **Fix:** Compute `readMinutes` dynamically (`Math.ceil(totalWords / 220)`) and either expand these 9 stubs to ≥2,000 prose words + visual exhibits or downgrade to `template: "basics"` (and stop featuring thin stubs on the Homepage carousel ahead of 6,000-word pillars).
- **Discover & Image Fixes:** Replace `industrial-tms-control-stack-india.jpg` (**1024×682**, fails Discover ≥1200px minimum) with ≥1280×720 WebP; use `post.heroAlt` in `Blog.tsx:174,233` (currently ignored on all 37 cards!); add missing `heroAlt` (5 posts), `heroWidth/Height` (13 posts), and `tags` (13 posts); fix duplicate exhibit alt and `2026-11-19` post-dated citation in `blog-exhibits-vehicle-verification.ts:257`.
- **E-E-A-T:** Add real author/editorial review box linking to `/about` + `Person` reviewer schema + legal/tax `reviewNote` on all GST/TDS/e-Way/ODC posts; stop removing `references`/`tags`/`reviewNote` in `BlogPostLayout.tsx`.
- **Market Reports SEO:** Remove direct crawlable `/reports/:slug/read` `<Link>` from `MarketReports.tsx:197`, deduplicate repeated summary copy across `MarketReportLayout.tsx` tabs, and fix `updated on site` date mismatch (`market-reports-data.ts:402`).

---

## 7. Prioritized Execution Roadmap

### Phase 1 — P0 Security, Live Breakage & GSC Emergency Fixes (Days 1–2)
1. **Security & Infra:** Switch `deploy.yml` to FTPS/SFTP + move `zaftys-secrets.php` above `public_html`; add `.htaccess` security headers + `RewriteRule ^api/_ - [F,L]` + `/tools/*` SPA fallback + 4 `/technology/*` 301s; sanitize CSV formulas in `visit-digest.php`; restrict CORS in `_bootstrap.php`; fix `robots.txt` RFC 9309 bug & remove duplicate `sitemap.php` listing.
2. **Live Broken UX & Bugs:** Fix `Login.tsx` (`mailtoCompany()`, remove password capture & email-in-URL PII leak, link `app.zaftys.com`); fix `GlobalTools.tsx` `PageHero`/`Button`; fix `Careers.tsx` Apply buttons & resume handling; fix `LogisticsServiceSection.tsx` navy-on-navy link; fix `ReportDownloadGate.tsx` stale `intent` closure; fix `blog-data.ts:5474` `"tms"` category, `zaftysViz` undefined colors, `DeepResearchBlogLayout.tsx:684` `"WhatsApp liability desk"`, 5 raw markdown links in `BlogExhibits.tsx`, `terms-sections.ts:7` advocate disclaimer, `Documents.tsx` backticks, `Network.tsx` misaligned icons/links, and the 10 broken `/blog/*` 404s in `/tools/*`.
3. **Prerender & GSC CTR Quick Wins:** Uninstall `sonner` + prerender `/` last (eliminates 29.4 KB `<head>` bloat!); rewrite titles/descriptions on top GSC Page-1 CTR leaks (`32-feet-container-truck-...` 0.32% CTR, `india-axle-load-...` 0.46% CTR, `truck-freight-rates-...` 0.98% CTR).

### Phase 2 — Performance (Mobile CWV Recovery) & Dead-Code Purge (Days 3–4)
1. **JS & Media Diet:** Split `blog-data.ts` (1.27 MB) into `blog-index.ts` (~5 KB) + dynamic `blog-loaders.ts`; extract `corridors-meta.ts` out of `index.js`; delete **~42 MB** of dead `public/media/_frames/`, `_raw/`, unreferenced videos/images, `vercel.json`, `public/_redirects`, `bun.lockb`, and 13 dead `src/` files; compress 2.57 MB blog JPG & 5.3 MB formula PNGs to WebP; upgrade `industrial-tms-control-stack-india.jpg` to ≥1280×720.
2. **Runtime CWV:** Gate `SmartAdSlot.tsx` & `.webm` videos with `isLgUp` + `IntersectionObserver` + `preload="none"`; split `.hw-*` & `.deep-research-blog` CSS out of `index.css`; fix `DeepResearchBlogLayout` `IntersectionObserver` churn, `ResponsiveImage` `opacity-0` LCP block, `LazyTranZfortScreensCarousel` CLS (`min-h-[520px]`), `ToolPageLayout` `overflow-x-clip`, and add `.htaccess` `Cache-Control` + `mod_deflate`.

### Phase 3 — Full SEO, Schema, Interlinking & Accessibility Polish (Days 5–7)
1. **Schema & Meta:** Replace `LogisticsService`/`DeliveryService` with `Service`, fix `billingIncrement`, `webToolHowToSchema` `hubPath`, `USD` currency on global tools, author `@id`, and 110-char headlines; trim all 27 long titles & 36 long descriptions; fix cannibalization clusters (including 301 `/industries/container-transport` → `/logistics/container-transportation`); stop fabricating `lastmod: today`; update `verify-dist-seo.mjs` & `check-blog-words.mjs`.
2. **Interlink Graph:** Wire `/tools` into Nav/Footer/Home/Resources/FreeTools; expand `BlogHubInterlinkBand` to all 37 posts; raise `relatedPosts` cap to 6; link blogs → Market Reports & `/use-cases`; wire the 3 orphan corridors; fix `UseCases.tsx` cyclic links & 404 handling.
3. **A11y, Type Strictness & Tools Sprint A–C:** Convert 84+ `<Link><Button>` to `<Button asChild>`, fix WCAG AA contrast tokens (`--accent`, `--whatsapp`, Footer), add `<main>` & skip link, fix heading skips & mobile `<h1>` on Auth, fix `Contact.tsx` params & `Footer.tsx` honeypot, enable `tsc --strict` + `eslint` in CI, and execute Sprint A–C from [tool-review-dec-26.md](./tool-review-dec-26.md).
