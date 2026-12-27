import fs from "fs";
import path from "path";

const DIST = "dist";

function walkHtml(dir) {
  let out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out = out.concat(walkHtml(p));
    else if (ent.name === "index.html") out.push(p);
  }
  return out;
}

function decodeHtml(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function check(name, html, needles, forbidden = []) {
  const miss = needles.filter((n) => !html.includes(n));
  const bad = forbidden.filter((f) => html.includes(f));
  if (miss.length || bad.length) {
    console.error(
      `FAIL ${name}:` +
        (miss.length ? ` missing=[${miss.join(" | ")}]` : "") +
        (bad.length ? ` forbidden=[${bad.join(" | ")}]` : ""),
    );
    return false;
  }
  console.log(`OK   ${name}`);
  return true;
}

const failures = [];

// 1. Key route spot checks
const spotChecks = [
  check(
    "home",
    fs.readFileSync(path.join(DIST, "index.html"), "utf8"),
    [
      "ZAFTYS | 3PL Freight, AI TMS, 0% TranZfort &amp; NAN-C AI",
      'og:site_name" content="ZAFTYS"',
      'name="robots" content="max-image-preview:large"',
      "application/ld+json",
      "24 Free Logistics Tools",
    ],
    ["LogisticsService", "DeliveryService", "lcp-shell", "8 Free Logistics Tools", "GTA GST calculators"],
  ),
  check(
    "about",
    fs.readFileSync(path.join(DIST, "about/index.html"), "utf8"),
    ["About Us", "Badnera", 'rel="canonical" href="https://zaftys.com/about"'],
    ["lcp-shell", "broker fee", "Nancy AI"],
  ),
  check(
    "corridors-hub",
    fs.readFileSync(path.join(DIST, "logistics/corridors/index.html"), "utf8"),
    ["Corridors", "application/ld+json", 'rel="canonical" href="https://zaftys.com/logistics/corridors"'],
    ["LogisticsService", "DeliveryService", "₹2,999"],
  ),
  check(
    "corridor-leaf",
    fs.readFileSync(path.join(DIST, "logistics/corridors/surat-hazira-nagpur-chandrapur/index.html"), "utf8"),
    ["Hazira", '"@type":"Service"', 'rel="canonical" href="https://zaftys.com/logistics/corridors/surat-hazira-nagpur-chandrapur"'],
    ["DeliveryService"],
  ),
  check(
    "global-cbm-tool",
    fs.readFileSync(path.join(DIST, "free-tools/cbm-dim-weight-calculator/index.html"), "utf8"),
    [
      'og:locale" content="en_US"',
      'rel="canonical" href="https://zaftys.com/free-tools/cbm-dim-weight-calculator"',
      '"priceCurrency":"USD"',
      "https://zaftys.com/free-tools/cbm-dim-weight-calculator",
    ],
    ["https://zaftys.com/tools/cbm-dim-weight-calculator", "Worked Indian Example", "MoRTH/CGST"],
  ),
];
if (!spotChecks.every(Boolean)) failures.push("spot-checks failed");

// 2. Sitemap vs prerendered count parity
const sitemapXml = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
const sitemapRoutes = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname || "/");
const legacyToolsInSitemap = sitemapRoutes.filter((r) => r === "/tools" || r.startsWith("/tools/"));
if (legacyToolsInSitemap.length) {
  failures.push(`Legacy /tools/* routes must not appear in sitemap.xml: ${legacyToolsInSitemap.join(", ")}`);
}
const distFiles = walkHtml(DIST);
const distRoutes = new Set(
  distFiles.map((f) => {
    const rel = path.relative(DIST, path.dirname(f)).replace(/\\/g, "/");
    return rel === "" ? "/" : `/${rel}`;
  }),
);
const missingPrerender = sitemapRoutes.filter((r) => !distRoutes.has(r));
if (missingPrerender.length) {
  failures.push(`Missing prerendered HTML for sitemap routes: ${missingPrerender.join(", ")}`);
} else {
  console.log(`OK   prerender parity (${distFiles.length}/${sitemapRoutes.length} routes)`);
}

// 3. All-page SEO & content regression gate
const globalForbiddenPatterns = [
  { label: "L₹ text corruption", re: /L₹/ },
  { label: "AI meta-speak", re: /as currently published in this site's source/i },
  { label: "Legacy ₹2,999 SaaS price", re: /₹\s?2,?999/ },
  { label: "Legacy 4-12 GB RAM spec", re: /4[-–]12\s*GB\s*RAM/i },
  { label: "Ad spam badge text", re: />ZAFTYS<\/span>/ },
  { label: "ZAFTYS Ecosystem carousel spam", re: /ZAFTYS Ecosystem/ },
  { label: "Unconditional Sponsored sidebar label", re: /aria-label="Sponsored sidebar placements"/ },
];

for (const file of distFiles) {
  const rel = path.relative(DIST, path.dirname(file)).replace(/\\/g, "/");
  const route = rel === "" ? "/" : `/${rel}`;
  const html = fs.readFileSync(file, "utf8");
  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] || "";

  const titleMatch = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = head.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i);
  const canMatch = head.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i);

  const title = titleMatch ? decodeHtml(titleMatch[1].trim()) : "";
  const desc = descMatch ? decodeHtml(descMatch[1]) : "";
  const canonical = canMatch ? canMatch[1] : "";
  const expectedCan = route === "/" ? "https://zaftys.com/" : `https://zaftys.com${route}`;

  if (!title || title.length > 60) failures.push(`${route}: title length ${title.length} ("${title}")`);
  if (route !== "/" && !title.endsWith("| ZAFTYS")) failures.push(`${route}: title missing "| ZAFTYS" ("${title}")`);
  if ((title.match(/\bZAFTYS\b/g) || []).length > 1) failures.push(`${route}: duplicate ZAFTYS in title ("${title}")`);
  if (!desc || desc.length > 155) failures.push(`${route}: description length ${desc.length}`);
  if (canonical !== expectedCan) failures.push(`${route}: canonical "${canonical}" !== "${expectedCan}"`);

  for (const { label, re } of globalForbiddenPatterns) {
    if (re.test(html)) failures.push(`${route}: forbidden ${label}`);
  }
}

// 4. Static asset hygiene
if (!fs.existsSync(path.join(DIST, "ads.txt"))) failures.push("dist/ads.txt missing");
else console.log("OK   dist/ads.txt");

if (fs.existsSync(path.join(DIST, "media", "_tmp"))) failures.push("dist/media/_tmp junk directory exists");
else console.log("OK   no dist/media/_tmp junk");

const mediaDir = path.join(DIST, "media");
if (fs.existsSync(mediaDir)) {
  const bigWebm = fs
    .readdirSync(mediaDir)
    .filter((f) => f.endsWith(".webm"))
    .map((f) => ({ f, kb: Math.round(fs.statSync(path.join(mediaDir, f)).size / 1024) }))
    .filter((x) => x.kb > 420);
  if (bigWebm.length) {
    failures.push(`Oversized WebM loops (>420 KB): ${bigWebm.map((x) => `${x.f} (${x.kb} KB)`).join(", ")}`);
  } else {
    console.log("OK   all dist/media/*.webm <= 420 KB");
  }
}

if (failures.length) {
  console.error(`\nSEO VERIFICATION FAILED (${failures.length} issue(s)):`);
  for (const f of failures.slice(0, 40)) console.error("  -", f);
  process.exit(1);
}

console.log(`\nALL SEO CHECKS PASSED across ${distFiles.length} prerendered routes.`);
process.exit(0);
