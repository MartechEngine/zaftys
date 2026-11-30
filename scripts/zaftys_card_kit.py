"""Reusable mobile-first infographic card kit for ZAFTYS deep-research blogs.

Design rules:
- Canvas widths are fixed at 1080px:
    * SQUARE   = 1080 x 1080 (1:1) for formulas, single-model stat cards, grid tiles
    * PORTRAIT = 1080 x 1350 (4:5) for vertical flows, decision trees, phase loops
- Minimum body font is 34px on a 1080px canvas (~11px crisp at 328px mobile width).
- Editorial B2B styling: soft tinted canvas, crisp 2px borders, high-contrast hierarchy,
  zero tiny footer paragraphs baked into pixels (keep footnotes in HTML figcaption).
"""
from __future__ import annotations

import importlib.util
from pathlib import Path
from typing import Iterable

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images" / "blog"

_spec = importlib.util.spec_from_file_location(
    "stamp_blog_logo", ROOT / "scripts" / "stamp-blog-logo.py"
)
_mod = importlib.util.module_from_spec(_spec)
assert _spec and _spec.loader
_spec.loader.exec_module(_mod)
stamp_logo = _mod.stamp
LOGO = _mod.LOGO

# Palette
BG_LIGHT = (248, 250, 252, 255)   # #F8FAFC
WHITE = (255, 255, 255, 255)
NAVY = (11, 28, 54, 255)          # #0B1C36
NAVY_SOFT = (22, 45, 82, 255)     # #162D52
TEAL = (13, 148, 136, 255)        # #0D9488
TEAL_BG = (240, 253, 250, 255)    # #F0FDFA
TEAL_BORDER = (153, 246, 228, 255)
AMBER = (217, 119, 6, 255)        # #D97706
AMBER_BG = (255, 251, 235, 255)   # #FFFBEB
AMBER_BORDER = (253, 230, 138, 255)
SLATE = (71, 85, 105, 255)        # #475569
MUTED = (100, 116, 139, 255)      # #64748B
BORDER = (226, 232, 240, 255)     # #E2E8F0
LIGHT_TEXT = (203, 213, 225, 255) # #CBD5E1

FONT_BOLD = Path("C:/Windows/Fonts/segoeuib.ttf")
FONT_SEMI = Path("C:/Windows/Fonts/seguisb.ttf")
FONT_REG = Path("C:/Windows/Fonts/segoeui.ttf")

TONES = {
    "teal": (TEAL, TEAL_BG, TEAL_BORDER),
    "amber": (AMBER, AMBER_BG, AMBER_BORDER),
    "navy": (NAVY, (241, 245, 249, 255), BORDER),
}


def get_font(size: int, weight: str = "bold") -> ImageFont.FreeTypeFont:
    if weight == "regular" and FONT_REG.exists():
        path = FONT_REG
    elif weight == "semibold" and FONT_SEMI.exists():
        path = FONT_SEMI
    else:
        path = FONT_BOLD
    return ImageFont.truetype(str(path), size)


def new_card(size: tuple[int, int] = (1080, 1080), dark: bool = False):
    bg = NAVY if dark else BG_LIGHT
    img = Image.new("RGBA", size, bg)
    return img, ImageDraw.Draw(img)


def text_size(draw: ImageDraw.ImageDraw, text: str, fnt) -> tuple[int, int]:
    box = draw.textbbox((0, 0), text, font=fnt)
    return box[2] - box[0], box[3] - box[1]


def wrap_text(draw: ImageDraw.ImageDraw, text: str, fnt, max_width: int) -> list[str]:
    words = text.split()
    if not words:
        return []
    lines: list[str] = []
    cur = words[0]
    for w in words[1:]:
        trial = f"{cur} {w}"
        if text_size(draw, trial, fnt)[0] <= max_width:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines


def draw_wrapped(
    draw: ImageDraw.ImageDraw,
    text: str,
    x: int,
    y: int,
    max_width: int,
    fnt,
    fill,
    line_gap: int = 10,
    center_in: int | None = None,
) -> int:
    lines = wrap_text(draw, text, fnt, max_width)
    cy = y
    for line in lines:
        lw, lh = text_size(draw, line, fnt)
        lx = x + (center_in - lw) // 2 if center_in is not None else x
        draw.text((lx, cy), line, font=fnt, fill=fill)
        cy += lh + line_gap
    return cy


def draw_pill(
    draw: ImageDraw.ImageDraw,
    text: str,
    x: int,
    y: int,
    bg,
    fg,
    fnt=None,
    pad_x: int = 22,
    pad_y: int = 10,
) -> tuple[int, int]:
    fnt = fnt or get_font(24, "bold")
    tw, th = text_size(draw, text, fnt)
    w = tw + pad_x * 2
    h = th + pad_y * 2
    draw.rounded_rectangle((x, y, x + w, y + h), radius=h // 2, fill=bg)
    draw.text((x + pad_x, y + pad_y - 2), text, font=fnt, fill=fg)
    return w, h


def draw_header(
    draw: ImageDraw.ImageDraw,
    eyebrow: str,
    title: str,
    accent=TEAL,
    dark: bool = False,
    pad: int = 64,
    width: int = 1080,
) -> int:
    # Top accent bar
    draw.rectangle((0, 0, width, 14), fill=accent)
    eyebrow_bg = NAVY_SOFT if dark else WHITE
    eyebrow_fg = TEAL_BORDER if dark else accent
    _, ph = draw_pill(draw, eyebrow.upper(), pad, 52, eyebrow_bg, eyebrow_fg, get_font(24, "bold"))
    title_f = get_font(56, "bold")
    title_fill = WHITE if dark else NAVY
    y_after = draw_wrapped(
        draw, title, pad, 52 + ph + 24, width - pad * 2, title_f, title_fill, line_gap=10
    )
    return y_after + 30


def save_card(img: Image.Image, filename: str) -> Path:
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / filename
    img.save(path, "PNG")
    logo = Image.open(LOGO).convert("RGBA")
    stamp_logo(path, logo, max_width=135)
    return path


def render_model_stat_card(
    *,
    filename: str,
    eyebrow: str,
    title: str,
    hero_value: str,
    hero_unit: str,
    rows: Iterable[tuple[str, str]],
    verdict: str,
    tone: str = "teal",
) -> Path:
    """1080x1080 square card for a single sourcing model / option comparison."""
    accent, soft_bg, soft_border = TONES.get(tone, TONES["teal"])
    img, draw = new_card((1080, 1080), dark=False)
    pad = 60
    y = draw_header(draw, eyebrow, title, accent=accent, dark=False, pad=pad)

    # Hero metric panel
    panel_h = 220
    draw.rounded_rectangle(
        (pad, y, 1080 - pad, y + panel_h),
        radius=28,
        fill=soft_bg,
        outline=soft_border,
        width=3,
    )
    hero_f = get_font(86, "bold")
    unit_f = get_font(34, "semibold")
    _, hh = text_size(draw, hero_value, hero_f)
    draw.text((pad + 36, y + 26), hero_value, font=hero_f, fill=NAVY)
    draw.text((pad + 36, y + 26 + hh + 36), hero_unit, font=unit_f, fill=accent)
    y += panel_h + 32

    # Breakdown rows
    label_f = get_font(34, "regular")
    val_f = get_font(36, "bold")
    row_list = list(rows)
    for idx, (label, val) in enumerate(row_list):
        row_h = 92
        draw.rounded_rectangle(
            (pad, y, 1080 - pad, y + row_h),
            radius=20,
            fill=WHITE,
            outline=BORDER,
            width=2,
        )
        draw.text((pad + 28, y + 24), label, font=label_f, fill=SLATE)
        vw, _ = text_size(draw, val, val_f)
        draw.text((1080 - pad - 28 - vw, y + 22), val, font=val_f, fill=NAVY)
        y += row_h + 18

    # Bottom verdict strip (leave space on bottom-right for ZAFTYS logo stamp)
    y = max(y + 12, 870)
    draw.rounded_rectangle(
        (pad, y, 1080 - pad, y + 124),
        radius=24,
        fill=NAVY,
    )
    draw_wrapped(
        draw,
        verdict,
        pad + 30,
        y + 22,
        1080 - pad * 2 - 190,
        get_font(32, "semibold"),
        WHITE,
        line_gap=8,
    )
    return save_card(img, filename)


def render_portrait_flow(
    *,
    filename: str,
    eyebrow: str,
    title: str,
    steps: list[tuple[str, str, str, str]],
    accent=TEAL,
) -> Path:
    """1080x1350 (4:5) vertical flow card with 4 high-contrast stacked steps."""
    img, draw = new_card((1080, 1350), dark=False)
    pad = 60
    y = draw_header(draw, eyebrow, title, accent=accent, dark=False, pad=pad)
    y += 8

    step_h = 216
    gap = 42
    for idx, (badge, heading, body, tone) in enumerate(steps):
        t_accent, t_bg, t_border = TONES.get(tone, TONES["teal"])
        # Card container
        draw.rounded_rectangle(
            (pad, y, 1080 - pad, y + step_h),
            radius=26,
            fill=WHITE,
            outline=t_border,
            width=3,
        )
        # Left accent bar
        draw.rounded_rectangle(
            (pad, y, pad + 18, y + step_h),
            radius=10,
            fill=t_accent,
        )
        # Badge pill
        draw_pill(draw, badge, pad + 40, y + 24, t_bg, t_accent, get_font(26, "bold"), pad_x=18, pad_y=8)
        # Heading & body
        draw.text((pad + 40, y + 84), heading, font=get_font(40, "bold"), fill=NAVY)
        draw_wrapped(
            draw,
            body,
            pad + 40,
            y + 138,
            1080 - pad * 2 - 70,
            get_font(32, "regular"),
            SLATE,
            line_gap=6,
        )
        # Downward connector arrow
        if idx < len(steps) - 1:
            cx = 540
            ay0 = y + step_h + 6
            ay1 = y + step_h + gap - 10
            draw.line((cx, ay0, cx, ay1), fill=MUTED, width=6)
            draw.polygon([(cx - 14, ay1 - 8), (cx + 14, ay1 - 8), (cx, ay1 + 8)], fill=MUTED)
        y += step_h + gap

    return save_card(img, filename)
