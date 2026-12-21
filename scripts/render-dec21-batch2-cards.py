"""Render 15 mobile-first PNG infographic cards for Batch 2 (5 Dec 21, 2026 ZAFTYS blogs).

Uses scripts/zaftys_card_kit.py (auto-stamps ZAFTYS logo bottom-right, 1080px wide).
Zero em/en dashes; ASCII/spaced hyphens only. Exact number parity with briefs.
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from zaftys_card_kit import (
    AMBER,
    LIGHT_TEXT,
    NAVY_SOFT,
    TEAL,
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
    rows: list[tuple[str, str] | tuple[str, str, str]],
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
    # BLOG 6: Excel, Tally & Paper Registers vs Free AI TMS
    # ------------------------------------------------------------------
    render_dark_formula(
        filename="excel-tms-tipping-point.png",
        eyebrow="TIPPING POINT  |  50 TRIPS / MO*",
        title="550 Rows = Excel Breaks",
        equation="50 Trips x 11 Records = 550 Rows / Mo",
        rows=[
            ("Yearly operational rows", "6,600 rows / yr", "amber"),
            ("Loose PDFs & POD photos", "300 files / mo", "amber"),
            ("Single-entry TMS + AI", "12.5 hrs (-70%)", "teal"),
        ],
        verdict="Keep Tally for CA. Move daily trips at 50/mo.",
        accent=AMBER,
    )
    render_model_stat_card(
        filename="excel-tms-savings-card.png",
        eyebrow="ANNUAL TIME & COST  |  ILLUSTRATIVE*",
        title="Manual vs. $0 Solo TMS",
        hero_value="Rs 52,500",
        hero_unit="Clerk hours saved / year (350 hrs @ Rs 150/hr)",
        rows=[
            ("Manual Excel re-typing", "41.7 hrs / mo"),
            ("Single-entry + NAN-C AI", "12.5 hrs / mo"),
            ("Legacy per-truck SaaS*", "Rs 96,000 / yr"),
            ("ZAFTYS Solo + local AI", "$0 / yr"),
        ],
        verdict="Runs locally on 4-32 GB RAM. $0 API token burn.",
        tone="teal",
    )
    render_portrait_flow(
        filename="excel-tms-migration-flow.png",
        eyebrow="RUNBOOK  |  48-HOUR MIGRATION",
        title="Weekend Go-Live Plan",
        steps=[
            ("FRI 6 PM", "Freeze Excel Backup", "Lock read-only cutoff copy in 2 locations.", "navy"),
            ("SAT AM", "Clean 2 Master Lists", "Dedupe Party GSTIN & Owner PAN / IFSC.", "teal"),
            ("SAT PM", "Open Balances Only", "Active trips + unpaid AR/AP. Skip old history.", "amber"),
            ("MON LIVE", "Test & Monthly Tally", "Print LR, run NAN-C OCR, sync monthly to CA.", "teal"),
        ],
        accent=TEAL,
    )

    # ------------------------------------------------------------------
    # BLOG 7: Freight Broker vs Forwarder vs 3PL vs NVOCC vs CHA
    # ------------------------------------------------------------------
    render_dark_formula(
        filename="roles-markup-chain.png",
        eyebrow="DOUBLE-BROKERING  |  3 LAYERS*",
        title="+20.2% Compound Markup",
        equation="Rs 50k x 1.08 x 1.06 x 1.05 = Rs 60,102",
        rows=[
            ("Layer 1: 3PL / acct (8%)", "+ Rs 4,000", "amber"),
            ("Layer 2: Sub-broker (6%)", "+ Rs 3,240", "amber"),
            ("Layer 3: Mandi dalal (5%)", "+ Rs 2,862", "amber"),
        ],
        verdict="20 trips/mo = Rs 24.24L/yr lost to opacity.",
        accent=AMBER,
    )
    render_model_stat_card(
        filename="roles-bond-comparison.png",
        eyebrow="US FEDERAL SURETY BONDS  |  USD",
        title="Statutory Bond Floors",
        hero_value="$150,000",
        hero_unit="Foreign NVOCC bond (double US-based floor)",
        rows=[
            ("FMC Ocean Forwarder (OFF)", "$50,000"),
            ("FMCSA Surface Broker", "$75,000"),
            ("FMC US-Based NVOCC", "$75,000"),
            ("FMC Foreign NVOCC", "$150,000"),
        ],
        verdict="Pure Indian broker / CHA = Rs 0 cargo custody.",
        tone="navy",
    )
    render_portrait_flow(
        filename="roles-60sec-audit-flow.png",
        eyebrow="TRANSPARENCY  |  60-SEC CHECK",
        title="Read Any Vendor Quote",
        steps=[
            ("STEP 01", "Separate Quote Lines", "Split freight, THC, DO, CHA & TR-6 duty.", "navy"),
            ("STEP 02", "Verify Exact Licence", "Form 1 / MTO / CBLR / FMCSA / FMC registry.", "teal"),
            ("STEP 03", "Follow the Signature", "Who signs LR, HBL, MTD or MBL owns custody.", "amber"),
            ("STEP 04", "Tag OWN vs NETWORK", "Require explicit carrier & RC tag every trip.", "teal"),
        ],
        accent=TEAL,
    )

    # ------------------------------------------------------------------
    # BLOG 8: DCSA 3.0, IATA ONE Record & BYOC Tracking
    # ------------------------------------------------------------------
    render_dark_formula(
        filename="dcsa-iso6346-formula.png",
        eyebrow="ZERO-TYPO API GATE  |  ISO 6346",
        title="Mod-11 Container Check",
        equation="Sum(char x 2^i) = 5,586 -> 5,586 mod 11 = 9",
        rows=[
            ("Test container ID", "ZFTU 123456-9", "teal"),
            ("Letters (skip 11,22,33)", "Z=38 F=16 T=31 U=32", "teal"),
            ("Remainder 10 rule", "Maps check digit to 0", "amber"),
        ],
        verdict="Stops bad API calls before hitting carrier hooks.",
        accent=TEAL,
    )
    render_model_stat_card(
        filename="dcsa-byoc-tco-card.png",
        eyebrow="3-YEAR TCO  |  250 BOXES / MO*",
        title="Legacy EDI vs. BYOC TMS",
        hero_value="$6,444",
        hero_unit="ZAFTYS $179/mo Team (-88.5% vs $56k EDI)",
        rows=[
            ("Custom 5-carrier EDI*", "$56,000"),
            ("Aggregator ($2.50/box)*", "$22,500"),
            ("ZAFTYS Team (5 seats)", "$6,444"),
            ("1 box (2d) demurrage*", "$300 saved"),
        ],
        verdict="Catching 1 delayed box pays the whole month.",
        tone="teal",
    )
    render_portrait_flow(
        filename="dcsa-byoc-rollout-flow.png",
        eyebrow="ARCHITECTURE  |  BYOC ROLLOUT",
        title="4-Step API Migration",
        steps=[
            ("SCOPE", "Rank Top 5 Carriers", "80% of volume rides 3-5 ocean/air lines.", "navy"),
            ("VALIDATE", "ISO 6346 + Mod-7", "Enforce check digits + UN/LOCODE locally.", "teal"),
            ("CONNECT", "BYOC OAuth2 Keys", "Own carrier creds. Push webhooks, no polling.", "teal"),
            ("EXECUTE", "Trigger BoE & Trucks", "ARRI->ICEGATE BoE; GTOT->3PL / TranZfort.", "amber"),
        ],
        accent=TEAL,
    )

    # ------------------------------------------------------------------
    # BLOG 9: 3D Container Loading & Stuffing Plan Guide
    # ------------------------------------------------------------------
    render_dark_formula(
        filename="stuffing-cog-formula.png",
        eyebrow="CTU CODE BALANCE  |  40HC 12.0 m",
        title="Longitudinal CoG Check",
        equation="(12k x 3.0 + 6k x 9.0) / 18k = 5.0 m",
        rows=[
            ("Safe mid-box zone (+-5%)", "5.4 m to 6.6 m", "teal"),
            ("Nose-heavy load result", "5.0 m (FAIL - 8.3%)", "amber"),
            ("SOLAS VGM (Method 2)", "22,500 kg w/ tare", "teal"),
        ],
        verdict="Shift heavy crates rearward. Check axle limits.",
        accent=AMBER,
    )
    render_model_stat_card(
        filename="stuffing-pinwheel-card.png",
        eyebrow="60x40x40 CM IN 40HC  |  $4,000*",
        title="Pinwheel +60 Cartons",
        hero_value="660 boxes",
        hero_unit="83.4% fill vs 600 straight (75.8% fill)",
        rows=[
            ("Rotated B (540 boxes)", "$7.41 / carton"),
            ("Straight A (600 boxes)", "$6.67 / carton"),
            ("Mixed pinwheel (660)", "$6.06 / carton"),
            ("5 boxes/mo annual save*", "$24,000 / yr"),
        ],
        verdict="Naive 791 CBM math never fits on a real dock.",
        tone="teal",
    )
    render_portrait_flow(
        filename="stuffing-preseal-flow.png",
        eyebrow="SOP  |  ZERO-CLAIM STUFFING",
        title="4-Stage Gate Proof",
        steps=[
            ("STAGE 01", "Inspect Empty Box", "Daylight gasket test, dry floor, zero odour.", "navy"),
            ("STAGE 02", "ISPM-15 + Dunnage", "HT stamps + spread heavy point-loads low.", "teal"),
            ("STAGE 03", "Brace + Desiccants", "Airbags, rear door net, moisture packs clear.", "amber"),
            ("STAGE 04", "VGM + Bolt Seal", "4 photos, ISO 6346 check, file pre-cutoff.", "teal"),
        ],
        accent=TEAL,
    )

    # ------------------------------------------------------------------
    # BLOG 10: Return Load Corridors India (Khali Gaadi Backhaul)
    # ------------------------------------------------------------------
    render_dark_formula(
        filename="backhaul-wait-trap.png",
        eyebrow="IDLE CASH BURN  |  49T TRAILER*",
        title="3-Day Wait Trap",
        equation="+Rs 6,000 - (3 x Rs 4,667) = -Rs 8,000",
        rows=[
            ("Standing burn / idle day", "Rs 4,667 / day", "amber"),
            ("1,000 km walk-away floor", "Rs 8,500 min", "teal"),
            ("Headhaul if returning empty", "Rs 1,12,300 min", "amber"),
        ],
        verdict="Illustrative Rs 90/L diesel. Pre-book before unload.",
        accent=AMBER,
    )
    render_model_stat_card(
        filename="backhaul-annual-swing.png",
        eyebrow="ANNUAL PROFIT / TRAILER  |  48 RT/YR*",
        title="0% App vs. Mandi Wait",
        hero_value="Rs 5.86L",
        hero_unit="Pre-booked 0% return (+Rs 12,200 / round-trip)",
        rows=[
            ("Round-trip rev (85k + 48k)", "Rs 1,33,000"),
            ("0 wait + 0% TranZfort", "+ Rs 12,200 / RT"),
            ("2d wait + Rs 2.5k dalali", "+ Rs 367 / RT"),
            ("Annual swing (1 trailer)", "Rs 5,67,984 / yr"),
        ],
        verdict="2-day wait + broker fee erases 97% of profit.",
        tone="teal",
    )
    render_portrait_flow(
        filename="backhaul-prebook-flow.png",
        eyebrow="TIMING  |  48 HRS BEFORE UNLOAD",
        title="Zero-Wait Return Flow",
        steps=[
            ("T-48 HRS", "Filter 2-30d Posts", "Check unloading city on TranZfort (0% cut).", "navy"),
            ("T-24 HRS", "Direct In-App Chat", "Lock rate, 80% UTR advance & free hours.", "teal"),
            ("AT DOCK", "Verify & Sweep Bed", "Check GSTIN, zero token fee, tarp ready.", "amber"),
            ("GATE-OUT", "EWB Part B + POD", "Confirm UTR SMS + Part B before exit.", "teal"),
        ],
        accent=TEAL,
    )


if __name__ == "__main__":
    render_all()
    print("Rendered 15 logo-stamped Batch 2 blog infographic cards.")
