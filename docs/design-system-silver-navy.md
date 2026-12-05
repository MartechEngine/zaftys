# ZAFTYS Silver & Navy Blue Design System + Agentic TMS Multi-Surface Spec (`docs/design-system-silver-navy.md`)

**Branch:** `SEO-content-improvement-dec-26` (Local Only — NEVER merge `main`, NEVER `git push`)  
**Brand Palette:** **Deep Navy Blue + Metallic Silver (Cool Grey)**  
**Companion Docs:** [`review-improvement.md`](./review-improvement.md) · [`page-copy-and-ia-blueprint.md`](./page-copy-and-ia-blueprint.md) · [`code-writing-rules-dec-26.md`](./code-writing-rules-dec-26.md)

---

## 1. Locked Brand Color Tokens (`src/index.css`)

Retires the old vibrant orange (`25 100% 55%`) and neon yellow accents in favor of an authoritative, precision-engineered **Deep Navy + Metallic Silver** industrial-tech system:

| Token | HSL (`src/index.css`) | Visual Role |
| :--- | :--- | :--- |
| `--navy` / `--primary` | `218 62% 14%` (`#0D1E3A`) | Deep Navy anchor: heroes, primary headings, footer, primary buttons on light surfaces |
| `--primary-light` | `216 54% 25%` (`#1D3C6A`) | Royal Steel Navy hover states, links, active nav highlight |
| `--accent` | `25 100% 55%` (`#FF7319`) | Signature ZAFTYS Orange primary CTA fill with crisp white text (`0 0% 100%`) |
| `--gradient-navy-orange` | `linear-gradient(135deg, Navy 0%, Steel Navy 50%, Orange 100%)` | Signature brand gradient (`variant="navy-orange"` button & highlight banners) |
| `--silver` | `215 16% 74%` (`#B2BAC6`) | Brushed metallic silver hairline borders, dark-surface eyebrow badges, subtle dividers |
| `--silver-dark` | `215 16% 46%` (`#637085`) | Muted labels, secondary metadata, icons |
| `--surface` / `--muted` | `216 24% 96%` (`#F2F5F8`) | Cool Platinum/Silver canvas for alternating bands & calculator output panels |
| `--border` | `215 20% 88%` (`#DCE2EA`) | Crisp 1px silver card and table borders |
| `--whatsapp` | `142 70% 45%` | Semantic ONLY: WhatsApp CTA buttons & FAB |
| `--success` / `--destructive` | Emerald / Red | Semantic ONLY: legal/compliant vs. overloaded/error states in tools |

### On-Dark Hero Button Rule
- On Deep Navy heroes (`bg-navy`), primary CTA buttons use **crisp White/Platinum fill with Deep Navy text** (`bg-white text-navy hover:bg-slate-100`) and secondary buttons use **metallic silver outline** (`border-slate-300/40 text-white hover:bg-white/10`).

---

## 2. Spacing, Typography & Mobile Ergonomics

- **Section Rhythm:** `py-12 md:py-18 lg:py-22` (compact on mobile so above-the-fold H1 + CTA/Tool stays immediately visible; generous breathing room on desktop).
- **Container Discipline:** `max-w-7xl` (`1280px`) with `px-4 sm:px-6 lg:px-8`.
- **Card Discipline:** `rounded-xl border border-border bg-white shadow-sm hover:border-navy/25 hover:shadow-md transition-all`.
- **Touch Targets:** Minimum `44px` (`min-h-[44px]` / `h-11`) on mobile nav links, billing toggles, and primary calculator buttons.
- **Tables:** Always wrapped in `overflow-x-auto` so zero horizontal page scroll occurs on `<640px` devices.

---

## 3. Agentic TMS Multi-Surface Architecture (Placement Map)

ZAFTYS TMS is an **Agentic Transport OS** available across **3 synchronized surfaces** (all included in the `₹2,999/mo` 5-seat plan):
1. **Online Cloud SaaS (`app.zaftys.com`):** Zero-install browser workspace for multi-branch dispatch, shipper tracking links, and party billing.
2. **Downloadable Desktop App (Windows / Mac):** Offline-resilient local entry, direct A4/thermal/dot-matrix Bilty printing, and **Local Small-LLM Nancy AI running on office hardware at `₹0` token burn**.
3. **Mobile Apps (Android / iOS):** Owner/manager mobile approval cards for Nancy AI actions, yard/gate ePOD photo capture, plus **TranZfort Supplier & Trucker Apps (`₹0` forever)**.

Placed prominently on: **Home (`/`)**, **ZAFTYS TMS (`/zaftys-tms#downloads`)**, **Nancy AI (`/nancy-ai`)**, **Documents (`/documents`)**, and **Pricing (`/pricing`)**.
