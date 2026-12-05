# Brand Entity (`ZAFTYS`) & Legal Name (`ZAFTYS LOGISTICS SOLUTIONS PVT LTD`) Plan (`docs/brand-entity-and-legal-name-plan.md`)

**Branch:** `SEO-content-improvement-dec-26`  
**Status:** Locked Entity & Trademark Alignment Plan (Supersedes `Geo-SEO.md` Phase 6 "defer Pvt Ltd" placeholder)  
**Legal Entity (Registered):** **`ZAFTYS LOGISTICS SOLUTIONS PVT LTD`**  
**Public Brand & Trademark Target:** **`ZAFTYS`** (bare brand keyword — NOT the full corporate name)  
**Companion Docs:** [`Geo-SEO.md`](./Geo-SEO.md) · [`review-improvement.md`](./review-improvement.md) · [`code-writing-rules-dec-26.md`](./code-writing-rules-dec-26.md) · [`todo-dec-26.md`](./todo-dec-26.md)

---

## 1. Core Strategy: Separate Legal Entity from Bare-Brand Ownership

To own Google Search, Sitelinks, Knowledge Panel, and trademark recall for the bare word **`ZAFTYS`** (and overcome Google's *"Did you mean: NIFTY?"* auto-correction), we enforce a **strict two-tier naming boundary**:

| Layer | Exact String | Where It Is Used | Where It Is FORBIDDEN |
| :--- | :--- | :--- | :--- |
| **Public Brand / Trademark** | **`ZAFTYS`** | `<title>` suffix (`\| ZAFTYS`), `<h1>`, `og:site_name`, `Organization.name`, `WebSite.name`, Navbar logo `alt`, product names (`ZAFTYS TMS`, `ZAFTYS Freight Desk`), GBP primary name, social handles (`@ZAFTYS`), PR/backlink anchor text | Invoices/MCA filings that legally require full registered name |
| **Registered Legal Entity** | **`ZAFTYS LOGISTICS SOLUTIONS PVT LTD`** *(Title case `ZAFTYS Logistics Solutions Pvt Ltd` in prose/footer)* | `Organization.legalName`, `LocalBusiness.legalName`, Footer copyright/operated-by line, `/about` company registration fact box, `/privacy`, `/terms`, `/cookies`, `/legal-notice`, GST invoices, MCA/ZaubaCorp/Tofler listings | `<title>` tags, `<h1>` headings, primary nav, hero copy, CTA buttons, backlink anchor text |
| **Legacy / Disambiguation Aliases** | `["ZAFTYS Logistics", "ZAFTYS Logistics Solutions Pvt Ltd", "Zaftys", "ZAFTYS TMS", "TranZfort"]` | `schema.org` `alternateName` array only (so legacy searches for "ZAFTYS Logistics" still map to the `ZAFTYS` Knowledge Graph entity) | Marketing headlines or primary brand copy |

---

## 2. Exact File-by-File Code Update Map (For Phase 1 Execution)

### A) Where to Switch to **`ZAFTYS Logistics Solutions Pvt Ltd`** (Legal / Compliance Surfaces)

| File | Current Reference | Target Update |
| :--- | :--- | :--- |
| `src/lib/constants.ts` | `legalEntity.name: "ZAFTYS Logistics"`, `billingNote`, Shop Act comments | Set `legalEntity.name: "ZAFTYS Logistics Solutions Pvt Ltd"` (or exact MCA casing `ZAFTYS LOGISTICS SOLUTIONS PVT LTD` for statutory fields), update `billingNote: "Formal billing through ZAFTYS Logistics Solutions Pvt Ltd"`, remove old *"not a Pvt Ltd / Shop Act"* comments. Keep `brandEntity.brandName = "ZAFTYS"`. |
| `src/lib/schema.ts` | `legalName: "ZAFTYS Logistics"` (lines 36, 76) & `alternateName` (lines 37, 65, 77, 109) | Keep `name: "ZAFTYS"`. Update `legalName` to `"ZAFTYS Logistics Solutions Pvt Ltd"`. Update `alternateName` to `["ZAFTYS Logistics Solutions Pvt Ltd", "ZAFTYS Logistics", "Zaftys", "ZAFTYS TMS", "TranZfort"]`. |
| `src/components/Footer.tsx` | `© YEAR ZAFTYS. Operated as {legalEntity.name}...` (line 251) | Update to: `© {year} ZAFTYS. Operated by ZAFTYS Logistics Solutions Pvt Ltd. All rights reserved.` |
| `src/lib/about-page-copy.ts` | Lines 12, 18, 47, 57–58 (*"Operated as ZAFTYS Logistics under Shop and Establishment..."*) | Update entity fact box & timeline to reflect incorporation as **ZAFTYS Logistics Solutions Pvt Ltd** (keeping heritage narrative honest: trucking experience → Shop Act era → Private Limited incorporation). |
| `src/lib/page-seo.ts` | Meta descriptions on `about` (L68), `privacy` (L88), `terms` (L93), `cookies` (L98), `legalNotice` (L103) | Update legal-party references in those 5 descriptions to `ZAFTYS Logistics Solutions Pvt Ltd` while keeping every `<title>` ending strictly with `\| ZAFTYS`. |
| Legal Pages (`/privacy`, `/terms`, `/cookies`, `/legal-notice`) | Party strings referencing `ZAFTYS Logistics` / Shop Act | Confirm all 4 legal pages read `legalEntity.name` (`ZAFTYS Logistics Solutions Pvt Ltd`) cleanly as the contracting legal entity. |

### B) Where to Tighten to Bare **`ZAFTYS`** (Strengthening Bare-Brand Ownership)

Several existing UI/schema strings still say `ZAFTYS Logistics` where bare **`ZAFTYS`** is much stronger for trademark & brand-keyword ownership:

| File | Current String | Recommended Bare-Brand String |
| :--- | :--- | :--- |
| `src/components/Footer.tsx` (L94) | `alt="ZAFTYS Logistics"` | `alt="ZAFTYS"` |
| `src/lib/schema.ts` (L291–293) | `name: "ZAFTYS Logistics Resources"` | `name: "ZAFTYS Resources"` |
| `src/lib/page-seo.ts` (L108) | `Return to ZAFTYS Logistics, TranZfort...` | `Return to ZAFTYS, TranZfort, or Contact...` |
| `src/lib/blog-data.ts` (L4285) | `Explore ZAFTYS Logistics & TMS` | `Explore ZAFTYS TMS & Freight Desk` |
| `src/pages/Blog.tsx` (L288) & `Network.tsx` (L369) | `contact ZAFTYS Logistics` | `contact ZAFTYS` |
| `src/pages/Contact.tsx` (L205) | `title="ZAFTYS Logistics Amravati office location"` | `title="ZAFTYS Amravati office location"` |
| `src/lib/constants.ts` (`brandDemandCopy`) | Ensure outbound email signature, LinkedIn, WhatsApp close use **`ZAFTYS`** | Example: `ZAFTYS (ZAFTYS Logistics Solutions Pvt Ltd) · https://zaftys.com` |

---

## 3. Owning the Bare Keyword `"ZAFTYS"` & Trademark Strategy

### 3.1 On-Site Entity Signals (Zero Keyword Dilution)
1. **Title Rule:** Every page `<title>` ends with `| ZAFTYS` (never `| ZAFTYS Logistics Solutions Pvt Ltd`). Home leads with `ZAFTYS | ...`.
2. **Schema Graph Triangulation:** One `@id` (`https://zaftys.com/#organization`) with `name: "ZAFTYS"`, `legalName: "ZAFTYS Logistics Solutions Pvt Ltd"`, and `sameAs` linking every authoritative profile so Google connects the MCA corporate entity directly to the bare brand `ZAFTYS`.
3. **Internal Anchor Consistency:** Use **`ZAFTYS`** (or product names `ZAFTYS TMS`, `ZAFTYS Print Studio`, `ZAFTYS Freight Desk`) across internal links and navigation.

### 3.2 Off-Site Entity & Brand Demand Signals (Critical for Beating "NIFTY")
1. **Google Business Profile (GBP):**
   - Primary Business Name: **`ZAFTYS`** (do not bloat with `Logistics Solutions Pvt Ltd` unless Google verification specifically requests a legal document check — submit MCA CoI as proof while keeping public storefront name `ZAFTYS`).
2. **Corporate Registries (`sameAs` Authority Boost):**
   - Once MCA incorporation propagates to **ZaubaCorp**, **Tofler**, and **IndiaFilings** under `ZAFTYS LOGISTICS SOLUTIONS PVT LTD`, add those verified URLs + **Crunchbase** (`ZAFTYS`) to `Organization.sameAs`.
3. **Directory & SaaS Listings (Exact Anchor Text = `ZAFTYS`):**
   - G2, Capterra, SoftwareSuggest, Techjockey, Product Hunt, LinkedIn (`/company/zaftys`), YouTube (`@ZAFTYS`), X, IndiaMART: list brand display name as **`ZAFTYS`** (with `ZAFTYS Logistics Solutions Pvt Ltd` in the legal/company field where asked).
4. **Trademark Filing Hygiene (Legal / Ops Note — Confirm with IP Counsel):**
   - Typical Indian trademark classes for ZAFTYS:
     - **Class 39:** Transport, freight, logistics, packaging & storage of goods (`ZAFTYS Freight Desk`, `TranZfort`).
     - **Class 42:** Software as a Service (SaaS), TMS, AI software (`ZAFTYS TMS`, `Print Studio`, `Nancy AI`).
     - *(Optional Class 9: Downloadable mobile apps for Android/iOS).*
   - **Symbol Rule:** Use **`ZAFTYS™`** only after filing TM-A (optional in footer/logo); **NEVER** use **`®`** until the Trademark Registration Certificate is officially granted.
