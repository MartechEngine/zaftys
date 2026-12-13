# Code Writing, SEO & Architecture Rules (`docs/code-writing-rules-dec-26.md`)

**Branch:** `SEO-content-improvement-dec-26`  
**Applies To:** All future engineering / agent sessions implementing the Dec 2026 SEO, Commercial SaaS, Free Tools, and Zone B Monetization roadmap on `zaftys-main` (`zaftys.com`).  
**Companion Docs:** [`review-improvement.md`](./review-improvement.md) · [`todo-dec-26.md`](./todo-dec-26.md) · [`agent-log.dec-26.md`](./agent-log.dec-26.md)

---

## 1. Non-Negotiable Hard Locks (Never Violate)

1. **Preserve `/logistics/*` Service Leaves (`SEO-improvement-22-8-26.md`):**
   - Never delete, noindex, or 301-retire `/logistics/3pl-transportation`, `/logistics/contract-logistics`, `/logistics/dedicated-fleet`, `/logistics/industrial-freight`, or `/logistics/container-transportation`.
2. **Preserve Live `/logistics/corridors/*` & Ban Thin `/cities/*` Doorways (`Geo-SEO.md`):**
   - Keep all 7 live corridor leaves under `/logistics/corridors/*`.
   - Never create thin `/cities/*` doorway pages or fake city branch addresses in schema/footer. Single HQ NAP only: `Old Town, Badnera, Amravati, 444701, Maharashtra, India` (`+91-927-092-3581`).
3. **Legal Entity & Bare-Brand Ownership Lock (`brand-entity-and-legal-name-plan.md`):**
   - Public brand & trademark target: **`ZAFTYS`** (bare brand — use in `<title>` suffix `| ZAFTYS`, `<h1>`, `og:site_name`, `Organization.name`, logo `alt`, and marketing CTAs).
   - Registered legal entity: **`ZAFTYS LOGISTICS SOLUTIONS PVT LTD`** (`ZAFTYS Logistics Solutions Pvt Ltd` in `legalEntity.name`, `schema.org` `legalName`, footer operated-by line, `/about` entity card, and `/privacy`, `/terms`, `/cookies`, `/legal-notice`).
   - Keep `"ZAFTYS Logistics"` only inside `schema.org` `alternateName` for legacy search resolution. Never use `®` until trademark registration is granted.
4. **Never Break Indexed Blog Slugs:**
   - Keep all 47 live `/blog/:slug` URLs unchanged. Optimize titles, meta, quick-answer boxes, visuals, and interlinks in place.
5. **Zero Unverified Claims / Zero Fabricated Metrics (`zaftys-intelligence-methodology.md` & `product-visuals-and-positioning-review-dec-26.md`):**
   - Never invent fleet counts, client counts, testimonials, logos, TAMs, or CA/legal reviewer credentials.
   - Never silently blend **Own Fleet** with **TranZfort Network** supply.
   - **Pricing & Hardware Locks (Locked 2026-12-13):**
     - **100% USD (`$`) monthly pricing only** across all TMS/SaaS copy, charts, banners, and JSON-LD (`$0` Solo, `$79/mo` Domestic Team, `$179/mo` EXIM Team, `$399/mo` Dom Enterprise, `$649/mo` EXIM Enterprise; TranZfort `$0` Always Free / 0% commission). Never mix `₹` SaaS pricing on the site.
     - **Local NAN-C AI target hardware:** **`4–32 GB RAM`** (canonical across all copy, SEO, and schema; never `4–12 GB`).
   - **Agentic & Product Boundary Truth Locks (Updated 2026-12-13):**
     - **Agentic = NAN-C AI inside ZAFTYS TMS** (`app.zaftys.com`, approvals + OCR). Former name `"Nancy"` redirects via `/nancy-ai` → `/nan-c`. TranZfort voice is **read-aloud TTS only**, NOT an LLM.
     - **Live Today:** `app.zaftys.com` (ZAFTYS TMS), One-Push TMS → TranZfort overflow, TranZfort Supplier login on `app.zaftys.com`, and TranZfort Play Store app (post/find loads, booking request → approve/reject, **in-app chat with embedded load card**, trip stages, photo proofs).
     - **Roadmap (NEVER claim live):** Natural-language "chat to post load" and public Hugging Face open logistics model download (`Coming Soon`).
     - **Separate Apps:** ZAFTYS TMS is **NOT** inside the TranZfort Play Store app; frame them as **paired products** sharing verified Supplier login on `app.zaftys.com`.
   - **Motion Asset Rules:** Prefer short silent WebM/MP4 loops (~180–400 KB) over heavy GIFs, always with a static WebP `poster` and `prefers-reduced-motion` fallback.
6. **Strict Zone A / Zone B Ad Isolation (`adsense-and-sponsor-monetization.md`):**
   - **Zone A** (`/`, `/zaftys-tms*`, `/documents`, `/nan-c`, `/pricing`, `/network*`, `/use-cases*`, `/industries*`, `/logistics*`, `/fleet`, `/about`, `/contact`, `/partner`, `/careers`, `/security`, `/login`, legal) = **100% AD-FREE**.
   - **Zone B** (`/resources*`, `/free-tools*`, `/tools/*`, `/blog*`, `/reports*`) = manual `<SmartAdSlot />` only (never above calculators on tool pages). Never enable Google Auto-Ads.

---

## 2. Codebase & Architecture Conventions (`zaftys-main`)

### 2.1 Tech Stack & Single Sources of Truth
- **Stack:** Vite + React 18 + TypeScript + React Router + Tailwind CSS + shadcn/ui (`src/components/ui/*`) + `react-helmet-async`.
- **Single Sources of Truth (Always Update These Together When Adding Routes):**
  1. `src/lib/site-paths.ts` — Add canonical route constants here; never hardcode raw path strings across multiple components.
  2. `src/lib/page-seo.ts` — Add unique `<title>` (≤60 chars, ending with `| ZAFTYS`) and `<meta description>` (≤155 chars).
  3. `src/lib/nav-config.ts` — Update `headerNav` and `footerColumns` cleanly.
  4. `src/App.tsx` — Register routes and `<Navigate replace>` fallbacks (plus `public/.htaccess` for server-side `301`s).
  5. `scripts/generate-sitemap.mjs` — Include every new indexable canonical URL (exclude `/login`, `404`, `/reports/*/read`, and `301` legacy paths).
  6. `scripts/prerender.mjs` — Ensure every new public marketing/tool route is prerendered at build time so crawlers receive full HTML + JSON-LD.

### 2.2 TypeScript & Component Quality
- Keep strict TypeScript hygiene: zero `any` leaks, explicit prop types, pure helper functions for calculator math (`src/lib/tools/*.ts`) separated from React UI components (`src/pages/resources/*.tsx`) so formulas can be audited and unit-tested cleanly.
- Reuse existing shadcn/ui primitives (`Card`, `Button`, `Tabs`, `Input`, `Select`, `Badge`, `Accordion`) and ZAFTYS design tokens (navy primary, orange/cyan accents, clean light surfaces). Do **not** install heavy charting libraries (like Recharts) or unnecessary npm bloat on the marketing site unless explicitly approved.
- **Client-Side Free Tools Privacy Rule:** All 8 `/resources/*` tools must run 100% client-side in the browser without login or backend persistence of user party/GSTIN data. For the LR/Bilty PDF Generator, prefer clean CSS `@media print` A4 layout or a tiny dynamic-imported PDF helper (lazy-loaded on click so initial JS bundle stays lean).

### 2.3 Blog Template Integrity (`blog-report-layout-design.md`)
- Respect the visual contract between **Basics** (`BlogPostLayout.tsx` — white canvas, right sticky rail) and **Deep-Researched** (`DeepResearchBlogLayout.tsx` — `.deep-research-blog`, navy masthead, slate canvas, left sticky chapter rail, white chapter panels with cyan spine).
- Add a clean optional `quickAnswer` data block to `BlogPost` (`src/lib/blog-data.ts`) for the 60-Second Quick Answer + Action Bar above the fold rather than injecting messy raw markdown hacks.
- Move repetitive disclaimers out of opening paragraphs into the bottom *"About this guide"* footer.

---

## 3. Performance, Core Web Vitals & SEO Rules

1. **Zero CLS (Cumulative Layout Shift):**
   - Every `<SmartAdSlot />` MUST use the fixed CSS frames in `src/index.css` (`.ad-frame--leaderboard` 320×100/728×90, `.ad-frame--in-article` 336×280, `.ad-frame--rail` 300×250). Never shrink these to “pretty” short cards.
   - Place `mid_card` via `midArticleInsertAfterIndex()` (true mid-article), not after the whole post. Cap density: mobile ≤2 units, desktop ≤3.
   - All images MUST have explicit `width`/`height` or `aspect-*` containers via `ResponsiveImage`.
2. **LCP & Bundle Discipline:**
   - Lazy-load `/resources/*` tool pages and any PDF generation helper with `React.lazy` + `Suspense`.
   - Convert all new photos/schematics to compressed **WebP** (`public/images/...`) with descriptive hyphenated filenames and keyword-accurate `alt` text.
3. **Structured Data (`src/lib/schema.ts`):**
   - Reference `@id: "https://zaftys.com/#organization"` instead of duplicating full Organization nodes.
   - Emit `SoftwareApplication` / `Product` (`Offer` in `INR`) on `/zaftys-tms`, `/documents`, `/nancy-ai`, `/pricing`, `/network/tranzfort`.
   - Emit `WebApplication` (`price: "0"`) + `FAQPage` + `BreadcrumbList` on every `/resources/*` tool page.
   - Validate JSON-LD has zero syntax errors or mismatched FAQ text.
4. **Canonical & Redirect Discipline (`public/.htaccess` + `SEO.tsx`):**
   - Enforce `301` redirect from `http://`, `http://www.`, and `https://www.` → `https://zaftys.com/$1`.
   - Enforce `301` redirect `/intelligence/ai` → `/nancy-ai`.
   - Every indexable page emits a self-referencing `<link rel="canonical" href="https://zaftys.com/...">`.

---

## 4. Analytics, Forms & Hostinger Backend Rules (`Email-receive-traffic-tracking-v2.md`)

- **Do NOT rename existing live GA4 events** (`cta_whatsapp`, `cta_call`, `cta_mailto`, `cta_demo`, `cta_partner`, `cta_tranzfort`, `form_contact_success`, `form_partner_success`, `form_careers_success`, `newsletter_subscribe_success`, `report_view`, `report_pdf_open`).
- Add new events inside `src/lib/analytics.ts` following `review-improvement.md` §10 (`pricing_plan_view`, `pricing_annual_toggle`, `pricing_faq_expand`, `ai_page_cta_click`, `form_demo_submit`, `tranzfort_download_click`, `tool_calculate_click`, `tool_pdf_download`, `tool_result_cta_click`, `sponsor_slot_impression`, `sponsor_slot_click`).
- Keep Hostinger PHP form routing untouched (`contact.php` → `contact@`, `partner.php` → `partner@`, `careers.php` → `careers@`, `newsletter.php` → MySQL + `subscribers@`, public mailto → `info@`). Never commit `zaftys-secrets.php` or any SMTP/API credentials.

---

## 5. Git, Verification & Logging Discipline

1. **Branch & Git Hard Lock (PERMANENT):**
   - All work stays strictly local on `SEO-content-improvement-dec-26`.
   - **NEVER merge into `main`** (no `git merge main`, no merging `SEO-content-improvement-dec-26` into `main`, no switching to `main` to commit).
   - **NEVER run `git push`** to any remote, and **NEVER deploy** — under any circumstance.
2. **Mandatory Pre-Commit Checks (For Code Phases 1–4):**
   - `npx tsc --noEmit` exits `0`.
   - `node scripts/predeploy-check.mjs` exits `0` (if updated for new nav/routes).
   - `npm run build` (including sitemap generation + Playwright prerender) exits `0`.
   - Spot-check prerendered HTML of changed routes for `<title>`, `<meta name="description">`, `<link rel="canonical">`, JSON-LD, and zero Zone A ad leaks.
3. **Mandatory Session Logging:**
   - At the end of every work session, update checkboxes in [`docs/todo-dec-26.md`](./todo-dec-26.md) and append a dated entry to [`docs/agent-log.dec-26.md`](./agent-log.dec-26.md) listing files touched, checks run, decisions made, and open blockers.
