from pathlib import Path
import re

ROOT = Path("src/lib")
bd = (ROOT / "blog-data.ts").read_text(encoding="utf-8")

# Collect Wave A heading values
heading_values: set[str] = set()
for p in ROOT.glob("blog-exhibits-global-*.ts"):
    t = p.read_text(encoding="utf-8")
    hm = re.search(r"export const \w+Headings[^=]*= \{([\s\S]*?)\} as const", t)
    if hm:
        heading_values.update(re.findall(r':\s*"([^"]+)"', hm.group(1)))
    heading_values.update(re.findall(r'^  "([^"]+)": \[', t, re.M))

# Also section string headings from Wave B in posts file
posts = (ROOT / "blog-posts-global.ts").read_text(encoding="utf-8")
heading_values.update(re.findall(r'heading:\s*"([^"]+)"', posts))

# Parse global posts midCtas
for m in re.finditer(
    r'slug: "(chargeable-weight[^"]*|commercial-invoice[^"]*|demurrage[^"]*|eur-epal[^"]*|incoterms[^"]*|lcl-vs-fcl[^"]*|ltl-accessorial[^"]*|nmfc[^"]*|ocean-freight[^"]*|shipping-container[^"]*)"([\s\S]*?)(?=\n  \{\n    slug:|\n\];)',
    bd,
):
    slug, block = m.group(1), m.group(2)
    after = re.findall(r'afterHeading: "([^"]+)"', block)
    rm = re.search(r"readMinutes: (\d+)", block)
    ok = all(a in heading_values for a in after)
    bad = [a for a in after if a not in heading_values]
    print(f"{slug[:40]}… read={rm.group(1) if rm else '?'} midCtas={len(after)} match={ok}")
    for b in bad:
        print(f"  MISMATCH: {b}")
