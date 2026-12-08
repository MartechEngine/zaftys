import re
from pathlib import Path

text = Path("src/lib/blog-posts-global.ts").read_text(encoding="utf-8")
names = re.findall(r"export const (\w+Sections)", text)
for name in names:
    m = re.search(
        rf"export const {name}\s*[:=][\s\S]*?= \[([\s\S]*?)\];\s*\n(?:export const|$)",
        text,
    )
    if not m:
        print(name, "NOT FOUND")
        continue
    body = m.group(1)
    headings = re.findall(r'"heading":\s*"([^"]+)"', body)
    # only top-level section headings roughly: count objects with heading at indent of 4 spaces after {
    top = re.findall(r'^\s{2}\{\s*\n\s*"heading":\s*"([^"]+)"', body, re.M)
    if not top:
        top = headings
    exhibits = len(re.findall(r'"kind":', body))
    print(f"{name}: ~{len(top)} top headings / {len(headings)} headings, {exhibits} exhibits")
    for h in top[:20]:
        print(" ", h)
