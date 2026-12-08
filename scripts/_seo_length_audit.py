from pathlib import Path
import re

text = Path("src/lib/blog-data.ts").read_text(encoding="utf-8")
titles = re.findall(r'seoTitle:\s*"([^"]+)"', text)
descs = re.findall(r'seoDescription:\s*"([^"]+)"', text)
print("seoTitle >60:", sum(1 for t in titles if len(t) > 60))
for t in sorted(titles, key=len, reverse=True)[:20]:
    if len(t) > 60:
        print(f"  {len(t)} | {t}")
print("seoDescription >160:", sum(1 for d in descs if len(d) > 160))
for d in sorted(descs, key=len, reverse=True)[:15]:
    if len(d) > 160:
        print(f"  {len(d)} | {d}")

# page-seo
ps = Path("src/lib/page-seo.ts").read_text(encoding="utf-8")
pt = re.findall(r'title:\s*"([^"]+)"', ps)
pd = re.findall(r'description:\s*"([^"]+)"', ps)
print("\npage-seo title >60:", sum(1 for t in pt if len(t) > 60))
for t in sorted(pt, key=len, reverse=True):
    if len(t) > 60:
        print(f"  {len(t)} | {t}")
print("page-seo desc >160:", sum(1 for d in pd if len(d) > 160))
for d in sorted(pd, key=len, reverse=True):
    if len(d) > 160:
        print(f"  {len(d)} | {d}")
