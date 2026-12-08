"""Verify global deep-research posts: sections, faqs, exhibit kinds, key match."""
from __future__ import annotations

import re
from collections import Counter
from pathlib import Path

ROOT = Path("src/lib")
posts = (ROOT / "blog-posts-global.ts").read_text(encoding="utf-8")


def export_body(name: str, text: str) -> str | None:
    m = re.search(
        rf"export const {name}:[^=]*= \[([\s\S]*?)\];\s*\n(?:export const|$)",
        text,
    )
    return m.group(1) if m else None


print("=== SECTIONS / FAQS ===")
for name in re.findall(r"export const (\w+Sections)", posts):
    body = export_body(name, posts)
    if not body:
        print(name, "NOT FOUND")
        continue
    tops = len(re.findall(r"^\s{2}\{\s*$", body, re.M))
    faqs_name = name.replace("Sections", "Faqs")
    fbody = export_body(faqs_name, posts)
    faqs = len(re.findall(r"question:", fbody or ""))
    exhibit_refs = len(re.findall(r"exhibits:", body))
    print(f"{name}: {tops} sections, {faqs} faqs, {exhibit_refs} exhibit bindings")

print("\n=== EXHIBIT FILES ===")
for p in sorted(ROOT.glob("blog-exhibits-global-*.ts")):
    t = p.read_text(encoding="utf-8")
    kinds = Counter(re.findall(r'kind:\s*"(\w+)"', t))
    keys = re.findall(r'^  "([^"]+)": \[', t, re.M)
    # also heading-const style keys? Wave A uses string keys from Headings object
    keys2 = re.findall(r"^  \[?[A-Za-z0-9_.]+\]?:\s*\[", t, re.M)
    # Wave A: "Heading text": [
    print(f"{p.name}: {sum(kinds.values())} exhibits / {len(keys)} string keys | {dict(kinds)}")

print("\n=== HEADING KEY MATCH (Wave B string headings) ===")
wave_b = [
    ("lclVsFclShippingCbmBreakEvenDestinationFeesGuideSections", "blog-exhibits-global-lcl-fcl.ts"),
    ("ltlAccessorialFeesLiftgateLimitedAccessTonuDetentionGuideSections", "blog-exhibits-global-ltl-accessorial.ts"),
    ("nmfcFreightClassDensityChartLtlReclassificationGuideSections", "blog-exhibits-global-nmfc.ts"),
    ("oceanFreightSurchargesDecodedGriBafCafPssThcGuideSections", "blog-exhibits-global-ocean-surcharges.ts"),
    ("shippingContainerDimensions20ft40ftHc53ftDryVanGuideSections", "blog-exhibits-global-container-dims.ts"),
]
for sec_name, exh_file in wave_b:
    body = export_body(sec_name, posts) or ""
    headings = re.findall(r'heading:\s*"([^"]+)"', body)
    # filter subsection headings that appear after indented more - keep only those with exhibits near them
    exh = (ROOT / exh_file).read_text(encoding="utf-8")
    keys = set(re.findall(r'^  "([^"]+)": \[', exh, re.M))
    missing = [h for h in headings if h not in keys]
    extra = [k for k in keys if k not in headings]
    print(f"{exh_file}: {len(headings)} headings, {len(keys)} keys, missing={missing[:3]}, extra={extra[:3]}")

print("\n=== WAVE A HEADINGS OBJECTS ===")
for p in [
    "blog-exhibits-global-chargeable-weight.ts",
    "blog-exhibits-global-commercial-invoice.ts",
    "blog-exhibits-global-demurrage.ts",
    "blog-exhibits-global-pallet-fit.ts",
    "blog-exhibits-global-incoterms.ts",
]:
    t = (ROOT / p).read_text(encoding="utf-8")
    # count Headings values
    hm = re.search(r"export const \w+Headings[^=]*= \{([\s\S]*?)\} as const", t)
    if not hm:
        print(p, "NO HEADINGS OBJECT")
        continue
    vals = re.findall(r':\s*"([^"]+)"', hm.group(1))
    keys = re.findall(r'^  "([^"]+)": \[', t, re.M)
    missing = [v for v in vals if v not in keys]
    print(f"{p}: {len(vals)} headings, {len(keys)} exhibit keys, missing={len(missing)}")
    if missing:
        print("  ", missing[:5])
