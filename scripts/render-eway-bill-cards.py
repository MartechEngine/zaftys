"""Render mobile-first infographic cards for the e-Way Bill Validity & ODC Playbook blog.

Uses scripts/zaftys_card_kit.py:
- 1080x1080 (1:1) dark formula card: Normal 200 km vs ODC 20 km + Midnight IST
- 1080x1350 (4:5) portrait decision flow: Part-A -> Part-B -> T-8h/T+8h Window -> 360-Day Cap
- 1080x1350 (4:5) portrait legal defence card: Circular 64/38/2018-GST vs Section 129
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
    render_portrait_flow,
    save_card,
    text_size,
)


def draw_validity_formula_card() -> None:
    """1080x1080 dark editorial formula card for Rule 138(10) Normal vs ODC."""
    img, draw = new_card((1080, 1080), dark=True)
    pad = 60
    y = draw_header(
        draw,
        "CGST RULE 138(10)  |  VALIDITY ARITHMETIC",
        "Normal 200 km vs ODC 20 km",
        dark=True,
        pad=pad,
    )

    # Box 1: Normal Cargo
    draw.rounded_rectangle(
        [pad, y, 1080 - pad, y + 210],
        radius=22,
        fill=NAVY_SOFT,
        outline=(51, 85, 130, 255),
        width=2,
    )
    f_lbl = get_font(26, "bold")
    f_big = get_font(52, "bold")
    f_sub = get_font(32, "regular")
    draw.text((pad + 34, y + 26), "NORMAL CARGO (FTL / PTL / TANKER)", font=f_lbl, fill=LIGHT_TEXT)
    draw.text((pad + 34, y + 68), "1 Day per 200 km (or part)", font=f_big, fill=WHITE)
    draw.text((pad + 34, y + 142), "500 km haul = 3 days (Notification 94/2020-CT)", font=f_sub, fill=LIGHT_TEXT)
    y += 242

    # Box 2: ODC / Multimodal
    draw.rounded_rectangle(
        [pad, y, 1080 - pad, y + 210],
        radius=22,
        fill=(15, 52, 67, 255),
        outline=TEAL,
        width=3,
    )
    draw.text((pad + 34, y + 26), "ODC (CMVR RULE 93) OR SHIP-LEG MULTIMODAL", font=f_lbl, fill=(153, 246, 228, 255))
    draw.text((pad + 34, y + 68), "1 Day per 20 km (or part)", font=f_big, fill=WHITE)
    draw.text((pad + 34, y + 142), "500 km haul = 25 days (10x longer transit window)", font=f_sub, fill=(204, 251, 241, 255))
    y += 242

    # Box 3: Midnight IST Trap
    draw.rounded_rectangle(
        [pad, y, 1080 - pad, y + 180],
        radius=22,
        fill=(55, 38, 16, 255),
        outline=AMBER,
        width=2,
    )
    draw.text((pad + 34, y + 26), "THE MIDNIGHT IST RULE", font=f_lbl, fill=AMBER_BORDER)
    draw.text((pad + 34, y + 66), "Day 1 ends 12:00 Midnight next day", font=get_font(40, "bold"), fill=WHITE)
    draw.text((pad + 34, y + 122), "Part-B at 23:45 loses ~24h vs 00:05 IST", font=f_sub, fill=AMBER_BORDER)

    save_card(img, "eway-bill-formula-card.png")


def draw_extension_flow_card() -> None:
    """1080x1350 portrait flow for 2025-2026 lifecycle & extension caps."""
    render_portrait_flow(
        filename="eway-bill-extension-flow.png",
        eyebrow="NIC PORTAL RULES  |  2025-2026",
        title="e-Way Bill Lifecycle & Hard Caps",
        steps=[
            (
                "STEP 1  -  180-DAY BASE DOCUMENT WALL",
                "Invoice / Challan <= 180 Days",
                "Active 1 Jan 2025: NIC blocks generation if base document is >180 days old.",
                "navy",
            ),
            (
                "STEP 2  -  PART-B STARTS THE CLOCK",
                "Vehicle Number Triggers Validity",
                "Part-A draft does not start validity. Clock starts only on first Part-B entry.",
                "teal",
            ),
            (
                "STEP 3  -  STRICT 16-HOUR WINDOW",
                "Extend T-8h to T+8h of Expiry",
                "Update Part-B within 8 hrs before or 8 hrs after midnight IST expiry.",
                "amber",
            ),
            (
                "STEP 4  -  360-DAY EXTENSION CEILING",
                "Hard Cap: 360 Days Total Life",
                "Cumulative extensions cannot cross 360 days from original generation.",
                "navy",
            ),
        ],
    )


def draw_sec129_defence_card() -> None:
    """1080x1350 portrait comparison: Circular 64/38/2018-GST vs Section 129."""
    render_portrait_flow(
        filename="eway-bill-sec129-defence.png",
        eyebrow="HIGHWAY DETENTION  |  PENALTY SPLIT",
        title="₹1,000 Minor Error vs 200% Sec 129",
        steps=[
            (
                "MINOR CLERICAL ERROR (CIRCULAR 64/38)",
                "₹500 CGST + ₹500 SGST = ₹1,000",
                "1-2 digit vehicle/invoice typo, 4-digit HSN, or minor PIN error (no evasion).",
                "teal",
            ),
            (
                "SUBSTANTIVE LAPSE (SECTION 129)",
                "200% Tax Penalty + Detention",
                "Missed >8h extension window, no Part-B on relief puller, or false ODC flag.",
                "amber",
            ),
            (
                "SUPREME COURT PRECEDENT (2022)",
                "Satyam Shivam Papers: Mens Rea",
                "Technical expiry from road blockade with zero evasion intent quashed (₹59k cost).",
                "navy",
            ),
            (
                "PLANT DISPATCH PREVENTION",
                "T-8h Alerts + Rule 93 Screen",
                "Verify ODC dimensions before Part-A and automate T-8h extension reminders.",
                "teal",
            ),
        ],
    )


if __name__ == "__main__":
    draw_validity_formula_card()
    draw_extension_flow_card()
    draw_sec129_defence_card()
