# ZAFTYS Marketing Media Production Plan (Dec 2026)

| Field | Value |
|---|---|
| **Date** | 5 December 2026 |
| **Site** | `C:\Users\Public\project\zaftys` (`zaftys.com`) |
| **Companion** | [`product-visuals-and-positioning-review-dec-26.md`](./product-visuals-and-positioning-review-dec-26.md) |
| **Status** | Decision locked after tooling + placeholder audit |

---

## 0) Verdict

The marketing site already has **wired video slots**, but **zero real WebM/MP4 files** under `public/media/` (folder missing). Current product proof relies on aging Oct-31 TMS WebPs and a TranZfort carousel that underuses stronger walkthrough stills.

**Decision:** Do **not** invent UI with AI video. Capture real product UI, then assemble/compress with existing React motion tools.

| Need | Primary tool | Secondary |
|---|---|---|
| **A) TMS UI walkthrough WebMs** | Screen capture from `ZAFTYS-TMS` / `app.zaftys.com` → ffmpeg compress → drop into `public/media/` | Optional Remotion framing via forked `demo-video-app` creative pack |
| **B) Short social / hero motion** | `tranzfort-studio` (Gradio + Remotion) for TranZfort; `demo-video-app` for multi-aspect exports | `videowright` for greenfield narrated explainers |
| **C) Hero / lifestyle / blog stills** | `Fooocus` (fast stills) or `tranzfort-studio` ComfyUI | `WanGP` only for atmospheric B-roll (never for legible UI) |
| **D) TranZfort mobile authentic stills** | `play-store-assets` ADB capture | Existing `public/images/blog/tranzfort-walkthrough/` reuse first |

**Deprioritize for truth-in-advertising:** MoneyPrinterTurbo (stock montage), raw WanGP text-to-video of fake TMS screens.

---

## 1) Current state (verified)

### Placeholders live in code
`MediaPlaceholderFrame` is used on Technology / Documents / Nancy / Use Cases, expecting:

| Slot | Expected path | Status |
|---|---|---|
| M-TMS-01 | `/media/tms-dispatch.webm` | Missing |
| M-TMS-02 | `/media/tms-print-studio.webm` | Missing |
| M-TMS-03 | `/media/tms-nancy-approve.webm` | Missing |
| M-UC-* | `/media/use-case-*.webm` (4 files) | Missing |

`IntelligenceProductShot` already supports `videoSrc`, but **no page passes it yet**.

### Stills reality
- `public/images/tms/*` — 5 real but aging captures (need `2026-*` refresh).
- TranZfort carousel — mostly real Android stills; **Book slide still uses legacy `book.jpg`**.
- Stronger TranZfort stills already exist under `public/images/blog/tranzfort-walkthrough/` and are underused.
- Blog SEO: 5 planned WebP diagrams still missing.
- Brand tokens: Navy `#0D1E3A`, Orange `#FF7319`, Silver `#B2BAC6`.

---

## 2) Tooling map under `C:\Users\Public\project`

| Tool | Path | Use for ZAFTYS marketing |
|---|---|---|
| **demo-video-app** | `...\demo-video-app` | Remotion studio; mature trucker/supplier comps; **fork for TMS creatives** |
| **tranzfort-studio** | `...\tranzfort-studio` | Daily reel factory (Gradio + Remotion + ComfyUI) for TranZfort social |
| **videowright** | `...\videowright` | New narrated web/TMS explainers without forking TranZfort timelines |
| **play-store-assets** | `...\play-store-assets` | Authentic TranZfort Android screenshots via ADB |
| **Fooocus** | `...\Fooocus` | Fast lifestyle/hero/blog still generation |
| **WanGP** | `...\WanGP` | Atmospheric B-roll / experimental video only |
| **vid-enhan / ComfyUI** | `...\vid-enhan` | Upscale/enhance post-production |
| **MoneyPrinter** | `...\MoneyPrinter` | Avoid for product-truth pages |
| **wt-rewamp-marketing** | `...\wt-rewamp-marketing` | Has some ZAFTYS mock stills / HUD samples — reuse carefully |

---

## 3) Production recipe (how to generate)

### 3.1 Real TMS images (P0 stills)

1. Boot local TMS (`ZAFTYS-TMS`) or logged-in staging with **demo org** data.
2. Capture these screens (scrub PII):

| Filename | Shot |
|---|---|
| `public/images/tms/2026-dispatch-board.webp` | Dispatch + exceptions |
| `public/images/tms/2026-shipments-lifecycle.webp` | Trip statuses |
| `public/images/tms/2026-live-map.webp` | Contracted trip map |
| `public/images/tms/2026-print-studio.webp` | LR/Bilty Print Studio |
| `public/images/tms/2026-nancy-approve.webp` | OCR → Approve card |
| `public/images/tms/2026-public-track.webp` | Public track token |
| `public/images/tms/2026-fleet-compliance.webp` | Docs expiry / readiness |
| `public/images/tms/2026-billing-gst.webp` | Invoice / GST lines |

3. Export WebP q≈75, max width ~1280–1600.
4. Update `TmsScreensCarousel` + schema screenshots to point at `2026-*`.

### 3.2 Real TMS videos (P0 WebM loops)

1. Record 1080p silent screen capture (OBS) for each story:
   - Dispatch assign → status flip
   - Print Studio generate → preview
   - Nancy OCR → Approve
2. Compress:

```bash
ffmpeg -i in.mp4 -an -vf "fps=15,scale=960:-2" -c:v libvpx-vp9 -b:v 450k -loop 0 public/media/tms-dispatch.webm
```

3. Extract poster middle-frame → matching WebP.
4. Target size: **180–400 KB** WebM.
5. Create `public/media/` and drop files.
6. Swap `MediaPlaceholderFrame` → `IntelligenceProductShot` with `videoSrc` + poster.

### 3.3 TranZfort supplier + trucker media

**Immediate (no new capture needed):**
- Replace carousel `book.jpg` with walkthrough booking/chat still.
- Promote `02-supplier-home-post-load`, `06-in-app-chat`, `07-create-supplier-load` onto `/network/tranzfort`.

**Fresh capture path:**
1. Use `play-store-assets` ADB scripts for supplier + trucker screens.
2. Feed stills into `demo-video-app` / `tranzfort-studio` Remotion compositions for social reels.
3. For site loops (M-TZ-01/02): phone screen-record → same ffmpeg recipe → `/media/tz-*.webm`.

### 3.4 Lifestyle / blog images

1. Use **Fooocus** with brand palette guidance (navy/orange/silver; Indian logistics realism).
2. Keep product UI shots separate — never generate fake TMS screens with SD.
3. Create the 5 missing SEO diagrams (dimensions, axle load, GST flow, diesel formula, steel coil) as designed WebP/PNG graphics (Canva/Figma/Comfy diagram workflows).

---

## 4) Execution order (recommended sprint)

### Sprint A — Unblock conversion pages (3–5 days)
1. Capture 8 TMS `2026-*.webp` stills.
2. Produce 3 P0 WebMs (`tms-dispatch`, `tms-print-studio`, `tms-nancy-approve`).
3. Wire `IntelligenceProductShot` on Technology / Documents / Nancy.
4. Replace TranZfort Book slide + promote walkthrough stills.

### Sprint B — Use cases + network motion (next)
5. 4 use-case WebMs.
6. M-TZ-01 / M-TZ-02 supplier/chat loops.
7. Public track loop (M-TMS-04).
8. 5 blog SEO WebPs.

### Sprint C — Social scale
9. Fork Remotion creative pack for ZAFTYS TMS brand tokens.
10. Use `tranzfort-studio` calendar for TranZfort daily/weekly reels.
11. Optional `videowright` narrated “what is ZAFTYS TMS” explainer.

---

## 5) Honesty rules (do not break)

1. Real app chrome only for product proof.
2. No “single login / one app” claim for TMS + TranZfort unless shipped.
3. No self-serve TMS→TranZfort overflow publish claim until live.
4. TranZfort voice = TTS, not Nancy/LLM.
5. Always ship poster + respect `prefers-reduced-motion`.
6. Scrub phones, names, GSTINs, unpaid invoices from captures.

---

## 6) Drop checklist (when assets are ready)

- [ ] Create `public/media/`
- [ ] Drop 3 P0 WebMs + posters
- [ ] Drop `images/tms/2026-*.webp`
- [ ] Replace TranZfort carousel Book asset
- [ ] Swap placeholders → `IntelligenceProductShot`
- [ ] Update `src/lib/schema.ts` screenshot URLs
- [ ] Compress oversized TranZfort PNGs (e.g. trucker home ~397 KB)
- [ ] CWV check on `/zaftys-tms`, `/documents`, `/nancy-ai`, `/network/tranzfort`

---

## 7) One-line operating decision

**Capture real TMS + TranZfort UI first; use Remotion (`demo-video-app` / `tranzfort-studio`) for packaged motion; use Fooocus/ComfyUI only for lifestyle/blog art — never for fake product screens.**

## 8) Generation log — 5 Dec 2026 (executed)

### Completed
- Created `public/media/` with P0 WebMs from real TMS captures (subtle motion loops).
- Captured fresh TMS stills from `localhost:3000` and published as `public/images/tms/2026-*.webp`.
- Refreshed carousel stills (`command-center/dispatch/shipments/map/network.webp`) from 2026 captures (Oct-31 originals backed up under `images/tms/_backup-oct31/`).
- Replaced TranZfort Book slide with `images/tranzfort/book-2026.jpg` (from walkthrough load-detail).
- Wired `IntelligenceProductShot` + `videoSrc` on Technology / Documents / Nancy / Use Cases (removed `MediaPlaceholderFrame` usages there).
- Added compressed trucker still: `images/tranzfort/2026-trucker-home.webp`.

### Honest limitation
- Current WebMs are **camera-push / crossfade loops from real stills**, not full multi-step click recordings yet.
- Next upgrade: record true UI interactions (assign truck, generate LR, Nancy confirm) via OBS/Playwright video and replace the same filenames.

### Capture script
- `ZAFTYS-TMS/scripts/capture-marketing-stills.mjs` (needs `npx playwright install` in environments missing Chromium).


## 9) Agentic chat media focus — 5 Dec 2026

### Added
- Live chat capture (prompt: “What needs attention right now?” → 11 exceptions reply)
- Desktop: `images/tms/2026-agent-chat-desktop.webp` + `media/agent-chat-desktop.webm`
- Mobile vertical: `images/tms/2026-agent-chat-mobile.webp` + `media/agent-chat-mobile.webm`
- Component: `src/components/AgentChatMediaPair.tsx` (desktop browser chrome + phone frame)
- Wired on `/nancy-ai` and `/zaftys-tms` (Technology)

### Positioning shift
Marketing proof now leads with **chat-based TMS** (Agentic mode), not only classic desks.


## 10) Multi-frame real-ops videos — 5 Dec 2026

Replaced zoom/shake loops with **concat slideshows of real captured UI frames** (~8 scenes × ~1.25s ≈ 10s).

### Sequences
- `agent-chat-desktop.webm`: empty chat → working → exception result (desktop)
- `agent-chat-mobile.webm`: empty → working → result (vertical)
- `tms-ops-overview.webm`: Command Center → Dispatch → Shipments → Map → Studio LR → Studio Bilty → Billing → Agentic chat
- `tms-dispatch.webm` / `tms-print-studio.webm` / use-case WebMs rebuilt from same real page frames

### Note
Still not continuous cursor-recording yet; next upgrade is Playwright/OBS continuous capture of clicks. These are genuine multi-page operation frames, not Ken Burns.

