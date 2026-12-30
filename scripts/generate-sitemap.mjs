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

/** Prefer source mtime over "today" so unchanged marketing URLs keep a stable lastmod. */
function fileLastmod(...relPaths) {
  let latest = 0;
  for (const rel of relPaths) {
    try {
      const ms = fs.statSync(path.join(root, rel)).mtimeMs;
      if (ms > latest) latest = ms;
    } catch {
      // Missing file is fine; fall through.
    }
  }
  if (!latest) return new Date().toISOString().slice(0, 10);
  return new Date(latest).toISOString().slice(0, 10);
}

const marketingLastmod = fileLastmod(
  "src/lib/page-seo.ts",
  "src/App.tsx",
  "src/lib/site-paths.ts",
  "src/lib/nav-config.ts",
);
const toolsLastmod = fileLastmod(
  "src/lib/global-tools-catalog.ts",
  "src/lib/free-tools-catalog.ts",
  "src/pages/FreeTools.tsx",
);
const blogHubLastmod = fileLastmod("src/lib/blog-data.ts", "src/pages/Blog.tsx");
const indexLastmod = [marketingLastmod, toolsLastmod, blogHubLastmod].sort().at(-1);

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

/** Leaf corridors only — from `baseCorridors` in corridors-data.ts + `corridors-wave1.ts`. */
function corridorSlugsFromData() {
  const src = fs.readFileSync(path.join(root, "src", "lib", "corridors-data.ts"), "utf8");
  const start = src.indexOf("const baseCorridors:");
  const end = src.indexOf("export const corridorBySlug");
  const part = start >= 0 && end > start ? src.slice(start, end) : src;
  const slugs = [...part.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);

  const wave1Path = path.join(root, "src", "lib", "corridors-wave1.ts");
  if (fs.existsSync(wave1Path)) {
    const wave1Src = fs.readFileSync(wave1Path, "utf8");
    slugs.push(...[...wave1Src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]));
  }

  const wave2Path = path.join(root, "src", "lib", "corridors-wave2.ts");
  if (fs.existsSync(wave2Path)) {
    const wave2Src = fs.readFileSync(wave2Path, "utf8");
    slugs.push(...[...wave2Src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]));
  }
  return [...new Set(slugs)];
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

const m = marketingLastmod;
const t = toolsLastmod;
const b = blogHubLastmod;

const staticUrls = [
  { path: "/", priority: "1.0", changefreq: "weekly", lastmod: m },
  { path: "/logistics", priority: "0.9", changefreq: "weekly", lastmod: m },
  { path: "/logistics/3pl-transportation", priority: "0.85", changefreq: "monthly", lastmod: m },
  { path: "/logistics/contract-logistics", priority: "0.85", changefreq: "monthly", lastmod: m },
  { path: "/logistics/dedicated-fleet", priority: "0.85", changefreq: "monthly", lastmod: m },
  { path: "/logistics/industrial-freight", priority: "0.85", changefreq: "monthly", lastmod: m },
  { path: "/logistics/container-transportation", priority: "0.85", changefreq: "monthly", lastmod: m },
  { path: "/logistics/corridors", priority: "0.9", changefreq: "weekly", lastmod: m },
  ...corridorSlugs.map((slug) => ({
    path: `/logistics/corridors/${slug}`,
    priority: "0.85",
    changefreq: "monthly",
    lastmod: m,
  })),
  { path: "/network", priority: "0.9", changefreq: "weekly", lastmod: m },
  { path: "/network/tranzfort", priority: "0.9", changefreq: "weekly", lastmod: m },
  { path: "/network/driver-jobs", priority: "0.9", changefreq: "weekly", lastmod: m },
  { path: "/network/transporter-network", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/network/truck-capacity", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/zaftys-tms", priority: "0.9", changefreq: "weekly", lastmod: m },
  { path: "/zaftys-tms/fleet-management", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/zaftys-tms/tracking", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/zaftys-tms/apis", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/documents", priority: "0.9", changefreq: "weekly", lastmod: m },
  { path: "/exim-tms", priority: "0.95", changefreq: "weekly", lastmod: m },
  { path: "/nan-c", priority: "0.9", changefreq: "weekly", lastmod: m },
  { path: "/pricing", priority: "0.95", changefreq: "weekly", lastmod: m },
  { path: "/alternatives/tms-software-india", priority: "0.85", changefreq: "monthly", lastmod: m },
  { path: "/compare/zaftys-vs-superprocure", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/compare/zaftys-vs-shipsy", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/compare/zaftys-vs-tally-for-transport", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/compare/tranzfort-vs-blackbuck-vahak", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/use-cases", priority: "0.85", changefreq: "monthly", lastmod: m },
  ...useCaseSlugs.map((slug) => ({
    path: `/use-cases/${slug}`,
    priority: "0.8",
    changefreq: "monthly",
    lastmod: m,
  })),
  { path: "/intelligence", priority: "0.8", changefreq: "weekly", lastmod: m },
  { path: "/intelligence/analytics", priority: "0.75", changefreq: "monthly", lastmod: m },
  { path: "/intelligence/freight-rates", priority: "0.75", changefreq: "monthly", lastmod: m },
  { path: "/intelligence/market-intelligence", priority: "0.75", changefreq: "monthly", lastmod: m },
  { path: "/fleet", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/industries", priority: "0.8", changefreq: "weekly", lastmod: m },
  ...industrySlugs.map((slug) => ({
    path: `/industries/${slug}`,
    priority: "0.7",
    changefreq: "monthly",
    lastmod: m,
  })),
  { path: "/partner", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/about", priority: "0.7", changefreq: "monthly", lastmod: m },
  { path: "/contact", priority: "0.8", changefreq: "monthly", lastmod: m },
  { path: "/careers", priority: "0.5", changefreq: "monthly", lastmod: m },
  { path: "/resources", priority: "0.85", changefreq: "weekly", lastmod: m },
  { path: "/free-tools", priority: "0.9", changefreq: "weekly", lastmod: t },
  { path: "/free-tools/cbm-dim-weight-calculator", priority: "0.9", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/CbmDimWeightCalculator.tsx") },
  { path: "/free-tools/container-pallet-load-calculator", priority: "0.9", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/ContainerPalletLoadCalculator.tsx") },
  { path: "/free-tools/freight-class-density-calculator", priority: "0.9", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/FreightClassDensityCalculator.tsx") },
  { path: "/free-tools/landed-cost-lcl-fcl-calculator", priority: "0.9", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/LandedCostLclFclCalculator.tsx") },
  { path: "/free-tools/commercial-invoice-generator", priority: "0.9", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/CommercialInvoiceGenerator.tsx") },
  { path: "/free-tools/packing-list-generator", priority: "0.9", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/PackingListGenerator.tsx") },
  { path: "/free-tools/load-comparison-calculator", priority: "0.9", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/LoadComparisonCalculator.tsx") },
  { path: "/free-tools/detention-layover-calculator", priority: "0.9", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/DetentionLayoverCalculator.tsx") },
  { path: "/free-tools/fuel-surcharge-calculator", priority: "0.9", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/FuelSurchargeCalculator.tsx") },
  { path: "/free-tools/rate-confirmation-generator", priority: "0.9", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/RateConfirmationGenerator.tsx") },
  { path: "/free-tools/broker-carrier-verification", priority: "0.85", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/BrokerCarrierVerification.tsx") },
  { path: "/free-tools/pod-invoice-checklist", priority: "0.85", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/PodInvoiceChecklist.tsx") },
  { path: "/free-tools/dispatch-fee-calculator", priority: "0.85", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/DispatchFeeCalculator.tsx") },
  { path: "/free-tools/driver-pay-settlement-calculator", priority: "0.85", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/DriverPaySettlementCalculator.tsx") },
  { path: "/free-tools/freight-factoring-calculator", priority: "0.85", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/FreightFactoringCalculator.tsx") },
  { path: "/free-tools/weekly-dispatch-planner", priority: "0.85", changefreq: "monthly", lastmod: fileLastmod("src/pages/tools/WeeklyDispatchPlanner.tsx") },
  { path: "/free-tools/lr-bilty-generator", priority: "0.9", changefreq: "weekly", lastmod: fileLastmod("src/pages/resources/LrBiltyGenerator.tsx") },
  { path: "/free-tools/32ft-container-load-calculator", priority: "0.85", changefreq: "weekly", lastmod: fileLastmod("src/pages/resources/Container32ftCalculator.tsx") },
  { path: "/free-tools/axle-load-gvw-calculator", priority: "0.85", changefreq: "weekly", lastmod: fileLastmod("src/pages/resources/AxleLoadGvwCalculator.tsx") },
  { path: "/free-tools/diesel-escalation-calculator", priority: "0.85", changefreq: "weekly", lastmod: fileLastmod("src/pages/resources/DieselEscalationCalculator.tsx") },
  { path: "/free-tools/freight-rate-calculator", priority: "0.85", changefreq: "weekly", lastmod: fileLastmod("src/pages/resources/FreightRateCalculator.tsx") },
  { path: "/free-tools/eway-bill-validity-calculator", priority: "0.85", changefreq: "weekly", lastmod: fileLastmod("src/pages/resources/EwayBillValidityCalculator.tsx") },
  { path: "/free-tools/odc-permit-trailer-matcher", priority: "0.85", changefreq: "weekly", lastmod: fileLastmod("src/pages/resources/OdcPermitMatcher.tsx") },
  { path: "/free-tools/trip-profit-calculator", priority: "0.85", changefreq: "weekly", lastmod: fileLastmod("src/pages/resources/TripProfitCalculator.tsx") },
  { path: "/reports", priority: "0.8", changefreq: "weekly", lastmod: b },
  { path: "/blog", priority: "0.8", changefreq: "weekly", lastmod: b },
  { path: "/privacy", priority: "0.3", changefreq: "yearly", lastmod: m },
  { path: "/terms", priority: "0.3", changefreq: "yearly", lastmod: m },
  { path: "/cookies", priority: "0.3", changefreq: "yearly", lastmod: m },
  { path: "/legal-notice", priority: "0.3", changefreq: "yearly", lastmod: m },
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
    lastmod: p.lastmod,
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

function renderUrlset(items) {
  const body = items
    .map(
      (u) => `  <url>
    <loc>${escapeXml(BASE + (u.path === "/" ? "/" : u.path))}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

const xml = renderUrlset(all);
fs.writeFileSync(outPath, xml, "utf8");

// Also emit segmented sitemaps (core, tools, blog) + sitemap_index.xml
const isToolUrl = (u) => u.path === "/tools" || u.path.startsWith("/tools/") || u.path === "/free-tools" || u.path.startsWith("/free-tools/");
const isBlogOrReport = (u) => u.path === "/blog" || u.path.startsWith("/blog/") || u.path === "/reports" || u.path.startsWith("/reports/");

const coreUrls = all.filter((u) => !isToolUrl(u) && !isBlogOrReport(u));
const toolUrls = all.filter(isToolUrl);
const blogAndReportUrls = all.filter(isBlogOrReport);

fs.writeFileSync(path.join(root, "public", "sitemap-core.xml"), renderUrlset(coreUrls), "utf8");
fs.writeFileSync(path.join(root, "public", "sitemap-tools.xml"), renderUrlset(toolUrls), "utf8");
fs.writeFileSync(path.join(root, "public", "sitemap-blog.xml"), renderUrlset(blogAndReportUrls), "utf8");

const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${BASE}/sitemap-core.xml</loc><lastmod>${indexLastmod}</lastmod></sitemap>
  <sitemap><loc>${BASE}/sitemap-tools.xml</loc><lastmod>${toolsLastmod}</lastmod></sitemap>
  <sitemap><loc>${BASE}/sitemap-blog.xml</loc><lastmod>${blogHubLastmod}</lastmod></sitemap>
</sitemapindex>
`;
fs.writeFileSync(path.join(root, "public", "sitemap_index.xml"), indexXml, "utf8");

console.log(
  `Wrote ${all.length} URLs → ${outPath} + segmented sitemaps (corridors=${corridorSlugs.length}, use-cases=${useCaseSlugs.length}, industries=${industrySlugs.length}, blogs=${blogUrls.length}, reports=${marketReportUrls.length})`,
);
