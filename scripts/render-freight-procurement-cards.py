"""Render mobile-first infographic cards for the Freight Procurement Strategy blog.

Uses scripts/zaftys_card_kit.py:
- 1080x1080 (1:1) square cards for formulas and 3-model comparison grid
- 1080x1350 (4:5) portrait cards for vertical decision flow and 4-phase control loop
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from zaftys_card_kit import (
    AMBER,
    AMBER_BG,
    AMBER_BORDER,
    BORDER,
    LIGHT_TEXT,
    NAVY,
    NAVY_SOFT,
    SLATE,
    TEAL,
    TEAL_BG,
    TEAL_BORDER,
    WHITE,
    draw_header,
    draw_pill,
    draw_wrapped,
    get_font,
    new_card,
    render_model_stat_card,
    render_portrait_flow,
    save_card,
    text_size,
)


def draw_tcos_card() -> None:
    """1080x1080 dark editorial formula card for Total Cost of Sourcing (TCOS)."""
    img, draw = new_card((1080, 1080), dark=True)
    pad = 60
    y = draw_header(
        draw,
        "FORMULA  |  TOTAL COST OF SOURCING",
        "TCOS per Load",
        accent=TEAL,
        dark=True,
        pad=pad,
    )

    # Big equation box
    eq_h = 160
    draw.rounded_rectangle(
        (pad, y, 1080 - pad, y + eq_h),
        radius=26,
        fill=NAVY_SOFT,
        outline=TEAL,
        width=3,
    )
    draw_wrapped(
        draw,
        "Freight + Admin + Failure + Detention + Risk + Finance",
        pad + 32,
        y + 30,
        1080 - pad * 2 - 64,
        get_font(42, "bold"),
        WHITE,
        line_gap=12,
        center_in=1080 - pad * 2 - 64,
    )
    y += eq_h + 36

    # 2 x 3 large legible bucket tiles
    buckets = [
        ("01 Freight", "Base rate + add-ons", TEAL),
        ("02 Admin", "Desk & follow-up time", TEAL),
        ("03 Failure", "Re-sourcing & idle shift", AMBER),
        ("04 Detention", "Yard & unloading delay", AMBER),
        ("05 Cargo Risk", "Damage, loss, claims", AMBER),
        ("06 Finance", "POD lag & bill disputes", TEAL),
    ]
    cols = 2
    gap = 24
    tw = (1080 - pad * 2 - gap) // cols
    th = 148
    for idx, (head, sub, col_accent) in enumerate(buckets):
        r, c = divmod(idx, cols)
        x0 = pad + c * (tw + gap)
        y0 = y + r * (th + gap)
        draw.rounded_rectangle(
            (x0, y0, x0 + tw, y0 + th),
            radius=22,
            fill=NAVY_SOFT,
            outline=(51, 65, 85, 255),
            width=2,
        )
        draw.rounded_rectangle((x0, y0, x0 + 14, y0 + th), radius=8, fill=col_accent)
        draw.text((x0 + 34, y0 + 24), head, font=get_font(38, "bold"), fill=WHITE)
        draw.text((x0 + 34, y0 + 82), sub, font=get_font(30, "regular"), fill=LIGHT_TEXT)

    save_card(img, "freight-procurement-tcos-equation.png")


def draw_three_model_cards() -> None:
    """Three 1080x1080 square cards for the 100-load/month illustrative comparison."""
    render_model_stat_card(
        filename="freight-procurement-model-marketplace.png",
        eyebrow="MODEL 01  |  SPOT CHANNEL",
        title="Open Marketplace",
        hero_value="Rs 31,050",
        hero_unit="per load  (Rs 31.05L / 100 loads*)",
        rows=[
            ("Base freight", "Rs 30,000"),
            ("Admin + disruption", "Rs 1,050"),
            ("Control effort", "High (shipper-led)"),
        ],
        verdict="Best for flexible spot lanes & backhaul",
        tone="teal",
    )

    render_model_stat_card(
        filename="freight-procurement-model-managed.png",
        eyebrow="MODEL 02  |  OPERATING SERVICE",
        title="Managed Transport",
        hero_value="Rs 31,650",
        hero_unit="per load  (Rs 31.65L / 100 loads*)",
        rows=[
            ("All-in managed rate", "Rs 30,800"),
            ("Admin + failure + delay", "Rs 850"),
            ("Control effort", "Low (single desk)"),
        ],
        verdict="Best for recurring overflow & tight SLAs",
        tone="navy",
    )

    render_model_stat_card(
        filename="freight-procurement-model-dedicated.png",
        eyebrow="MODEL 03  |  CAPACITY COMMITMENT",
        title="Dedicated Fleet",
        hero_value="Rs 30,700",
        hero_unit="per load at 100 loads* (Rs 30.70L)",
        rows=[
            ("Fixed + variable split*", "Rs 18.7L + 12k/load"),
            ("At 75 loads (low util.)", "Rs 36,933 / load"),
            ("At 125 loads (high util.)", "Rs 26,960 / load"),
        ],
        verdict="Wins only when utilisation stays steady",
        tone="amber",
    )


def draw_breakeven_card() -> None:
    """1080x1080 dark editorial formula card for Dedicated Fleet Break-Even."""
    img, draw = new_card((1080, 1080), dark=True)
    pad = 60
    y = draw_header(
        draw,
        "FORMULA  |  UTILISATION CHECK",
        "Dedicated Break-Even",
        accent=AMBER,
        dark=True,
        pad=pad,
    )

    # Fraction box
    box_h = 280
    draw.rounded_rectangle(
        (pad, y, 1080 - pad, y + box_h),
        radius=28,
        fill=NAVY_SOFT,
        outline=AMBER,
        width=3,
    )
    num_f = get_font(42, "bold")
    den_f = get_font(36, "bold")
    num_txt = "Fixed Monthly Dedicated Cost"
    den_txt = "(Spot Cost/Load  -  Dedicated Variable/Load)"
    nw, _ = text_size(draw, num_txt, num_f)
    dw, _ = text_size(draw, den_txt, den_f)
    draw.text(((1080 - nw) // 2, y + 48), num_txt, font=num_f, fill=WHITE)
    draw.line((pad + 70, y + 136, 1080 - pad - 70, y + 136), fill=AMBER, width=6)
    draw.text(((1080 - dw) // 2, y + 170), den_txt, font=den_f, fill=AMBER_BORDER)
    y += box_h + 36

    # Worked example strip
    draw.rounded_rectangle(
        (pad, y, 1080 - pad, y + 130),
        radius=22,
        fill=WHITE,
    )
    ex_txt = "Rs 18.70L / (31,050 - 12,000) = ~99 loads*"
    ew, _ = text_size(draw, ex_txt, get_font(38, "bold"))
    draw.text(((1080 - ew) // 2, y + 42), ex_txt, font=get_font(38, "bold"), fill=NAVY)
    y += 130 + 30

    # Two side-by-side outcome cards
    gap = 24
    cw = (1080 - pad * 2 - gap) // 2
    ch = 210
    # Left: Above break-even
    draw.rounded_rectangle((pad, y, pad + cw, y + ch), radius=24, fill=TEAL_BG, outline=TEAL, width=3)
    draw.text((pad + 28, y + 28), "ABOVE 99 LOADS", font=get_font(28, "bold"), fill=TEAL)
    draw_wrapped(
        draw,
        "Dedicated fleet wins on unit cost & control.",
        pad + 28,
        y + 82,
        cw - 56,
        get_font(34, "semibold"),
        NAVY,
        line_gap=8,
    )
    # Right: Below break-even
    rx = pad + cw + gap
    draw.rounded_rectangle((rx, y, rx + cw, y + ch), radius=24, fill=AMBER_BG, outline=AMBER, width=3)
    draw.text((rx + 28, y + 28), "BELOW 99 LOADS", font=get_font(28, "bold"), fill=AMBER)
    draw_wrapped(
        draw,
        "Idle fixed cost spikes unit rate. Use spot or managed.",
        rx + 28,
        y + 82,
        cw - 56,
        get_font(34, "semibold"),
        NAVY,
        line_gap=8,
    )

    save_card(img, "freight-procurement-breakeven-equation.png")


def draw_decision_tree() -> None:
    """1080x1350 (4:5) vertical mobile-first decision flow."""
    render_portrait_flow(
        filename="freight-procurement-decision-tree.png",
        eyebrow="LANE SELECTION  |  4-STEP FLOW",
        title="Which Channel Fits?",
        steps=[
            (
                "CHECK 01  |  STEADY VOLUME",
                "Predictable daily or weekly loads?",
                "Yes -> Dedicated Fleet for base load + locked plant slots.",
                "amber",
            ),
            (
                "CHECK 02  |  SLA & DESK CAPACITY",
                "Strict delivery SLA or thin team?",
                "Yes -> Managed Transport for single-desk execution.",
                "navy",
            ),
            (
                "CHECK 03  |  FLEXIBLE SPOT",
                "Standard FTL with flexible window?",
                "Yes -> Open Marketplace with in-house carrier vetting.",
                "teal",
            ),
            (
                "RULE 04  |  MIX BY LANE",
                "Avoid a blind 70/30 split",
                "Review lane KPIs every 30 days and rebalance capacity.",
                "teal",
            ),
        ],
    )


def draw_workflow_loop() -> None:
    """1080x1350 (4:5) vertical 4-phase control loop (pairs with 10-step HTML list)."""
    render_portrait_flow(
        filename="freight-procurement-10-step-workflow.png",
        eyebrow="CONTROL LOOP  |  INDENT TO AUDIT",
        title="4-Phase Freight Control",
        steps=[
            (
                "PHASE 01  |  STEPS 1 - 2",
                "Indent & Spec Lock",
                "One shipment ID, verified payload, route & loading slot.",
                "navy",
            ),
            (
                "PHASE 02  |  STEPS 3 - 5",
                "Source & Carrier Check",
                "Route to channel, compare apples-to-apples, verify RC & DL.",
                "teal",
            ),
            (
                "PHASE 03  |  STEPS 6 - 7",
                "Dispatch & Exception Log",
                "Timestamp gate-in, e-Way Bill, transit milestones & delays.",
                "amber",
            ),
            (
                "PHASE 04  |  STEPS 8 - 10",
                "POD & Freight-Bill Audit",
                "Match clean POD to approved rate & feed monthly KPIs.",
                "teal",
            ),
        ],
    )


def main() -> None:
    draw_tcos_card()
    draw_three_model_cards()
    draw_breakeven_card()
    draw_decision_tree()
    draw_workflow_loop()
    print("Rendered 7 mobile-first freight-procurement cards.")


if __name__ == "__main__":
    main()
