# Product Visuals, Agentic Value & Underselling Review (`docs/product-visuals-and-positioning-review-dec-26.md`)

**Status:** Deep review (research only — no production asset swaps yet)  
**Date:** 5 Dec 2026 (IST)  
**Branch:** `SEO-content-improvement-dec-26`  
**Companion docs:** [`review-improvement.md`](./review-improvement.md) · [`design-system-silver-navy.md`](./design-system-silver-navy.md) · [`page-copy-and-ia-blueprint.md`](./page-copy-and-ia-blueprint.md) · [`code-writing-rules-dec-26.md`](./code-writing-rules-dec-26.md)

---

## 0. Verdict (read this first)

Yes — **we are underselling the product stack**, but not only in copy. The biggest leak is **proof**: live marketing still shows **static Oct-31 TMS snaps** and a **4-screen TranZfort carousel** that hides the strongest product moments (supplier Post Load, in-app chat with embedded load cards, create-load + route estimate, booking + trip proofs).

**Motion (small GIFs / compressed WebM loops) will help**, but only if we recapture **real 2026 UI** from live apps and stay honest about what is shipped vs vision (especially **single login across TMS + TranZfort** and **chat → create load**).

| Layer | Live truth today | Marketing gap |
| :--- | :--- | :--- |
| **ZAFTYS TMS** (`app.zaftys.com`) | Operator desk TMS (dispatch / shipments / map / fleet). Branch adds Agentic surfaces + Nancy / Print Studio pages — **not all on live `zaftys.com` yet**. | `/zaftys-tms` still reads as “screenshots in a browser chrome,” no motion, no Print Studio / Nancy proof, weak SaaS conversion. |
| **TranZfort** (Play app + `tranzfort.com`) | Shipped: post/find loads, booking request → approve/reject, **in-app chat**, trip stages, photo proofs, Hindi/English, voice **read-aloud** (not an LLM chatbot). | `zaftys.com/network/tranzfort` carousel = Join / Search / Browse / Book only. Richer walkthrough stills exist under `/images/blog/tranzfort-walkthrough/` but are underused on the money page. |
| **Bridge / SSO** | Official TranZfort Features copy: **TMS is a separate web product; not inside the Play app; overflow publish from TMS → TranZfort is not live self-serve today.** | Branch “Agentic Transport OS · Mobile Apps (TMS + TranZfort)” can be read as one product. Must stay **paired surfaces**, not false SSO claim. |

---

## 1. Scope of this review

1. Audit current TMS / TranZfort **image snaps** on the marketing site.  
2. Brainstorm replacing static snaps with **small GIFs** or **compressed videos**.  
3. Propose a **live feature photo / capture shot list** from real TMS + TranZfort UI.  
4. Clarify **agentic-mode value**, **chat → load**, **supplier on TranZfort vs TMS**, and **single login / two apps**.  
5. Check where we **undersell** vs what is already shipped.

**Access notes (5 Dec 2026):**
- Live reviewed: `https://zaftys.com/zaftys-tms`, `https://zaftys.com/network/tranzfort`, `https://www.tranzfort.com/`, `https://www.tranzfort.com/features/`.
- `https://app.zaftys.com` did **not resolve** from this review environment (DNS / network). Fresh TMS screenshots must be captured from a logged-in desk session before swapping assets.
- Local branch already has Agentic hero / `#downloads` band / Pricing / Nancy / Documents — **production `zaftys.com` still shows the older TMS page** (no AgenticSurfacesBand, old 7-item nav).

---

## 2. Current visual inventory (what we ship today)

### 2.1 ZAFTYS TMS product shots (`public/images/tms/`)

| File | ~Size | Used on | Role today |
| :--- | ---: | :--- | :--- |
| `command-center.webp` | 86 KB | `/zaftys-tms` module 01 + schema | KPI / command surface |
| `dispatch.webp` | 98 KB | Fleet module (reused) | Dispatch board stand-in |
| `map.webp` | 90 KB | Tracking module | Live map |
| `shipments.webp` | 94 KB | Production band | Trip list |
| `network.webp` | 118 KB | APIs module (weak fit) | Network / capacity context |

All dated **~31 Oct** (file mtime). Wrapped in `IntelligenceProductShot` fake browser chrome (`app.zaftys.com`).

**Problems:**
- Static. No cursor, filter, status change, or print/OCR motion — competitors win dwell with 6–12s loops.
- **Missing money screens:** Print Studio (LR/Bilty 3-copy), Nancy chat + approval card, public track-token page, party billing / GST invoice, mobile ePOD capture, desktop local-print path.
- `dispatch.webp` is overloaded for “fleet”; `network.webp` is a stretch for “APIs.”
- Live page claims “Real screens from app.zaftys.com” but never shows **Nancy / Documents** — so agentic + Print Studio value stays verbal.

### 2.2 TranZfort marketing carousel (`public/images/tranzfort/`)

| File | ~Size | Carousel label |
| :--- | ---: | :--- |
| `join.jpg` | 64 KB | Join |
| `search.jpg` | 42 KB | Search |
| `browse.jpg` | 62 KB | Browse |
| `book.jpg` | 52 KB | Book |

Wired only as **Join → Search → Browse → Book** in `TranZfortScreensCarousel.tsx`.

### 2.3 Stronger TranZfort stills already in repo (underused)

`public/images/blog/tranzfort-walkthrough/` (Nov 18–19):

| Screen | Why it matters for marketing |
| :--- | :--- |
| `02-supplier-home-post-load.jpeg` | Supplier home: **Post Load**, posts quota, Active loads, ZAFTYS org badge |
| `07-create-supplier-load.jpg` | Create load: cities, pickup date, **803.8 km / 572 min** estimate |
| `06-in-app-chat.png` | Chat with **embedded load card** (route, ₹/T, est. cost, View route) |
| `03` / `04` | Find list + load detail (Call / View / Chat) |
| `05-login.jpeg` | Auth surface |
| `01-trucker-home-find.png` | Trucker Find entry (large PNG ~397 KB — compress before reuse) |

**Finding:** The blog walkthrough set already proves richer product than the Network page carousel. Marketing is visually **one generation behind** the walkthrough assets.

### 2.4 Live TranZfort.com product claims (source of truth for marketplace)

From `tranzfort.com/features/` (live, Dec 2026):

**Shipped in Android app today:** post loads · find loads · booking requests · approve/reject · **in-app chat** · trip stages · photo proofs (LR/POD) · document review · ratings · Hindi/English · voice **read-aloud**.

**Explicitly NOT shipped / not claimed:**
- Live GPS **map** feed (stages + optional milestone location snapshot only).
- Freight **payments** / escrow / payment guarantee.
- Fully **offline** marketplace (core actions need net).
- On-device **LLM chatbot** (TTS ≠ Nancy).
- **ZAFTYS TMS inside TranZfort app**.
- **Self-serve overflow publish from TMS → TranZfort**.

Company note on Features: *indie suppliers use TranZfort Android today; ZAFTYS TMS is a separate web product for company seats and dispatch.*

---

## 3. Static snaps → GIF / compressed video (recommendation)

### 3.1 Format decision (CWV-safe)

Prefer **short silent loops**, not long YouTube embeds on Zone A money pages.

| Format | Use when | Target size | Notes |
| :--- | :--- | :--- | :--- |
| **Animated WebP** or **AVIF** loop | 2–4s UI micro-demo (filter, open chat, approve booking) | **≤ 250–400 KB** desktop; **≤ 180 KB** mobile variant | Best LCP/CLS if dimensions fixed |
| **GIF** | Only if tooling forces it | **≤ 300 KB** after gifsicle / lossy | Avoid full-bleed hero GIFs |
| **WebM (VP9) + MP4 (H.264) fallback** | 8–15s feature walkthroughs | **≤ 1.2 MB** @ 720p, 12–18 fps, muted, no audio track | Use `<video autoplay muted loop playsinline poster>` |
| **YouTube** | Optional bilingual explainers | n/a | Zone B blogs / resources only (per `review-improvement.md` short-form video note) |

**Hard rules:**
1. Always ship a **static poster** (`webp`) for LCP / `prefers-reduced-motion`.  
2. Never autoplay with sound.  
3. Respect `prefers-reduced-motion: reduce` → show poster only.  
4. Do not invent UI in After Effects — capture **real app chrome**.  
5. Scrub PII: mask phone numbers, driver names, unpaid invoices, live customer GSTINs.

### 3.2 Priority motion set (P0 → P2)

#### P0 — Replace highest-traffic stills first

| ID | Surface | Loop story (3–8s) | Placement |
| :--- | :--- | :--- | :--- |
| **M-TMS-01** | TMS Dispatch | Indent lands → assign truck → status chip flips | `/zaftys-tms` Command Center / Dispatch module |
| **M-TMS-02** | Print Studio | Open trip → Generate LR → 3-copy preview → print | `/documents` + `/zaftys-tms` |
| **M-TMS-03** | Nancy AI | Paste bilty photo → OCR fields → **Approve** mutation | `/nancy-ai` + TMS page |
| **M-TZ-01** | Supplier Post Load | Tap Post Load → fill route → distance/time appears → Publish | `/network/tranzfort` + Home |
| **M-TZ-02** | Chat → book | Open Messages → embedded load card → reply → Approve booking | `/network/tranzfort` “Inside the app” |

#### P1 — Proof of multi-surface / agentic OS

| ID | Surface | Loop story | Placement |
| :--- | :--- | :--- | :--- |
| **M-TMS-04** | Public track link | Shipper opens token URL → map + ePOD thumb | Tracking leaf + Use Cases |
| **M-TMS-05** | Desktop print | Offline desk → A4/dot-matrix print path (if shippable) | `AgenticSurfacesBand` Desktop card |
| **M-TZ-03** | Find → Book | Filter Open/Trailer → open detail → Book This Load | Carousel replacement |
| **M-TZ-04** | Trip + photo proof | Stage → Pickup → attach POD photo | Trust / How it works |

#### P2 — Nice-to-have

- Hindi UI toggle + voice read-aloud (label clearly: **TTS, not Nancy**).  
- Own vs Network label flip on a TMS trip.  
- Mobile Nancy approval card on phone (TMS mobile, **not** claiming it is TranZfort).

### 3.3 Capture & compress recipe (desk SOP)

1. Use **demo org** data (steel / coal lanes OK if anonymized).  
2. Record 1080p screen (OBS / Loom / Phone screen record).  
3. Crop to content; remove OS chrome unless intentional.  
4. Export 720p WebM: `ffmpeg -i in.mp4 -an -vf "fps=15,scale=960:-2" -c:v libvpx-vp9 -b:v 450k -loop 0 out.webm`  
5. Poster: middle frame → WebP q=75.  
6. Optional GIF: `ffmpeg … gif` then `gifsicle -O3 --lossy=40`.  
7. Check CLS: reserve aspect ratio in `IntelligenceProductShot` / phone frame (`aspect-[3/2]` / `aspect-[9/19.5]` already exist).

---

## 4. Live feature photo shot list (what we should capture next)

> Goal: **real-time photos of features we want to sell**, not stock trucks. Capture once from production / staging with demo tenants, then derive still + loop from the same take.

### 4.1 ZAFTYS TMS (web / desktop) — must-shoot

| # | Feature to photograph | Why it sells | Suggested filename |
| :---: | :--- | :--- | :--- |
| 1 | Dispatch board with exception queue | Replaces “WhatsApp chaos” story | `tms/2026-dispatch-board.webp` |
| 2 | Shipments trip lifecycle statuses | Proves live product | `tms/2026-shipments-lifecycle.webp` |
| 3 | Live map on **contracted** trip | Keep Own vs Network honest | `tms/2026-live-map.webp` |
| 4 | Print Studio LR/Bilty with logo + series | Highest SaaS intent (`bilty software`) | `tms/2026-print-studio.webp` |
| 5 | Nancy OCR + **human Approve** modal | Agentic without runaway AI fear | `tms/2026-nancy-approve.webp` |
| 6 | Public tracking token (customer view) | Shipper-side proof | `tms/2026-public-track.webp` |
| 7 | Fleet docs expiry / maintenance alert | Compliance wedge | `tms/2026-fleet-compliance.webp` |
| 8 | Billing / party ledger / GST line | Closes “TMS + billing” search | `tms/2026-billing-gst.webp` |
| 9 | Desktop app shell (if distinct from browser) | Multi-surface claim | `tms/2026-desktop-shell.webp` |
| 10 | Mobile ePOD / approval (TMS mobile) | Mobile surface — label as TMS | `tms/2026-mobile-epod.webp` |

### 4.2 TranZfort (Android) — must-shoot

| # | Feature to photograph | Why it sells | Suggested filename |
| :---: | :--- | :--- | :--- |
| 1 | Supplier home **Post Load** | Primary supplier CTA | `tranzfort/2026-supplier-home.webp` |
| 2 | Create supplier load + km/time estimate | Shows smart form, not empty CRM | `tranzfort/2026-create-load.webp` |
| 3 | Find Loads list (All / Super Loads + filters) | Trucker acquisition | `tranzfort/2026-find-loads.webp` |
| 4 | Load detail Book CTA | Conversion moment | `tranzfort/2026-load-detail.webp` |
| 5 | In-app chat + **embedded load card** | Differentiator vs WhatsApp | `tranzfort/2026-chat-load-card.webp` |
| 6 | Booking approve / reject | Marketplace workflow honesty | `tranzfort/2026-booking-decision.webp` |
| 7 | Trip stage + POD photo attach | Ops proof | `tranzfort/2026-trip-proof.webp` |
| 8 | Document review / KYC upload | Trust | `tranzfort/2026-docs-review.webp` |
| 9 | Hindi UI + speaker (TTS) | Accessibility — not “AI agent” | `tranzfort/2026-voice-tts.webp` |
| 10 | Login / role (Supplier vs Trucker) | Sets up dual-app story carefully | `tranzfort/2026-login-roles.webp` |

### 4.3 Pairing shot (storyboard, not fake SSO)

One **side-by-side composition** (marketing graphic, not claiming same session cookie):

- Left: TMS trip marked **Network / overflow needed**.  
- Right: TranZfort Supplier **Post Load** for same corridor.  
- Caption truth: *“Today: coordinate overflow in TranZfort. Self-serve publish from TMS is on the roadmap — not live self-serve yet.”*

---

## 5. Agentic mode, chat → load, supplier surfaces, single login

### 5.1 What “Agentic” should mean in public copy (safe framing)

**Market confidently (Shipped — TMS):**
- Nancy AI chat surfaces inside ZAFTYS TMS.  
- OCR / extraction on bilty & POD-like docs.  
- **Human-in-the-loop approvals** + audit trail.  
- Local small-LLM baseline (₹0 burn) + managed credits + BYOK.  
- Core TMS never locks when AI credits hit zero.

**Do not blur with TranZfort:**
- TranZfort voice = **read-aloud TTS**, explicitly **not** an on-device LLM (live Features FAQ).  
- Calling TranZfort “agentic chat” without Nancy is a truth violation.

**Coming Soon (keep badge):**
- Deeper multi-step autonomous orchestration across dispatch → exception → billing.  
- Self-serve **TMS → TranZfort overflow publish**.  
- Unified **single login** across both products (see §5.3).

### 5.2 “TranZfort chat to post load” — what exists vs what people hear

| Interpretation | Status | Marketing language |
| :--- | :--- | :--- |
| Chat with counterparty **about** a posted load (embedded load card in thread) | **Shipped** | “In-app chat with the load attached — not a lost WhatsApp scroll.” |
| Booking request → supplier approve/reject inside app | **Shipped** | “Request, approve, coordinate in one thread.” |
| Natural-language **“chat to create / post a new load”** (agent fills form) | **Not evidenced as shipped** on TranZfort Features | Do **not** claim until product confirms; if building, label Coming Soon. |
| Nancy drafts a load / indent inside **TMS**, human posts to network | **Partial / roadmap** | OK only with approve step + honesty that overflow publish isn’t self-serve yet. |

**Recommendation:** Sell the shipped wedge hard: **structured load card inside chat**. That alone beats broker WhatsApp. Reserve “chat-to-post” for a labeled roadmap or Nancy-in-TMS story once demoable.

### 5.3 Supplier: TranZfort app vs TMS — and “single login, two apps”

**Correct dual-door model (today):**

```text
Indie / SME supplier  ──►  TranZfort Android (₹0)  ──►  Post / chat / book
Company / multi-seat   ──►  ZAFTYS TMS web (₹2,999/mo) ──►  Dispatch / LR / billing / Nancy
Overflow capacity      ──►  Still uses TranZfort for marketplace actions
Bridge TMS → marketplace publish  ──►  NOT live self-serve (Features page)
Shared SSO / one password for both  ──►  Treat as PRODUCT VISION until shipped
```

**“Single login, two apps” value (when built):**
- One org identity: supplier company seats in TMS + same org’s TranZfort supplier profile.  
- No re-KYC / re-GSTIN.  
- Role split stays clear: **TMS = system of record**; **TranZfort = marketplace coordination**.  
- Mobile: manager approvals (TMS) + load marketplace (TranZfort) without duplicate accounts.

**Until SSO ships, public copy should say:**
- “**Paired products**” / “**same company stack**” / “**login once per product**”.  
- Avoid: “one login for TMS and TranZfort” unless Auth is live and demoable.

### 5.4 Where branch messaging needs a truth pass

`AgenticSurfacesBand` Mobile card: *“Pairs with TranZfort Supplier & Trucker Apps (₹0 forever)”* — **OK** if “pairs with” ≠ “same binary / same SSO”.

Risky if readers infer:
- Nancy lives inside TranZfort Play app.  
- TMS mobile === TranZfort.  
- Overflow publish is one click from dispatch today.

Add FAQ on `/zaftys-tms` + `/network/tranzfort` + `/pricing`:
1. Is TMS inside the TranZfort app? → **No.**  
2. Is there one login today? → **Separate logins today; unified identity planned.**  
3. Can TMS auto-post overflow to TranZfort? → **Not self-serve yet.**

---

## 6. Are we underselling ourselves?

### 6.1 Yes — concrete under-sold assets

| Already strong (shipped or nearly) | How marketing underplays it |
| :--- | :--- |
| Operator-built TMS used on real Amravati desk trips | Screenshots feel generic; no “desk today” motion; GSC shows `/zaftys-tms` ~0 clicks / 58 impr. |
| Print Studio (LR/Bilty/GR) + free no-login maker path | Live Zone A still weak; Documents page exists on branch, not proven with product video. |
| Nancy AI with approvals + 3-mode economics | Live site historically contradicted (“not a live chat product”); agentic value still not visualized. |
| TranZfort ₹0 marketplace with **chat + booking workflow + proofs** | Carousel stops at Join/Search/Browse/Book; chat-with-load-card is the killer visual and is missing. |
| Hindi/English + highway-oriented UX | Mentioned in copy; not shown as a 3s loop. |
| Flat ₹2,999/mo for 5 seats vs ₹25k+ enterprise suites | Pricing page on branch helps; live production still logistics-nav heavy. |
| Own fleet + network labeling honesty | Rare competitive differentiator; buried in pillars, not shown on a trip record screenshot. |

### 6.2 Over-sell risks (do not fix underselling with fiction)

- Calling TranZfort “agentic AI chatbot.”  
- Implying live GPS map inside TranZfort.  
- Implying payment guarantee / Super Load = escrow.  
- Claiming SSO or TMS→marketplace publish as live.  
- Blending Freight Desk brokerage trips with TranZfort marketplace economics without labeling.

### 6.3 Positioning upgrade (one sentence each)

- **TMS:** “The Transport OS we dispatch on — Print Studio, tracking, and Nancy with human approvals — from ₹2,999/mo.”  
- **TranZfort:** “Free supplier & trucker marketplace: post, find, chat on the load card, book — ₹0.”  
- **Together (honest):** “Run the company on ZAFTYS TMS; open TranZfort when you need overflow trucks. Unified login and one-click publish are next — not claimed as live.”

---

## 7. Page-by-page visual upgrade map

| Page | Current visual | Upgrade |
| :--- | :--- | :--- |
| `/` Home | Agentic text card (branch) / older hero (live) | Add **one** P0 loop (TMS dispatch **or** TZ Post Load), not three competing videos |
| `/zaftys-tms` | 5 static webps | Swap modules to M-TMS-01/02/03; add Print Studio + Nancy modules; keep APIs as diagram or real API docs shot |
| `/documents` | Icon cards | Hero = Print Studio loop + still |
| `/nancy-ai` | Text/econ cards | Hero = OCR → Approve loop |
| `/network/tranzfort` | 4-phone carousel | Expand to 6: Post · Create · Find · Detail · **Chat** · Book; prefer walkthrough-quality captures |
| `/pricing` | Copy-led | Tiny paired stills: TMS dashboard + TZ supplier home |
| `/use-cases/*` | Mostly copy | One relevant still per leaf |
| Blog TranZfort walkthrough | Strong stills | Add 1 WebM embed; compress `01-*.png` |

---

## 8. Execution checklist (next actions)

### Phase A — Capture (this week)
- [ ] Desk session on `app.zaftys.com` with demo tenant → shoot §4.1 list.  
- [ ] Android capture of TranZfort supplier + trucker → shoot §4.2 list.  
- [ ] Legal/ops scrub checklist (PII, live rates that shouldn’t be public).

### Phase B — Encode
- [ ] Produce P0 loops (5) + posters.  
- [ ] Budget: each Zone A loop ≤ size targets in §3.1.  
- [ ] Add `prefers-reduced-motion` behavior to product-shot components.

### Phase C — Wire into site (branch)
- [ ] Extend `IntelligenceProductShot` (or sibling) to accept `videoSrc` + `poster`.  
- [ ] Rebuild TranZfort carousel sources to include Chat + Post Load.  
- [ ] Add truth FAQs (§5.4).  
- [ ] Soften any SSO / “one app” wording to **paired products** until Auth ships.

### Phase D — Measure
- [ ] Events: `product_video_play`, `product_video_complete_3s`, `tz_carousel_impression`.  
- [ ] Watch `/zaftys-tms` and `/network/tranzfort` CTR + demo CTA clicks after deploy.

---

## 9. Decision log (for product / marketing lock)

| Decision | Recommendation | Owner needed |
| :--- | :--- | :--- |
| Replace static TMS snaps with motion? | **Yes — P0 loops** | Marketing + Eng |
| Use GIF vs WebM? | **WebM/MP4 first; GIF only if needed** | Eng |
| Sell “single login, two apps” now? | **No as live claim; yes as roadmap** | Product / Auth |
| Sell “chat to post load”? | Sell **chat-with-load-card** now; NL post only if shipped | Product |
| Is TranZfort agentic? | **No** — agentic = Nancy in TMS; TZ = marketplace + TTS | Copy truth |
| Are we underselling? | **Yes — visuals + SaaS proof more than price** | Growth |

---

## 10. Links & asset paths (quick reference)

- Live TMS marketing: `https://zaftys.com/zaftys-tms`  
- Live TranZfort marketing: `https://zaftys.com/network/tranzfort`  
- Live TranZfort product site: `https://www.tranzfort.com/features/`  
- Play Store: `https://play.google.com/store/apps/details?id=com.tranzfort.app`  
- Local stills: `public/images/tms/*`, `public/images/tranzfort/*`, `public/images/blog/tranzfort-walkthrough/*`  
- Components: `IntelligenceProductShot`, `TranZfortScreensCarousel`, `AgenticSurfacesBand` (branch)

---

*End of review. Implementation of asset swaps should wait on Phase A capture from live TMS (desk login) + confirmation of SSO / chat-to-post roadmap status from product.*
