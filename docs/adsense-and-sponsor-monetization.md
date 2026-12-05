# Hybrid Monetization & Smart Ad Slot Blueprint (`docs/adsense-and-sponsor-monetization.md`)

**Branch:** `SEO-content-improvement-dec-26`  
**Scope:** Zone A/B Isolation, `SmartAdSlot` Architecture, Google AdSense Approval & Competitor Blocking, Direct B2B Sponsor Retainers  
**Companion Docs:** [`review-improvement.md`](./review-improvement.md) · [`free-tools-spec.md`](./free-tools-spec.md) · [`blog-report-layout-design.md`](./blog-report-layout-design.md)

> **Precedence Note:** This document supersedes the single line *"Do not fill gutters with ads"* in `docs/blog-report-layout-design.md` §3.2 **strictly for Zone B pages** (`/blog/*`, `/resources/*`, `/reports/*`). Zone A pages remain **100% ad-free**.

---

## 1. Strict Zone Boundary Matrix

| Zone | Exact Route Prefixes | Ad Policy | Allowed Monetization |
| :--- | :--- | :--- | :--- |
| **Zone A (Commercial & Trust)** | `/`, `/zaftys-tms*`, `/documents`, `/nancy-ai`, `/pricing`, `/network*`, `/use-cases*`, `/industries*`, `/logistics*`, `/fleet`, `/about`, `/contact`, `/partner`, `/careers`, `/security`, `/login`, `/privacy`, `/terms`, `/cookies`, `/legal-notice` | **100% AD-FREE** (Zero AdSense scripts or sponsor banners) | Direct SaaS demos (`₹2,999/mo`), TranZfort signups, Freight Desk quotes |
| **Zone B (Traffic & Utility Engine)** | `/resources`, `/resources/*` (8 Free Tools), `/blog`, `/blog/*` (27+ Guides), `/reports`, `/reports/*` | **Manual `SmartAdSlot` Only** (AdSense fallback + Direct B2B Sponsor override) | Google AdSense + Direct B2B Sponsor retainers + ZAFTYS funnel CTAs |

**Hard Engineering Rule:** Never load Google AdSense `<script>` globally on Zone A routes if avoidable, or strictly gate `<SmartAdSlot />` rendering to Zone B layouts only.

---

## 2. `SmartAdSlot` Component Architecture (Professional Replan — Dec 2026)

Build **one** reusable component (`src/components/ads/SmartAdSlot.tsx`) controlled by `src/lib/ad-slots-config.ts`:
- **`mode: "sponsor"`** — Native Direct B2B fill inside the fixed ad frame (`Sponsored` label + `rel="sponsored"`).
- **`mode: "adsense"`** — Manual Google AdSense unit typed by slot (`display_horizontal` | `in_article` | `display_rectangle`). Never Auto-Ads. Script loads only when `VITE_ADSENSE_CLIENT` is set.
- **`mode: "house"`** — ZAFTYS house fill that **matches the same frame silhouette** as live ads (so flipping modes never reshapes the page).

### 2.1 Slot IDs, Roles, Inventory Sizes & CLS Frames

Stable GA4 / env IDs are kept; **roles** describe publisher intent:

| Slot ID | Role | AdSense kind | Desktop frame | Mobile frame | CSS frame class |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `post_answer` | **after_value** | `display_horizontal` | max **728×90** canvas | full-width up to **320×100** height | `.ad-frame--leaderboard` |
| `mid_card` | **in_article** | `in_article` (fluid) | max **336×280** | **336×280** centered | `.ad-frame--in-article` |
| `sidebar` | **rail** | `display_rectangle` | fixed **300×250** | `hidden` below `xl` | `.ad-frame--rail` |

**Chrome (all modes):** centered micro-label (`Advertisement` / `Sponsored` / house badge) → hairline border → white canvas. Implemented in `src/index.css` (`.ad-frame-*`).

**Density caps:** Mobile ≤ 2 units (`post_answer` + `mid_card`). Desktop long posts ≤ 3 (`+ sidebar`). Never stack two ads with less than ~one full section between them.

### 2.2 Placement Map by Template

| Template | `post_answer` | `mid_card` | `sidebar` |
| :--- | :--- | :--- | :--- |
| **Basics blog** (`BlogPostLayout`) | After Quick Answer + takeaways | After **2nd H2** when `sections.length ≥ 3` (`midArticleInsertAfterIndex`) | Right sticky: TOC → **ad** → compact text CTA |
| **Deep-research blog** (`DeepResearchBlogLayout`) | After Quick Answer + takeaways | After **2nd chapter** in main column (same helper) | Left sticky bottom: cite snippet → **ad** → compact text CTA. **No mid_card in left rail.** |
| **Free tools** (`ToolPageLayout`) | After tool result + conversion strip | Between Formula Guide and FAQ | Sticky: **ad first**, then compact “Automate in TMS” text card |
| **Resources hub** | One unit under tool directory | — | — |

### 2.3 Blog Template Rail Rules (Updated)
- **Basics right rail:** `1. TOC` → `2. SmartAdSlot sidebar (300×250)` → `3. Compact text “Next step” link` (not a second big navy card).
- **Deep-research left rail:** Chapters stay primary. One `sidebar` unit only under cites. Never place `mid_card` in the chapter rail; never break cyan-spine chapter panels.
- **Sticky scroll logic (HARD):** Use shared `.sticky-rail` (`max-height: calc(100dvh - 7.5rem)` + `overflow-y: auto`) for the whole TOC+ad+CTA stack. **Never** put `max-h` + `overflow-y-auto` only on the TOC list — that nests a scrollport above the ad and leaves the ad stuck/clipped below the fold while only chapters scroll.

---

## 3. Five Non-Negotiable AdSense & UX Guardrails

1. **Zero Google Auto-Ads:** Disable Auto-Ads in AdSense dashboard. Manual `SmartAdSlot` placements only.
2. **Competitor Domain & Category Blocklist (Mandatory in AdSense Blocking Controls):**
   - Explicitly block rival TMS, freight-matching, and 3PL broker domains: `fretron.com`, `freighttiger.com`, `blackbuck.com`, `vahak.in`, `fr8.in`, `raaho.in`, `truckguru.co.in`, `transportbook.in`, `superprocure.com`, `roado.co.in`, `lynkit.in`, `locus.sh`, `trucksup.com`, `wheels-eye.com`, `porter.in`.
3. **Zero CLS (Core Web Vitals Protection):** Every slot uses a fixed CSS frame (`.ad-frame--*`) sized to real AdSense inventory + a micro-label (`Advertisement` / `Sponsored`) so layout never shifts when ads or house fills load.
4. **Thin-Content Prevention on `/resources/*`:** Every free tool page must ship with **400–600 words** of formula explanation, worked Indian example, and 4–5 FAQs below the calculator.
5. **Above-the-Fold Purity:** First screen on desktop and mobile shows H1 + Quick Answer / Tool Widget + Primary Value before any ad unit appears.

---

## 4. Google AdSense Approval Readiness Checklist

Before submitting `zaftys.com` for AdSense review (Phase 3):
- [ ] All 4 legal pages live and linked in footer (`/privacy`, `/terms`, `/cookies`, `/legal-notice`) — update Privacy & Cookie Policy to disclose Google AdSense / third-party ad cookies before enabling live ad scripts.
- [ ] `public/ads.txt` created with publisher ID once approved.
- [ ] Canonical `301` redirects live (`http`/`www` → `https://zaftys.com`).
- [ ] Zero thin/placeholder pages in `sitemap.xml` (every `/resources/*` tool has 400–600 words + FAQ).
- [ ] `About` and `Contact` pages clearly show real Amravati HQ NAP and `ZAFTYS Logistics` operating identity.
- [ ] Site passes mobile usability and zero broken links check.

---

## 5. Direct B2B Sponsor Monetization Kit (Higher-RPM Retainers)

Once Zone B reaches 3,000+ monthly pageviews (or immediately on niche high-intent pages like `steel-coil`, `axle-load`, `32ft-container`, `lr-bilty-generator`), pitch **non-competing ecosystem suppliers**:

### 5.1 Target Non-Competing Sponsor Categories
1. **Commercial Vehicle Tyres & Retreading:** Apollo, MRF, JK Tyre, CEAT fleet dealers & regional retreaders.
2. **Hardware Telematics & Fuel Sensors:** AIS-140 GPS devices, dashcams, ultrasonic fuel-theft sensors.
3. **Fleet Finance, FASTag Cards & Transit Insurance:** NBFC CV loans, diesel fleet cards, marine/transit cargo insurance brokers.
4. **Cargo Securing & Industrial Supplies:** Heavy-duty tarpaulins, steel coil saddles/cradles, ratchet lashing chains, dunnage bags.
5. **Weighbridges, Lubricants & Workshop Chains:** Pitless weighbridge OEMs, commercial diesel oils, highway service networks.

### 5.2 Simple Direct Sponsor Packages (Starter Rate Card Concept)
- **Category Takeover (e.g., all Axle/Steel/ODC guides + Axle Calculator):** `mid_card` + `sidebar` slots on 4–6 targeted URLs — fixed monthly retainer (`₹15,000–₹35,000/mo` depending on impressions).
- **Single High-Intent Tool Sponsor (e.g., `LR/Bilty Generator` or `32ft Calculator`):** Exclusive `post_result` banner — fixed monthly retainer.
- **Tracking:** Every sponsor click fires `sponsor_slot_click` (`{ slot_id, sponsor_id }`) in GA4 so ZAFTYS can send a clean monthly impression + click report.
