"""Render 15 mobile-first PNG infographic cards for the 5 Dec 21, 2026 ZAFTYS deep-research blogs.

Uses scripts/zaftys_card_kit.py (auto-stamps ZAFTYS logo bottom-right, 1080px wide).
Zero em/en dashes; ASCII/spaced hyphens only. Exact number parity with briefs.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from zaftys_card_kit import (
    AMBER,
    BORDER,
    LIGHT_TEXT,
    NAVY,
    NAVY_SOFT,
    SLATE,
    TEAL,
    TEAL_BORDER,
    WHITE,
    draw_header,
    draw_wrapped,
    get_font,
    new_card,
    render_model_stat_card,
    render_portrait_flow,
    save_card,
)


def render_dark_formula(
    *,
    filename: str,
    eyebrow: str,
    title: str,
    equation: str,
    rows: list[tuple[str, str, str]],
    verdict: str,
    accent=TEAL,
) -> Path:
    img, draw = new_card((1080, 1080), dark=True)
    pad = 60
    y = draw_header(draw, eyebrow, title, accent=accent, dark=True, pad=pad)

    eq_h = 164
    draw.rounded_rectangle(
        (pad, y, 1080 - pad, y + eq_h),
        radius=26,
        fill=NAVY_SOFT,
        outline=accent,
        width=3,
    )
    draw_wrapped(
        draw,
        equation,
        pad + 30,
        y + 38,
        1080 - pad * 2 - 60,
        get_font(42, "bold"),
        WHITE,
        line_gap=10,
        center_in=1080 - pad * 2 - 60,
    )
    y += eq_h + 34

    for row in rows:
        head, val = row[0], row[1]
        tone = row[2] if len(row) > 2 else ("amber" if accent == AMBER else "teal")
        row_accent = AMBER if tone == "amber" else TEAL
        row_h = 112
        draw.rounded_rectangle(
            (pad, y, 1080 - pad, y + row_h),
            radius=20,
            fill=NAVY_SOFT,
            outline=(51, 65, 85, 255),
            width=2,
        )
        draw.rounded_rectangle((pad, y, pad + 14, y + row_h), radius=8, fill=row_accent)
        draw.text((pad + 34, y + 32), head, font=get_font(34, "regular"), fill=LIGHT_TEXT)
        val_f = get_font(38, "bold")
        vw = draw.textbbox((0, 0), val, font=val_f)[2]
        draw.text((1080 - pad - 30 - vw, y + 30), val, font=val_f, fill=WHITE)
        y += row_h + 20

    y = max(y + 10, 875)
    draw.rounded_rectangle((pad, y, 1080 - pad, y + 120), radius=24, fill=TEAL if accent == TEAL else AMBER)
    draw_wrapped(
        draw,
        verdict,
        pad + 30,
        y + 22,
        1080 - pad * 2 - 190,
        get_font(32, "bold"),
        WHITE,
        line_gap=6,
    )
    return save_card(img, filename)


def render_all() -> None:
    # ------------------------------------------------------------------
    # BLOG 1: WhatsApp Truck Load Groups vs Structured Load Apps
    # ------------------------------------------------------------------
    render_dark_formula(
        filename="wa-groups-noise-formula.png",
        eyebrow="FORMULA  |  GROUP NOISE MULTIPLIER",
        title="1 Load = 30 Messages",
        equation="1 Load x 10 Groups x 3 Forwards = 30 Posts",
        rows=[
            ("40 real daily loads", "~1,200 unread msgs", "amber"),
            ("Morning desk audit*", "92 of 100 min wasted", "amber"),
            ("Direct 0% load app", "14 min / day total", "teal"),
        ],
        verdict="Illustrative workshop. Stop re-typing into 12 groups.",
        accent=AMBER,
    )
    render_model_stat_card(
        filename="wa-groups-rate-leak-card.png",
        eyebrow="RATE CLIPPING  |  ILLUSTRATIVE*",
        title="Double-Forward Leak",
        hero_value="Rs 5,500",
        hero_unit="Lost per trip (10.2% of Rs 54,000 budget)",
        rows=[
            ("Party freight budget", "Rs 54,000"),
            ("Forwarder #1 & #2 cuts", "- Rs 3,500"),
            ("Diesel-slip / delay friction", "- Rs 2,000"),
            ("Reaches driver on WhatsApp", "Rs 48,500"),
        ],
        verdict="20 trips/mo = Rs 1.10L/mo leaked to zero-value forwards.",
        tone="amber",
    )
    render_portrait_flow(
        filename="wa-groups-safe-booking-flow.png",
        eyebrow="SOP  |  DIRECT BOOKING",
        title="4-Step Zero-Scam Flow",
        steps=[
            ("STEP 01", "Post Once on 0% App", "Exact city, body, MT & 2-30 day auto-expiry.", "teal"),
            ("STEP 02", "1-to-1 Chat Card", "Negotiate privately with zero public rate leak.", "teal"),
            ("STEP 03", "VAHAN + SARATHI Gate", "Verify RC, DL & live photo beside number plate.", "amber"),
            ("STEP 04", "UTR & Trip Timeline", "Pay only after loading. Pin LR & stamped POD.", "navy"),
        ],
        accent=TEAL,
    )

    # ------------------------------------------------------------------
    # BLOG 2: Indian Transport Document Pack
    # ------------------------------------------------------------------
    render_model_stat_card(
        filename="doc-pack-paper-vs-pdf.png",
        eyebrow="STATIONERY MATH  |  100 TRIPS/MO*",
        title="Paper vs. PDF Pack",
        hero_value="Rs 8,900",
        hero_unit="Saved per month (Rs 1.07L / year)",
        rows=[
            ("Carbon LR + prints + post", "Rs 95 / trip"),
            ("Digital PDF + ePOD photo", "Rs 6 / trip"),
            ("100-trip monthly savings", "Rs 8,900 / mo"),
            ("Mandatory GST retention", "72 months"),
        ],
        verdict="Illustrative costs. Browser-local PDFs cost Rs 0.",
        tone="teal",
    )
    render_dark_formula(
        filename="doc-pack-12day-pod-drag.png",
        eyebrow="WORKING CAPITAL  |  COURIER POD*",
        title="12-Day Postal POD Trap",
        equation="Rs 50L x (12 / 30 days) = Rs 20L Locked",
        rows=[
            ("Monthly billing (100 trips)", "Rs 50,00,000"),
            ("OD interest @ 12% p.a.", "Rs 20,000 / mo"),
            ("Annualized interest drag", "Rs 2,40,000 / yr"),
        ],
        verdict="Same-day photo ePOD cuts 12-14 days off cash collection.",
        accent=AMBER,
    )
    render_portrait_flow(
        filename="doc-pack-6paper-flow.png",
        eyebrow="SPINE  |  MASTER TRIP ID",
        title="6 Linked Trip Papers",
        steps=[
            ("PRE-GATE", "01 Loading Slip", "Locks body class, slot & reporting instructions.", "navy"),
            ("GATE-OUT", "02 LR / Bilty + EWB", "Legal custody & GST Rule 54(3) consignment note.", "teal"),
            ("OWNER PAY", "03 THC + 04 Advance", "Private hire contract + Sec 393 TDS decl + UTR.", "amber"),
            ("CLOSE-OUT", "05 Bill + 06 POD Sheet", "Party GST invoice + stamped POD balance release.", "teal"),
        ],
        accent=TEAL,
    )

    # ------------------------------------------------------------------
    # BLOG 3: Bill of Lading vs Sea Waybill vs Telex vs HAWB/MAWB
    # ------------------------------------------------------------------
    render_model_stat_card(
        filename="bl-delay-cost-card.png",
        eyebrow="DEMURRAGE MATH  |  40HC, 5 FREE DAYS*",
        title="6-Day Paper OB/L Hit",
        hero_value="$1,184",
        hero_unit="Total delay cost per container",
        rows=[
            ("Courier + 6d demurrage", "$1,085"),
            ("Trade finance drag (10%)", "$99"),
            ("Telex Release fee", "$50"),
            ("Sea Waybill (SWB)", "$0"),
        ],
        verdict="Illustrative tariff. Never mail OB/L unless LC requires.",
        tone="amber",
    )
    render_dark_formula(
        filename="bl-air-montreal-cap.png",
        eyebrow="ICAO 2024 REVIEW  |  EFF. 28 DEC 2024",
        title="Air Liability Cap",
        equation="500 kg x 26 SDR/kg = 13,000 SDR",
        rows=[
            ("Value at $1.35/SDR*", "$17,550 cap"),
            ("Invoice value (500 kg)", "$40,000"),
            ("Uncovered gap (no ins.)", "$22,450 lost"),
        ],
        verdict="Buy all-risk air cargo insurance. Verify live IMF SDR.",
        accent=AMBER,
    )
    render_portrait_flow(
        filename="bl-release-decision-flow.png",
        eyebrow="EXIM DECISION  |  OCEAN RELEASE",
        title="Pick the Right Release",
        steps=[
            ("LC / NEW BUYER", "Original B/L (3/3)", "Title control & UCP 600 bank presentation.", "navy"),
            ("PAID / TRUSTED", "Sea Waybill (SWB)", "No paper mail. Same-day release to named party.", "teal"),
            ("PAID LATE", "Telex Release", "Surrender all 3/3 OB/Ls at origin after funds clear.", "amber"),
            ("CROSS-TRADE", "Switch B/L", "Cancel 1st full set before issuing 2nd set.", "navy"),
        ],
        accent=TEAL,
    )

    # ------------------------------------------------------------------
    # BLOG 4: Import Landed Cost Calculator (India BCD, SWS, IGST)
    # ------------------------------------------------------------------
    render_dark_formula(
        filename="landed-cost-duty-cascade.png",
        eyebrow="CASCADING TAX  |  INDIA IMPORTS",
        title="30.98% - Not 29%",
        equation="(1 + 0.10 + 0.01) x 1.18 - 1 = 30.98%",
        rows=[
            ("BCD (10% of AV)", "Rs 2,72,000"),
            ("SWS (10% of BCD)", "Rs 27,200"),
            ("IGST (18% of AV+BCD+SWS)", "Rs 5,43,456"),
        ],
        verdict="Worked Rs 27.20L AV example. IGST is normally ITC.",
        accent=AMBER,
    )
    render_model_stat_card(
        filename="landed-cost-unit-result.png",
        eyebrow="20FT FCL WORKSHOP  |  1,000 UNITS*",
        title="P&L vs. Cash Out / Unit",
        hero_value="Rs 3,101",
        hero_unit="True Ind AS 2 inventory cost (+21.6% vs FOB)",
        rows=[
            ("FOB supplier price", "Rs 2,550.00"),
            ("Freight + ins + BCD + SWS", "+ Rs 469.20"),
            ("THC + CFS + CHA + road", "+ Rs 82.00"),
            ("Day-1 cash (incl. IGST)", "Rs 3,644.66"),
        ],
        verdict="Separate ITC IGST from P&L unit pricing. No 1% landing.",
        tone="teal",
    )
    render_portrait_flow(
        filename="landed-cost-cvr-flow.png",
        eyebrow="CVR 2007  |  RULE 10(2)",
        title="4-Step Customs Value",
        steps=[
            ("STEP 01", "FOB + Rule 10(1)", "Start at transaction value + eligible additions.", "navy"),
            ("STEP 02", "Freight (20% Air Cap)", "Actual ocean; air capped at 20% FOB for AV.", "teal"),
            ("STEP 03", "Insurance + Zero 1%", "Actual or 1.125% FOB. No notional 1% since 2017.", "teal"),
            ("STEP 04", "CBIC Fortnightly FX", "Multiply by official CBIC rate, not spot bank FX.", "amber"),
        ],
        accent=TEAL,
    )

    # ------------------------------------------------------------------
    # BLOG 5: How to Start a Transport Brokerage Business in India
    # ------------------------------------------------------------------
    render_dark_formula(
        filename="brokerage-float-formula.png",
        eyebrow="WORKING CAPITAL  |  50 TRIPS/MO*",
        title="45-Day Credit Float",
        equation="Rs 37.50L Rec. - Rs 1.53L Pay. = Rs 35.97L",
        rows=[
            ("Party credit (Net 45d)", "Rs 37,50,000"),
            ("Owner credit (2.0d avg)", "- Rs 1,53,333"),
            ("OD interest @ 12% p.a.", "Rs 35,967 / mo"),
        ],
        verdict="Cutting party credit 45 -> 15d frees Rs 25.00L cash.",
        accent=AMBER,
    )
    render_model_stat_card(
        filename="brokerage-hybrid-card.png",
        eyebrow="LAUNCH MODEL  |  50 TRIPS/MO*",
        title="50/50 Hybrid Launch",
        hero_value="Rs 17.98L",
        hero_unit="Working capital needed (-50% vs Principal)",
        rows=[
            ("100% Principal GTA float", "Rs 35.97L"),
            ("50/50 Hybrid float", "Rs 17.98L"),
            ("100% Commission float", "~Rs 1.50L"),
            ("Hybrid surplus (pre-draw)", "Rs 69,517 / mo"),
        ],
        verdict="Illustrative FY 2026-27 math. Start lean on cash.",
        tone="teal",
    )
    render_portrait_flow(
        filename="brokerage-launch-flow.png",
        eyebrow="ROADMAP  |  ZERO TO 50 TRIPS",
        title="4-Phase Launch Plan",
        steps=[
            ("LEGAL", "Entity + Form 1 + GST", "Pick Agent vs GTA. File Udyam & Sec 393 TDS SOP.", "navy"),
            ("DESK PACK", "6 Papers + $0 TMS", "One Trip ID spine. Dual-ledger & free LR PDF.", "teal"),
            ("FIRST 3", "Anchor Mid-Size Plants", "1-2 home corridors + 15-20 direct owners.", "teal"),
            ("SCALE", "0% Overflow + POD Gate", "Source return loads on TranZfort. Cut DSO to 15d.", "amber"),
        ],
        accent=TEAL,
    )


if __name__ == "__main__":
    render_all()
    print("Rendered 15 logo-stamped mobile-first blog infographic cards.")
