/**
 * Generate public/sitemap.xml from known marketing routes + blog posts + reports.
 * Usage: node scripts/generate-sitemap.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outPath = path.join(root, "public", "sitemap.xml");

const BASE = "https://zaftys.com";
const today = new Date().toISOString().slice(0, 10);

/** Parse publishedAt from blog-data.ts without importing TS */
function blogPostUrlsFromFile(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const posts = [];
  const starts = [...src.matchAll(/slug:\s*"([^"]+)",\s*\r?\n\s*title:/g)];
  for (let i = 0; i < starts.length; i++) {
    const slug = starts[i][1];
    const from = starts[i].index;
    const to = i + 1 < starts.length ? starts[i + 1].index : src.length;
    const block = src.slice(from, to);
    const published = block.match(/publishedAt:\s*"([^"]+)"/);
    const updated = block.match(/updatedAt:\s*"([^"]+)"/);
    if (published) posts.push({ slug, lastmod: updated?.[1] ?? published[1] });
  }
  return posts;
}

function blogPostUrls() {
  const lib = path.join(root, "src", "lib");
  const files = [path.join(lib, "blog-data.ts")].filter((f) => fs.existsSync(f));
  const bySlug = new Map();
  for (const file of files) {
    for (const post of blogPostUrlsFromFile(file)) {
      bySlug.set(post.slug, post);
    }
  }
  return [...bySlug.values()];
}

function reportUrlsFromFile(filePath) {
  const src = fs.readFileSync(filePath, "utf8");
  const reports = [];
  for (const block of src.split(/report\(\{/).slice(1)) {
    const slug = block.match(/slug:\s*"([^"]+)"/);
    const published = block.match(/publishedAt:\s*"([^"]+)"/);
    const updated = block.match(/updatedAt:\s*"([^"]+)"/);
    if (slug && published) {
      reports.push({ slug: slug[1], lastmod: updated?.[1] ?? published[1] });
    }
  }
  return reports;
}

function reportUrls() {
  const lib = path.join(root, "src", "lib");
  const files = [path.join(lib, "market-reports-data.ts")].filter((f) => fs.existsSync(f));
  const bySlug = new Map();
  for (const file of files) {
    for (const report of reportUrlsFromFile(file)) {
      bySlug.set(report.slug, report);
    }
  }
  return [...bySlug.values()];
}

function industrySlugsFromData() {
  const src = fs.readFileSync(path.join(root, "src", "lib", "industries-data.ts"), "utf8");
  const part = src.split("INDUSTRY_SLUG_ALIASES")[0];
  return [...part.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

/** Leaf corridors only — from `export const corridors`, not hub matrix teasers. */
function corridorSlugsFromData() {
  const src = fs.readFileSync(path.join(root, "src", "lib", "corridors-data.ts"), "utf8");
  const start = src.indexOf("export const corridors:");
  const end = src.indexOf("export const corridorBySlug");
  const part = start >= 0 && end > start ? src.slice(start, end) : src;
  return [...new Set([...part.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]))];
}

function useCaseSlugsFromData() {
  const file = path.join(root, "src", "lib", "use-cases-data.ts");
  if (!fs.existsSync(file)) return [];
  const src = fs.readFileSync(file, "utf8");
  const start = src.indexOf("export const useCaseList");
  const part = start >= 0 ? src.slice(start) : src;
  return [...new Set([...part.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]))];
}

const industrySlugs = industrySlugsFromData();
const corridorSlugs = corridorSlugsFromData();
const useCaseSlugs = useCaseSlugsFromData();

const staticUrls = [
  { path: "/", priority: "1.0", changefreq: "weekly", lastmod: today },
  { path: "/logistics", priority: "0.9", changefreq: "weekly", lastmod: today },
  { path: "/logistics/3pl-transportation", priority: "0.85", changefreq: "monthly", lastmod: today },
  { path: "/logistics/contract-logistics", priority: "0.85", changefreq: "monthly", lastmod: today },
  { path: "/logistics/dedicated-fleet", priority: "0.85", changefreq: "monthly", lastmod: today },
  { path: "/logistics/industrial-freight", priority: "0.85", changefreq: "monthly", lastmod: today },
  { path: "/logistics/container-transportation", priority: "0.85", changefreq: "monthly", lastmod: today },
  { path: "/logistics/corridors", priority: "0.9", changefreq: "weekly", lastmod: today },
  ...corridorSlugs.map((slug) => ({
    path: `/logistics/corridors/${slug}`,
    priority: "0.85",
    changefreq: "monthly",
    lastmod: today,
  })),
  { path: "/network", priority: "0.9", changefreq: "weekly", lastmod: today },
  { path: "/network/tranzfort", priority: "0.9", changefreq: "weekly", lastmod: today },
  { path: "/network/transporter-network", priority: "0.8", changefreq: "monthly", lastmod: today },
  { path: "/network/truck-capacity", priority: "0.8", changefreq: "monthly", lastmod: today },
  { path: "/zaftys-tms", priority: "0.9", changefreq: "weekly", lastmod: today },
  { path: "/zaftys-tms/fleet-management", priority: "0.8", changefreq: "monthly", lastmod: today },
  { path: "/zaftys-tms/tracking", priority: "0.8", changefreq: "monthly", lastmod: today },
  { path: "/zaftys-tms/apis", priority: "0.8", changefreq: "monthly", lastmod: today },
  { path: "/documents", priority: "0.9", changefreq: "weekly", lastmod: today },
  { path: "/nan-c", priority: "0.9", changefreq: "weekly", lastmod: today },
  { path: "/pricing", priority: "0.95", changefreq: "weekly", lastmod: today },
  { path: "/use-cases", priority: "0.85", changefreq: "monthly", lastmod: today },
  ...useCaseSlugs.map((slug) => ({
    path: `/use-cases/${slug}`,
    priority: "0.8",
    changefreq: "monthly",
    lastmod: today,
  })),
  { path: "/intelligence", priority: "0.8", changefreq: "weekly", lastmod: today },
  { path: "/intelligence/analytics", priority: "0.75", changefreq: "monthly", lastmod: today },
  { path: "/intelligence/freight-rates", priority: "0.75", changefreq: "monthly", lastmod: today },
  { path: "/intelligence/market-intelligence", priority: "0.75", changefreq: "monthly", lastmod: today },
  { path: "/fleet", priority: "0.8", changefreq: "monthly", lastmod: today },
  { path: "/industries", priority: "0.8", changefreq: "weekly", lastmod: today },
  ...industrySlugs.map((slug) => ({
    path: `/industries/${slug}`,
    priority: "0.7",
    changefreq: "monthly",
    lastmod: today,
  })),
  { path: "/partner", priority: "0.8", changefreq: "monthly", lastmod: today },
  { path: "/about", priority: "0.7", changefreq: "monthly", lastmod: today },
  { path: "/contact", priority: "0.8", changefreq: "monthly", lastmod: today },
  { path: "/careers", priority: "0.5", changefreq: "monthly", lastmod: today },
  { path: "/resources", priority: "0.85", changefreq: "weekly", lastmod: today },
  { path: "/free-tools", priority: "0.9", changefreq: "weekly", lastmod: today },
  { path: "/free-tools/lr-bilty-generator", priority: "0.9", changefreq: "weekly", lastmod: today },
  { path: "/free-tools/32ft-container-load-calculator", priority: "0.85", changefreq: "weekly", lastmod: today },
  { path: "/free-tools/axle-load-gvw-calculator", priority: "0.85", changefreq: "weekly", lastmod: today },
  { path: "/free-tools/diesel-escalation-calculator", priority: "0.85", changefreq: "weekly", lastmod: today },
  { path: "/free-tools/freight-rate-calculator", priority: "0.85", changefreq: "weekly", lastmod: today },
  { path: "/free-tools/eway-bill-validity-calculator", priority: "0.85", changefreq: "weekly", lastmod: today },
  { path: "/free-tools/odc-permit-trailer-matcher", priority: "0.85", changefreq: "weekly", lastmod: today },
  { path: "/free-tools/trip-profit-calculator", priority: "0.85", changefreq: "weekly", lastmod: today },
  { path: "/reports", priority: "0.8", changefreq: "weekly", lastmod: today },
  { path: "/blog", priority: "0.8", changefreq: "weekly", lastmod: today },
  { path: "/privacy", priority: "0.3", changefreq: "yearly", lastmod: today },
  { path: "/terms", priority: "0.3", changefreq: "yearly", lastmod: today },
  { path: "/cookies", priority: "0.3", changefreq: "yearly", lastmod: today },
  { path: "/legal-notice", priority: "0.3", changefreq: "yearly", lastmod: today },
];

const NEW_BLOG_SLUGS = new Set([
  "eway-bill-validity-extension-odc-20km-180-day-rule-india",
  "odc-route-survey-civil-work-power-shutdown-state-pwd-permits-india",
  "odc-trailer-selection-flatbed-semi-low-bed-low-bed-hydraulic-india",
  "lorry-receipt-bilty-format-carriage-by-road-act-gst-rule-54-3",
  "tds-on-freight-section-393-194c-10-truck-declaration-fy-2026-27",
  "dual-ledger-transport-accounting-party-bill-vs-truck-hire-challan",
  "truck-trip-profit-breakeven-emi-empty-return-broker-commission-india",
  "tms-software-pricing-india-2026-3-year-tco-comparison",
  "offline-local-ai-indian-logistics-bilty-ocr-rate-privacy-nan-c",
  "commercial-fastag-kyv-blacklist-ulip-sim-gps-truck-tracking-2026",
]);

const blogUrls = blogPostUrls().map((p) => {
  const isNew = NEW_BLOG_SLUGS.has(p.slug);
  return {
    path: `/blog/${p.slug}`,
    priority: isNew ? "0.8" : "0.7",
    changefreq: isNew ? "weekly" : "monthly",
    lastmod: isNew ? today : p.lastmod,
  };
});

const marketReportUrls = reportUrls().map((p) => ({
  path: `/reports/${p.slug}`,
  priority: "0.7",
  changefreq: "monthly",
  lastmod: p.lastmod,
}));

const all = [...staticUrls, ...blogUrls, ...marketReportUrls];

function escapeXml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const body = all
  .map(
    (u) => `  <url>
    <loc>${escapeXml(BASE + (u.path === "/" ? "/" : u.path))}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

fs.writeFileSync(outPath, xml, "utf8");
console.log(
  `Wrote ${all.length} URLs → ${outPath} (corridors=${corridorSlugs.length}, use-cases=${useCaseSlugs.length}, industries=${industrySlugs.length}, blogs=${blogUrls.length}, reports=${marketReportUrls.length})`,
);
