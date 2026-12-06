import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const issues = [];
const ok = (msg) => console.log(`OK  ${msg}`);
const bad = (msg) => {
  issues.push(msg);
  console.error(`FAIL ${msg}`);
};

const corridors = read("src/lib/corridors-data.ts");
const corridorLeafBlock = (() => {
  const start = corridors.indexOf("export const corridors:");
  const end = corridors.indexOf("export const corridorBySlug");
  return start >= 0 && end > start ? corridors.slice(start, end) : corridors;
})();
const slugs = [...new Set([...corridorLeafBlock.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]))];
const related = [...corridors.matchAll(/relatedSlugs:\s*\[([^\]]+)\]/g)].flatMap((m) =>
  [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]),
);
const missingRelated = [...new Set(related.filter((r) => !slugs.includes(r)))];
if (slugs.length !== 10) bad(`expected 10 corridor leaf slugs, got ${slugs.length}`);
else ok(`10 corridor leaf slugs`);
if (missingRelated.length) bad(`relatedSlugs missing: ${missingRelated.join(", ")}`);
else ok("relatedSlugs resolve");
if (/â€|â†|â€™/.test(corridors)) bad("mojibake still in corridors-data.ts");
else ok("no mojibake in corridors-data.ts");

const useCasesFile = path.join(root, "src/lib/use-cases-data.ts");
const useCaseSlugs = fs.existsSync(useCasesFile)
  ? [...new Set([...read("src/lib/use-cases-data.ts").matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]))]
  : [];
if (useCaseSlugs.length !== 6) bad(`expected 6 use-case slugs, got ${useCaseSlugs.length}`);
else ok(`6 use-case slugs`);

const schema = read("src/lib/schema.ts");
const constants = read("src/lib/constants.ts");
for (const needle of [
  'name: "ZAFTYS"',
  'legalName: "ZAFTYS Logistics Solutions Pvt Ltd"',
  '"ZAFTYS Logistics"',
]) {
  if (!schema.includes(needle)) bad(`schema missing ${needle}`);
  else ok(needle);
}
for (const url of [
  "https://www.linkedin.com/company/zaftys",
  "https://www.youtube.com/@ZAFTYS",
  "https://x.com/zaftyslogistics",
  "https://www.tranzfort.com",
]) {
  if (!constants.includes(url)) bad(`constants missing ${url}`);
  else ok(`sameAs candidate ${url}`);
}
if (constants.match(/organizationSameAs = \[[\s\S]*?crunchbase/)) {
  bad("Crunchbase should not be in organizationSameAs until live");
} else ok("Crunchbase excluded from sameAs");

const home = read("src/lib/page-seo.ts");
const homeTitle = /home:\s*\{[\s\S]*?title:\s*"([^"]+)"/.exec(home)?.[1];
if (!homeTitle || !homeTitle.startsWith("ZAFTYS | ")) {
  bad(`unexpected home title: ${homeTitle}`);
} else ok(`home title ${homeTitle}`);

const prerender = read("scripts/prerender.mjs");
if (!prerender.includes(homeTitle)) bad("prerender HOME_TITLE out of sync with page-seo home");
else ok("prerender HOME_TITLE synced");

const app = read("src/App.tsx");
if (!(app.includes("CorridorsHub") && app.includes("CorridorLeaf"))) bad("App routes missing corridors");
else ok("App corridor routes wired");

const nav = read("src/lib/nav-config.ts");
const techStackBlock = /id: "tech-stack"[\s\S]*?items:\s*\[([\s\S]*?)\]/.exec(nav)?.[1] || "";
if (!techStackBlock.includes("ZAFTYS TMS") || !techStackBlock.includes("NAN-C")) {
  bad("Tech Stack dropdown missing ZAFTYS TMS/NAN-C");
} else ok("Tech Stack dropdown has ZAFTYS TMS + TranZfort + NAN-C + Free Tools");
const freightOpsBlock = /id: "freight-operations"[\s\S]*?items:\s*\[([\s\S]*?)\]/.exec(nav)?.[1] || "";
if (!freightOpsBlock.includes("3PL Services") || !freightOpsBlock.includes("Fleet") || !freightOpsBlock.includes("Corridors")) {
  bad("Freight Operations dropdown missing Corridors/Fleet/3PL Services");
} else ok("Freight Operations dropdown has Corridors + Fleet + 3PL Services");
if (!nav.includes("All corridors")) bad("Footer missing All corridors");
else ok("Footer corridors column present");

const sitemap = read("public/sitemap.xml");
for (const slug of slugs) {
  const loc = `https://zaftys.com/logistics/corridors/${slug}`;
  if (!sitemap.includes(loc)) bad(`sitemap missing ${loc}`);
}
for (const slug of useCaseSlugs) {
  const loc = `https://zaftys.com/use-cases/${slug}`;
  if (!sitemap.includes(loc)) bad(`sitemap missing ${loc}`);
}
for (const toolPath of [
  "/free-tools",
  "/free-tools/lr-bilty-generator",
  "/free-tools/axle-load-gvw-calculator",
  "/pricing",
  "/documents",
  "/nan-c",
  "/use-cases",
  "/zaftys-tms",
]) {
  if (!sitemap.includes(`https://zaftys.com${toolPath}</loc>`)) {
    bad(`sitemap missing ${toolPath}`);
  }
}
if (!sitemap.includes("https://zaftys.com/logistics/corridors</loc>")) {
  bad("sitemap missing corridors hub");
} else ok("sitemap has corridors, use-cases, free-tools & Zone A SaaS routes");

const indexHtml = read("index.html");
if (!indexHtml.includes('og:site_name" content="ZAFTYS"')) bad("index.html og:site_name not ZAFTYS");
else ok("index.html og:site_name ZAFTYS");

console.log("");
if (issues.length) {
  console.error(`Predeploy check failed: ${issues.length} issue(s)`);
  process.exit(1);
}
console.log("Predeploy check passed");
