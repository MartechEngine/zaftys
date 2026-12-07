# Blog Brief: e-Way Bill Validity & Extension Playbook (2026)

- **Target Slug:** `eway-bill-validity-extension-odc-20km-180-day-rule-india`
- **Wave / Priority:** Wave 1 (Week 1)
- **Category:** `compliance` / `operations`
- **Template:** `deep-research` (`DeepResearchBlogLayout`)

---

## 1. SEO & Meta Spec (Strict Hygiene)

- **H1:** e-Way Bill Validity & Extension Playbook (2026): Normal 200 km vs ODC 20 km, 180-Day Wall & 360-Day Cap
- **SEO Title (59 chars):** `e-Way Bill Validity 2026: ODC 20 km & 360-Day Rule | ZAFTYS`
- **SEO Description (152 chars):** `2026 e-Way Bill validity rules: normal 200 km/day vs ODC 20 km/day, midnight IST expiry, 8-hour extension window, 180-day invoice block & Sec 129 fines.`
- **QuickAnswerCard (Above the Fold):**
  - **Normal Cargo Validity:** 1 day per **200 km** (or part thereof) under CGST Rule 138(10)
  - **ODC & Multimodal (Ship Leg):** 1 day per **20 km** (or part thereof) — 10× longer validity
  - **Extension Window:** Strictly **8 hours before** to **8 hours after** expiry (16-hour portal window)
  - **2025–2026 Portal Hard Caps:** Base document age ≤ **180 days** at generation; max extension ≤ **360 days** from original generation; Ship-To GSTIN & Voluntary Closure remain **deferred (on indefinite hold)**

---

## 2. Verified 2025–2026 Statutory Facts (Research-Checked)

1. **180-Day Document Age Block (Active since 1 Jan 2025):** NIC/GSTN programmatically blocks e-Way Bill generation if the underlying invoice, bill of supply, delivery challan, or credit note is dated **>180 days** earlier.
2. **360-Day Extension Ceiling (Active since 1 Jan 2025):** Regardless of breakdown, detention, or ODC route delays, total e-Way Bill validity **cannot be extended beyond 360 days** from the original generation date.
3. **CGST Rule 138(10) Distance Slabs:** Normal cargo = 1 day per 200 km; ODC (single indivisible unit exceeding CMVR Rule 93 limits) or multimodal cargo involving a ship leg = 1 day per 20 km.
4. **Ship-To GSTIN Mandate & Voluntary Closure (Deferred):** Originally planned for Aug 1, 2026, GSTN placed both mandatory Ship-To GSTIN validation and Voluntary e-Way Bill Closure on **indefinite hold**.
5. **Section 129 vs Circular 64/38/2018-GST:** Expired e-Way Bill or ODC misdeclaration risks 200% tax penalty under Section 129; minor clerical/typographical errors (e.g., 1–2 digit typo in vehicle/invoice number or PIN error without tax evasion intent) are capped at ₹1,000 (₹500 CGST + ₹500 SGST) under Circular 64/38/2018-GST.

---

## 3. Target Keywords & Search Queries (Expanded)

- **Primary Head Keywords:**
  - `odc e-way bill validity 20 km`
  - `e-way bill validity calculator odc`
  - `e-way bill 180 day rule`
  - `e-way bill 360 day extension limit`
- **Mid-Tail Commercial & Compliance Queries:**
  - `cgst rule 138(10) e-way bill validity distance`
  - `e-way bill 8 hour extension window before and after expiry`
  - `part a vs part b e-way bill validity start time`
  - `section 129 gst penalty expired e-way bill 200 percent`
  - `circular 64/38/2018-gst minor error e-way bill penalty 1000`
- **Long-Tail / FAQ ("People Also Ask") Queries:**
  - `is ship to gstin mandatory in e-way bill 2026`
  - `how does midnight ist expiry work for e-way bill`
  - `can we extend e-way bill after 8 hours of expiry`
  - `what happens if normal cargo is marked as odc in e-way bill`
  - `does 20 km e-way bill rule apply to multimodal ship cargo`

---

## 4. Editorial Rules & Anti-Cannibalization Guardrails

1. **Zero overlap with [`/blog/epod-fastag-eway-bill-billing-india`](/blog/epod-fastag-eway-bill-billing-india):** That post covers post-delivery ePOD → billing reconciliation. This post owns **in-transit highway survival, validity math, and extension rules**.
2. **Do NOT repeat basic Rule 93 / HT-1 to HT-13 tables** from [`/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits`](/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits); link to it instead.
3. **No top-of-page hedging:** Put concrete numbers in the `QuickAnswerCard`; keep statutory disclaimers strictly in the bottom "About this guide" footer.

---

## 5. Free Tools Mapping

| Role | Live Tool Route | Exact Section Hook / Scenario Prompt |
| :--- | :--- | :--- |
| **Primary** | [`/free-tools/eway-bill-validity-calculator`](/free-tools/eway-bill-validity-calculator) | *"Compare a 500 km Normal FTL (3 days) vs ODC (25 days) and see the exact midnight IST expiry & 8-hour extension window."* |
| **Secondary** | [`/free-tools/odc-permit-trailer-matcher`](/free-tools/odc-permit-trailer-matcher) | *"Verify if your cargo dimensions legally qualify as ODC under CMVR Rule 93 before selecting the 20 km/day slab."* |
| **Supporting** | [`/free-tools/axle-load-gvw-calculator`](/free-tools/axle-load-gvw-calculator) | *"Check axle-load & GVW compliance alongside e-Way Bill validity for heavy moves."* |

---

## 6. ZAFTYS TMS & TranZfort App Mapping

- **ZAFTYS TMS (`/zaftys-tms`, `/zaftys-tms/apis`, `/pricing`):**
  - *Mid-CTA (after Extension Window section):* Automated e-Way Bill expiry alerts (T−8h before midnight IST), Part-B vehicle update logs, and GSP/NIC API integration inside ZAFTYS TMS (`/zaftys-tms/apis`).
  - *End-CTA:* Stop Section 129 highway detentions across your fleet with flat-fee TMS (`/pricing` — ₹2,999/mo or ₹25,000/yr).
- **TranZfort App (`/network/tranzfort`, `/logistics/dedicated-fleet`):**
  - *Mid-CTA (after ODC 20 km section):* Need verified ODC/hydraulic trailer capacity for multi-week moves? Source direct partners on TranZfort (`/network/tranzfort`) or request ZAFTYS ODC 3PL coordination (`/logistics/dedicated-fleet`).

---

## 7. Internal Links (Interlink Matrix)

- **Inbound From:**
  - `/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits`
  - `/blog/epod-fastag-eway-bill-billing-india`
  - `/blog/odc-route-survey-civil-work-power-shutdown-state-pwd-permits-india` *(Brief #2)*
  - `/free-tools/eway-bill-validity-calculator`
- **Outbound To:**
  - `/free-tools/eway-bill-validity-calculator`
  - `/free-tools/odc-permit-trailer-matcher`
  - `/blog/odc-cargo-india-morth-hydraulic-trailer-route-survey-permits`
  - `/blog/epod-fastag-eway-bill-billing-india`
  - `/zaftys-tms` · `/zaftys-tms/apis` · `/network/tranzfort` · `/logistics/dedicated-fleet` · `/logistics/corridors`

---

## 8. Authoritative External Links (References)

- **NIC e-Way Bill System (Official Portal & Advisories):** `https://ewaybillgst.gov.in/`
- **CBIC CGST Rules, 2017 (Rule 138 & Rule 138(10)):** `https://cbic-gst.gov.in/`
- **CBIC Circular No. 64/38/2018-GST (Minor Clerical Errors under Section 129):** `https://taxinformation.cbic.gov.in/`
- **MoRTH Central Motor Vehicles Rules, 1989 (Rule 93 ODC Definition):** `https://morth.nic.in/`
