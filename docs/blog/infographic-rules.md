# Blog infographic rules

Use this for every future ZAFTYS blog. **`scripts/zaftys_card_kit.py`** and **`scripts/render-freight-procurement-cards.py`** are the reference standard for mobile-first infographic cards.

## Two systems, do not mix them up

**On-page charts** live in `src/components/blog/BlogExhibits.tsx` and are wired from `src/lib/blog-exhibits-*.ts`. Use them for tables, 10-step SOPs, KPI lists, donuts, bars, callouts, and timelines. They are native HTML, so they stay sharp, responsive, and searchable.

**Mobile-first PNG cards** live in `public/images/blog/` and are rendered via `scripts/zaftys_card_kit.py`. Use them for formulas, single-model stat cards, 3-model comparison card grids, vertical decision flows, and 4-phase control loops. Do not paste a screenshot of a chart into a PNG. Do not draw a fake Z on the art.

## On-page charts

- A donut is one pie. The slices must add to 100 and share one denominator. If the figures are different pies, draw bars, not a donut.
- Label every number as a published source or a workshop/illustrative scenario. Do not invent a corridor rate or a ZAFTYS national index.
- Compare tables in the UI show three columns only (label, left, right). A wider table must be a plain table, not `variant: "compare"`.
- No em dash or en dash in captions, labels, or source lines. Use a spaced hyphen.
- Hero photos are separate from these charts. A hero is a photograph. A formula or flow is a card.

## Mobile-first PNG cards (standard)

Do **not** create dense `3072 x 2048` (3:2 wide) multi-column boards — they collapse to unreadable ~4px text on 360px mobile screens. Always build mobile-first cards using `scripts/zaftys_card_kit.py`:

1. **Canvas sizes (fixed `1080px` width):**
   - **`1080 x 1080` (1:1 square):** Formulas, single-metric hero cards, and multi-option comparison cards (split 3 models into 3 separate square cards rather than 1 wide 3-column table).
   - **`1080 x 1350` (4:5 portrait):** Vertical decision trees, waterfalls, and 4-phase control loops.
2. **Content density & typography floor:**
   - **One idea per card**, max ~25–35 words.
   - **Minimum body font = `32–34px`** on a `1080px` canvas (~11px crisp at 328px mobile width, readable without zooming).
   - Eyebrow pill: `24–26px` bold uppercase; Card title: `52–56px` bold; Hero metric: `72–86px` bold.
   - **No tiny footnotes baked into pixels** — keep source notes and disclaimers in HTML `<figcaption>` where they scale cleanly.
3. **Editorial visual style:**
   - Soft tinted light canvas `#F8FAFC` (for light stat/flow cards) or deep navy `#0B1C36` (for dark hero formula cards).
   - Subtle `2px` borders (`#E2E8F0` / tinted tone borders) with a crisp colored top or left accent bar — avoid heavy wireframe outlines.
   - Consistent meaning colors: Navy `#0B1C36` (structure/baseline), Teal `#0D9488` (target/control), Amber `#D97706` (risk/leakage/commitment).
4. **Logo stamp:**
   - `zaftys_card_kit.save_card()` automatically saves the clean PNG and stamps `src/assets/logo-footer.png` once bottom-right (`max_width=135`). Re-running the render script redraws from scratch before stamping so logos never stack.
5. **Exact number parity:**
   - Numbers on every card must match the article and worked tables exactly, including illustrative/workshop qualifiers (`*`).

## File, grid & exhibit wiring

- PNG, not JPEG, for infographic cards. JPEG softens type.
- Single formula or vertical flow: `kind: "image"` in the exhibit file, with a clear caption and source line.
- Multi-card comparisons (e.g., 3 sourcing models): `kind: "imageGrid"` with **`mobileColumns: 1`** and `columns: 2` or `3` so each card fills 100% width on phones and arranges into columns on desktop. (Keep `mobileColumns: 2` only for phone-screenshot walkthrough galleries like TranZfort.)
- Alt text states the formula, figures, or flow — never just "infographic".
- One card per idea. Never duplicate a dense 10-step HTML list inside a cramped 10-box PNG; pair a 4-phase visual loop PNG with the native HTML `steps` exhibit.
